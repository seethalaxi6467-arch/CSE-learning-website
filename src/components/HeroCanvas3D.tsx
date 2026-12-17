import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HERO_FALLBACK_IMAGE } from '../data/codeverseData';

type CoreMode = 'neural' | 'lattice' | 'orbital';

const _vec3 = new THREE.Vector3();

export function HeroCanvas3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<CoreMode>('neural');
  const explodedRef = useRef<boolean>(false);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [mode, setMode] = useState<CoreMode>('neural');
  const [exploded, setExploded] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || 560, container.clientHeight || 480);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050916, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 560) / (container.clientHeight || 480),
      0.1,
      100
    );
    camera.position.set(0, 0.25, 7.2);

    // Warm/cool studio 3-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0x60a5fa, 0x0f172a, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.4);
    keyLight.position.set(4.5, 5.5, 5.0);
    scene.add(keyLight);

    const violetRim = new THREE.DirectionalLight(0x8b5cf6, 2.2);
    violetRim.position.set(-5.0, -2.5, -3.5);
    scene.add(violetRim);

    const cyanAccent = new THREE.PointLight(0x06b6d4, 3.2, 16);
    cyanAccent.position.set(2.2, -1.8, 3.4);
    scene.add(cyanAccent);

    // Composite 3D Subject (THREE.Group with 7 distinct hierarchical components)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Materials with varied metalness & roughness
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1224,
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.92,
      roughness: 0.28,
    });

    const crystalCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.65,
      metalness: 0.15,
      roughness: 0.12,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.62 : 1.0,
      ior: 1.65,
      thickness: 1.2,
      clearcoat: 1.0,
    });

    const cyanEnergyMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.15,
      metalness: 0.35,
      roughness: 0.2,
    });

    const violetEnergyMat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.95,
      metalness: 0.4,
      roughness: 0.22,
    });

    // 1. Inner Glowing Polyhedral Core
    const innerGeo = new THREE.OctahedronGeometry(0.82, 1);
    const innerCore = new THREE.Mesh(innerGeo, cyanEnergyMat);
    rootGroup.add(innerCore);

    // 2. Faceted Crystal Shell
    const shellGeo = new THREE.IcosahedronGeometry(1.22, 0);
    const crystalShell = new THREE.Mesh(shellGeo, crystalCoreMat);
    rootGroup.add(crystalShell);

    // 3. Structural Wireframe Lattice Cage
    const cageGeo = new THREE.IcosahedronGeometry(1.56, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.48,
    });
    const latticeCage = new THREE.LineSegments(cageEdges, cageMat);
    rootGroup.add(latticeCage);

    // 4. Primary Brushed Titanium Gimbal Ring
    const ring1Geo = new THREE.TorusGeometry(2.05, 0.055, 20, 96);
    const ring1 = new THREE.Mesh(ring1Geo, titaniumMat);
    ring1.rotation.x = Math.PI / 3;
    rootGroup.add(ring1);

    // 5. Secondary Obsidian Ring with Bevel
    const ring2Geo = new THREE.TorusGeometry(2.42, 0.068, 20, 96);
    const ring2 = new THREE.Mesh(ring2Geo, obsidianMat);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 5;
    rootGroup.add(ring2);

    // 6. Outer Violet Energy Ring
    const ring3Geo = new THREE.TorusGeometry(2.78, 0.028, 16, 110);
    const ring3 = new THREE.Mesh(ring3Geo, violetEnergyMat);
    ring3.rotation.y = -Math.PI / 3;
    rootGroup.add(ring3);

    // 7. Instanced Orbiting Data Nodes (36 nodes)
    const nodeCount = 36;
    const nodeGeo = new THREE.OctahedronGeometry(0.065, 0);
    const nodeInstanced = new THREE.InstancedMesh(nodeGeo, cyanEnergyMat, nodeCount);
    nodeInstanced.frustumCulled = false;

    const nodeMeta: {
      radius: number;
      speed: number;
      phase: number;
      tiltX: number;
      tiltZ: number;
      scale: number;
    }[] = [];
    const dummy = new THREE.Object3D();
    const colorA = new THREE.Color(0x22d3ee);
    const colorB = new THREE.Color(0x8b5cf6);
    const colorC = new THREE.Color(0x3b82f6);

    for (let i = 0; i < nodeCount; i++) {
      const radius = 1.85 + (i % 4) * 0.34;
      const speed = (0.35 + (i % 5) * 0.12) * (i % 2 === 0 ? 1 : -1);
      const phase = (i / nodeCount) * Math.PI * 2;
      const tiltX = ((i * 37) % 100) / 100 * Math.PI;
      const tiltZ = ((i * 53) % 100) / 100 * Math.PI;
      const scale = 0.75 + ((i * 19) % 10) * 0.05;
      nodeMeta.push({ radius, speed, phase, tiltX, tiltZ, scale });

      const c = i % 3 === 0 ? colorA : i % 3 === 1 ? colorB : colorC;
      nodeInstanced.setColorAt(i, c);
    }
    if (nodeInstanced.instanceColor) nodeInstanced.instanceColor.needsUpdate = true;
    rootGroup.add(nodeInstanced);

    // Subtle ground contact ring beneath the sculpture
    const baseRingGeo = new THREE.RingGeometry(1.4, 2.2, 64);
    const baseRingMat = new THREE.MeshBasicMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const baseRing = new THREE.Mesh(baseRingGeo, baseRingMat);
    baseRing.rotation.x = -Math.PI / 2;
    baseRing.position.y = -2.55;
    scene.add(baseRing);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    let currentExplode = 0;
    let currentLatticeScale = 1;
    let currentShellScale = 1;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const activeMode = modeRef.current;
      const targetExplode = explodedRef.current ? 1 : 0;
      currentExplode = THREE.MathUtils.damp(currentExplode, targetExplode, 6, delta);

      const targetLattice = activeMode === 'lattice' ? 1.24 : activeMode === 'orbital' ? 0.85 : 1.0;
      const targetShell = activeMode === 'orbital' ? 0.78 : 1.0;
      currentLatticeScale = THREE.MathUtils.damp(currentLatticeScale, targetLattice, 5, delta);
      currentShellScale = THREE.MathUtils.damp(currentShellScale, targetShell, 5, delta);

      // Gentle pointer parallax
      rootGroup.rotation.y = THREE.MathUtils.damp(
        rootGroup.rotation.y,
        pointerRef.current.x * 0.45 + elapsed * 0.16,
        4,
        delta
      );
      rootGroup.rotation.x = THREE.MathUtils.damp(
        rootGroup.rotation.x,
        pointerRef.current.y * 0.28,
        4,
        delta
      );

      // Sub-part kinematics
      innerCore.rotation.y = elapsed * 0.55;
      innerCore.rotation.z = elapsed * 0.35;
      innerCore.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.04);

      crystalShell.rotation.y = -elapsed * 0.25;
      crystalShell.scale.setScalar(currentShellScale * (1 + currentExplode * 0.18));

      latticeCage.rotation.x = elapsed * 0.14;
      latticeCage.rotation.y = elapsed * 0.22;
      latticeCage.scale.setScalar(currentLatticeScale * (1 + currentExplode * 0.32));

      ring1.rotation.z += delta * 0.45;
      ring1.scale.setScalar(1 + currentExplode * 0.22);

      ring2.rotation.z -= delta * 0.32;
      ring2.rotation.y += delta * 0.18;
      ring2.scale.setScalar(1 + currentExplode * 0.28);

      ring3.rotation.x += delta * 0.28;
      ring3.scale.setScalar((activeMode === 'orbital' ? 1.12 : 1.0) * (1 + currentExplode * 0.36));

      // Update instanced orbiting data nodes without per-frame allocations
      const explodeMult = 1 + currentExplode * 0.35;
      for (let i = 0; i < nodeCount; i++) {
        const m = nodeMeta[i];
        const angle = elapsed * m.speed + m.phase;
        const r = m.radius * explodeMult;
        _vec3.set(Math.cos(angle) * r, Math.sin(angle * 1.3) * (r * 0.42), Math.sin(angle) * r);
        _vec3.applyAxisAngle(new THREE.Vector3(1, 0, 0), m.tiltX * 0.25);
        dummy.position.copy(_vec3);
        dummy.rotation.set(elapsed + i, elapsed * 0.8, 0);
        dummy.scale.setScalar(m.scale);
        dummy.updateMatrix();
        nodeInstanced.setMatrixAt(i, dummy.matrix);
      }
      nodeInstanced.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    window.addEventListener('resize', handleResize);
    container.addEventListener('pointermove', handlePointerMove);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', handlePointerMove);

      innerGeo.dispose();
      shellGeo.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      ring3Geo.dispose();
      nodeGeo.dispose();
      baseRingGeo.dispose();

      obsidianMat.dispose();
      titaniumMat.dispose();
      crystalCoreMat.dispose();
      cyanEnergyMat.dispose();
      violetEnergyMat.dispose();
      cageMat.dispose();
      baseRingMat.dispose();
      envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[540px] rounded-2xl overflow-hidden border border-slate-700/40 bg-[#050916]">
      {/* Subtle architectural fallback image underneath */}
      <img
        src={HERO_FALLBACK_IMAGE}
        alt="Futuristic 3D neural compute architecture"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#040711] via-transparent to-[#040711]/50 pointer-events-none"
      />

      {/* Dedicated isolated WebGL mount node (no backdrop-filter over canvas) */}
      {webglReady && (
        <div
          ref={mountRef}
          className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D neural core visualization"
        />
      )}

      {/* Sleek compact bottom control dock inside the 3D stage */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-[#070d1f]/95 border border-slate-700/60 shadow-2xl max-w-[94%]">
        <button
          type="button"
          onClick={() => setMode('neural')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            mode === 'neural'
              ? 'bg-blue-600 text-white'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
          }`}
        >
          Neural Core
        </button>
        <button
          type="button"
          onClick={() => setMode('lattice')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            mode === 'lattice'
              ? 'bg-violet-600 text-white'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
          }`}
        >
          Quantum Lattice
        </button>
        <button
          type="button"
          onClick={() => setMode('orbital')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            mode === 'orbital'
              ? 'bg-cyan-600 text-white'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
          }`}
        >
          Orbital Mesh
        </button>
        <span className="h-4 w-px bg-slate-700/80 mx-1 shrink-0" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setExploded((prev) => !prev)}
          aria-pressed={exploded}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            exploded
              ? 'bg-slate-200 text-slate-950'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
          }`}
        >
          {exploded ? 'Collapse Core' : 'Explode Layers'}
        </button>
      </div>
    </div>
  );
}

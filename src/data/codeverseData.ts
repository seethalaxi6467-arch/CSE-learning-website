import {
  Course,
  QuizQuestion,
  StudentProject,
  StudyMaterial,
  Testimonial,
} from '../types/codeverse';

export const HERO_FALLBACK_IMAGE = '/src/assets/images/hero_ai_neural_core_1797506492067.jpg';
export const AI_LAB_IMAGE = '/src/assets/images/ai_ml_neural_lab_1797506493253.jpg';
export const WEB_ARCH_IMAGE = '/src/assets/images/web_dev_architecture_1797506491719.jpg';

export const COURSES: Course[] = [
  {
    id: 'c-programming',
    title: 'C Programming',
    shortName: 'C',
    category: 'Systems',
    level: 'Foundation',
    durationHours: 24,
    moduleCount: 10,
    description:
      'Master low-level memory architecture, pointer arithmetic, stack vs. heap allocation, and POSIX file descriptors from first principles.',
    accentHex: '#38BDF8',
    codeLang: 'c',
    previewCode: `void swap_bytes(uint8_t *a, uint8_t *b) {\n  uint8_t tmp = *a;\n  *a = *b;\n  *b = tmp;\n}`,
    outcomes: [
      'Manual memory management without leaks',
      'Bitwise operations & hardware register manipulation',
      'Custom linked structures & arena allocators',
    ],
    modules: [
      {
        id: 'c-1',
        title: '01. Memory Layout & Pointers',
        duration: '45 min',
        summary:
          'Understand virtual address spaces, pointer indirection, and why cache locality governs systems performance.',
        codeSnippet: `#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n  int32_t registers[4] = {10, 20, 30, 40};\n  int32_t *ptr = registers;\n  printf("Offset +2 value: %d\\n", *(ptr + 2));\n  return 0;\n}`,
        keyTakeaway: 'Pointer arithmetic scales automatically by sizeof(*ptr).',
      },
      {
        id: 'c-2',
        title: '02. Dynamic Arena Allocators',
        duration: '55 min',
        summary:
          'Replace fragmented malloc calls with deterministic linear arena buffers for high-throughput C services.',
        codeSnippet: `typedef struct {\n  uint8_t *base;\n  size_t offset;\n  size_t capacity;\n} Arena;\n\nvoid *arena_alloc(Arena *a, size_t bytes) {\n  if (a->offset + bytes > a->capacity) return NULL;\n  void *mem = a->base + a->offset;\n  a->offset += bytes;\n  return mem;\n}`,
        keyTakeaway: 'O(1) deterministic allocations eliminate heap fragmentation.',
      },
      {
        id: 'c-3',
        title: '03. Struct Padding & File I/O',
        duration: '50 min',
        summary:
          'Align struct fields to word boundaries and stream binary telemetry safely to disk.',
        codeSnippet: `typedef struct __attribute__((packed)) {\n  uint32_t magic;\n  uint16_t version;\n  uint16_t flags;\n} PacketHeader;`,
        keyTakeaway: 'Field ordering minimizes struct padding and memory footprint.',
      },
    ],
  },
  {
    id: 'cpp',
    title: 'C++',
    shortName: 'C++20',
    category: 'Systems',
    level: 'Intermediate',
    durationHours: 34,
    moduleCount: 14,
    description:
      'Engineer zero-overhead abstractions using RAII, move semantics, STL algorithms, templates, and competitive data structures.',
    accentHex: '#60A5FA',
    codeLang: 'cpp',
    previewCode: `template <typename T>\nconcept Numeric = std::integral<T> || std::floating_point<T>;`,
    outcomes: [
      'Smart pointers, RAII & deterministic destructors',
      'Templates, concepts & compile-time evaluation',
      'Graph algorithms & high-frequency STL optimization',
    ],
    modules: [
      {
        id: 'cpp-1',
        title: '01. RAII & Smart Ownership',
        duration: '50 min',
        summary:
          'Tie resource lifetimes directly to lexical scope with std::unique_ptr and std::shared_ptr.',
        codeSnippet: `#include <memory>\n#include <vector>\n\nstruct FrameBuffer {\n  std::vector<float> pixels;\n  explicit FrameBuffer(size_t n) : pixels(n, 0.0f) {}\n};\n\nauto buffer = std::make_unique<FrameBuffer>(1920 * 1080);`,
        keyTakeaway: 'Zero manual delete calls prevents double-frees and exception leaks.',
      },
      {
        id: 'cpp-2',
        title: '02. Move Semantics & Perfect Forwarding',
        duration: '60 min',
        summary:
          'Transfer heap ownership in O(1) across containers using rvalue references and std::move.',
        codeSnippet: `std::vector<std::string> pipeline;\nstd::string payload = "TelemetryPacket";\npipeline.push_back(std::move(payload));`,
        keyTakeaway: 'Moving avoids deep buffer copies on large dynamic objects.',
      },
      {
        id: 'cpp-3',
        title: '03. Ranges & STL Algorithms',
        duration: '45 min',
        summary:
          'Compose declarative, lazy transformations over contiguous memory containers.',
        codeSnippet: `auto active = scores | std::views::filter([](int s) { return s >= 80; });`,
        keyTakeaway: 'C++20 ranges fuse pipelines without intermediate allocations.',
      },
    ],
  },
  {
    id: 'java',
    title: 'Java',
    shortName: 'Java 21',
    category: 'Systems',
    level: 'Intermediate',
    durationHours: 30,
    moduleCount: 12,
    description:
      'Architect scalable backend systems with JVM internals, concurrency, virtual threads, generics, and clean object-oriented patterns.',
    accentHex: '#818CF8',
    codeLang: 'java',
    previewCode: `try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n  executor.submit(() -> processTelemetry(nodeId));\n}`,
    outcomes: [
      'JVM memory model & garbage collection tuning',
      'Virtual threads & structured concurrency',
      'Immutable records, sealed interfaces & streams',
    ],
    modules: [
      {
        id: 'java-1',
        title: '01. Records & Sealed Hierarchies',
        duration: '40 min',
        summary:
          'Model domain states cleanly using algebraic data types in modern Java.',
        codeSnippet: `public sealed interface Result permits Result.Success, Result.Failure {\n  record Success(String payload) implements Result {}\n  record Failure(int code, String reason) implements Result {}\n}`,
        keyTakeaway: 'Exhaustive pattern matching catches unhandled states at compile time.',
      },
      {
        id: 'java-2',
        title: '02. Virtual Threads at Scale',
        duration: '55 min',
        summary:
          'Handle tens of thousands of concurrent I/O requests with lightweight Project Loom threads.',
        codeSnippet: `try (var exec = java.util.concurrent.Executors.newVirtualThreadPerTaskExecutor()) {\n  for (int i = 0; i < 1000; i++) {\n    int taskId = i;\n    exec.submit(() -> syncNode(taskId));\n  }\n}`,
        keyTakeaway: 'Virtual threads yield automatically on blocking network I/O.',
      },
    ],
  },
  {
    id: 'python',
    title: 'Python',
    shortName: 'Python',
    category: 'AI & Data',
    level: 'Foundation',
    durationHours: 26,
    moduleCount: 12,
    description:
      'Write expressive, production-grade Python covering async I/O, type annotations, vectorized NumPy computing, and API automation.',
    accentHex: '#22D3EE',
    codeLang: 'python',
    previewCode: `async def fetch_batch(urls: list[str]) -> list[dict]:\n  return await asyncio.gather(*(query(u) for u in urls))`,
    outcomes: [
      'Clean OOP, dataclasses & protocol typing',
      'Asyncio concurrency & FastAPI microservices',
      'Vectorized NumPy numerical computing',
    ],
    modules: [
      {
        id: 'py-1',
        title: '01. Typed Dataclasses & Generators',
        duration: '40 min',
        summary:
          'Stream large datasets in constant memory using lazy Python generators and strict type hints.',
        codeSnippet: `from dataclasses import dataclass\nfrom typing import Iterator\n\n@dataclass(frozen=True)\nclass Sample:\n  timestamp: float\n  value: float\n\ndef stream_samples(rows: list[tuple[float, float]]) -> Iterator[Sample]:\n  for ts, val in rows:\n    yield Sample(ts, val)`,
        keyTakeaway: 'Generators keep memory usage O(1) for million-row pipelines.',
      },
      {
        id: 'py-2',
        title: '02. Vectorized NumPy Operations',
        duration: '50 min',
        summary:
          'Accelerate matrix math 50x over Python loops using C-backed NumPy broadcasting.',
        codeSnippet: `import numpy as np\n\nweights = np.array([0.2, 0.5, 0.3])\nmatrix = np.random.randn(1024, 3)\nscores = matrix @ weights`,
        keyTakeaway: 'Vectorized SIMD matrix products bypass Python bytecode overhead.',
      },
    ],
  },
  {
    id: 'html-css',
    title: 'HTML & CSS',
    shortName: 'HTML/CSS',
    category: 'Web Engineering',
    level: 'Foundation',
    durationHours: 18,
    moduleCount: 9,
    description:
      'Craft semantic, accessible interfaces with modern CSS Grid, Subgrid, fluid clamp typography, container queries, and GPU motion.',
    accentHex: '#38BDF8',
    codeLang: 'css',
    previewCode: `.bento-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));\n  gap: 1.5rem;\n}`,
    outcomes: [
      'Accessible WCAG AA semantic document structure',
      'Fluid CSS Grid, Subgrid & Container Queries',
      '60fps compositor-only animations',
    ],
    modules: [
      {
        id: 'hc-1',
        title: '01. Semantic Landmarks & A11y',
        duration: '35 min',
        summary:
          'Structure documents for screen readers, keyboard navigation, and search engines simultaneously.',
        codeSnippet: `<main aria-labelledby="hero-title">\n  <section>\n    <h1 id="hero-title">Systems Architecture</h1>\n  </section>\n</main>`,
        keyTakeaway: 'Native HTML landmarks eliminate redundant ARIA boilerplate.',
      },
      {
        id: 'hc-2',
        title: '02. Intrinsic Grid & Container Queries',
        duration: '45 min',
        summary:
          'Build self-adapting component layouts that respond to parent container width rather than viewport alone.',
        codeSnippet: `.course-shell {\n  container-type: inline-size;\n}\n@container (min-width: 420px) {\n  .course-card { grid-template-columns: 1fr 1.5fr; }\n}`,
        keyTakeaway: 'Container queries make UI modules truly portable across grids.',
      },
    ],
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    shortName: 'ES2025',
    category: 'Web Engineering',
    level: 'Intermediate',
    durationHours: 28,
    moduleCount: 13,
    description:
      'Deep-dive into the V8 runtime, closures, lexical scopes, microtask queues, async/await orchestration, and clean TypeScript interop.',
    accentHex: '#A78BFA',
    codeLang: 'javascript',
    previewCode: `const memoize = (fn) => {\n  const cache = new Map();\n  return (key) => cache.get(key) ?? cache.set(key, fn(key)).get(key);\n};`,
    outcomes: [
      'Event loop, call stack & microtask scheduling',
      'Closures, prototypes & functional composition',
      'Resilient AbortController & Promise combinators',
    ],
    modules: [
      {
        id: 'js-1',
        title: '01. Event Loop & Microtasks',
        duration: '50 min',
        summary:
          'Predict exact execution order across synchronous stacks, Promise microtasks, and macrotask timers.',
        codeSnippet: `console.log('1: sync');\nsetTimeout(() => console.log('4: macrotask'), 0);\nPromise.resolve().then(() => console.log('3: microtask'));\nconsole.log('2: sync');`,
        keyTakeaway: 'The microtask queue drains completely before the next paint or timer.',
      },
      {
        id: 'js-2',
        title: '02. Resilient Async Orchestration',
        duration: '55 min',
        summary:
          'Cancel stale network fetches cleanly and handle partial failures with Promise.allSettled.',
        codeSnippet: `const controller = new AbortController();\nconst res = await fetch('/api/courses', { signal: controller.signal });`,
        keyTakeaway: 'AbortController prevents race conditions in rapid user searches.',
      },
    ],
  },
  {
    id: 'react',
    title: 'React',
    shortName: 'React 19',
    category: 'Web Engineering',
    level: 'Intermediate',
    durationHours: 32,
    moduleCount: 14,
    description:
      'Build resilient, high-framerate web applications using React 19 hooks, state machines, custom hooks, and clean architectural boundaries.',
    accentHex: '#22D3EE',
    codeLang: 'tsx',
    previewCode: `const deferredQuery = useDeferredValue(searchQuery);\nconst filtered = useMemo(() => filterTracks(deferredQuery), [deferredQuery]);`,
    outcomes: [
      'Render lifecycle, Fiber reconciliation & memoization',
      'Composable custom hooks & reducer state machines',
      'Accessible modals, keyboard traps & zero-jank UI',
    ],
    modules: [
      {
        id: 'react-1',
        title: '01. Reconciliation & Derived State',
        duration: '50 min',
        summary:
          'Eliminate redundant useEffect sync bugs by deriving computed views directly during render.',
        codeSnippet: `function CourseFilter({ courses, query }: Props) {\n  const visible = courses.filter((c) =>\n    c.title.toLowerCase().includes(query.toLowerCase())\n  );\n  return <CourseGrid items={visible} />;\n}`,
        keyTakeaway: 'Computing derived values inline keeps UI state single-sourced.',
      },
      {
        id: 'react-2',
        title: '02. Custom Persistence Hooks',
        duration: '45 min',
        summary:
          'Encapsulate localStorage synchronization and optimistic updates inside reusable hooks.',
        codeSnippet: `function usePersistedState<T>(key: string, initial: T) {\n  const [val, setVal] = useState<T>(() => {\n    const raw = localStorage.getItem(key);\n    return raw ? JSON.parse(raw) : initial;\n  });\n  useEffect(() => localStorage.setItem(key, JSON.stringify(val)), [key, val]);\n  return [val, setVal] as const;\n}`,
        keyTakeaway: 'Lazy initializer functions read storage once on mount.',
      },
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    shortName: 'AI Systems',
    category: 'AI & Data',
    level: 'Advanced',
    durationHours: 36,
    moduleCount: 15,
    description:
      'Design intelligent agents from A* heuristic search and Bayesian inference to modern RAG pipelines, tool-use, and reasoning systems.',
    accentHex: '#8B5CF6',
    codeLang: 'python',
    previewCode: `def a_star(start, goal, heuristic):\n  frontier = [(0, start)]\n  # Optimal path search via admissible heuristic`,
    outcomes: [
      'Informed search (A*, MCTS) & constraint satisfaction',
      'Probabilistic reasoning & Markov decision processes',
      'Autonomous tool-calling agents & vector retrieval',
    ],
    modules: [
      {
        id: 'ai-1',
        title: '01. Admissible Heuristics & A* Search',
        duration: '60 min',
        summary:
          'Guarantee optimal pathfinding in robotics and planning graphs by balancing path cost g(n) and heuristic h(n).',
        codeSnippet: `import heapq\n\ndef a_star_step(frontier, cost_so_far, current, nxt, step_cost, h):\n  new_cost = cost_so_far[current] + step_cost\n  if nxt not in cost_so_far or new_cost < cost_so_far[nxt]:\n    cost_so_far[nxt] = new_cost\n    heapq.heappush(frontier, (new_cost + h(nxt), nxt))`,
        keyTakeaway: 'If h(n) never overestimates true cost, A* is provably optimal.',
      },
      {
        id: 'ai-2',
        title: '02. Semantic Retrieval & Agent Loops',
        duration: '65 min',
        summary:
          'Combine cosine-similarity vector embeddings with deterministic verification tools.',
        codeSnippet: `def cosine_similarity(a, b):\n  return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))`,
        keyTakeaway: 'Grounded retrieval anchors agent reasoning to verified sources.',
      },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    shortName: 'ML & Deep Learning',
    category: 'AI & Data',
    level: 'Advanced',
    durationHours: 40,
    moduleCount: 16,
    description:
      'Build neural networks from scratch: backpropagation, Adam optimization, convolutional encoders, self-attention transformers, and evaluation.',
    accentHex: '#3B82F6',
    codeLang: 'python',
    previewCode: `attn = softmax((Q @ K.T) / math.sqrt(d_k)) @ V\n# Scaled dot-product self-attention`,
    outcomes: [
      'Gradient descent, regularization & bias-variance mastery',
      'PyTorch autograd, CNNs & transformer attention',
      'Precision/recall calibration & MLOps deployment',
    ],
    modules: [
      {
        id: 'ml-1',
        title: '01. Autograd & Backpropagation',
        duration: '60 min',
        summary:
          'Trace chain-rule gradients across computational graphs to understand weight updates mathematically.',
        codeSnippet: `import torch\n\nx = torch.tensor([2.0], requires_grad=True)\ny = (x ** 3) + 4 * x\ny.backward()\nprint(x.grad)  # 3*(2^2) + 4 = 16.0`,
        keyTakeaway: 'Reverse-mode autodiff computes all parameter gradients in one pass.',
      },
      {
        id: 'ml-2',
        title: '02. Scaled Dot-Product Attention',
        duration: '70 min',
        summary:
          'Implement multi-head self-attention to capture long-range context across token sequences.',
        codeSnippet: `def attention(Q, K, V):\n  d_k = Q.shape[-1]\n  scores = (Q @ K.transpose(-2, -1)) / (d_k ** 0.5)\n  weights = torch.softmax(scores, dim=-1)\n  return weights @ V`,
        keyTakeaway: 'Scaling by sqrt(d_k) prevents vanishing softmax gradients.',
      },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-c-1',
    courseId: 'c-programming',
    courseName: 'C Programming',
    difficulty: 'Core',
    prompt: 'What is the value printed by *(arr + 2) if int arr[] = {12, 24, 36, 48}; on a standard 32-bit int architecture?',
    codeBlock: `int arr[] = {12, 24, 36, 48};\nint *p = arr;\nprintf("%d", *(p + 2));`,
    options: ['14', '24', '36', 'Undefined memory address'],
    correctIndex: 2,
    explanation:
      'Pointer addition advances by 2 * sizeof(int) bytes, landing directly on index 2, whose value is 36.',
  },
  {
    id: 'q-cpp-1',
    courseId: 'cpp',
    courseName: 'C++',
    difficulty: 'Applied',
    prompt: 'Why is std::unique_ptr preferred over raw new/delete pointers in modern C++?',
    options: [
      'It enables multiple owners to mutate the same resource concurrently',
      'It enforces exclusive ownership and deterministic RAII cleanup when leaving scope',
      'It disables compile-time type checking for faster builds',
      'It allocates objects on the CPU stack instead of the heap',
    ],
    correctIndex: 1,
    explanation:
      'std::unique_ptr guarantees single ownership with zero runtime memory overhead and destroys the object automatically even if an exception unwinds the stack.',
  },
  {
    id: 'q-java-1',
    courseId: 'java',
    courseName: 'Java',
    difficulty: 'Applied',
    prompt: 'In Java 21, what key scalability advantage do Virtual Threads offer over traditional OS platform threads?',
    options: [
      'They execute Python bytecode natively inside the JVM',
      'They unmount from carrier OS threads during blocking I/O, allowing millions of lightweight tasks',
      'They bypass garbage collection entirely',
      'They lock CPU cores exclusively for UI rendering',
    ],
    correctIndex: 1,
    explanation:
      'Virtual threads are managed by the JVM rather than the OS kernel, parking cheaply on blocking I/O without tying up scarce platform threads.',
  },
  {
    id: 'q-py-1',
    courseId: 'python',
    courseName: 'Python',
    difficulty: 'Core',
    prompt: 'What is the primary memory advantage of using yield in a Python generator function when scanning a 4 GB log file?',
    options: [
      'It compresses the file automatically with gzip',
      'It yields one item lazily at a time in O(1) memory instead of loading the entire dataset into RAM',
      'It compiles the function into machine code via LLVM',
      'It splits the loop across all GPU cores',
    ],
    correctIndex: 1,
    explanation:
      'Generators suspend execution state between yields, streaming arbitrarily large sequences in constant memory.',
  },
  {
    id: 'q-hc-1',
    courseId: 'html-css',
    courseName: 'HTML & CSS',
    difficulty: 'Core',
    prompt: 'Which CSS properties should be animated to maintain smooth 60fps compositor-only motion without triggering layout reflows?',
    options: [
      'width and margin-left',
      'top and height',
      'transform and opacity',
      'padding and border-width',
    ],
    correctIndex: 2,
    explanation:
      'transform and opacity are handled directly on the GPU compositor layer, avoiding costly layout recalculations and repaints.',
  },
  {
    id: 'q-js-1',
    courseId: 'javascript',
    courseName: 'JavaScript',
    difficulty: 'Deep Dive',
    prompt: 'What order will the console output when this JavaScript snippet executes?',
    codeBlock: `console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');`,
    options: ['A, B, C, D', 'A, D, B, C', 'A, D, C, B', 'C, A, D, B'],
    correctIndex: 2,
    explanation:
      'Synchronous logs (A, D) run first, then the microtask queue drains (Promise C) before the event loop picks up the macrotask (setTimeout B).',
  },
  {
    id: 'q-react-1',
    courseId: 'react',
    courseName: 'React',
    difficulty: 'Applied',
    prompt: 'What is the cleanest way to compute filtered search results from existing courses state and searchQuery state in React?',
    options: [
      'Store filteredCourses in another useState and sync it inside useEffect',
      'Compute the filtered array directly during render (optionally wrapped in useMemo)',
      'Mutate the original courses array inside an onChange handler',
      'Trigger a full window.location.reload() on each keystroke',
    ],
    correctIndex: 1,
    explanation:
      'Deriving state during render avoids redundant extra render passes and stale synchronization bugs caused by effect chains.',
  },
  {
    id: 'q-ai-1',
    courseId: 'artificial-intelligence',
    courseName: 'Artificial Intelligence',
    difficulty: 'Deep Dive',
    prompt: 'When is the A* search algorithm guaranteed to find the minimum-cost path to the goal?',
    options: [
      'Whenever the heuristic h(n) always returns 0 or higher than the true cost',
      'When the heuristic h(n) is admissible—it never overestimates the true remaining cost',
      'Only when the graph has fewer than 100 vertices',
      'When depth-first recursion replaces the priority queue',
    ],
    correctIndex: 1,
    explanation:
      'An admissible heuristic ensures f(n) = g(n) + h(n) never overestimates total path cost, guaranteeing optimality on tree search.',
  },
  {
    id: 'q-ml-1',
    courseId: 'machine-learning',
    courseName: 'Machine Learning',
    difficulty: 'Deep Dive',
    prompt: 'In Transformer self-attention, why are QK^T dot products divided by sqrt(d_k) prior to applying softmax?',
    codeBlock: `scores = (Q @ K.T) / math.sqrt(d_k)\nweights = softmax(scores)`,
    options: [
      'To convert floating-point tensors into integer indices',
      'To prevent large dot-product magnitudes from pushing softmax into tiny-gradient saturation zones',
      'To double the training batch size automatically',
      'To remove positional encodings from the input tokens',
    ],
    correctIndex: 1,
    explanation:
      'As dimensionality d_k grows, dot products grow in variance; dividing by sqrt(d_k) stabilizes variance to 1 so gradients remain healthy.',
  },
];

export const STUDY_MATERIALS: StudyMaterial[] = [
  {
    id: 'mat-dsa-complexity',
    title: 'Big-O & Memory Hierarchy Field Guide',
    courseId: 'cpp',
    courseName: 'C++ & C Systems',
    category: 'Systems',
    format: 'Complexity Sheet',
    readMinutes: 8,
    summary:
      'Concise lookup reference for time/space complexities across arrays, hash maps, balanced trees, and CPU cache latency hierarchies.',
    sections: [
      {
        heading: 'Core Container Operations',
        body: 'Contiguous vectors outperform pointer-chased linked lists even for moderate insertions due to L1/L2 CPU cache prefetching. Always benchmark cache locality alongside asymptotic Big-O.',
        code: `Vector Push Back:   O(1) amortized\nHash Table Lookup:  O(1) average · O(n) worst\nRed-Black Tree:     O(log n) search/insert/delete\nBinary Heap Push:   O(log n) · Peek O(1)`,
      },
      {
        heading: 'Hardware Latency Reference',
        body: 'L1 cache hits resolve in ~1 nanosecond, L2 in ~4 ns, main DRAM in ~80 ns, and NVMe SSD reads in ~25,000 ns. Reducing pointer indirection directly accelerates production throughput.',
      },
    ],
  },
  {
    id: 'mat-react-patterns',
    title: 'React 19 State & Architecture Blueprint',
    courseId: 'react',
    courseName: 'React & JavaScript',
    category: 'Web Engineering',
    format: 'Architecture Note',
    readMinutes: 10,
    summary:
      'Production rules for lifting state cleanly, eliminating unnecessary effects, and isolating high-frequency animations from React re-renders.',
    sections: [
      {
        heading: 'Isolate Imperative WebGL & Animation Refs',
        body: 'Mount Three.js or Canvas engines inside a dedicated ref container outside reactive HUD siblings. Store mutable parameters in useRef so UI toggles never reconstruct GPU contexts.',
        code: `const mountRef = useRef<HTMLDivElement>(null);\nuseEffect(() => {\n  const engine = initThreeScene(mountRef.current!);\n  return () => engine.dispose();\n}, []);`,
      },
      {
        heading: 'Derived State Rule',
        body: 'If a value can be calculated from existing props or state, compute it inline during render rather than storing duplicate synchronized state.',
      },
    ],
  },
  {
    id: 'mat-transformer-math',
    title: 'Transformer Attention & Optimization Notes',
    courseId: 'machine-learning',
    courseName: 'Machine Learning & AI',
    category: 'AI & Data',
    format: 'Reference Guide',
    readMinutes: 12,
    summary:
      'Mathematical breakdown of Query-Key-Value projections, residual LayerNorm stability, and AdamW weight decay schedules.',
    sections: [
      {
        heading: 'Multi-Head Projection Dimensions',
        body: 'Input embeddings of shape (B, T, d_model) are projected into H heads of dimension d_k = d_model / H, enabling parallel subspace attention across syntactic and semantic relationships.',
        code: `Q = X @ W_q  # (B, T, d_model) -> reshape (B, H, T, d_k)\nK = X @ W_k\nV = X @ W_v\nout = softmax((Q @ K.T) / sqrt(d_k)) @ V`,
      },
      {
        heading: 'Pre-Norm Residual Stability',
        body: 'Applying LayerNorm prior to the attention and MLP sublayers preserves clean gradient highways from output logits back to early embedding layers.',
      },
    ],
  },
  {
    id: 'mat-c-pointers',
    title: 'C Pointers, Stack Frames & Undefined Behavior',
    courseId: 'c-programming',
    courseName: 'C Programming',
    category: 'Systems',
    format: 'Reference Guide',
    readMinutes: 9,
    summary:
      'Visual mental model for pointer arithmetic, const correctness, valgrind sanitization, and safe buffer bounds.',
    sections: [
      {
        heading: 'Reading Complex Declarations Inside-Out',
        body: 'Use the clockwise/spiral rule: int *const ptr is a constant pointer to a mutable int, whereas const int *ptr is a mutable pointer to a constant int.',
        code: `const int *p1 = &val;   // value locked, pointer movable\nint *const p2 = &val;   // pointer locked, value mutable`,
      },
      {
        heading: 'Sanitizer Workflow',
        body: 'Compile every C/C++ assignment with -Wall -Wextra -fsanitize=address,undefined to catch out-of-bounds reads and dangling pointers immediately.',
      },
    ],
  },
  {
    id: 'mat-js-async',
    title: 'JavaScript Runtime & Promise Concurrency',
    courseId: 'javascript',
    courseName: 'JavaScript',
    category: 'Web Engineering',
    format: 'Reference Guide',
    readMinutes: 7,
    summary:
      'Practical guide to microtask queues, Promise combinators (all, race, allSettled), and debounced search architectures.',
    sections: [
      {
        heading: 'Choosing the Right Combinator',
        body: 'Use Promise.all when every branch is mandatory, Promise.allSettled for independent dashboard widgets, and Promise.race with AbortController for strict request timeouts.',
        code: `const results = await Promise.allSettled([\n  fetchCourses(),\n  fetchLeaderboard(),\n]);`,
      },
    ],
  },
  {
    id: 'mat-java-jvm',
    title: 'JVM Memory & Concurrency Quick Sheet',
    courseId: 'java',
    courseName: 'Java',
    category: 'Systems',
    format: 'Complexity Sheet',
    readMinutes: 8,
    summary:
      'Young/Old generation GC behavior, ZGC low-latency pauses, and thread-safe ConcurrentHashMap patterns.',
    sections: [
      {
        heading: 'Lock-Free Atomic Counters & Maps',
        body: 'Prefer LongAdder over AtomicLong under heavy thread contention, and use computeIfAbsent on ConcurrentHashMap for atomic cache population.',
        code: `cache.computeIfAbsent(courseId, id -> loadSyllabusFromDisk(id));`,
      },
    ],
  },
];

export const STUDENT_PROJECTS: StudentProject[] = [
  {
    id: 'proj-drone',
    title: 'AeroVision Autonomous LiDAR Drone',
    studentName: 'Rohan Kulkarni',
    university: 'B.Tech CSE · Final Year Capstone',
    track: 'AI & Embedded C++',
    techStack: ['C++20', 'ROS2', 'PyTorch', 'OpenCV'],
    summary:
      'Real-time SLAM obstacle avoidance pipeline running at 60Hz onboard an embedded edge GPU without GPS dependency.',
    impactMetric: '14ms inference latency · 98.4% obstacle recall',
    imageUrl: '/src/assets/images/project_autonomous_drone_1797506494353.jpg',
    repositorySlug: 'aerovision-slam-nav',
    architectureNotes: [
      'Lock-free ring buffer in C++20 transfers stereo depth frames directly to CUDA tensor memory.',
      'Quantized INT8 MobileNet-V3 depth estimator runs concurrently with an A* trajectory planner.',
      'Deterministic watchdog isolates flight-controller PWM loops from high-level neural inference.',
    ],
    sampleCode: `void TrajectoryPlanner::step(const PointCloud& scan) {\n  voxelGrid.downsample(scan, 0.05f);\n  auto path = aStar3D.solve(currentPose, targetWaypoint);\n  flightBus.publishSetpoint(path.nextVelocity());\n}`,
  },
  {
    id: 'proj-quantum',
    title: 'Aeterna Quantum Circuit IR Compiler',
    studentName: 'Elena Vance',
    university: 'M.S. Computer Science · Systems Lab',
    track: 'Systems & Compilers',
    techStack: ['C', 'C++', 'LLVM IR', 'Python'],
    summary:
      'Static optimization compiler reducing 2-qubit CNOT gate depth by 34% across superconducting quantum topologies.',
    impactMetric: '34% gate reduction · 12x faster transpilation',
    imageUrl: '/src/assets/images/project_quantum_compiler_1797506493442.jpg',
    repositorySlug: 'aeterna-qir-optimizer',
    architectureNotes: [
      'Custom SSA intermediate representation encodes qubit entanglement graphs.',
      'Peephole cancellation pass fuses adjacent single-qubit Euler rotations.',
      'Simulated annealing router maps logical qubits onto physical coupling constraints.',
    ],
    sampleCode: `PassResult GateFusionPass::run(QuantumModule& mod) {\n  for (auto& block : mod.blocks()) {\n    fuseAdjacentRotations(block);\n  }\n  return PassResult::modified();\n}`,
  },
  {
    id: 'proj-prosthetic',
    title: 'SynapseDrive Neural Bionic Hand',
    studentName: 'Maya Lin & Dev Patel',
    university: 'CSE & Robotics Honors Cohort',
    track: 'Machine Learning & Web Telemetry',
    techStack: ['Python', 'PyTorch', 'React', 'WebSockets'],
    summary:
      'Surface EMG gesture classifier translating forearm muscle signals into 12-DOF precision actuator grip control.',
    impactMetric: '96.2% gesture accuracy · 22ms end-to-end response',
    imageUrl: '/src/assets/images/project_neural_prosthetic_1797506493088.jpg',
    repositorySlug: 'synapsedrive-emg-control',
    architectureNotes: [
      '1D-CNN + GRU hybrid classifies 8 distinct grip intents from 250ms sliding EMG windows.',
      'Low-latency React WebGL telemetry dashboard visualizes real-time actuator torque and battery curves.',
      'On-device calibration adapts to electrode placement shifts in under 45 seconds.',
    ],
    sampleCode: `class EMGClassifier(nn.Module):\n  def forward(self, x):\n    feats = self.temporal_conv(x)\n    out, _ = self.gru(feats.transpose(1, 2))\n    return self.head(out[:, -1, :])`,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Ananya Sharma',
    role: 'Software Engineer',
    organization: 'CloudScale Systems (B.Tech CSE ’26)',
    outcome: 'Cleared 4 systems engineering interviews in 6 weeks',
    quote:
      'Before Codeverse, pointers and C++ move semantics felt abstract. Stepping through the memory layout modules and arena allocator labs turned low-level systems into my strongest interview round.',
  },
  {
    id: 'test-2',
    name: 'Marcus Chen',
    role: 'ML Research Intern',
    organization: 'DeepCompute Lab (M.S. CS)',
    outcome: 'Published undergraduate transformer benchmark paper',
    quote:
      'Most tutorials hide behind library wrappers. The Machine Learning track forced me to derive scaled dot-product attention and autograd from scratch—giving me real confidence during lab code reviews.',
  },
  {
    id: 'test-3',
    name: 'Priya Nair',
    role: 'Frontend Architect',
    organization: 'FinGrid Labs (CSE Honors)',
    outcome: 'Cut production dashboard bundle & re-renders by 42%',
    quote:
      'The React & JavaScript architecture notes taught me how the microtask queue and Fiber reconciliation actually work under load. Every project in my portfolio came from these tracks.',
  },
];

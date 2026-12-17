import { useMemo, useState } from 'react';
import { Bookmark, BookOpen, Download, Search, X } from 'lucide-react';
import { STUDY_MATERIALS } from '../data/codeverseData';
import { CourseCategory, StudyMaterial } from '../types/codeverse';

interface StudyMaterialsProps {
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
}

export function StudyMaterials({ bookmarkedIds, onToggleBookmark }: StudyMaterialsProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | CourseCategory>('All');
  const [activeGuide, setActiveGuide] = useState<StudyMaterial | null>(null);

  const filteredMaterials = useMemo(() => {
    return STUDY_MATERIALS.filter((item) => {
      const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.courseName.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [search, categoryFilter]);

  const handleDownloadMarkdown = (material: StudyMaterial) => {
    const content = [
      `# ${material.title}`,
      `${material.courseName} · ${material.format} · ${material.readMinutes} min read`,
      '',
      material.summary,
      '',
      ...material.sections.flatMap((sec) => [
        `## ${sec.heading}`,
        sec.body,
        sec.code ? `\n\`\`\`\n${sec.code}\n\`\`\`\n` : '',
      ]),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${material.id}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-400 mb-2">Engineering Reference Library</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white text-balance">
            Study Materials & Technical Cheatsheets
          </h1>
          <p className="text-slate-300 mt-3 text-base leading-relaxed">
            Distilled complexity matrices, memory layout diagrams, and production architecture notes
            ready for exam prep and technical interviews.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter study guides..."
            aria-label="Filter study guides"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 bg-[#070d1f] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {(['All', 'Systems', 'Web Engineering', 'AI & Data'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              categoryFilter === cat
                ? 'bg-blue-600 text-white'
                : 'border border-slate-800 bg-slate-900/50 text-slate-300 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Guides Grid */}
      {filteredMaterials.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center space-y-3">
          <p className="text-slate-300 font-medium">No study guides match "{search}".</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategoryFilter('All');
            }}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-white hover:bg-slate-700 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaterials.map((mat) => {
            const isBookmarked = bookmarkedIds.includes(mat.id);
            return (
              <article
                key={mat.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                    <span>
                      {mat.courseName} · {mat.format}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(mat.id)}
                      aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark study guide'}
                      className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        isBookmarked
                          ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300'
                          : 'border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <h2 className="font-display text-xl font-semibold text-white leading-snug">
                    {mat.title}
                  </h2>

                  <p className="text-sm text-slate-300 leading-relaxed">{mat.summary}</p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveGuide(mat)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Guide</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadMarkdown(mat)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>.MD</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Study Guide Reader Modal */}
      {activeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-reader-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
        >
          <div className="w-full max-w-3xl max-h-[88vh] overflow-hidden rounded-2xl border border-slate-700/60 bg-[#070c1b] shadow-2xl flex flex-col">
            <div className="px-6 py-5 border-b border-slate-800 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-cyan-400">
                  {activeGuide.courseName} · {activeGuide.format} · {activeGuide.readMinutes} min read
                </p>
                <h2 id="guide-reader-title" className="font-display text-2xl font-bold text-white mt-1">
                  {activeGuide.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Close guide reader"
                className="w-10 h-10 rounded-lg border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <p className="text-slate-300 text-base leading-relaxed">{activeGuide.summary}</p>
              {activeGuide.sections.map((section) => (
                <div key={section.heading} className="space-y-3 pt-2 border-t border-slate-800/80">
                  <h3 className="font-display text-lg font-semibold text-white">{section.heading}</h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {section.body}
                  </p>
                  {section.code && (
                    <pre className="p-4 rounded-xl border border-slate-800 bg-[#03060f] font-mono text-xs sm:text-sm text-cyan-100 overflow-x-auto leading-relaxed">
                      <code>{section.code}</code>
                    </pre>
                  )}
                </div>
              ))}
            </div>

            <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onToggleBookmark(activeGuide.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border border-slate-700 text-slate-200 hover:bg-slate-800 cursor-pointer"
              >
                <Bookmark className="w-3.5 h-3.5 text-cyan-400" />
                <span>
                  {bookmarkedIds.includes(activeGuide.id) ? 'Bookmarked' : 'Save Bookmark'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleDownloadMarkdown(activeGuide)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Markdown</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import React, { useState, useEffect, useMemo } from "react";
import { ArrowLeft, Sparkle, Clock, MagnifyingGlass, FileText, BookOpen } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { getEditorials, fetchEditorials, EditorialItem } from "../data/resourcesDb";

const ARTICLE_PROSE_CLASSES =
  "text-sm text-slate-700 leading-relaxed space-y-4 font-sans max-w-none " +
  "[&_h2]:text-xl [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-navy-950 [&_h2]:mt-6 [&_h2]:mb-2 [&_h2]:border-b [&_h2]:border-slate-100 [&_h2]:pb-2 " +
  "[&_h3]:text-lg [&_h3]:font-display [&_h3]:font-bold [&_h3]:text-navy-950 [&_h3]:mt-5 [&_h3]:mb-2 " +
  "[&_h4]:text-base [&_h4]:font-display [&_h4]:font-bold [&_h4]:text-brand-red [&_h4]:mt-4 [&_h4]:mb-1.5 " +
  "[&_p]:leading-relaxed [&_p]:text-slate-700 " +
  "[&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ul]:my-3 " +
  "[&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-2 [&_ol]:my-3 " +
  "[&_li]:text-slate-700 [&_li]:leading-relaxed " +
  "[&_strong]:font-bold [&_strong]:text-navy-950 " +
  "[&_em]:italic [&_em]:text-slate-800 " +
  "[&_blockquote]:border-l-4 [&_blockquote]:border-brand-red [&_blockquote]:bg-slate-50 [&_blockquote]:pl-4 [&_blockquote]:py-2.5 [&_blockquote]:pr-3 [&_blockquote]:rounded-r-xl [&_blockquote]:italic [&_blockquote]:text-slate-600 [&_blockquote]:my-4";

export default function DNAPage() {
  const navigate = useNavigate();
  const [editorials, setEditorials] = useState<EditorialItem[]>([]);
  const [selectedEdId, setSelectedEdId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("all");

  useEffect(() => {
    document.title = "DNA — Daily News Analysis | Approach IAS";
    const eds = getEditorials();
    setEditorials(eds);
    if (eds.length > 0) {
      setSelectedEdId(eds[0].id);
    }
    fetchEditorials().then((remoteEds) => {
      setEditorials(remoteEds);
      if (remoteEds.length > 0) {
        setSelectedEdId((prev) => prev || remoteEds[0].id);
      }
    });
  }, []);

  const syllabusFilters = useMemo(() => {
    const tags = new Set<string>();
    editorials.forEach((ed) => {
      const shortTag = ed.syllabusTag.split(" (")[0]?.trim() || ed.syllabusTag;
      if (shortTag) tags.add(shortTag);
    });
    return ["all", ...Array.from(tags)];
  }, [editorials]);

  const filteredEditorials = useMemo(() => {
    return editorials.filter((ed) => {
      const shortTag = ed.syllabusTag.split(" (")[0]?.trim() || ed.syllabusTag;
      if (selectedTag !== "all" && shortTag !== selectedTag) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        ed.title.toLowerCase().includes(q) ||
        ed.syllabusTag.toLowerCase().includes(q) ||
        ed.summary.toLowerCase().includes(q) ||
        ed.source.toLowerCase().includes(q)
      );
    });
  }, [editorials, searchQuery, selectedTag]);

  const activeEditorial =
    filteredEditorials.find((x) => x.id === selectedEdId) ||
    filteredEditorials[0] ||
    null;

  return (
    <div className="min-h-screen bg-slate-50/60 pb-20">
      {/* Hero Banner */}
      <section className="bg-[#171717] text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => navigate("/resources")}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white uppercase tracking-wider transition-colors cursor-pointer group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Resources</span>
            </button>
            <button
              onClick={() => navigate("/blogs")}
              className="flex items-center gap-1.5 text-xs font-mono font-bold text-brand-red-light hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Explore Companion Blogs</span>
            </button>
          </div>

          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/15 border border-brand-red/30 text-brand-red-light text-[10px] font-mono font-bold uppercase tracking-widest">
              <FileText className="w-3.5 h-3.5" />
              <span>Daily News Analysis (DNA)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight">
              Daily Editorial & Current Affairs Analysis
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Syllabus-mapped analysis of daily newspaper editorials, Supreme Court judgments, committee insights, and structured GS linkages curated by Approach IAS.
            </p>
          </div>

          {/* Syllabus Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {syllabusFilters.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedTag === tag
                    ? "bg-brand-red text-white shadow-xs"
                    : "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10"
                }`}
              >
                {tag === "all" ? "All Papers" : tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
        >
          {/* Left Panel: Search & Article List */}
          <div className="lg:col-span-1 bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-4 shadow-xs lg:sticky lg:top-24">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                <MagnifyingGlass className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search DNA by topic, GS paper, source..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-navy-300 font-semibold text-navy-950"
              />
            </div>

            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-1">
              {filteredEditorials.length} {filteredEditorials.length === 1 ? "Analysis" : "Analyses"} Available
            </div>

            <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
              {filteredEditorials.map((ed) => {
                const isSelected = activeEditorial?.id === ed.id;
                return (
                  <div
                    key={ed.id}
                    onClick={() => setSelectedEdId(ed.id)}
                    className={`p-4 rounded-2xl border transition duration-200 cursor-pointer text-left space-y-2 ${
                      isSelected
                        ? "bg-navy-950 border-navy-950 text-white shadow-xs"
                        : "bg-slate-50 border-slate-100 hover:border-slate-200 text-navy-950"
                    }`}
                  >
                    <div className="flex justify-between items-center gap-2">
                      <span
                        className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-md border ${
                          isSelected
                            ? "bg-navy-900 border-navy-800 text-brand-red-light"
                            : "bg-brand-red-light border-brand-red/10 text-brand-red"
                        }`}
                      >
                        {ed.syllabusTag.split(" (")[0] || ed.syllabusTag}
                      </span>
                      <span className={`text-[10px] font-mono ${isSelected ? "text-slate-400" : "text-slate-500"}`}>
                        {ed.date}
                      </span>
                    </div>
                    <h3 className="text-xs font-bold font-display leading-snug line-clamp-2">
                      {ed.title}
                    </h3>
                    <p className={`text-[11px] line-clamp-2 leading-relaxed ${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                      {ed.summary}
                    </p>
                  </div>
                );
              })}
              {filteredEditorials.length === 0 && (
                <p className="text-center text-xs text-slate-500 py-8 font-mono">
                  No DNA articles match your filter.
                </p>
              )}
            </div>
          </div>

          {/* Right Panel: Full Article Reader */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
            {!activeEditorial ? (
              <div className="p-12 text-center text-slate-400 font-mono text-xs">
                Select a Daily News Analysis article to read the complete breakdown.
              </div>
            ) : (
              <div className="flex flex-col">
                {activeEditorial.image && (
                  <div className="h-56 sm:h-64 w-full overflow-hidden border-b border-slate-100">
                    <img
                      src={activeEditorial.image}
                      alt={activeEditorial.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6 sm:p-10 space-y-6 text-left">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[10px] font-mono font-bold text-brand-red bg-brand-red-light px-2.5 py-0.5 rounded-md border border-brand-red/10 uppercase">
                        {activeEditorial.syllabusTag}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Published {activeEditorial.date} via {activeEditorial.source}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold font-display text-navy-950 leading-tight">
                      {activeEditorial.title}
                    </h2>
                  </div>

                  {/* Summary Focus Box */}
                  <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border-l-4 border-navy-900 text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                    <strong className="not-italic text-navy-950">Focus:</strong> {activeEditorial.summary}
                  </div>

                  {/* Article Body */}
                  <div
                    className={ARTICLE_PROSE_CLASSES}
                    dangerouslySetInnerHTML={{ __html: activeEditorial.content }}
                  />

                  {/* Takeaways Section */}
                  {activeEditorial.takeaways && activeEditorial.takeaways.length > 0 && (
                    <div className="p-5 sm:p-6 bg-navy-50 rounded-2xl border border-navy-100 space-y-3.5 text-left">
                      <h4 className="text-[11px] font-mono font-bold text-navy-950 uppercase tracking-widest flex items-center gap-1.5">
                        <Sparkle className="w-4 h-4 text-brand-red animate-pulse" />
                        Companion Takeaway Checklists
                      </h4>
                      <ul className="space-y-2.5">
                        {activeEditorial.takeaways.map((takeaway, tIdx) => (
                          <li key={tIdx} className="flex gap-2.5 items-start text-xs sm:text-sm text-navy-900 leading-relaxed font-semibold">
                            <span className="text-brand-red font-mono shrink-0">✔</span>
                            <span>{takeaway}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
}

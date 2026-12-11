import React, { useState, useEffect, useMemo } from "react";
import { ArrowLeft, Sparkle, Clock, MagnifyingGlass, BookOpen, FileText } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { getBlogs, fetchBlogs, BlogItem } from "../data/resourcesDb";

const BLOG_PROSE_CLASSES =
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

export default function BlogsPage() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    document.title = "Blogs & Aspirant Chronicles | Approach IAS";
    setBlogs(getBlogs());
    fetchBlogs().then((remoteBlogs) => {
      setBlogs(remoteBlogs);
    });
  }, []);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    blogs.forEach((b) => {
      if (b.category) cats.add(b.category);
    });
    return ["all", ...Array.from(cats)];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) => {
      if (selectedCategory !== "all" && b.category !== selectedCategory) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        b.title.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q)
      );
    });
  }, [blogs, searchQuery, selectedCategory]);

  const activeBlog = selectedBlogId ? blogs.find((x) => x.id === selectedBlogId) || null : null;

  return (
    <div className="min-h-screen bg-slate-50/60 pb-20">
      {/* Hero Banner */}
      <section className="bg-[#171717] text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => {
                if (activeBlog) {
                  setSelectedBlogId(null);
                } else {
                  navigate("/resources");
                }
              }}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white uppercase tracking-wider transition-colors cursor-pointer group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>{activeBlog ? "Back to All Blogs" : "Back to Resources"}</span>
            </button>
            <button
              onClick={() => navigate("/dna")}
              className="flex items-center gap-1.5 text-xs font-mono font-bold text-brand-red-light hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Explore Daily News Analysis (DNA)</span>
            </button>
          </div>

          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/15 border border-brand-red/30 text-brand-red-light text-[10px] font-mono font-bold uppercase tracking-widest">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Companion Chronicles</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight">
              Approach IAS Blogs & Aspirant Journeys
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Strategic blueprints, mental resilience essays, answer-writing frameworks, and honest experience logs from ex-aspirants who lived the UPSC grind.
            </p>
          </div>

          {!activeBlog && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-brand-red text-white shadow-xs"
                        : "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    {cat === "all" ? "All Categories" : cat}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-72">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                  <MagnifyingGlass className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search blogs..."
                  className="w-full bg-white/10 border border-white/15 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-red font-medium"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {activeBlog ? (
          <motion.div
            key={activeBlog.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start"
          >
            <div className="lg:col-span-3 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
              {activeBlog.image && (
                <div className="h-64 w-full overflow-hidden border-b border-slate-100">
                  <img src={activeBlog.image} alt={activeBlog.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-6 sm:p-10 space-y-6 text-left">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[10px] font-mono font-bold text-brand-red bg-brand-red-light px-2.5 py-0.5 rounded-md border border-brand-red/10 uppercase">
                      {activeBlog.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {activeBlog.readTime} • Published {activeBlog.date}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-navy-950 leading-tight">
                    {activeBlog.title}
                  </h2>
                  <div className="text-[11px] font-mono text-slate-500">
                    By <span className="font-bold text-navy-950">{activeBlog.author}</span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border-l-4 border-brand-red text-xs sm:text-sm text-slate-600 leading-relaxed italic font-semibold">
                  Abstract: {activeBlog.summary}
                </div>

                <div
                  className={BLOG_PROSE_CLASSES}
                  dangerouslySetInnerHTML={{ __html: activeBlog.content }}
                />
              </div>
            </div>

            {/* Side Support Widget */}
            <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-24">
              <div className="p-6 bg-navy-950 text-white rounded-3xl border border-navy-900 text-left space-y-4">
                <div className="w-10 h-10 bg-brand-red-light rounded-xl flex items-center justify-center text-brand-red">
                  <Sparkle className="w-5 h-5 animate-pulse" />
                </div>
                <h4 className="text-sm font-bold font-display">Need Profile Mentorship?</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  UPSC prep shouldn't be a lonely journey. Chat with our Companion chatbot for customized learning approaches or drop us an email for direct team support.
                </p>
                <button
                  onClick={() => navigate("/contact")}
                  className="w-full py-2.5 bg-brand-red hover:bg-brand-red-hover text-white text-[10px] font-mono font-bold uppercase tracking-widest rounded-xl transition duration-150 cursor-pointer text-center block shadow-md"
                >
                  Contact Companion Line
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredBlogs.map((blog) => (
              <motion.div
                key={blog.id}
                onClick={() => {
                  setSelectedBlogId(blog.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition duration-300 flex flex-col justify-between cursor-pointer text-left h-full"
              >
                <div>
                  {blog.image ? (
                    <div className="h-44 w-full overflow-hidden border-b border-slate-100">
                      <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="h-3 bg-brand-red w-full"></div>
                  )}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9px] font-mono font-bold text-brand-red bg-brand-red-light px-2.5 py-0.5 rounded-md border border-brand-red/10 uppercase">
                        {blog.category}
                      </span>
                      <span className="text-[9px] font-mono text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {blog.readTime}
                      </span>
                    </div>
                    <h3 className="text-base font-bold font-display text-navy-950 leading-snug line-clamp-2 hover:text-brand-red transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {blog.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-3 border-t border-slate-50 mt-4 flex items-center justify-between text-[10px] font-mono">
                  <div className="text-slate-500">
                    By <span className="font-bold text-navy-950">{blog.author}</span>
                  </div>
                  <div className="text-slate-400">{blog.date}</div>
                </div>
              </motion.div>
            ))}
            {filteredBlogs.length === 0 && (
              <div className="col-span-full py-12 text-center text-xs text-slate-400 font-mono">
                No blogs match your search or category filter.
              </div>
            )}
          </motion.div>
        )}
      </main>
    </div>
  );
}

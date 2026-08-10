import React from "react";
import { BookData, UPSC_BOOKS } from "../../data/bookshelfData";
import { 
  X, ArrowLeft, ArrowRight, ArrowSquareOut, CheckCircle, 
  Sparkle, Clock, BookOpen, Bookmark, ShieldCheck, Scales
} from "@phosphor-icons/react";
import { motion, AnimatePresence } from "motion/react";

interface BookDossierModalProps {
  book: BookData | null;
  onClose: () => void;
  onSelectBook: (book: BookData) => void;
}

export default function BookDossierModal({ book, onClose, onSelectBook }: BookDossierModalProps) {
  if (!book) return null;

  const currentIndex = UPSC_BOOKS.findIndex((b) => b.id === book.id);
  const prevBook = currentIndex > 0 ? UPSC_BOOKS[currentIndex - 1] : null;
  const nextBook = currentIndex < UPSC_BOOKS.length - 1 ? UPSC_BOOKS[currentIndex + 1] : null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 80 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        className="fixed top-20 right-4 bottom-4 z-40 w-[420px] max-w-[92vw] bg-white/95 backdrop-blur-2xl border border-slate-200/90 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden font-sans"
        id="book-dossier-panel"
      >
        {/* Header Ribbon */}
        <div className="p-6 border-b border-slate-100 flex items-start justify-between gap-4 bg-slate-50/60 shrink-0">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-brand-red text-white px-2 py-0.5 rounded">
                {book.gsPaperTag}
              </span>
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500 bg-slate-200/80 px-2 py-0.5 rounded">
                {book.categoryLabel}
              </span>
              {book.isOpenAccess && (
                <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded flex items-center gap-1">
                  <Sparkle className="w-3 h-3" />
                  Free Open Access
                </span>
              )}
            </div>
            <h3 className="text-xl font-display font-bold text-navy-950 leading-snug">
              {book.title}
            </h3>
            <p className="text-xs font-serif italic text-slate-600">
              by {book.author} · <span className="font-sans font-medium text-slate-400 not-italic">{book.edition}</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-200/60 transition-colors cursor-pointer shrink-0"
            title="Return to Shelf (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm text-slate-700 custom-scrollbar">
          
          {/* Why Vital Block */}
          <div className="p-4 rounded-xl bg-navy-50/60 border border-navy-100/80 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-navy-900 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-brand-red" />
              <span>Civil Services Significance</span>
            </div>
            <p className="text-xs text-navy-950 font-serif leading-relaxed italic">
              "{book.whyVital}"
            </p>
          </div>

          {/* Time Budget */}
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-150 text-xs">
            <Clock className="w-5 h-5 text-brand-red shrink-0" />
            <div>
              <span className="font-mono font-bold text-[10px] text-slate-400 uppercase tracking-wider block">Strategic Time Budget</span>
              <span className="font-medium text-slate-800">{book.revisionTimeBudget}</span>
            </div>
          </div>

          {/* How to Read Strategy */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-150 pb-2">
              <BookOpen className="w-4 h-4 text-brand-red" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                How Ex-Aspirants Read This Text
              </h4>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-600 leading-relaxed font-sans">
              {book.howToRead.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-brand-red-light text-brand-red text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* High Yield Chapters */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-150 pb-2">
              <Bookmark className="w-4 h-4 text-brand-red" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                High-Yield Chapters Priority List
              </h4>
            </div>
            <div className="space-y-1.5">
              {book.highYieldChapters.map((chap, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50/70 p-2.5 rounded-lg border border-slate-100">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{chap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Open Web Links & Official Sources */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2 border-b border-slate-150 pb-2">
              <ArrowSquareOut className="w-4 h-4 text-brand-red" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                Direct Web & Open Access Portals
              </h4>
            </div>
            
            <div className="space-y-2">
              <a
                href={book.directWebUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold py-3 px-4 rounded-xl transition duration-150 flex items-center justify-between shadow-xs hover:shadow-md cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <ArrowSquareOut className="w-4 h-4" />
                  <span>{book.openAccessLabel || "Open Direct Official Link"}</span>
                </div>
                <span className="text-[10px] font-mono opacity-80 uppercase">External ↗</span>
              </a>

              {book.alternateUrl && (
                <a
                  href={book.alternateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold py-2.5 px-4 rounded-xl border border-slate-200 transition duration-150 flex items-center justify-between shadow-2xs hover:border-slate-300 cursor-pointer"
                >
                  <span className="truncate">Alternate Government Portal / Archive</span>
                  <span className="text-[10px] font-mono text-slate-400 shrink-0">Open ↗</span>
                </a>
              )}
            </div>
            <p className="text-[10px] text-slate-400 italic">
              *Approaches to IAS provides direct deep-links to publicly available NCERT PDFs and open-access educational sources for student welfare.
            </p>
          </div>

        </div>

        {/* Footer Navigation Bar */}
        <div className="p-4 border-t border-slate-150 bg-slate-50/80 flex items-center justify-between gap-3 shrink-0">
          <button
            onClick={() => prevBook && onSelectBook(prevBook)}
            disabled={!prevBook}
            className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              prevBook ? "text-slate-700 hover:bg-slate-200" : "text-slate-300 cursor-not-allowed"
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Prev Hardcover</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-navy-950 hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
          >
            Put Back on Shelf
          </button>

          <button
            onClick={() => nextBook && onSelectBook(nextBook)}
            disabled={!nextBook}
            className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              nextBook ? "text-slate-700 hover:bg-slate-200" : "text-slate-300 cursor-not-allowed"
            }`}
          >
            <span className="hidden sm:inline">Next Hardcover</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </motion.div>
    </AnimatePresence>
  );
}

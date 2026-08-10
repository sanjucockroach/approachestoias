import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UPSC_BOOKS, CATEGORIES, BookData } from "../data/bookshelfData";
import ThreeBookShelf from "../components/bookshelf/ThreeBookShelf";
import BookDossierModal from "../components/bookshelf/BookDossierModal";
import logo from "../../assets/logo.jpg";
import { 
  MagnifyingGlass, ArrowLeft, BookOpen, Sparkle, 
  Funnel, ArrowsOutCardinal, Compass, CaretRight, Check
} from "@phosphor-icons/react";

export default function UPSCBookShelfPage() {
  const navigate = useNavigate();
  const [selectedBook, setSelectedBook] = useState<BookData | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showCategoryDrawer, setShowCategoryDrawer] = useState<boolean>(false);

  useEffect(() => {
    document.title = "UPSC 3D Book Shelf | The Complete Shelf | Approaches to IAS";
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col bg-[#fbf8f2] text-slate-900 font-sans select-none" id="upsc-3d-bookshelf-page">
      
      {/* 1. TOP EDITORIAL HEADER BAR */}
      <header className="z-30 h-18 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0 shadow-2xs">
        
        {/* Brand & Page Identity */}
        <div className="flex items-center gap-3.5 shrink-0">
          <button 
            onClick={() => navigate("/resources")}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-red uppercase tracking-wider transition-colors p-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            title="Back to Resources"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden md:inline">Resources</span>
          </button>

          <div className="h-6 w-px bg-slate-200 hidden md:block" />

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-200 bg-white p-0.5 shadow-xs shrink-0">
              <img src={logo} alt="Approaches to IAS" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-red">
                  The Complete Shelf
                </span>
                <span className="hidden sm:inline text-[10px] font-mono bg-amber-50 text-amber-800 border border-amber-200/80 px-1.5 py-0.2 rounded font-semibold">
                  3D Library
                </span>
              </div>
              <h1 className="text-base sm:text-lg font-display font-bold text-navy-950 leading-tight">
                UPSC Standard Bookshelf
              </h1>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md hidden lg:block">
          <div className="relative">
            <MagnifyingGlass className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, author, or GS paper (e.g. Laxmikanth, GS 2, NCERT)..."
              className="w-full bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-xs pl-9 pr-4 py-2 rounded-xl border border-slate-200 focus:border-brand-red focus:outline-hidden transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-mono"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Pills (Desktop) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setShowCategoryDrawer(!showCategoryDrawer)}
            className="flex lg:hidden items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-bold text-slate-700 cursor-pointer"
          >
            <Funnel className="w-3.5 h-3.5 text-brand-red" />
            <span>Categories</span>
          </button>

          <button
            onClick={() => navigate("/metro-map")}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 bg-[#171717] hover:bg-black text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer shadow-xs"
          >
            <Compass className="w-3.5 h-3.5 text-brand-red" />
            <span>Syllabus Metro Map</span>
          </button>
        </div>
      </header>

      {/* 2. CATEGORY FILTER TABS RIBBON */}
      <div className="z-20 bg-white/70 backdrop-blur-md border-b border-slate-200/60 px-4 sm:px-6 py-2 overflow-x-auto custom-scrollbar shrink-0 flex items-center gap-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 shrink-0 mr-1 hidden sm:inline">
          Categories:
        </span>
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setSelectedBook(null); // return to shelf if open
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                isActive 
                  ? "bg-navy-950 text-white shadow-xs" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy-950"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* 3. CORE 3D INTERACTIVE VIEWPORT */}
      <main className="relative flex-1 w-full overflow-hidden" id="bookshelf-3d-viewport">
        <ThreeBookShelf
          selectedBook={selectedBook}
          onSelectBook={setSelectedBook}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
        />

        {/* Slide-in Editorial Book Dossier Side Modal */}
        <BookDossierModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          onSelectBook={setSelectedBook}
        />
      </main>

      {/* 4. BOTTOM STATUS STRIP */}
      <footer className="z-20 h-10 bg-white/85 backdrop-blur-md border-t border-slate-200/60 px-4 sm:px-6 flex items-center justify-between text-[11px] font-mono text-slate-500 shrink-0">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-slate-700 font-bold">
            <BookOpen className="w-3.5 h-3.5 text-brand-red" />
            <span>19 Standard Hardcovers</span>
          </span>
          <span className="hidden md:inline text-slate-300">|</span>
          <span className="hidden md:inline">Drag to browse shelf · Click book to inspect 3D cover & open-access links</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[10px] uppercase text-brand-red font-bold">
            Approaches to IAS · Built on Resilience
          </span>
        </div>
      </footer>

    </div>
  );
}

import React, { useState } from "react";
import { Compass, BookOpen, Users, PhoneCall, List, X } from "@phosphor-icons/react";
import { motion, AnimatePresence } from "motion/react";
import logo from "../../assets/logo.jpg";
import { useLocation, useNavigate } from "react-router-dom";

interface HeaderProps {
  setResourcePhase?: (phase: "none" | "prelims" | "mains" | "integrity" | "editorials" | "blog") => void;
}

export default function Header({ setResourcePhase }: HeaderProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Helper to extract the active page from the pathname
  const activePage = location.pathname.split("/")[1] || "home";
  const isKAS = location.pathname.startsWith("/kas") || window.location.hostname.startsWith("kas.");

  const navItems = [
    { id: "home", label: "Home", icon: Compass },
    { id: "resources", label: "Our Resources", icon: BookOpen },
    { id: "about", label: "About Us", icon: Users },
    { id: "contact", label: "Contact Companion", icon: PhoneCall },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/50 backdrop-blur-2xl border-b border-white/60 shadow-[0_4px_30px_rgba(0,0,0,0.05)] transition-all duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div 
            onClick={() => {
              navigate(isKAS ? "/kas" : "/");
              setIsMobileMenuOpen(false);
            }} 
            className="flex items-center space-x-3 cursor-pointer group"
            id="header-logo-container"
          >
            <div className="w-[58px] h-[58px] bg-white rounded-lg border border-slate-200 overflow-hidden flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-105 shrink-0">
              <img src={logo} alt="Approaches to IAS Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-navy-950 block leading-none">
                {isKAS ? "Approaches to KAS" : "Approaches to IAS"}
              </span>
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block mt-0.5">
                {isKAS ? "KPSC & Karnataka Services" : "UPSC and Beyond"}
              </span>
            </div>
          </div>

          {/* Segment Switcher Toggle [ UPSC | KAS ] */}
          <div className="hidden lg:flex items-center p-1 bg-slate-100/90 border border-slate-200/80 rounded-xl text-[11px] font-mono font-bold tracking-wider select-none shadow-2xs">
            <button
              onClick={() => {
                navigate("/");
                setIsMobileMenuOpen(false);
              }}
              className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                !isKAS 
                  ? "bg-navy-950 text-white shadow-xs font-bold" 
                  : "text-slate-500 hover:text-navy-950 hover:bg-slate-200/60 font-medium"
              }`}
            >
              <span>🏛️ UPSC Engine</span>
            </button>
            <button
              onClick={() => {
                navigate("/kas");
                setIsMobileMenuOpen(false);
              }}
              className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                isKAS 
                  ? "bg-brand-red text-white shadow-xs font-bold" 
                  : "text-slate-500 hover:text-brand-red hover:bg-slate-200/60 font-medium"
              }`}
            >
              <span className="text-amber-300">⚜️</span>
              <span>KAS Engine</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-semibold uppercase tracking-widest" id="desktop-nav-menu">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              
              if (item.id === "resources") {
                return (
                  <div 
                    key={item.id}
                    className="relative group"
                    onMouseEnter={() => setShowDropdown(true)}
                    onMouseLeave={() => setShowDropdown(false)}
                  >
                    <button
                      id={`nav-btn-${item.id}`}
                      onClick={() => {
                        navigate("/resources");
                        if (setResourcePhase) setResourcePhase("none");
                      }}
                      className={`flex items-center space-x-1.5 py-1 transition-all duration-200 cursor-pointer ${
                        activePage === "resources" || activePage === "pyq-analysis" || activePage === "mains-pyq" || activePage === "mains-approach-answers" || activePage === "mains-theme-analysis" || activePage === "metro-map" || activePage === "constitution-explorer" || activePage === "governance-pioneers" || activePage === "mythology-ethics" || activePage === "admin"
                          ? "text-brand-red border-b-2 border-brand-red font-bold"
                          : "text-slate-500 hover:text-brand-red font-medium"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </button>
                    
                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {showDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ type: "spring", stiffness: 350, damping: 25 }}
                          style={{ transformOrigin: "top" }}
                          className="absolute top-full left-0 mt-1 w-64 bg-white/95 backdrop-blur-xl border border-white/60 rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] py-2 z-50 font-sans"
                        >
                          <div className="px-3 py-1 text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">
                            Flagship 3D & Interactive
                          </div>
                          <button
                            onClick={() => {
                              navigate("/bookshelf");
                              setShowDropdown(false);
                            }}
                            className="w-full text-left px-4 py-2 text-slate-800 hover:bg-amber-50/80 hover:text-brand-red font-bold uppercase tracking-wider transition-colors duration-150 flex items-center gap-2.5 cursor-pointer text-[10px]"
                          >
                            <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                            <span>UPSC 3D Book Shelf</span>
                          </button>
                          <button
                            onClick={() => {
                              navigate("/metro-map");
                              setShowDropdown(false);
                            }}
                            className="w-full text-left px-4 py-2 text-slate-800 hover:bg-blue-50/80 hover:text-brand-red font-bold uppercase tracking-wider transition-colors duration-150 flex items-center gap-2.5 cursor-pointer text-[10px]"
                          >
                            <span className="w-2 h-2 bg-blue-600 rounded-full" />
                            <span>Syllabus Metro Map</span>
                          </button>

                          <div className="my-1.5 border-t border-slate-150" />
                          <div className="px-3 py-1 text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">
                            Workspaces
                          </div>

                          <button
                            onClick={() => {
                              navigate("/resources");
                              if (setResourcePhase) setResourcePhase("prelims");
                              setShowDropdown(false);
                            }}
                            className="w-full text-left px-4 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-brand-red font-semibold uppercase tracking-wider transition-colors duration-150 flex items-center gap-2 cursor-pointer text-[10px]"
                          >
                            <span className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                            <span>Prelims Command System</span>
                          </button>
                          <button
                            onClick={() => {
                              navigate("/resources");
                              if (setResourcePhase) setResourcePhase("mains");
                              setShowDropdown(false);
                            }}
                            className="w-full text-left px-4 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-brand-red font-semibold uppercase tracking-wider transition-colors duration-150 flex items-center gap-2 cursor-pointer text-[10px]"
                          >
                            <span className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                            <span>Mains Blueprint Engine</span>
                          </button>
                          <button
                            onClick={() => {
                              navigate("/resources");
                              if (setResourcePhase) setResourcePhase("integrity");
                              setShowDropdown(false);
                            }}
                            className="w-full text-left px-4 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-brand-red font-semibold uppercase tracking-wider transition-colors duration-150 flex items-center gap-2 cursor-pointer text-[10px]"
                          >
                            <span className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                            <span>Integrity Workspace</span>
                          </button>
                          <button
                            onClick={() => {
                              navigate("/resources");
                              if (setResourcePhase) setResourcePhase("editorials");
                              setShowDropdown(false);
                            }}
                            className="w-full text-left px-4 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-brand-red font-semibold uppercase tracking-wider transition-colors duration-150 flex items-center gap-2 cursor-pointer text-[10px]"
                          >
                            <span className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                            <span>Daily Editorial Analysis</span>
                          </button>
                          <button
                            onClick={() => {
                              navigate("/resources");
                              if (setResourcePhase) setResourcePhase("blog");
                              setShowDropdown(false);
                            }}
                            className="w-full text-left px-4 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-brand-red font-semibold uppercase tracking-wider transition-colors duration-150 flex items-center gap-2 cursor-pointer text-[10px]"
                          >
                            <span className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                            <span>Companion Blogs</span>
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => navigate(`/${item.id}`)}
                  className={`flex items-center space-x-1.5 py-1 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "text-brand-red border-b-2 border-brand-red font-bold"
                      : "text-slate-500 hover:text-brand-red font-medium"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Login & Mobile Hamburger Container */}
          <div className="flex items-center space-x-3">
            {/* Login CTA (Desktop) */}
            <a
              id="header-login-btn"
              href="https://login.approachestoias.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex bg-brand-red hover:bg-brand-red-hover text-white px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wide uppercase transition-all duration-200 shadow-md hover:shadow-lg active:translate-y-0.5 items-center space-x-2 border border-brand-red"
            >
              <span>Login</span>
            </a>
            
            {/* Hamburger Button (Mobile) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden flex items-center justify-center p-2 rounded-lg text-slate-600 hover:text-brand-red hover:bg-slate-50 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <List className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-100 bg-white shadow-lg overflow-hidden absolute w-full left-0 top-full"
          >
            <div className="flex flex-col py-4 px-4 space-y-3">
              {/* Mobile Segment Switcher */}
              <div className="flex items-center p-1 bg-slate-100 border border-slate-200 rounded-xl text-xs font-mono font-bold tracking-wider select-none mb-2">
                <button
                  onClick={() => {
                    navigate("/");
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex-1 py-2 rounded-lg transition-all text-center ${
                    !isKAS 
                      ? "bg-navy-950 text-white shadow-xs" 
                      : "text-slate-600 hover:bg-slate-200/60"
                  }`}
                >
                  🏛️ UPSC Engine
                </button>
                <button
                  onClick={() => {
                    navigate("/kas");
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex-1 py-2 rounded-lg transition-all text-center ${
                    isKAS 
                      ? "bg-brand-red text-white shadow-xs" 
                      : "text-slate-600 hover:bg-slate-200/60"
                  }`}
                >
                  ⚜️ KAS Engine
                </button>
              </div>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      navigate(`/${item.id}`);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-widest transition-all ${
                      isActive
                        ? "bg-navy-50 text-brand-red"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              <div className="pt-4 mt-2 border-t border-slate-100">
                <a
                  href="https://login.approachestoias.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full bg-brand-red hover:bg-brand-red-hover text-white px-5 py-3 rounded-lg text-sm font-semibold tracking-wide uppercase transition-all duration-200 shadow-sm"
                >
                  <span>Login</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, BookOpen, Sparkle, ArrowRight, CheckCircle, 
  CaretDown, CaretUp, MagnifyingGlass, ShieldCheck, FileText, 
  Trophy, Brain, Star, ListNumbers, Scales, GraduationCap, MapTrifold, Globe
} from "@phosphor-icons/react";
import logo from "../../assets/logo.jpg";

// The 5 Exclusive Product Showcases
interface KASProduct {
  id: string;
  title: string;
  kannadaTitle: string;
  tag: string;
  kannadaTag: string;
  description: string;
  kannadaDescription: string;
  badge: string;
  badgeColor: string;
  features: string[];
  kannadaFeatures: string[];
  ctaLabel: string;
  kannadaCtaLabel: string;
}

const KAS_PRODUCTS: KASProduct[] = [
  {
    id: "kas-mains-gs1",
    title: "KPSC MAINS GS1 Notes",
    kannadaTitle: "ಕೆಪಿಎಸ್‌ಸಿ ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಜಿಎಸ್-೧ ಸಮಗ್ರ ಮಾರ್ಗದರ್ಶಿ ಟಿಪ್ಪಣಿಗಳು",
    tag: "GS Paper I · History, Society & Economy",
    kannadaTag: "ಇತಿಹಾಸ, ಸಮಾಜ ಮತ್ತು ಕರ್ನಾಟಕ ಅರ್ಥವ್ಯವಸ್ಥೆ",
    description: "Complete analytical coverage of History & Cultural Heritage of India & Karnataka (6 Units), Social & Political Perspectives (7 Units), and Indian & Karnataka Economy, Planning & Data Analysis (8 Units).",
    kannadaDescription: "ಭಾರತ ಮತ್ತು ಕರ್ನಾಟಕದ ಇತಿಹಾಸ, ಸಾಂಸ್ಕೃತಿಕ ಪರಂಪರೆ, ಸಾಮಾಜಿಕ-ರಾಜಕೀಯ ಪ್ರಕ್ರಿಯೆಗಳು ಹಾಗೂ ಕರ್ನಾಟಕದ ಅರ್ಥವ್ಯವಸ್ಥೆಯ ಸಮಗ್ರ ಅಧ್ಯಯನ ವಸ್ತು.",
    badge: "GS1 Core Notes",
    badgeColor: "bg-amber-500 text-white",
    features: [
      "Kadambas to Vijayanagara & Freedom Movement in Karnataka (Unit 3 & 4)",
      "Post-Independence Consolidation & Backward Class Reports (Havanur, Venkataswamy, Chinnappa Reddy)",
      "Karnataka Economy & Regional Imbalance (Nanjundappa Committee Report)",
      "Data Collection & Quantitative Aptitude Workout Diagrams"
    ],
    kannadaFeatures: [
      "ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯದಿಂದ ಕರ್ನಾಟಕದ ಏಕೀಕರಣ ಚಳುವಳಿ (೧೯೫೬)",
      "ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಆಯೋಗಗಳ ವರದಿಗಳು (ಹಾವನೂರು, ವೆಂಕಟಸ್ವಾಮಿ, ಚಿನ್ನಪ್ಪರೆಡ್ಡಿ)",
      "ಕರ್ನಾಟಕ ಅರ್ಥವ್ಯವಸ್ಥೆ ಮತ್ತು ಪ್ರಾದೇಶಿಕ ಅಸಮತೋಲನ (ನಂಜುಂಡಪ್ಪ ಸಮಿತಿ ವರದಿ)",
      "ಅಂಕಿಅಂಶಗಳ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಗಣಿತ ಸಮಸ್ಯೆಗಳು"
    ],
    ctaLabel: "Access GS1 Notes Blueprint",
    kannadaCtaLabel: "ಜಿಎಸ್-೧ ಟಿಪ್ಪಣಿಗಳನ್ನು ವೀಕ್ಷಿಸಿ"
  },
  {
    id: "kas-mains-gs2",
    title: "KPSC MAINS GS2 Notes",
    kannadaTitle: "ಕೆಪಿಎಸ್‌ಸಿ ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಜಿಎಸ್-೨ ಸಮಗ್ರ ಮಾರ್ಗದರ್ಶಿ ಟಿಪ್ಪಣಿಗಳು",
    tag: "GS Paper II · Geography, Constitution & Public Admin",
    kannadaTag: "ಭೂಗೋಳ, ಸಂವಿಧಾನ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಆಡಳಿತ",
    description: "Master Physical Geography of World, India & Karnataka, Indian Constitution Landmark Amendments, Welfare Mechanisms, Public Administration, POSDCORB Management & International Relations.",
    kannadaDescription: "ವಿಶ್ವ, ಭಾರತ ಮತ್ತು ಕರ್ನಾಟಕದ ಭೂಗೋಳ, ಭಾರತೀಯ ಸಂವಿಧಾನದ ಪ್ರಮುಖ ತಿದ್ದುಪಡಿಗಳು, ಸಾರ್ವಜನಿಕ ಆಡಳಿತ ಹಾಗೂ ಅಂತರರಾಷ್ಟ್ರೀಯ ಸಂಬಂಧಗಳು.",
    badge: "GS2 Governance Notes",
    badgeColor: "bg-blue-600 text-white",
    features: [
      "Physiographic Divisions & Agro-Climatic Zones of Karnataka",
      "Article 371J Special Provisions for Kalyana-Karnataka Region",
      "Public Admin & POSDCORB Management Tools (PERT, CPM, SWOT)",
      "Karnataka Sakala Act 2011 & State Lokayukta Governance Precedents"
    ],
    kannadaFeatures: [
      "ಕರ್ನಾಟಕದ ನೈಸರ್ಗಿಕ ವಿಭಾಗಗಳು, ನದಿಗಳು ಮತ್ತು ಕೃಷಿ-ಹವಾಮಾನ ವಲಯಗಳು",
      "ಕಲ್ಯಾಣ-ಕರ್ನಾಟಕ ಭಾಗದ ಕಾಯ್ದೆ ಅನುಚ್ಛೇದ ೩೭೧(ಜೆ) ವಿಶೇಷ ಸೌಲಭ್ಯಗಳು",
      "ಸಾರ್ವಜನಿಕ ಆಡಳಿತ ತತ್ವಗಳು ಮತ್ತು ನಿರ್ವಹಣಾ ತಂತ್ರಜ್ಞಾನಗಳು",
      "ಕರ್ನಾಟಕ ಸಕಾಲ ಕಾಯ್ದೆ ೨೦೧೧ ಮತ್ತು ಲೋಕಾಯುಕ್ತ ಆಡಳಿತ ಸುಧಾರಣೆಗಳು"
    ],
    ctaLabel: "Access GS2 Notes Blueprint",
    kannadaCtaLabel: "ಜಿಎಸ್-೨ ಟಿಪ್ಪಣಿಗಳನ್ನು ವೀಕ್ಷಿಸಿ"
  },
  {
    id: "kas-mains-gs3",
    title: "KPSC MAINS GS3 Notes",
    kannadaTitle: "ಕೆಪಿಎಸ್‌ಸಿ ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಜಿಎಸ್-೩ ಸಮಗ್ರ ಮಾರ್ಗದರ್ಶಿ ಟಿಪ್ಪಣಿಗಳು",
    tag: "GS Paper III · Science, Agriculture & Environment",
    kannadaTag: "ವಿಜ್ಞಾನ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ, ಕೃಷಿ ಹಾಗೂ ಪರಿಸರ",
    description: "In-depth breakdown of Information Technology, Space Science (Chandrayaan/INSAT), Natural & Life Sciences, Agriculture & Bio-Tech in Karnataka (KMF, Sericulture), and Western Ghats Biodiversity Conservation.",
    kannadaDescription: "ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ, ಬಾಹ್ಯಾಕಾಶ ವಿಜ್ಞಾನ, ಕೃಷಿ ಮತ್ತು ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ (ರೇಷ್ಮೆ ಬೆಳೆ, ಕೆಎಂಎಫ್), ಹಾಗೂ ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಪರಿಸರ ಮತ್ತು ಜೀವವೈವಿಧ್ಯತೆ.",
    badge: "GS3 S&T Notes",
    badgeColor: "bg-emerald-600 text-white",
    features: [
      "Karnataka IT Policy, E-Governance & Digital Divide Prevention",
      "Horticulture & Sericulture Systems in Karnataka Economy",
      "Western Ghats Biodiversity Hotspots & Disaster Management",
      "Renewable Energy Potential (Solar, Wind & Hydel in Karnataka)"
    ],
    kannadaFeatures: [
      "ಕರ್ನಾಟಕದ ಐಟಿ ನೀತಿ, ಇ-ಆಡಳಿತ ಮತ್ತು ಡಿಜಿಟಲ್ ಮೂಲಸೌಕರ್ಯ",
      "ಕರ್ನಾಟಕದಲ್ಲಿ ತೋಟಗಾರಿಕೆ ಮತ್ತು ರೇಷ್ಮೆ ಕೃಷಿ ಅಭಿವೃದ್ಧಿ",
      "ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಜೀವವೈವಿಧ್ಯ ತಾಣಗಳು ಮತ್ತು ದುರಂತ ನಿರ್ವಹಣೆ",
      "ಪುನರುತ್ಪಾದನೀಯ ಇಂಧನ ಸಂಪನ್ಮೂಲಗಳು (ಸೌರ, ಪವನ ಮತ್ತು ಜಲವಿದ್ಯುತ್)"
    ],
    ctaLabel: "Access GS3 Notes Blueprint",
    kannadaCtaLabel: "ಜಿಎಸ್-೩ ಟಿಪ್ಪಣಿಗಳನ್ನು ವೀಕ್ಷಿಸಿ"
  },
  {
    id: "kas-mains-gs4",
    title: "KPSC MAINS GS4 Notes",
    kannadaTitle: "ಕೆಪಿಎಸ್‌ಸಿ ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಜಿಎಸ್-೪ ನೀತಿಶಾಸ್ತ್ರ ಮತ್ತು ಮನೋಭಾವ",
    tag: "GS Paper IV · Ethics, Integrity & Aptitude",
    kannadaTag: "ನೀತಿಶಾಸ್ತ್ರ, ಸತ್ಯನಿಷ್ಠೆ ಮತ್ತು ಸಾಮರ್ಥ್ಯ",
    description: "Essence & Determinants of Ethics in Public Administration, Human Values, Moral Thinkers of Karnataka & India, Public Service Aptitude, and Real-Life Applied Karnataka Administrative Case Studies.",
    kannadaDescription: "ಸಾರ್ವಜನಿಕ ಆಡಳಿತದಲ್ಲಿ ನೀತಿಶಾಸ್ತ್ರ, ಮಾನವ ಮೌಲ್ಯಗಳು, ಭಾರತ ಮತ್ತು ಕರ್ನಾಟಕದ ತತ್ವಜ್ಞಾನಿಗಳು ಹಾಗೂ ಆಡಳಿತಾತ್ಮಕ ಕೇಸ್ ಸ್ಟಡಿಗಳು.",
    badge: "GS4 Ethics Notes",
    badgeColor: "bg-purple-600 text-white",
    features: [
      "Philosophical Basis of Governance & Lessons from Indian Reformers",
      "Probity in Public Service, RTI, Code of Conduct & Citizen Charters",
      "Emotional Intelligence & Decision Making in State Administration",
      "Structured 5-Step Framework for KPSC Applied Case Studies"
    ],
    kannadaFeatures: [
      "ಆಡಳಿತದ ತತ್ವಶಾಸ್ತ್ರ ಮತ್ತು ಮಹಾನ್ ನಾಯಕರ ಜೀವನ ಮೌಲ್ಯಗಳು",
      "ಸಾರ್ವಜನಿಕ ಸೇವೆಯಲ್ಲಿ ಪ್ರಾಮಾಣಿಕತೆ, ಮಾಹಿತಿ ಹಕ್ಕು ಕಾಯ್ದೆ (ಆರ್‌ಟಿಐ)",
      "ಭಾವನಾತ್ಮಕ ಬುದ್ಧಿವಂತಿಕೆ ಮತ್ತು ಆಡಳಿತಾತ್ಮಕ ನಿರ್ಧಾರ ಕೈಗೊಳ್ಳುವಿಕೆ",
      "ಕೆಪಿಎಸ್‌ಸಿ ಪ್ರಾಯೋಗಿಕ ಕೇಸ್ ಸ್ಟಡಿಗಳ ಉತ್ತರ ರಚನಾ ಮಾದರಿ"
    ],
    ctaLabel: "Access GS4 Notes Blueprint",
    kannadaCtaLabel: "ಜಿಎಸ್-೪ ಟಿಪ್ಪಣಿಗಳನ್ನು ವೀಕ್ಷಿಸಿ"
  },
  {
    id: "kas-test-series",
    title: "KPSC TEST SERIES (200 Tests, 20,000 Questions)",
    kannadaTitle: "ಕೆಪಿಎಸ್‌ಸಿ ಸಮಗ್ರ ಮಾದರಿ ಪರೀಕ್ಷಾ ಸರಣಿ (೨೦೦ ಪರೀಕ್ಷೆಗಳು, ೨೦,೦೦೦ ಪ್ರಶ್ನೆಗಳು)",
    tag: "Flagship Prelims & Mains Diagnostic Engine",
    kannadaTag: "ಪೂರ್ವಭಾವಿ ಮತ್ತು ಮುಖ್ಯ ಪರೀಕ್ಷೆಗಳ ಪ್ರಶ್ನೋತ್ತರ ಸರಣಿ",
    description: "The ultimate KPSC test battery covering 200 full-length & sectional tests with 20,000 high-yield questions mapped to KPSC Prelims Paper 1 & 2 and Mains GS1-GS4 with bilingual explanations.",
    kannadaDescription: "೨೦೦ ಪೂರ್ಣಪ್ರಮಾಣದ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ೨೦,೦೦೦ ಉನ್ನತ ಮಟ್ಟದ ಪ್ರಶ್ನೆಗಳನ್ನು ಒಳಗೊಂಡ ಕೆಪಿಎಸ್‌ಸಿ ಪರೀಕ್ಷಾ ಸರಣಿ.",
    badge: "Flagship Test Engine",
    badgeColor: "bg-brand-red text-white font-bold",
    features: [
      "200 Sectional & Full-Length Mock Examinations (Bilingual English & Kannada)",
      "20,000 High-Yield Questions with Step-by-Step Diagnostic Explanations",
      "KPSC Trap Analytics: Catch state statistical, chronological & options tricks",
      "Compulsory Kannada & General English Qualifying Test Papers Included"
    ],
    kannadaFeatures: [
      "೨೦೦ ವಿಭಾಗೀಯ ಮತ್ತು ಸಂಪೂರ್ಣ ಮಾದರಿ ಪರೀಕ್ಷೆಗಳು (ದ್ವಿಭಾಷಾ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್)",
      "೨೦,೦೦೦ ಪ್ರಮುಖ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ವಿವರವಾದ ಪರಿಹಾರಗಳು",
      "ಕೆಪಿಎಸ್‌ಸಿ ಪ್ರಶ್ನೆಗಳ ತಾಂತ್ರಿಕ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಟ್ರ್ಯಾಪ್ ಪತ್ತೆ",
      "ಕಡ್ಡಾಯ ಕನ್ನಡ ಮತ್ತು ಸಾಮಾನ್ಯ ಇಂಗ್ಲಿಷ್ ಅರ್ಹತಾ ಪರೀಕ್ಷಾ ಹಾಳೆಗಳು"
    ],
    ctaLabel: "Enroll in KAS Test Series",
    kannadaCtaLabel: "ಪರೀಕ್ಷಾ ಸರಣಿಗೆ ನೋಂದಾಯಿಸಿ"
  }
];

export default function KASHome() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"prelims" | "mains">("prelims");
  const [openAccordion, setOpenAccordion] = useState<string | null>("prelims-p1");
  const [syllabusSearch, setSyllabusSearch] = useState<string>("");

  useEffect(() => {
    document.title = "Approaches to KAS | KPSC Gazetted Probationers Engine | ೨೦೨೬";
    window.scrollTo(0, 0);
  }, []);

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-900 font-sans selection:bg-brand-red-light selection:text-navy-950" id="kas-landing-page">
      
      {/* 1. HERO SECTION (BILINGUAL) */}
      <section className="relative overflow-hidden pt-12 pb-20 border-b border-slate-200/80 bg-gradient-to-b from-white via-[#faf8f5] to-[#f4efe6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-4xl mx-auto space-y-6">
            
            {/* Top Badge */}
            <div className="inline-flex flex-col items-center gap-1">
              <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-widest bg-brand-red-light px-4 py-1.5 rounded-full border border-brand-red/15 shadow-2xs">
                Approaches to KAS · KPSC Gazetted Probationers Engine
              </span>
              <span className="text-[11px] font-mono font-bold text-amber-800 bg-amber-100/80 px-3 py-0.5 rounded-md">
                ಕೆಪಿಎಸ್‌ಸಿ ಗಜೆಟೆಡ್ ಪ್ರೊಬೇಷನರ್ಸ್ ಪರೀಕ್ಷಾ ವೇದಿಕೆ
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-navy-950 leading-tight">
                Architecting Administrative Persistence for <span className="text-brand-red">KPSC KAS</span>
              </h1>
              <p className="text-lg sm:text-2xl font-serif text-amber-900 font-medium">
                ಕರ್ನಾಟಕ ನಾಗರಿಕ ಸೇವಾ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಯಶಸ್ಸು ಸಾಧಿಸಲು ಉನ್ನತ ಮಟ್ಟದ ತಯಾರಿ ವೇದಿಕೆ
              </p>
            </div>

            {/* Paragraph Description */}
            <div className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto space-y-2">
              <p>
                We do not sell generic Kannada PDF compilations or copy-pasted notes. We engineer high-yield KPSC Mains GS1-GS4 notes, 200+ Test Series (20,000 Questions), and the official bilingual syllabus diagnostic engine to build your state administrative rank.
              </p>
              <p className="text-xs sm:text-sm font-sans text-slate-500 italic">
                ಕೆಪಿಎಸ್‌ಸಿ ಪರೀಕ್ಷೆಯ ಪ್ರತಿಯೊಂದು ಹಂತದಲ್ಲೂ ನಿಖರತೆ, ಸ್ಪಷ್ಟತೆ ಮತ್ತು ಯಶಸ್ಸನ್ನು ಸಾಧಿಸಲು ನವೀನ ಮಾರ್ಗದರ್ಶಿ.
              </p>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href="#kas-products"
                className="w-full sm:w-auto bg-brand-red hover:bg-brand-red-hover text-white text-xs sm:text-sm font-bold uppercase tracking-wider py-4 px-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Explore KAS Products</span>
                <span className="text-[11px] opacity-80">(ಉತ್ಪನ್ನಗಳು)</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#kas-syllabus"
                className="w-full sm:w-auto bg-navy-950 hover:bg-black text-white text-xs sm:text-sm font-bold uppercase tracking-wider py-4 px-8 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>KPSC Official Syllabus</span>
                <span className="text-[11px] opacity-80">(ಪಠ್ಯಕ್ರಮ)</span>
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 max-w-3xl mx-auto text-left">
              <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                <span className="text-2xl font-display font-bold text-navy-950 block">GS 1 – GS 4</span>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Mains Notes</span>
                <span className="text-[10px] font-sans text-amber-800 font-semibold block">ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಟಿಪ್ಪಣಿಗಳು</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                <span className="text-2xl font-display font-bold text-brand-red block">200 Tests</span>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">20,000 Questions</span>
                <span className="text-[10px] font-sans text-amber-800 font-semibold block">೨೦,೦೦೦ ಪ್ರಶ್ನೆಗಳು</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                <span className="text-2xl font-display font-bold text-navy-950 block">Bilingual</span>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">English & Kannada</span>
                <span className="text-[10px] font-sans text-amber-800 font-semibold block">ದ್ವಿಭಾಷಾ ಸರಣಿ</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                <span className="text-2xl font-display font-bold text-emerald-700 block">KPSC 2026</span>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Official Syllabus</span>
                <span className="text-[10px] font-sans text-amber-800 font-semibold block">ಅಧಿಕೃತ ಪಠ್ಯಕ್ರಮ</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. THE 5 EXCLUSIVE KAS PRODUCT SHOWCASES */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12" id="kas-products">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-widest bg-brand-red-light px-3.5 py-1 rounded-full border border-brand-red/10">
            Exclusive Product Suite · ಕೆಎಎಸ್ ಉತ್ಪನ್ನಗಳ ವಿವರಣೆ
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-950">
            KAS Flagship Learning Products
          </h2>
          <p className="text-base font-serif text-amber-900">
            ಕೆಪಿಎಸ್‌ಸಿ ಕೆಎಎಸ್ ಅಭ್ಯರ್ಥಿಗಳಿಗಾಗಿ ಸಿದ್ಧಪಡಿಸಿದ ೫ ಪ್ರಮುಖ ಅಧ್ಯಯನ ಉತ್ಪನ್ನಗಳು
          </p>
        </div>

        {/* 5 Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {KAS_PRODUCTS.map((prod, idx) => (
            <motion.div
              key={prod.id}
              whileHover={{ y: -6 }}
              className={`rounded-2xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative ${
                prod.id === "kas-test-series" ? "lg:col-span-2 border-2 border-brand-red/30 bg-gradient-to-br from-white via-slate-50 to-amber-50/40" : ""
              }`}
            >
              <div className="p-7 space-y-5">
                
                {/* Badge & Tag */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-2xs ${prod.badgeColor}`}>
                    {prod.badge}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                    Product #{idx + 1}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-1.5">
                  <h3 className="text-xl font-display font-bold text-navy-950 leading-snug">
                    {prod.title}
                  </h3>
                  <p className="text-xs font-sans text-amber-900 font-semibold leading-relaxed">
                    {prod.kannadaTitle}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400">
                    {prod.tag}
                  </p>
                </div>

                {/* Descriptions */}
                <div className="space-y-1 text-xs text-slate-600 leading-relaxed">
                  <p>{prod.description}</p>
                  <p className="text-slate-500 font-sans italic text-[11px]">{prod.kannadaDescription}</p>
                </div>

                {/* Feature Bullet Checklist */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    Key Coverage Highlights / ಪ್ರಮುಖ ವಿವರಗಳು:
                  </span>
                  <div className="space-y-2">
                    {prod.features.map((feat, fIdx) => (
                      <div key={fIdx} className="space-y-0.5 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        <div className="flex items-start gap-2 font-medium">
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                        <p className="pl-6 text-[11px] text-amber-900 font-sans italic">{prod.kannadaFeatures[fIdx]}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Card Footer CTA */}
              <div className="p-6 bg-slate-50/80 border-t border-slate-150 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-navy-950 block">{prod.ctaLabel}</span>
                  <span className="text-[11px] font-sans text-amber-800 block">{prod.kannadaCtaLabel}</span>
                </div>
                <button
                  onClick={() => alert(`Enquiry for ${prod.title}. Please contact companion via chatbot.`)}
                  className="w-full sm:w-auto bg-navy-950 hover:bg-black text-white text-xs font-bold uppercase tracking-wider py-3 px-5 rounded-xl transition duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-xs shrink-0"
                >
                  <span>Access Notes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </section>

      {/* 3. VERBATIM OFFICIAL KPSC KAS SYLLABUS SECTION (EXPANDABLE ACCORDIONS) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10" id="kas-syllabus">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-widest bg-brand-red-light px-3.5 py-1 rounded-full border border-brand-red/10">
            Official KPSC Syllabus · ಅಧಿಕೃತ ಕೆಪಿಎಸ್‌ಸಿ ಪಠ್ಯಕ್ರಮ
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-950">
            KPSC KAS Official Examination Syllabus
          </h2>
          <p className="text-base font-serif text-amber-900">
            ಪೂರ್ವಭಾವಿ ಮತ್ತು ಮುಖ್ಯ ಪರೀಕ್ಷೆಯ ಸಂಪೂರ್ಣ ಅಧಿಕೃತ ಪಠ್ಯಕ್ರಮ ವಿವರಣೆ (Click to Expand)
          </p>
        </div>

        {/* Tab Switcher: Prelims vs Mains */}
        <div className="flex items-center justify-center gap-3 bg-slate-200/80 p-1.5 rounded-2xl max-w-md mx-auto">
          <button
            onClick={() => setActiveTab("prelims")}
            className={`flex-1 py-3 px-6 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer text-center ${
              activeTab === "prelims"
                ? "bg-navy-950 text-white shadow-md"
                : "text-slate-700 hover:text-navy-950"
            }`}
          >
            <span>Prelims Syllabus (ಪೂರ್ವಭಾವಿ)</span>
          </button>

          <button
            onClick={() => setActiveTab("mains")}
            className={`flex-1 py-3 px-6 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer text-center ${
              activeTab === "mains"
                ? "bg-brand-red text-white shadow-md"
                : "text-slate-700 hover:text-brand-red"
            }`}
          >
            <span>Mains Syllabus (ಮುಖ್ಯ ಪರೀಕ್ಷೆ)</span>
          </button>
        </div>

        {/* PRELIMS SYLLABUS ACCORDION */}
        {activeTab === "prelims" && (
          <div className="space-y-4">
            
            {/* Prelims Intro */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <h3 className="text-base font-display font-bold text-navy-950">
                KPSC KAS Preliminary Examination Structure (Screening Stage)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                The Preliminary examination serves as the screening stage. It consists of two objective-type papers (Paper 1 & Paper 2) of 200 marks each.
              </p>
              <p className="text-xs text-amber-900 font-serif italic">
                ಪೂರ್ವಭಾವಿ ಪರೀಕ್ಷೆಯು ಅಭ್ಯರ್ಥಿಗಳ ಆಯ್ಕೆಯ ಮೊದಲ ಹಂತವಾಗಿದ್ದು, ಎರಡು ಆಬ್ಜೆಕ್ಟಿವ್ ಮಾದರಿಯ ಪತ್ರಿಕೆಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ.
              </p>
            </div>

            {/* Paper I Accordion */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("prelims-p1")}
                className="w-full p-6 text-left flex items-center justify-between gap-4 bg-slate-50/80 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-brand-red uppercase tracking-wider block">
                    Objective Paper I · 200 Marks
                  </span>
                  <h4 className="text-lg font-display font-bold text-navy-950 mt-0.5">
                    Paper – I: General Studies, National & State History, Geography, Polity & Economy
                  </h4>
                  <span className="text-xs font-serif text-amber-900 block mt-0.5">
                    ಪತ್ರಿಕೆ ೧: ಪ್ರಚಲಿತ ಘಟನೆಗಳು, ಇತಿಹಾಸ, ಭೂಗೋಳ, ರಾಜಕೀಯ ಮತ್ತು ಅರ್ಥವ್ಯವಸ್ಥೆ
                  </span>
                </div>
                {openAccordion === "prelims-p1" ? <CaretUp className="w-5 h-5 text-slate-500 shrink-0" /> : <CaretDown className="w-5 h-5 text-slate-500 shrink-0" />}
              </button>

              {openAccordion === "prelims-p1" && (
                <div className="p-6 border-t border-slate-200 space-y-4 text-xs text-slate-700 leading-relaxed bg-white">
                  <div className="space-y-3 font-sans">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <strong>1. Current Events:</strong> Current events of National and International importance.
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <strong>2. Humanities & History:</strong> History of India – Emphasis shall be on broad general understanding of the subject in its social, economic, cultural and political aspects with a focus on Indian national movement <em>with special emphasis on Karnataka</em>.
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <strong>3. Geography:</strong> World Geography and Geography of India <em>with a focus on Karnataka</em>.
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <strong>4. Indian Polity & Economy:</strong> Indian polity and economy, including the country’s political system, rural development, planning and economic reforms in India – sustainable development, poverty alleviation, demographics, social sector initiatives etc.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Paper II Accordion */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("prelims-p2")}
                className="w-full p-6 text-left flex items-center justify-between gap-4 bg-slate-50/80 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-brand-red uppercase tracking-wider block">
                    Objective Paper II · 200 Marks
                  </span>
                  <h4 className="text-lg font-display font-bold text-navy-950 mt-0.5">
                    Paper – II: State Studies, Science & Technology, Environment & General Mental Ability
                  </h4>
                  <span className="text-xs font-serif text-amber-900 block mt-0.5">
                    ಪತ್ರಿಕೆ ೨: ರಾಜ್ಯದ ಅಧ್ಯಯನಗಳು, ವಿಜ್ಞಾನ, ಪರಿಸರ ಮತ್ತು ಮಾನಸಿಕ ಸಾಮರ್ಥ್ಯ
                  </span>
                </div>
                {openAccordion === "prelims-p2" ? <CaretUp className="w-5 h-5 text-slate-500 shrink-0" /> : <CaretDown className="w-5 h-5 text-slate-500 shrink-0" />}
              </button>

              {openAccordion === "prelims-p2" && (
                <div className="p-6 border-t border-slate-200 space-y-4 text-xs text-slate-700 leading-relaxed bg-white">
                  <div className="space-y-3 font-sans">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <strong>1. State Current Events:</strong> Current events of State importance and important State Government programmes.
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <strong>2. Science, Technology & Environment:</strong> General Science & Technology, Environment & Ecology – contemporary developments in science and technology and their implications including matters of everyday observations and experience, as may be expected of a well-educated person who has not made a special study of any scientific discipline; general issues on Health, environmental ecology, biodiversity and climate change that do not require subject specialization.
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <strong>3. General Mental Ability:</strong> Comprehension, Logical reasoning and Analytical ability, Decision making, problem solving, Basic numeracy (numbers and their relations, order of magnitude etc.), and data interpretation (charts, graphs, tables, data sufficiency etc. - Class X/SSLC level).
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

        {/* MAINS SYLLABUS ACCORDION */}
        {activeTab === "mains" && (
          <div className="space-y-4">
            
            {/* Mains Intro */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <h3 className="text-base font-display font-bold text-navy-950">
                KPSC KAS Mains Examination Structure (Descriptive Stage)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                The Mains examination is descriptive in nature and tests the depth of your understanding. It comprises Qualifying papers (Kannada & English) and Merit-ranking papers (Essay & General Studies 1 to 4).
              </p>
              <p className="text-xs text-amber-900 font-serif italic">
                ಮುಖ್ಯ ಪರೀಕ್ಷೆಯು ವಿವರಣಾತ್ಮಕ ಸ್ವರೂಪದ್ದಾಗಿದ್ದು, ಅರ್ಹತಾ ಪತ್ರಿಕೆಗಳು (ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್) ಹಾಗೂ ಅಂಕಗಳಿಕೆಗೆ ಪರಿಗಣಿಸುವ ಪತ್ರಿಕೆಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ.
              </p>
            </div>

            {/* Qualifying Papers: Kannada & English */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-qualifying")}
                className="w-full p-6 text-left flex items-center justify-between gap-4 bg-slate-50/80 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase tracking-wider block">
                    Qualifying Papers · 150 Marks Each
                  </span>
                  <h4 className="text-lg font-display font-bold text-navy-950 mt-0.5">
                    Compulsory Kannada & Compulsory English Papers
                  </h4>
                  <span className="text-xs font-serif text-amber-900 block mt-0.5">
                    ಕಡ್ಡಾಯ ಕನ್ನಡ ಮತ್ತು ಕಡ್ಡಾಯ ಇಂಗ್ಲಿಷ್ ಅರ್ಹತಾ ಪತ್ರಿಕೆಗಳು
                  </span>
                </div>
                {openAccordion === "mains-qualifying" ? <CaretUp className="w-5 h-5 text-slate-500 shrink-0" /> : <CaretDown className="w-5 h-5 text-slate-500 shrink-0" />}
              </button>

              {openAccordion === "mains-qualifying" && (
                <div className="p-6 border-t border-slate-200 space-y-4 text-xs text-slate-700 leading-relaxed bg-white">
                  <p className="font-sans">
                    The aim of the paper is to test the candidate’s ability to read and understand serious discursive prose and to express his ideas clearly and correctly in Kannada and English.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center font-semibold">1. Comprehension (25 Marks)</div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center font-semibold">2. Precis Writing (25 Marks)</div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center font-semibold">3. Usage (25 Marks)</div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center font-semibold">4. Communication Skills (25 Marks)</div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center font-semibold">5. Vocabulary (25 Marks)</div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center font-semibold">6. Essay (25 Marks)</div>
                  </div>
                </div>
              )}
            </div>

            {/* Paper I: Essay */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-essay")}
                className="w-full p-6 text-left flex items-center justify-between gap-4 bg-slate-50/80 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-brand-red uppercase tracking-wider block">
                    Paper I · 250 Marks
                  </span>
                  <h4 className="text-lg font-display font-bold text-navy-950 mt-0.5">
                    Paper I: Essay (Two Essays in Kannada or English)
                  </h4>
                  <span className="text-xs font-serif text-amber-900 block mt-0.5">
                    ಪತ್ರಿಕೆ ೧: ಪ್ರಬಂಧ (ಎರಡು ಪ್ರಬಂಧಗಳು - ಪ್ರತ್ಯೇಕವಾಗಿ ೧೨೫ ಅಂಕಗಳು)
                  </span>
                </div>
                {openAccordion === "mains-essay" ? <CaretUp className="w-5 h-5 text-slate-500 shrink-0" /> : <CaretDown className="w-5 h-5 text-slate-500 shrink-0" />}
              </button>

              {openAccordion === "mains-essay" && (
                <div className="p-6 border-t border-slate-200 space-y-3 text-xs text-slate-700 leading-relaxed bg-white font-sans">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <strong>Essay – 1 (125 Marks):</strong> Topics of International / National Importance
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <strong>Essay – 2 (125 Marks):</strong> Topic of State Importance / Local Importance
                  </div>
                </div>
              )}
            </div>

            {/* Paper II: General Studies 1 */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-gs1")}
                className="w-full p-6 text-left flex items-center justify-between gap-4 bg-slate-50/80 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-amber-600 uppercase tracking-wider block">
                    Paper II · 250 Marks
                  </span>
                  <h4 className="text-lg font-display font-bold text-navy-950 mt-0.5">
                    Paper II: General Studies 1 (History, Culture, Social Perspective & Economy)
                  </h4>
                  <span className="text-xs font-serif text-amber-900 block mt-0.5">
                    ಪತ್ರಿಕೆ ೨: ಸಾಮಾನ್ಯ ಅಧ್ಯಯನ ೧ (ಇತಿಹಾಸ, ಸಮಾಜಶಾಸ್ತ್ರ ಮತ್ತು ಅರ್ಥಶಾಸ್ತ್ರ)
                  </span>
                </div>
                {openAccordion === "mains-gs1" ? <CaretUp className="w-5 h-5 text-slate-500 shrink-0" /> : <CaretDown className="w-5 h-5 text-slate-500 shrink-0" />}
              </button>

              {openAccordion === "mains-gs1" && (
                <div className="p-6 border-t border-slate-200 space-y-6 text-xs text-slate-700 leading-relaxed bg-white">
                  
                  {/* Section I */}
                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section I: History and Cultural Heritage (India & Karnataka) - 6 Units
                    </h5>
                    <div className="space-y-2 pl-2">
                      <p><strong>Unit 1: Cultural Heritage of India:</strong> Indus vs Vedic Civilization, Varna/Caste evolution, Religious movements; Sanskrit Literature, Epics, Puranas, Panchatantra; Science & Tech (Maths, Astronomy, Medicine, Mining); Architecture (Maurya, Gupta, Khajuraho, Abu, Odisha, Pallava, Chola, Pandya, Mughal, Bom Jesus Goa, St. Paul Kolkata); Painting (Ajanta, Mughal, Rajput); Classical Music & Dance, Folk arts; Cultural spread to Central/South-East Asia; Religions (Hinduism, Jainism, Buddhism, Christianity, Islam, Sikhism).</p>
                      <p><strong>Unit 2: Toward Transforming Indian Society:</strong> Modern Indian History reformers, eradication of social wrongs, casteless society ideals, two-nation theory critique, Dravidian movement, Dalit emancipation, Socialist approach, Gram Swaraj, Satyagraha & Bhoodan.</p>
                      <p><strong>Unit 3: From Kadambas to the Hoysalas:</strong> Antiquity of Karnataka & Kannada language, Gazetteers, ASI World Heritage Sites in Karnataka, Architecture, sculpture, and literature from Kadambas to Hoysalas.</p>
                      <p><strong>Unit 4: The Vijayanagara Empire & Thereafter (1336-1799):</strong> Origin & Vidyaranya; Kings (Harihara, Bukka, Krishnadevaraya, Aliya Ramaraya); Battle of Talikota; Administration, Arts & Foreign accounts; Religious sects (Shankaracharya, Ramanujacharya, Madhwacharya, Basaveshwara & Vachana Movement, Haridasa); Bahmani & Adil Shahis of Bijapur; Chikkadevaraja Wodeyar, Keladi & Chitradurga Nayakas, Kittur Chennamma & Sangolli Rayanna, Yelahanka Nadaprabhu, Hyder Ali & Tipu Sultan.</p>
                      <p><strong>Unit 5: Modern Mysore (1799-1947):</strong> Krishnaraja Wodeyar III, Armed rebellions, Commissioner’s Rule (1831-1881), Hyderabad-Karnataka under Nizams, Dewans of Mysore.</p>
                      <p><strong>Unit 6: Freedom Movement & Unification (1885-1956):</strong> Rise of Nationalism, Pre-Gandhian & Gandhian eras, Freedom movement in Hyderabad-Karnataka; Unification of Karnataka (Alur Venkatrao, 3 stages 1947-1956); Miller Committee Report, Backward Class movement, Folk arts of Karnataka.</p>
                    </div>
                  </div>

                  {/* Section II */}
                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section II: Social and Political Perspective - 7 Units
                    </h5>
                    <div className="space-y-2 pl-2">
                      <p>Post-Independent Karnataka political consolidation, Backward classes & Social Justice (Havanur, Venkataswamy, Chinnappa Reddy Committee reports), Devaraja Urs Land Reforms, Gokak Language Movement, Mahajan Boundary Committee, Inter-state Water disputes, Farmers movement, Nanjundappa Committee Report on Regional Imbalance; Social structure, Modernisation, Women's status, Fundamentalism, Corruption; Government system, Union/State relations, Panchayati Raj; Socio-Economic Systems, Rural Social Systems.</p>
                    </div>
                  </div>

                  {/* Section III */}
                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section III: Indian Economy – Planning - Rural Development & Data Analysis - 8 Units
                    </h5>
                    <div className="space-y-2 pl-2">
                      <p>Indian & Karnataka Economy growth experience, Foreign trade & Karnataka exports, Regional disparities & SEZs, Five Year Plans, Planning in Karnataka, Decentralization & State Finance Commission, Agriculture & Rural Infrastructure in Karnataka, Rural Housing & Health Schemes, Data Collection & Analysis (Bar/Line graphs, Pie charts, Tabular data, Probability, Permutations & Quant Aptitude).</p>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Paper III: General Studies 2 */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-gs2")}
                className="w-full p-6 text-left flex items-center justify-between gap-4 bg-slate-50/80 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-blue-600 uppercase tracking-wider block">
                    Paper III · 250 Marks
                  </span>
                  <h4 className="text-lg font-display font-bold text-navy-950 mt-0.5">
                    Paper III: General Studies 2 (Geography, Indian Constitution & Public Administration)
                  </h4>
                  <span className="text-xs font-serif text-amber-900 block mt-0.5">
                    ಪತ್ರಿಕೆ ೩: ಸಾಮಾನ್ಯ ಅಧ್ಯಯನ ೨ (ಭೂಗೋಳ, ಸಂವಿಧಾನ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಆಡಳಿತ)
                  </span>
                </div>
                {openAccordion === "mains-gs2" ? <CaretUp className="w-5 h-5 text-slate-500 shrink-0" /> : <CaretDown className="w-5 h-5 text-slate-500 shrink-0" />}
              </button>

              {openAccordion === "mains-gs2" && (
                <div className="p-6 border-t border-slate-200 space-y-6 text-xs text-slate-700 leading-relaxed bg-white">
                  
                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section I: Physical Features and Natural Resources (Geography of World, India & Karnataka)
                    </h5>
                    <div className="space-y-2 pl-2">
                      <p><strong>Geography of World:</strong> Lithosphere, Atmosphere, Hydrosphere, Physiography of Continents & Demographic distribution.</p>
                      <p><strong>Geography of India:</strong> Physiography, Climate, Rivers, Soil, Vegetation, Mineral & Energy deposits, Major crops, Demographic database, Industrial planning.</p>
                      <p><strong>Geography of Karnataka:</strong> Physiographic divisions, Climate, Rivers, Rainfall, Soil, Agriculture & Agro-climatic regions, Major & Commercial crops, Minerals, Hydro/Thermal/Solar/Wind power, Transport & GIS, Urban Land Use policy & Slums.</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section II: Overview of Indian Constitution - 7 Units
                    </h5>
                    <div className="space-y-2 pl-2">
                      <p>Nature & Features of Constitution, Fundamental Rights, SC/ST Reservations & Atrocities Act, Union-State Legislative/Financial Distribution, Bicameral Legislatures, CAG, Attorney General, 73rd & 74th Amendments, Welfare Mechanisms & Commissions (SC/ST, Minorities, Women, CAG, Finance, Human Rights), Public Services.</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section III: Public Administration, Management & International Relations - 7 Units
                    </h5>
                    <div className="space-y-2 pl-2">
                      <p>Private vs Public Administration, POSDCORB, Management Tools (PERT, CPM, SWOT, PDCA), Administrative Reforms, Ethics in Public Service, Good Governance, Lokpal & Lokayukta, Sakala, Panchayati Raj, UN & Specialised Agencies, WTO, IMF, World Bank, SAARC, ASEAN, India and her Neighbours.</p>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Paper IV: General Studies 3 */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-gs3")}
                className="w-full p-6 text-left flex items-center justify-between gap-4 bg-slate-50/80 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-wider block">
                    Paper IV · 250 Marks
                  </span>
                  <h4 className="text-lg font-display font-bold text-navy-950 mt-0.5">
                    Paper IV: General Studies 3 (Science & Tech, Agriculture, Bio-Tech & Environment)
                  </h4>
                  <span className="text-xs font-serif text-amber-900 block mt-0.5">
                    ಪತ್ರಿಕೆ ೪: ಸಾಮಾನ್ಯ ಅಧ್ಯಯನ ೩ (ವಿಜ್ಞಾನ, ತಂತ್ರಜ್ಞಾನ, ಕೃಷಿ ಮತ್ತು ಪರಿಸರ)
                  </span>
                </div>
                {openAccordion === "mains-gs3" ? <CaretUp className="w-5 h-5 text-slate-500 shrink-0" /> : <CaretDown className="w-5 h-5 text-slate-500 shrink-0" />}
              </button>

              {openAccordion === "mains-gs3" && (
                <div className="p-6 border-t border-slate-200 space-y-6 text-xs text-slate-700 leading-relaxed bg-white">
                  
                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section I: Role & Impact of S&T, IT & Space Technologies
                    </h5>
                    <div className="space-y-2 pl-2">
                      <p>Basics of S&T, ICT, E-Governance, Digital Divide, Space Science (INSAT, IRS, Chandrayaan), Energy Scenario (Hydel, Solar, Wind, Biomass), Disaster Management, Pollution Control, Human Capital Development, Agro-Food Processing in Karnataka.</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section II: Natural Sciences, Agricultural Science, Bio-Tech & Health - 7 Units
                    </h5>
                    <div className="space-y-2 pl-2">
                      <p>Crop plants & micro-organisms, Agriculture scenario & Crop Protection, Horticulture & Sericulture in Karnataka, Bio-technology (Genetic engineering, GM crops, Cloning), Animal Husbandry (KMF, Dairy Cooperatives), Karnataka Agricultural Policies & Crop Insurance, Human Health & Communicable Diseases (AYUSH, NRHM, HIV, Malaria, Dengue, Vaccines).</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section III: Environment & Ecology Challenges - 6 Units
                    </h5>
                    <div className="space-y-2 pl-2">
                      <p>Forest Conservation & Project Tiger, National Parks, Biodiversity Hotspots (Western Ghats), Solid Waste Management, Climate Change, Carbon Credit, Ozone Layer, Joint Forest Management System.</p>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Paper V: General Studies 4 */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-gs4")}
                className="w-full p-6 text-left flex items-center justify-between gap-4 bg-slate-50/80 hover:bg-slate-100/80 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-purple-600 uppercase tracking-wider block">
                    Paper V · 250 Marks
                  </span>
                  <h4 className="text-lg font-display font-bold text-navy-950 mt-0.5">
                    Paper V: General Studies 4 (Ethics, Integrity, Aptitude & Case Studies)
                  </h4>
                  <span className="text-xs font-serif text-amber-900 block mt-0.5">
                    ಪತ್ರಿಕೆ ೫: ಸಾಮಾನ್ಯ ಅಧ್ಯಯನ ೪ (ನೀತಿಶಾಸ್ತ್ರ, ಸತ್ಯನಿಷ್ಠೆ ಮತ್ತು ಸಾಮರ್ಥ್ಯ)
                  </span>
                </div>
                {openAccordion === "mains-gs4" ? <CaretUp className="w-5 h-5 text-slate-500 shrink-0" /> : <CaretDown className="w-5 h-5 text-slate-500 shrink-0" />}
              </button>

              {openAccordion === "mains-gs4" && (
                <div className="p-6 border-t border-slate-200 space-y-6 text-xs text-slate-700 leading-relaxed bg-white font-sans">
                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section I: Ethics
                    </h5>
                    <p>Essence, determinants and consequences of ethics in human action; Ethics in public administration, ethical dilemmas in government and private institutions, laws, rules, regulations and conscience; Transparency, RTI, Citizen Charters, Codes of Conduct; Human values from lives of great leaders and reformers.</p>
                  </div>
                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section II: Integrity
                    </h5>
                    <p>Integrity, impartiality, non-partisanship, objectivity, dedication to public service, empathy, tolerance and compassion towards weaker sections.</p>
                  </div>
                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-navy-950 uppercase border-b pb-1">
                      Section III: Aptitude & Case Studies
                    </h5>
                    <p>Aptitude and foundational values for civil service, Emotional Intelligence and utilities in administration; Contributions of moral thinkers from India and the world; Applied case studies on administrative discretion, Sakala implementation, and public service delivery dilemmas.</p>
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

      </section>

      {/* 4. KPSC EXAM SELECTION BLUEPRINT */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-widest bg-brand-red-light px-3.5 py-1 rounded-full border border-brand-red/10">
              Selection Architecture · ಪರೀಕ್ಷಾ ರಚನೆ
            </span>
            <h2 className="text-3xl font-display font-bold text-navy-950">
              KPSC Gazetted Probationers 3-Stage Blueprint
            </h2>
            <p className="text-sm font-serif text-amber-900">
              ೩ ಹಂತಗಳ ಆಯ್ಕೆ ಪ್ರಕ್ರಿಯೆಯ ವಿವರಣೆ (Prelims → Mains → Interview)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 relative">
              <div className="w-12 h-12 bg-amber-500 text-white rounded-xl flex items-center justify-center text-xl font-bold font-mono">
                01
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-amber-800 uppercase tracking-wider block">Stage 1 · Screening</span>
                <h3 className="text-xl font-display font-bold text-navy-950">Prelims Examination</h3>
                <p className="text-xs font-sans text-amber-900 italic">ಪೂರ್ವಭಾವಿ ಪರೀಕ್ಷೆ (೪೦೦ ಅಂಕಗಳು)</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Objective MCQ screening tests (Paper 1 & Paper 2) of 200 marks each. Evaluates national & Karnataka state history, geography, economy, GS & mental ability.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 relative">
              <div className="w-12 h-12 bg-brand-red text-white rounded-xl flex items-center justify-center text-xl font-bold font-mono">
                02
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-brand-red uppercase tracking-wider block">Stage 2 · Merit Ranking</span>
                <h3 className="text-xl font-display font-bold text-navy-950">Mains Examination</h3>
                <p className="text-xs font-sans text-amber-900 italic">ಮುಖ್ಯ ಪರೀಕ್ಷೆ (೧೨೫೦ ಅಂಕಗಳು)</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Descriptive long-form papers testing depth of understanding. Includes 2 Qualifying language papers (Kannada & English), Essay (250m), and 4 GS papers (250m each).
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 relative">
              <div className="w-12 h-12 bg-navy-950 text-white rounded-xl flex items-center justify-center text-xl font-bold font-mono">
                03
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block">Stage 3 · Final Merit</span>
                <h3 className="text-xl font-display font-bold text-navy-950">Personality Test</h3>
                <p className="text-xs font-sans text-amber-900 italic">ವ್ಯಕ್ತಿತ್ವ ಪರೀಕ್ಷೆ / ಸಂದರ್ಶನ (೫೦ ಅಂಕಗಳು)</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Personal interview before the KPSC Board evaluating leadership qualities, administrative problem solving, Karnataka state awareness, and moral integrity.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5. BILINGUAL FAQ SECTION */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-widest bg-brand-red-light px-3.5 py-1 rounded-full border border-brand-red/10">
            Aspirant Helpdesk · ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೋತ್ತರಗಳು
          </span>
          <h2 className="text-3xl font-display font-bold text-navy-950">
            Frequently Asked KAS Queries
          </h2>
        </div>

        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-2xs">
            <h4 className="text-sm font-display font-bold text-navy-950">
              Q: Are the KAS GS Notes available in both Kannada and English?
            </h4>
            <p className="text-xs font-serif text-amber-900 italic">
              ಪ್ರಶ್ನೆ: ಕೆಎಎಸ್ ಜನರಲ್ ಸ್ಟಡೀಸ್ ಟಿಪ್ಪಣಿಗಳು ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಎರಡೂ ಮಾಧ್ಯಮಗಳಲ್ಲಿ ಲಭ್ಯವಿದೆಯೇ?
            </p>
            <p className="text-xs text-slate-600 leading-relaxed pt-1">
              Yes! All our KAS Mains GS1-GS4 notes, chapter roadmaps, and Test Series solutions are bilingual with side-by-side English explanations and Kannada terminology keys.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-2xs">
            <h4 className="text-sm font-display font-bold text-navy-950">
              Q: How does the KPSC Test Series cover the 20,000 Questions?
            </h4>
            <p className="text-xs font-serif text-amber-900 italic">
              ಪ್ರಶ್ನೆ: ಕೆಪಿಎಸ್‌ಸಿ ಮಾದರಿ ಪರೀಕ್ಷಾ ಸರಣಿಯಲ್ಲಿ ೨೦,೦೦೦ ಪ್ರಶ್ನೆಗಳ ವಿಭಾಗ ಹೇಗೆ ಒಳಗೊಂಡಿದೆ?
            </p>
            <p className="text-xs text-slate-600 leading-relaxed pt-1">
              The test series comprises 200 full-length and sectional tests spanning KPSC Prelims Paper 1, Paper 2, and Mains GS1-GS4. Each test includes granular step-by-step diagnostic solutions and trap pattern analytics.
            </p>
          </div>
        </div>

      </section>

      {/* FOOTER STRIP FOR KAS */}
      <footer className="py-8 bg-navy-950 text-white text-center text-xs font-mono border-t border-slate-800 space-y-2">
        <p className="text-brand-red font-bold uppercase tracking-widest">
          Approaches to KAS · Blueprint for Karnataka Administrative Services
        </p>
        <p className="text-slate-400 text-[11px]">
          ಕರ್ನಾಟಕ ನಾಗರಿಕ ಸೇವಾ ಪರೀಕ್ಷೆಗಳಿಗಾಗಿ ಸಿದ್ಧಪಡಿಸಿದ ಅಧಿಕೃತ ಶೈಕ್ಷಣಿಕ ವೇದಿಕೆ
        </p>
        <p className="text-slate-500 text-[10px] pt-2">
          © 2026 Approaches to IAS / KAS. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

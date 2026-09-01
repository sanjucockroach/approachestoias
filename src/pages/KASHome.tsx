import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, BookOpen, Sparkle, ArrowRight, CheckCircle, X,
  CaretDown, CaretUp, MagnifyingGlass, ShieldCheck, FileText, 
  Trophy, Brain, Star, ListNumbers, Scales, GraduationCap, MapTrifold, Globe
} from "@phosphor-icons/react";
import gs1Cover from "../../assets/kas/gs1_cover.jpg";
import gs1KannadaCover from "../../assets/kas/gs1_kannada_cover.jpg";
import gs2Cover from "../../assets/kas/gs2_cover.jpg";
import gs2KannadaCover from "../../assets/kas/gs2_kannada_cover.jpg";
import gs3Cover from "../../assets/kas/gs3_cover.jpg";
import gs3KannadaCover from "../../assets/kas/gs3_kannada_cover.jpg";
import gs4Cover from "../../assets/kas/gs4_cover.png";
import gs4KannadaCover from "../../assets/kas/gs4_kannada_cover.jpg";
import essayCover from "../../assets/kas/essay_cover.png";
import essayKannadaCover from "../../assets/kas/essay_kannada_cover.jpg";
import pyq10kCover from "../../assets/kas/pyq_10k_cover.jpg";
import testSeries10kCover from "../../assets/kas/test_series_10k_cover.jpg";
import gandaberundaBanner from "../../assets/kas/gandaberunda_banner.jpg";

// The Exclusive Product Showcases
interface KASProduct {
  id: string;
  type: "book" | "test-series";
  title: string;
  kannadaTitle: string;
  tag: string;
  kannadaTag: string;
  description: string;
  kannadaDescription: string;
  badge: string;
  badgeColor: string;
  coverImage: string;
  coverImages?: string[];
  features: string[];
  kannadaFeatures: string[];
  primaryCtaLabel: string;
  kannadaPrimaryCtaLabel: string;
  secondaryCtaLabel: string;
  kannadaSecondaryCtaLabel: string;
}

// Automatic 0.5s Image Carousel for English & Kannada cover images
const AutoImageCarousel = ({ images, title }: { images: string[]; title: string }) => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % images.length);
    }, 500); // 0.5 sec auto scroll / flip as requested
    return () => clearInterval(interval);
  }, [images]);

  return (
    <div className="relative h-full w-full flex items-center justify-center overflow-hidden p-0">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIdx}
          src={images[currentIdx]}
          alt={`${title} cover ${currentIdx + 1}`}
          initial={{ opacity: 0.85, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.85, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="w-full h-full object-cover rounded-xl drop-shadow-2xl group-hover:scale-105 transition-transform duration-300 transform-gpu"
        />
      </AnimatePresence>

      {images.length > 1 && (
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-navy-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 z-20 shadow-md">
          {images.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentIdx ? "w-4 bg-amber-400" : "w-1.5 bg-white/60"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const KAS_PRODUCTS: KASProduct[] = [
  {
    id: "kas-mains-gs1",
    type: "book",
    title: "KPSC MAINS GS1 Notes",
    kannadaTitle: "ಕೆಪಿಎಸ್‌ಸಿ ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಜಿಎಸ್-೧ ಸಮಗ್ರ ಮಾರ್ಗದರ್ಶಿ ಟಿಪ್ಪಣಿಗಳು",
    tag: "GS Paper I · History, Society & Economy",
    kannadaTag: "ಇತಿಹಾಸ, ಸಮಾಜ ಮತ್ತು ಕರ್ನಾಟಕ ಅರ್ಥವ್ಯವಸ್ಥೆ",
    description: "Complete analytical coverage of History & Cultural Heritage of India & Karnataka (6 Units), Social & Political Perspectives (7 Units), and Indian & Karnataka Economy, Planning & Data Analysis (8 Units).",
    kannadaDescription: "ಭಾರತ ಮತ್ತು ಕರ್ನಾಟಕದ ಇತಿಹಾಸ, ಸಾಂಸ್ಕೃತಿಕ ಪರಂಪರೆ,ಸಾಮಾಜಿಕ-ರಾಜಕೀಯ ಪ್ರಕ್ರಿಯೆಗಳು ಹಾಗೂ ಕರ್ನಾಟಕದ ಅರ್ಥವ್ಯವಸ್ಥೆಯ ಸಮಗ್ರ ಅಧ್ಯಯನ ವಸ್ತು.",
    badge: "GS1 Core Notes",
    badgeColor: "bg-amber-500 text-white",
    coverImage: gs1Cover,
    coverImages: [gs1Cover, gs1KannadaCover],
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
    primaryCtaLabel: "Access Now",
    kannadaPrimaryCtaLabel: "ಪ್ರವೇಶಿಸಿ",
    secondaryCtaLabel: "Sample Notes",
    kannadaSecondaryCtaLabel: "ಮಾದರಿ ಟಿಪ್ಪಣಿಗಳು"
  },
  {
    id: "kas-mains-gs2",
    type: "book",
    title: "KPSC MAINS GS2 Notes",
    kannadaTitle: "ಕೆಪಿಎಸ್‌ಸಿ ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಜಿಎಸ್-೨ ಸಮಗ್ರ ಮಾರ್ಗದರ್ಶಿ ಟಿಪ್ಪಣಿಗಳು",
    tag: "GS Paper II · Geography, Constitution & Public Admin",
    kannadaTag: "ಭೂಗೋಳ, ಸಂವಿಧಾನ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಆಡಳಿತ",
    description: "Master Physical Geography of World, India & Karnataka, Indian Constitution Landmark Amendments, Welfare Mechanisms, Public Administration, POSDCORB Management & International Relations.",
    kannadaDescription: "ವಿಶ್ವ, ಭಾರತ ಮತ್ತು ಕರ್ನಾಟಕದ ಭೂಗೋಳ, ಭಾರತೀಯ ಸಂವಿಧಾನದ ಪ್ರಮುಖ ತಿದ್ದುಪಡಿಗಳು, ಸಾರ್ವಜನಿಕ ಆಡಳಿತ ಹಾಗೂ ಅಂತರರಾಷ್ಟ್ರೀಯ ಸಂಬಂಧಗಳು.",
    badge: "GS2 Governance Notes",
    badgeColor: "bg-blue-600 text-white",
    coverImage: gs2Cover,
    coverImages: [gs2Cover, gs2KannadaCover],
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
    primaryCtaLabel: "Access Now",
    kannadaPrimaryCtaLabel: "ಪ್ರವೇಶಿಸಿ",
    secondaryCtaLabel: "Sample Notes",
    kannadaSecondaryCtaLabel: "ಮಾದರಿ ಟಿಪ್ಪಣಿಗಳು"
  },
  {
    id: "kas-mains-gs3",
    type: "book",
    title: "KPSC MAINS GS3 Notes",
    kannadaTitle: "ಕೆಪಿಎಸ್‌ಸಿ ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಜಿಎಸ್-೩ ಸಮಗ್ರ ಮಾರ್ಗದರ್ಶಿ ಟಿಪ್ಪಣಿಗಳು",
    tag: "GS Paper III · Science, Agriculture & Environment",
    kannadaTag: "ವಿಜ್ಞಾನ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ, ಕೃಷಿ ಹಾಗೂ ಪರಿಸರ",
    description: "In-depth breakdown of Information Technology, Space Science (Chandrayaan/INSAT), Natural & Life Sciences, Agriculture & Bio-Tech in Karnataka (KMF, Sericulture), and Western Ghats Biodiversity Conservation.",
    kannadaDescription: "ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ, ಬಾಹ್ಯಾಕಾಶ ವಿಜ್ಞಾನ, ಕೃಷಿ ಮತ್ತು ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ (ರೇಷ್ಮೆ ಬೆಳೆ, ಕೆಎಂಎಫ್), ಹಾಗೂ ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಪರಿಸರ ಮತ್ತು ಜೀವವೈವಿಧ್ಯತೆ.",
    badge: "GS3 S&T Notes",
    badgeColor: "bg-emerald-600 text-white",
    coverImage: gs3Cover,
    coverImages: [gs3Cover, gs3KannadaCover],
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
    primaryCtaLabel: "Access Now",
    kannadaPrimaryCtaLabel: "ಪ್ರವೇಶಿಸಿ",
    secondaryCtaLabel: "Sample Notes",
    kannadaSecondaryCtaLabel: "ಮಾದರಿ ಟಿಪ್ಪಣಿಗಳು"
  },
  {
    id: "kas-mains-gs4",
    type: "book",
    title: "KPSC MAINS GS4 Notes",
    kannadaTitle: "ಕೆಪಿಎಸ್‌ಸಿ ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಜಿಎಸ್-೪ ನೈತಿಕತೆ ಮತ್ತು ಸುಡಾಡಳಿತ",
    tag: "GS Paper IV · Ethics, Integrity & Aptitude",
    kannadaTag: "ನೈತಿಕತೆ, ಪ್ರಾಮಾಣಿಕತೆ ಮತ್ತು ಮಾನವ ಮೌಲ್ಯಗಳು",
    description: "Comprehensive Ethics framework covering Moral Philosophy (Socrates, Buddha, Basavanna), Public Service Values, Anti-Corruption Measures, Emotional Intelligence & Applied Case Studies.",
    kannadaDescription: "ಸಾಕ್ರಟೀಸ್, ಬುದ್ಧ, ಬಸವಣ್ಣನವರ ನೈತಿಕ ತತ್ವಗಳು, ಸಾರ್ವಜನಿಕ ಸೇವಾ ಮೌಲ್ಯಗಳು, ಭ್ರಷ್ಟಾಚಾರ ನಿರ್ಮೂಲನೆ ಮತ್ತು ನೈಜ ಕೇಸ್ ಸ್ಟಡೀಸ್.",
    badge: "GS4 Ethics Notes",
    badgeColor: "bg-purple-600 text-white",
    coverImage: gs4Cover,
    coverImages: [gs4Cover, gs4KannadaCover],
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
    primaryCtaLabel: "Access Now",
    kannadaPrimaryCtaLabel: "ಪ್ರವೇಶಿಸಿ",
    secondaryCtaLabel: "Sample Notes",
    kannadaSecondaryCtaLabel: "ಮಾದರಿ ಟಿಪ್ಪಣಿಗಳು"
  },
  {
    id: "kas-mains-essay",
    type: "book",
    title: "KPSC MAINS ESSAY Notes",
    kannadaTitle: "ಕೆಪಿಎಸ್‌ಸಿ ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಪ್ರಬಂಧ ಸಮಗ್ರ ಮಾರ್ಗದರ್ಶಿ ಗ್ರಂಥ",
    tag: "Paper I · National, International & State Essay Master Toolkit",
    kannadaTag: "ರಾಷ್ಟ್ರೀಯ, ಅಂತರರಾಷ್ಟ್ರೀಯ ಮತ್ತು ರಾಜ್ಯ ಮಟ್ಟದ ಪ್ರಬಂಧಗಳು",
    description: "Complete Essay Architecture for Section A (International/National Importance) and Section B (State/Local Karnataka Importance) with 12 Philosophical Themes, Multi-Dimensional Frameworks, Opening Hooks & Value Toolkits.",
    kannadaDescription: "ವಿಭಾಗ ಎ (ರಾಷ್ಟ್ರೀಯ/ಅಂತರರಾಷ್ಟ್ರೀಯ) ಮತ್ತು ವಿಭಾಗ ಬಿ (ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿಷಯಗಳು) ಪ್ರಬಂಧಗಳ ರಚನೆ, ತತ್ವಶಾಸ್ತ್ರ ಮತ್ತು ಮೌಲ್ಯವರ್ಧನೆ ಟಿಪ್ಪಣಿಗಳು.",
    badge: "Paper I Essay Manual",
    badgeColor: "bg-red-600 text-white",
    coverImage: essayCover,
    coverImages: [essayCover, essayKannadaCover],
    features: [
      "Two Essays Architecture (Section A: National & Section B: Karnataka)",
      "12 Philosophical & Contemporary Themes with Opening Hooks",
      "Multi-Dimensional Frameworks (Historical, Social, Ethical, Economic)",
      "Kannada & English Side-by-Side Value Addition & Quotations"
    ],
    kannadaFeatures: [
      "ಎರಡು ಪ್ರಬಂಧಗಳ ಮಾದರಿ ರಚನೆ (ವಿಭಾಗ ಎ: ರಾಷ್ಟ್ರೀಯ ಹಾಗೂ ವಿಭಾಗ ಬಿ: ರಾಜ್ಯ)",
      "೧೨ ತತ್ವಶಾಸ್ತ್ರ ಮತ್ತು ಸಮಕಾಲೀನ ವಿಷಯಗಳ ಆರಂಭಿಕ ಉಲ್ಲೇಖಗಳು",
      "ಬಹುಮಾನದ ಚೌಕಟ್ಟುಗಳು (ಸಾಮಾಜಿಕ, ರಾಜಕೀಯ, ಆರ್ಥಿಕ, ನೀತಿಶಾಸ್ತ್ರ)",
      "ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಉಲ್ಲೇಖಗಳು ಹಾಗೂ ಮೌಲ್ಯವರ್ಧಿತ ಮಾಹಿತಿ"
    ],
    primaryCtaLabel: "Access Now",
    kannadaPrimaryCtaLabel: "ಪ್ರವೇಶಿಸಿ",
    secondaryCtaLabel: "Sample Notes",
    kannadaSecondaryCtaLabel: "ಮಾದರಿ ಟಿಪ್ಪಣಿಗಳು"
  },
  {
    id: "kas-pyq-10k",
    type: "test-series",
    title: "KPSC 10,000 PYQ QUESTION PAPERS",
    kannadaTitle: "೧೦,೦೦೦ ಕೆಪಿಎಸ್‌ಸಿ ಹಿಂದಿನ ವರ್ಷದ ಪ್ರಶ್ನೋತ್ತರ ಪತ್ರಿಕೆಗಳು",
    tag: "Flagship PYQ Bank · 100 Tests (10,000 Questions)",
    kannadaTag: "೧೦೦ ಪರೀಕ್ಷೆಗಳು · ೧೦,೦೦೦ ಕೆಪಿಎಸ್‌ಸಿ ಹಿಂದಿನ ವರ್ಷದ ಪ್ರಶ್ನೆಗಳು",
    description: "Decode, practice, master, and succeed with 10,000 topic-wise and year-wise organized past paper questions across KPSC Prelims & Mains.",
    kannadaDescription: "ವಿಷಯವಾರು ಮತ್ತು ವರ್ಷವಾರು ವಿಂಗಡಿಸಲಾದ ೧೦,೦೦೦ ಕೆಪಿಎಸ್‌ಸಿ ಹಿಂದಿನ ವರ್ಷದ ಪತ್ರಿಕೆಗಳ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಸಮಗ್ರ ದ್ವಿಭಾಷಾ ವಿವರಣೆಗಳು.",
    badge: "10,000 PYQs Bank",
    badgeColor: "bg-brand-red text-white font-bold",
    coverImage: pyq10kCover,
    features: [
      "Prelims & Mains Past Year Question Papers (10,000 Qs)",
      "Topic-Wise Categorized & Year-Wise Organized",
      "Bilingual English & Kannada Explanations with Trap Analytics",
      "Past Papers. Real Exam Level. Covered Comprehensively."
    ],
    kannadaFeatures: [
      "ಪೂರ್ವಭಾವಿ ಮತ್ತು ಮುಖ್ಯ ಪರೀಕ್ಷೆಯ ೧೦,೦೦೦ ಹಿಂದಿನ ಪ್ರಶ್ನೆಗಳು",
      "ವಿಷಯವಾರು ಮತ್ತು ವರ್ಷವಾರು ವರ್ಗೀಕರಿಸಲ್ಪಟ್ಟಿದೆ",
      "ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ ದ್ವಿಭಾಷಾ ಸ್ಪಷ್ಟ ವಿವರಣೆಗಳು",
      "ನೈಜ ಪರೀಕ್ಷಾ ಮಟ್ಟದ ಸಮಗ್ರ ಅಭ್ಯಾಸ ಸರಣಿ"
    ],
    primaryCtaLabel: "Access Now",
    kannadaPrimaryCtaLabel: "ಪ್ರವೇಶಿಸಿ",
    secondaryCtaLabel: "Attempt Free Test",
    kannadaSecondaryCtaLabel: "ಉಚಿತ ಪರೀಕ್ಷೆ ನೀಡಿ"
  },
  {
    id: "kas-test-series-10k",
    type: "test-series",
    title: "KPSC 10,000 PRELIMS TEST SERIES",
    kannadaTitle: "೧೦,೦೦೦ ಕೆಪಿಎಸ್‌ಸಿ ಮಾದರಿ ಪರೀಕ್ಷಾ ಸರಣಿ",
    tag: "Flagship Mock Engine · 100 Tests (10,000 Questions)",
    kannadaTag: "೧೦೦ ಪರೀಕ್ಷೆಗಳು · ೧೦,೦೦೦ ಕೆಪಿಎಸ್‌ಸಿ ಮಾದರಿ ಪ್ರಶ್ನೆಗಳು",
    description: "Practice more, recall better, and perform stronger with 10,000 exam-focused mock questions engineered specifically for KPSC Gazetted Probationers.",
    kannadaDescription: "ಪೂರ್ವಭಾವಿ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಉನ್ನತ ರ‍್ಯಾಂಕ್ ಗಳಿಸಲು ರೂಪಿಸಲಾದ ೧೦,೦೦೦ ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಟ್ರ್ಯಾಪ್ ಅನಾಲಿಟಿಕ್ಸ್.",
    badge: "10,000 Prelims Mocks",
    badgeColor: "bg-brand-red text-white font-bold",
    coverImage: testSeries10kCover,
    features: [
      "100 Full-Length & Sectional Prelims Mock Tests (10,000 Qs)",
      "Wide Range Coverage Mapped to Official KPSC Syllabus",
      "Conceptual Clarity & High-Yield Trap Analytics",
      "Bilingual English & Kannada Solutions & Performance Reports"
    ],
    kannadaFeatures: [
      "೧೦೦ ಮಾದರಿ ಪರೀಕ್ಷೆಗಳು (೧೦,೦೦೦ ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಗಳು)",
      "ಅಧಿಕೃತ ಕೆಪಿಎಸ್‌ಸಿ ಪಠ್ಯಕ್ರಮದ ಸಮಗ್ರ ವಿಷಯ ಆವರಿಸುವಿಕೆ",
      "ವಿಷಯ ಪರಿಕಲ್ಪನೆ ಮತ್ತು ಟ್ರ್ಯಾಪ್ ವಿಶ್ಲೇಷಣೆ",
      "ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ ಫಲಿತಾಂಶ ಅನಾಲಿಟಿಕ್ಸ್"
    ],
    primaryCtaLabel: "Access Now",
    kannadaPrimaryCtaLabel: "ಪ್ರವೇಶಿಸಿ",
    secondaryCtaLabel: "Attempt Free Test",
    kannadaSecondaryCtaLabel: "ಉಚಿತ ಪರೀಕ್ಷೆ ನೀಡಿ"
  }
];

export default function KASHome() {
  const [activeTab, setActiveTab] = useState<"prelims" | "mains">("prelims");
  const [openAccordion, setOpenAccordion] = useState<string | null>("prelims-p1");
  const [sampleModalProduct, setSampleModalProduct] = useState<KASProduct | null>(null);
  const [freeTestModalProduct, setFreeTestModalProduct] = useState<KASProduct | null>(null);
  const [userSelectedOption, setUserSelectedOption] = useState<number | null>(null);
  const [showBannerPopup, setShowBannerPopup] = useState(true);

  useEffect(() => {
    document.title = "Approaches to KAS | KPSC Gazetted Probationers Engine | ೨೦೨೬";
    window.scrollTo(0, 0);
  }, []);

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-900 font-sans selection:bg-brand-red-light selection:text-navy-950" id="kas-landing-page">
      
      {/* 0. GANDABERUNDA POPUP BANNER MODAL ANCHORED TO DOCUMENT BODY (VIEWPORT SCREEN TOP) */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {showBannerPopup && (
            <div 
              className="fixed top-0 left-0 w-screen h-screen z-[9999] flex items-start justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto pt-6 sm:pt-10"
              onClick={() => setShowBannerPopup(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-500/50 flex flex-col max-h-[92vh] my-auto sm:my-0"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setShowBannerPopup(false)}
                  className="absolute top-4 right-4 z-30 bg-navy-950/90 hover:bg-black text-amber-400 p-2.5 rounded-full backdrop-blur-md transition shadow-xl cursor-pointer border border-amber-400/40"
                  aria-label="Close Gandaberunda Popup"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Banner Graphic Display */}
                <div className="relative overflow-hidden bg-gradient-to-b from-amber-950 via-slate-950 to-navy-950 flex items-center justify-center p-2 sm:p-4">
                  <img
                    src={gandaberundaBanner}
                    alt="Approach KAS Gandaberunda Banner"
                    className="w-full h-auto max-h-[72vh] object-contain drop-shadow-2xl rounded-2xl border border-white/10"
                  />
                </div>

                {/* Popup Action Bar */}
                <div className="p-4 sm:p-5 bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-amber-500/30">
                  <div className="text-center sm:text-left">
                    <span className="text-xs font-mono font-bold text-amber-400 block uppercase tracking-wider">
                      GANDABERUNDA · ಗಂಡಭೇರುಂಡ
                    </span>
                    <p className="text-base sm:text-lg font-serif text-amber-100 font-bold">
                      "ನಿಮ್ಮ ಕನಸು, ನಮ್ಮ ದಾರಿ"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => setShowBannerPopup(false)}
                      className="w-full sm:w-auto bg-brand-red hover:bg-brand-red-hover text-white text-xs sm:text-sm font-bold uppercase tracking-wider py-3 px-6 rounded-xl transition duration-150 cursor-pointer shadow-lg flex items-center justify-center gap-2"
                    >
                      <span>Explore KAS Platform</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* 1. HERO SECTION */}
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

            {/* GANDABERUNDA EMBLEM & KANNADA TAGLINE */}
            <div className="flex flex-col items-center justify-center space-y-3 pt-2">
              {/* Gandaberunda State Crest Icon Badge */}
              <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-amber-950 via-amber-800 to-amber-950 text-amber-200 px-6 py-2.5 rounded-full border border-amber-400/40 shadow-lg hover:shadow-xl transition-all">
                <span className="text-xl leading-none">🦅👑🦅</span>
                <span className="font-mono font-bold text-xs sm:text-sm tracking-widest uppercase text-amber-300">
                  GANDABERUNDA · ಗಂಡಭೇರುಂಡ
                </span>
              </div>

              {/* Tagline: Nimma Kanasu, Namma Daari */}
              <div className="text-center space-y-1">
                <h2 className="text-3xl sm:text-5xl font-serif font-bold text-brand-red tracking-wide drop-shadow-2xs">
                  "ನಿಮ್ಮ ಕನಸು, ನಮ್ಮ ದಾರಿ"
                </h2>
              </div>

              {/* Historic First Time Bilingual Heart-Touching Declaration */}
              <div className="bg-gradient-to-r from-amber-500/15 via-brand-red/10 to-amber-500/15 p-5 sm:p-6 rounded-2xl border border-brand-red/30 max-w-3xl text-center space-y-2 shadow-sm">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-brand-red uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-brand-red/20 shadow-2xs">
                  <Sparkle className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>A Historic Milestone for KPSC Aspirants · ಚಾರಿತ್ರಿಕ ಮೈಲಿಗಲ್ಲು</span>
                </div>
                <p className="text-base sm:text-lg font-display font-bold text-navy-950 leading-snug">
                  "For the first time in KPSC history, every single learning resource is natively crafted in both English & Kannada — empowering your dream in the language of your heart."
                </p>
                <p className="text-xs sm:text-sm font-serif text-amber-950 font-semibold italic leading-relaxed">
                  "ಕೆಪಿಎಸ್‌ಸಿ ಇತಿಹಾಸದಲ್ಲೇ ಪ್ರಥಮ ಬಾರಿಗೆ, ಪ್ರತಿಯೊಂದು ಅಧ್ಯಯನ ಸಂಪನ್ಮೂಲವನ್ನು ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ ಎರಡೂ ಭಾಷೆಗಳಲ್ಲಿ ನಿಮ್ಮ ಹೃದಯದ ಮಾತಿಗೆ ಸ್ಪಂದಿಸುವಂತೆ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ."
                </p>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-3 pt-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-navy-950 leading-tight">
                Architecting Administrative Persistence for <span className="text-brand-red">KPSC KAS</span>
              </h1>
              <p className="text-lg sm:text-2xl font-serif text-amber-900 font-medium">
                ಕರ್ನಾಟಕ ನಾಗರಿಕ ಸೇವಾ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಯಶಸ್ಸು ಸಾಧಿಸಲು ಉನ್ನತ ಮಟ್ಟದ ತಯಾರಿ ವೇದಿಕೆ
              </p>
            </div>

            {/* Description */}
            <div className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto space-y-2">
              <p>
                We do not sell generic compilations or copy-pasted notes. We engineer high-yield KPSC Mains GS1-GS4 & Essay notes, 10,000 KPSC PYQs + 10,000 Prelims Test Series, and the complete official syllabus engine to build your state rank.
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

            {/* UPDATED HERO METRICS BAR AS REQUESTED BY USER */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-10 max-w-5xl mx-auto text-left">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-brand-red/40 transition-colors">
                <div className="flex items-center gap-2 text-brand-red font-mono font-bold text-xs">
                  <FileText className="w-4 h-4" />
                  <span>KPSC PYQs ENGINE</span>
                </div>
                <span className="text-xl font-display font-bold text-navy-950 block mt-1">100 Tests · 10,000 Qs</span>
                <span className="text-xs font-serif text-amber-900 font-semibold block mt-0.5">೧೦೦ ಪರೀಕ್ಷೆಗಳು (೧೦,೦೦೦ ಪ್ರಶ್ನೆಗಳು) KPSC PYQs</span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-brand-red/40 transition-colors">
                <div className="flex items-center gap-2 text-emerald-600 font-mono font-bold text-xs">
                  <Trophy className="w-4 h-4" />
                  <span>PRELIMS TEST SERIES</span>
                </div>
                <span className="text-xl font-display font-bold text-navy-950 block mt-1">100 Tests · 10,000 Qs</span>
                <span className="text-xs font-serif text-amber-900 font-semibold block mt-0.5">೧೦೦ ಪರೀಕ್ಷೆಗಳು (೧೦,೦೦೦ ಪ್ರಶ್ನೆಗಳು) TEST SERIES</span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-brand-red/40 transition-colors">
                <div className="flex items-center gap-2 text-amber-600 font-mono font-bold text-xs">
                  <BookOpen className="w-4 h-4" />
                  <span>MAINS CORE NOTES</span>
                </div>
                <span className="text-xl font-display font-bold text-navy-950 block mt-1">GS1 to GS4 & Essay</span>
                <span className="text-xs font-serif text-amber-900 font-semibold block mt-0.5">ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಜಿಎಸ್ ೧-೪ ಮತ್ತು ಪ್ರಬಂಧ</span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-brand-red/40 transition-colors">
                <div className="flex items-center gap-2 text-purple-600 font-mono font-bold text-xs">
                  <Globe className="w-4 h-4" />
                  <span>BILINGUAL MEDIUM</span>
                </div>
                <span className="text-xl font-display font-bold text-navy-950 block mt-1">English & Kannada</span>
                <span className="text-xs font-serif text-amber-900 font-semibold block mt-0.5">ದ್ವಿಭಾಷಾ ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. THE 7 EXCLUSIVE KAS PRODUCT SHOWCASES */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16" id="kas-products">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-widest bg-brand-red-light px-4 py-1.5 rounded-full border border-brand-red/10">
            Exclusive Product Suite · ಕೆಎಎಸ್ ಉತ್ಪನ್ನಗಳ ವಿವರಣೆ
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-navy-950">
            KAS Flagship Learning Products
          </h2>
          <p className="text-base sm:text-xl font-serif text-amber-900 font-medium">
            ಕೆಪಿಎಸ್‌ಸಿ ಕೆಎಎಸ್ ಅಭ್ಯರ್ಥಿಗಳಿಗಾಗಿ ಸಿದ್ಧಪಡಿಸಿದ ೭ ಪ್ರಮುಖ ಅಧ್ಯಯನ ಉತ್ಪನ್ನಗಳು
          </p>
        </div>

        {/* 2A. FLAGSHIP TEST ENGINES — CENTERED IN NEW ROW FOR ATTRACTION */}
        <div className="space-y-8 bg-gradient-to-b from-red-50/40 via-amber-50/20 to-transparent p-6 sm:p-10 rounded-3xl border border-red-200/60 shadow-xs">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-widest bg-white px-4 py-1.5 rounded-full border border-brand-red/20 shadow-2xs inline-block">
              ⚡ Flagship Practice Engines · ೧೦,೦೦೦ ಪ್ರಶ್ನೋತ್ತರ ಸರಣಿ
            </span>
            <h3 className="text-2xl sm:text-4xl font-display font-bold text-navy-950">
              KPSC 10,000 PYQs & 10,000 Prelims Test Series
            </h3>
            <p className="text-sm sm:text-base font-sans text-slate-600">
              ನೈಜ ಪರೀಕ್ಷಾ ಮಟ್ಟದ ೧೦,೦೦೦ ಹಿಂದಿನ ವರ್ಷದ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ೧೦,೦೦೦ ಮಾದರಿ ಪರೀಕ್ಷೆಗಳು (CENTERED FEATURED SUITE)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {KAS_PRODUCTS.filter(p => p.type === "test-series").map((prod, idx) => (
              <motion.div
                key={prod.id}
                whileHover={{ y: -6 }}
                className="rounded-3xl bg-white border-2 border-brand-red/40 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative group"
              >
                {/* Top 3D Book Cover Display with 0.5s Auto Switcher */}
                <div className="relative h-72 sm:h-80 bg-gradient-to-b from-slate-100 via-slate-50 to-amber-50/20 p-6 flex items-center justify-center border-b border-slate-200/80 overflow-hidden">
                  <div className="absolute inset-0 bg-radial from-transparent to-slate-900/5 pointer-events-none" />
                  <AutoImageCarousel images={prod.coverImages || [prod.coverImage]} title={prod.title} />
                  <div className="absolute top-4 left-4 z-10">
                    <span className={`text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md ${prod.badgeColor}`}>
                      {prod.badge}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 z-10">
                    <span className="text-xs font-mono font-bold text-slate-600 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full border border-slate-200 uppercase shadow-2xs">
                      Test Engine #{idx + 1}
                    </span>
                  </div>
                </div>

                <div className="p-7 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Title & Subtitle (+20% Font Size) */}
                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-3xl font-display font-bold text-navy-950 leading-snug">
                        {prod.title}
                      </h3>
                      <p className="text-sm sm:text-base font-sans text-amber-900 font-semibold leading-relaxed">
                        {prod.kannadaTitle}
                      </p>
                      <p className="text-xs sm:text-sm font-mono text-slate-500 font-medium">
                        {prod.tag}
                      </p>
                    </div>

                    {/* Descriptions (+20% Font Size) */}
                    <div className="space-y-1.5 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
                      <p>{prod.description}</p>
                      <p className="text-slate-600 font-sans italic text-xs sm:text-sm">{prod.kannadaDescription}</p>
                    </div>
                  </div>

                  {/* Feature Bullet Checklist (+20% Font Size) */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-100">
                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                      Key Coverage Highlights / ಪ್ರಮುಖ ವಿವರಗಳು:
                    </span>
                    <div className="space-y-2.5">
                      {prod.features.map((feat, fIdx) => (
                        <div key={fIdx} className="space-y-1 text-sm text-slate-800 bg-slate-50/90 p-3 rounded-2xl border border-slate-200/80">
                          <div className="flex items-start gap-2.5 font-semibold">
                            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="text-sm leading-snug">{feat}</span>
                          </div>
                          <p className="pl-7 text-xs sm:text-sm text-amber-900 font-sans italic leading-relaxed">{prod.kannadaFeatures[fIdx]}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer CTA Buttons (+20% Font Size) */}
                <div className="p-6 bg-slate-50 border-t border-slate-200/90 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5">
                  <a
                    href="https://login.approachestoias.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-1/2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm py-3.5 px-4 rounded-xl transition duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <Trophy className="w-4 h-4 text-white shrink-0" />
                    <span>Attempt Free Test</span>
                  </a>

                  <a
                    href="https://login.approachestoias.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-1/2 bg-navy-950 hover:bg-black text-white text-sm font-bold uppercase tracking-wider py-3.5 px-5 rounded-xl transition duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-xs shrink-0"
                  >
                    <span>Access Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

        {/* 2B. MAINS HARDCOVER MANUALS (5 BOOKS) */}
        <div className="space-y-8 pt-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold text-navy-950 uppercase tracking-widest bg-slate-200/80 px-4 py-1.5 rounded-full border border-slate-300 inline-block shadow-2xs">
              📖 KPSC Mains Hardcover Master Edition Books · ಮುಖ್ಯ ಪರೀಕ್ಷಾ ಗ್ರಂಥಗಳು
            </span>
            <h3 className="text-2xl sm:text-4xl font-display font-bold text-navy-950">
              KPSC Mains Core Notes (GS1 - GS4 & Essay)
            </h3>
            <p className="text-sm sm:text-base font-sans text-slate-600">
              ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಜಿಎಸ್ ೧-೪ ಮತ್ತು ಪ್ರಬಂಧಕ್ಕಾಗಿ ಸಿದ್ಧಪಡಿಸಿದ ೫ ಸಮಗ್ರ ಮಾರ್ಗದರ್ಶಿ ಪುಸ್ತಕಗಳು
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {KAS_PRODUCTS.filter(p => p.type === "book").map((prod, idx) => (
              <motion.div
                key={prod.id}
                whileHover={{ y: -6 }}
                className="rounded-3xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative group"
              >
                {/* Top 3D Book Cover Display with 0.5s Auto Switcher */}
                <div className="relative h-64 sm:h-72 bg-gradient-to-b from-slate-100 via-slate-50 to-amber-50/20 p-6 flex items-center justify-center border-b border-slate-200/80 overflow-hidden">
                  <div className="absolute inset-0 bg-radial from-transparent to-slate-900/5 pointer-events-none" />
                  <AutoImageCarousel images={prod.coverImages || [prod.coverImage]} title={prod.title} />
                  <div className="absolute top-4 left-4 z-10">
                    <span className={`text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md ${prod.badgeColor}`}>
                      {prod.badge}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 z-10">
                    <span className="text-xs font-mono font-bold text-slate-500 bg-white/90 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-slate-200 uppercase shadow-2xs">
                      Book #{idx + 1}
                    </span>
                  </div>
                </div>

                <div className="p-7 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Title & Subtitle (+20% Font Size) */}
                    <div className="space-y-1.5">
                      <h3 className="text-2xl font-display font-bold text-navy-950 leading-snug">
                        {prod.title}
                      </h3>
                      <p className="text-sm font-sans text-amber-900 font-semibold leading-relaxed">
                        {prod.kannadaTitle}
                      </p>
                      <p className="text-xs font-mono text-slate-500">
                        {prod.tag}
                      </p>
                    </div>

                    {/* Descriptions (+20% Font Size) */}
                    <div className="space-y-1 text-sm text-slate-700 leading-relaxed font-sans">
                      <p>{prod.description}</p>
                      <p className="text-slate-600 font-sans italic text-xs">{prod.kannadaDescription}</p>
                    </div>
                  </div>

                  {/* Feature Bullet Checklist (+20% Font Size) */}
                  <div className="space-y-2 pt-3 border-t border-slate-100">
                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                      Key Coverage Highlights / ಪ್ರಮುಖ ವಿವರಗಳು:
                    </span>
                    <div className="space-y-2">
                      {prod.features.map((feat, fIdx) => (
                        <div key={fIdx} className="space-y-0.5 text-xs sm:text-sm text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          <div className="flex items-start gap-2 font-semibold">
                            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                          <p className="pl-6 text-xs text-amber-900 font-sans italic">{prod.kannadaFeatures[fIdx]}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer CTA Buttons (+20% Font Size) */}
                <div className="p-5 bg-slate-50/90 border-t border-slate-200/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <a
                    href="https://drive.google.com/drive/folders/1rgbUYRVcv5vcRSbh4xHtABgQRpLRTTI7?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-1/2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold text-xs sm:text-sm py-3 px-3 rounded-xl transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs hover:border-slate-400"
                  >
                    <FileText className="w-4 h-4 text-brand-red shrink-0" />
                    <span>Sample Notes</span>
                  </a>

                  <a
                    href="https://login.approachestoias.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-1/2 bg-navy-950 hover:bg-black text-white text-xs sm:text-sm font-bold uppercase tracking-wider py-3 px-4 rounded-xl transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs shrink-0"
                  >
                    <span>Access Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </section>

      {/* 3. VERBATIM OFFICIAL KPSC KAS SYLLABUS SECTION (WITH TEXT SIZE INCREASED BY 40%) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10" id="kas-syllabus">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-widest bg-brand-red-light px-4 py-1.5 rounded-full border border-brand-red/10">
            Official KPSC Syllabus · ಅಧಿಕೃತ ಕೆಪಿಎಸ್‌ಸಿ ಪಠ್ಯಕ್ರಮ
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-navy-950">
            KPSC KAS Official Examination Syllabus
          </h2>
          <p className="text-lg font-serif text-amber-900 font-medium">
            ಪೂರ್ವಭಾವಿ ಮತ್ತು ಮುಖ್ಯ ಪರೀಕ್ಷೆಯ ಸಂಪೂರ್ಣ ಅಧಿಕೃತ ಪಠ್ಯಕ್ರಮ ವಿವರಣೆ (Verbatim & Complete)
          </p>
        </div>

        {/* Tab Switcher: Prelims vs Mains */}
        <div className="flex items-center justify-center gap-3 bg-slate-200/80 p-2 rounded-2xl max-w-md mx-auto">
          <button
            onClick={() => setActiveTab("prelims")}
            className={`flex-1 py-3.5 px-6 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer text-center ${
              activeTab === "prelims"
                ? "bg-navy-950 text-white shadow-md"
                : "text-slate-700 hover:text-navy-950"
            }`}
          >
            <span>Prelims Syllabus</span>
          </button>

          <button
            onClick={() => setActiveTab("mains")}
            className={`flex-1 py-3.5 px-6 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer text-center ${
              activeTab === "mains"
                ? "bg-brand-red text-white shadow-md"
                : "text-slate-700 hover:text-brand-red"
            }`}
          >
            <span>Mains Syllabus</span>
          </button>
        </div>

        {/* PRELIMS SYLLABUS ACCORDION */}
        {activeTab === "prelims" && (
          <div className="space-y-6">
            
            {/* Prelims Intro */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
                KPSC KAS Preliminary Examination Structure (Screening Stage)
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-sans font-normal">
                The Preliminary examination serves as the screening stage. It consists of two objective-type papers.
              </p>
            </div>

            {/* Paper I Accordion */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("prelims-p1")}
                className="w-full p-7 text-left flex items-center justify-between gap-4 bg-slate-50/90 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-wider block">
                    Objective Paper I
                  </span>
                  <h4 className="text-xl sm:text-2xl font-display font-bold text-navy-950 mt-1">
                    Paper – I: Current Events, Humanities & History, Geography, Polity & Economy
                  </h4>
                </div>
                {openAccordion === "prelims-p1" ? <CaretUp className="w-6 h-6 text-slate-600 shrink-0" /> : <CaretDown className="w-6 h-6 text-slate-600 shrink-0" />}
              </button>

              {openAccordion === "prelims-p1" && (
                <div className="p-8 border-t border-slate-200 space-y-5 text-base sm:text-lg text-slate-800 leading-relaxed bg-white font-sans">
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <strong className="text-navy-950 font-bold block text-lg">1. Current Events</strong>
                    <p>Current events of National and International importance.</p>
                  </div>
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <strong className="text-navy-950 font-bold block text-lg">2. Humanities – History of India</strong>
                    <p>Emphasis shall be on broad general understanding of the subject in its social, economic, cultural and political aspects with a focus on Indian national movement with special emphasis on Karnataka.</p>
                  </div>
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <strong className="text-navy-950 font-bold block text-lg">3. Geography</strong>
                    <p>World Geography and Geography of India with a focus on Karnataka.</p>
                  </div>
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <strong className="text-navy-950 font-bold block text-lg">4. Indian Polity and Economy</strong>
                    <p>Including the country’s political system, rural development, planning and economic reforms in India- sustainable development, poverty alleviation, demographics, social sector initiatives etc.,</p>
                  </div>
                </div>
              )}
            </div>

            {/* Paper II Accordion */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("prelims-p2")}
                className="w-full p-7 text-left flex items-center justify-between gap-4 bg-slate-50/90 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-wider block">
                    Objective Paper II
                  </span>
                  <h4 className="text-xl sm:text-2xl font-display font-bold text-navy-950 mt-1">
                    Paper – II (State Studies, S&T, Mental Ability)
                  </h4>
                </div>
                {openAccordion === "prelims-p2" ? <CaretUp className="w-6 h-6 text-slate-600 shrink-0" /> : <CaretDown className="w-6 h-6 text-slate-600 shrink-0" />}
              </button>

              {openAccordion === "prelims-p2" && (
                <div className="p-8 border-t border-slate-200 space-y-5 text-base sm:text-lg text-slate-800 leading-relaxed bg-white font-sans">
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <strong className="text-navy-950 font-bold block text-lg">1. State Current Events</strong>
                    <p>Current events of State importance and important State Government programmes.</p>
                  </div>
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <strong className="text-navy-950 font-bold block text-lg">2. General Science & Technology, Environment & Ecology</strong>
                    <p>Contemporary developments in science and technology and their implications including matters of everyday observations and experience, as may be expected of a well-educated person who has not made a special study of any scientific discipline general issues on Health, environmental ecology, biodiversity and climate change that do not require subject specialization.</p>
                  </div>
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                    <strong className="text-navy-950 font-bold block text-lg">3. General Mental Ability</strong>
                    <p>Comprehension, Logical reasoning and Analytical ability, Decision making, problem solving, Basic numeracy (numbers and their relations, order of magnitude etc.,) and data interpretation (charts, graphs, tables, data sufficiency etc., (class X/SSLC level)”.</p>
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

        {/* MAINS SYLLABUS ACCORDION (VERBATIM FROM SYLLABUS.TXT WITH 40% LARGER TEXT) */}
        {activeTab === "mains" && (
          <div className="space-y-6">
            
            {/* Mains Intro */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
                KPSC KAS Mains Syllabus Overview
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-sans">
                The Mains examination is descriptive in nature and tests the depth of your understanding. It comprises Qualifying papers (Kannada & English) and Merit-ranking papers (Essay & General Studies).
              </p>
            </div>

            {/* Qualifying Papers: Kannada & English */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-qualifying")}
                className="w-full p-7 text-left flex items-center justify-between gap-4 bg-slate-50/90 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider block">
                    Qualifying Papers
                  </span>
                  <h4 className="text-xl sm:text-2xl font-display font-bold text-navy-950 mt-1">
                    Qualifying Papers: Kannada & English
                  </h4>
                </div>
                {openAccordion === "mains-qualifying" ? <CaretUp className="w-6 h-6 text-slate-600 shrink-0" /> : <CaretDown className="w-6 h-6 text-slate-600 shrink-0" />}
              </button>

              {openAccordion === "mains-qualifying" && (
                <div className="p-8 border-t border-slate-200 space-y-6 text-base sm:text-lg text-slate-800 leading-relaxed bg-white font-sans">
                  <p>
                    The aim of the paper is to test the candidate’s ability to read and understand serious discursive prose and to express his ideas clearly and correctly in Kannada and English. These papers comprise of:
                  </p>
                  
                  <div className="p-5 bg-amber-50/50 rounded-xl border border-amber-200/80 font-bold text-navy-950">
                    General Kannada & General English Breakdown:
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
                      <span className="font-bold text-navy-950">Comprehension</span>
                      <span className="font-mono font-bold text-brand-red bg-brand-red-light px-3 py-1 rounded-lg">25 Marks</span>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
                      <span className="font-bold text-navy-950">Precis Writing</span>
                      <span className="font-mono font-bold text-brand-red bg-brand-red-light px-3 py-1 rounded-lg">25 Marks</span>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
                      <span className="font-bold text-navy-950">Usage</span>
                      <span className="font-mono font-bold text-brand-red bg-brand-red-light px-3 py-1 rounded-lg">25 Marks</span>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
                      <span className="font-bold text-navy-950">Communication Skills</span>
                      <span className="font-mono font-bold text-brand-red bg-brand-red-light px-3 py-1 rounded-lg">25 Marks</span>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
                      <span className="font-bold text-navy-950">Vocabulary</span>
                      <span className="font-mono font-bold text-brand-red bg-brand-red-light px-3 py-1 rounded-lg">25 Marks</span>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
                      <span className="font-bold text-navy-950">Essay</span>
                      <span className="font-mono font-bold text-brand-red bg-brand-red-light px-3 py-1 rounded-lg">25 Marks</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Paper I: Essay */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-essay")}
                className="w-full p-7 text-left flex items-center justify-between gap-4 bg-slate-50/90 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-wider block">
                    Paper I
                  </span>
                  <h4 className="text-xl sm:text-2xl font-display font-bold text-navy-950 mt-1">
                    Paper I: Essay
                  </h4>
                </div>
                {openAccordion === "mains-essay" ? <CaretUp className="w-6 h-6 text-slate-600 shrink-0" /> : <CaretDown className="w-6 h-6 text-slate-600 shrink-0" />}
              </button>

              {openAccordion === "mains-essay" && (
                <div className="p-8 border-t border-slate-200 space-y-4 text-base sm:text-lg text-slate-800 leading-relaxed bg-white font-sans">
                  {/* Book Mockup Preview Header */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-red-50/60 rounded-2xl border border-red-200/80 mb-6">
                    <img src={essayCover} alt="KAS Essay Manual" className="h-44 sm:h-52 object-contain drop-shadow-xl shrink-0" />
                    <div className="space-y-2 text-center sm:text-left">
                      <span className="text-xs font-mono font-bold text-red-700 uppercase tracking-widest bg-white px-3 py-1 rounded-md border border-red-200 shadow-2xs inline-block">Official KAS Hardcover Manual</span>
                      <h5 className="text-xl sm:text-2xl font-bold text-navy-950 font-display">General Studies Essay Hardcover Master Edition</h5>
                      <p className="text-sm text-slate-600 leading-relaxed">Comprehensive manual for Section A (National/International) & Section B (State Karnataka) Essays with 12 Philosophical Themes & Value Toolkits.</p>
                    </div>
                  </div>

                  <p className="font-semibold text-navy-950">Two Essays (in Kannada/English Language) 125 marks each</p>
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                    <strong>Essay – 1:</strong> Topics of International / National Importance
                  </div>
                  <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                    <strong>Essay – 2:</strong> Topic of State Importance / Local Importance
                  </div>
                </div>
              )}
            </div>

            {/* Paper II: General Studies 1 (Verbatim Syllabus) */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-gs1")}
                className="w-full p-7 text-left flex items-center justify-between gap-4 bg-slate-50/90 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-amber-600 uppercase tracking-wider block">
                    Paper II
                  </span>
                  <h4 className="text-xl sm:text-2xl font-display font-bold text-navy-950 mt-1">
                    Paper II: General Studies 1
                  </h4>
                </div>
                {openAccordion === "mains-gs1" ? <CaretUp className="w-6 h-6 text-slate-600 shrink-0" /> : <CaretDown className="w-6 h-6 text-slate-600 shrink-0" />}
              </button>

              {openAccordion === "mains-gs1" && (
                <div className="p-8 border-t border-slate-200 space-y-8 text-base sm:text-lg text-slate-800 leading-relaxed bg-white font-sans">
                  
                  {/* Book Mockup Preview Header */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-amber-50/60 rounded-2xl border border-amber-200/80 mb-6">
                    <img src={gs1Cover} alt="KAS GS1 Book Manual" className="h-44 sm:h-52 object-contain drop-shadow-xl shrink-0" />
                    <div className="space-y-2 text-center sm:text-left">
                      <span className="text-xs font-mono font-bold text-amber-700 uppercase tracking-widest bg-white px-3 py-1 rounded-md border border-amber-200 shadow-2xs inline-block">Official KAS Hardcover Manual</span>
                      <h5 className="text-xl sm:text-2xl font-bold text-navy-950 font-display">General Studies Paper 1 Hardcover Edition</h5>
                      <p className="text-sm text-slate-600 leading-relaxed">Full analytical coverage of History & Culture of India & Karnataka, Social & Political Perspectives, and Karnataka Economy & Planning.</p>
                    </div>
                  </div>
                  
                  {/* Section I */}
                  <div className="space-y-4">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-amber-500 pb-2">
                      Section - I: History and Cultural Heritage (India & Karnataka) - (6 Units)
                    </h5>
                    
                    <div className="space-y-4 pl-2">
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                        <strong className="text-navy-950 font-bold text-lg sm:text-xl block">Unit 1: Cultural Heritage of India (select areas and topics)</strong>
                        <p>Indus Civilization – Distinction between Indus Civilization and Vedic Civilization– Evolution of Varna, Jathi/caste system – Religious condition – emergence of religious movements.</p>
                        <p>Literature: Sanskrit Literature (Ancient): Vedic Literature, the epics and the Puranas: their impact on the life and culture of the Indian People; Prose works on polity, ethics (neeti), popular stories and Pancha Tantra (only important works); Mughal contributions to literature.</p>
                        <p>Science and Technology: Mathematics, Astronomy, Physics, Chemistry, Botany, Zoology, Physiology and Medicine (including Surgery), Ship-building, Mining and Metallurgy, Engineering and Architecture.</p>
                        <p>Arts (Excluding Karnataka): The Maurya and Gupta periods; The Khajuraho temples; Jain temples at Mount Abu and the Odisha temples; Pallava, Chola and Pandyan contributions. Mughal architecture; Cathedral architecture: Bom Jesus-Old Goa, St. Paul’s- Kolkata and St. Thomas- Chennai. Painting: Ajanta frescoes; Mughal and Rajput schools of painting. Dance and Music: Classical music and dance; Mughal contributions to music. Folk arts of India.</p>
                        <p>India’s cultural contributions to the outside world: Central Asia, China, Japan, South-East Asia and Sri Lanka.</p>
                        <p>Religions of India-</p>
                        <p>Hindu Dharma: General characteristics and some common beliefs – Purusharthas– rituals and ethics – festivals and sacred days – pilgrimage and fairs. Hindu sects: Hinduism as a federation of various sects – Shaiva, Vaishnava and Shakta. Philosophy of the Upanishad and the Bhagavad Gita – Yoga Philosophy of Pathanjali.</p>
                        <p>Jainism: Principles – Ratnatraya, code of morals, Equality (samana), Ahimsa. Sects: Digambara and Svetambara.</p>
                        <p>Buddhism: Principles – Four noble truths, The Eight – fold path, Nirvana, Moral doctrines. Sects: Hinayana and Mahayana.</p>
                        <p>Christianity: Teachings of Jesus Christ. Christian doctrines and theology. Groups in Christianity – The Roman Catholic Church, the Eastern orthodox churches and the Protestants churches. Missionary activities in India.</p>
                        <p>Islam: Principles and practices – God, Confession of Faith, Five “Pillars of Islam”, sacred places and days, the family system and the shariah, Sufis of Karnataka, Sects: Shia and Sunni.</p>
                        <p>Sikhism: Principles and practices and its Evolution.</p>
                      </div>

                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                        <strong className="text-navy-950 font-bold text-lg sm:text-xl block">Unit 2: Toward transforming Indian Society: Major schools of thought. Modern Indian History – from the beginning of 19th Century, Reforms and Reformers.</strong>
                        <p>Eradication of Social and religious wrongs | The Vedas for all – The Casteless society | Ideal of service | Emancipation of the Depressed class | “Two-Nation” theory and Islamic revivalism | Empowerment of the Depressed class through religion and education | Hindutva and Patriotism | The Dravidian Movement | Struggle for emancipation of Dalits and their empowerment | Socialist approach and Total Revolution | Gram Swaraj, Satyagraha and Bhoodana</p>
                      </div>

                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                        <strong className="text-navy-950 font-bold text-lg sm:text-xl block">Unit 3: From Kadambas to the Hoysalas</strong>
                        <p>Antiquity of Karnataka; Kannada language and literature; Extent of Kannadanadu; State and District Gazetteers; Museums and Archives in Karnataka; Preservation and protection of historical monuments – work of Archaeological Survey of India – World Heritage Sites in Karnataka.</p>
                        <p>From Kadambas to the Hoysalas: Contributions to Architecture, sculpture, literature and religion.</p>
                      </div>

                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                        <strong className="text-navy-950 font-bold text-lg sm:text-xl block">Unit 4: The Vijayanagara Empire and thereafter (1336-1799)</strong>
                        <p>Vijayanagara Empire: Origin, aims and aspiration of the Empire – Vidyaranya. Political history: Harihara, Bukka, Immadi Devaraya, Krishnadevaraya and Aliya Ramaraya – The battle of Talikota and its consequences. Glory of the capital – Administration – Society, economy and religion; Arts: Painting; Music, Dance, Literature, Architecture and Sculpture; Foreign accounts of Vijayanagara.</p>
                        <p>Religious sects: Shankaracharya, Ramanujacharya, Madhwacharya – Sri Basaveshwara, Veerashaivism and Vachana movement – Haridasa movement – Kalamukha, Shakta and Pashupatha sects.</p>
                        <p>The Bahman Shahis: Mahmud Gawan - Contributions of the Bahamani – Adil Shahis of Bijapur: Contributions to literature and architecture – Sufis in Karnataka.</p>
                        <p>Chikkadevaraja Wodeyar – Contributions; The Nayakas of Keladi and Chitradurga; Rani Chennamma & SangolliRayanna of Kittur, The Yelahanka Nadaprabhu; Hyder Ali and Tippu Sultan (1761-1799).</p>
                      </div>

                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                        <strong className="text-navy-950 font-bold text-lg sm:text-xl block">Unit 5: Modern Mysore (1799-1947)</strong>
                        <p>Krishna raja Wodeyar lll – his contributions | Armed rebellion in Karnataka against the British in Karnataka | Commissioner’s Rule (1831-1881) | Nizam’s rule in Hyderabad – Karnataka | Progress of Mysore under the Dewans</p>
                      </div>

                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                        <strong className="text-navy-950 font-bold text-lg sm:text-xl block">Unit 6: Freedom Movement in Karnataka and Unification (1885-1956)</strong>
                        <p>Rise of Nationalism; Pre-Gandhian era (1885-1920); Gandhian era (1920-1948) | Freedom movement in Hyderabad – Karnataka | Important personalities in Freedom Struggle | Unification of Karnataka; Causes for the rise of the unification movement – Alur Venkatrao – Role of literacy, cultural associations and print media – Three stages in the unification of Karnataka (1947-1956).</p>
                        <p>Social and Cultural developments: Spread of education by missionary and voluntary bodies – printing and the press – Literary and Scholarly studies – New literary genres in kannada literature – Backward Class movement – Miller Committee Report, Folk arts of Karnataka.</p>
                      </div>

                    </div>
                  </div>

                  {/* Section II */}
                  <div className="space-y-4">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-amber-500 pb-2">
                      Section II - Social and Political Perspective - (7 units)
                    </h5>
                    <div className="space-y-3 pl-2">
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Post Independent Karnataka – Towards Political Consolidation – Attempts of Successive Governments – Backward Classes and Social Justice – Reports of : Havanur Committee - Venkataswamy Committee – Chinnappa Reddy Committee – Recent Trends – Dalit Movement – Devaraja Urs and Land Reforms. Language Issue: Gokak Movement – Issues and Perspectives. InterState Disputes - Boundary Disputes – Mahajan Committee Report and its impact – Water Disputes - Farmer’s Movement, Regional Imbalance & Nanjundappa committee Report.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Social Change and Movements –Social structure and social change, Theories of Social Change, Social Disorganisation and Social movements, directed social change, social policy and social development.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Social Change and Modernisation - Problems of role conflict – intergenerational gap, youth unrest & commercialization of education, emergence of India as Educational Force - changing status of women and social movements, industrialization and urbanization, role of pressure groups, Sanskritisation, westernisation and modernization - Modernism versus traditionalism. Current social evils – fundamentalism and terrorism, Naxalism, Nepotism, corruption, and black money.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Government and Political System – Legislature, Executive and Judiciary, functioning of democratic political system in a traditional society, political party and their social composition.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Decentralisation of power – Decentralisation of power and political participation. Union Government, Parliament, Cabinet, Supreme court, Judicial review, Center-State relations, State government, role of Governor, Panchayathi raj, class and caste in Indian politics, politics of regionalism, linguism, and communalism. Problems of secularisation policy and national integration, Political participation & voting, vote bank politics.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Socio Economic System – The Jajmani system and its bearing on traditional society. Market Economy and its social consequences, Occupational diversification and social structure, Profession and professionalisation, role of trade unions, social determinants and consequence of economical development, economic inequalities, exploitation and corruption, Globalisation and its social impact.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Rural Social system and Rural Development – Socio cultural dimensions of village community, traditional power structure, democratization and leadership, poverty, indebtedness, bonded labour, social consequences of land reforms, Rural development projects, green revolution, new strategies of rural development, the changing rural scene.
                      </div>
                    </div>
                  </div>

                  {/* Section III */}
                  <div className="space-y-4">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-amber-500 pb-2">
                      Section III – Indian Economy – Planning- Rural Development (8 units)
                    </h5>
                    <div className="space-y-3 pl-2">
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Indian Economy – Post independence growth - experience of agriculture, industry and tertiary sectors, growth and distributive justice. Poverty and inequality, Growth of Karnataka Economy during the plan era, growth and sectoral changes and linkages in the State Economy.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        India and International economic relations– Growth and trade – volume, composition and direction of exports and imports, domestic and foreign capital in economic development, changes in India’s foreign trade policy, balance of payments and foreign exchange. Karnataka’s exports – volume, composition, and direction.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Development patterns and disparities among regions and between rural and urban areas, public policies to mitigate disparities, prospects and problems of Special economic zones. Development disparities in Karnataka and public policies, Redressal of development disparities. Regional development boards.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Planning – Planning goals, objectives and approaches, achievements and failures of five year plans (I to VII Five year plans). Development plans under the new economic policies regime (VIII Five year plan onwards). Planning in Karnataka.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Decentralization – pros and cons of top-down planning and bottom-up planning, planning mechanism and experience in Panchayathi raj institutions, planning and capacity building, planning and financing. Decentralized planning in Karnataka, Resource mobilization and devolution. District Planning Committee, State finances and local finances. State finance commission.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Rural Development – Importance of agriculture in the national economy, Gandhian approach to rural development and land reforms, size of farms and productivity, problems of irrigation and dry land farming, food security, rural credit, agricultural marketing, agricultural labour, rural industries and employment. Agricultural problems in Karnataka, Rural Economic infrastructure (Energy, Irrigation, Transport, Communication, Markets), Rural Social Infrastructure - Housing, Drinking water, Sanitation & Drainage, Rural Health systems and their delivery. Development of Economic and Social infrastructure in Karnataka, Rural markets in Karnataka. Rural housing and health care schemes in Karnataka.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Rural Development Initiatives – Poverty Alleviation-cum-Employment generation Programmes, Five Year Plan and inclusive growth, rural financial institutions, Development and conservation of common property resources in rural areas – village grasslands and woods, water bodies, Provision of urban amenities in rural areas (PURA). Rural Development schemes in Karnataka, self-help groups and micro finance institutions in Karnataka, External assistance for rural tank rejuvenation, drinking water, sanitation and health care in Karnataka.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Data Collection Analysis- Interpretation- Collection, Interpretation and Appreciation of Statistical Data- Study of Graphs and Charts:– Bar Graphs, Line Graphs and Pie Charts- Problems Based on Tabular and Diagrammatical Data- Data Sufficiency in Statistics- Problems Based on Probability- Permutations and Combinations-Quantitative Aptitude – Number Sequences, Series, Averages, Number Systems, Ratio and Proportion, Profit and Loss, Percentages, Time and work, Speed-Time-Distance, Simple Interest, Analytical and Critical Reasoning, Reading Comprehension.
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Paper III: General Studies 2 (Verbatim Syllabus) */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-gs2")}
                className="w-full p-7 text-left flex items-center justify-between gap-4 bg-slate-50/90 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider block">
                    Paper III
                  </span>
                  <h4 className="text-xl sm:text-2xl font-display font-bold text-navy-950 mt-1">
                    Paper III: General Studies 2
                  </h4>
                </div>
                {openAccordion === "mains-gs2" ? <CaretUp className="w-6 h-6 text-slate-600 shrink-0" /> : <CaretDown className="w-6 h-6 text-slate-600 shrink-0" />}
              </button>

              {openAccordion === "mains-gs2" && (
                <div className="p-8 border-t border-slate-200 space-y-8 text-base sm:text-lg text-slate-800 leading-relaxed bg-white font-sans">
                  
                  {/* Book Mockup Preview Header */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-blue-50/60 rounded-2xl border border-blue-200/80 mb-6">
                    <img src={gs2Cover} alt="KAS GS2 Book Manual" className="h-44 sm:h-52 object-contain drop-shadow-xl shrink-0" />
                    <div className="space-y-2 text-center sm:text-left">
                      <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-widest bg-white px-3 py-1 rounded-md border border-blue-200 shadow-2xs inline-block">Official KAS Hardcover Manual</span>
                      <h5 className="text-xl sm:text-2xl font-bold text-navy-950 font-display">General Studies Paper 2 Hardcover Edition</h5>
                      <p className="text-sm text-slate-600 leading-relaxed">Master Physical Geography, Indian Constitution, Article 371J, Public Administration, POSDCORB, Sakala & International Relations.</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-blue-500 pb-2">
                      Section I - Physical Features and Natural Resources
                    </h5>
                    <div className="space-y-3 pl-2">
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <strong className="text-navy-950 font-bold block text-lg">GEOGRAPHY OF THE WORLD</strong>
                        <p>Lithosphere -Place of Earth in the Solar System, Rocks, Earthquakes, Volcanoes, Plate tectonics, Agents of Erosion. Atmosphere - Structure and Composition –Elements of Climate and weather – Broad Climatic types. Hydrosphere - World Oceans Salinity – Ocean currents and Tides – Ocean Deposits.</p>
                        <p>Physiography of Continents and Demographic distribution - Mountains, Rivers, Forests, Grasslands, Deserts, Human Races, Population Change, distribution and demographic transition, density, sex ratio, quality of life, life expectancy, literacy, standard of living and migration.</p>
                      </div>

                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <strong className="text-navy-950 font-bold block text-lg">GEOGRAPHY OF INDIA</strong>
                        <p>Physiography of India – Climate, Rivers, Soil, Natural vegetation. Mineral Resources: Iron ore and Manganese - Copper and Bauxite Coal, Petroleum and Natural Gas, Nuclear Deposits. Major crops- Distribution and production of cereals, millets, oilseeds, plantation crops, commercial crops. Indian Demography – Growth, Composition, Distribution, Density, Human Development Index. Demographic Database.</p>
                        <p>Industrial Planning and Development: Growth and Distribution of Major, Medium, Small and Tiny Industries – Industrial regions of India. Industrial infrastructure - Railways, Roads, and Ports. Backward regions and rural industrialisation. Regional Planning and Development -Tribal and hill areas, drought prone areas, command areas and river basins. Classification of Towns and Cities. Urban Structure.</p>
                      </div>

                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <strong className="text-navy-950 font-bold block text-lg">GEOGRAPHY OF KARNATAKA</strong>
                        <p>Physiographic divisions – Climate, Rivers, rainfall distribution, Natural vegetation and Soil. Agriculture and Agro climatic regions, Major crops, Plantation and commercial crops of Karnataka. Mineral Resources of Karnataka. Sources of Power (Hydro, Thermal, Solar, Nuclear and Wind). Major, Medium and Small Scale industries, Agro based Industries. Transportation and Communication Systems in Karnataka. Geographic information system.</p>
                        <p>Urban Land use Policy and Urbanisation- Demographic features Literacy and Urbanisation. Population Problems and policies, Literacy, City classification and urban spheres of influence, rural urban fringe, problems of urban growth. Land use, Town planning, slums and urban housing. Intra and Inter regional trade and the role of rural Market centers.</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-blue-500 pb-2">
                      Section II - Overview of Indian Constitution (7 units)
                    </h5>
                    <div className="space-y-3 pl-2">
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Nature of the Constitution -Constitutional developments, salient features of Constitution: Preamble, Directive Principles of State Policy, Indian federation, etc.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Fundamental rights – Right to Equality, Right to Freedom, Right against exploitation, Right to freedom of religion, Cultural and Educational rights, Right to Constitutional remedies. Reasonable restrictions - Provision for scheduled caste, scheduled tribe and minorities, Reservations for SC/ST and OBC’s, preventions of SC/ST Atrocities Act, National and State SC/ST Commission.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Distribution of Legislative powers – Between the Union and the State, Administrative and Financial relations between the union and the states, Powers and functions of constitutional bodies. Powers and Functions – Governor, Council of Ministers and Cabinet, Judicial remedies.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Unicameral and Bicameral legislations– Functions and crisis of accountability, delegated legislation, Legislative procedure and committees of legislature, legislative and judicial control over the delegated legislation, judicial review of administrative action. Comptroller and Auditor General of India, Attorney General of India.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Important Amendments of the Constitution – Basic structure theory, Emergency provisions and decentralization, Panchayati Raj, Seventy-third and Seventy-fourth amendments etc.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Welfare mechanism in India – Directive principles of State policy and their relationships, Right to property, Election Commission, Public Service Commissions, Women’s commission, National and State Minorities commission, Backward Commission, Human Rights Commission, Information Commission, Finance Commission, Planning Commission, National Development Council.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Services under the Union and State– Constitutional provisions relating to Government and public servants.
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-blue-500 pb-2">
                      Section III- Public Administration and Management – International Relations (7 Units)
                    </h5>
                    <div className="space-y-3 pl-2">
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Private and Public Administration – its role in society, Public Administration as an art and a science, New Public Administration and New Public Management. Responsive Administration. Difference between administration and management. Difference between public and private administration.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Structure of Organisation – Personnel, Financial, Administrative Law, Maintenance of Law and Order, Administration for Welfare. Issues of Areas in Indian Administration. Development Administration.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Organisational Behaviour and Management Concepts; Organisation structure, systems, Processes, Strategies, Policies and Objectives, Decision making, Communication, Centralisation, Decentralisation, Delegation of authority, Responsibility, Control.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Formal and informal Organisation,– Functional management: Finance, HR, Marketing, Production, Leadership and Motivation.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Management Tools and Techniques: Decision making under uncertainty, PERT & CPM, PIME, POSDCORB, SWOT Analysis, Performance Standards and appraisal, PDCA Cycle, Personnel Policies, Manpower - Policy and Planning, Training and Development, Conflict Management, Management of change and development. Team Building, quality tools (Brainstorming, nominal group technique, pareto chart, fishbone diagram and process chart).
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Administrative Reforms, Ethics and Values in Public Service, Public Relations, Good Governance, Accountability and control, Program monitoring and evaluation, Lokpal and Lokayukta, Redressel of Citizens grievances, District Administration and Panchayati Raj System, Law and Order and Development Functions, Development Programmes. Welfare Programmes for SC/ST and women. People’s participation. Administrative Reforms Commissions - Central and State.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        United Nations and Specialised Agencies, Other International Organisations and Agencies - Origin and development of UNO – Role in International Relations, General Assembly, Security Council, Economic and Social Council, Trusteeship Council, International Court of Justice, UN and Peacekeeping Operations, UN and Disarmaments, Future of UN. Special Agencies like WHO, ILO, FAO etc., International Organisations like IMF, World Bank, ADB, WTO, EU, ASEAN, SAARC, AU, NATO, NAM, OPEC, G-8, IAEA, etc., Role of Developing countries in International Relations, India and her Neighbours. etc.,
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Paper IV: General Studies 3 (Verbatim Syllabus) */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-gs3")}
                className="w-full p-7 text-left flex items-center justify-between gap-4 bg-slate-50/90 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-wider block">
                    Paper IV
                  </span>
                  <h4 className="text-xl sm:text-2xl font-display font-bold text-navy-950 mt-1">
                    Paper IV: General Studies 3
                  </h4>
                </div>
                {openAccordion === "mains-gs3" ? <CaretUp className="w-6 h-6 text-slate-600 shrink-0" /> : <CaretDown className="w-6 h-6 text-slate-600 shrink-0" />}
              </button>

              {openAccordion === "mains-gs3" && (
                <div className="p-8 border-t border-slate-200 space-y-8 text-base sm:text-lg text-slate-800 leading-relaxed bg-white font-sans">
                  
                  {/* Book Mockup Preview Header */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-emerald-50/60 rounded-2xl border border-emerald-200/80 mb-6">
                    <img src={gs3Cover} alt="KAS GS3 Book Manual" className="h-44 sm:h-52 object-contain drop-shadow-xl shrink-0" />
                    <div className="space-y-2 text-center sm:text-left">
                      <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest bg-white px-3 py-1 rounded-md border border-emerald-200 shadow-2xs inline-block">Official KAS Hardcover Manual</span>
                      <h5 className="text-xl sm:text-2xl font-bold text-navy-950 font-display">General Studies Paper 3 Hardcover Edition</h5>
                      <p className="text-sm text-slate-600 leading-relaxed">Science & Tech, IT & Space Technologies, Agriculture & Bio-Tech in Karnataka, and Western Ghats Biodiversity Conservation.</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-emerald-500 pb-2">
                      Section-I: Role and Impact of Science and Technology in Development of Indian, Information Technology in Public Domain
                    </h5>
                    <div className="space-y-3 pl-2">
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        Basics of Science and Technology: Classical and emerging areas of science and Technology (S&T)- Value Addition by Science & Technology- Current Science & Technology developments in India and Importance of Science & Technology as an engine for national development- Industrial development & Urbanization- National policy of Science & Technology ; changes in policy from time to time ; Technology missions- ICT: Basics Computers, Communication, Telephone and Television- Broadband, Internet, & Web-IT industries, BPO, economic & employment growth- E-governance, Ecommerce & E-learning- IT& Rural applications, Digital divide & its prevention- Computers in Mass Media.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <strong className="text-navy-950 font-bold block text-lg">SPACE Science and Technology</strong>
                        <p>A brief history of global space programmes, and current space programmes.</p>
                        <p>Space programme in India- INSAT, IRS systems, EDUSAT, and Chandrayana- 1, Etc., and future programmes.</p>
                        <p>Application of Space technology in India with special references to Educational, Agricultural and Other Rural Developmental Activities.</p>
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <strong className="text-navy-950 font-bold block text-lg">Energy Resources</strong>
                        <p>Indian Energy scenario- Hydel, Thermal, Nuclear, & Renewable; their potential, harnessing & options.</p>
                        <p>Importance of renewable resources- Solar, Wind, Small/ Mini/ Micro Hydel, Biomass, Waste based, Geothermal, Tidal, Hydrogen & Fuel cells.</p>
                        <p>Enabling legislations, financial and procedural incentives, and business opportunities for investors.</p>
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <strong className="text-navy-950 font-bold block text-lg">Disasters, Pests and Pollution</strong>
                        <p>Climatic Change – floods, cyclones, tsunamis, natural and manmade disasters and disaster management.</p>
                        <p>Crop science in India, Fertilizers, Control of Pests and Crop Diseases. Safe Drinking water & supply. Sanitation and Waste disposal. Urbanization, Industrialization, and Pollution control.</p>
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <strong className="text-navy-950 font-bold block text-lg">Related Perceptions & Knowledge Society</strong>
                        <p>Universalizing Science and Technology literacy | Technology with a Human Face | Human Development Index (HDI) | Contribution to Growth of GDP | Facing Global competition | Preservation & promotion of culture and indigenous knowledge</p>
                        <p>Knowledge Society: Human capital, its power, imparting education, Skill, & Values. Role of Knowledge for Economic growth, Social development, Cultural enrichment & political empowerment. Achieving goals around Knowledge: Eradication of poverty; Universal primary education; Gender equality.</p>
                        <p>Rural Upliftment and Science & Technology: Advance Infrastructure in Rural Areas, Establishing Physical, Electronic, Knowledge, & Economic Connectivity. Regional Language: Usage in ICT. Horticulture: Hybrid seed production with R&D; Set up Fruit and vegetable processing plants, packaging & Marketing. Agro Food Processing: Forming village clusters and establishing Food Storage, Food Processing, and Food Packaging & Marketing. Biofuel cultivation and extraction. Scientific Water harvesting.</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-emerald-500 pb-2">
                      Section II: Advancement and Modern Trends in Natural Sciences, Life Sciences, Agricultural Science, Health and Hygiene (7 Units)
                    </h5>
                    <div className="space-y-3 pl-2">
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>Natural Science:</strong> Plants - crop plants, forest species, medicinal and aromatic plants, usefulness of plants and human affairs (utility), photosynthesis, transpiration, harmful plants. Common classification of animals - domestic and wild animals. Usefulness of animals and human affairs (utility). Microorganisms: Common bacteria, virus, fungi and their beneficial and harmful effect on mankind.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>Agriculture Science:</strong> Agriculture scenario and importance of agriculture in the national and state Crop production and protection. Chemical Fertilizers and Vermi compost. Cost benefit and investment analysis of agricultural enterprises. Programmes for production and productivity enhancement - green, white, yellow, blue Recent trends in organic farming and farm mechanization. Farming systems and sustainability. Agro-processing and agro-based industries. Post-harvest technology and value addition. Management of land and water resources.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>Horticulture and Sericulture:</strong> Importance of Horticulture- floriculture, vegetables, fruits, plantation crops, spices, aromatic and medicinal plants. Hi-tech horticulture (green /poly house cultivation). Post-harvest management and value. Special promotional programmes for horticulture development. Sericulture: Importance of sericulture in India and Karnataka, distribution of mulberry and non-mulberry sericulture (area, production and productivity across states), cocoon production.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>Initiatives in Biotechnology:</strong> Concept of biotechnology, introduction and application of genetic engineering and stem cells research. Molecular breeding and marker assisted selection. Transgenic plants (genetically modified) and their beneficial and harmful effects on environment and Biotechnology in agriculture (bio-fertilizers, bio-pesticides, bio-fuels, tissue culture, cloning). Food biotechnology, food safety and microbial standards, food quality standards, food laws and regulations.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>Animal Husbandry (veterinary, dairy and fishery sciences):</strong> Importance of livestock in the national and state economy. Important exotic and Indian breeds of cattle, buffalo, sheep, goat, swine and poultry. Milk production management and dairy Milk Cooperative Unions and their role in rural economy- AMUL, KMF. Fisheries resources in India-Marine fisheries resources and potential, exclusive economic zone of India, coastal aquaculture and Mariculture. Inland water resources, commercially important fishes, responsible fishing. Ornamental fish production. Value addition of livestock products and quality control.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>Agriculture development policies, programmes and trade:</strong> Salient Features of National and Karnataka state agricultural policies, Agriculture Price Policy, National Seed Policy, Agricultural Credit Policy, National Agricultural Research System (NARS). Farmers welfare programmes in India, Farm women development programmes, Agriculture under Five Year Plans, Development / strengthening of agricultural marketing infrastructure-Grading and Standardization, Crop Insurance Scheme-National Agricultural Insurance Scheme (NAIS), Weather Based Crop Insurance Scheme (WBCIS), Food Security, National Watershed Development Programme, Export potential of agriculture-horticulture-livestock. Commercialization and globalization of agriculture- WTO, AoA (Agreement on Agriculture).
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>Health and Hygiene:</strong> Human - Digestive, circulatory, respiratory, excretory and reproductive systems. Allopathic, Indian System of Medicine, Naturopathy and Yoga (AYUSH), NRHM, National HIV Programme, Tuberculosis programme, P and SM (Preventive and Social Medicine), Diseases - Communicable diseases, epidemic diseases, endemic diseases, vector borne diseases. Basic knowledge of infections caused by different groups of microorganisms – Gastroenteritis, cholera, tuberculosis, malaria, viral infections, HIV, encephalitis, chikungunya, bird flu, dengue, preventive measures during outbreaks. Vaccines, introduction to immunity, production of DPT and rabies vaccine and hepatitis vaccine. Application of immunological methods in diagnosis. Health awareness Programme, Etc.
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-emerald-500 pb-2">
                      Section – III Challenges and Issues of Development on Environment & Ecology (6 units)
                    </h5>
                    <div className="space-y-3 pl-2">
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>Environmental Segments:</strong> Promotion and protection –forest conservation and Protection of Wild Life, Project Tiger, National parks and Sanctuaries, Impact of mining on forest and environment. Red Data Book: Endangered species, Eco Tourism and any other related current issues.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>Natural Resources:</strong> Forest - Types and conservation of forest and forest resources. Water resources-flood and drought occurrences, water resource management, Land resources. Rain water harvesting, Infrastructure development – Dams, Roads, Rails, Bridges, Industry, urbanization and waste water management, acquisition and rehabilitation and other issues due to human interventions and any other related current issues.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>EcoSystem and Biodiversity:</strong> Ecology – Basic concepts of ecology, Eco System, Food Chain, Biodiversity and its conservation, Hotspots of Biodiversity, threats to diversity, forest sustainable development and management, any other related current issues, IPR.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>Environment Pollution and Solid Waste Management:</strong> Air Pollution, Water pollution, Soil Pollution, Noise Pollution and remedies. Solid waste Management- Types of Solid waste management, factors affecting the solid waste generation, Impact of solid waste, Recycling and reuse. Any other related Current issues. Environment protection Act, Air (prevention and control of pollution), water (prevention and control of pollution), water pollution Cess Act.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        <strong>Role of Information Technology in Environment and Human Health:</strong> Global Environmental issues like Climate change, acid rains, global warming, wasteland reclamation, watershed management, watershed approach for sustainable development, linking of rivers, water crisis. Any other related current issues.
                      </div>
                      <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                        State community-civil society interface, Joint forest management system: community participation, Development, Displacement and Rehabilitation. Disaster Management, Sustainable Forest Development. Flood, earthquake, drought, tsunami, Global warming – Ozone layer, CFC, carbon credit.
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Paper V: General Studies 4 (Verbatim Syllabus) */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <button
                onClick={() => toggleAccordion("mains-gs4")}
                className="w-full p-7 text-left flex items-center justify-between gap-4 bg-slate-50/90 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono font-bold text-purple-600 uppercase tracking-wider block">
                    Paper V
                  </span>
                  <h4 className="text-xl sm:text-2xl font-display font-bold text-navy-950 mt-1">
                    Paper V: General Studies 4
                  </h4>
                </div>
                {openAccordion === "mains-gs4" ? <CaretUp className="w-6 h-6 text-slate-600 shrink-0" /> : <CaretDown className="w-6 h-6 text-slate-600 shrink-0" />}
              </button>

              {openAccordion === "mains-gs4" && (
                <div className="p-8 border-t border-slate-200 space-y-6 text-base sm:text-lg text-slate-800 leading-relaxed bg-white font-sans">
                  
                  {/* Book Mockup Preview Header */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-purple-50/60 rounded-2xl border border-purple-200/80 mb-6">
                    <img src={gs4Cover} alt="KAS GS4 Book Manual" className="h-44 sm:h-52 object-contain drop-shadow-xl shrink-0" />
                    <div className="space-y-2 text-center sm:text-left">
                      <span className="text-xs font-mono font-bold text-purple-700 uppercase tracking-widest bg-white px-3 py-1 rounded-md border border-purple-200 shadow-2xs inline-block">Official KAS Hardcover Manual</span>
                      <h5 className="text-xl sm:text-2xl font-bold text-navy-950 font-display">General Studies Paper 4 Hardcover Edition</h5>
                      <p className="text-sm text-slate-600 leading-relaxed">Ethics, Integrity, Aptitude, Moral Thinkers of Karnataka & India, Public Service Probity, and Applied Case Studies.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-purple-500 pb-2">
                      Section-I: Ethics
                    </h5>
                    <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                      <p>Essence, determinants and consequences of ethics in human action, dimensions of ethics, ethics in private and public relationships.</p>
                      <p>Ethics in public administration, status and problems, ethical dilemmas in government and private institutions, laws, rules, regulations and conscience as sources of ethical guidance.</p>
                      <p>Accountability and ethical governance, strengthening of ethical and moral values in governance, ethical issues in international relations and funding, corporate governance.</p>
                      <p>Concept of public service, philosophical basis of governance, information sharing and transparency in government, Right to Information, codes of ethics, codes of conduct, citizen charters, work culture, quality of service delivery, utilization of public funds, challenges of corruption.</p>
                      <p>Human values- lessons from the lives and teachings of great leaders, reformers, administrators, Role of family, society, and educational institutions in inculcating values.</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-purple-500 pb-2">
                      Section-II: Integrity
                    </h5>
                    <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                      Integrity, impartiality and non- partisanship, objectivity, dedication to public service, empathy, tolerance and compassion towards the weaker sections.
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="text-lg sm:text-xl font-bold text-navy-950 uppercase border-b-2 border-purple-500 pb-2">
                      Section-III: Aptitude
                    </h5>
                    <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                      <p>Aptitude and foundational values for civil service, Content, structure, function, its relation with thoughts and behaviour, moral and political attitudes, social influence and persuasion, Aptitude and foundational values for civil service, emotional intelligence and their utilities and application in administration and governance, contributions of moral thinkers from India and the world.</p>
                      <p className="font-bold text-navy-950 text-xl pt-2">Case studies of above issues.</p>
                    </div>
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
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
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
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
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
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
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
            <h4 className="text-base font-display font-bold text-navy-950">
              Q: Are the KAS GS Notes available in both Kannada and English?
            </h4>
            <p className="text-xs font-serif text-amber-900 italic">
              ಪ್ರಶ್ನೆ: ಕೆಎಎಸ್ ಜನರಲ್ ಸ್ಟಡೀಸ್ ಟಿಪ್ಪಣಿಗಳು ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಎರಡೂ ಮಾಧ್ಯಮಗಳಲ್ಲಿ ಲಭ್ಯವಿದೆಯೇ?
            </p>
            <p className="text-sm text-slate-600 leading-relaxed pt-1">
              Yes! All our KAS Mains GS1-GS4 notes, chapter roadmaps, and Test Series solutions are bilingual with side-by-side English explanations and Kannada terminology keys.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-2xs">
            <h4 className="text-base font-display font-bold text-navy-950">
              Q: What does the 20,000 Questions Test Battery include?
            </h4>
            <p className="text-xs font-serif text-amber-900 italic">
              ಪ್ರಶ್ನೆ: ೨೦,೦೦೦ ಪ್ರಶ್ನೆಗಳ ಪರೀಕ್ಷಾ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಏನೇನು ಒಳಗೊಂಡಿದೆ?
            </p>
            <p className="text-sm text-slate-600 leading-relaxed pt-1">
              The test battery features 100 Tests / 10,000 Questions of KPSC Past Year Questions (PYQs) and 100 Tests / 10,000 Questions of KPSC Prelims Test Series Mocks with detailed step-by-step diagnostic solutions.
            </p>
          </div>
        </div>

      </section>

      {/* FOOTER STRIP FOR KAS */}
      <footer className="py-8 bg-navy-950 text-white text-center text-xs font-mono border-t border-slate-800 space-y-2">
        <p className="text-brand-red font-bold uppercase tracking-widest text-sm">
          Approaches to KAS · Blueprint for Karnataka Administrative Services
        </p>
        <p className="text-slate-400 text-xs">
          ಕರ್ನಾಟಕ ನಾಗರಿಕ ಸೇವಾ ಪರೀಕ್ಷೆಗಳಿಗಾಗಿ ಸಿದ್ಧಪಡಿಸಿದ ಅಧಿಕೃತ ಶೈಕ್ಷಣಿಕ ವೇದಿಕೆ
        </p>
        <p className="text-slate-500 text-[10px] pt-2">
          © 2026 Approaches to IAS / KAS. All rights reserved.
        </p>
      </footer>

      {/* SAMPLE NOTES PREVIEW MODAL */}
      {sampleModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6 relative">
            <button 
              onClick={() => setSampleModalProduct(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition cursor-pointer"
            >
              ✕
            </button>

            <div className="flex flex-col sm:flex-row items-center gap-6 border-b border-slate-100 pb-6">
              <img src={sampleModalProduct.coverImage} alt={sampleModalProduct.title} className="h-44 object-contain drop-shadow-xl shrink-0" />
              <div className="space-y-1.5 text-center sm:text-left">
                <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-wider bg-brand-red-light px-3 py-1 rounded-md">Sample Notes Preview · ಮಾದರಿ ಟಿಪ್ಪಣಿಗಳು</span>
                <h3 className="text-2xl font-bold text-navy-950 font-display">{sampleModalProduct.title}</h3>
                <p className="text-xs font-serif text-amber-900">{sampleModalProduct.kannadaTitle}</p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-slate-700 leading-relaxed font-sans">
              <h4 className="font-bold text-navy-950 text-base flex items-center gap-2">
                <FileText className="w-5 h-5 text-brand-red" />
                <span>Chapter Index & Sample Notes Excerpt / ಸ್ಯಾಂಪಲ್ ನೋಟ್ಸ್ ಮುನ್ನೋಟ:</span>
              </h4>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 font-mono text-xs">
                <p className="font-bold text-navy-950">📌 Unit Coverage & Analytical Highlights:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                  {sampleModalProduct.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-slate-500 italic">
                * Complete high-yield notes, flowchart mind-maps, model question answers, and bilingual Kannada keys are available on the Approaches to IAS portal.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <button 
                onClick={() => setSampleModalProduct(null)}
                className="w-full sm:w-auto text-slate-600 hover:text-slate-900 font-bold text-xs px-5 py-3 rounded-xl border border-slate-200 cursor-pointer"
              >
                Close Preview (ಮುಚ್ಚಿ)
              </button>
              <a 
                href="https://drive.google.com/drive/folders/1rgbUYRVcv5vcRSbh4xHtABgQRpLRTTI7?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-brand-red hover:bg-brand-red-hover text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <span>View Sample Notes on Google Drive</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ATTEMPT FREE TEST PREVIEW MODAL */}
      {freeTestModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6 relative">
            <button 
              onClick={() => { setFreeTestModalProduct(null); setUserSelectedOption(null); }}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition cursor-pointer"
            >
              ✕
            </button>

            <div className="flex flex-col sm:flex-row items-center gap-6 border-b border-slate-100 pb-6">
              <img src={freeTestModalProduct.coverImage} alt={freeTestModalProduct.title} className="h-44 object-contain drop-shadow-xl shrink-0" />
              <div className="space-y-1.5 text-center sm:text-left">
                <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-md border border-emerald-200">Free Diagnostic Test Workout · ಉಚಿತ ಮಾದರಿ ಪರೀಕ್ಷೆ</span>
                <h3 className="text-2xl font-bold text-navy-950 font-display">{freeTestModalProduct.title}</h3>
                <p className="text-xs font-serif text-amber-900">{freeTestModalProduct.kannadaTitle}</p>
              </div>
            </div>

            {/* Diagnostic Workout Demo Question */}
            <div className="space-y-4 font-sans">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-brand-red uppercase">Sample Question #1 / ಮಾದರಿ ಪ್ರಶ್ನೆ ೧</span>
                <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">KPSC Gazette Standard</span>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <p className="text-sm font-bold text-navy-950 leading-relaxed">
                  Q1. Article 371J of the Constitution of India grants special status and reservation privileges to which region of Karnataka?
                </p>
                <p className="text-xs font-serif text-amber-900">
                  ಪ್ರಶ್ನೆ ೧. ಭಾರತ ಸಂವಿಧಾನದ ಅನುಚ್ಛೇದ ೩೭೧(ಜೆ) ಕರ್ನಾಟಕದ ಯಾವ ಪ್ರದೇಶಕ್ಕೆ ವಿಶೇಷ ಸ್ಥಾನಮಾನ ಮತ್ತು ಸೌಲಭ್ಯಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ?
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {[
                    { id: 0, text: "A. Kalyana-Karnataka (ಕಲ್ಯಾಣ-ಕರ್ನಾಟಕ)", correct: true },
                    { id: 1, text: "B. Coastal Karnataka (ಕರಾವಳಿ ಕರ್ನಾಟಕ)", correct: false },
                    { id: 2, text: "C. Old Mysore Region (ಹಳೆಯ ಮೈಸೂರು ಭಾಗ)", correct: false },
                    { id: 3, text: "D. Malnad Region (ಮಲೆನಾಡು ಭಾಗ)", correct: false },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setUserSelectedOption(opt.id)}
                      className={`p-3 rounded-xl text-xs text-left font-medium transition cursor-pointer border ${
                        userSelectedOption === opt.id
                          ? opt.correct
                            ? "bg-emerald-50 border-emerald-500 text-emerald-950 shadow-xs"
                            : "bg-red-50 border-red-400 text-red-950 shadow-xs"
                          : "bg-white border-slate-200 hover:bg-slate-100 text-slate-800"
                      }`}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>

                {userSelectedOption !== null && (
                  <div className="p-3 bg-emerald-100/70 border border-emerald-300 rounded-xl text-xs text-emerald-950 space-y-1">
                    <strong className="block font-bold">Correct Answer: A — Kalyana-Karnataka (ಅನುಚ್ಛೇದ ೩೭೧-ಜೆ)</strong>
                    <p>Explanation: Article 371J was inserted by the 98th Constitutional Amendment Act (2012) to provide special provisions for the districts of Kalyana-Karnataka.</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <button 
                onClick={() => { setFreeTestModalProduct(null); setUserSelectedOption(null); }}
                className="w-full sm:w-auto text-slate-600 hover:text-slate-900 font-bold text-xs px-5 py-3 rounded-xl border border-slate-200 cursor-pointer"
              >
                Close (ಮುಚ್ಚಿ)
              </button>
              <a 
                href="https://login.approachestoias.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <Trophy className="w-4 h-4" />
                <span>Attempt Full 10,000 Questions Engine</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

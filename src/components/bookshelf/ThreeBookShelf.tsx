import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import * as THREE from "three";
import { UPSC_BOOKS, BookData } from "../../data/bookshelfData";
import { 
  ArrowLeft, ArrowRight, MagnifyingGlass, HandGrabbing, 
  ArrowsOutCardinal, ArrowCounterClockwise, Sparkle, Globe, Eye
} from "@phosphor-icons/react";

interface ThreeBookShelfProps {
  selectedBook: BookData | null;
  onSelectBook: (book: BookData | null) => void;
  activeCategory: string;
  searchQuery: string;
}

// Generate canvas textures for the book
function createBookTextures(book: BookData): {
  spineTexture: THREE.CanvasTexture;
  frontTexture: THREE.CanvasTexture;
  backTexture: THREE.CanvasTexture;
  pageTexture: THREE.CanvasTexture;
} {
  const foilColor = book.foilType === "gold" ? "#e6ca65" : book.foilType === "silver" ? "#e2e8f0" : "#d97736";

  // 1. Spine Texture (Facing Viewer on Shelf, +Z Face)
  const spineCanvas = document.createElement("canvas");
  spineCanvas.width = 256;
  spineCanvas.height = 1024;
  const spineCtx = spineCanvas.getContext("2d")!;

  // Background cloth color with vertical cylinder lighting gradient
  const spineGrad = spineCtx.createLinearGradient(0, 0, spineCanvas.width, 0);
  spineGrad.addColorStop(0, adjustColor(book.clothColor, -25));
  spineGrad.addColorStop(0.15, adjustColor(book.clothColor, 12));
  spineGrad.addColorStop(0.5, book.clothColor);
  spineGrad.addColorStop(0.85, adjustColor(book.clothColor, -15));
  spineGrad.addColorStop(1, adjustColor(book.clothColor, -35));
  spineCtx.fillStyle = spineGrad;
  spineCtx.fillRect(0, 0, spineCanvas.width, spineCanvas.height);

  // Cloth weave texture
  addClothWeave(spineCtx, spineCanvas.width, spineCanvas.height);

  // Top/Bottom Foil Gold/Silver Ribbons
  spineCtx.strokeStyle = foilColor;
  spineCtx.lineWidth = 4;
  spineCtx.strokeRect(16, 24, spineCanvas.width - 32, 10);
  spineCtx.strokeRect(16, spineCanvas.height - 34, spineCanvas.width - 32, 10);

  // Decorative motif at top of spine
  drawMotif(spineCtx, 128, 68, 22, book.foilMotif, foilColor);

  // GS Paper Tag on spine
  spineCtx.fillStyle = foilColor;
  spineCtx.font = "bold 22px 'Geist Mono', monospace";
  spineCtx.textAlign = "center";
  spineCtx.fillText(`[ ${book.gsPaperTag} ]`, 128, 114);

  // Vertical Title along spine
  spineCtx.save();
  spineCtx.translate(128, spineCanvas.height / 2 + 10);
  spineCtx.rotate(-Math.PI / 2);
  spineCtx.fillStyle = "#ffffff";
  spineCtx.font = "bold 32px 'Playfair Display', Georgia, serif";
  spineCtx.textAlign = "center";
  spineCtx.shadowColor = "rgba(0,0,0,0.6)";
  spineCtx.shadowBlur = 4;
  
  let displayTitle = book.title;
  if (displayTitle.length > 28) displayTitle = displayTitle.substring(0, 26) + "...";
  spineCtx.fillText(displayTitle.toUpperCase(), 0, 8);
  spineCtx.restore();

  // Author on spine bottom
  spineCtx.fillStyle = foilColor;
  spineCtx.font = "italic 19px 'Playfair Display', Georgia, serif";
  spineCtx.textAlign = "center";
  let displayAuthor = book.author.split(",")[0].replace("Prof. ", "").replace("Dr. ", "");
  if (displayAuthor.length > 18) displayAuthor = displayAuthor.substring(0, 16) + "..";
  spineCtx.fillText(displayAuthor, 128, spineCanvas.height - 68);

  // Approaches to IAS Insignia at very bottom
  spineCtx.font = "bold 13px 'Geist Mono', monospace";
  spineCtx.fillStyle = "rgba(255,255,255,0.75)";
  spineCtx.fillText("APPROACHES TO IAS", 128, spineCanvas.height - 16);

  const spineTexture = new THREE.CanvasTexture(spineCanvas);
  spineTexture.colorSpace = THREE.SRGBColorSpace;

  // 2. Front Cover Texture (+X Face)
  const frontCanvas = document.createElement("canvas");
  frontCanvas.width = 768;
  frontCanvas.height = 1024;
  const frontCtx = frontCanvas.getContext("2d")!;

  const frontGrad = frontCtx.createLinearGradient(0, 0, frontCanvas.width, frontCanvas.height);
  frontGrad.addColorStop(0, adjustColor(book.clothColor, 15));
  frontGrad.addColorStop(0.5, book.clothColor);
  frontGrad.addColorStop(1, adjustColor(book.clothColor, -25));
  frontCtx.fillStyle = frontGrad;
  frontCtx.fillRect(0, 0, frontCanvas.width, frontCanvas.height);

  addClothWeave(frontCtx, frontCanvas.width, frontCanvas.height);

  // Ornamental Foil Borders
  frontCtx.strokeStyle = foilColor;
  frontCtx.lineWidth = 6;
  frontCtx.strokeRect(36, 36, frontCanvas.width - 72, frontCanvas.height - 72);
  frontCtx.lineWidth = 2;
  frontCtx.strokeRect(48, 48, frontCanvas.width - 96, frontCanvas.height - 96);

  // Corner brackets
  drawCornerAccents(frontCtx, 48, 48, 36, foilColor);
  drawCornerAccents(frontCtx, frontCanvas.width - 48, 48, 36, foilColor, true, false);
  drawCornerAccents(frontCtx, 48, frontCanvas.height - 48, 36, foilColor, false, true);
  drawCornerAccents(frontCtx, frontCanvas.width - 48, frontCanvas.height - 48, 36, foilColor, true, true);

  // Series Header
  frontCtx.fillStyle = foilColor;
  frontCtx.font = "bold 20px 'Geist Mono', monospace";
  frontCtx.textAlign = "center";
  frontCtx.fillText("UPSC CIVIL SERVICES COMPANION LIBRARY", frontCanvas.width / 2, 100);

  // Category Banner
  frontCtx.font = "bold 16px 'Geist Mono', monospace";
  frontCtx.fillStyle = "rgba(255,255,255,0.85)";
  frontCtx.fillText(`[ ${book.categoryLabel.toUpperCase()} · ${book.gsPaperTag} ]`, frontCanvas.width / 2, 130);

  // Central Foil Motif Ornament
  drawCentralMotif(frontCtx, frontCanvas.width / 2, 280, 80, book.foilMotif, foilColor);

  // Book Title
  frontCtx.fillStyle = "#ffffff";
  frontCtx.font = "bold 44px 'Playfair Display', Georgia, serif";
  frontCtx.textAlign = "center";
  frontCtx.shadowColor = "rgba(0,0,0,0.6)";
  frontCtx.shadowBlur = 8;
  wrapText(frontCtx, book.title, frontCanvas.width / 2, 420, frontCanvas.width - 160, 52);

  // Subtitle
  frontCtx.fillStyle = "rgba(255,255,255,0.8)";
  frontCtx.font = "italic 20px 'Playfair Display', Georgia, serif";
  wrapText(frontCtx, book.subtitle, frontCanvas.width / 2, 570, frontCanvas.width - 180, 28);

  // Divider Rule
  frontCtx.strokeStyle = foilColor;
  frontCtx.lineWidth = 2;
  frontCtx.beginPath();
  frontCtx.moveTo(frontCanvas.width / 2 - 120, 670);
  frontCtx.lineTo(frontCanvas.width / 2 + 120, 670);
  frontCtx.stroke();

  // Author
  frontCtx.fillStyle = foilColor;
  frontCtx.font = "bold 28px 'Playfair Display', Georgia, serif";
  frontCtx.fillText(book.author, frontCanvas.width / 2, 730);

  // Edition
  frontCtx.fillStyle = "rgba(255,255,255,0.7)";
  frontCtx.font = "16px 'Geist Mono', monospace";
  frontCtx.fillText(book.edition, frontCanvas.width / 2, 770);

  // Bottom Approaches to IAS seal
  frontCtx.fillStyle = "#ffffff";
  frontCtx.font = "bold 15px 'Geist Mono', monospace";
  frontCtx.fillText("APPROACHES TO IAS · BEDROCK OF RESILIENCE", frontCanvas.width / 2, frontCanvas.height - 80);

  const frontTexture = new THREE.CanvasTexture(frontCanvas);
  frontTexture.colorSpace = THREE.SRGBColorSpace;

  // 3. Back Cover Texture (-X Face)
  const backCanvas = document.createElement("canvas");
  backCanvas.width = 768;
  backCanvas.height = 1024;
  const backCtx = backCanvas.getContext("2d")!;

  backCtx.fillStyle = frontGrad;
  backCtx.fillRect(0, 0, backCanvas.width, backCanvas.height);
  addClothWeave(backCtx, backCanvas.width, backCanvas.height);

  backCtx.strokeStyle = "rgba(255,255,255,0.2)";
  backCtx.lineWidth = 3;
  backCtx.strokeRect(48, 48, backCanvas.width - 96, backCanvas.height - 96);

  backCtx.fillStyle = foilColor;
  backCtx.font = "bold 22px 'Playfair Display', Georgia, serif";
  backCtx.textAlign = "center";
  backCtx.fillText("WHY THIS TEXT IS VITAL", backCanvas.width / 2, 140);

  backCtx.fillStyle = "#ffffff";
  backCtx.font = "18px 'Playfair Display', Georgia, serif";
  wrapText(backCtx, `"${book.whyVital}"`, backCanvas.width / 2, 210, backCanvas.width - 160, 30);

  // Revision budget pill
  backCtx.fillStyle = "rgba(0,0,0,0.35)";
  backCtx.roundRect(80, 420, backCanvas.width - 160, 80, 16);
  backCtx.fill();
  backCtx.strokeStyle = foilColor;
  backCtx.stroke();

  backCtx.fillStyle = foilColor;
  backCtx.font = "bold 15px 'Geist Mono', monospace";
  backCtx.fillText("STRATEGIC TIME BUDGET", backCanvas.width / 2, 450);
  backCtx.fillStyle = "#ffffff";
  backCtx.font = "14px 'Geist Mono', monospace";
  wrapText(backCtx, book.revisionTimeBudget, backCanvas.width / 2, 478, backCanvas.width - 200, 20);

  backCtx.fillStyle = "rgba(255,255,255,0.9)";
  backCtx.font = "bold 14px 'Geist Mono', monospace";
  backCtx.fillText("OFFICIAL CURATED REPOSITORY · C-IAS 2026", backCanvas.width / 2, backCanvas.height - 100);

  const backTexture = new THREE.CanvasTexture(backCanvas);
  backTexture.colorSpace = THREE.SRGBColorSpace;

  // 4. Page Edge Texture (Cream Stratified Paper)
  const pageCanvas = document.createElement("canvas");
  pageCanvas.width = 256;
  pageCanvas.height = 256;
  const pageCtx = pageCanvas.getContext("2d")!;
  pageCtx.fillStyle = "#fcf8ee";
  pageCtx.fillRect(0, 0, 256, 256);

  pageCtx.strokeStyle = "rgba(180, 155, 115, 0.35)";
  pageCtx.lineWidth = 1;
  for (let i = 0; i < 256; i += 3) {
    pageCtx.beginPath();
    pageCtx.moveTo(0, i);
    pageCtx.lineTo(256, i);
    pageCtx.stroke();
  }
  const pageTexture = new THREE.CanvasTexture(pageCanvas);
  pageTexture.colorSpace = THREE.SRGBColorSpace;

  return { spineTexture, frontTexture, backTexture, pageTexture };
}

// Helpers for canvas drawing
function adjustColor(color: string, amount: number): string {
  const hex = color.replace("#", "");
  const num = parseInt(hex, 16);
  let r = (num >> 16) + amount;
  let g = ((num >> 8) & 0x00ff) + amount;
  let b = (num & 0x0000ff) + amount;
  r = Math.min(255, Math.max(0, r));
  g = Math.min(255, Math.max(0, g));
  b = Math.min(255, Math.max(0, b));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

function addClothWeave(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.04)";
  for (let y = 0; y < h; y += 4) {
    ctx.fillRect(0, y, w, 1.5);
  }
  for (let x = 0; x < w; x += 4) {
    ctx.fillRect(x, 0, 1.5, h);
  }
}

function drawCornerAccents(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, flipX = false, flipY = false) {
  ctx.save();
  ctx.translate(x, y);
  if (flipX) ctx.scale(-1, 1);
  if (flipY) ctx.scale(1, -1);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, size);
  ctx.lineTo(size, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 4, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawMotif(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, type: string, color: string) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (type === "pillar" || type === "emblem") {
    ctx.strokeRect(cx - r / 2, cy - r / 2, r, r);
    ctx.beginPath();
    ctx.arc(cx, cy, r / 3, 0, Math.PI * 2);
    ctx.stroke();
  } else if (type === "scales") {
    ctx.moveTo(cx - r, cy);
    ctx.lineTo(cx + r, cy);
    ctx.moveTo(cx, cy - r / 2);
    ctx.lineTo(cx, cy + r / 2);
    ctx.stroke();
  } else if (type === "chakra" || type === "globe") {
    ctx.arc(cx, cy, r / 2, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + (Math.cos(angle) * r) / 2, cy + (Math.sin(angle) * r) / 2);
    }
    ctx.stroke();
  } else {
    ctx.arc(cx, cy, r / 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCentralMotif(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, type: string, color: string) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, size, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, size + 10, 0, Math.PI * 2);
  ctx.stroke();

  if (type === "pillar" || type === "emblem") {
    ctx.strokeRect(cx - 30, cy - 45, 60, 90);
    ctx.beginPath();
    ctx.moveTo(cx - 40, cy + 45);
    ctx.lineTo(cx + 40, cy + 45);
    ctx.stroke();
  } else if (type === "scales") {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 40);
    ctx.lineTo(cx, cy + 40);
    ctx.moveTo(cx - 45, cy - 20);
    ctx.lineTo(cx + 45, cy - 20);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx - 35, cy + 10, 18, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 35, cy + 10, 18, 0, Math.PI);
    ctx.stroke();
  } else {
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI * 2) / 16;
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * (size - 6), cy + Math.sin(a) * (size - 6));
    }
    ctx.stroke();
  }
  ctx.restore();
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
}

export default function ThreeBookShelf({
  selectedBook,
  onSelectBook,
  activeCategory,
  searchQuery
}: ThreeBookShelfProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredBook, setHoveredBook] = useState<BookData | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // References for animation state
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const bookMeshesRef = useRef<{ mesh: THREE.Mesh; data: BookData; originPos: THREE.Vector3; originRot: THREE.Euler }[]>([]);
  const scrollTargetX = useRef(0);
  const scrollCurrentX = useRef(0);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartScroll = useRef(0);
  const orbitAngle = useRef({ x: 0, y: 0 });
  const isOrbiting = useRef(false);
  const orbitStart = useRef({ x: 0, y: 0 });

  // Filtered books
  const filteredBooks = useMemo(() => {
    return UPSC_BOOKS.filter((b) => {
      const matchCat = activeCategory === "all" || b.category === activeCategory;
      const matchQuery = !searchQuery || 
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.gsPaper.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [activeCategory, searchQuery]);

  // Handle Wheel Scroll
  const handleWheel = useCallback((e: WheelEvent) => {
    if (selectedBook) return; // disable shelf scroll in orbit mode
    e.preventDefault();
    const delta = e.deltaX !== 0 ? e.deltaX : e.deltaY;
    scrollTargetX.current += delta * 0.005;
    const maxScroll = Math.max(0, (UPSC_BOOKS.length - 4) * 0.28);
    scrollTargetX.current = Math.max(-0.4, Math.min(maxScroll, scrollTargetX.current));
  }, [selectedBook]);

  // Pointer Drag Handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    if (selectedBook) {
      isOrbiting.current = true;
      orbitStart.current = { x: e.clientX, y: e.clientY };
    } else {
      isDragging.current = true;
      dragStartX.current = e.clientX;
      dragStartScroll.current = scrollTargetX.current;
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isOrbiting.current && selectedBook) {
      const dx = (e.clientX - orbitStart.current.x) * 0.01;
      const dy = (e.clientY - orbitStart.current.y) * 0.01;
      orbitAngle.current.y += dx;
      orbitAngle.current.x += dy;
      orbitStart.current = { x: e.clientX, y: e.clientY };
    } else if (isDragging.current) {
      const dx = (e.clientX - dragStartX.current) * 0.005;
      scrollTargetX.current = dragStartScroll.current - dx;
      const maxScroll = Math.max(0, (UPSC_BOOKS.length - 4) * 0.28);
      scrollTargetX.current = Math.max(-0.4, Math.min(maxScroll, scrollTargetX.current));
    }
  };

  const handlePointerUp = () => {
    isDragging.current = false;
    isOrbiting.current = false;
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedBook) {
        if (e.key === "Escape") {
          onSelectBook(null);
        } else if (e.key === "ArrowRight") {
          const idx = UPSC_BOOKS.findIndex(b => b.id === selectedBook.id);
          if (idx < UPSC_BOOKS.length - 1) onSelectBook(UPSC_BOOKS[idx + 1]);
        } else if (e.key === "ArrowLeft") {
          const idx = UPSC_BOOKS.findIndex(b => b.id === selectedBook.id);
          if (idx > 0) onSelectBook(UPSC_BOOKS[idx - 1]);
        }
      } else {
        const maxScroll = Math.max(0, (UPSC_BOOKS.length - 4) * 0.28);
        if (e.key === "ArrowRight") {
          scrollTargetX.current = Math.min(maxScroll, scrollTargetX.current + 0.6);
        } else if (e.key === "ArrowLeft") {
          scrollTargetX.current = Math.max(-0.4, scrollTargetX.current - 0.6);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedBook, onSelectBook]);

  // Jump scroll when category changes
  useEffect(() => {
    if (activeCategory === "all") {
      scrollTargetX.current = 0;
    } else {
      const targetIdx = UPSC_BOOKS.findIndex(b => b.category === activeCategory);
      if (targetIdx !== -1) {
        // Book spacing is spineThickness (~0.16) + gap (0.10) = ~0.26 units
        scrollTargetX.current = targetIdx * 0.26;
      }
    }
  }, [activeCategory]);

  // Initialize Three.js Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color("#fbf7f0"); // Warm editorial cream paper

    // 2. Camera - Positioned for refined editorial bookshelf view
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.85, 3.4);
    camera.lookAt(0, 0.72, 0);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Lighting - Warm Studio Setup
    const ambientLight = new THREE.AmbientLight(0xfff6ea, 1.3);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffeedb, 0x3d2814, 0.85);
    hemiLight.position.set(0, 10, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaed, 2.4);
    keyLight.position.set(3.5, 7, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0003;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd9e5ff, 0.65);
    fillLight.position.set(-5, 2.5, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffebd6, 1.6, 12);
    rimLight.position.set(0, 2.8, -2.0);
    scene.add(rimLight);

    // 5. Continuous Solid Walnut Bookshelf
    const shelfGroup = new THREE.Group();
    scene.add(shelfGroup);

    // Walnut wood texture canvas
    const woodCanvas = document.createElement("canvas");
    woodCanvas.width = 512;
    woodCanvas.height = 512;
    const woodCtx = woodCanvas.getContext("2d")!;
    woodCtx.fillStyle = "#2c1c11"; // Rich dark walnut
    woodCtx.fillRect(0, 0, 512, 512);
    woodCtx.strokeStyle = "rgba(65, 42, 26, 0.6)";
    woodCtx.lineWidth = 3;
    for (let y = 0; y < 512; y += 8) {
      woodCtx.beginPath();
      woodCtx.moveTo(0, y);
      woodCtx.bezierCurveTo(150, y + 4, 350, y - 4, 512, y);
      woodCtx.stroke();
    }
    const woodTexture = new THREE.CanvasTexture(woodCanvas);
    woodTexture.wrapS = THREE.RepeatWrapping;
    woodTexture.wrapT = THREE.RepeatWrapping;
    woodTexture.repeat.set(12, 1);

    const shelfMat = new THREE.MeshStandardMaterial({
      map: woodTexture,
      color: 0x332014,
      roughness: 0.7,
      metalness: 0.1,
    });

    // Main Shelf Plank
    const totalShelfLength = UPSC_BOOKS.length * 0.45 + 12;
    const plankGeo = new THREE.BoxGeometry(totalShelfLength, 0.16, 1.6);
    const plankMesh = new THREE.Mesh(plankGeo, shelfMat);
    plankMesh.position.set(totalShelfLength / 4, -0.08, 0);
    plankMesh.receiveShadow = true;
    plankMesh.castShadow = true;
    shelfGroup.add(plankMesh);

    // Shelf Back Wall
    const backWallGeo = new THREE.BoxGeometry(totalShelfLength, 4.0, 0.2);
    const backWallMat = new THREE.MeshStandardMaterial({
      color: 0x1d130c,
      roughness: 0.85,
    });
    const backWall = new THREE.Mesh(backWallGeo, backWallMat);
    backWall.position.set(totalShelfLength / 4, 1.7, -0.75);
    backWall.receiveShadow = true;
    shelfGroup.add(backWall);

    // Upper Shelf Lip/Trim
    const upperPlank = new THREE.Mesh(new THREE.BoxGeometry(totalShelfLength, 0.12, 1.6), shelfMat);
    upperPlank.position.set(totalShelfLength / 4, 1.95, 0);
    upperPlank.receiveShadow = true;
    shelfGroup.add(upperPlank);

    // 6. Build 19+ Proportional 3D Clothbound Books with Minimum 1cm Gap
    bookMeshesRef.current = [];
    
    // MINIMUM 1CM PHYSICAL GAP BETWEEN BOOKS:
    // In our 3D world scale where 1.4 units = ~24cm book height, 
    // 1cm corresponds to ~0.06 units. We set a clean, elegant gap of 0.095 units (~1.6cm).
    const MINIMUM_BOOK_GAP = 0.095;

    let currentX = -0.8;

    UPSC_BOOKS.forEach((book, index) => {
      const { spineTexture, frontTexture, backTexture, pageTexture } = createBookTextures(book);

      // Book Dimensions:
      // spineW (X-axis): 0.11 to 0.22 units (reduced by 40% per user instruction)
      // bookH  (Y-axis): 1.38 to 1.45 units (vertical height on shelf)
      // bookD  (Z-axis): 0.92 to 0.95 units (depth into shelf)
      const spineW = book.spineThickness;
      const bookH = book.height;
      const bookD = book.depth;

      // Box geometry where:
      // X = spineW (width of spine facing user)
      // Y = bookH  (height of book)
      // Z = bookD  (depth of book going back into shelf)
      const bookGeo = new THREE.BoxGeometry(spineW, bookH, bookD);

      // Material assignment on 6 faces:
      // Face 0: +X (Right side) -> Front Cover
      // Face 1: -X (Left side)  -> Back Cover
      // Face 2: +Y (Top)        -> Top Page Edges
      // Face 3: -Y (Bottom)     -> Bottom Page Edges
      // Face 4: +Z (Front)      -> Spine facing viewer on shelf
      // Face 5: -Z (Back)       -> Fore-edge Pages
      const materials: THREE.Material[] = [
        new THREE.MeshStandardMaterial({ map: frontTexture, roughness: 0.4, metalness: 0.2 }), // +X (Front cover)
        new THREE.MeshStandardMaterial({ map: backTexture, roughness: 0.45 }), // -X (Back cover)
        new THREE.MeshStandardMaterial({ map: pageTexture, roughness: 0.9 }), // +Y (Top pages)
        new THREE.MeshStandardMaterial({ map: pageTexture, roughness: 0.9 }), // -Y (Bottom pages)
        new THREE.MeshStandardMaterial({ map: spineTexture, roughness: 0.35, metalness: 0.25 }), // +Z (Spine on shelf)
        new THREE.MeshStandardMaterial({ map: pageTexture, roughness: 0.9 }), // -Z (Fore-edge)
      ];

      const bookMesh = new THREE.Mesh(bookGeo, materials);

      const posX = currentX + spineW / 2;
      const posY = bookH / 2;
      const posZ = 0;

      bookMesh.position.set(posX, posY, posZ);
      bookMesh.castShadow = true;
      bookMesh.receiveShadow = true;

      // Subtle realistic micro-tilt on shelf
      const slightZRot = (Math.sin(index * 2.3) * 0.012);
      const slightYRot = (Math.cos(index * 1.7) * 0.015);
      bookMesh.rotation.set(0, slightYRot, slightZRot);

      bookMesh.userData = { bookId: book.id, bookData: book, index };
      scene.add(bookMesh);

      bookMeshesRef.current.push({
        mesh: bookMesh,
        data: book,
        originPos: new THREE.Vector3(posX, posY, posZ),
        originRot: new THREE.Euler(0, slightYRot, slightZRot),
      });

      // Advance X for next book with guaranteed minimum 1cm+ gap
      currentX += spineW + MINIMUM_BOOK_GAP;
    });

    // 7. Raycasting for hover & click
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleCanvasClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const meshes = bookMeshesRef.current.map(b => b.mesh);
      const intersects = raycaster.intersectObjects(meshes);

      if (intersects.length > 0) {
        const clickedMesh = intersects[0].object as THREE.Mesh;
        const clickedData = clickedMesh.userData.bookData as BookData;
        onSelectBook(clickedData);
      }
    };

    const handleCanvasMouseMove = (e: MouseEvent) => {
      if (selectedBook) return;
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const meshes = bookMeshesRef.current.map(b => b.mesh);
      const intersects = raycaster.intersectObjects(meshes);

      if (intersects.length > 0) {
        const hoveredMesh = intersects[0].object as THREE.Mesh;
        setHoveredBook(hoveredMesh.userData.bookData as BookData);
        container.style.cursor = "pointer";
      } else {
        setHoveredBook(null);
        container.style.cursor = isDragging.current ? "grabbing" : "grab";
      }
    };

    container.addEventListener("click", handleCanvasClick);
    container.addEventListener("mousemove", handleCanvasMouseMove);
    container.addEventListener("wheel", handleWheel, { passive: false });

    // 8. Animation Loop with Smooth Lerping
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth scroll lerp
      scrollCurrentX.current += (scrollTargetX.current - scrollCurrentX.current) * 0.08;
      
      const maxScroll = Math.max(0.1, (UPSC_BOOKS.length - 4) * 0.28);
      setScrollProgress(Math.min(1, Math.max(0, scrollCurrentX.current / maxScroll)));

      // Animate books
      bookMeshesRef.current.forEach(({ mesh, data, originPos, originRot }) => {
        const isCurrentSelected = selectedBook?.id === data.id;
        const isCurrentHovered = hoveredBook?.id === data.id && !selectedBook;

        if (isCurrentSelected) {
          // Pull book forward into center stage for 3D inspection
          const targetPos = new THREE.Vector3(
            camera.position.x - 0.25,
            camera.position.y,
            camera.position.z - 1.75
          );
          mesh.position.lerp(targetPos, 0.08);

          // Rotate to display the gorgeous front cover at 45° angle, and respond to user orbit
          const targetYRot = -Math.PI / 4 + orbitAngle.current.y;
          mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, targetYRot, 0.1);
          mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, orbitAngle.current.x, 0.1);
          mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, 0, 0.1);
        } else if (selectedBook) {
          // Dim / push other books back when one is inspected
          const shiftedPos = originPos.clone();
          shiftedPos.z = -0.25;
          mesh.position.lerp(shiftedPos, 0.08);
          mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, originRot.x, 0.1);
          mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, originRot.y, 0.1);
          mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, originRot.z, 0.1);
        } else if (isCurrentHovered) {
          // Hover state: lift slightly and tilt forward
          const hoverPos = originPos.clone();
          hoverPos.y += 0.12;
          hoverPos.z += 0.22;
          mesh.position.lerp(hoverPos, 0.12);
          mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, -0.14, 0.12);
        } else {
          // Rest on shelf
          mesh.position.lerp(originPos, 0.08);
          mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, originRot.x, 0.08);
          mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, originRot.y, 0.08);
          mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, originRot.z, 0.08);
        }
      });

      // Update camera X tracking shelf scroll (when not in orbit mode)
      if (!selectedBook) {
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, scrollCurrentX.current, 0.08);
        camera.lookAt(camera.position.x, 0.72, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize handler
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("click", handleCanvasClick);
      container.removeEventListener("mousemove", handleCanvasMouseMove);
      container.removeEventListener("wheel", handleWheel);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [selectedBook, hoveredBook, onSelectBook, handleWheel]);

  // Reset orbit angles when selecting a new book
  useEffect(() => {
    orbitAngle.current = { x: 0, y: 0 };
  }, [selectedBook]);

  return (
    <div 
      className="relative w-full h-full select-none overflow-hidden bg-[#fbf8f2]"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* 3D WebGL Canvas Mounting Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating Hover Badge Preview */}
      {hoveredBook && !selectedBook && (
        <div 
          className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 pointer-events-none bg-navy-950/90 backdrop-blur-md text-white px-5 py-3 rounded-xl border border-white/10 shadow-2xl flex items-center gap-4 animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: hoveredBook.accentColor }} />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-red bg-brand-red-light px-2 py-0.5 rounded">
                {hoveredBook.gsPaperTag}
              </span>
              <span className="text-[11px] font-mono text-slate-300">{hoveredBook.categoryLabel}</span>
            </div>
            <h4 className="text-sm font-display font-bold text-white mt-0.5">{hoveredBook.title}</h4>
            <p className="text-xs text-slate-300 font-serif italic">by {hoveredBook.author}</p>
          </div>
          <div className="pl-3 border-l border-white/10 text-xs font-mono text-emerald-400 flex items-center gap-1 shrink-0">
            <Eye className="w-3.5 h-3.5" />
            <span>Click to Inspect</span>
          </div>
        </div>
      )}

      {/* Shelf Position Progress Bar */}
      {!selectedBook && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-64 max-w-[80vw] flex flex-col items-center gap-1.5">
          <div className="w-full bg-slate-200/80 h-1.5 rounded-full overflow-hidden backdrop-blur-sm border border-black/5">
            <div 
              className="bg-brand-red h-full rounded-full transition-all duration-150"
              style={{ width: `${Math.max(5, scrollProgress * 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between w-full text-[10px] font-mono text-slate-500 font-semibold uppercase tracking-wider">
            <span>Scroll / Drag Shelf</span>
            <span>19 UPSC Hardcovers</span>
          </div>
        </div>
      )}

      {/* Orbit Controls Hint Overlay when inspecting */}
      {selectedBook && (
        <div className="absolute top-20 left-6 z-20 pointer-events-none bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-xl px-4 py-2.5 shadow-sm space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-navy-950 font-display">
            <ArrowsOutCardinal className="w-4 h-4 text-brand-red" />
            <span>3D Inspection Active</span>
          </div>
          <p className="text-[11px] text-slate-500 font-sans">
            Drag to rotate hardcover 360° · Scroll to inspect cloth & foil detail
          </p>
        </div>
      )}
    </div>
  );
}

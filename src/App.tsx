import React, { useState, useEffect, useRef } from 'react';
import { 
  Download, 
  Layers, 
  Clipboard, 
  Trash2, 
  Code, 
  Sun, 
  Moon, 
  Sparkles, 
  Check, 
  AlertTriangle, 
  Upload,
  RefreshCw,
  Maximize2,
  Minimize2,
  Grid,
  Info,
  Copy,
  FileCode,
  Sliders,
  HelpCircle
} from 'lucide-react';

const SAMPLES = [
  {
    name: 'Glowy Cosmic Star',
    code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <defs>
    <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f59e0b" />
      <stop offset="50%" stop-color="#ec4899" />
      <stop offset="100%" stop-color="#ef4444" />
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
  <path d="M50 12 L63 38 L92 42 L70 62 L76 90 L50 75 L24 90 L30 62 L8 42 L37 38 Z" fill="url(#starGrad)" filter="url(#glow)" stroke="#f59e0b" stroke-width="1.5" stroke-linejoin="round" />
</svg>`
  },
  {
    name: 'Cyber Shield',
    code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <defs>
    <linearGradient id="cyberGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#10b981" />
      <stop offset="100%" stop-color="#059669" />
    </linearGradient>
  </defs>
  <path d="M50 15 L80 25 L80 55 C80 75 50 90 50 90 C50 90 20 75 20 55 L20 25 Z" fill="none" stroke="url(#cyberGrad)" stroke-width="4" stroke-linejoin="round" />
  <path d="M50 25 L72 32 L72 53 C72 68 50 80 50 80 C50 80 28 68 28 53 L28 32 Z" fill="url(#cyberGrad)" opacity="0.15" />
  <path d="m42 50 6 6 12-12" fill="none" stroke="#10b981" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
</svg>`
  },
  {
    name: 'Sunset Orbit',
    code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="100%" height="100%">
  <defs>
    <linearGradient id="sunsetGrad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3b82f6" />
      <stop offset="40%" stop-color="#ec4899" />
      <stop offset="100%" stop-color="#f97316" />
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="45" fill="none" stroke="url(#sunsetGrad)" stroke-width="1.5" stroke-dasharray="6 4" />
  <circle cx="60" cy="60" r="35" fill="url(#sunsetGrad)" opacity="0.95" />
  <circle cx="35" cy="35" r="8" fill="#ffffff" opacity="0.9" />
  <circle cx="85" cy="85" r="12" fill="none" stroke="#ffffff" stroke-width="2" />
</svg>`
  },
  {
    name: 'Infinity Loop',
    code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2">
  <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 1 0 0-8c-2 0-4 1.33-6 4Z" />
</svg>`
  },
  {
    name: 'Golden Geometric Diamond',
    code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <defs>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fbbf24" />
      <stop offset="100%" stop-color="#d97706" />
    </linearGradient>
  </defs>
  <polygon points="50,10 85,35 50,90 15,35" fill="none" stroke="url(#gold)" stroke-width="3" stroke-linejoin="round" />
  <polyline points="15,35 50,55 85,35" fill="none" stroke="url(#gold)" stroke-width="2" />
  <line x1="50" y1="10" x2="50" y2="90" stroke="url(#gold)" stroke-width="2" stroke-dasharray="3 3" />
</svg>`
  },
  {
    name: 'Aero Rocket',
    code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4.5 16.5c-1.5 1.25-2.5 3.5-2.5 3.5s2.25-1 3.5-2.5" />
  <path d="m12 15-3-3m1.5 11.5c-.75-.75-1.5-2.25-1.5-3.5 0-3.5 3-5.5 6-5.5s6 2 6 5.5c0 1.25-.75 2.75-1.5 3.5" />
  <path d="m15 9-3-3m1.5-1.5C14.25 3.75 15.75 2.25 17 2c3.5 0 5.5 2 5.5 5.5-.25 1.25-1.75 2.75-2.5 3.5M9 15H3v-3.5c0-3.5 3-5.5 6-5.5s6 2 6 5.5V15z" />
  <circle cx="12" cy="9" r="1.5" fill="#3b82f6" />
</svg>`
  }
];

interface SvgStats {
  viewBox: string;
  paths: number;
  shapes: number;
  gradients: number;
  defs: number;
  widthAttr: string;
  heightAttr: string;
}

export default function App() {
  const [rawInput, setRawInput] = useState<string>(SAMPLES[0].code);
  const [cleanSvg, setCleanSvg] = useState<string>('');
  const [syntaxError, setSyntaxError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [downloadSize, setDownloadSize] = useState<number>(512);
  
  // Stats generated after XML parsing
  const [svgStats, setSvgStats] = useState<SvgStats | null>(null);

  // UX theme setting
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('vcanvas-theme');
    return saved === 'dark';
  });
  
  // Custom stage background choices: 'checkerboard' | 'dark' | 'light' | 'indigo-gradient'
  const [previewBg, setPreviewBg] = useState<'checkerboard' | 'dark' | 'light' | 'indigo-gradient'>('checkerboard');
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);
  const [minifiedNotification, setMinifiedNotification] = useState<boolean>(false);
  const [dragOver, setDragOver] = useState<boolean>(false);
  const [isMaximized, setIsMaximized] = useState<boolean>(false);
  const [showPresets, setShowPresets] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync dark mode style to global document classes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('vcanvas-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('vcanvas-theme', 'light');
    }
  }, [darkMode]);

  // Clean, validate and standardise code 
  useEffect(() => {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      setCleanSvg('');
      setSyntaxError(null);
      setSvgStats(null);
      return;
    }

    // Extract SVG tag blocks matches only
    const svgRegex = /<svg[\s\S]*?<\/svg>/i;
    const match = trimmed.match(svgRegex);
    const codeToParse = match ? match[0] : trimmed;

    const parser = new DOMParser();
    const doc = parser.parseFromString(codeToParse, 'image/svg+xml');
    const parserError = doc.querySelector('parsererror');

    if (parserError) {
      const errorMsg = parserError.textContent?.split('\n')[0] || 'Valid XML could not be parsed.';
      setSyntaxError(`XML Parse Warning: ${errorMsg}`);
      setCleanSvg(codeToParse); // Allow rendering anyway
      setSvgStats(null);
      return;
    }

    const svgElement = doc.querySelector('svg');
    if (!svgElement) {
      setSyntaxError('Missing SVG Element tag in pasted text. Make sure you wrap inside <svg>...</svg>.');
      setCleanSvg(codeToParse);
      setSvgStats(null);
      return;
    }

    setSyntaxError(null);

    // Compute stats before rewriting attributes
    const viewBoxAttr = svgElement.getAttribute('viewBox') || 'None';
    const widthSource = svgElement.getAttribute('width') || '100%';
    const heightSource = svgElement.getAttribute('height') || '100%';
    const pathsCount = svgElement.querySelectorAll('path').length;
    const shapesCount = svgElement.querySelectorAll('circle, rect, ellipse, polygon, polyline, line, ring').length;
    const gradientsCount = svgElement.querySelectorAll('linearGradient, radialGradient, conicGradient').length;
    const defsCount = svgElement.querySelectorAll('defs').length;

    setSvgStats({
      viewBox: viewBoxAttr,
      paths: pathsCount,
      shapes: shapesCount,
      gradients: gradientsCount,
      defs: defsCount,
      widthAttr: widthSource,
      heightAttr: heightSource
    });

    // Dynamic scale fallback viewBox attributes creation
    if (!svgElement.getAttribute('viewBox')) {
      const w = svgElement.getAttribute('width') || '100';
      const h = svgElement.getAttribute('height') || '100';
      const cleanW = w.replace(/[^0-9.]/g, '') || '100';
      const cleanH = h.replace(/[^0-9.]/g, '') || '100';
      svgElement.setAttribute('viewBox', `0 0 ${cleanW} ${cleanH}`);
    }

    // Assign full scale classes so it auto-fits inside standard preview frames responsively
    svgElement.setAttribute('width', '100%');
    svgElement.setAttribute('height', '100%');

    const serializer = new XMLSerializer();
    setCleanSvg(serializer.serializeToString(svgElement));
  }, [rawInput]);

  // Drag and drop svg files handling
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type === 'image/svg+xml' || file.name.endsWith('.svg')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setRawInput(event.target.result as string);
          }
        };
        reader.readAsText(file);
      }
    }
  };

  // Trigger manual file select click
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setRawInput(event.target.result as string);
        }
      };
      reader.readAsText(file);
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setRawInput(text);
        setCopiedNotification(true);
        setTimeout(() => setCopiedNotification(false), 2000);
      }
    } catch {
      // fallback
    }
  };

  const handleCopyInput = () => {
    if (!rawInput) return;
    navigator.clipboard.writeText(rawInput);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  const handleCopyCleaned = () => {
    if (!cleanSvg) return;
    navigator.clipboard.writeText(cleanSvg);
    setMinifiedNotification(true);
    setTimeout(() => setMinifiedNotification(false), 2000);
  };

  const handleClear = () => {
    setRawInput('');
    setSyntaxError(null);
    setSvgStats(null);
  };

  // High fidelity export & downloader algorithm
  const executeDownload = (format: 'svg' | 'png') => {
    if (!cleanSvg || syntaxError) return;
    setIsExporting(true);

    try {
      const fileName = `vector-${downloadSize}x${downloadSize}.${format}`;
      
      const parser = new DOMParser();
      const doc = parser.parseFromString(cleanSvg, 'image/svg+xml');
      const svgEl = doc.querySelector('svg');
      
      if (!svgEl) return;
      svgEl.setAttribute('width', String(downloadSize));
      svgEl.setAttribute('height', String(downloadSize));

      const serializer = new XMLSerializer();
      const exportSvgMarkup = serializer.serializeToString(svgEl);

      const blob = new Blob([exportSvgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);

      if (format === 'svg') {
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        link.click();
        URL.revokeObjectURL(url);
        setIsExporting(false);
      } else {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = downloadSize;
          canvas.height = downloadSize;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, downloadSize, downloadSize);
            const pngUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = pngUrl;
            link.download = fileName;
            link.click();
          }
          URL.revokeObjectURL(url);
          setIsExporting(false);
        };

        img.onerror = () => {
          setIsExporting(false);
          alert('Rendering Block error. Try downloading as fully scalable SVG output instead.');
        };

        img.src = url;
      }
    } catch (err) {
      console.error(err);
      setIsExporting(false);
    }
  };

  // Render proper background colors for the checkerboard stage preview
  const getStageBackground = () => {
    switch (previewBg) {
      case 'dark':
        return 'bg-slate-900 border-slate-800';
      case 'light':
        return 'bg-white border-slate-200';
      case 'indigo-gradient':
        return 'bg-gradient-to-tr from-slate-950 via-indigo-950 to-purple-950 border-indigo-950';
      default:
        // Checkerboard
        return `bg-slate-50 border-slate-200/60 dark:bg-slate-950 dark:border-slate-800 checkerboard-bg`;
    }
  };

  return (
    <div 
      className={`min-h-screen flex flex-col font-sans transition-colors duration-300 relative overflow-x-hidden ${
        darkMode ? 'bg-slate-950 text-slate-100 dark' : 'bg-slate-50/60 text-slate-800'
      }`}
    >
      {/* Dynamic ambient glowing background circles for Glassmorphism depth */}
      <div className="absolute top-[20%] left-[8%] w-[380px] h-[380px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-[120px] pointer-events-none select-none z-0" />
      <div className="absolute top-[45%] right-[8%] w-[420px] h-[420px] rounded-full bg-pink-500/10 dark:bg-pink-500/12 blur-[130px] pointer-events-none select-none z-0" />
      <div className="absolute bottom-[10%] left-[25%] w-[390px] h-[390px] rounded-full bg-emerald-500/10 dark:bg-emerald-500/12 blur-[120px] pointer-events-none select-none z-0" />

      {/* Styles inject for the customized grid background and scrollbars */}
      <style>{`
        .checkerboard-bg {
          background-image: radial-gradient(rgba(100, 116, 139, 0.15) 1.5px, transparent 1.5px),
                            radial-gradient(rgba(100, 116, 139, 0.15) 1.5px, transparent 1.5px);
          background-size: 16px 16px;
          background-position: 0 0, 8px 8px;
        }
        .dark .checkerboard-bg {
          background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1.2px, transparent 1.2px),
                            radial-gradient(rgba(255, 255, 255, 0.08) 1.2px, transparent 1.2px);
          background-size: 20px 20px;
          background-position: 0 0, 10px 10px;
        }
        .custom-textarea::-webkit-scrollbar {
          width: 8px;
        }
        .custom-textarea::-webkit-scrollbar-track {
          background: #020617;
        }
        .custom-textarea::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 4px;
        }
        .custom-textarea::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }

        /* HIGH-VISIBILITY GLASSMORPHIC STYLING SYSTEM */
        .glass-btn {
          background: rgba(99, 102, 241, 0.08);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(99, 102, 241, 0.24);
          color: #4f46e5;
          text-shadow: 0 1px 1px rgba(255, 255, 255, 0.4);
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .dark .glass-btn {
          background: rgba(99, 102, 241, 0.16);
          border: 1px solid rgba(129, 140, 248, 0.38);
          color: #c7d2fe;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
        }
        .glass-btn:hover:not(:disabled) {
          background: rgba(79, 70, 229, 0.16);
          border-color: rgba(79, 70, 229, 0.5);
          color: #312e81;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
          transform: translateY(-1.5px);
        }
        .dark .glass-btn:hover:not(:disabled) {
          background: rgba(99, 102, 241, 0.26);
          border-color: rgba(129, 140, 248, 0.65);
          color: #ffffff;
          box-shadow: 0 4px 16px rgba(99, 102, 241, 0.45);
        }
        .glass-btn:active:not(:disabled) {
          transform: translateY(0) scale(0.97);
        }

        /* Gold/Amber Preset Select Button with Glassmorphism */
        .glass-btn-gold {
          background: rgba(217, 119, 6, 0.09);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(217, 119, 6, 0.3);
          color: #b45309;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .dark .glass-btn-gold {
          background: rgba(245, 158, 11, 0.16);
          border: 1px solid rgba(251, 191, 36, 0.38);
          color: #fcd34d;
        }
        .glass-btn-gold:hover:not(:disabled) {
          background: rgba(217, 119, 6, 0.18);
          border-color: rgba(217, 119, 6, 0.55);
          color: #78350f;
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.2);
          transform: translateY(-1.5px);
        }
        .dark .glass-btn-gold:hover:not(:disabled) {
          background: rgba(245, 158, 11, 0.26);
          border-color: rgba(251, 191, 36, 0.6);
          color: #ffedd5;
          box-shadow: 0 4px 16px rgba(245, 158, 11, 0.35);
        }

        /* Teal/Upload Button */
        .glass-btn-teal {
          background: rgba(13, 148, 136, 0.09);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(13, 148, 136, 0.3);
          color: #0f766e;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .dark .glass-btn-teal {
          background: rgba(20, 184, 166, 0.16);
          border: 1px solid rgba(45, 212, 191, 0.38);
          color: #2dd4bf;
        }
        .glass-btn-teal:hover:not(:disabled) {
          background: rgba(13, 148, 136, 0.18);
          border-color: rgba(13, 148, 136, 0.55);
          color: #115e59;
          box-shadow: 0 4px 12px rgba(20, 184, 166, 0.2);
          transform: translateY(-1.5px);
        }
        .dark .glass-btn-teal:hover:not(:disabled) {
          background: rgba(20, 184, 166, 0.26);
          border-color: rgba(45, 212, 191, 0.6);
          color: #ccfbf1;
          box-shadow: 0 4px 16px rgba(20, 184, 166, 0.35);
        }
        
        /* Emerald Download SVG Button with Glassmorphism */
        .glass-btn-emerald {
          background: rgba(16, 185, 129, 0.09);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(16, 185, 129, 0.32);
          color: #047857;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .dark .glass-btn-emerald {
          background: rgba(16, 185, 129, 0.16);
          border: 1px solid rgba(52, 211, 153, 0.4);
          color: #34d399;
        }
        .glass-btn-emerald:hover:not(:disabled) {
          background: rgba(16, 185, 129, 0.18);
          border-color: rgba(16, 185, 129, 0.6);
          color: #064e3b;
          box-shadow: 0 4px 14px rgba(16, 185, 129, 0.25);
          transform: translateY(-1.5px);
        }
        .dark .glass-btn-emerald:hover:not(:disabled) {
          background: rgba(16, 185, 129, 0.26);
          border-color: rgba(52, 211, 153, 0.65);
          color: #ecfdf5;
          box-shadow: 0 4px 18px rgba(16, 185, 129, 0.4);
        }

        /* Solid High Contrast Glowing Indigo PNG Button */
        .glass-btn-indigo-solid {
          background: linear-gradient(135deg, rgba(79, 70, 229, 0.92), rgba(124, 58, 237, 0.92));
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #ffffff;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 8px 24px rgba(79, 70, 229, 0.3);
        }
        .dark .glass-btn-indigo-solid {
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.85), rgba(139, 92, 246, 0.85));
          border-color: rgba(255, 255, 255, 0.15);
          box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4);
        }
        .glass-btn-indigo-solid:hover:not(:disabled) {
          background: linear-gradient(135deg, rgb(79, 70, 229), rgb(124, 58, 237));
          border-color: rgba(255, 255, 255, 0.45);
          transform: translateY(-1.5px);
          box-shadow: 0 12px 30px rgba(79, 70, 229, 0.45);
        }
        .dark .glass-btn-indigo-solid:hover:not(:disabled) {
          background: linear-gradient(135deg, rgb(99, 102, 241), rgb(139, 92, 246));
          border-color: rgba(255, 255, 255, 0.35);
          box-shadow: 0 12px 30px rgba(99, 102, 241, 0.6);
        }
        
        /* Rose Clear button with Glassmorphism */
        .glass-btn-rose {
          background: rgba(225, 29, 72, 0.09);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(225, 29, 72, 0.3);
          color: #be123c;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .dark .glass-btn-rose {
          background: rgba(244, 63, 94, 0.16);
          border: 1px solid rgba(251, 113, 133, 0.38);
          color: #fda4af;
        }
        .glass-btn-rose:hover:not(:disabled) {
          background: rgba(225, 29, 72, 0.18);
          border-color: rgba(225, 29, 72, 0.55);
          color: #9f1239;
          box-shadow: 0 4px 12px rgba(225, 29, 72, 0.2);
          transform: translateY(-1.5px);
        }
        .dark .glass-btn-rose:hover:not(:disabled) {
          background: rgba(244, 63, 94, 0.26);
          border-color: rgba(251, 113, 133, 0.58);
          color: #ffe4e6;
          box-shadow: 0 4px 16px rgba(244, 63, 94, 0.35);
        }

        /* Glass dropdown card styling */
        .glass-dropdown {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(226, 232, 240, 0.8);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        .dark .glass-dropdown {
          background: rgba(15, 23, 42, 0.85);
          border: 1px solid rgba(30, 41, 59, 0.8);
        }
      `}</style>

      {/* 1. High Prestige Modern Navigation Header */}
      <header className="border-b transition-colors duration-300 bg-white border-slate-200/80 dark:bg-slate-900 dark:border-slate-800/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <Layers className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
                  Vector Preview & Downloader
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-400">
                  v2.0
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Split-screen real-time editor and high-fidelity graphic inspector</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick sample resetter helper */}
            <button
              onClick={() => setRawInput(SAMPLES[0].code)}
              className="text-xs font-semibold px-3.5 py-2 rounded-xl transition-all cursor-pointer glass-btn flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
              <span>Reset Initial</span>
            </button>

            {/* Premium Theme selector buttons */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl transition-all cursor-pointer glass-btn flex items-center justify-center"
              title={darkMode ? 'Switch to Light Layout' : 'Switch to Dark Layout'}
            >
              {darkMode ? (
                <div className="flex items-center gap-2 text-xs font-bold text-amber-500 dark:text-amber-400">
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span className="hidden sm:inline">Light Mode</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
                  <Moon className="w-4 h-4 text-indigo-600" />
                  <span className="hidden sm:inline">Dark Mode</span>
                </div>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 2. Main Real Side-By-Side Split Grid */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* DRAG & DROP wrapper */}
        <div 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative rounded-3xl transition-all duration-300 ${
            dragOver 
              ? 'ring-4 ring-indigo-500 scale-[1.005] bg-indigo-100/10 dark:bg-indigo-950/20' 
              : ''
          }`}
        >
          {dragOver && (
            <div className="absolute inset-0 z-40 bg-indigo-600/10 backdrop-blur-xs rounded-3xl border-4 border-dashed border-indigo-500 flex flex-col items-center justify-center text-indigo-600 dark:text-indigo-400 pointer-events-none">
              <Upload className="w-12 h-12 animate-bounce mb-2" />
              <p className="font-bold text-lg">Drop your .svg file here</p>
              <p className="text-xs opacity-80 mt-1">We will load it into the editor workspace instantly</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start lg:items-stretch">
            
            {/* COLUMN 1: LEFT SIDE (Code input panel + Presets) */}
            <section className="lg:col-span-6 flex flex-col h-full">
              
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-md overflow-hidden transition-all duration-300 flex flex-col h-full flex-1">
                {/* Panel Header */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 dark:border-slate-800/80 relative">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <Code className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest hidden sm:inline">
                      1. Paste Code
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-1.5">
                    {/* Presets load dropdown with glassmorphism */}
                    <div className="relative">
                      <button
                        onClick={() => setShowPresets(!showPresets)}
                        className="px-2.5 py-1.5 text-xs font-semibold rounded-lg glass-btn-gold transition-all cursor-pointer flex items-center gap-1"
                        title="Load quick start decorative SVG samples"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                        <span>Presets</span>
                      </button>
                      {showPresets && (
                        <>
                          <div 
                            className="fixed inset-0 z-40" 
                            onClick={() => setShowPresets(false)} 
                          />
                          <div className="absolute right-0 mt-2 w-56 rounded-xl p-2 z-50 glass-dropdown text-[11px] space-y-1 animate-in fade-in slide-in-from-top-2 duration-150">
                            <p className="px-2.5 py-1 text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800/50 mb-1">
                              Load Premium Presets
                            </p>
                            {SAMPLES.map((sample, idx) => (
                              <button
                                key={idx}
                                onClick={() => {
                                  setRawInput(sample.code);
                                  setShowPresets(false);
                                }}
                                className={`w-full text-left px-2.5 py-1.5 rounded-lg font-semibold transition-all hover:bg-slate-100/60 dark:hover:bg-slate-800/60 cursor-pointer block truncate ${
                                  rawInput === sample.code
                                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40'
                                    : 'text-slate-600 dark:text-slate-350'
                                }`}
                              >
                                ✨ {sample.name}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </div>

                    <button
                      onClick={handlePaste}
                      className="px-2.5 py-1.5 text-xs font-semibold rounded-lg glass-btn transition-all cursor-pointer"
                      title="Paste source from clipboard"
                    >
                      Paste
                    </button>
                    <button
                      onClick={handleCopyInput}
                      disabled={!rawInput}
                      className="px-2.5 py-1.5 text-xs font-semibold rounded-lg glass-btn transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                      title="Copy source markup to clipboard"
                    >
                      Copy
                    </button>
                    <button
                      onClick={handleClear}
                      disabled={!rawInput}
                      className="px-2.5 py-1.5 text-xs font-semibold rounded-lg glass-btn-rose transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                {/* Sub-header instruction inside the box */}
                <div className="bg-slate-50 dark:bg-slate-900/50 px-5 py-2.5 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="font-semibold flex items-center gap-1">
                    <FileCode className="w-3.5 h-3.5 text-slate-400" />
                    Interactive SVG editor frame
                  </span>
                  <span>Drag-and-drop .svg files here anytime</span>
                </div>

                {/* Textarea container */}
                <div className="relative">
                  <textarea
                    id="svg-input-area"
                    value={rawInput}
                    onChange={(e) => setRawInput(e.target.value)}
                    placeholder="<!-- Paste your raw SVG or HTML graphic markup code here. Example: <svg>...</svg> -->"
                    className={`w-full p-5 bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed outline-none border-none resize-none placeholder:text-slate-600 selection:bg-indigo-900 custom-textarea transition-all duration-300 ${
                      isMaximized ? 'h-[440px]' : 'h-[360px]'
                    }`}
                    spellCheck="false"
                  />

                  {/* Float helper status & file upload link */}
                  <div className="absolute bottom-4 right-5 flex items-center gap-3">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer glass-btn-teal shadow-md"
                      title="Trigger custom file selector dialog"
                    >
                      <Upload className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      <span>Upload File</span>
                    </button>
                    <span className="px-2.5 py-1 bg-slate-900/60 border border-slate-800/40 backdrop-blur-md rounded text-[11px] text-slate-400 select-none">
                      {rawInput ? `${rawInput.length.toLocaleString()} chars` : 'Empty'}
                    </span>
                  </div>
                </div>

                {/* hidden file input trigger */}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  id="file-upload-input" 
                  className="hidden" 
                  accept=".svg" 
                  onChange={handleFileSelect} 
                />

                {/* Error diagnostics banner in real time */}
                {syntaxError && (
                  <div className="bg-rose-50 dark:bg-rose-950/20 border-t border-rose-100 dark:border-rose-900/40 p-4 flex items-start gap-3 text-xs text-rose-600 dark:text-rose-400">
                    <AlertTriangle className="w-5 h-5 shrink-0 text-rose-500 dark:text-rose-400 mt-0.5" />
                    <div>
                      <h4 className="font-bold">Invalid Markup Structure</h4>
                      <p className="mt-0.5 leading-relaxed">{syntaxError}</p>
                    </div>
                  </div>
                )}
              </div>

            </section>

            {/* COLUMN 2: RIGHT SIDE (Live Preview + Background changer + export choices + Download triggers) */}
            <section className="lg:col-span-6 flex flex-col h-full">
              
              <div id="preview-box-card" className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-md overflow-hidden transition-all duration-300 flex flex-col h-full flex-1">
                {/* Panel Header */}
                <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <Grid className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">
                        2. Live Inspector Stage
                      </h2>
                    </div>
                  </div>
                  {/* Visual Background options selector buttons */}
                  <div className="flex items-center gap-1.5 self-end sm:self-auto">
                    <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-extrabold uppercase select-none">Stage bg:</span>
                    <div className="flex bg-slate-100/50 dark:bg-slate-900/60 p-0.5 rounded-lg border border-slate-200/40 dark:border-slate-800/80 backdrop-blur-md">
                      <button
                        onClick={() => setPreviewBg('checkerboard')}
                        className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                          previewBg === 'checkerboard' 
                            ? 'bg-indigo-600 text-white shadow-sm' 
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                        }`}
                        title="Display transparency checkerboard pattern"
                      >
                        Grid
                      </button>
                      <button
                        onClick={() => setPreviewBg('light')}
                        className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                          previewBg === 'light' 
                            ? 'bg-indigo-600 text-white shadow-sm' 
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                        }`}
                        title="Plain pure White background"
                      >
                        Light
                      </button>
                      <button
                        onClick={() => setPreviewBg('dark')}
                        className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                          previewBg === 'dark' 
                            ? 'bg-indigo-600 text-white shadow-sm' 
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                        }`}
                        title="Plain Slate Dark background"
                      >
                        Dark
                      </button>
                      <button
                        onClick={() => setPreviewBg('indigo-gradient')}
                        className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer ${
                          previewBg === 'indigo-gradient' 
                            ? 'bg-indigo-600 text-white shadow-sm' 
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                        }`}
                        title="Ambient dark cosmic gradient background (Perfect for neon/light vectors)"
                      >
                        Grad
                      </button>
                    </div>
 
                    {/* Toggle maximize size to review in bulk scale */}
                    <button
                      onClick={() => setIsMaximized(!isMaximized)}
                      className="p-1.5 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-550 dark:text-slate-350 rounded-lg transition-colors cursor-pointer"
                      title={isMaximized ? "Shrink back stage" : "Expand inspector canvas height"}
                    >
                      {isMaximized ? <Minimize2 className="w-4 h-4 text-indigo-500" /> : <Maximize2 className="w-4 h-4 text-indigo-500" />}
                    </button>
                  </div>
                </div>
 
                {/* Main Interactive Stage Preview wrapper elements */}
                <div 
                  id="preview-stage"
                  className={`w-full flex items-center justify-center relative overflow-hidden bg-slate-50 border-b border-slate-100 dark:border-slate-800/60 transition-all duration-300 ${getStageBackground()} ${
                    isMaximized ? 'h-[440px]' : 'h-[360px]'
                  }`}
                >
                  {cleanSvg && !syntaxError ? (
                    <div 
                      className="w-full h-full p-8 flex items-center justify-center transform hover:scale-[1.04] active:scale-[0.98] transition-transform duration-300 resize-none overflow-hidden [&_svg]:w-full [&_svg]:h-full [&_svg]:max-w-full [&_svg]:max-h-full [&_svg]:drop-shadow-sm [&_svg]:mx-auto"
                      style={{
                        maxWidth: isMaximized ? '400px' : '300px',
                        maxHeight: isMaximized ? '400px' : '300px'
                      }}
                      dangerouslySetInnerHTML={{ __html: cleanSvg }}
                    />
                  ) : (
                    <div className="text-center p-8 space-y-3">
                      <div className="w-14 h-14 bg-indigo-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto border border-indigo-100/50 dark:border-slate-700/60 animate-pulse">
                        <Layers className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wider">PREVIEW READY</h3>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 max-w-xs mx-auto">Please paste standard SVG tag inside the code editor workspace on the left to render.</p>
                      </div>
                    </div>
                  )}
                </div>
 
                {/* Sub-bar utility info / Quick Action triggers */}
                <div className="bg-slate-50 dark:bg-slate-900/40 px-5 py-2.5 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-indigo-500" />
                    Inspector Tools:
                  </span>
                  
                  {cleanSvg && (
                    <button
                      onClick={handleCopyCleaned}
                      className="flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg font-semibold cursor-pointer shadow-3xs glass-btn"
                      title="Copy standard cleaned SVG markup which has width/height normalized to auto-scaling"
                    >
                      <Clipboard className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />
                      Copy Cleaned SVG
                    </button>
                  )}
                </div>

              </div>

            </section>

          </div>

          {/* Unified Export Dashboard Panel (Step 3) */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-md overflow-hidden transition-all duration-300 mt-8">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-bold text-slate-805 dark:text-slate-200 uppercase tracking-widest flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-indigo-550 dark:text-indigo-450" />
                  3. Export Settings & Downloads
                </h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                  Configure output resolution and download in lossless vector or raster graphics formats
                </p>
              </div>

              {/* Size selectors */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[10px] text-slate-450 dark:text-slate-500 font-bold uppercase select-none">Export Size:</span>
                <div className="flex gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200/60 dark:border-slate-800/80 backdrop-blur-md self-start sm:self-auto shadow-2xs">
                  {[128, 256, 512, 1024, 2048].map((size) => (
                    <button
                      key={size}
                      onClick={() => setDownloadSize(size)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer select-none ${
                        downloadSize === size
                          ? 'bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-400/30'
                          : 'text-slate-600 dark:text-slate-350 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      {size}px
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Downloader buttons block */}
            <div className="p-6 bg-slate-50/70 dark:bg-slate-900/60 space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <button
                  onClick={() => executeDownload('svg')}
                  disabled={!cleanSvg || !!syntaxError}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 text-xs font-bold rounded-xl transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer glass-btn-emerald shadow-xs hover:shadow-md h-12"
                >
                  <Download className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Download Cleaned SVG</span>
                </button>

                <button
                  onClick={() => executeDownload('png')}
                  disabled={!cleanSvg || !!syntaxError || isExporting}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 text-xs font-bold rounded-xl disabled:opacity-35 disabled:pointer-events-none transition-all cursor-pointer glass-btn-indigo-solid shadow-xs hover:shadow-md h-12"
                >
                  {isExporting ? (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Download className="w-4 h-4 text-white" />
                  )}
                  <span>Download High-Quality {downloadSize}px PNG</span>
                </button>
              </div>

              <div className="text-center">
                <span className="text-[10px] text-slate-450 dark:text-slate-500 font-medium">
                  * All files compile layout assets securely in your sandboxed browser environment. Infinite SVG vector scaling is preserved.
                </span>
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Modern, clean decorative footer */}
      <footer className="py-10 border-t border-slate-200/80 dark:border-slate-850 bg-white dark:bg-slate-900 transition-colors duration-300 mt-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Precision SVG Rendering Canvas Engine • Real-time Scale & Matrix Normalization
          </p>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 max-w-md mx-auto leading-relaxed">
            Automatically intercepts, scales, and prepares standard markup to be perfectly responsive across infinite resolutions. Optimized for modern designers and web developers.
          </p>
        </div>
      </footer>

      {/* 4. Global Floating Toast Notifications */}
      {copiedNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-2xl flex items-center gap-2 border border-slate-850 dark:border-slate-100/50 animate-bounce">
          <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>Vector Input copied successfully</span>
        </div>
      )}

      {minifiedNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-2xl flex items-center gap-2 border border-slate-850 dark:border-slate-100/50 animate-bounce">
          <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>Cleaned viewBox SVG copied to clipboard!</span>
        </div>
      )}

    </div>
  );
}

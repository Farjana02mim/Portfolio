import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'motion/react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Maximize2,
  X,
  Award,
  Sparkles,
  Image as ImageIcon,
  RotateCw,
  MapPin,
} from 'lucide-react';
import { galleryItems } from '../data/galleryData';
import { GalleryCategory, GalleryItem } from '../types/index';

interface GalleryProps {
  isDark: boolean;
}

type FilterOption = 'all' | 'best' | 'certificates' | 'batchmates' | 'department' | 'memories';

const FILTER_TABS: {
  id: FilterOption;
  label: string;
  matches: (item: GalleryItem) => boolean;
}[] = [
  { id: 'all', label: 'All Pages', matches: () => true },
  { id: 'best', label: 'Best Picks', matches: (item) => Boolean(item.featured) },
  {
    id: 'certificates',
    label: 'Certificates & Awards',
    matches: (item) => item.category === 'certificates',
  },
  {
    id: 'batchmates',
    label: 'Batchmates',
    matches: (item) => item.category === 'batchmates',
  },
  {
    id: 'department',
    label: 'Department & Events',
    matches: (item) => (['department', 'events', 'campus'] as GalleryCategory[]).includes(item.category),
  },
  {
    id: 'memories',
    label: 'Memories & Milestones',
    matches: (item) => (['memories', 'milestones'] as GalleryCategory[]).includes(item.category),
  },
];

const AUTO_FLIP_INTERVAL_MS = 5000;

export function Gallery({ isDark }: GalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);
  const prevItemsPerSpreadRef = useRef<number>(0);
  const isInView = useInView(sectionRef, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState<1 | -1>(1);
  const [turnCounter, setTurnCounter] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(() => !prefersReducedMotion);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxItemIndex, setLightboxItemIndex] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Sync desktop vs mobile layout for 2-page spread vs 1-page view
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const updateMatch = () => setIsDesktop(mq.matches);
    updateMatch();
    mq.addEventListener('change', updateMatch);
    return () => mq.removeEventListener('change', updateMatch);
  }, []);

  const filteredItems = useMemo(() => {
    const tab = FILTER_TABS.find((t) => t.id === activeFilter) ?? FILTER_TABS[0];
    const matched = galleryItems.filter(tab.matches);
    if (activeFilter !== 'all') return matched;
    // "All": best picks first, then everything else in the original order
    return [...matched.filter((i) => i.featured), ...matched.filter((i) => !i.featured)];
  }, [activeFilter]);

  const itemsPerSpread = isDesktop ? 2 : 1;
  const totalSpreads = Math.max(1, Math.ceil(filteredItems.length / itemsPerSpread));
  const safeSpreadIndex = spreadIndex % totalSpreads;

  // Keep the same photo on screen when the layout switches between 1 and 2 pages
  useEffect(() => {
    const prev = prevItemsPerSpreadRef.current;
    if (prev && prev !== itemsPerSpread) {
      setSpreadIndex((idx) => Math.floor((idx * prev) / itemsPerSpread));
    }
    prevItemsPerSpreadRef.current = itemsPerSpread;
  }, [itemsPerSpread]);

  const handleFilterChange = (filter: FilterOption) => {
    setActiveFilter(filter);
    setSpreadIndex(0);
    setFlipDirection(1);
    setTurnCounter((c) => c + 1);
  };

  const goToNextSpread = useCallback(() => {
    setFlipDirection(1);
    setSpreadIndex((prev) => (prev + 1) % totalSpreads);
    setTurnCounter((c) => c + 1);
  }, [totalSpreads]);

  const goToPrevSpread = useCallback(() => {
    setFlipDirection(-1);
    setSpreadIndex((prev) => (prev - 1 + totalSpreads) % totalSpreads);
    setTurnCounter((c) => c + 1);
  }, [totalSpreads]);

  const jumpToItem = (itemIdx: number) => {
    const targetSpread = Math.floor(itemIdx / itemsPerSpread);
    if (targetSpread === safeSpreadIndex) return;
    setFlipDirection(targetSpread > safeSpreadIndex ? 1 : -1);
    setSpreadIndex(targetSpread);
    setTurnCounter((c) => c + 1);
  };

  // Close the viewer and land the book on the page that was last viewed
  const closeLightbox = useCallback(() => {
    if (lightboxItemIndex !== null) {
      setSpreadIndex(Math.floor(lightboxItemIndex / itemsPerSpread));
    }
    setLightboxItemIndex(null);
  }, [lightboxItemIndex, itemsPerSpread]);

  // Lock page scroll while the fullscreen viewer is open
  useEffect(() => {
    if (lightboxItemIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxItemIndex]);

  // Infinite Auto-Flip Loop when in view and not paused/hovered/lightbox open
  useEffect(() => {
    if (!isAutoPlaying || !isInView || isHovered || lightboxItemIndex !== null || totalSpreads <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      goToNextSpread();
    }, AUTO_FLIP_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isInView, isHovered, lightboxItemIndex, totalSpreads, goToNextSpread]);

  // Keyboard navigation for Book & Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxItemIndex !== null) {
        if (e.key === 'Escape') {
          closeLightbox();
        } else if (e.key === 'ArrowRight') {
          setLightboxItemIndex((prev) =>
            prev === null ? null : (prev + 1) % filteredItems.length
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxItemIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + filteredItems.length) % filteredItems.length
          );
        }
        return;
      }

      if (!isInView) return;
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight') {
        goToNextSpread();
      } else if (e.key === 'ArrowLeft') {
        goToPrevSpread();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItemIndex, filteredItems.length, isInView, goToNextSpread, goToPrevSpread, closeLightbox]);

  const leftItemIndex = safeSpreadIndex * itemsPerSpread;
  const leftItem = filteredItems[leftItemIndex];
  const rightItemIndex = leftItemIndex + 1;
  const rightItem = isDesktop ? filteredItems[rightItemIndex] : undefined;

  // Keep the active thumbnail visible in the filmstrip (horizontal scroll only)
  useEffect(() => {
    const container = filmstripRef.current;
    if (!container) return;
    const active = container.querySelector<HTMLElement>('[data-active="true"]');
    if (!active) return;
    container.scrollTo({
      left: active.offsetLeft - container.clientWidth / 2 + active.clientWidth / 2,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [safeSpreadIndex, activeFilter, itemsPerSpread, prefersReducedMotion]);

  const markImageBroken = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  const formatPageNumber = (num: number) => String(num).padStart(2, '0');

  const renderPageContent = (
    item: GalleryItem | undefined,
    itemIndex: number,
    side: 'left' | 'right' | 'single'
  ) => {
    if (!item) {
      // Closing Epilogue / Loop Page when total images count is odd on desktop
      return (
        <div className="h-full flex flex-col justify-between p-6 sm:p-8 lg:p-10 select-none">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Volume Epilogue</span>
            <span className="tabular-nums">{formatPageNumber(itemIndex + 1)}</span>
          </div>

          <div className="my-auto text-center max-w-xs mx-auto space-y-4">
            <div
              className={`w-14 h-14 mx-auto rounded-2xl border flex items-center justify-center ${
                isDark
                  ? 'bg-slate-900/90 border-slate-800 text-blue-400'
                  : 'bg-amber-50/70 border-amber-200/80 text-amber-700'
              }`}
            >
              <RotateCw size={22} />
            </div>
            <h4 className="text-lg font-bold font-display tracking-tight">
              More Moments Ahead
            </h4>
            <p
              className={`text-xs leading-relaxed ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              End of current chapter. Flip forward to loop seamlessly back to Page 01.
            </p>
            <button
              type="button"
              onClick={goToNextSpread}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                isDark
                  ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30 hover:bg-blue-600/30'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <span>Return to Page 01</span>
              <ChevronRight size={14} />
            </button>
          </div>

          <div
            className={`pt-3 border-t text-[11px] font-mono flex items-center justify-between ${
              isDark
                ? 'border-slate-800/80 text-slate-500'
                : 'border-stone-200 text-stone-400'
            }`}
          >
            <span>Continuous Loop Album</span>
            <span>Farjana Akter Mim</span>
          </div>
        </div>
      );
    }

    const hasValidImage = Boolean(item.image) && !brokenImages[item.id];
    const pageNumber = formatPageNumber(itemIndex + 1);

    return (
      <div className="h-full flex flex-col justify-between p-5 sm:p-7 lg:p-8">
        {/* Top subtle page header */}
        <div
          className={`flex items-center justify-between gap-2 text-xs pb-3 border-b ${
            isDark
              ? 'border-slate-800/80 text-slate-400'
              : 'border-stone-200/90 text-stone-500'
          }`}
        >
          <div className="flex items-center gap-2 truncate">
            <span className="font-medium truncate">{item.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[11px] truncate">{item.date}</span>
          </div>
          <span className="font-mono text-[11px] tabular-nums shrink-0">
            p. {pageNumber}
          </span>
        </div>

        {/* Photo Print Frame */}
        <div className="my-4 sm:my-5 flex-1 flex items-center justify-center">
          <div
            onClick={() => setLightboxItemIndex(itemIndex)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxItemIndex(itemIndex);
              }
            }}
            aria-label={`View ${item.title} in fullscreen`}
            className={`group relative w-full aspect-[4/3] rounded-xl overflow-hidden cursor-pointer border transition-all duration-300 ${
              isDark
                ? 'bg-slate-950/90 border-slate-800/90 hover:border-blue-500/50 shadow-lg shadow-black/40'
                : 'bg-white border-stone-200 hover:border-blue-400 shadow-md shadow-stone-300/40'
            }`}
          >
            {hasValidImage ? (
              <>
                {item.fit !== 'cover' && (
                  <img
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-40"
                  />
                )}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => markImageBroken(item.id)}
                  className={`relative w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                    item.fit === 'cover' ? 'object-cover' : 'object-contain p-2'
                  }`}
                />
                {/* Subtle hover zoom cue */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/85 text-white text-[11px] font-medium backdrop-blur-sm">
                    <Maximize2 size={12} />
                    <span>View Photo</span>
                  </span>
                </div>
              </>
            ) : (
              /* Archival Certificate / Milestone Plate Visual when local photo isn't attached yet */
              <div
                className={`w-full h-full p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden ${
                  isDark
                    ? 'bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/50'
                    : 'bg-gradient-to-br from-stone-50 via-amber-50/40 to-stone-100'
                }`}
              >
                {/* Delicate inner archival double border */}
                <div
                  className={`absolute inset-3 rounded-lg border pointer-events-none ${
                    isDark ? 'border-amber-500/20' : 'border-amber-700/20'
                  }`}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`text-[10px] font-mono uppercase tracking-widest ${
                      isDark ? 'text-amber-400/90' : 'text-amber-800/80'
                    }`}
                  >
                    {item.highlightBadge || 'Archival Record'}
                  </span>
                  <Award
                    size={18}
                    className={isDark ? 'text-amber-400' : 'text-amber-700'}
                  />
                </div>

                <div className="relative z-10 my-auto text-center px-3 space-y-2">
                  <div
                    className={`w-11 h-11 mx-auto rounded-full border flex items-center justify-center ${
                      isDark
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                        : 'bg-amber-100/80 border-amber-300 text-amber-800'
                    }`}
                  >
                    <Sparkles size={18} />
                  </div>
                  <p
                    className={`text-sm sm:text-base font-bold font-display leading-snug ${
                      isDark ? 'text-slate-100' : 'text-slate-900'
                    }`}
                  >
                    {item.title}
                  </p>
                  {item.location && (
                    <p
                      className={`text-[11px] font-medium ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {item.location}
                    </p>
                  )}
                </div>

                <div className="relative z-10 flex items-center justify-between text-[10px] font-mono">
                  <span className={isDark ? 'text-slate-400' : 'text-stone-500'}>
                    Farjana Akter Mim
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      isDark ? 'text-blue-400' : 'text-blue-700'
                    }`}
                  >
                    <ImageIcon size={11} />
                    <span>Click to inspect</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Caption & Story */}
        <div className="space-y-1.5">
          <h3
            className={`text-base sm:text-lg font-bold font-display tracking-tight leading-snug ${
              isDark ? 'text-slate-100' : 'text-slate-900'
            }`}
          >
            {item.title}
          </h3>
          <p
            className={`text-xs sm:text-[13px] leading-relaxed line-clamp-2 ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {item.caption}
          </p>
          <div
            className={`pt-2 flex items-center justify-between text-[11px] ${
              isDark ? 'text-slate-400' : 'text-stone-500'
            }`}
          >
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin size={11} className="shrink-0 opacity-75" />
              <span className="truncate">{item.location || 'Academic Journey'}</span>
            </span>
            <span className="font-mono tabular-nums shrink-0">
              {side === 'left' ? '←' : ''} {pageNumber} / {formatPageNumber(filteredItems.length)}
            </span>
          </div>
        </div>
      </div>
    );
  };

  const activeLightboxItem =
    lightboxItemIndex !== null ? filteredItems[lightboxItemIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className={`py-24 lg:py-32 relative overflow-hidden ${
        isDark ? 'text-slate-100' : 'text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10 space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-500 dark:text-blue-400">
            <BookOpen size={14} />
            <span>Curated Memory Book</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-display text-balance">
            Certificates &amp; Moments Gallery
          </h2>
          <p
            className={`text-base sm:text-lg leading-relaxed ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Flip through the pages of my certificates, award ceremonies, batchmates, department events and cherished university memories in a continuous loop.
          </p>
        </motion.div>

        {/* Interactive Chapter Filter Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <div
            role="tablist"
            aria-label="Gallery chapters"
            className={`inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-xl border ${
              isDark
                ? 'bg-slate-900/70 border-slate-800/90'
                : 'bg-slate-100 border-slate-200'
            }`}
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? isDark
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-white text-slate-900 shadow-sm'
                      : isDark
                        ? 'text-slate-400 hover:text-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Open Hardcover Book Stage */}
        <div
          className="max-w-5xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Hardcover Outer Binding */}
          <div
            className={`relative rounded-[28px] p-2.5 sm:p-4 transition-colors duration-300 ${
              isDark
                ? 'bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 border border-slate-700/80 shadow-2xl shadow-black/60'
                : 'bg-gradient-to-b from-stone-300 via-stone-200 to-stone-300 border border-stone-300 shadow-2xl shadow-stone-400/30'
            }`}
          >
            {/* Layered stacked paper edges (subtle realism on left & right sides) */}
            <div
              className={`relative rounded-2xl overflow-hidden border ${
                isDark
                  ? 'bg-[#0c1322] border-slate-800'
                  : 'bg-[#FAF8F3] border-stone-300/90'
              }`}
              style={{ perspective: '2000px' }}
            >
              {/* Left & Right Paper Stack Shadows */}
              <div
                aria-hidden="true"
                className={`hidden md:block absolute inset-y-0 left-0 w-3 pointer-events-none z-20 ${
                  isDark
                    ? 'bg-gradient-to-r from-black/45 to-transparent'
                    : 'bg-gradient-to-r from-stone-400/25 to-transparent'
                }`}
              />
              <div
                aria-hidden="true"
                className={`hidden md:block absolute inset-y-0 right-0 w-3 pointer-events-none z-20 ${
                  isDark
                    ? 'bg-gradient-to-l from-black/45 to-transparent'
                    : 'bg-gradient-to-l from-stone-400/25 to-transparent'
                }`}
              />

              {/* Center Book Spine Shadow (Desktop 2-Page Spread) */}
              <div
                aria-hidden="true"
                className={`hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 pointer-events-none z-20 ${
                  isDark
                    ? 'bg-gradient-to-r from-transparent via-black/65 to-transparent'
                    : 'bg-gradient-to-r from-transparent via-stone-400/35 to-transparent'
                }`}
              />
              <div
                aria-hidden="true"
                className={`hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-px pointer-events-none z-20 ${
                  isDark ? 'bg-slate-800' : 'bg-stone-300'
                }`}
              />

              {/* Realistic 3D Turning Paper Leaf Overlay on Every Page Turn */}
              {!prefersReducedMotion && turnCounter > 0 && (
                <motion.div
                  key={`leaf-${turnCounter}`}
                  aria-hidden="true"
                  initial={{
                    rotateY: flipDirection > 0 ? 0 : -178,
                    opacity: 0.92,
                  }}
                  animate={{
                    rotateY: flipDirection > 0 ? -178 : 0,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.62,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'left center',
                  }}
                  className={`hidden md:block absolute top-0 bottom-0 left-1/2 w-1/2 pointer-events-none z-30 border-l ${
                    isDark
                      ? 'bg-gradient-to-r from-slate-800/95 via-slate-900/90 to-slate-950/95 border-slate-700/70 shadow-2xl'
                      : 'bg-gradient-to-r from-stone-100 via-[#FAF8F3] to-stone-200/90 border-stone-300 shadow-2xl'
                  }`}
                />
              )}
              {!prefersReducedMotion && turnCounter > 0 && (
                <motion.div
                  key={`leaf-mobile-${turnCounter}`}
                  aria-hidden="true"
                  initial={{
                    rotateY: flipDirection > 0 ? 0 : -110,
                    opacity: 0.85,
                  }}
                  animate={{
                    rotateY: flipDirection > 0 ? -110 : 0,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.52,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'left center',
                  }}
                  className={`md:hidden absolute inset-0 pointer-events-none z-30 border-r ${
                    isDark
                      ? 'bg-gradient-to-r from-slate-800/90 via-slate-900/85 to-slate-950/90 border-slate-700/70 shadow-2xl'
                      : 'bg-gradient-to-r from-stone-100 via-[#FAF8F3] to-stone-200/90 border-stone-300 shadow-2xl'
                  }`}
                />
              )}

              {/* Spread Pages Container */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeFilter}-${safeSpreadIndex}-${itemsPerSpread}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          rotateY: flipDirection > 0 ? 10 : -10,
                          scale: 0.985,
                        }
                  }
                  animate={{
                    opacity: 1,
                    rotateY: 0,
                    scale: 1,
                  }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          rotateY: flipDirection > 0 ? -10 : 10,
                          scale: 0.985,
                        }
                  }
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 md:grid-cols-2 min-h-[430px] sm:min-h-[470px]"
                >
                  {/* Left Page (or Single Mobile Page) */}
                  <div
                    className={`relative ${
                      isDark
                        ? 'bg-gradient-to-br from-slate-900/50 to-slate-950/60'
                        : 'bg-gradient-to-br from-[#FCFBF7] to-[#F5F1E8]'
                    }`}
                  >
                    {renderPageContent(
                      leftItem,
                      leftItemIndex,
                      isDesktop ? 'left' : 'single'
                    )}
                  </div>

                  {/* Right Page (Desktop Only) */}
                  {isDesktop && (
                    <div
                      className={`relative border-l ${
                        isDark
                          ? 'border-slate-800/70 bg-gradient-to-bl from-slate-900/50 to-slate-950/60'
                          : 'border-stone-200/80 bg-gradient-to-bl from-[#FCFBF7] to-[#F5F1E8]'
                      }`}
                    >
                      {renderPageContent(rightItem, rightItemIndex, 'right')}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Edge Click Hotspots for Intuitive Book Flipping */}
              {totalSpreads > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goToPrevSpread}
                    aria-label="Turn to previous book page"
                    className="hidden lg:flex items-center justify-start pl-2 absolute inset-y-12 left-0 w-10 z-20 opacity-0 hover:opacity-100 transition-opacity cursor-pointer focus-visible:opacity-100 focus-visible:outline-none"
                  >
                    <span
                      className={`p-1.5 rounded-full border backdrop-blur-md shadow-md ${
                        isDark
                          ? 'bg-slate-900/85 border-slate-700 text-slate-200'
                          : 'bg-white/90 border-stone-300 text-slate-800'
                      }`}
                    >
                      <ChevronLeft size={16} />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={goToNextSpread}
                    aria-label="Turn to next book page"
                    className="hidden lg:flex items-center justify-end pr-2 absolute inset-y-12 right-0 w-10 z-20 opacity-0 hover:opacity-100 transition-opacity cursor-pointer focus-visible:opacity-100 focus-visible:outline-none"
                  >
                    <span
                      className={`p-1.5 rounded-full border backdrop-blur-md shadow-md ${
                        isDark
                          ? 'bg-slate-900/85 border-slate-700 text-slate-200'
                          : 'bg-white/90 border-stone-300 text-slate-800'
                      }`}
                    >
                      <ChevronRight size={16} />
                    </span>
                  </button>
                </>
              )}

              {/* Subtle Loop Progress Bar along Book Bottom Edge */}
              {isAutoPlaying && isInView && !isHovered && lightboxItemIndex === null && totalSpreads > 1 && (
                <div
                  aria-hidden="true"
                  className={`h-0.5 w-full ${
                    isDark ? 'bg-slate-800/70' : 'bg-stone-200'
                  }`}
                >
                  <motion.div
                    key={`progress-${safeSpreadIndex}-${activeFilter}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: AUTO_FLIP_INTERVAL_MS / 1000,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: 'left' }}
                    className="h-full bg-blue-500"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Book Controls Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-2">
            {/* Previous / Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrevSpread}
                disabled={totalSpreads <= 1}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer disabled:opacity-40 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isDark
                    ? 'bg-slate-900/90 border-slate-800 text-slate-200 hover:border-blue-500/50 hover:text-white'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-blue-400 shadow-xs'
                }`}
              >
                <ChevronLeft size={15} />
                <span>Previous Page</span>
              </button>

              <button
                type="button"
                onClick={goToNextSpread}
                disabled={totalSpreads <= 1}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/20 transition-all cursor-pointer disabled:opacity-40 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span>Next Page</span>
                <ChevronRight size={15} />
              </button>
            </div>

            {/* Spread Counter & Auto-Flip Loop Toggle */}
            <div className="flex items-center gap-3 ml-auto">
              <span
                className={`text-xs font-mono tabular-nums ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                Spread {formatPageNumber(safeSpreadIndex + 1)} / {formatPageNumber(totalSpreads)}
                <span className="mx-1.5" aria-hidden="true">·</span>
                {filteredItems.length} {filteredItems.length === 1 ? 'Photo' : 'Photos'}
              </span>

              {totalSpreads > 1 && (
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  aria-label={isAutoPlaying ? 'Pause auto page loop' : 'Play auto page loop'}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isAutoPlaying
                      ? isDark
                        ? 'bg-blue-500/15 border-blue-500/40 text-blue-300'
                        : 'bg-blue-50 border-blue-300 text-blue-700'
                      : isDark
                        ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                        : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isAutoPlaying ? <Pause size={13} /> : <Play size={13} />}
                  <span>{isAutoPlaying ? 'Auto-Loop On' : 'Auto-Loop Off'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Page Index Filmstrip (handles large collections smoothly) */}
          {filteredItems.length > 1 && (
            <div className="mt-5">
              <div
                ref={filmstripRef}
                className="relative flex items-center gap-2 overflow-x-auto pb-2 px-1"
                aria-label="Quick page index"
              >
                {filteredItems.map((item, idx) => {
                  const isVisibleOnCurrentSpread =
                    idx === leftItemIndex || (isDesktop && idx === rightItemIndex);
                  const hasThumb = Boolean(item.image) && !brokenImages[item.id];

                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-active={isVisibleOnCurrentSpread}
                      onClick={() => jumpToItem(idx)}
                      title={item.title}
                      className={`group relative shrink-0 flex items-center gap-2.5 p-1.5 pr-3 rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                        isVisibleOnCurrentSpread
                          ? isDark
                            ? 'bg-blue-600/20 border-blue-500/50 text-white'
                            : 'bg-blue-50 border-blue-400 text-slate-900 shadow-xs'
                          : isDark
                            ? 'bg-slate-900/60 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      <div
                        className={`w-10 h-8 rounded-lg overflow-hidden shrink-0 flex items-center justify-center border ${
                          isDark
                            ? 'bg-slate-950 border-slate-800'
                            : 'bg-stone-100 border-stone-200'
                        }`}
                      >
                        {hasThumb ? (
                          <img
                            src={item.image}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Award
                            size={14}
                            className={isDark ? 'text-amber-400' : 'text-amber-700'}
                          />
                        )}
                      </div>
                      <div className="min-w-0 max-w-[130px]">
                        <span className="block font-mono text-[10px] tabular-nums opacity-70">
                          Page {formatPageNumber(idx + 1)}
                        </span>
                        <span className="block text-[11px] font-semibold truncate">
                          {item.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxItemIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            onClick={closeLightbox}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-4xl rounded-2xl border overflow-hidden shadow-2xl ${
                isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              {/* Top Bar */}
              <div
                className={`flex items-center justify-between px-5 py-3.5 border-b ${
                  isDark ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400 truncate">
                  <span className="tabular-nums">
                    Page {formatPageNumber(lightboxItemIndex + 1)} / {formatPageNumber(filteredItems.length)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{activeLightboxItem.categoryLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo viewer"
                  className={`p-2 rounded-xl border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isDark
                      ? 'border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <X size={16} />
                </button>
              </div>

              {/* Main Media Viewer */}
              <div
                className={`relative flex items-center justify-center p-4 sm:p-6 min-h-[300px] sm:min-h-[420px] max-h-[68vh] ${
                  isDark ? 'bg-slate-900/60' : 'bg-stone-100'
                }`}
              >
                {activeLightboxItem.image && !brokenImages[activeLightboxItem.id] ? (
                  <img
                    src={activeLightboxItem.image}
                    alt={activeLightboxItem.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[60vh] w-auto max-w-full object-contain rounded-lg shadow-lg"
                  />
                ) : (
                  <div className="max-w-md w-full p-8 rounded-2xl border border-amber-500/30 bg-amber-500/5 text-center space-y-3">
                    <Award size={36} className="mx-auto text-amber-400" />
                    <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
                      {activeLightboxItem.highlightBadge || 'Academic Milestone'}
                    </p>
                    <h4 className="text-xl font-bold font-display">
                      {activeLightboxItem.title}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {[activeLightboxItem.location, activeLightboxItem.date].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                )}

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItemIndex(
                          (lightboxItemIndex - 1 + filteredItems.length) %
                            filteredItems.length
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/75 text-white border border-slate-700 hover:bg-slate-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItemIndex(
                          (lightboxItemIndex + 1) % filteredItems.length
                        )
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/75 text-white border border-slate-700 hover:bg-slate-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              {/* Caption Footer */}
              <div className="p-5 sm:px-6 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold font-display">
                    {activeLightboxItem.title}
                  </h3>
                  <span
                    className={`text-xs font-mono ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {activeLightboxItem.date}
                    {activeLightboxItem.location ? ` · ${activeLightboxItem.location}` : ''}
                  </span>
                </div>
                <p
                  className={`text-sm leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {activeLightboxItem.caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

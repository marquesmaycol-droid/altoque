import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Check,
  Lock,
  Moon,
  Pause,
  Play,
  Sparkles,
  Sun,
  Ticket,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';

interface HeroStorylineProps {
  initialCupos: number;
}

const STORY_CHAPTERS = [
  {
    id: 0,
    time: '11:30 p.m.',
    badge: 'Tú descansas',
    caption: '11:30 p.m. Tú duermes. Un turista escribe desde tu anuncio.',
    isMorning: false,
  },
  {
    id: 1,
    time: '11:30 p.m.',
    badge: '⚡ 8 seg',
    caption: 'altoque responde solo con tus cupos reales y precio público.',
    isMorning: false,
  },
  {
    id: 2,
    time: '11:31 p.m.',
    badge: '#ATQ-409',
    caption: 'Cierra la reserva al instante y baja tus cupos sin despertarte.',
    isMorning: false,
  },
  {
    id: 3,
    time: '8:00 a.m.',
    badge: '+S/ 300',
    caption: '8:00 a.m. Despiertas con tu venta confirmada y 0% sobreventa.',
    isMorning: true,
  },
];

const CHAPTER_DURATION_MS = 3800;

export const HeroStoryline: React.FC<HeroStorylineProps> = ({ initialCupos }) => {
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [tick, setTick] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const preloadAudioRef = useRef<HTMLAudioElement | null>(null);
  const advancedChapterRef = useRef<number>(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Subtle 3D tilt tracking on pointer hover
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  useEffect(() => {
    if (!playing) return;
    const fallbackMs = muted ? CHAPTER_DURATION_MS : 8000;
    const timer = setInterval(() => {
      setChapter((prev) => (prev + 1) % STORY_CHAPTERS.length);
      setTick((t) => t + 1);
    }, fallbackMs);
    return () => clearInterval(timer);
  }, [playing, muted, chapter]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!playing || muted) {
      audio.pause();
      return;
    }
    advancedChapterRef.current = -1;
    audio.src = `/audio/historia-${chapter + 1}.mp3`;
    audio.currentTime = 0;
    audio.play().catch(() => {});

    // Preload next scene audio so transitions have zero network/decode gap
    const nextIdx = (chapter + 1) % STORY_CHAPTERS.length;
    if (!preloadAudioRef.current) {
      preloadAudioRef.current = new Audio();
      preloadAudioRef.current.preload = 'auto';
    }
    preloadAudioRef.current.src = `/audio/historia-${nextIdx + 1}.mp3`;
    preloadAudioRef.current.load();
  }, [playing, muted, chapter]);

  const advanceChapter = () => {
    if (!playing || muted || advancedChapterRef.current === chapter) return;
    advancedChapterRef.current = chapter;
    setChapter((prev) => (prev + 1) % STORY_CHAPTERS.length);
    setTick((t) => t + 1);
  };

  const handleAudioTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration || Number.isNaN(audio.duration)) return;
    // Trim ~160ms trailing silence for fluid scene-to-scene flow
    if (audio.currentTime >= audio.duration - 0.16) {
      advanceChapter();
    }
  };

  const handleAudioEnded = () => {
    advanceChapter();
  };

  // Auto-pause video & audio when scrolling out of the playback zone or switching browser tabs
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setPlaying(false);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    const handleVisibility = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      audioRef.current?.pause();
    };
  }, []);

  const handleSelect = (idx: number) => {
    setPlaying(false);
    setChapter(idx);
    setTick((t) => t + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const current = STORY_CHAPTERS[chapter] ?? STORY_CHAPTERS[0];
  const sold = chapter >= 2;
  const displayCupos = sold ? 0 : Math.max(2, initialCupos);

  return (
    <div
      ref={containerRef}
      className="rounded-[28px] bg-white border border-[#EAE8E3] shadow-[0_24px_60px_rgba(20,23,43,0.12)] overflow-hidden"
      style={{ perspective: 1100 }}
    >
      {/* Top Story Bar */}
      <div className="px-3 sm:px-4 py-2.5 sm:py-3 border-b border-[#EAE8E3] bg-[#FAF9F6] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <motion.span
            key={`time-${current.isMorning ? 'am' : 'pm'}`}
            initial={{ scale: 0.9, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-[11.5px] font-bold shrink-0 ${
              current.isMorning
                ? 'bg-[#FEF3C7] text-[#B45309]'
                : 'bg-[#14172B] text-white'
            }`}
          >
            {current.isMorning ? (
              <Sun className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D97706]" />
            ) : (
              <Moon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#A5B4FC]" />
            )}
            <span className="tabular-nums whitespace-nowrap">{current.time}</span>
          </motion.span>
          <span className="hidden min-[460px]:inline text-[12px] font-bold text-[#4648E5] truncate">
            {current.badge}
          </span>
        </div>

        {/* Chapter Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {STORY_CHAPTERS.map((item, idx) => {
            const active = chapter === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={`Escena ${idx + 1}`}
                className={`h-8 min-w-[34px] sm:h-7 sm:min-w-[28px] px-1.5 rounded-full text-[11.5px] sm:text-[11px] font-bold transition-all cursor-pointer tabular-nums touch-manipulation ${
                  active
                    ? 'bg-[#4648E5] text-white shadow-xs'
                    : idx < chapter
                    ? 'bg-[#ECFDF5] text-[#008F63]'
                    : 'bg-white border border-[#EAE8E3] text-[#5B6073] hover:text-[#14172B]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pausar historia' : 'Reproducir historia'}
            className="w-8 h-8 sm:w-7 sm:h-7 rounded-full bg-[#14172B] text-white flex items-center justify-center cursor-pointer ml-0.5 touch-manipulation"
          >
            {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
          </button>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Activar voz' : 'Silenciar voz'}
            title={muted ? 'Activar voz' : 'Silenciar voz'}
            className={`w-8 h-8 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center cursor-pointer touch-manipulation transition-colors ${
              muted
                ? 'bg-white border-[#EAE8E3] text-[#5B6073]'
                : 'bg-[#EEF2FF] border-[#C7D2FE] text-[#4648E5]'
            }`}
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <audio
        ref={audioRef}
        preload="auto"
        onTimeUpdate={handleAudioTimeUpdate}
        onEnded={handleAudioEnded}
        className="hidden"
      />

      {/* Animated Progress Strip */}
      <div className="h-1 w-full bg-[#F1EFEA] overflow-hidden">
        <div
          key={`story-progress-${chapter}-${tick}`}
          className={`h-full bg-[#4648E5] ${playing ? 'w-full anim-progress' : 'w-full'}`}
          style={playing ? { animationDuration: `${CHAPTER_DURATION_MS}ms` } : undefined}
        />
      </div>

      {/* 2.5D / 3D-Hybrid Interactive Stage */}
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative overflow-hidden select-none"
      >
        <AnimatePresence mode="wait">
          {!current.isMorning ? (
            /* === NIGHT SCENES (2.5D Clay Characters + 3D Floating Cards) === */
            <motion.div
              key="night-stage"
              initial={{ opacity: 0.25, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25, scale: 0.985 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-[#1B214A] sm:bg-transparent"
            >
              <svg
                viewBox="0 0 560 276"
                className="w-full h-auto block"
                role="img"
                aria-label={current.caption}
              >
                <defs>
                  {/* Atmospheric Night Gradients */}
                  <linearGradient id="nightSky3D" x1="0" y1="0" x2="0.8" y2="1">
                    <stop offset="0%" stopColor="#121633" />
                    <stop offset="55%" stopColor="#1D234D" />
                    <stop offset="100%" stopColor="#262C63" />
                  </linearGradient>
                  <radialGradient id="moonGlow" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="lampHalo" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.6" />
                    <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                  </radialGradient>

                  {/* 2.5D Clay Character Shading Gradients */}
                  <radialGradient id="skin3D" cx="0.38" cy="0.32" r="0.7">
                    <stop offset="0%" stopColor="#FFE1C6" />
                    <stop offset="65%" stopColor="#F2BE96" />
                    <stop offset="100%" stopColor="#D6946B" />
                  </radialGradient>
                  <linearGradient id="hair3D" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3B4275" />
                    <stop offset="100%" stopColor="#161933" />
                  </linearGradient>
                  <linearGradient id="indigoClay" x1="0" y1="0" x2="0.3" y2="1">
                    <stop offset="0%" stopColor="#818CF8" />
                    <stop offset="55%" stopColor="#4F46E5" />
                    <stop offset="100%" stopColor="#312E81" />
                  </linearGradient>
                  <linearGradient id="emeraldClay" x1="0" y1="0" x2="0.4" y2="1">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="55%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#047857" />
                  </linearGradient>
                  <linearGradient id="coralClay" x1="0" y1="0" x2="0.4" y2="1">
                    <stop offset="0%" stopColor="#FDA4AF" />
                    <stop offset="50%" stopColor="#F43F5E" />
                    <stop offset="100%" stopColor="#BE123C" />
                  </linearGradient>
                  <linearGradient id="amberClay" x1="0" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="#FDE68A" />
                    <stop offset="55%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#B45309" />
                  </linearGradient>
                  <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#0B0E24" floodOpacity="0.45" />
                  </filter>
                </defs>

                {/* Background Sky */}
                <rect width="560" height="276" fill="url(#nightSky3D)" />

                {/* Distant 3D Mountain Depth */}
                <path
                  d="M0 226 Q135 178 270 212 T560 198 V276 H0 Z"
                  fill="#191F47"
                  opacity="0.7"
                />
                {/* Foreground Floor Stage with Perspective */}
                <ellipse cx="280" cy="252" rx="260" ry="34" fill="#10132C" opacity="0.85" />

                {/* Moon & Soft Halo */}
                <circle cx="66" cy="48" r="36" fill="url(#moonGlow)" />
                <path
                  d="M60 33C51 37 47 47 51 56C55 65 65 69 74 65C64 64 58 56 59 47C59 41 61 36 60 33Z"
                  fill="#FEF08A"
                />

                {/* Twinkling Stars */}
                <circle cx="136" cy="36" r="2.2" fill="#E0E7FF" className="anim-sparkle" />
                <circle
                  cx="286"
                  cy="24"
                  r="2.6"
                  fill="#FEF08A"
                  className="anim-sparkle"
                  style={{ animationDelay: '0.4s' }}
                />
                <circle
                  cx="436"
                  cy="34"
                  r="2"
                  fill="#A5B4FC"
                  className="anim-sparkle"
                  style={{ animationDelay: '0.8s' }}
                />
                <circle
                  cx="518"
                  cy="58"
                  r="2.4"
                  fill="#FEF08A"
                  className="anim-sparkle"
                  style={{ animationDelay: '0.2s' }}
                />

                {/* Warm Lamp Halo */}
                <motion.circle
                  cx="196"
                  cy="168"
                  r="48"
                  fill="url(#lampHalo)"
                  animate={prefersReducedMotion ? undefined : { scale: [0.95, 1.08, 0.95], opacity: [0.75, 1, 0.75] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* === 2.5D CARMEN SLEEPING PEACEFULLY === */}
                <g filter="url(#softShadow)">
                  {/* 3D Bed Frame & Headboard */}
                  <rect x="22" y="142" width="14" height="90" rx="6" fill="#4338CA" />
                  <rect x="25" y="145" width="4" height="84" rx="2" fill="#6366F1" opacity="0.6" />
                  <rect x="22" y="206" width="160" height="26" rx="8" fill="#272469" />
                  <rect x="34" y="190" width="148" height="20" rx="7" fill="#E0E7FF" />
                  {/* Puffed 3D Pillow */}
                  <rect x="35" y="166" width="46" height="24" rx="12" fill="#FFFFFF" />
                  <path d="M40 170H74" stroke="#E0E7FF" strokeWidth="2" strokeLinecap="round" />

                  {/* Carmen's 3D Shaded Head */}
                  <circle cx="58" cy="161" r="18" fill="url(#hair3D)" />
                  <circle cx="62" cy="164" r="14.5" fill="url(#skin3D)" />
                  <path d="M48 158C52 148 67 148 74 156C66 154 55 155 48 158Z" fill="url(#hair3D)" />
                  {/* Peaceful Eyelash & Smile */}
                  <path
                    d="M57 165Q61 168 65 165"
                    stroke="#1F2442"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="56" cy="169" r="2.2" fill="#FB7185" opacity="0.35" />

                  {/* Breathing 3D Cozy Quilt */}
                  <motion.g
                    style={{ transformOrigin: '126px 212px' }}
                    animate={prefersReducedMotion ? undefined : { scaleY: [1, 1.045, 1] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <path
                      d="M76 174C94 167 154 169 178 184V212H74V180C74 177 75 175 76 174Z"
                      fill="url(#indigoClay)"
                    />
                    {/* Glossy top fold */}
                    <path d="M76 174H92V212H74V180Z" fill="#A5B4FC" />
                    <path
                      d="M98 182C118 179 144 181 168 189"
                      stroke="#C7D2FE"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      opacity="0.45"
                      fill="none"
                    />
                  </motion.g>

                  {/* 3D Nightstand + Lamp */}
                  <rect x="186" y="186" width="26" height="44" rx="6" fill="#312E81" />
                  <rect x="196" y="172" width="6" height="14" fill="#C7D2FE" />
                  <path d="M185 172L191 155H204L210 172H185Z" fill="url(#amberClay)" />
                </g>

                {/* Animated Floating Zzz */}
                {!prefersReducedMotion && (
                  <>
                    <motion.text
                      x="78"
                      y="142"
                      fill="#A5B4FC"
                      fontSize="14"
                      fontWeight="800"
                      animate={{ y: [0, -18], x: [0, 8], opacity: [0, 1, 0], scale: [0.8, 1.1] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
                    >
                      Z
                    </motion.text>
                    <motion.text
                      x="92"
                      y="132"
                      fill="#C7D2FE"
                      fontSize="11"
                      fontWeight="800"
                      animate={{ y: [0, -16], x: [0, 7], opacity: [0, 1, 0], scale: [0.8, 1.05] }}
                      transition={{ duration: 2.6, repeat: Infinity, delay: 0.85, ease: 'easeOut' }}
                    >
                      z
                    </motion.text>
                    <motion.text
                      x="104"
                      y="122"
                      fill="#E0E7FF"
                      fontSize="9.5"
                      fontWeight="800"
                      animate={{ y: [0, -14], x: [0, 6], opacity: [0, 1, 0] }}
                      transition={{ duration: 2.6, repeat: Infinity, delay: 1.65, ease: 'easeOut' }}
                    >
                      z
                    </motion.text>
                  </>
                )}

                {/* Ground Label: Carmen */}
                <rect x="42" y="241" width="120" height="22" rx="11" fill="#272469" stroke="#4338CA" strokeWidth="1" />
                <text x="102" y="256" textAnchor="middle" fill="#E0E7FF" fontSize="11" fontWeight="700">
                  Carmen · durmiendo
                </text>

                {/* === ANIMATED ENERGY ARC BETWEEN CHARACTERS === */}
                <path
                  d="M214 156 Q292 124 380 158"
                  fill="none"
                  stroke={chapter >= 1 ? '#34D399' : '#818CF8'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="anim-dash"
                />

                {/* === 2.5D ALTOQUE BOT HOVERING IN CHAPTER 1 === */}
                {chapter === 1 && (
                  <g>
                    {/* Dynamic Hover Floor Shadow */}
                    <motion.ellipse
                      cx="286"
                      cy="192"
                      rx="20"
                      ry="5"
                      fill="#0B0E24"
                      opacity="0.45"
                      animate={prefersReducedMotion ? undefined : { scaleX: [0.85, 1.05, 0.85], opacity: [0.3, 0.5, 0.3] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.g
                      filter="url(#softShadow)"
                      initial={{ scale: 0.6, opacity: 0, y: 12 }}
                      animate={
                        prefersReducedMotion
                          ? { scale: 1, opacity: 1 }
                          : { scale: 1, opacity: 1, y: [0, -7, 0] }
                      }
                      transition={{
                        scale: { type: 'spring', stiffness: 260, damping: 18 },
                        y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                      }}
                    >
                      <line x1="286" y1="118" x2="286" y2="128" stroke="#67E8F9" strokeWidth="2.8" />
                      <circle cx="286" cy="115" r="4.5" fill="#67E8F9" />
                      <rect
                        x="261"
                        y="128"
                        width="50"
                        height="40"
                        rx="15"
                        fill="url(#indigoClay)"
                        stroke="#A5B4FC"
                        strokeWidth="2"
                      />
                      {/* Glossy Visor */}
                      <rect x="267" y="135" width="38" height="22" rx="9" fill="#14172B" />
                      <circle cx="278" cy="145" r="3.4" fill="#34D399" />
                      <circle cx="294" cy="145" r="3.4" fill="#34D399" />
                      <path
                        d="M279 152Q286 156 293 152"
                        stroke="#6EE7B7"
                        strokeWidth="2"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </motion.g>
                  </g>
                )}

                {/* === 2.5D TOURIST WITH BACKPACK & GLOWING PHONE === */}
                {/* Shadow on ground */}
                <ellipse cx="452" cy="233" rx="36" ry="7" fill="#0B0E24" opacity="0.5" />
                <motion.g
                  filter="url(#softShadow)"
                  animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {/* 3D Backpack */}
                  <rect x="466" y="136" width="30" height="60" rx="12" fill="url(#coralClay)" />
                  <rect x="473" y="146" width="16" height="18" rx="5" fill="#FDA4AF" opacity="0.8" />

                  {/* Legs */}
                  <rect x="434" y="196" width="14" height="36" rx="6" fill="#334155" />
                  <rect x="454" y="196" width="14" height="36" rx="6" fill="#1E293B" />

                  {/* 3D Jacket */}
                  <rect x="426" y="133" width="48" height="69" rx="18" fill="url(#emeraldClay)" />
                  <path d="M446 133V198" stroke="#065F46" strokeWidth="2.5" opacity="0.6" />
                  {/* Collar Highlight */}
                  <path d="M434 137H462" stroke="#6EE7B7" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

                  {/* 3D Head & Cap */}
                  <circle cx="450" cy="108" r="22" fill="url(#skin3D)" />
                  <path d="M428 104C428 88 472 88 472 104Z" fill="url(#amberClay)" />
                  <rect x="415" y="100" width="27" height="6.5" rx="3.2" fill="#D97706" />
                  <circle cx="441" cy="110" r="2.4" fill="#14172B" />
                  <circle cx="454" cy="110" r="2.4" fill="#14172B" />
                  <path
                    d={chapter === 2 ? 'M439 118Q447 126 456 118' : 'M442 118Q447 122 453 118'}
                    stroke="#8B4513"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Arm + 3D Glowing Smartphone */}
                  <path d="M430 148L406 164" stroke="#10B981" strokeWidth="12" strokeLinecap="round" />
                  <motion.g
                    style={{ transformOrigin: '397px 164px' }}
                    animate={prefersReducedMotion ? undefined : { rotate: [-2, 2, -2] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <rect
                      x="383"
                      y="141"
                      width="28"
                      height="46"
                      rx="7"
                      fill="#0F172A"
                      stroke="#64748B"
                      strokeWidth="2"
                    />
                    <rect x="387" y="146" width="20" height="34" rx="4" fill="#ECFDF5" />
                    <rect x="390" y="152" width="14" height="7" rx="2.5" fill="#10B981" />
                    <rect x="390" y="162" width="11" height="4" rx="2" fill="#94A3B8" />
                  </motion.g>
                </motion.g>

                {/* Ground Label: Turista */}
                <rect x="392" y="241" width="118" height="22" rx="11" fill="#065F46" stroke="#10B981" strokeWidth="1" />
                <text x="451" y="256" textAnchor="middle" fill="#ECFDF5" fontSize="11" fontWeight="700">
                  Turista · en línea
                </text>
              </svg>

              {/* === FOREGROUND 3D FLOATING GLASS / CLAY CARDS === */}
              <div
                className="pointer-events-none relative sm:absolute sm:inset-x-0 sm:top-7 flex justify-center px-3 pb-3 pt-1 sm:p-0"
                style={{ transform: 'translateZ(28px)' }}
              >
                <AnimatePresence mode="wait">
                  {chapter === 0 && (
                    <motion.div
                      key="card-q"
                      initial={{ opacity: 0, y: 14, scale: 0.92, rotateX: 12 }}
                      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                      exit={{ opacity: 0, y: -10, scale: 0.92 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                      className="bg-[#DCF8C6]/95 backdrop-blur-md border border-white/60 text-[#14172B] rounded-2xl px-4 py-2.5 shadow-[0_14px_30px_rgba(0,0,0,0.28)] max-w-[215px] text-center"
                    >
                      <p className="text-[12.5px] sm:text-[13.5px] font-extrabold leading-tight">
                        ¿2 cupos mañana?
                      </p>
                      <p className="text-[11px] font-semibold text-[#065F46] mt-0.5">
                        ¿Aceptan Yape?
                      </p>
                    </motion.div>
                  )}

                  {chapter === 1 && (
                    <motion.div
                      key="card-bot"
                      initial={{ opacity: 0, y: 14, scale: 0.9, rotateX: 12 }}
                      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                      exit={{ opacity: 0, y: -10, scale: 0.92 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                      className="bg-white/95 backdrop-blur-md border border-white text-[#14172B] rounded-2xl px-4 py-2.5 shadow-[0_16px_34px_rgba(0,0,0,0.3)] text-center"
                    >
                      <p className="text-[12.5px] sm:text-[13.5px] font-extrabold leading-tight">
                        ¡Sí! 2 cupos · S/ 300
                      </p>
                      <p className="text-[11px] font-bold text-[#008F63] mt-0.5 inline-flex items-center gap-1">
                        <Zap className="w-3 h-3 text-[#D97706]" />
                        Responde en 8 seg
                      </p>
                    </motion.div>
                  )}

                  {chapter === 2 && (
                    <motion.div
                      key="card-ticket"
                      initial={{ opacity: 0, y: 16, scale: 0.85, rotateY: -12 }}
                      animate={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
                      exit={{ opacity: 0, y: -10, scale: 0.92 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className="bg-gradient-to-br from-[#10B981] to-[#059669] text-white border border-[#A7F3D0]/80 rounded-2xl px-4 py-3 shadow-[0_18px_38px_rgba(16,185,129,0.45)] flex items-center gap-3"
                    >
                      <span className="w-9 h-9 rounded-full bg-white text-[#059669] flex items-center justify-center shrink-0 shadow-sm">
                        <Check className="w-5 h-5 stroke-[3]" />
                      </span>
                      <div>
                        <p className="text-[13px] sm:text-[14px] font-extrabold leading-tight">
                          #ATQ-409 · Pagado
                        </p>
                        <p className="text-[11px] font-semibold text-[#ECFDF5] tabular-nums">
                          +S/ 300 · Cupos 2 → 0
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            /* === MORNING SCENE (2.5D Happy Carmen + 3D Floating Morning Card) === */
            <motion.div
              key="morning-stage"
              initial={{ opacity: 0.25, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25, scale: 0.985 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-[#ECFDF5] sm:bg-transparent"
            >
              <svg
                viewBox="0 0 560 276"
                className="w-full h-auto block"
                role="img"
                aria-label={current.caption}
              >
                <defs>
                  <linearGradient id="morningSky3D" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FEF3C7" />
                    <stop offset="50%" stopColor="#FAF9F6" />
                    <stop offset="100%" stopColor="#ECFDF5" />
                  </linearGradient>
                  <radialGradient id="sun3D" cx="0.35" cy="0.35" r="0.65">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="65%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </radialGradient>
                  <radialGradient id="skin3DMorning" cx="0.38" cy="0.32" r="0.7">
                    <stop offset="0%" stopColor="#FFE1C6" />
                    <stop offset="65%" stopColor="#F2BE96" />
                    <stop offset="100%" stopColor="#D6946B" />
                  </radialGradient>
                  <linearGradient id="hair3DMorning" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3B4275" />
                    <stop offset="100%" stopColor="#161933" />
                  </linearGradient>
                  <linearGradient id="indigoMorning" x1="0" y1="0" x2="0.3" y2="1">
                    <stop offset="0%" stopColor="#818CF8" />
                    <stop offset="55%" stopColor="#4648E5" />
                    <stop offset="100%" stopColor="#312E81" />
                  </linearGradient>
                  <filter id="morningShadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#14172B" floodOpacity="0.16" />
                  </filter>
                </defs>

                <rect width="560" height="276" fill="url(#morningSky3D)" />

                {/* Layered Cusco Hills */}
                <path d="M0 225 Q130 168 275 212 T560 198 V276 H0 Z" fill="#D1FAE5" opacity="0.8" />
                <path d="M0 245 Q195 206 385 234 T560 224 V276 H0 Z" fill="#A7F3D0" opacity="0.7" />

                {/* Rotating 3D Morning Sun */}
                <g transform="translate(74, 56)">
                  <motion.g
                    animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  >
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                      <line
                        key={deg}
                        x1="0"
                        y1="-33"
                        x2="0"
                        y2="-40"
                        stroke="#FBBF24"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        transform={`rotate(${deg})`}
                      />
                    ))}
                  </motion.g>
                  <circle cx="0" cy="0" r="24" fill="url(#sun3D)" />
                </g>

                {/* === 2.5D HAPPY AWAKE CARMEN WITH STEAMING COFFEE === */}
                <ellipse cx="166" cy="242" rx="44" ry="8" fill="#10B981" opacity="0.22" />
                <motion.g
                  filter="url(#morningShadow)"
                  initial={{ y: 12, opacity: 0 }}
                  animate={
                    prefersReducedMotion
                      ? { y: 0, opacity: 1 }
                      : { y: [0, -4, 0], opacity: 1 }
                  }
                  transition={{
                    opacity: { duration: 0.35 },
                    y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                  }}
                >
                  <circle cx="166" cy="112" r="30" fill="url(#hair3DMorning)" />
                  <rect x="132" y="138" width="68" height="96" rx="26" fill="url(#indigoMorning)" />
                  <path d="M154 138L166 164L178 138Z" fill="#EEF2FF" />

                  <circle cx="166" cy="110" r="24" fill="url(#skin3DMorning)" />
                  <path d="M142 102C148 84 186 84 190 104C178 94 154 94 142 102Z" fill="url(#hair3DMorning)" />
                  <circle cx="158" cy="110" r="2.6" fill="#14172B" />
                  <circle cx="174" cy="110" r="2.6" fill="#14172B" />
                  <path
                    d="M157 119Q166 128 175 119"
                    stroke="#8B4513"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="151" cy="116" r="3.6" fill="#FB7185" opacity="0.45" />
                  <circle cx="181" cy="116" r="3.6" fill="#FB7185" opacity="0.45" />

                  {/* Coffee Mug + Rising Steam */}
                  <path d="M134 156L106 172" stroke="#4648E5" strokeWidth="13" strokeLinecap="round" />
                  <rect x="84" y="156" width="26" height="28" rx="7" fill="#FFFFFF" stroke="#E2DFD7" strokeWidth="2" />
                  <path d="M110 162C117 162 117 176 110 176" stroke="#FFFFFF" strokeWidth="3.5" fill="none" />
                  <path
                    d="M92 150Q88 142 94 134"
                    stroke="#D97706"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                    className="anim-steam"
                  />
                  <path
                    d="M101 150Q105 142 99 134"
                    stroke="#D97706"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                    className="anim-steam"
                    style={{ animationDelay: '0.6s' }}
                  />

                  {/* Phone in Right Hand */}
                  <path d="M198 156L224 166" stroke="#4648E5" strokeWidth="13" strokeLinecap="round" />
                  <rect x="222" y="142" width="26" height="44" rx="7" fill="#14172B" />
                  <rect x="226" y="147" width="18" height="34" rx="4" fill="#10B981" />
                  <path
                    d="M230 164L234 168L240 160"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </motion.g>
              </svg>

              {/* Floating 3D Morning Result Card */}
              <motion.div
                initial={{ opacity: 0, x: 24, scale: 0.92, rotateY: 10 }}
                animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
                transition={{ type: 'spring', stiffness: 240, damping: 20, delay: 0.08 }}
                style={{ transform: 'translateZ(30px)' }}
                className="pointer-events-none relative sm:absolute sm:right-5 sm:top-1/2 sm:-translate-y-1/2 mx-3 mb-3 sm:m-0 w-auto sm:w-[50%] sm:max-w-[242px] bg-white/95 backdrop-blur-md border border-[#EAE8E3] rounded-[18px] sm:rounded-[20px] p-3 sm:p-4 shadow-[0_12px_28px_rgba(20,23,43,0.10)] sm:shadow-[0_18px_40px_rgba(20,23,43,0.14)] space-y-2.5"
              >
                <p className="text-[11px] sm:text-[12px] font-bold text-[#5B6073]">
                  ☀️ Buenos días, Carmen
                </p>

                <div className="bg-[#ECFDF5] border border-[#10B981] rounded-xl p-2 sm:p-2.5 flex items-center gap-2">
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#10B981] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] sm:text-[13px] font-extrabold text-[#14172B] whitespace-nowrap">
                      #ATQ-409 · +S/ 300
                    </p>
                    <p className="text-[10.5px] sm:text-[10.5px] font-bold text-[#008F63] whitespace-nowrap">
                      Valle Sagrado · 2 cupos
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-center">
                  <span className="py-1.5 px-1 rounded-lg bg-[#EEF2FF] text-[#4648E5] text-[10.5px] sm:text-[11px] font-extrabold tabular-nums whitespace-nowrap">
                    Cupos: 2 → 0
                  </span>
                  <span className="py-1.5 px-1 rounded-lg bg-[#14172B] text-[#6EE7B7] text-[10.5px] sm:text-[11px] font-extrabold whitespace-nowrap">
                    0% sobreventa
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center sm:items-end sm:pb-3 bg-[#14172B]/15 sm:bg-transparent pointer-events-none">
            <button
              type="button"
              onClick={() => {
                setPlaying(true);
                setTick((t) => t + 1);
              }}
              className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4648E5] hover:bg-[#3739C8] text-white text-[12.5px] font-bold shadow-[0_10px_24px_rgba(20,23,43,0.35)] border border-white/25 transition-transform hover:scale-105 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Reproducir historia</span>
            </button>
          </div>
        )}
      </motion.div>

      {/* Bottom Caption + Quick Status Pills */}
      <div className="px-4 py-3.5 bg-white border-t border-[#EAE8E3] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <AnimatePresence mode="wait">
          <motion.p
            key={`cap-${chapter}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="text-[13.5px] font-bold text-[#14172B]"
          >
            {current.caption}
          </motion.p>
        </AnimatePresence>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold tabular-nums ${
              sold
                ? 'bg-[#EEF2FF] text-[#4648E5]'
                : 'bg-[#FEF3C7] text-[#B45309]'
            }`}
          >
            {sold ? <Ticket className="w-3 h-3" /> : <Zap className="w-3 h-3" />}
            Cupos: {displayCupos}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF9F6] border border-[#EAE8E3] text-[11px] font-bold text-[#14172B]">
            <Lock className="w-3 h-3 text-[#008F63]" />
            Neto oculto
          </span>
          {sold && (
            <motion.span
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#008F63] text-[11px] font-bold"
            >
              <Sparkles className="w-3 h-3" />
              +S/ 300
            </motion.span>
          )}
        </div>
      </div>
    </div>
  );
};

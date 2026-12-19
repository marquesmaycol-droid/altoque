import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { BellOff, Check, Moon, Pause, Play, Sun } from 'lucide-react';

interface HeroStorylineProps {
  initialCupos?: number;
}

// 6-phase seamless loop (~6.6s total)
const PHASE_DURATIONS_MS = [1000, 1200, 1050, 1300, 1450, 550] as const;

const PHASE_META = [
  { label: 'Modo descanso', time: '02:18 a. m.', morning: false },
  { label: 'Pregunta', time: '02:18 a. m.', morning: false },
  { label: 'Responde', time: '02:18 a. m.', morning: false },
  { label: 'Yape + Cierre', time: '02:19 a. m.', morning: false },
  { label: '8:00 a. m.', time: '08:00 a. m.', morning: true },
];

export const HeroStoryline: React.FC<HeroStorylineProps> = ({ initialCupos = 2 }) => {
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  // Subtle studio 3D tilt on pointer hover
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 22 });
  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);

  useEffect(() => {
    if (!playing) return;
    const duration = PHASE_DURATIONS_MS[phase] ?? 1000;
    const timeout = setTimeout(() => {
      setPhase((prev) => (prev + 1) % PHASE_DURATIONS_MS.length);
    }, duration);
    return () => clearTimeout(timeout);
  }, [phase, playing]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleJumpPhase = (idx: number) => {
    setPlaying(false);
    setPhase(idx);
  };

  const isFadingOut = phase === 5;
  const isMorning = phase === 4;
  const showQuestion = phase === 1 || phase === 2;
  const showTypingArc = phase === 2;
  const showYapeAndConfirm = phase === 3;
  const displayCupos = phase >= 3 && !isFadingOut ? 0 : initialCupos;
  const currentMeta = PHASE_META[Math.min(phase, 4)] ?? PHASE_META[0];

  return (
    <div
      className="relative w-full rounded-[28px] overflow-hidden border transition-colors duration-500 select-none"
      style={{
        borderColor: isMorning ? '#EAE8E3' : '#1E2A4F',
        background: isMorning
          ? 'radial-gradient(110% 95% at 25% 15%, #FEF3C7 0%, #FAF9F6 55%, #ECFDF5 100%)'
          : 'radial-gradient(110% 95% at 50% 18%, #152147 0%, #0C142D 55%, #080E21 100%)',
        boxShadow: isMorning
          ? '0 24px 60px rgba(20, 23, 43, 0.12)'
          : '0 28px 70px rgba(7, 12, 28, 0.42)',
        perspective: 1200,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      role="region"
      aria-label="Historia animada 3D de venta automática"
    >
      {/* Top Discreet Studio Header */}
      <div className="relative z-30 px-3.5 sm:px-5 pt-3.5 sm:pt-4 flex items-center justify-between gap-2">
        <div
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] sm:text-[12px] font-semibold backdrop-blur-md transition-colors ${
            isMorning
              ? 'border-[#FDE68A] text-[#92400E] bg-white/80'
              : 'border-white/12 text-[#E2E8F8]'
          }`}
          style={
            isMorning
              ? undefined
              : {
                  background: 'rgba(255, 255, 255, 0.06)',
                  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.14)',
                }
          }
        >
          {isMorning ? (
            <Sun className="w-3.5 h-3.5 text-[#D97706]" />
          ) : (
            <Moon className="w-3.5 h-3.5 text-[#FCD34D]" />
          )}
          <span className="tabular-nums">{currentMeta.time}</span>
          <span className={isMorning ? 'text-[#92400E]/40' : 'text-white/35'}>·</span>
          <span>{currentMeta.label}</span>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pausar animación' : 'Reproducir animación'}
          className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md ${
            isMorning
              ? 'border-[#EAE8E3] bg-white/80 text-[#14172B] hover:bg-white'
              : 'border-white/12 text-white/80 hover:text-white hover:bg-white/10'
          }`}
          style={isMorning ? undefined : { background: 'rgba(255, 255, 255, 0.06)' }}
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
        </button>
      </div>

      {/* Main 3D Clay Studio Stage */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: stageRotateX,
                rotateY: stageRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative min-h-[320px] sm:min-h-[365px] w-full flex items-center justify-center px-2 sm:px-4 pb-8 pt-2"
      >
        <AnimatePresence mode="wait">
          {!isMorning ? (
            /* === NIGHT SCENES (Phases 0, 1, 2, 3) === */
            <motion.div
              key="night-story"
              initial={{ opacity: 0.2, scale: 0.985 }}
              animate={{ opacity: isFadingOut ? 0.25 : 1, scale: 1 }}
              exit={{ opacity: 0.2, scale: 0.985 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="relative w-full"
            >
              <svg
                viewBox="0 0 560 300"
                className="w-full h-auto block"
                role="img"
                aria-label="Carmen descansa mientras altoque atiende al turista y cierra la reserva con Yape"
              >
                <defs>
                  {/* 3D Clay Shading Gradients */}
                  <radialGradient id="claySkin" cx="36%" cy="30%" r="72%">
                    <stop offset="0%" stopColor="#FFE4CC" />
                    <stop offset="62%" stopColor="#F2BE96" />
                    <stop offset="100%" stopColor="#D18E65" />
                  </radialGradient>
                  <radialGradient id="clayHair" cx="35%" cy="25%" r="75%">
                    <stop offset="0%" stopColor="#434B82" />
                    <stop offset="65%" stopColor="#23294F" />
                    <stop offset="100%" stopColor="#131630" />
                  </radialGradient>
                  <linearGradient id="clayIndigo" x1="0" y1="0" x2="0.3" y2="1">
                    <stop offset="0%" stopColor="#818CF8" />
                    <stop offset="52%" stopColor="#4F46E5" />
                    <stop offset="100%" stopColor="#2E2A72" />
                  </linearGradient>
                  <linearGradient id="clayEmerald" x1="0" y1="0" x2="0.4" y2="1">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="55%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#047857" />
                  </linearGradient>
                  <linearGradient id="clayCoral" x1="0" y1="0" x2="0.4" y2="1">
                    <stop offset="0%" stopColor="#FDA4AF" />
                    <stop offset="50%" stopColor="#F43F5E" />
                    <stop offset="100%" stopColor="#9F1239" />
                  </linearGradient>
                  <linearGradient id="clayAmber" x1="0" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="55%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#B45309" />
                  </linearGradient>
                  <radialGradient id="clayMoon" cx="32%" cy="26%" r="74%">
                    <stop offset="0%" stopColor="#FFF4B8" />
                    <stop offset="50%" stopColor="#FCD34D" />
                    <stop offset="100%" stopColor="#CA8A04" />
                  </radialGradient>
                  <linearGradient id="clayPhoneBody" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2B396B" />
                    <stop offset="55%" stopColor="#1B254A" />
                    <stop offset="100%" stopColor="#101733" />
                  </linearGradient>
                  <linearGradient id="clayArcPulse" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.1" />
                    <stop offset="50%" stopColor="#34D399" stopOpacity="1" />
                    <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.2" />
                  </linearGradient>
                  <filter id="clayShadow" x="-25%" y="-25%" width="150%" height="150%">
                    <feDropShadow dx="0" dy="10" stdDeviation="7" floodColor="#040816" floodOpacity="0.52" />
                  </filter>
                </defs>

                {/* Subtle Studio Floor Contact Shadows */}
                <ellipse cx="96" cy="248" rx="74" ry="12" fill="#040816" opacity="0.55" />
                <ellipse cx="280" cy="256" rx="64" ry="10" fill="#040816" opacity="0.6" />
                <ellipse cx="468" cy="248" rx="46" ry="9" fill="#040816" opacity="0.52" />

                {/* === LEFT TOP: 3D CLAY CRESCENT MOON + MUTED BELL + FLOATING "Z" === */}
                <motion.g
                  filter="url(#clayShadow)"
                  animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <path
                    d="M64 26C48 28 36 42 36 58C36 74 50 84 66 82C73 81 79 78 83 73C72 75 61 68 58 57C55 46 59 34 64 26Z"
                    fill="url(#clayMoon)"
                  />
                  <path
                    d="M53 35C46 40 42 49 42 58"
                    fill="none"
                    stroke="#FFFBEB"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                  {/* Floating Zzz */}
                  {!prefersReducedMotion && (
                    <>
                      <motion.text
                        x="86"
                        y="56"
                        fill="#FDE68A"
                        fontSize="13"
                        fontWeight="800"
                        animate={{ y: [0, -18], x: [0, 6], opacity: [0, 0.9, 0] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
                      >
                        Z
                      </motion.text>
                      <motion.text
                        x="98"
                        y="46"
                        fill="#FEF08A"
                        fontSize="10"
                        fontWeight="800"
                        animate={{ y: [0, -16], x: [0, 5], opacity: [0, 0.85, 0] }}
                        transition={{ duration: 2.6, delay: 0.9, repeat: Infinity, ease: 'easeOut' }}
                      >
                        z
                      </motion.text>
                    </>
                  )}
                </motion.g>

                {/* === LEFT: 3D CLAY CARMEN SLEEPING PEACEFULLY === */}
                <g filter="url(#clayShadow)">
                  {/* 3D Clay Bed */}
                  <rect x="20" y="160" width="14" height="84" rx="7" fill="url(#clayIndigo)" />
                  <rect x="20" y="218" width="150" height="26" rx="11" fill="#1F2456" />
                  <rect x="32" y="202" width="138" height="20" rx="9" fill="#E2E8F8" />
                  {/* Sculpted Puffed Pillow */}
                  <rect x="32" y="178" width="46" height="24" rx="12" fill="#FFFFFF" />
                  <path d="M38 183H72" stroke="#E2E8F8" strokeWidth="2.5" strokeLinecap="round" />

                  {/* Carmen's 3D Clay Head */}
                  <circle cx="55" cy="173" r="18" fill="url(#clayHair)" />
                  <circle cx="59" cy="176" r="14.5" fill="url(#claySkin)" />
                  <path d="M45 170C50 160 64 160 71 168C64 166 52 167 45 170Z" fill="url(#clayHair)" />
                  <path
                    d="M54 177Q58 180 62 177"
                    stroke="#1B1F3B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Breathing 3D Clay Quilt */}
                  <motion.g
                    style={{ transformOrigin: '122px 222px' }}
                    animate={prefersReducedMotion ? undefined : { scaleY: [1, 1.045, 1] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <path
                      d="M72 184C90 177 148 179 168 194V222H70V190C70 187 71 185 72 184Z"
                      fill="url(#clayIndigo)"
                    />
                    <path d="M72 184H88V222H70V190Z" fill="#A5B4FC" />
                  </motion.g>
                </g>

                {/* === CLEAN DOTTED ARC + TRAVELING LIGHT PULSE (Phase 2) === */}
                {showTypingArc && (
                  <g>
                    <path
                      d="M 418 156 Q 368 118 326 144"
                      fill="none"
                      stroke="rgba(167, 243, 208, 0.28)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="4 7"
                    />
                    <motion.path
                      d="M 418 156 Q 368 118 326 144"
                      fill="none"
                      stroke="url(#clayArcPulse)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0.25, pathOffset: 0 }}
                      animate={{ pathOffset: [0, 0.85] }}
                      transition={{ duration: 0.85, ease: 'easeInOut' }}
                    />
                  </g>
                )}

                {/* === CENTER: 3D MATTE SMARTPHONE (3/4 Perspective) === */}
                <motion.g
                  filter="url(#clayShadow)"
                  animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                  transform="translate(216, 48) rotate(-2)"
                >
                  {/* 3D Extruded Phone Edge */}
                  <rect x="6" y="4" width="124" height="202" rx="28" fill="#0D142C" />
                  {/* Matte Clay Frame */}
                  <rect
                    x="0"
                    y="0"
                    width="124"
                    height="202"
                    rx="28"
                    fill="url(#clayPhoneBody)"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.5"
                  />
                  {/* Frosted Screen */}
                  <rect x="8" y="8" width="108" height="186" rx="22" fill="#0C1329" />
                  {/* Dynamic Notch */}
                  <rect x="44" y="14" width="36" height="6" rx="3" fill="#060A17" />

                  {/* Tour Stock Pill Inside Phone */}
                  <rect
                    x="16"
                    y="32"
                    width="92"
                    height="28"
                    rx="10"
                    fill="rgba(255,255,255,0.06)"
                    stroke="rgba(255,255,255,0.1)"
                  />
                  <text x="23" y="49" fill="#CBD5F5" fontSize="8.5" fontWeight="700">
                    Valle Sagrado
                  </text>
                  <rect
                    x="74"
                    y="38"
                    width="30"
                    height="15"
                    rx="5"
                    fill={phase >= 3 && !isFadingOut ? 'rgba(16,185,129,0.22)' : 'rgba(252,211,77,0.18)'}
                  />
                  <text
                    x="89"
                    y="48"
                    textAnchor="middle"
                    fill={phase >= 3 && !isFadingOut ? '#6EE7B7' : '#FDE68A'}
                    fontSize="8"
                    fontWeight="800"
                  >
                    {displayCupos} cup.
                  </text>

                  {/* Phone Screen Live State */}
                  {phase === 2 && (
                    <g>
                      <rect
                        x="16"
                        y="76"
                        width="74"
                        height="26"
                        rx="11"
                        fill="rgba(255,255,255,0.1)"
                        stroke="rgba(255,255,255,0.14)"
                      />
                      <text x="26" y="92" fill="#A7F3D0" fontSize="9" fontWeight="700">
                        escribiendo...
                      </text>
                    </g>
                  )}

                  {phase >= 3 && !isFadingOut && (
                    <g>
                      <rect
                        x="16"
                        y="74"
                        width="92"
                        height="44"
                        rx="12"
                        fill="rgba(16,185,129,0.22)"
                        stroke="rgba(52,211,153,0.45)"
                      />
                      <text x="25" y="92" fill="#FFFFFF" fontSize="9.5" fontWeight="800">
                        ✓ #ATQ-409
                      </text>
                      <text x="25" y="106" fill="#A7F3D0" fontSize="8.5" fontWeight="700">
                        Pagado · S/ 300
                      </text>
                    </g>
                  )}

                  {/* Home Indicator */}
                  <rect x="44" y="182" width="36" height="3" rx="1.5" fill="rgba(255,255,255,0.22)" />
                </motion.g>

                {/* === RIGHT: 3D CLAY TOURIST CHARACTER WITH BACKPACK & PHONE === */}
                <motion.g
                  filter="url(#clayShadow)"
                  animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {/* 3D Clay Backpack */}
                  <rect x="480" y="148" width="28" height="58" rx="13" fill="url(#clayCoral)" />
                  <rect x="487" y="158" width="14" height="16" rx="5" fill="#FDA4AF" opacity="0.65" />

                  {/* Legs */}
                  <rect x="448" y="206" width="14" height="36" rx="7" fill="#334155" />
                  <rect x="468" y="206" width="14" height="36" rx="7" fill="#1E293B" />

                  {/* 3D Clay Jacket */}
                  <rect x="440" y="144" width="48" height="68" rx="20" fill="url(#clayEmerald)" />
                  <path d="M460 144V208" stroke="#065F46" strokeWidth="2.5" opacity="0.5" />

                  {/* 3D Clay Head & Cap */}
                  <circle cx="464" cy="118" r="22" fill="url(#claySkin)" />
                  <path d="M442 114C442 98 486 98 486 114Z" fill="url(#clayAmber)" />
                  <rect x="429" y="110" width="27" height="6.5" rx="3.2" fill="#D97706" />
                  <circle cx="455" cy="120" r="2.3" fill="#14172B" />
                  <circle cx="468" cy="120" r="2.3" fill="#14172B" />
                  <path
                    d={phase >= 3 ? 'M454 128Q462 135 470 128' : 'M456 128Q461 132 467 128'}
                    stroke="#8B4513"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Arm + 3D Phone */}
                  <path d="M444 158L422 172" stroke="#10B981" strokeWidth="12" strokeLinecap="round" />
                  <rect
                    x="398"
                    y="150"
                    width="26"
                    height="44"
                    rx="7"
                    fill="#111834"
                    stroke="#64748B"
                    strokeWidth="1.8"
                  />
                  <rect x="402" y="155" width="18" height="32" rx="4" fill="#ECFDF5" />
                  <rect x="405" y="161" width="12" height="6" rx="2.5" fill="#10B981" />
                </motion.g>
              </svg>

              {/* Muted Bell Floating Clay Badge near Moon */}
              <div
                className="pointer-events-none absolute top-11 sm:top-13 left-11 sm:left-15 w-6 h-6 sm:w-7 sm:h-7 rounded-xl flex items-center justify-center text-[#FDE68A]"
                style={{
                  background: 'linear-gradient(145deg, #273566, #162044)',
                  boxShadow:
                    '0 8px 16px rgba(4, 8, 22, 0.55), inset 0 1.5px 2px rgba(255, 255, 255, 0.22)',
                }}
              >
                <BellOff className="w-3.5 h-3.5" />
              </div>

              {/* === FOREGROUND 3D GLASS/CLAY CARDS === */}
              {/* 1. Tourist Question Bubble (Top Right) */}
              <AnimatePresence>
                {showQuestion && (
                  <motion.div
                    key="story-question"
                    initial={{ opacity: 0, y: 14, scale: 0.88 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className="pointer-events-none absolute top-2 sm:top-4 right-3 sm:right-6 z-20 max-w-[175px] sm:max-w-[230px]"
                    style={{ transform: 'translateZ(34px)' }}
                  >
                    <div
                      className="rounded-[20px] rounded-bl-[6px] px-3.5 py-2.5 sm:px-4 sm:py-3 border border-white/50 text-[#14172B]"
                      style={{
                        background: 'linear-gradient(155deg, #FFFFFF 0%, #EDFDF5 100%)',
                        boxShadow:
                          '0 16px 32px rgba(4, 8, 22, 0.48), inset 0 2px 3px rgba(255, 255, 255, 0.95)',
                      }}
                    >
                      <p className="text-[11.5px] sm:text-[13px] font-extrabold leading-snug">
                        ¿2 cupos mañana? ¿Aceptan Yape?
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 2. Purple 3D Clay Yape Badge + Emerald Confirmation Pill (Phase 3) */}
              <AnimatePresence>
                {showYapeAndConfirm && (
                  <>
                    <motion.div
                      key="story-yape"
                      initial={{ opacity: 0, y: 14, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.9 }}
                      transition={{ type: 'spring', stiffness: 270, damping: 21 }}
                      className="pointer-events-none absolute bottom-3 left-3 sm:left-6 z-20"
                      style={{ transform: 'translateZ(40px)' }}
                    >
                      <div
                        className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-[20px] text-white border border-[#C4B5FD]/35"
                        style={{
                          background: 'linear-gradient(145deg, #9333EA 0%, #7C3AED 55%, #5B21B6 100%)',
                          boxShadow:
                            '0 14px 28px rgba(109, 40, 217, 0.45), inset 0 2px 3px rgba(255, 255, 255, 0.4)',
                        }}
                      >
                        <span
                          className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center shrink-0"
                          style={{
                            background: 'linear-gradient(145deg, #34D399 0%, #059669 100%)',
                          }}
                        >
                          <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3] text-white" />
                        </span>
                        <div className="leading-tight">
                          <p className="font-display font-extrabold text-[12.5px] sm:text-[14px]">
                            Yape
                          </p>
                          <p className="text-[9.5px] sm:text-[10.5px] font-semibold text-[#E9D5FF] tabular-nums">
                            S/ 300 validado
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      key="story-confirmed"
                      initial={{ opacity: 0, scale: 0.85, y: 14 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 8 }}
                      transition={{ type: 'spring', stiffness: 250, damping: 20, delay: 0.1 }}
                      className="pointer-events-none absolute bottom-3 right-3 sm:right-6 z-30"
                      style={{ transform: 'translateZ(46px)' }}
                    >
                      <div
                        className="inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full text-white border border-[#A7F3D0]/45"
                        style={{
                          background: 'linear-gradient(145deg, #34D399 0%, #10B981 50%, #059669 100%)',
                          boxShadow:
                            '0 16px 32px rgba(16, 185, 129, 0.42), inset 0 2px 3px rgba(255, 255, 255, 0.45)',
                        }}
                      >
                        <span className="w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-full bg-white text-[#059669] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3.2]" />
                        </span>
                        <span className="font-display font-extrabold text-[11.5px] sm:text-[13px] whitespace-nowrap">
                          Reserva confirmada
                        </span>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* === MORNING SCENE (Phase 4: 08:00 a.m. Happy 3D Clay Carmen + Result Card) === */
            <motion.div
              key="morning-story"
              initial={{ opacity: 0.2, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2, scale: 0.985 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="relative w-full"
            >
              <svg
                viewBox="0 0 560 300"
                className="w-full h-auto block"
                role="img"
                aria-label="8:00 a.m. Carmen despierta feliz con su café y su reserva confirmada"
              >
                <defs>
                  <radialGradient id="claySun" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="65%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </radialGradient>
                  <radialGradient id="claySkinAm" cx="36%" cy="30%" r="72%">
                    <stop offset="0%" stopColor="#FFE4CC" />
                    <stop offset="62%" stopColor="#F2BE96" />
                    <stop offset="100%" stopColor="#D18E65" />
                  </radialGradient>
                  <radialGradient id="clayHairAm" cx="35%" cy="25%" r="75%">
                    <stop offset="0%" stopColor="#434B82" />
                    <stop offset="65%" stopColor="#23294F" />
                    <stop offset="100%" stopColor="#131630" />
                  </radialGradient>
                  <linearGradient id="clayIndigoAm" x1="0" y1="0" x2="0.3" y2="1">
                    <stop offset="0%" stopColor="#818CF8" />
                    <stop offset="52%" stopColor="#4F46E5" />
                    <stop offset="100%" stopColor="#2E2A72" />
                  </linearGradient>
                  <filter id="morningClayShadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="10" stdDeviation="7" floodColor="#14172B" floodOpacity="0.16" />
                  </filter>
                </defs>

                {/* Soft Studio Floor Shadow */}
                <ellipse cx="170" cy="258" rx="54" ry="10" fill="#10B981" opacity="0.2" />

                {/* 3D Clay Sun */}
                <motion.circle
                  cx="72"
                  cy="52"
                  r="24"
                  fill="url(#claySun)"
                  filter="url(#morningClayShadow)"
                  animate={prefersReducedMotion ? undefined : { scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* 3D Clay Happy Carmen with Coffee Mug */}
                <motion.g
                  filter="url(#morningClayShadow)"
                  initial={{ y: 12, opacity: 0 }}
                  animate={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: [0, -4, 0], opacity: 1 }}
                  transition={{
                    opacity: { duration: 0.35 },
                    y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                  }}
                >
                  <circle cx="170" cy="122" r="30" fill="url(#clayHairAm)" />
                  <rect x="136" y="148" width="68" height="100" rx="28" fill="url(#clayIndigoAm)" />
                  <path d="M158 148L170 174L182 148Z" fill="#EEF2FF" />

                  <circle cx="170" cy="120" r="24" fill="url(#claySkinAm)" />
                  <path d="M146 112C152 94 190 94 194 114C182 104 158 104 146 112Z" fill="url(#clayHairAm)" />
                  <circle cx="162" cy="120" r="2.6" fill="#14172B" />
                  <circle cx="178" cy="120" r="2.6" fill="#14172B" />
                  <path
                    d="M161 129Q170 138 179 129"
                    stroke="#8B4513"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Coffee Mug + Steam */}
                  <path d="M138 166L110 182" stroke="#4648E5" strokeWidth="13" strokeLinecap="round" />
                  <rect x="88" y="166" width="26" height="28" rx="8" fill="#FFFFFF" stroke="#E2DFD7" strokeWidth="2" />
                  <path d="M114 172C121 172 121 186 114 186" stroke="#FFFFFF" strokeWidth="3.5" fill="none" />
                  <path
                    d="M96 160Q92 152 98 144"
                    stroke="#D97706"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                    className="anim-steam"
                  />
                  <path
                    d="M105 160Q109 152 103 144"
                    stroke="#D97706"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                    className="anim-steam"
                    style={{ animationDelay: '0.6s' }}
                  />

                  {/* Phone in Hand */}
                  <path d="M202 166L228 176" stroke="#4648E5" strokeWidth="13" strokeLinecap="round" />
                  <rect x="226" y="152" width="26" height="44" rx="7" fill="#14172B" />
                  <rect x="230" y="157" width="18" height="34" rx="4" fill="#10B981" />
                  <path
                    d="M234 174L238 178L244 170"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </motion.g>
              </svg>

              {/* Floating 3D Morning Clay Card */}
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 240, damping: 20, delay: 0.08 }}
                style={{
                  transform: 'translateZ(34px)',
                  boxShadow:
                    '0 20px 44px rgba(20, 23, 43, 0.14), inset 0 2px 3px rgba(255, 255, 255, 0.95)',
                }}
                className="pointer-events-none absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-[51%] max-w-[242px] bg-white/95 backdrop-blur-md border border-[#EAE8E3] rounded-[22px] p-3.5 sm:p-4 space-y-2.5"
              >
                <p className="text-[11px] sm:text-[12px] font-bold text-[#5B6073]">
                  ☀️ Buenos días, Carmen
                </p>

                <div className="bg-[#ECFDF5] border border-[#10B981] rounded-2xl p-2.5 flex items-center gap-2">
                  <span className="w-6.5 h-6.5 sm:w-7 sm:h-7 rounded-full bg-[#10B981] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11.5px] sm:text-[13px] font-extrabold text-[#14172B] truncate">
                      #ATQ-409 · +S/ 300
                    </p>
                    <p className="text-[9.5px] sm:text-[10.5px] font-bold text-[#008F63] truncate">
                      Valle Sagrado · 2 cupos
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-center">
                  <span className="py-1.5 px-1 rounded-xl bg-[#EEF2FF] text-[#4648E5] text-[10px] sm:text-[11px] font-extrabold tabular-nums">
                    Cupos: 2 → 0
                  </span>
                  <span className="py-1.5 px-1 rounded-xl bg-[#14172B] text-[#6EE7B7] text-[10px] sm:text-[11px] font-extrabold">
                    0% sobreventa
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Bottom Minimal Interactive Timeline Dots */}
      <div className="relative z-30 px-4 pb-3.5 flex items-center justify-center gap-2">
        {PHASE_META.map((item, idx) => {
          const active = Math.min(phase, 4) === idx && !isFadingOut;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => handleJumpPhase(idx)}
              aria-label={item.label}
              title={item.label}
              className="group py-1 cursor-pointer focus:outline-none"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  active
                    ? isMorning
                      ? 'w-7 bg-[#4648E5]'
                      : 'w-7 bg-[#34D399]'
                    : idx < phase && !isFadingOut
                    ? isMorning
                      ? 'w-2.5 bg-[#14172B]/35'
                      : 'w-2.5 bg-white/45'
                    : isMorning
                    ? 'w-2 bg-[#14172B]/15'
                    : 'w-2 bg-white/20 group-hover:bg-white/40'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

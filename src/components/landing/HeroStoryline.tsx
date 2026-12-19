import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { BellOff, Check, Pause, Play } from 'lucide-react';

interface HeroStorylineProps {
  initialCupos?: number;
}

// 6-phase seamless loop totaling ~5.85 seconds
const PHASE_DURATIONS_MS = [900, 1100, 1000, 1000, 1250, 600] as const;

const PHASE_LABELS = [
  'Modo descanso',
  'Pregunta',
  'Responde',
  'Yape',
  'Confirmado',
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
  const showQuestion = phase >= 1 && !isFadingOut;
  const showTypingArc = phase === 2;
  const showYape = phase >= 3 && !isFadingOut;
  const showConfirmed = phase >= 4 && !isFadingOut;
  const displayCupos = showConfirmed ? 0 : initialCupos;

  return (
    <div
      className="relative w-full rounded-[28px] overflow-hidden border border-[#1E2A4F] shadow-[0_28px_70px_rgba(7,12,28,0.42)] select-none"
      style={{
        background:
          'radial-gradient(110% 95% at 50% 18%, #152147 0%, #0C142D 55%, #080E21 100%)',
        perspective: 1200,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      role="region"
      aria-label="Animación de venta automática en modo descanso"
    >
      {/* Top Discreet Studio Header */}
      <div className="relative z-30 px-3.5 sm:px-5 pt-3.5 sm:pt-4 flex items-center justify-between gap-2">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/12 text-[11px] sm:text-[12px] font-semibold text-[#E2E8F8] backdrop-blur-md"
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.14)',
          }}
        >
          <span className="w-2 h-2 rounded-full bg-[#FCD34D]" />
          <span className="tabular-nums">02:18 a. m.</span>
          <span className="text-white/35">·</span>
          <span className="text-[#CBD5F5]">Modo descanso</span>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pausar animación' : 'Reproducir animación'}
          className="w-8 h-8 rounded-full border border-white/12 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer backdrop-blur-md"
          style={{ background: 'rgba(255, 255, 255, 0.06)' }}
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
        </button>
      </div>

      {/* Main 3D Clay Studio Canvas (16:10 / responsive) */}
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
        className="relative min-h-[330px] sm:min-h-[372px] w-full flex items-center justify-center px-3 sm:px-6 pb-10 pt-4"
      >
        {/* === 1. CLEAN DOTTED ARC + TRAVELING LIGHT PULSE (Phase 2) === */}
        <svg
          viewBox="0 0 560 320"
          className="pointer-events-none absolute inset-0 w-full h-full z-10"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pulseArcGrad" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#34D399" stopOpacity="1" />
              <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          <AnimatePresence>
            {showTypingArc && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
              >
                {/* Clean Dotted Arc Path */}
                <path
                  d="M 412 86 Q 354 62 308 118"
                  fill="none"
                  stroke="rgba(167, 243, 208, 0.28)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="4 7"
                />
                {/* Luminous Light Pulse Traveling Into the Phone */}
                <motion.path
                  d="M 412 86 Q 354 62 308 118"
                  fill="none"
                  stroke="url(#pulseArcGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.24, pathOffset: 0 }}
                  animate={{ pathOffset: [0, 0.85] }}
                  transition={{ duration: 0.82, ease: 'easeInOut' }}
                />
              </motion.g>
            )}
          </AnimatePresence>
        </svg>

        {/* === 2. 3D CLAY WARM CRESCENT MOON + MUTED BELL + FLOATING "Z" (Left Upper) === */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-3 sm:top-5 left-3.5 sm:left-7 z-20 flex items-start gap-1"
          style={{ transform: 'translateZ(20px)' }}
        >
          <div className="relative">
            {/* Sculpted Matte 3D Clay Crescent Moon (No diffuse halo!) */}
            <svg
              viewBox="0 0 88 88"
              className="w-[54px] h-[54px] sm:w-[68px] sm:h-[68px] drop-shadow-[0_14px_18px_rgba(4,8,22,0.55)]"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="clayMoonBody" cx="32%" cy="26%" r="74%">
                  <stop offset="0%" stopColor="#FFF4B8" />
                  <stop offset="48%" stopColor="#FCD34D" />
                  <stop offset="85%" stopColor="#EAB308" />
                  <stop offset="100%" stopColor="#CA8A04" />
                </radialGradient>
                <linearGradient id="clayMoonRim" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.85" />
                  <stop offset="55%" stopColor="#FDE68A" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#A16207" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <path
                d="M52 12C33 14 18 30 18 49C18 68 34 80 54 78C63 77 70 73 75 67C62 69 49 61 45 48C41 35 46 21 52 12Z"
                fill="url(#clayMoonBody)"
                stroke="url(#clayMoonRim)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Soft Matte Specular Highlight */}
              <path
                d="M39 22C31 28 26 38 26 49"
                fill="none"
                stroke="#FFFBEB"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.55"
              />
            </svg>

            {/* 3D Matte Clay Muted Bell Pill Attached to Moon */}
            <div
              className="absolute -bottom-1 -right-1 w-7 h-7 sm:w-8 sm:h-8 rounded-2xl flex items-center justify-center text-[#FDE68A]"
              style={{
                background: 'linear-gradient(145deg, #273566, #162044)',
                boxShadow:
                  '0 8px 16px rgba(4, 8, 22, 0.55), inset 0 1.5px 2px rgba(255, 255, 255, 0.22), inset 0 -2px 4px rgba(0, 0, 0, 0.35)',
              }}
            >
              <BellOff className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
            </div>

            {/* Delicate Rising & Fading "Z" Letters */}
            {!prefersReducedMotion && (
              <div className="pointer-events-none absolute -top-2 -right-5 w-10 h-12">
                {[
                  { delay: 0, size: 'text-[12px]', xStart: 0 },
                  { delay: 0.9, size: 'text-[10px]', xStart: 7 },
                  { delay: 1.8, size: 'text-[8.5px]', xStart: 13 },
                ].map((z, idx) => (
                  <motion.span
                    key={idx}
                    className={`absolute bottom-1 font-display font-extrabold text-[#FDE68A] ${z.size}`}
                    style={{ left: z.xStart }}
                    animate={{
                      y: [0, -22],
                      x: [0, 6],
                      opacity: [0, 0.85, 0],
                      scale: [0.75, 1.05],
                    }}
                    transition={{
                      duration: 2.7,
                      delay: z.delay,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                  >
                    Z
                  </motion.span>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* === 3. CENTER FLOATING 3D MATTE SMARTPHONE (3/4 Perspective) === */}
        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              transform: 'rotateY(-16deg) rotateX(8deg) rotateZ(-2deg)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* 3D Clay Matte Phone Body with Extruded Thickness */}
            <div
              className="relative w-[156px] h-[252px] sm:w-[186px] sm:h-[296px] rounded-[32px] sm:rounded-[36px] p-[8px] sm:p-[10px]"
              style={{
                background: 'linear-gradient(145deg, #2B396B 0%, #1B254A 52%, #111834 100%)',
                boxShadow:
                  '12px 24px 44px rgba(3, 6, 18, 0.72), 4px 6px 0px #0D142C, inset 1.5px 2px 3px rgba(255, 255, 255, 0.24), inset -2px -3px 6px rgba(0, 0, 0, 0.48)',
              }}
            >
              {/* Frosted Dark Screen Surface */}
              <div
                className="relative w-full h-full rounded-[25px] sm:rounded-[28px] overflow-hidden flex flex-col justify-between p-3 sm:p-3.5 border border-white/10"
                style={{
                  background: 'linear-gradient(165deg, #131D3D 0%, #0C1329 100%)',
                  boxShadow: 'inset 0 2px 10px rgba(0, 0, 0, 0.45)',
                }}
              >
                {/* Clean Studio Glass Sheen */}
                <div
                  className="pointer-events-none absolute -top-10 -left-10 w-36 h-48 rotate-[24deg] opacity-[0.07]"
                  style={{
                    background: 'linear-gradient(90deg, transparent, #FFFFFF, transparent)',
                  }}
                />

                {/* Top Dynamic Notch + Minimal Agency Bar */}
                <div className="space-y-2.5">
                  <div className="w-12 h-2.5 rounded-full bg-[#070B1A] mx-auto shadow-inner" />

                  <div className="flex items-center justify-between gap-1.5 pb-2 border-b border-white/8">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-[#34D399] to-[#059669] flex items-center justify-center text-[9px] sm:text-[10px] font-extrabold text-white shrink-0 shadow-xs">
                        CT
                      </span>
                      <div className="min-w-0">
                        <p className="text-[9.5px] sm:text-[10.5px] font-bold text-white/95 truncate leading-tight">
                          Carmen Tours
                        </p>
                        <p className="text-[8px] sm:text-[9px] text-[#34D399] font-semibold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                          altoque 24/7
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Minimal Tour Stock Pill Inside Screen */}
                  <div className="rounded-xl px-2.5 py-2 bg-white/[0.05] border border-white/8 flex items-center justify-between gap-1">
                    <span className="text-[9px] sm:text-[10px] font-semibold text-[#CBD5F5] truncate">
                      Valle Sagrado
                    </span>
                    <span
                      className={`text-[9px] sm:text-[10px] font-extrabold px-1.5 py-0.5 rounded-md tabular-nums transition-colors ${
                        showConfirmed
                          ? 'bg-[#10B981]/20 text-[#6EE7B7]'
                          : 'bg-[#FCD34D]/15 text-[#FDE68A]'
                      }`}
                    >
                      {displayCupos} cupos
                    </span>
                  </div>
                </div>

                {/* Live Phone Activity Area (Typing / Reply / Confirmed) */}
                <div className="space-y-2 my-auto py-2">
                  <AnimatePresence mode="wait">
                    {showTypingArc && (
                      <motion.div
                        key="phone-typing"
                        initial={{ opacity: 0, y: 6, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl rounded-tl-md bg-white/10 border border-white/12 backdrop-blur-sm"
                      >
                        {[0, 0.16, 0.32].map((d, i) => (
                          <motion.span
                            key={i}
                            className="w-1.5 h-1.5 rounded-full bg-[#34D399]"
                            animate={prefersReducedMotion ? undefined : { y: [0, -3.5, 0], opacity: [0.45, 1, 0.45] }}
                            transition={{ duration: 0.65, delay: d, repeat: Infinity, ease: 'easeInOut' }}
                          />
                        ))}
                        <span className="text-[8.5px] sm:text-[9.5px] text-white/75 font-medium ml-0.5">
                          escribiendo...
                        </span>
                      </motion.div>
                    )}

                    {showYape && !showConfirmed && (
                      <motion.div
                        key="phone-reply"
                        initial={{ opacity: 0, y: 6, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.25 }}
                        className="rounded-2xl rounded-tl-md px-2.5 py-2 bg-[#10B981]/18 border border-[#34D399]/30 text-[9px] sm:text-[10px] text-[#ECFDF5] font-semibold leading-snug"
                      >
                        ¡Sí! 2 cupos · S/ 300. Yape habilitado.
                      </motion.div>
                    )}

                    {showConfirmed && (
                      <motion.div
                        key="phone-done"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                        className="rounded-2xl p-2.5 bg-gradient-to-br from-[#10B981]/25 to-[#059669]/20 border border-[#34D399]/40 flex items-center gap-2"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#10B981] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[9.5px] sm:text-[10.5px] font-extrabold text-white truncate">
                            #ATQ-409
                          </p>
                          <p className="text-[8.5px] text-[#A7F3D0] font-semibold tabular-nums">
                            Pagado · S/ 300
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {!showTypingArc && !showYape && !showConfirmed && (
                      <motion.div
                        key="phone-idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-1.5 opacity-45"
                      >
                        <div className="h-2 w-3/4 rounded-full bg-white/15" />
                        <div className="h-2 w-1/2 rounded-full bg-white/10" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Minimal Phone Bottom Home Bar */}
                <div className="w-14 h-1 rounded-full bg-white/20 mx-auto" />
              </div>
            </div>
          </motion.div>

          {/* Soft Studio Contact Shadow Beneath Floating Phone */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { scaleX: [0.92, 1.04, 0.92], opacity: [0.42, 0.62, 0.42] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-3 w-[132px] sm:w-[162px] h-4 rounded-full blur-md bg-black/70"
            aria-hidden="true"
          />
        </div>

        {/* === 4. 3D CHAT BUBBLE: TOURIST QUESTION (Top Right) === */}
        <AnimatePresence>
          {showQuestion && (
            <motion.div
              key="clay-question"
              initial={{ opacity: 0, y: 14, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="absolute top-3 sm:top-5 right-3 sm:right-6 z-20 max-w-[175px] sm:max-w-[230px]"
              style={{ transform: 'translateZ(34px)' }}
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-[20px] rounded-bl-[6px] px-3.5 py-2.5 sm:px-4 sm:py-3 border border-white/45 text-[#0F172A]"
                style={{
                  background: 'linear-gradient(155deg, #FFFFFF 0%, #EDFDF5 100%)',
                  boxShadow:
                    '0 16px 32px rgba(4, 8, 22, 0.48), inset 0 2px 3px rgba(255, 255, 255, 0.95), inset 0 -2px 5px rgba(16, 185, 129, 0.14)',
                }}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                  <span className="text-[9.5px] sm:text-[10.5px] font-bold text-[#059669] tracking-tight">
                    WhatsApp · Turista
                  </span>
                </div>
                <p className="text-[11.5px] sm:text-[13px] font-extrabold leading-snug text-[#14172B]">
                  ¿2 cupos mañana? ¿Aceptan Yape?
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* === 5. 3D BRIGHT PURPLE CLAY YAPE BADGE (Mid Left) === */}
        <AnimatePresence>
          {showYape && (
            <motion.div
              key="clay-yape"
              initial={{ opacity: 0, y: 16, scale: 0.84 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 270, damping: 21 }}
              className="absolute top-[51%] sm:top-[53%] left-2.5 sm:left-6 z-20"
              style={{ transform: 'translateZ(40px)' }}
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center gap-2 sm:gap-2.5 px-3 py-2 sm:px-4 sm:py-3 rounded-[20px] sm:rounded-[22px] text-white border border-[#C4B5FD]/35"
                style={{
                  background: 'linear-gradient(145deg, #9333EA 0%, #7C3AED 52%, #5B21B6 100%)',
                  boxShadow:
                    '0 16px 32px rgba(109, 40, 217, 0.45), 0 6px 14px rgba(4, 8, 22, 0.45), inset 0 2px 3px rgba(255, 255, 255, 0.42), inset 0 -3px 6px rgba(46, 16, 101, 0.5)',
                }}
              >
                {/* Validated Coin / Check 3D Emblem */}
                <span
                  className="w-6.5 h-6.5 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: 'linear-gradient(145deg, #34D399 0%, #059669 100%)',
                    boxShadow:
                      '0 4px 10px rgba(5, 150, 105, 0.45), inset 0 1.5px 2px rgba(255, 255, 255, 0.55)',
                  }}
                >
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3] text-white" />
                </span>
                <div className="leading-tight pr-0.5">
                  <p className="font-display font-extrabold text-[12.5px] sm:text-[14.5px] tracking-tight">
                    Yape
                  </p>
                  <p className="text-[9.5px] sm:text-[11px] font-semibold text-[#E9D5FF] tabular-nums">
                    S/ 300 validado
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* === 6. 3D EMERALD GREEN CLAY CONFIRMATION PILL (Bottom Right) === */}
        <AnimatePresence>
          {showConfirmed && (
            <motion.div
              key="clay-confirmed"
              initial={{ opacity: 0, scale: 0.82, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 8 }}
              transition={{ type: 'spring', stiffness: 250, damping: 20 }}
              className="absolute bottom-6 sm:bottom-9 right-2.5 sm:right-6 z-30"
              style={{ transform: 'translateZ(48px)' }}
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 py-2.5 sm:px-4.5 sm:py-3 rounded-full text-white border border-[#A7F3D0]/45"
                style={{
                  background: 'linear-gradient(145deg, #34D399 0%, #10B981 50%, #059669 100%)',
                  boxShadow:
                    '0 18px 36px rgba(16, 185, 129, 0.44), 0 6px 14px rgba(4, 8, 22, 0.42), inset 0 2px 3px rgba(255, 255, 255, 0.48), inset 0 -3px 6px rgba(6, 78, 59, 0.45)',
                }}
              >
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#059669] flex items-center justify-center shrink-0 shadow-xs">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3.2]" />
                </span>
                <span className="font-display font-extrabold text-[12px] sm:text-[13.5px] tracking-tight whitespace-nowrap">
                  Reserva confirmada
                </span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Bottom Minimal Interactive Timeline Dots */}
      <div className="relative z-30 px-4 pb-3.5 flex items-center justify-center gap-2">
        {PHASE_LABELS.map((label, idx) => {
          const active = Math.min(phase, 4) === idx && !isFadingOut;
          return (
            <button
              key={label}
              type="button"
              onClick={() => handleJumpPhase(idx)}
              aria-label={label}
              title={label}
              className="group py-1 cursor-pointer focus:outline-none"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  active
                    ? 'w-7 bg-[#34D399]'
                    : idx < phase && !isFadingOut
                    ? 'w-2.5 bg-white/45'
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

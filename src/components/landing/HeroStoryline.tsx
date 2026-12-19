import React, { useEffect, useState } from 'react';
import { Lock, Moon, Pause, Play, Sparkles, Sun, Ticket, Zap } from 'lucide-react';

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

const CHAPTER_DURATION_MS = 3600;

export const HeroStoryline: React.FC<HeroStorylineProps> = ({ initialCupos }) => {
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setChapter((prev) => (prev + 1) % STORY_CHAPTERS.length);
      setTick((t) => t + 1);
    }, CHAPTER_DURATION_MS);
    return () => clearInterval(timer);
  }, [playing]);

  const handleSelect = (idx: number) => {
    setPlaying(false);
    setChapter(idx);
    setTick((t) => t + 1);
  };

  const current = STORY_CHAPTERS[chapter] ?? STORY_CHAPTERS[0];
  const sold = chapter >= 2;
  const displayCupos = sold ? 0 : initialCupos;

  return (
    <div className="rounded-[28px] bg-white border border-[#EAE8E3] shadow-[0_22px_56px_rgba(20,23,43,0.10)] overflow-hidden">
      {/* Top Story Bar */}
      <div className="px-4 py-3 border-b border-[#EAE8E3] bg-[#FAF9F6] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-bold shrink-0 ${
              current.isMorning
                ? 'bg-[#FEF3C7] text-[#B45309]'
                : 'bg-[#14172B] text-white'
            }`}
          >
            {current.isMorning ? (
              <Sun className="w-3.5 h-3.5 text-[#D97706]" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-[#A5B4FC]" />
            )}
            <span className="tabular-nums">{current.time}</span>
          </span>
          <span className="text-[12px] font-bold text-[#4648E5] truncate">
            {current.badge}
          </span>
        </div>

        {/* Chapter Dots + Play/Pause */}
        <div className="flex items-center gap-1.5 shrink-0">
          {STORY_CHAPTERS.map((item, idx) => {
            const active = chapter === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={`Escena ${idx + 1}`}
                className={`h-6 min-w-[24px] px-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer tabular-nums ${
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
            className="w-6 h-6 rounded-full bg-[#14172B] text-white flex items-center justify-center cursor-pointer ml-0.5"
          >
            {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
          </button>
        </div>
      </div>

      {/* Animated Progress Strip */}
      <div className="h-1 w-full bg-[#F1EFEA] overflow-hidden">
        <div
          key={`story-progress-${chapter}-${tick}`}
          className={`h-full bg-[#4648E5] ${playing ? 'w-full anim-progress' : 'w-full'}`}
          style={playing ? { animationDuration: `${CHAPTER_DURATION_MS}ms` } : undefined}
        />
      </div>

      {/* 2D Canva-Pro Illustrated Scene Stage */}
      <div className="relative">
        {!current.isMorning ? (
          /* NIGHT SCENES (Chapters 0, 1, 2) */
          <svg
            viewBox="0 0 560 270"
            className="w-full h-auto block select-none"
            role="img"
            aria-label={current.caption}
          >
            <defs>
              <linearGradient id="nightSky" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#161A36" />
                <stop offset="100%" stopColor="#262C5A" />
              </linearGradient>
              <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Night Sky */}
            <rect width="560" height="270" fill="url(#nightSky)" />
            <ellipse cx="280" cy="250" rx="250" ry="30" fill="#10132A" opacity="0.55" />

            {/* Crescent Moon & Twinkling Stars */}
            <path
              d="M58 34C50 37 46 46 49 54C52 62 61 66 69 63C61 62 56 55 57 47C57 41 59 37 58 34Z"
              fill="#FDE68A"
            />
            <circle cx="132" cy="34" r="2.2" fill="#E0E7FF" className="anim-sparkle" />
            <circle
              cx="278"
              cy="28"
              r="2.5"
              fill="#FEF08A"
              className="anim-sparkle"
              style={{ animationDelay: '0.5s' }}
            />
            <circle
              cx="422"
              cy="38"
              r="2"
              fill="#A5B4FC"
              className="anim-sparkle"
              style={{ animationDelay: '0.9s' }}
            />
            <circle
              cx="516"
              cy="56"
              r="2.2"
              fill="#FEF08A"
              className="anim-sparkle"
              style={{ animationDelay: '0.3s' }}
            />

            {/* Bedside Lamp Warm Glow */}
            <circle cx="195" cy="170" r="36" fill="url(#lampGlow)" />

            {/* === CHARACTER 1: CARMEN SLEEPING PEACEFULLY === */}
            <g>
              {/* Headboard & Bed */}
              <rect x="24" y="138" width="12" height="92" rx="5" fill="#4338CA" />
              <rect x="24" y="206" width="156" height="24" rx="7" fill="#312E81" />
              <rect x="34" y="190" width="146" height="20" rx="6" fill="#E0E7FF" />
              {/* Pillow */}
              <rect x="36" y="166" width="44" height="24" rx="11" fill="#FFFFFF" />
              {/* Carmen's Head & Hair */}
              <circle cx="58" cy="162" r="17" fill="#1F2442" />
              <circle cx="62" cy="164" r="14" fill="#F4C7A1" />
              <path d="M48 158C52 149 66 148 73 156C66 154 55 155 48 158Z" fill="#1F2442" />
              {/* Closed peaceful eye & smile */}
              <path
                d="M57 165Q61 168 65 165"
                stroke="#1F2442"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M62 171Q65 173 68 171"
                stroke="#C98A68"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Cozy Quilt Blanket */}
              <path
                d="M76 174C92 168 152 170 176 184V212H74V180C74 177 75 175 76 174Z"
                fill="#5B5DF0"
              />
              <path d="M76 176H90V212H74V180Z" fill="#818CF8" />

              {/* Nightstand + Lamp */}
              <rect x="184" y="186" width="26" height="44" rx="5" fill="#3730A3" />
              <rect x="193" y="172" width="6" height="14" fill="#C7D2FE" />
              <path d="M184 172L190 156H202L208 172H184Z" fill="#FDE68A" />

              {/* Floating Zzz */}
              <text
                x="78"
                y="142"
                fill="#A5B4FC"
                fontSize="14"
                fontWeight="800"
                className="anim-zzz"
              >
                Z
              </text>
              <text
                x="92"
                y="128"
                fill="#C7D2FE"
                fontSize="11"
                fontWeight="800"
                className="anim-zzz"
                style={{ animationDelay: '0.8s' }}
              >
                z
              </text>
              <text
                x="104"
                y="116"
                fill="#E0E7FF"
                fontSize="9"
                fontWeight="800"
                className="anim-zzz"
                style={{ animationDelay: '1.5s' }}
              >
                z
              </text>
            </g>

            {/* Label: Carmen */}
            <rect x="44" y="236" width="116" height="22" rx="11" fill="#312E81" />
            <text
              x="102"
              y="251"
              textAnchor="middle"
              fill="#E0E7FF"
              fontSize="11"
              fontWeight="700"
            >
              Carmen · durmiendo
            </text>

            {/* === CENTER BRIDGE & ALTOQUE BOT === */}
            {/* Animated dashed connector */}
            <path
              d="M214 148 Q285 112 372 152"
              fill="none"
              stroke={chapter >= 1 ? '#10B981' : '#818CF8'}
              strokeWidth="2.8"
              strokeLinecap="round"
              className="anim-dash"
            />

            {/* Scene 0: Incoming tourist question bubble */}
            {chapter === 0 && (
              <g className="anim-bubble">
                <rect x="218" y="64" width="160" height="44" rx="14" fill="#DCF8C6" />
                <text
                  x="298"
                  y="84"
                  textAnchor="middle"
                  fill="#14172B"
                  fontSize="12.5"
                  fontWeight="700"
                >
                  ¿2 cupos mañana?
                </text>
                <text
                  x="298"
                  y="100"
                  textAnchor="middle"
                  fill="#065F46"
                  fontSize="10.5"
                  fontWeight="600"
                >
                  ¿Aceptan Yape?
                </text>
              </g>
            )}

            {/* Scene 1: 2D Friendly altoque Bot answers in 8s */}
            {chapter === 1 && (
              <g className="anim-bubble">
                {/* Bot Character */}
                <g className="anim-float">
                  <line x1="278" y1="54" x2="278" y2="64" stroke="#67E8F9" strokeWidth="2.5" />
                  <circle cx="278" cy="52" r="4" fill="#67E8F9" />
                  <rect x="256" y="64" width="44" height="36" rx="12" fill="#4648E5" stroke="#A5B4FC" strokeWidth="2" />
                  <circle cx="270" cy="80" r="3.5" fill="#FFFFFF" />
                  <circle cx="286" cy="80" r="3.5" fill="#FFFFFF" />
                  <path
                    d="M271 90Q278 95 285 90"
                    stroke="#6EE7B7"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>

                {/* Instant reply bubble */}
                <rect x="206" y="108" width="164" height="46" rx="14" fill="#FFFFFF" />
                <text
                  x="288"
                  y="128"
                  textAnchor="middle"
                  fill="#14172B"
                  fontSize="12"
                  fontWeight="800"
                >
                  ¡Sí! 2 cupos · S/ 300
                </text>
                <text
                  x="288"
                  y="144"
                  textAnchor="middle"
                  fill="#008F63"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  ⚡ Responde en 8 seg
                </text>
              </g>
            )}

            {/* Scene 2: Confirmed Ticket & Stock Update */}
            {chapter === 2 && (
              <g className="anim-bubble">
                <rect
                  x="208"
                  y="66"
                  width="162"
                  height="64"
                  rx="16"
                  fill="#10B981"
                  stroke="#A7F3D0"
                  strokeWidth="2"
                />
                <circle cx="232" cy="92" r="12" fill="#FFFFFF" className="anim-check" />
                <path
                  d="M227 92L231 96L238 88"
                  stroke="#059669"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <text x="252" y="90" fill="#FFFFFF" fontSize="13" fontWeight="800">
                  #ATQ-409
                </text>
                <text x="252" y="106" fill="#ECFDF5" fontSize="11" fontWeight="700">
                  Pagado · S/ 300
                </text>
                <text x="289" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                  Cupos: 2 → 0
                </text>

                {/* Sparkles */}
                <path
                  d="M376 56L379 63L386 66L379 69L376 76L373 69L366 66L373 63Z"
                  fill="#FDE68A"
                  className="anim-sparkle"
                />
              </g>
            )}

            {/* === CHARACTER 2: 2D TOURIST WITH BACKPACK & PHONE === */}
            <g className="anim-float-slow">
              {/* Backpack behind shoulder */}
              <rect x="466" y="138" width="28" height="58" rx="11" fill="#F43F5E" />
              <rect x="472" y="148" width="16" height="16" rx="4" fill="#FDA4AF" />

              {/* Legs */}
              <rect x="434" y="196" width="14" height="36" rx="6" fill="#334155" />
              <rect x="454" y="196" width="14" height="36" rx="6" fill="#1E293B" />

              {/* Torso / Jacket */}
              <rect x="426" y="134" width="48" height="68" rx="18" fill="#10B981" />
              <path d="M446 134V198" stroke="#059669" strokeWidth="2.5" />

              {/* Head & Traveler Cap */}
              <circle cx="450" cy="108" r="22" fill="#F4C7A1" />
              {/* Cap */}
              <path d="M428 104C428 89 472 89 472 104Z" fill="#F59E0B" />
              <rect x="416" y="100" width="26" height="6" rx="3" fill="#D97706" />
              {/* Eyes & Smile */}
              <circle cx="441" cy="110" r="2.3" fill="#14172B" />
              <circle cx="454" cy="110" r="2.3" fill="#14172B" />
              <path
                d={chapter === 2 ? 'M440 118Q447 125 455 118' : 'M442 118Q447 122 453 118'}
                stroke="#8B4513"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />

              {/* Arm + Glowing Phone */}
              <path
                d="M430 148L406 164"
                stroke="#10B981"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <rect
                x="384"
                y="142"
                width="26"
                height="44"
                rx="6"
                fill="#14172B"
                stroke="#64748B"
                strokeWidth="2"
              />
              <rect x="388" y="147" width="18" height="32" rx="3" fill="#ECFDF5" />
              <rect x="391" y="153" width="12" height="6" rx="2" fill="#10B981" />
              <rect x="391" y="162" width="10" height="4" rx="2" fill="#94A3B8" />
            </g>

            {/* Label: Turista */}
            <rect x="392" y="236" width="118" height="22" rx="11" fill="#065F46" />
            <text
              x="451"
              y="251"
              textAnchor="middle"
              fill="#ECFDF5"
              fontSize="11"
              fontWeight="700"
            >
              Turista · en línea
            </text>
          </svg>
        ) : (
          /* MORNING SCENE (Chapter 3: 8:00 a.m. Happy Carmen with Coffee + Sale!) */
          <svg
            viewBox="0 0 560 270"
            className="w-full h-auto block select-none"
            role="img"
            aria-label={current.caption}
          >
            <defs>
              <linearGradient id="morningSky" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="55%" stopColor="#FAF9F6" />
                <stop offset="100%" stopColor="#ECFDF5" />
              </linearGradient>
            </defs>

            {/* Morning Sky */}
            <rect width="560" height="270" fill="url(#morningSky)" />

            {/* Soft Cusco Hills */}
            <path
              d="M0 225 Q120 170 260 210 T560 198 V270 H0 Z"
              fill="#D1FAE5"
              opacity="0.7"
            />
            <path
              d="M0 242 Q190 205 380 232 T560 224 V270 H0 Z"
              fill="#A7F3D0"
              opacity="0.6"
            />

            {/* Happy Morning Sun */}
            <g className="anim-float-slow">
              <circle cx="76" cy="56" r="24" fill="#FBBF24" />
              <circle cx="76" cy="56" r="34" fill="#FDE68A" opacity="0.45" />
            </g>

            {/* === CHARACTER: HAPPY AWAKE CARMEN WITH COFFEE === */}
            <g className="anim-bubble">
              {/* Hair back */}
              <circle cx="176" cy="112" r="30" fill="#1F2442" />
              {/* Sweater / Blazer */}
              <rect x="142" y="138" width="68" height="94" rx="26" fill="#4648E5" />
              <path d="M164 138L176 164L188 138Z" fill="#EEF2FF" />

              {/* Face */}
              <circle cx="176" cy="110" r="24" fill="#F4C7A1" />
              <path d="M152 102C158 84 196 84 200 104C188 94 164 94 152 102Z" fill="#1F2442" />
              {/* Happy Eyes & Big Smile */}
              <circle cx="168" cy="110" r="2.6" fill="#14172B" />
              <circle cx="184" cy="110" r="2.6" fill="#14172B" />
              <path
                d="M167 119Q176 128 185 119"
                stroke="#8B4513"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
              {/* Rosy Cheeks */}
              <circle cx="161" cy="116" r="3.5" fill="#FB7185" opacity="0.45" />
              <circle cx="191" cy="116" r="3.5" fill="#FB7185" opacity="0.45" />

              {/* Left Arm + Coffee Mug */}
              <path
                d="M144 156L116 172"
                stroke="#4648E5"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <rect x="94" y="156" width="26" height="28" rx="6" fill="#FFFFFF" stroke="#E2DFD7" strokeWidth="2" />
              <path
                d="M120 162C127 162 127 176 120 176"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                fill="none"
              />
              {/* Coffee Steam */}
              <path
                d="M102 150Q98 142 104 134"
                stroke="#D97706"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                className="anim-steam"
              />
              <path
                d="M111 150Q115 142 109 134"
                stroke="#D97706"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                className="anim-steam"
                style={{ animationDelay: '0.6s' }}
              />

              {/* Right Arm + Phone */}
              <path
                d="M208 156L234 166"
                stroke="#4648E5"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <rect x="232" y="142" width="26" height="44" rx="6" fill="#14172B" />
              <rect x="236" y="147" width="18" height="34" rx="3" fill="#10B981" />
              <path
                d="M240 164L244 168L250 160"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>

            {/* === RIGHT: CLEAN MORNING SALE RESULT CARD === */}
            <g className="anim-bubble">
              <rect
                x="286"
                y="54"
                width="244"
                height="168"
                rx="22"
                fill="#FFFFFF"
                stroke="#EAE8E3"
                strokeWidth="2"
              />
              <text x="308" y="84" fill="#5B6073" fontSize="12" fontWeight="700">
                ☀️ Buenos días, Carmen
              </text>

              {/* Green Confirmed Ticket */}
              <rect x="306" y="98" width="204" height="58" rx="14" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.8" />
              <circle cx="330" cy="127" r="11" fill="#10B981" className="anim-check" />
              <path
                d="M325 127L329 131L336 123"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <text x="349" y="123" fill="#14172B" fontSize="13.5" fontWeight="800">
                #ATQ-409 · +S/ 300
              </text>
              <text x="349" y="140" fill="#008F63" fontSize="11" fontWeight="700">
                Valle Sagrado · 2 cupos
              </text>

              {/* 2 Mini Bottom Pills */}
              <rect x="306" y="168" width="96" height="34" rx="10" fill="#EEF2FF" />
              <text x="354" y="189" textAnchor="middle" fill="#4648E5" fontSize="11.5" fontWeight="800">
                Cupos: 2 → 0
              </text>

              <rect x="412" y="168" width="98" height="34" rx="10" fill="#14172B" />
              <text x="461" y="189" textAnchor="middle" fill="#6EE7B7" fontSize="11.5" fontWeight="800">
                0% sobreventa
              </text>

              {/* Celebration Sparkles */}
              <path
                d="M524 40L527 48L535 51L527 54L524 62L521 54L513 51L521 48Z"
                fill="#F59E0B"
                className="anim-sparkle"
              />
            </g>
          </svg>
        )}
      </div>

      {/* Bottom Caption + Quick Status Pills */}
      <div className="px-4 py-3.5 bg-white border-t border-[#EAE8E3] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <p key={`cap-${chapter}`} className="text-[13.5px] font-bold text-[#14172B] anim-bubble">
          {current.caption}
        </p>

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
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#008F63] text-[11px] font-bold anim-bubble">
              <Sparkles className="w-3 h-3" />
              +S/ 300
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

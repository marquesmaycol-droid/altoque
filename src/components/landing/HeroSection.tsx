import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  Lock,
  Megaphone,
  MessageCircle,
  Play,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useAltoque } from '../../store/altoqueStore';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
  onScrollToDemo?: () => void;
}

interface HeroMsg {
  id: string;
  sender: 'tourist' | 'bot' | 'confirmation';
  text: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onScrollToDemo }) => {
  const { state } = useAltoque();
  const day18 = state.calendarDec2026[18];
  const initialCupos = day18?.blocked ? 0 : day18?.spots ?? 2;

  const [beat, setBeat] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const [extraMsgs, setExtraMsgs] = useState<HeroMsg[]>([]);
  const [typing, setTyping] = useState(false);
  const [askedRain, setAskedRain] = useState(false);
  const [askedYape, setAskedYape] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (interacted) return;
    const timer = setInterval(() => {
      setBeat((prev) => (prev + 1) % 4);
    }, 2300);
    return () => clearInterval(timer);
  }, [interacted]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [beat, extraMsgs, typing]);

  const handleQuickChip = (type: 'rain' | 'yape') => {
    if (typing) return;
    if (type === 'rain' && askedRain) return;
    if (type === 'yape' && askedYape) return;

    setInteracted(true);
    setBeat(2);

    const question = type === 'rain' ? '¿Llueve?' : '¿Yape?';
    const answer =
      type === 'rain'
        ? 'Salimos normal con poncho incluido.'
        : '¡Sí! Yape, Plin o tarjeta.';

    if (type === 'rain') setAskedRain(true);
    if (type === 'yape') setAskedYape(true);

    setExtraMsgs((prev) => [
      ...prev,
      { id: `q-${Date.now()}`, sender: 'tourist', text: question },
    ]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setExtraMsgs((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, sender: 'bot', text: answer },
      ]);
    }, 450);
  };

  const handleDemoClick = () => {
    if (onScrollToDemo) {
      onScrollToDemo();
      return;
    }
    onNavigate('/demo');
  };

  const showBotReply = beat >= 1 || interacted;
  const showConfirmation = beat >= 2 || interacted;
  const displayCupos = showConfirmation ? 0 : initialCupos;

  return (
    <section id="inicio" className="py-5 sm:py-9 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
        {/* Left Column */}
        <div className="lg:col-span-5 flex flex-col items-start animate-view-enter">
          <h1 className="font-display font-extrabold text-[36px] sm:text-[50px] lg:text-[56px] leading-[1.06] tracking-[-0.03em] text-[#14172B] text-balance mb-4">
            Vende tus tours por WhatsApp, 24/7.
          </h1>

          <p className="text-[17px] sm:text-[19px] leading-[1.5] text-[#5B6073] max-w-[430px] mb-7">
            Cupos reales y reservas al instante. Sin pagos fijos.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 sm:gap-5">
            <button
              type="button"
              onClick={() => onNavigate('/registro')}
              className="inline-flex items-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[15px] px-6 py-3.5 rounded-full shadow-[0_8px_22px_rgba(70,72,229,0.24)] transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <span>Empezar gratis</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleDemoClick}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#14172B] hover:text-[#4648E5] transition-colors px-2 py-2 whitespace-nowrap cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Ver demo</span>
            </button>
          </div>
        </div>

        {/* Right Animated Visual Stage (Replaces Static Image) */}
        <div className="lg:col-span-7 animate-view-enter">
          <div className="relative rounded-[28px] bg-gradient-to-br from-[#EEF2FF]/90 via-white to-[#ECFDF5]/90 border border-[#EAE8E3] shadow-[0_22px_56px_rgba(20,23,43,0.10)] p-3.5 sm:p-5 overflow-hidden">
            {/* Soft Animated Ambient Glows */}
            <div
              className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[#4648E5]/10 blur-2xl pointer-events-none anim-float-slow"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-12 -left-10 w-44 h-44 rounded-full bg-[#10B981]/12 blur-2xl pointer-events-none anim-float-slow"
              style={{ animationDelay: '1.2s' }}
              aria-hidden="true"
            />

            {/* Top Animated Flow Ribbon: Anuncio ---> WhatsApp ---> Venta */}
            <div className="relative z-10 flex items-center justify-between gap-1.5 sm:gap-2 mb-3.5 sm:mb-4 bg-white/85 backdrop-blur-sm border border-[#EAE8E3] rounded-2xl px-2.5 sm:px-4 py-2">
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-[12px] font-bold transition-all ${
                  beat === 0 && !interacted
                    ? 'bg-[#4648E5] text-white shadow-xs scale-[1.03]'
                    : 'bg-[#EEF2FF] text-[#4648E5]'
                }`}
              >
                <Megaphone className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Anuncio</span>
              </div>

              <svg viewBox="0 0 48 12" className="w-7 sm:w-12 h-3 shrink-0" aria-hidden="true">
                <line
                  x1="2"
                  y1="6"
                  x2="44"
                  y2="6"
                  stroke="#4648E5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="anim-dash"
                />
              </svg>

              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-[12px] font-bold transition-all ${
                  beat === 1 && !interacted
                    ? 'bg-[#10B981] text-white shadow-xs scale-[1.03]'
                    : 'bg-[#ECFDF5] text-[#008F63]'
                }`}
              >
                <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>8 seg</span>
              </div>

              <svg viewBox="0 0 48 12" className="w-7 sm:w-12 h-3 shrink-0" aria-hidden="true">
                <line
                  x1="2"
                  y1="6"
                  x2="44"
                  y2="6"
                  stroke="#10B981"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="anim-dash"
                />
              </svg>

              <div
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] sm:text-[12px] font-bold transition-all tabular-nums ${
                  showConfirmation
                    ? 'bg-[#12B981] text-white shadow-xs scale-[1.03]'
                    : 'bg-[#FAF9F6] text-[#5B6073] border border-[#EAE8E3]'
                }`}
              >
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>+S/ 300</span>
              </div>
            </div>

            {/* Bento Stage: Animated Chat Card + Floating Live Metrics */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
              {/* Interactive Animated WhatsApp Card */}
              <div className="sm:col-span-7 bg-white border border-[#EAE8E3] rounded-[22px] p-3.5 shadow-[0_14px_34px_rgba(20,23,43,0.08)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F1EFEA]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src="/images/avatar-carmen.jpg"
                        alt="Agencia Carmen"
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover border border-[#EAE8E3] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] font-bold text-[#14172B] leading-tight truncate">
                          Agencia Carmen
                        </p>
                        <p className="text-[11px] font-medium text-[#008F63] inline-flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                          en línea · Bot 24/7
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[10.5px] font-bold shrink-0">
                      Valle Sagrado
                    </span>
                  </div>

                  <div
                    ref={chatScrollRef}
                    className="py-2.5 space-y-2 h-[196px] overflow-y-auto scroll-smooth"
                  >
                    <div className="flex justify-end anim-bubble">
                      <div className="max-w-[85%] px-3 py-1.5 text-[12.5px] leading-snug bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm font-medium">
                        ¿2 cupos mañana?
                      </div>
                    </div>

                    {!showBotReply && (
                      <div className="flex justify-start anim-bubble">
                        <div className="bg-[#FAF9F6] border border-[#EAE8E3] rounded-2xl rounded-tl-sm px-3 py-2 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4648E5] animate-bounce" />
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#4648E5] animate-bounce"
                            style={{ animationDelay: '0.15s' }}
                          />
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#4648E5] animate-bounce"
                            style={{ animationDelay: '0.3s' }}
                          />
                        </div>
                      </div>
                    )}

                    {showBotReply && (
                      <div className="flex justify-start anim-bubble">
                        <div className="max-w-[88%] px-3 py-1.5 text-[12.5px] leading-snug bg-[#FAF9F6] border border-[#EAE8E3] text-[#14172B] rounded-2xl rounded-tl-sm">
                          ¡Sí! 7:30 a.m. · <strong>S/ 300</strong> total.
                        </div>
                      </div>
                    )}

                    {showConfirmation && (
                      <div className="bg-[#12B981] text-white rounded-xl px-3 py-2 shadow-xs anim-bubble">
                        <div className="flex items-center justify-between gap-2 text-[12px] font-bold">
                          <span className="inline-flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 stroke-[2.5] shrink-0 anim-check" />
                            Confirmada #ATQ-409
                          </span>
                          <span className="tabular-nums">S/ 300</span>
                        </div>
                        <p className="text-[11px] text-white/95 pl-5 mt-0.5 tabular-nums">
                          Valle Sagrado · 2 cupos
                        </p>
                      </div>
                    )}

                    {extraMsgs.map((m) => (
                      <div
                        key={m.id}
                        className={`flex anim-bubble ${
                          m.sender === 'tourist' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <div
                          className={`max-w-[85%] px-3 py-1.5 text-[12.5px] leading-snug ${
                            m.sender === 'tourist'
                              ? 'bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm font-medium'
                              : 'bg-[#FAF9F6] border border-[#EAE8E3] text-[#14172B] rounded-2xl rounded-tl-sm'
                          }`}
                        >
                          {m.text}
                        </div>
                      </div>
                    ))}

                    {typing && (
                      <div className="flex justify-start">
                        <div className="bg-[#FAF9F6] border border-[#EAE8E3] text-[#5B6073] rounded-2xl rounded-tl-sm px-3 py-1 text-[11px] italic">
                          escribiendo...
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Interactive Chips */}
                <div className="pt-2 border-t border-[#F1EFEA] flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleQuickChip('rain')}
                      disabled={askedRain || typing}
                      className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                        askedRain
                          ? 'bg-[#F5F4F0] text-[#9CA0B0] border-[#EAE8E3] cursor-default'
                          : 'bg-[#FAF9F6] hover:bg-[#EEF2FF] text-[#373B4E] hover:text-[#4648E5] border-[#EAE8E3]'
                      }`}
                    >
                      ¿Llueve?
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickChip('yape')}
                      disabled={askedYape || typing}
                      className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                        askedYape
                          ? 'bg-[#F5F4F0] text-[#9CA0B0] border-[#EAE8E3] cursor-default'
                          : 'bg-[#FAF9F6] hover:bg-[#EEF2FF] text-[#373B4E] hover:text-[#4648E5] border-[#EAE8E3]'
                      }`}
                    >
                      ¿Yape?
                    </button>
                  </div>
                  <span className="text-[10.5px] font-semibold text-[#5B6073] inline-flex items-center gap-1">
                    <Zap className="w-3 h-3 text-[#D97706]" />
                    Pruébalo
                  </span>
                </div>
              </div>

              {/* Right Animated Metrics Column */}
              <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-2.5">
                {/* Live Stock Card */}
                <div
                  className={`rounded-[20px] p-3.5 border transition-all duration-300 shadow-[0_10px_26px_rgba(20,23,43,0.06)] anim-float-slow ${
                    showConfirmation
                      ? 'bg-[#EEF2FF] border-[#4648E5]/40'
                      : 'bg-white border-[#EAE8E3]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-semibold text-[#5B6073] inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#4648E5]" />
                      Cupos
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        showConfirmation
                          ? 'bg-[#4648E5] text-white'
                          : 'bg-[#FEF3C7] text-[#B45309]'
                      }`}
                    >
                      {showConfirmation ? '2 → 0' : 'Real'}
                    </span>
                  </div>
                  <p
                    key={`hero-cupos-${displayCupos}`}
                    className="font-display font-extrabold text-[26px] text-[#14172B] leading-none mt-2 tabular-nums anim-bubble"
                  >
                    {displayCupos} <span className="text-[13px] font-semibold text-[#5B6073]">libres</span>
                  </p>
                </div>

                {/* Live Revenue + Animated Sparkline Card */}
                <div
                  className="bg-white border border-[#EAE8E3] rounded-[20px] p-3.5 shadow-[0_10px_26px_rgba(20,23,43,0.06)] anim-float-slow flex flex-col justify-between"
                  style={{ animationDelay: '0.6s' }}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-semibold text-[#5B6073] inline-flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-[#008F63]" />
                      Ventas hoy
                    </span>
                    <span
                      className={`text-[10.5px] font-bold tabular-nums ${
                        showConfirmation ? 'text-[#008F63]' : 'text-[#5B6073]'
                      }`}
                    >
                      {showConfirmation ? '+S/ 300' : '23 hoy'}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-2 mt-2">
                    <p
                      key={`hero-sales-${showConfirmation}`}
                      className="font-display font-extrabold text-[24px] text-[#14172B] leading-none tabular-nums anim-bubble"
                    >
                      {showConfirmation ? 'S/ 2,028' : 'S/ 1,728'}
                    </p>
                    <svg viewBox="0 0 64 26" className="w-14 h-6 shrink-0" aria-hidden="true">
                      <path
                        key={`spark-${showConfirmation}`}
                        d={
                          showConfirmation
                            ? 'M2 22 C14 20, 22 15, 34 14 C44 13, 52 6, 62 2'
                            : 'M2 22 C14 20, 22 17, 34 16 C44 15, 52 12, 62 11'
                        }
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="anim-draw"
                      />
                    </svg>
                  </div>
                </div>

                {/* Protected Net Cost Pill */}
                <div className="col-span-2 sm:col-span-1 bg-[#14172B] text-white rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-[11.5px] shadow-md">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Lock className="w-3.5 h-3.5 text-[#10B981]" />
                    Costo neto
                  </span>
                  <span className="text-[#6EE7B7] font-bold">S/ ••• oculto</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

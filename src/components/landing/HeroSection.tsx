import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Landmark, MapPin, Play, Sparkles, Timer, Users } from 'lucide-react';
import { motion } from 'framer-motion';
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

const INITIAL_MSGS: HeroMsg[] = [
  { id: 'm1', sender: 'tourist', text: '¿2 cupos Valle Sagrado mañana?' },
  {
    id: 'm2',
    sender: 'bot',
    text: '¡Sí! 7:30 a.m. · S/ 300 total. Incluye recojo y guía.',
  },
  {
    id: 'm3',
    sender: 'confirmation',
    text: 'Valle Sagrado · S/ 300 total · 2 cupos',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onScrollToDemo }) => {
  const { state } = useAltoque();
  const day18 = state.calendarDec2026[18];
  const cuposLeft = day18?.blocked ? 0 : day18?.spots ?? 2;

  const [messages, setMessages] = useState<HeroMsg[]>(INITIAL_MSGS);
  const [typing, setTyping] = useState(false);
  const [askedRain, setAskedRain] = useState(false);
  const [askedYape, setAskedYape] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const handleQuickChip = (type: 'rain' | 'yape') => {
    if (typing) return;
    if (type === 'rain' && askedRain) return;
    if (type === 'yape' && askedYape) return;

    const question = type === 'rain' ? '¿Llueve mañana?' : '¿Aceptan Yape?';
    const answer =
      type === 'rain'
        ? 'Llovizna ligera por la tarde; operamos normal con poncho incluido.'
        : '¡Sí! Yape, Plin, transferencia o tarjeta sin recargo.';

    if (type === 'rain') setAskedRain(true);
    if (type === 'yape') setAskedYape(true);

    setMessages((prev) => [
      ...prev,
      { id: `q-${Date.now()}`, sender: 'tourist', text: question },
    ]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, sender: 'bot', text: answer },
      ]);
    }, 550);
  };

  const handleDemoClick = () => {
    if (onScrollToDemo) {
      onScrollToDemo();
      return;
    }
    onNavigate('/demo');
  };

  return (
    <section id="inicio" className="py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-8 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EAE8E3] shadow-[0_2px_8px_rgba(20,23,43,0.04)] text-[13px] font-medium text-[#2F3347] mb-7">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span>Cusco · Piloto 2026</span>
          </div>

          <h1 className="font-display font-extrabold text-[34px] sm:text-[52px] lg:text-[58px] leading-[1.06] tracking-[-0.03em] text-[#14172B] text-balance mb-4 sm:mb-6">
            Tus anuncios cerrados por WhatsApp, 24/7.
          </h1>

          <p className="text-[16px] sm:text-[19px] leading-[1.55] sm:leading-[1.6] text-[#5B6073] max-w-[490px] mb-6 sm:mb-9">
            Respuestas con cupos reales y precios exactos en menos de 10 segundos. Sin cuotas fijas.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 sm:gap-5 mb-7 sm:mb-10">
            <button
              type="button"
              onClick={() => onNavigate('/registro')}
              className="inline-flex items-center gap-2.5 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[15px] px-6 py-3.5 rounded-full shadow-[0_10px_24px_rgba(70,72,229,0.28)] transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <span>Probar gratis (S/ 0 fijo)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleDemoClick}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#14172B] hover:text-[#4648E5] transition-colors px-2 py-2 whitespace-nowrap cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Ver demo en vivo</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#6B7083]">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#7C8194]" />
              Paqarina Wasi
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-[#7C8194]" />
              UNSAAC
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#7C8194]" />
              ProInnóvate
            </span>
          </div>
        </motion.div>

        {/* Right Asymmetric Composition */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative pb-2 sm:pb-16 lg:pl-8"
        >
          {/* Main Scenic Photo Container */}
          <div className="relative ml-auto w-full sm:w-[88%] rounded-[24px] overflow-hidden border border-[#EAE8E3] shadow-[0_20px_50px_rgba(20,23,43,0.10)] bg-[#E8EFEA] aspect-[4/3]">
            <img
              src="/images/valle-sagrado-hero.jpg"
              alt="Valle Sagrado de los Incas en Cusco"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 pointer-events-none" />

            {/* Top-left floating pill */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm border border-[#EAE8E3] rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-[#14172B] shadow-sm tabular-nums">
              <MapPin className="w-3.5 h-3.5 text-[#008F63]" />
              <span>Valle Sagrado · {cuposLeft} cupos</span>
            </div>
          </div>

          {/* Floating Right Badge: 8 seg · Respuesta 24/7 */}
          <div className="hidden sm:inline-flex items-center gap-2 bg-white/95 backdrop-blur-md border border-[#EAE8E3] rounded-2xl px-4 py-2.5 text-[13px] font-semibold text-[#14172B] shadow-[0_12px_32px_rgba(20,23,43,0.10)] absolute top-14 -right-2 lg:-right-4 z-20">
            <Timer className="w-4 h-4 text-[#5B6073]" />
            <span>8 seg · Respuesta 24/7</span>
          </div>

          {/* Overlapping Interactive Chat Card */}
          <div className="relative sm:absolute sm:left-0 sm:bottom-0 mt-4 sm:mt-0 w-full sm:w-[330px] bg-white border border-[#EAE8E3] rounded-[22px] p-4 shadow-[0_22px_48px_rgba(20,23,43,0.12)] z-20">
            {/* Header */}
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#F1EFEA]">
              <img
                src="/images/avatar-carmen.jpg"
                alt="Agencia Carmen"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover border border-[#EAE8E3]"
              />
              <div>
                <p className="text-[13.5px] font-bold text-[#14172B] leading-tight">
                  Agencia Carmen
                </p>
                <p className="text-[11.5px] font-medium text-[#5B6073] inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  en línea
                </p>
              </div>
            </div>

            {/* Messages */}
            <div ref={chatScrollRef} className="py-3 space-y-2.5 max-h-[210px] overflow-y-auto scroll-smooth">
              {messages.map((m) =>
                m.sender === 'confirmation' ? (
                  <div
                    key={m.id}
                    className="bg-[#12B981] text-white rounded-xl px-3.5 py-2.5 shadow-sm"
                  >
                    <div className="flex items-center gap-2 text-[12.5px] font-bold">
                      <Check className="w-4 h-4 stroke-[2.5] shrink-0" />
                      <span>Reserva confirmada #ATQ-409</span>
                    </div>
                    <p className="text-[11px] text-white/95 pl-6 mt-0.5 tabular-nums">
                      {m.text}
                    </p>
                  </div>
                ) : (
                  <div
                    key={m.id}
                    className={`flex ${m.sender === 'tourist' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] px-3 py-2 text-[12.5px] leading-snug ${
                        m.sender === 'tourist'
                          ? 'bg-[#EAECEF] text-[#14172B] rounded-2xl rounded-tr-sm font-medium'
                          : 'bg-white border border-[#EAE8E3] text-[#14172B] rounded-2xl rounded-tl-sm shadow-[0_1px_3px_rgba(0,0,0,0.03)]'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ),
              )}

              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white border border-[#EAE8E3] text-[#5B6073] rounded-2xl rounded-tl-sm px-3 py-1.5 text-[11.5px] italic">
                    escribiendo...
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Quick Chips */}
            <div className="pt-2 border-t border-[#F1EFEA] flex flex-wrap gap-1.5">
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
                ¿Llueve mañana?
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
                ¿Aceptan Yape?
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

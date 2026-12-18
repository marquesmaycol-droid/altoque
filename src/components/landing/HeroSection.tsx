import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, MapPin, Play } from 'lucide-react';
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
  { id: 'm1', sender: 'tourist', text: '¿2 cupos mañana?' },
  {
    id: 'm2',
    sender: 'bot',
    text: '¡Sí! 7:30 a.m. · S/ 300 total.',
  },
  {
    id: 'm3',
    sender: 'confirmation',
    text: 'Valle Sagrado · 2 cupos · S/ 300',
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

    const question = type === 'rain' ? '¿Llueve?' : '¿Yape?';
    const answer =
      type === 'rain'
        ? 'Salimos normal con poncho incluido.'
        : '¡Sí! Yape, Plin o tarjeta.';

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
    }, 450);
  };

  const handleDemoClick = () => {
    if (onScrollToDemo) {
      onScrollToDemo();
      return;
    }
    onNavigate('/demo');
  };

  return (
    <section id="inicio" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col items-start animate-view-enter">
          <h1 className="font-display font-extrabold text-[36px] sm:text-[52px] lg:text-[58px] leading-[1.06] tracking-[-0.03em] text-[#14172B] text-balance mb-4">
            Vende tus tours por WhatsApp, 24/7.
          </h1>

          <p className="text-[17px] sm:text-[19px] leading-[1.5] text-[#5B6073] max-w-[440px] mb-7">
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

        {/* Right Visual Composition */}
        <div className="lg:col-span-6 relative pb-2 sm:pb-14 lg:pl-8 animate-view-enter">
          <div className="relative ml-auto w-full sm:w-[88%] rounded-[24px] overflow-hidden border border-[#EAE8E3] shadow-[0_20px_50px_rgba(20,23,43,0.10)] bg-[#E8EFEA] aspect-[4/3]">
            <img
              src="/images/valle-sagrado-hero.jpg"
              alt="Valle Sagrado de los Incas en Cusco"
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 pointer-events-none" />

            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm border border-[#EAE8E3] rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-[#14172B] shadow-sm tabular-nums">
              <MapPin className="w-3.5 h-3.5 text-[#008F63]" />
              <span>Valle Sagrado · {cuposLeft} cupos</span>
            </div>
          </div>

          {/* Interactive WhatsApp Preview */}
          <div className="relative sm:absolute sm:left-0 sm:bottom-0 mt-4 sm:mt-0 w-full sm:w-[310px] bg-white border border-[#EAE8E3] rounded-[22px] p-3.5 shadow-[0_20px_44px_rgba(20,23,43,0.12)] z-20">
            <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#F1EFEA]">
              <img
                src="/images/avatar-carmen.jpg"
                alt="Agencia Carmen"
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full object-cover border border-[#EAE8E3]"
              />
              <div>
                <p className="text-[13px] font-bold text-[#14172B] leading-tight">
                  Agencia Carmen
                </p>
                <p className="text-[11px] font-medium text-[#008F63] inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  en línea
                </p>
              </div>
            </div>

            <div ref={chatScrollRef} className="py-2.5 space-y-2 max-h-[195px] overflow-y-auto scroll-smooth">
              {messages.map((m) =>
                m.sender === 'confirmation' ? (
                  <div
                    key={m.id}
                    className="bg-[#12B981] text-white rounded-xl px-3 py-2 shadow-xs"
                  >
                    <div className="flex items-center gap-1.5 text-[12px] font-bold">
                      <Check className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
                      <span>Confirmada #ATQ-409</span>
                    </div>
                    <p className="text-[11px] text-white/95 pl-5 mt-0.5 tabular-nums">
                      {m.text}
                    </p>
                  </div>
                ) : (
                  <div
                    key={m.id}
                    className={`flex ${m.sender === 'tourist' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] px-3 py-1.5 text-[12.5px] leading-snug ${
                        m.sender === 'tourist'
                          ? 'bg-[#EAECEF] text-[#14172B] rounded-2xl rounded-tr-sm font-medium'
                          : 'bg-white border border-[#EAE8E3] text-[#14172B] rounded-2xl rounded-tl-sm'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ),
              )}

              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white border border-[#EAE8E3] text-[#5B6073] rounded-2xl rounded-tl-sm px-3 py-1 text-[11px] italic">
                    escribiendo...
                  </div>
                </div>
              )}
            </div>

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
          </div>
        </div>
      </div>
    </section>
  );
};

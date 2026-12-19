import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCheck,
  Lock,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';

interface DemoSectionProps {
  embedded?: boolean;
}

const SCENES = [
  {
    id: 0,
    tag: 'Paso 1',
    title: 'Llega desde tu anuncio',
    desc: 'Toca tu anuncio y escribe por WhatsApp a las 11:15 p.m.',
    badge: 'Anuncio Meta / TikTok',
    stock: 2,
  },
  {
    id: 1,
    tag: 'Paso 2',
    title: 'Responde en 8 segundos',
    desc: 'Entrega cupos reales, precio público y aclara dudas de pago.',
    badge: '8 seg · Cupo real',
    stock: 2,
  },
  {
    id: 2,
    tag: 'Paso 3',
    title: 'Confirma la reserva',
    desc: 'Emite el código #ATQ-409 y descuenta los cupos al instante.',
    badge: 'Stock: 2 → 0',
    stock: 0,
  },
  {
    id: 3,
    tag: 'Paso 4',
    title: 'Registrada en tu panel',
    desc: 'Venta guardada con tus costos netos 100% protegidos.',
    badge: '+S/ 300 · Neto oculto',
    stock: 0,
  },
];

const SCENE_DURATION_MS = 3200;

export const DemoSection: React.FC<DemoSectionProps> = ({ embedded = false }) => {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setScene((prev) => (prev + 1) % SCENES.length);
      setTick((t) => t + 1);
    }, SCENE_DURATION_MS);
    return () => clearInterval(interval);
  }, [playing]);

  const current = SCENES[scene];

  const handleSelectScene = (idx: number) => {
    setScene(idx);
    setTick((t) => t + 1);
  };

  const handleReplay = () => {
    setScene(0);
    setPlaying(true);
    setTick((t) => t + 1);
  };

  const content = (
    <div className="max-w-[1060px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
      {/* Left: Video Storyboard & Progress Controls (2nd on mobile so video plays first!) */}
      <div className="order-2 lg:order-1 lg:col-span-6 space-y-4">
        <div className="hidden lg:block space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[12px] font-bold">
            <span className={`w-2 h-2 rounded-full bg-[#4648E5] ${playing ? 'animate-pulse' : ''}`} />
            <span>Demo animada · Flujo completo en 12 seg</span>
          </div>
          <h2 className="font-display font-extrabold text-[32px] leading-[1.12] tracking-[-0.025em] text-[#14172B]">
            Mira cómo convierte un chat en reserva
          </h2>
        </div>

        {/* 4 Animated Scene Pills (Desktop + Mobile Scrubber) */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
          {SCENES.map((item, idx) => {
            const active = scene === idx;
            const passed = idx < scene;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScene(idx)}
                className={`text-left rounded-2xl p-3 sm:p-3.5 border transition-all cursor-pointer relative overflow-hidden ${
                  active
                    ? 'bg-white border-[#4648E5] shadow-[0_8px_22px_rgba(70,72,229,0.09)]'
                    : 'bg-white/80 border-[#EAE8E3] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full text-[11.5px] font-bold flex items-center justify-center shrink-0 tabular-nums ${
                        active
                          ? 'bg-[#4648E5] text-white'
                          : passed
                          ? 'bg-[#ECFDF5] text-[#008F63]'
                          : 'bg-[#F3F4F6] text-[#5B6073]'
                      }`}
                    >
                      {passed ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : idx + 1}
                    </span>
                    <span className="font-display font-bold text-[13.5px] sm:text-[14.5px] text-[#14172B] truncate">
                      {item.title}
                    </span>
                  </div>
                  <span className="hidden sm:inline-block text-[11px] font-semibold text-[#5B6073] bg-[#FAF9F6] border border-[#EAE8E3] px-2 py-0.5 rounded-full shrink-0">
                    {item.badge}
                  </span>
                </div>

                <p className="hidden lg:block text-[13px] text-[#5B6073] mt-1 pl-8">
                  {item.desc}
                </p>

                {/* Animated Video Timeline Bar */}
                <div className="mt-2.5 h-1 w-full bg-[#F1EFEA] rounded-full overflow-hidden">
                  <div
                    key={active ? `active-${tick}` : `idle-${idx}`}
                    className={`h-full rounded-full ${
                      active
                        ? 'bg-[#4648E5] transition-all ease-linear'
                        : passed
                        ? 'bg-[#10B981] w-full'
                        : 'w-0'
                    }`}
                    style={
                      active
                        ? {
                            width: playing ? '100%' : '55%',
                            transitionDuration: playing ? `${SCENE_DURATION_MS}ms` : '200ms',
                          }
                        : undefined
                    }
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Video Playback Bar */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#14172B] hover:bg-[#252A4A] text-white text-[13px] font-semibold cursor-pointer transition-colors"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{playing ? 'Pausar' : 'Reproducir'}</span>
            </button>
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Reiniciar video"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#EAE8E3] text-[#5B6073] hover:text-[#14172B] text-[13px] font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Repetir</span>
            </button>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#008F63]">
            <Lock className="w-3.5 h-3.5" />
            Costos privados
          </span>
        </div>
      </div>

      {/* Right: Canva Pro-Style Animated Phone Stage (1st on mobile) */}
      <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center">
        {/* Mobile Title + Active Scene Callout */}
        <div className="lg:hidden w-full mb-3 flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display font-extrabold text-[22px] leading-tight text-[#14172B]">
              Flujo en WhatsApp
            </h2>
            <p className="text-[13px] text-[#5B6073]">{current.desc}</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[11.5px] font-bold shrink-0 tabular-nums">
            {scene + 1} / 4
          </span>
        </div>

        <div className="relative w-full max-w-[360px]">
          {/* Floating Canva-style animated callout badge */}
          <div
            key={`callout-${scene}`}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#EAE8E3] shadow-[0_10px_28px_rgba(20,23,43,0.12)] text-[12px] font-bold text-[#14172B] absolute -top-3 -right-3 z-20 anim-bubble"
          >
            {scene === 0 && <Sparkles className="w-3.5 h-3.5 text-[#4648E5]" />}
            {scene === 1 && <Zap className="w-3.5 h-3.5 text-[#D97706]" />}
            {scene >= 2 && <Check className="w-3.5 h-3.5 text-[#008F63] stroke-[3]" />}
            <span>{current.badge}</span>
          </div>

          <div className="rounded-[34px] bg-[#14172B] p-2.5 shadow-[0_24px_56px_rgba(20,23,43,0.18)] border border-[#282C45]">
            <div className="rounded-[26px] overflow-hidden bg-[#EFEAE2] flex flex-col min-h-[430px] sm:min-h-[460px]">
              {/* WhatsApp Header */}
              <div className="bg-white px-4 py-2.5 border-b border-[#EAE8E3] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src="/images/avatar-carmen.jpg"
                    alt="Agencia Carmen"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover border border-[#EAE8E3] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-[#14172B] truncate">
                      Carmen Tours · altoque
                    </p>
                    <p className="text-[11px] text-[#008F63] font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                      responde en 8 seg
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums border transition-colors ${
                    current.stock > 0
                      ? 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                      : 'bg-[#ECFDF5] text-[#008F63] border-[#A7F3D0]'
                  }`}
                >
                  {current.stock} cupos
                </span>
              </div>

              {/* Animated Stage */}
              <div className="flex-1 p-3.5 space-y-2.5 flex flex-col justify-between">
                <div className="space-y-2.5">
                  {/* Tour Card */}
                  <div className="bg-white rounded-2xl overflow-hidden border border-[#EAE8E3] shadow-xs flex items-center gap-2.5 p-2">
                    <img
                      src="/images/valle-sagrado-hero.jpg"
                      alt="Valle Sagrado"
                      referrerPolicy="no-referrer"
                      className="w-14 h-12 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[12.5px] font-bold text-[#14172B] truncate">
                        Valle Sagrado Full Day
                      </p>
                      <p className="text-[11px] text-[#5B6073] flex items-center gap-1 tabular-nums">
                        <MapPin className="w-3 h-3 text-[#008F63]" />
                        Mañana 7:30 a.m. · S/ 300
                      </p>
                    </div>
                  </div>

                  {/* Scene 0+: Tourist Question */}
                  <div className="flex justify-end anim-bubble">
                    <div className="max-w-[85%] bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3 py-2 text-[12.5px] leading-snug shadow-xs">
                      <p>Hola, ¿2 cupos para mañana? ¿Aceptan Yape?</p>
                      <p className="text-[10px] text-[#6B7083] text-right mt-0.5 inline-flex items-center justify-end gap-1 w-full tabular-nums">
                        23:15 <CheckCheck className="w-3 h-3 text-[#4648E5]" />
                      </p>
                    </div>
                  </div>

                  {/* Scene 0 only: Typing indicator */}
                  {scene === 0 && (
                    <div className="flex justify-start anim-bubble">
                      <div className="bg-white border border-[#EAE8E3] rounded-2xl rounded-tl-sm px-3.5 py-2 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8A8E9E] animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8A8E9E] animate-bounce" style={{ animationDelay: '0.15s' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8A8E9E] animate-bounce" style={{ animationDelay: '0.3s' }} />
                      </div>
                    </div>
                  )}

                  {/* Scene 1+: Instant Bot Answer */}
                  {scene >= 1 && (
                    <div className="flex justify-start anim-bubble">
                      <div className="max-w-[88%] bg-white border border-[#EAE8E3] text-[#14172B] rounded-2xl rounded-tl-sm px-3 py-2 text-[12.5px] leading-snug shadow-xs">
                        <p>
                          ¡Sí! Quedan <strong>2 cupos</strong> · <strong>S/ 300</strong> total (recojo, Pisac, buffet y Yape sin recargo).
                        </p>
                        <p className="text-[10px] text-[#6B7083] text-right mt-0.5 tabular-nums">23:15</p>
                      </div>
                    </div>
                  )}

                  {/* Scene 2+: Tourist confirms + Green confirmation card */}
                  {scene >= 2 && (
                    <>
                      <div className="flex justify-end anim-bubble">
                        <div className="bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3 py-1.5 text-[12px] font-medium shadow-xs">
                          Confirmo los 2 cupos
                        </div>
                      </div>

                      <div className="bg-[#12B981] text-white rounded-2xl p-3 shadow-sm anim-bubble">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 font-bold text-[12.5px]">
                            <Check className="w-4 h-4 stroke-[2.5] anim-check" />
                            <span>Reserva #ATQ-409</span>
                          </div>
                          <span className="text-[12px] font-extrabold tabular-nums">S/ 300</span>
                        </div>
                        <p className="text-[11px] text-white/95 mt-0.5">
                          2 cupos descontados al instante · 7:30 a.m.
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Scene 3: Animated Portal Sync Toast */}
                {scene === 3 && (
                  <div className="bg-[#14172B] text-white rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-[11.5px] font-semibold anim-bubble shadow-md">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                      Guardada en tu panel · +S/ 300
                    </span>
                    <span className="text-[#A5B4FC]">Neto oculto</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section id="demo" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24">
      {content}
    </section>
  );
};

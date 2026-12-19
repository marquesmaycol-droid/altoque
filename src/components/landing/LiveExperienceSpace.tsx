import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCheck,
  CheckCircle2,
  EyeOff,
  LayoutDashboard,
  Lock,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Ticket,
  Zap,
} from 'lucide-react';

interface LiveExperienceSpaceProps {
  activeTab: 'whatsapp' | 'portal';
  onNavigate: (path: string) => void;
}

const WHATSAPP_SCENES = [
  {
    id: 0,
    label: '1. Escribe',
    title: 'Llega desde tu anuncio',
    desc: 'El turista toca tu anuncio y pregunta a las 11:15 p.m.',
    badge: 'Anuncio → WhatsApp',
    stock: 2,
  },
  {
    id: 1,
    label: '2. Responde',
    title: 'Responde en 8 segundos',
    desc: 'Consulta tu stock real, da el precio público y aclara pagos.',
    badge: '⚡ 8 seg · Cupo real',
    stock: 2,
  },
  {
    id: 2,
    label: '3. Confirma',
    title: 'Cierra la reserva solo',
    desc: 'Emite el código #ATQ-409 y descuenta los 2 cupos.',
    badge: 'Stock: 2 → 0',
    stock: 0,
  },
  {
    id: 3,
    label: '4. Al Panel',
    title: 'Envía la venta a tu Panel',
    desc: 'Todo queda registrado en tu agencia sin exponer costos netos.',
    badge: 'Sincronizado al Panel',
    stock: 0,
  },
];

const PORTAL_SCENES = [
  {
    id: 0,
    label: '1. Hoy',
    title: 'Resumen del día al instante',
    desc: 'Ves reservas cerradas, ganancia neta y estado del bot.',
    badge: 'Bot activo · 8 seg',
  },
  {
    id: 1,
    label: '2. Reserva',
    title: 'Entra la reserva desde WhatsApp',
    desc: 'El cierre #ATQ-409 aparece aquí solo, sin copiar ni pegar.',
    badge: '+1 reserva (#ATQ-409)',
  },
  {
    id: 2,
    label: '3. Cupos',
    title: 'Cupos actualizados sin sobreventa',
    desc: 'El calendario baja de 2 a 0 cupos automáticamente.',
    badge: 'Vie 18: 2 → 0 cupos',
  },
  {
    id: 3,
    label: '4. Bóveda',
    title: 'Tus costos netos bajo llave',
    desc: 'El bot solo usa el PVP; tu margen nunca sale al chat.',
    badge: 'Neto protegido',
  },
];

const SCENE_DURATION_MS = 3200;

export const LiveExperienceSpace: React.FC<LiveExperienceSpaceProps> = ({
  activeTab,
  onNavigate,
}) => {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tick, setTick] = useState(0);

  const scenes = activeTab === 'whatsapp' ? WHATSAPP_SCENES : PORTAL_SCENES;
  const current = scenes[scene] ?? scenes[0];

  useEffect(() => {
    setScene(0);
    setPlaying(true);
    setTick((t) => t + 1);
  }, [activeTab]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setScene((prev) => (prev + 1) % scenes.length);
      setTick((t) => t + 1);
    }, SCENE_DURATION_MS);
    return () => clearInterval(timer);
  }, [playing, scenes.length]);

  const handleSelectScene = (idx: number) => {
    setScene(idx);
    setTick((t) => t + 1);
  };

  const handleReplay = () => {
    setScene(0);
    setPlaying(true);
    setTick((t) => t + 1);
  };

  return (
    <section className="py-5 sm:py-9 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1060px] mx-auto space-y-6">
        {/* Clear Big-Picture Explanation + Side Selector */}
        <div className="space-y-3.5">
          <div className="text-center max-w-[600px] mx-auto">
            <h1 className="font-display font-extrabold text-[24px] sm:text-[32px] leading-[1.15] tracking-[-0.025em] text-[#14172B]">
              Elige qué lado quieres ver en acción
            </h1>
            <p className="text-[13.5px] sm:text-[15px] text-[#5B6073] mt-1">
              El turista cierra su reserva en <strong className="text-[#14172B]">WhatsApp</strong> y tu{' '}
              <strong className="text-[#14172B]">Panel</strong> se actualiza solo al instante.
            </p>
          </div>

          {/* 2 Clear Explanatory Side Cards */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 max-w-[760px] mx-auto">
            <button
              type="button"
              onClick={() => onNavigate('/demo')}
              className={`text-left rounded-2xl p-3 sm:p-4 border transition-all cursor-pointer touch-manipulation flex items-start gap-2.5 sm:gap-3.5 ${
                activeTab === 'whatsapp'
                  ? 'bg-white border-[#10B981] ring-1 ring-[#10B981]/25 shadow-[0_8px_22px_rgba(16,185,129,0.10)]'
                  : 'bg-white/75 border-[#EAE8E3] hover:bg-white'
              }`}
            >
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  activeTab === 'whatsapp'
                    ? 'bg-[#ECFDF5] text-[#008F63]'
                    : 'bg-[#F3F4F6] text-[#5B6073]'
                }`}
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-[13.5px] sm:text-[15px] text-[#14172B] leading-tight">
                  1 · En WhatsApp
                </p>
                <p className="text-[11.5px] sm:text-[12.5px] text-[#5B6073] mt-0.5 leading-snug">
                  Lo que ve y responde al turista
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/portal')}
              className={`text-left rounded-2xl p-3 sm:p-4 border transition-all cursor-pointer touch-manipulation flex items-start gap-2.5 sm:gap-3.5 ${
                activeTab === 'portal'
                  ? 'bg-white border-[#4648E5] ring-1 ring-[#4648E5]/25 shadow-[0_8px_22px_rgba(70,72,229,0.10)]'
                  : 'bg-white/75 border-[#EAE8E3] hover:bg-white'
              }`}
            >
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  activeTab === 'portal'
                    ? 'bg-[#EEF2FF] text-[#4648E5]'
                    : 'bg-[#F3F4F6] text-[#5B6073]'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-[13.5px] sm:text-[15px] text-[#14172B] leading-tight">
                  2 · En tu Panel
                </p>
                <p className="text-[11.5px] sm:text-[12.5px] text-[#5B6073] mt-0.5 leading-snug">
                  Cómo se ordena en tu agencia
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Focused Single-View Animated Video Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pt-1">
          {/* Left: Storyboard & Video Controls (2nd on mobile) */}
          <div className="order-2 lg:order-1 lg:col-span-5 space-y-4">
            <div className="hidden lg:block space-y-1.5">
              <span
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12px] font-bold ${
                  activeTab === 'whatsapp'
                    ? 'bg-[#ECFDF5] text-[#008F63]'
                    : 'bg-[#EEF2FF] text-[#4648E5]'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    activeTab === 'whatsapp' ? 'bg-[#10B981]' : 'bg-[#4648E5]'
                  } ${playing ? 'animate-pulse' : ''}`}
                />
                <span>
                  {activeTab === 'whatsapp'
                    ? 'Lado del turista · WhatsApp'
                    : 'Lado de tu agencia · Panel'}
                </span>
              </span>
              <h2 className="font-display font-extrabold text-[26px] leading-[1.15] text-[#14172B]">
                {current.title}
              </h2>
              <p className="text-[14.5px] text-[#5B6073]">{current.desc}</p>
            </div>

            {/* 4-Step Animated Progress Pills */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {scenes.map((item, idx) => {
                const active = scene === idx;
                const passed = idx < scene;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectScene(idx)}
                    className={`text-left rounded-2xl p-3 border transition-all cursor-pointer touch-manipulation ${
                      active
                        ? 'bg-white border-[#4648E5] shadow-[0_6px_18px_rgba(70,72,229,0.08)]'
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
                        <span className="font-display font-bold text-[13px] sm:text-[14px] text-[#14172B] truncate">
                          {item.title}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 h-1 w-full bg-[#F1EFEA] rounded-full overflow-hidden">
                      <div
                        key={active ? `${activeTab}-active-${tick}` : `${activeTab}-idle-${idx}`}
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

            {/* Playback + Cross-link to the other side */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#14172B] hover:bg-[#252A4A] text-white text-[12.5px] font-semibold cursor-pointer transition-colors"
                >
                  {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{playing ? 'Pausar' : 'Reproducir'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Repetir animación"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-[#EAE8E3] text-[#5B6073] hover:text-[#14172B] text-[12.5px] font-semibold cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Repetir</span>
                </button>
              </div>

              {activeTab === 'whatsapp' ? (
                <button
                  type="button"
                  onClick={() => onNavigate('/portal')}
                  className="inline-flex items-center gap-1 text-[13px] font-bold text-[#4648E5] hover:text-[#3739C8] cursor-pointer"
                >
                  <span>Ahora ver en tu Panel</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('/app')}
                  className="inline-flex items-center gap-1 text-[13px] font-bold text-[#4648E5] hover:text-[#3739C8] cursor-pointer"
                >
                  <span>Abrir portal completo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right: Dedicated Visual Video Stage (1st on mobile) */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col items-center">
            {/* Mobile Scene Caption */}
            <div className="lg:hidden w-full mb-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-display font-bold text-[16px] text-[#14172B] truncate">
                  {current.title}
                </p>
                <p className="text-[12.5px] text-[#5B6073] truncate">{current.desc}</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[11.5px] font-bold shrink-0 tabular-nums">
                {scene + 1} / 4
              </span>
            </div>

            {activeTab === 'whatsapp' ? (
              <div className="relative w-full max-w-[360px]">
                <div
                  key={`wa-badge-${scene}`}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#EAE8E3] shadow-[0_10px_24px_rgba(20,23,43,0.10)] text-[12px] font-bold text-[#14172B] absolute -top-3 -right-3 z-20 anim-bubble"
                >
                  {scene === 0 && <Sparkles className="w-3.5 h-3.5 text-[#4648E5]" />}
                  {scene === 1 && <Zap className="w-3.5 h-3.5 text-[#D97706]" />}
                  {scene >= 2 && <Check className="w-3.5 h-3.5 text-[#008F63] stroke-[3]" />}
                  <span>{current.badge}</span>
                </div>

                <div className="rounded-[34px] bg-[#14172B] p-2.5 shadow-[0_24px_56px_rgba(20,23,43,0.18)] border border-[#282C45]">
                  <div className="rounded-[26px] overflow-hidden bg-[#EFEAE2] flex flex-col min-h-[420px] sm:min-h-[450px]">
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
                          (current as typeof WHATSAPP_SCENES[number]).stock > 0
                            ? 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                            : 'bg-[#ECFDF5] text-[#008F63] border-[#A7F3D0]'
                        }`}
                      >
                        {(current as typeof WHATSAPP_SCENES[number]).stock} cupos
                      </span>
                    </div>

                    <div className="flex-1 p-3.5 space-y-2.5 flex flex-col justify-between">
                      <div className="space-y-2.5">
                        <div className="bg-white rounded-2xl border border-[#EAE8E3] shadow-xs flex items-center gap-2.5 p-2">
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

                        <div className="flex justify-end anim-bubble">
                          <div className="max-w-[86%] bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3 py-2 text-[12.5px] leading-snug shadow-xs">
                            <p>Hola, ¿2 cupos para mañana? ¿Aceptan Yape?</p>
                            <p className="text-[10px] text-[#6B7083] text-right mt-0.5 inline-flex items-center justify-end gap-1 w-full tabular-nums">
                              23:15 <CheckCheck className="w-3 h-3 text-[#4648E5]" />
                            </p>
                          </div>
                        </div>

                        {scene === 0 && (
                          <div className="flex justify-start anim-bubble">
                            <div className="bg-white border border-[#EAE8E3] rounded-2xl rounded-tl-sm px-3.5 py-2 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#8A8E9E] animate-bounce" />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#8A8E9E] animate-bounce" style={{ animationDelay: '0.15s' }} />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#8A8E9E] animate-bounce" style={{ animationDelay: '0.3s' }} />
                            </div>
                          </div>
                        )}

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

                        {scene >= 2 && (
                          <>
                            <div className="flex justify-end anim-bubble">
                              <div className="bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3 py-1.5 text-[12px] font-medium shadow-xs">
                                Confirmo los 2 cupos
                              </div>
                            </div>

                            <div className="bg-[#12B981] text-white rounded-2xl p-3 shadow-sm anim-bubble">
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 font-bold text-[12.5px]">
                                  <Check className="w-4 h-4 stroke-[2.5] anim-check" />
                                  Reserva #ATQ-409
                                </span>
                                <span className="text-[12px] font-extrabold tabular-nums">S/ 300</span>
                              </div>
                              <p className="text-[11px] text-white/95 mt-0.5">
                                2 cupos descontados · Recojo 7:30 a.m.
                              </p>
                            </div>
                          </>
                        )}
                      </div>

                      {scene === 3 && (
                        <button
                          type="button"
                          onClick={() => onNavigate('/portal')}
                          className="w-full bg-[#14172B] hover:bg-[#23284A] text-white rounded-xl px-3 py-2.5 flex items-center justify-between gap-2 text-[12px] font-semibold anim-bubble shadow-md cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                            Enviada a tu Panel · +S/ 300
                          </span>
                          <span className="text-[#A5B4FC] inline-flex items-center gap-1">
                            Ver Panel <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Dedicated Portal Animated Stage */
              <div className="w-full bg-white border border-[#EAE8E3] rounded-[26px] shadow-[0_20px_50px_rgba(20,23,43,0.10)] overflow-hidden">
                <div className="bg-[#FAF9F6] border-b border-[#EAE8E3] px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0 animate-pulse" />
                    <span className="font-display font-bold text-[14px] text-[#14172B] truncate">
                      Carmen Tours · Panel
                    </span>
                  </div>
                  <span
                    key={`p-badge-${scene}`}
                    className="px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[11.5px] font-bold whitespace-nowrap anim-bubble"
                  >
                    {current.badge}
                  </span>
                </div>

                <div className="p-4 sm:p-6 min-h-[340px] sm:min-h-[360px] flex flex-col justify-between gap-4 bg-[#FAF9F6]/60">
                  {scene === 0 && (
                    <div key="p-s0" className="space-y-4 anim-bubble">
                      <div className="flex items-center justify-between">
                        <p className="font-display font-extrabold text-[20px] text-[#14172B]">
                          Buenos días, Carmen
                        </p>
                        <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#008F63] text-[11.5px] font-bold">
                          Prom. 8 seg
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-4 flex items-end justify-between gap-2">
                          <div>
                            <p className="text-[12px] text-[#5B6073]">Reservas</p>
                            <p className="font-display font-extrabold text-[28px] text-[#14172B] leading-none mt-1 tabular-nums">
                              24
                            </p>
                          </div>
                          <svg viewBox="0 0 80 34" className="w-16 h-8 shrink-0" aria-hidden="true">
                            <path
                              d="M3 28 C16 24, 24 16, 36 19 C48 22, 58 9, 77 4"
                              fill="none"
                              stroke="#10B981"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              className="anim-draw"
                            />
                          </svg>
                        </div>

                        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-4 flex items-end justify-between gap-2">
                          <div>
                            <p className="text-[12px] text-[#5B6073]">Ganancia neta</p>
                            <p className="font-display font-extrabold text-[26px] text-[#14172B] leading-none mt-1 tabular-nums">
                              S/ 1,728
                            </p>
                          </div>
                          <svg viewBox="0 0 80 34" className="w-16 h-8 shrink-0" aria-hidden="true">
                            <path
                              d="M3 29 C18 22, 28 20, 42 14 C56 10, 66 8, 77 4"
                              fill="none"
                              stroke="#4648E5"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              className="anim-draw"
                            />
                          </svg>
                        </div>
                      </div>

                      <div className="bg-white border border-[#EAE8E3] rounded-2xl px-4 py-3 flex items-center justify-between text-[13px]">
                        <span className="inline-flex items-center gap-2 font-medium text-[#14172B]">
                          <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                          Quedan 2 cupos para mañana
                        </span>
                        <span className="text-[#4648E5] font-semibold">Valle Sagrado</span>
                      </div>
                    </div>
                  )}

                  {scene === 1 && (
                    <div key="p-s1" className="space-y-3 anim-bubble">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-display font-bold text-[16px] text-[#14172B]">
                          <Ticket className="w-4 h-4 text-[#008F63]" />
                          Reservas en vivo
                        </span>
                        <span className="text-[12px] font-bold text-[#008F63] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full">
                          Recién cerrada en WhatsApp
                        </span>
                      </div>

                      <div className="bg-[#ECFDF5] border-2 border-[#10B981] rounded-2xl p-3.5 flex items-center justify-between gap-2 shadow-sm anim-bubble">
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-bold text-[#14172B] truncate">
                            #ATQ-409 · Valle Sagrado
                          </p>
                          <p className="text-[12px] text-[#065F46] tabular-nums">
                            2 pax · Cerrada por WhatsApp en 8 seg
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#12B981] text-white text-[12px] font-bold shrink-0 tabular-nums">
                          <CheckCircle2 className="w-3.5 h-3.5 anim-check" /> S/ 300
                        </span>
                      </div>

                      <div className="bg-white border border-[#EAE8E3] rounded-2xl p-3.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-bold text-[#14172B] truncate">
                            #ATQ-408 · Laguna Humantay
                          </p>
                          <p className="text-[12px] text-[#5B6073] tabular-nums">2 pax · Sáb 19 Dic</p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-[12px] font-bold shrink-0">
                          Por pagar
                        </span>
                      </div>
                    </div>
                  )}

                  {scene === 2 && (
                    <div key="p-s2" className="space-y-4 anim-bubble">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-display font-bold text-[16px] text-[#14172B]">
                          <Calendar className="w-4 h-4 text-[#D97706]" />
                          Control de cupos
                        </span>
                        <span className="text-[12px] font-bold text-[#008F63]">0% sobreventa</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5 text-center">
                        <div className="bg-white border-2 border-[#4648E5] rounded-2xl p-3.5 shadow-sm">
                          <p className="text-[11.5px] font-semibold text-[#5B6073]">Vie 18</p>
                          <p className="font-display font-extrabold text-[18px] text-[#4648E5] mt-1 tabular-nums">
                            0 cupos
                          </p>
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[10.5px] font-bold">
                            Completo
                          </span>
                        </div>

                        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-3.5">
                          <p className="text-[11.5px] font-semibold text-[#5B6073]">Sáb 19</p>
                          <p className="font-display font-extrabold text-[18px] text-[#008F63] mt-1 tabular-nums">
                            6 cupos
                          </p>
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#008F63] text-[10.5px] font-bold">
                            Activo
                          </span>
                        </div>

                        <div className="bg-[#F5F4F0] border border-[#EAE8E3] rounded-2xl p-3.5">
                          <p className="text-[11.5px] font-semibold text-[#5B6073]">Dom 20</p>
                          <p className="font-display font-bold text-[16px] text-[#5B6073] mt-1">
                            Pausado
                          </p>
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-white text-[#6B7083] text-[10.5px] font-semibold">
                            1 clic
                          </span>
                        </div>
                      </div>

                      <p className="text-[12.5px] text-center font-medium text-[#5B6073]">
                        Al llegar a 0, el bot ofrece la siguiente fecha disponible.
                      </p>
                    </div>
                  )}

                  {scene === 3 && (
                    <div key="p-s3" className="space-y-4 anim-bubble">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-display font-bold text-[16px] text-[#14172B]">
                          <Lock className="w-4 h-4 text-[#14172B]" />
                          Bóveda de precios
                        </span>
                        <EyeOff className="w-4 h-4 text-[#5B6073]" />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-4">
                          <p className="text-[11.5px] font-semibold text-[#5B6073]">
                            Ve el turista (PVP)
                          </p>
                          <p className="font-display font-extrabold text-[26px] text-[#4648E5] mt-1 tabular-nums">
                            S/ 150 <span className="text-[13px] font-semibold text-[#5B6073]">/ pax</span>
                          </p>
                        </div>

                        <div className="bg-[#14172B] text-white rounded-2xl p-4">
                          <p className="text-[11.5px] font-semibold text-white/75 inline-flex items-center gap-1.5">
                            <Lock className="w-3 h-3 text-[#10B981]" /> Solo visible para ti
                          </p>
                          <p className="font-display font-extrabold text-[24px] tracking-widest mt-1">
                            S/ •••
                          </p>
                        </div>
                      </div>

                      <p className="text-[12.5px] text-center font-medium text-[#008F63]">
                        Tu costo neto nunca sale al chat de WhatsApp.
                      </p>
                    </div>
                  )}

                  <div className="pt-3 border-t border-[#EAE8E3] flex items-center justify-between text-[12px]">
                    <button
                      type="button"
                      onClick={() => onNavigate('/demo')}
                      className="font-semibold text-[#5B6073] hover:text-[#14172B] cursor-pointer"
                    >
                      ← Ver lado WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/app')}
                      className="font-bold text-[#4648E5] hover:text-[#3739C8] cursor-pointer inline-flex items-center gap-1"
                    >
                      Abrir portal completo <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

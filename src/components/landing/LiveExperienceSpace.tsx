import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  LayoutDashboard,
  Lock,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Ticket,
  Zap,
} from 'lucide-react';

interface LiveExperienceSpaceProps {
  activeTab: 'whatsapp' | 'portal';
  onNavigate: (path: string) => void;
}

interface DemoStep {
  id: number;
  time: string;
  shortLabel: string;
  title: string;
  plainSummary: string;
  behindTheScenes: string;
  whatsappBadge: string;
  portalBadge: string;
  whatsappBridge: string;
  portalBridge: string;
  stockAfter: number;
}

const DEMO_STEPS: DemoStep[] = [
  {
    id: 0,
    time: '11:15 p.m.',
    shortLabel: 'Pregunta',
    title: 'El turista escribe de noche',
    plainSummary:
      'Llega desde tu anuncio preguntando por 2 cupos para mañana y si aceptan Yape.',
    behindTheScenes: 'altoque lee tu calendario del Vie 18 y ve que quedan 2 cupos.',
    whatsappBadge: '11:15 p.m. · Llega del anuncio',
    portalBadge: 'Consultando stock real...',
    whatsappBridge: 'El turista escribió: "¿2 cupos para mañana? ¿Aceptan Yape?"',
    portalBridge: 'Stock Vie 18: 2 cupos libres · Bot listo para responder',
    stockAfter: 2,
  },
  {
    id: 1,
    time: '11:15 p.m. (+8 seg)',
    shortLabel: 'Responde',
    title: 'Responde solo en 8 segundos',
    plainSummary:
      'Da el precio público exacto (S/ 150 por persona), lo que incluye y confirma pago con Yape.',
    behindTheScenes: 'Solo muestra tu PVP. Tu costo neto sigue oculto bajo llave.',
    whatsappBadge: '⚡ Responde en 8 seg',
    portalBadge: 'PVP enviado · Neto oculto',
    whatsappBridge: 'altoque respondió con cupos reales, S/ 300 total y Yape sin recargo.',
    portalBridge: 'PVP enviado: S/ 150/pax · Costo neto S/ 95/pax protegido',
    stockAfter: 2,
  },
  {
    id: 2,
    time: '11:16 p.m.',
    shortLabel: 'Reserva',
    title: 'Cierra la venta y descuenta cupos',
    plainSummary:
      'El turista confirma por Yape, recibe su código #ATQ-409 y el bot bloquea esos 2 cupos.',
    behindTheScenes: 'El calendario pasa de 2 a 0 cupos al instante para evitar sobreventa.',
    whatsappBadge: 'Ticket #ATQ-409 emitido',
    portalBadge: 'Vie 18: 2 → 0 cupos',
    whatsappBridge: 'Confirmación enviada: Ticket #ATQ-409 · Recojo 7:30 a.m.',
    portalBridge: 'Calendario Vie 18 actualizado: 2 → 0 cupos (Completo)',
    stockAfter: 0,
  },
  {
    id: 3,
    time: 'Al instante',
    shortLabel: 'En tu Panel',
    title: 'Todo queda ordenado en tu agencia',
    plainSummary:
      'La venta suma a tus ingresos de hoy. Si otro turista escribe, el bot le ofrece el sábado.',
    behindTheScenes: 'Cero copiar y pegar. Cero riesgo de vender un cupo que ya no existe.',
    whatsappBadge: 'Chat cerrado · 0% sobreventa',
    portalBadge: '+1 reserva (#ATQ-409)',
    whatsappBridge: 'Si entra otro cliente, el bot le ofrece 10 cupos del Sáb 19.',
    portalBridge: 'Reserva #ATQ-409 (+S/ 300) ya aparece en tu lista de Hoy',
    stockAfter: 0,
  },
];

const SCENE_DURATION_MS = 5200;

export const LiveExperienceSpace: React.FC<LiveExperienceSpaceProps> = ({
  activeTab,
  onNavigate,
}) => {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tick, setTick] = useState(0);
  const [showNextDayTest, setShowNextDayTest] = useState(false);

  const current = DEMO_STEPS[scene] ?? DEMO_STEPS[0];

  useEffect(() => {
    if (scene !== 3) {
      setShowNextDayTest(false);
    }
  }, [scene]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setScene((prev) => (prev + 1) % DEMO_STEPS.length);
      setTick((t) => t + 1);
    }, SCENE_DURATION_MS);
    return () => clearInterval(timer);
  }, [playing]);

  const handleSelectScene = (idx: number) => {
    setPlaying(false);
    setScene(idx);
    setTick((t) => t + 1);
  };

  const handlePrev = () => {
    setPlaying(false);
    setScene((prev) => (prev - 1 + DEMO_STEPS.length) % DEMO_STEPS.length);
    setTick((t) => t + 1);
  };

  const handleNext = () => {
    setPlaying(false);
    setScene((prev) => (prev + 1) % DEMO_STEPS.length);
    setTick((t) => t + 1);
  };

  const handleReplay = () => {
    setShowNextDayTest(false);
    setScene(0);
    setPlaying(true);
    setTick((t) => t + 1);
  };

  const handleTestOverbooking = () => {
    setPlaying(false);
    setShowNextDayTest(true);
  };

  return (
    <section className="py-5 sm:py-9 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1080px] mx-auto space-y-6">
        {/* Clear Big-Picture Explanation + Synchronized Perspective Selector */}
        <div className="space-y-4">
          <div className="text-center max-w-[660px] mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#EAE8E3] text-[12px] font-semibold text-[#5B6073] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              Ejemplo real: Valle Sagrado Full Day · 2 cupos · S/ 150 c/u
            </span>
            <h1 className="font-display font-extrabold text-[24px] sm:text-[34px] leading-[1.14] tracking-[-0.025em] text-[#14172B]">
              Una venta real en 4 pasos, de principio a fin
            </h1>
            <p className="text-[13.5px] sm:text-[15px] text-[#5B6073] leading-relaxed">
              Mira exactamente qué pasa en el <strong className="text-[#14172B]">WhatsApp del turista</strong> y
              qué se actualiza al mismo tiempo en el <strong className="text-[#14172B]">Panel de tu agencia</strong>.
            </p>
          </div>

          {/* 2 Clear Synchronized Perspective Cards */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 max-w-[780px] mx-auto">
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
                <div className="flex items-center gap-1.5 flex-wrap">
                  <p className="font-display font-bold text-[13.5px] sm:text-[15px] text-[#14172B] leading-tight">
                    1 · Lo que ve el turista
                  </p>
                  {activeTab === 'whatsapp' && (
                    <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#008F63] text-[10px] font-bold">
                      Viendo ahora
                    </span>
                  )}
                </div>
                <p className="text-[11.5px] sm:text-[12.5px] text-[#5B6073] mt-0.5 leading-snug">
                  Chat automático en tu WhatsApp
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
                <div className="flex items-center gap-1.5 flex-wrap">
                  <p className="font-display font-bold text-[13.5px] sm:text-[15px] text-[#14172B] leading-tight">
                    2 · Lo que ves tú
                  </p>
                  {activeTab === 'portal' && (
                    <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[10px] font-bold">
                      Viendo ahora
                    </span>
                  )}
                </div>
                <p className="text-[11.5px] sm:text-[12.5px] text-[#5B6073] mt-0.5 leading-snug">
                  Panel de reservas, cupos y costos
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Synchronized Storyboard + Visual Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-start pt-1">
          {/* Left: Unified 4-Step Storyboard & Controls (2nd on mobile) */}
          <div className="order-2 lg:order-1 lg:col-span-5 space-y-4">
            {/* Active Step Explanation Box (Desktop) */}
            <div className="hidden lg:block bg-white border border-[#EAE8E3] rounded-2xl p-4 space-y-2.5 shadow-[0_6px_20px_rgba(20,23,43,0.04)]">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11.5px] font-bold ${
                    activeTab === 'whatsapp'
                      ? 'bg-[#ECFDF5] text-[#008F63]'
                      : 'bg-[#EEF2FF] text-[#4648E5]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      activeTab === 'whatsapp' ? 'bg-[#10B981]' : 'bg-[#4648E5]'
                    } ${playing ? 'animate-pulse' : ''}`}
                  />
                  Paso {scene + 1} de 4 · {current.time}
                </span>
                <span className="text-[11.5px] font-semibold text-[#5B6073]">
                  {playing ? 'Auto-reproduciendo' : 'En pausa (tu ritmo)'}
                </span>
              </div>

              <h2 className="font-display font-extrabold text-[22px] leading-[1.18] text-[#14172B]">
                {current.title}
              </h2>
              <p className="text-[14px] text-[#373B4E] leading-relaxed">
                {current.plainSummary}
              </p>

              <div className="pt-2 border-t border-[#F1EFEA] flex items-start gap-2 text-[12.5px] text-[#4648E5] font-medium">
                <Zap className="w-4 h-4 shrink-0 mt-0.5 text-[#D97706]" />
                <span>
                  <strong className="text-[#14172B]">Por dentro:</strong> {current.behindTheScenes}
                </span>
              </div>
            </div>

            {/* 4-Step Progress Selector */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {DEMO_STEPS.map((item, idx) => {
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
                      <div className="flex items-center gap-2.5 min-w-0">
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
                        <div className="min-w-0">
                          <span className="font-display font-bold text-[13px] sm:text-[13.5px] text-[#14172B] block truncate">
                            {item.title}
                          </span>
                          <span className="hidden lg:block text-[11.5px] text-[#5B6073] truncate">
                            {item.time} · {item.shortLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 h-1 w-full bg-[#F1EFEA] rounded-full overflow-hidden">
                      <div
                        key={active ? `step-active-${tick}` : `step-idle-${idx}`}
                        className={`h-full rounded-full ${
                          active
                            ? playing
                              ? 'bg-[#4648E5] w-full anim-progress'
                              : 'bg-[#4648E5] w-full'
                            : passed
                            ? 'bg-[#10B981] w-full'
                            : 'w-0'
                        }`}
                        style={
                          active && playing
                            ? {
                                animationDuration: `${SCENE_DURATION_MS}ms`,
                              }
                            : undefined
                        }
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Playback & Manual Step Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Paso anterior"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#EAE8E3] text-[#373B4E] hover:text-[#14172B] hover:border-[#C9C6BE] cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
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
                  onClick={handleNext}
                  aria-label="Siguiente paso"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#EAE8E3] text-[#373B4E] hover:text-[#14172B] hover:border-[#C9C6BE] cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Repetir desde el inicio"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white border border-[#EAE8E3] text-[#5B6073] hover:text-[#14172B] text-[12px] font-semibold cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Inicio</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/registro')}
                className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#4648E5] hover:text-[#3739C8] cursor-pointer"
              >
                <span>Probar en mi agencia</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right: Visual Stage + Live Cross-Side Sync Bridge (1st on mobile) */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col items-center space-y-4">
            {/* Mobile Scene Explanation Card */}
            <div className="lg:hidden w-full bg-white border border-[#EAE8E3] rounded-2xl p-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-[15.5px] text-[#14172B]">
                  {current.title}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[11px] font-bold shrink-0 tabular-nums">
                  Paso {scene + 1} / 4
                </span>
              </div>
              <p className="text-[12.5px] text-[#5B6073] leading-snug">{current.plainSummary}</p>
              <p className="text-[11.5px] text-[#4648E5] font-medium pt-0.5">
                ⚡ {current.behindTheScenes}
              </p>
            </div>

            {activeTab === 'whatsapp' ? (
              <div className="w-full max-w-[400px] space-y-3.5">
                <div className="relative">
                  <div
                    key={`wa-badge-${scene}`}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#EAE8E3] shadow-[0_10px_24px_rgba(20,23,43,0.10)] text-[12px] font-bold text-[#14172B] absolute -top-3 -right-3 z-20 anim-bubble"
                  >
                    {scene === 0 && <Sparkles className="w-3.5 h-3.5 text-[#4648E5]" />}
                    {scene === 1 && <Zap className="w-3.5 h-3.5 text-[#D97706]" />}
                    {scene >= 2 && <Check className="w-3.5 h-3.5 text-[#008F63] stroke-[3]" />}
                    <span>{current.whatsappBadge}</span>
                  </div>

                  {/* Phone Mockup */}
                  <div className="rounded-[34px] bg-[#14172B] p-2.5 shadow-[0_24px_56px_rgba(20,23,43,0.18)] border border-[#282C45]">
                    <div className="rounded-[26px] overflow-hidden bg-[#EFEAE2] flex flex-col min-h-[430px] sm:min-h-[460px]">
                      {/* WhatsApp Top Bar */}
                      <div className="bg-white px-4 py-2.5 border-b border-[#EAE8E3] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src="/images/avatar-carmen.jpg"
                            alt="Carmen Tours"
                            referrerPolicy="no-referrer"
                            className="w-8 h-8 rounded-full object-cover border border-[#EAE8E3] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-[13px] font-bold text-[#14172B] truncate">
                              Carmen Tours · altoque
                            </p>
                            <p className="text-[11px] text-[#008F63] font-medium flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                              Bot activo · responde en 8 seg
                            </p>
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums border transition-colors ${
                            current.stockAfter > 0
                              ? 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                              : 'bg-[#ECFDF5] text-[#008F63] border-[#A7F3D0]'
                          }`}
                        >
                          {current.stockAfter > 0
                            ? `${current.stockAfter} cupos`
                            : '0 cupos · Lleno'}
                        </span>
                      </div>

                      {/* Chat Messages */}
                      <div className="flex-1 p-3.5 space-y-2.5 flex flex-col justify-between">
                        <div className="space-y-2.5">
                          {/* Tour Context Card from Ad */}
                          <div className="bg-white rounded-2xl border border-[#EAE8E3] shadow-2xs flex items-center gap-2.5 p-2">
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
                                <MapPin className="w-3 h-3 text-[#008F63] shrink-0" />
                                Vie 18 Dic · 7:30 a.m. · S/ 150 c/u
                              </p>
                            </div>
                          </div>

                          {/* Step 0: Tourist Message */}
                          <div className="flex justify-end anim-bubble">
                            <div className="max-w-[88%] bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3 py-2 text-[12.5px] leading-snug shadow-2xs">
                              <p className="text-[10px] font-bold text-[#065F46] mb-0.5">
                                Turista (desde tu anuncio)
                              </p>
                              <p>Hola, ¿2 cupos para mañana? ¿Aceptan Yape?</p>
                              <p className="text-[10px] text-[#6B7083] text-right mt-0.5 inline-flex items-center justify-end gap-1 w-full tabular-nums">
                                23:15 <CheckCheck className="w-3 h-3 text-[#4648E5]" />
                              </p>
                            </div>
                          </div>

                          {/* Step 0: Typing Indicator */}
                          {scene === 0 && (
                            <div className="flex justify-start anim-bubble">
                              <div className="bg-white border border-[#EAE8E3] rounded-2xl rounded-tl-sm px-3.5 py-2 flex items-center gap-2">
                                <span className="flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#4648E5] animate-bounce" />
                                  <span
                                    className="w-1.5 h-1.5 rounded-full bg-[#4648E5] animate-bounce"
                                    style={{ animationDelay: '0.15s' }}
                                  />
                                  <span
                                    className="w-1.5 h-1.5 rounded-full bg-[#4648E5] animate-bounce"
                                    style={{ animationDelay: '0.3s' }}
                                  />
                                </span>
                                <span className="text-[11px] text-[#5B6073] font-medium">
                                  consultando tus cupos...
                                </span>
                              </div>
                            </div>
                          )}

                          {/* Step 1+: Bot Reply */}
                          {scene >= 1 && (
                            <div className="flex justify-start anim-bubble">
                              <div className="max-w-[90%] bg-white border border-[#EAE8E3] text-[#14172B] rounded-2xl rounded-tl-sm px-3 py-2 text-[12.5px] leading-snug shadow-2xs">
                                <p className="text-[10px] font-bold text-[#4648E5] mb-0.5">
                                  altoque · respuesta automática
                                </p>
                                <p>
                                  ¡Sí! Quedan <strong>2 cupos</strong>. Son{' '}
                                  <strong>S/ 150 c/u (S/ 300 total)</strong>: incluye recojo, Pisac,
                                  buffet y Yape sin recargo.
                                </p>
                                <p className="text-[10px] text-[#6B7083] text-right mt-0.5 tabular-nums">
                                  23:15
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Step 2+: Tourist Confirms + Ticket */}
                          {scene >= 2 && (
                            <>
                              <div className="flex justify-end anim-bubble">
                                <div className="bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3 py-1.5 text-[12px] font-medium shadow-2xs">
                                  Listo, ya yapeé. Confirmo los 2 cupos.
                                </div>
                              </div>

                              <div className="bg-[#12B981] text-white rounded-2xl p-3 shadow-sm anim-bubble">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5 font-bold text-[12.5px]">
                                    <Check className="w-4 h-4 stroke-[2.5] anim-check" />
                                    Reserva #ATQ-409
                                  </span>
                                  <span className="text-[12px] font-extrabold tabular-nums">
                                    S/ 300 · Pagado
                                  </span>
                                </div>
                                <p className="text-[11px] text-white/95 mt-0.5">
                                  2 cupos descontados · Recojo 7:30 a.m. en hotel
                                </p>
                              </div>
                            </>
                          )}

                          {/* Step 3 Interactive Overbooking Test */}
                          {scene === 3 && showNextDayTest && (
                            <div className="pt-1.5 border-t border-black/10 space-y-2 anim-bubble">
                              <div className="flex justify-end">
                                <div className="max-w-[88%] bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3 py-1.5 text-[11.5px] leading-snug shadow-2xs">
                                  <span className="block text-[9.5px] font-bold text-[#065F46]">
                                    Otro turista · 11:20 p.m.
                                  </span>
                                  Hola, ¿tienen 2 cupos para mañana?
                                </div>
                              </div>
                              <div className="flex justify-start">
                                <div className="max-w-[90%] bg-white border border-[#4648E5]/30 text-[#14172B] rounded-2xl rounded-tl-sm px-3 py-1.5 text-[11.5px] leading-snug shadow-2xs">
                                  <span className="block text-[9.5px] font-bold text-[#4648E5]">
                                    altoque · sin sobreventa
                                  </span>
                                  Mañana Vie 18 ya está completo, pero quedan{' '}
                                  <strong>10 cupos para el Sáb 19</strong> (7:30 a.m.). ¿Te reservo?
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Interactive Test Button inside Step 3 */}
                        {scene === 3 && !showNextDayTest && (
                          <button
                            type="button"
                            onClick={handleTestOverbooking}
                            className="w-full bg-white hover:bg-[#EEF2FF] border border-[#4648E5]/35 text-[#4648E5] rounded-xl px-3 py-2 text-[12px] font-bold transition-colors cursor-pointer shadow-2xs anim-bubble"
                          >
                            Probar: ¿Y si otro turista pregunta por mañana? →
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Synchronized Live Bridge Card: WhatsApp -> Tu Panel */}
                <div className="bg-white border border-[#EAE8E3] rounded-2xl p-3.5 shadow-[0_6px_18px_rgba(20,23,43,0.05)] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#4648E5] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4648E5]" />
                      Mientras tanto, en tu Panel
                    </p>
                    <p className="text-[12.5px] font-semibold text-[#14172B] mt-0.5 leading-snug">
                      {current.portalBridge}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/portal')}
                    className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#EEF2FF] hover:bg-[#E0E7FF] text-[#4648E5] text-[12px] font-bold cursor-pointer transition-colors"
                  >
                    <span>Ver Panel</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              /* Dedicated Synchronized Panel Visual Stage */
              <div className="w-full space-y-3.5">
                <div className="w-full bg-white border border-[#EAE8E3] rounded-[26px] shadow-[0_20px_50px_rgba(20,23,43,0.10)] overflow-hidden">
                  <div className="bg-[#FAF9F6] border-b border-[#EAE8E3] px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0 animate-pulse" />
                      <span className="font-display font-bold text-[14px] text-[#14172B] truncate">
                        Carmen Tours · Panel de agencia
                      </span>
                    </div>
                    <span
                      key={`p-badge-${scene}`}
                      className="px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[11.5px] font-bold whitespace-nowrap anim-bubble"
                    >
                      {current.portalBadge}
                    </span>
                  </div>

                  <div className="p-4 sm:p-6 min-h-[360px] flex flex-col justify-between gap-4 bg-[#FAF9F6]/60">
                    {/* Scene 0: Bot checks real stock */}
                    {scene === 0 && (
                      <div key="p-s0" className="space-y-4 anim-bubble">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[11.5px] font-bold uppercase tracking-wide text-[#4648E5]">
                              Consulta automática · 11:15 p.m.
                            </p>
                            <p className="font-display font-extrabold text-[19px] text-[#14172B]">
                              Estado actual antes del cierre
                            </p>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#008F63] text-[11.5px] font-bold">
                            Bot en línea
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white border border-[#EAE8E3] rounded-2xl p-4">
                            <p className="text-[12px] text-[#5B6073]">Reservas de hoy</p>
                            <p className="font-display font-extrabold text-[28px] text-[#14172B] leading-none mt-1 tabular-nums">
                              23
                            </p>
                            <p className="text-[11px] text-[#5B6073] mt-1.5">
                              Ganancia neta: S/ 1,728
                            </p>
                          </div>

                          <div className="bg-[#FEF3C7]/60 border border-[#FDE68A] rounded-2xl p-4">
                            <p className="text-[12px] text-[#92400E] font-semibold">
                              Cupos Vie 18 (Mañana)
                            </p>
                            <p className="font-display font-extrabold text-[28px] text-[#B45309] leading-none mt-1 tabular-nums">
                              2 libres
                            </p>
                            <p className="text-[11px] text-[#92400E] mt-1.5">
                              Valle Sagrado Full Day
                            </p>
                          </div>
                        </div>

                        <div className="bg-white border border-[#EAE8E3] rounded-2xl px-4 py-3 flex items-center justify-between gap-2 text-[12.5px]">
                          <span className="inline-flex items-center gap-2 font-medium text-[#14172B]">
                            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                            El bot está verificando estos 2 cupos para responder
                          </span>
                          <span className="text-[#4648E5] font-bold shrink-0">S/ 150 c/u</span>
                        </div>
                      </div>
                    )}

                    {/* Scene 1: Price Vault (PVP vs Hidden Net Cost) */}
                    {scene === 1 && (
                      <div key="p-s1" className="space-y-4 anim-bubble">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-display font-bold text-[17px] text-[#14172B]">
                            <Lock className="w-4 h-4 text-[#4648E5]" />
                            Bóveda de precios en acción
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#008F63] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full">
                            <EyeOff className="w-3.5 h-3.5" /> Costo neto protegido
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="bg-white border-2 border-[#4648E5]/25 rounded-2xl p-4">
                            <p className="text-[11.5px] font-bold text-[#4648E5]">
                              Se envía al turista (PVP)
                            </p>
                            <p className="font-display font-extrabold text-[26px] text-[#14172B] mt-1 tabular-nums">
                              S/ 150 <span className="text-[13px] font-semibold text-[#5B6073]">/ pax</span>
                            </p>
                            <p className="text-[11.5px] text-[#5B6073] mt-1">
                              2 cupos = S/ 300 total en WhatsApp
                            </p>
                          </div>

                          <div className="bg-[#14172B] text-white rounded-2xl p-4">
                            <p className="text-[11.5px] font-semibold text-white/80 inline-flex items-center gap-1.5">
                              <Lock className="w-3 h-3 text-[#10B981]" /> Solo visible para ti
                            </p>
                            <p className="font-display font-extrabold text-[24px] mt-1 tabular-nums">
                              S/ 95 <span className="text-[12.5px] font-normal text-white/70">costo neto</span>
                            </p>
                            <p className="text-[11.5px] text-[#6EE7B7] font-semibold mt-1">
                              Tu ganancia estimada: +S/ 110
                            </p>
                          </div>
                        </div>

                        <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-[12.5px] font-medium text-[#065F46]">
                          <ShieldCheck className="w-4 h-4 shrink-0 text-[#008F63]" />
                          <span>
                            El bot responde en 8 segundos sin revelar nunca cuánto te cuesta operar.
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Scene 2: Calendar stock drops 2 -> 0 */}
                    {scene === 2 && (
                      <div key="p-s2" className="space-y-4 anim-bubble">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-display font-bold text-[17px] text-[#14172B]">
                            <Calendar className="w-4 h-4 text-[#D97706]" />
                            Calendario actualizado al instante
                          </span>
                          <span className="text-[12px] font-bold text-[#008F63] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full">
                            0% sobreventa
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2.5 text-center">
                          <div className="bg-white border-2 border-[#4648E5] rounded-2xl p-3.5 shadow-sm">
                            <p className="text-[11.5px] font-semibold text-[#5B6073]">Vie 18 Dic</p>
                            <p className="font-display font-extrabold text-[18px] text-[#4648E5] mt-1 tabular-nums">
                              0 cupos
                            </p>
                            <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[10.5px] font-bold tabular-nums">
                              Bajó 2 → 0
                            </span>
                          </div>

                          <div className="bg-white border border-[#EAE8E3] rounded-2xl p-3.5">
                            <p className="text-[11.5px] font-semibold text-[#5B6073]">Sáb 19 Dic</p>
                            <p className="font-display font-extrabold text-[18px] text-[#008F63] mt-1 tabular-nums">
                              10 cupos
                            </p>
                            <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#008F63] text-[10.5px] font-bold">
                              Activo
                            </span>
                          </div>

                          <div className="bg-[#F5F4F0] border border-[#EAE8E3] rounded-2xl p-3.5">
                            <p className="text-[11.5px] font-semibold text-[#5B6073]">Dom 20 Dic</p>
                            <p className="font-display font-bold text-[16px] text-[#5B6073] mt-1">
                              Pausado
                            </p>
                            <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-white text-[#6B7083] text-[10.5px] font-semibold">
                              Lluvias
                            </span>
                          </div>
                        </div>

                        <p className="text-[12.5px] text-center font-medium text-[#5B6073]">
                          Como el Vie 18 llegó a 0, el bot automáticamente ofrecerá el Sáb 19 al siguiente cliente.
                        </p>
                      </div>
                    )}

                    {/* Scene 3: Booking appears in Today's list */}
                    {scene === 3 && (
                      <div key="p-s3" className="space-y-3 anim-bubble">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 font-display font-bold text-[16px] text-[#14172B]">
                            <Ticket className="w-4 h-4 text-[#008F63]" />
                            Reservas de hoy (24)
                          </span>
                          <span className="text-[12px] font-bold text-[#008F63] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full tabular-nums">
                            Ganancia hoy: S/ 1,838 (+S/ 110)
                          </span>
                        </div>

                        <div className="bg-[#ECFDF5] border-2 border-[#10B981] rounded-2xl p-3.5 flex items-center justify-between gap-2 shadow-sm anim-bubble">
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-bold text-[#14172B] truncate">
                              #ATQ-409 · Valle Sagrado Full Day
                            </p>
                            <p className="text-[12px] text-[#065F46] tabular-nums">
                              2 pax · Vie 18 Dic · Recojo 7:30 a.m. · Yape
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#12B981] text-white text-[12px] font-bold shrink-0 tabular-nums">
                            <CheckCircle2 className="w-3.5 h-3.5 anim-check" /> +S/ 300
                          </span>
                        </div>

                        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-3.5 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-bold text-[#14172B] truncate">
                              #ATQ-408 · Laguna Humantay
                            </p>
                            <p className="text-[12px] text-[#5B6073] tabular-nums">
                              2 pax · Sáb 19 Dic
                            </p>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-[12px] font-bold shrink-0">
                            Por pagar
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="pt-3 border-t border-[#EAE8E3] flex items-center justify-between text-[12px]">
                      <button
                        type="button"
                        onClick={() => onNavigate('/demo')}
                        className="font-semibold text-[#5B6073] hover:text-[#14172B] cursor-pointer inline-flex items-center gap-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Ver WhatsApp en este paso</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('/app')}
                        className="font-bold text-[#4648E5] hover:text-[#3739C8] cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>Probar portal real</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Synchronized Live Bridge Card: Tu Panel -> WhatsApp */}
                <div className="bg-white border border-[#EAE8E3] rounded-2xl p-3.5 shadow-[0_6px_18px_rgba(20,23,43,0.05)] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#008F63] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      En el WhatsApp del turista
                    </p>
                    <p className="text-[12.5px] font-semibold text-[#14172B] mt-0.5 leading-snug">
                      {current.whatsappBridge}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/demo')}
                    className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#008F63] text-[12px] font-bold cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Ver Chat</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

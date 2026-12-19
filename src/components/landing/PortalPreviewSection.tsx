import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  EyeOff,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Ticket,
} from 'lucide-react';

interface PortalPreviewSectionProps {
  onNavigate: (path: string) => void;
  embedded?: boolean;
}

const PORTAL_SCENES = [
  {
    id: 0,
    title: 'Resumen en vivo',
    desc: 'Ves tus reservas del día y tu ganancia neta al instante.',
    badge: 'Hoy · Bot activo',
  },
  {
    id: 1,
    title: 'Entra la reserva sola',
    desc: 'Cada cierre en WhatsApp aparece aquí con su código.',
    badge: '+1 reserva (#ATQ-409)',
  },
  {
    id: 2,
    title: 'Cupos se descuentan',
    desc: 'El calendario baja el stock al vender para evitar sobreventa.',
    badge: 'Vie 18: 2 → 0 cupos',
  },
  {
    id: 3,
    title: 'Costos bajo llave',
    desc: 'Tu costo neto queda privado; el bot solo muestra el PVP.',
    badge: 'Bóveda protegida',
  },
];

const SCENE_DURATION_MS = 3200;

export const PortalPreviewSection: React.FC<PortalPreviewSectionProps> = ({
  onNavigate,
  embedded = false,
}) => {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setScene((prev) => (prev + 1) % PORTAL_SCENES.length);
      setTick((t) => t + 1);
    }, SCENE_DURATION_MS);
    return () => clearInterval(interval);
  }, [playing]);

  const current = PORTAL_SCENES[scene];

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
    <div className="max-w-[1060px] mx-auto space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        {/* Left: Storyboard Timeline (2nd on mobile) */}
        <div className="order-2 lg:order-1 lg:col-span-5 space-y-4">
          <div className="hidden lg:block space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#008F63] text-[12px] font-bold">
              <span className={`w-2 h-2 rounded-full bg-[#10B981] ${playing ? 'animate-pulse' : ''}`} />
              <span>Video animado · Así funciona tu panel</span>
            </div>
            <h2 className="font-display font-extrabold text-[30px] leading-[1.12] tracking-[-0.025em] text-[#14172B]">
              Tu agencia ordenada en automático
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
            {PORTAL_SCENES.map((item, idx) => {
              const active = scene === idx;
              const passed = idx < scene;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  className={`text-left rounded-2xl p-3 sm:p-3.5 border transition-all cursor-pointer ${
                    active
                      ? 'bg-white border-[#4648E5] shadow-[0_8px_22px_rgba(70,72,229,0.09)]'
                      : 'bg-white/80 border-[#EAE8E3] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2">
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

                  <p className="hidden lg:block text-[13px] text-[#5B6073] mt-1 pl-8">
                    {item.desc}
                  </p>

                  <div className="mt-2.5 h-1 w-full bg-[#F1EFEA] rounded-full overflow-hidden">
                    <div
                      key={active ? `p-active-${tick}` : `p-idle-${idx}`}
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

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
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
                aria-label="Reiniciar video del panel"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#EAE8E3] text-[#5B6073] hover:text-[#14172B] text-[13px] font-semibold cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Repetir</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/app')}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#4648E5] hover:text-[#3739C8] cursor-pointer"
            >
              <span>Abrir portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Canva Pro-Style Animated Portal Stage (1st on mobile) */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="lg:hidden mb-3 flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display font-extrabold text-[22px] leading-tight text-[#14172B]">
                Cómo es el panel
              </h2>
              <p className="text-[13px] text-[#5B6073]">{current.desc}</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[11.5px] font-bold shrink-0 tabular-nums">
              {scene + 1} / 4
            </span>
          </div>

          <div className="relative bg-white border border-[#EAE8E3] rounded-[26px] shadow-[0_20px_50px_rgba(20,23,43,0.10)] overflow-hidden">
            {/* Clean Portal Top Bar */}
            <div className="bg-[#FAF9F6] border-b border-[#EAE8E3] px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0 animate-pulse" />
                <span className="font-display font-bold text-[14px] text-[#14172B] truncate">
                  Carmen Tours · Portal
                </span>
              </div>
              <span
                key={`badge-${scene}`}
                className="px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[11.5px] font-bold whitespace-nowrap anim-bubble"
              >
                {current.badge}
              </span>
            </div>

            {/* Animated Portal Stage */}
            <div className="p-4 sm:p-6 min-h-[340px] sm:min-h-[360px] flex flex-col justify-between gap-4 bg-[#FAF9F6]/60">
              {/* Scene 0: Resumen Hoy */}
              {scene === 0 && (
                <div key="portal-s0" className="space-y-4 anim-bubble">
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

              {/* Scene 1: Nueva Reserva Entra Sola */}
              {scene === 1 && (
                <div key="portal-s1" className="space-y-3 anim-bubble">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-display font-bold text-[16px] text-[#14172B]">
                      <Ticket className="w-4 h-4 text-[#008F63]" />
                      Reservas en vivo
                    </span>
                    <span className="text-[12px] font-bold text-[#008F63] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full">
                      Recién cerrada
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

              {/* Scene 2: Cupos Actualizados */}
              {scene === 2 && (
                <div key="portal-s2" className="space-y-4 anim-bubble">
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
                    Cuando llega a 0 cupos, el bot ofrece la siguiente fecha disponible.
                  </p>
                </div>
              )}

              {/* Scene 3: Bóveda Privada */}
              {scene === 3 && (
                <div key="portal-s3" className="space-y-4 anim-bubble">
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
                        Lo que responde el bot (PVP)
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
                    Tu costo neto y piso mínimo nunca salen al WhatsApp.
                  </p>
                </div>
              )}

              {/* Bottom Strip inside Portal Video */}
              <div className="pt-3 border-t border-[#EAE8E3] flex items-center justify-between text-[12px] text-[#5B6073]">
                <span>Vista previa animada</span>
                <button
                  type="button"
                  onClick={() => onNavigate('/app')}
                  className="font-semibold text-[#4648E5] hover:text-[#3739C8] cursor-pointer inline-flex items-center gap-1"
                >
                  Probar portal completo <ArrowRight className="w-3.5 h-3.5" />
                </button>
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
    <section id="portal" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24">
      {content}
    </section>
  );
};

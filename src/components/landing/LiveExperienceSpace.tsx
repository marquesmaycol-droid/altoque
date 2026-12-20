import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Lock,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Ticket,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface LiveExperienceSpaceProps {
  activeTab: 'whatsapp' | 'portal';
  onNavigate: (path: string) => void;
}

const STEPS = [
  { id: 0, label: '1. Consulta', tag: 'City Tour' },
  { id: 1, label: '2. Info y costo', tag: 'Incluye / No' },
  { id: 2, label: '3. Cuentas', tag: 'Yape / BCP' },
  { id: 3, label: '4. Confirmado', tag: '#ATQ-409' },
];

const SCENE_DURATION_MS = 3800;

export const LiveExperienceSpace: React.FC<LiveExperienceSpaceProps> = ({
  activeTab,
  onNavigate,
}) => {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [tick, setTick] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const preloadAudioRef = useRef<HTMLAudioElement | null>(null);
  const advancedSceneRef = useRef<number>(-1);
  const containerRef = useRef<HTMLElement | null>(null);

  // Reset to step 1 from zero with sound enabled whenever switching between Celular and Tu Panel
  useEffect(() => {
    setScene(0);
    setPlaying(true);
    setMuted(false);
    setTick((t) => t + 1);
  }, [activeTab]);

  useEffect(() => {
    if (!playing) return;
    const fallbackMs = muted ? SCENE_DURATION_MS : 8000;
    const timer = setInterval(() => {
      setScene((prev) => (prev + 1) % STEPS.length);
      setTick((t) => t + 1);
    }, fallbackMs);
    return () => clearInterval(timer);
  }, [playing, muted, scene]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!playing || muted) {
      audio.pause();
      return;
    }
    const prefix = activeTab === 'portal' ? 'panel' : 'demo';
    advancedSceneRef.current = -1;
    audio.src = `/audio/${prefix}-${scene + 1}.mp3`;
    audio.currentTime = 0;

    // Preload next scene audio for seamless transition
    const nextIdx = (scene + 1) % STEPS.length;
    if (!preloadAudioRef.current) {
      preloadAudioRef.current = new Audio();
      preloadAudioRef.current.preload = 'auto';
    }
    preloadAudioRef.current.src = `/audio/${prefix}-${nextIdx + 1}.mp3`;
    preloadAudioRef.current.load();

    const tryPlay = () => {
      audio.play().catch(() => {
        // If browser blocks autoplay before user gesture, unlock on first interaction
        const unlock = () => {
          window.removeEventListener('pointerdown', unlock);
          window.removeEventListener('keydown', unlock);
          if (audioRef.current && !muted && playing) {
            audioRef.current.play().catch(() => {});
          }
        };
        window.addEventListener('pointerdown', unlock, { once: true });
        window.addEventListener('keydown', unlock, { once: true });
      });
    };

    tryPlay();
  }, [playing, muted, scene, activeTab]);

  const advanceScene = () => {
    if (!playing || muted || advancedSceneRef.current === scene) return;
    advancedSceneRef.current = scene;
    setScene((prev) => (prev + 1) % STEPS.length);
    setTick((t) => t + 1);
  };

  const handleAudioTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration || Number.isNaN(audio.duration)) return;
    if (audio.currentTime >= audio.duration - 0.16) {
      advanceScene();
    }
  };

  const handleAudioEnded = () => {
    advanceScene();
  };

  // Auto-pause demo & audio when scrolling out of the playback zone or switching browser tabs
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setPlaying(false);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    const handleVisibility = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      audioRef.current?.pause();
    };
  }, []);

  const goTo = (idx: number) => {
    setPlaying(false);
    setScene(idx);
    setTick((t) => t + 1);
  };

  const handlePrev = () => goTo((scene - 1 + STEPS.length) % STEPS.length);
  const handleNext = () => goTo((scene + 1) % STEPS.length);
  const handleReplay = () => {
    setScene(0);
    setPlaying(true);
    setTick((t) => t + 1);
  };

  const sold = scene >= 2;

  const renderHeader = (variant: 'mobile' | 'desktop') => (
    <div
      className={
        variant === 'mobile'
          ? 'sm:hidden text-center space-y-2.5'
          : 'hidden sm:block text-left space-y-3 pb-1.5'
      }
    >
      <h1 className="font-display font-extrabold text-[21px] sm:text-[32px] leading-[1.1] tracking-[-0.025em] text-[#14172B]">
        Así vende altoque en segundos
      </h1>
      {variant === 'desktop' && (
        <p className="text-[14.5px] text-[#5B6073] leading-relaxed max-w-[440px]">
          Mira cómo responde dudas, pasa tus cuentas de pago y cierra la reserva sin sobreventa.
        </p>
      )}

      <div className="inline-grid grid-cols-2 p-1 rounded-full bg-[#ECEAE4] border border-[#E2DFD7]">
        <button
          type="button"
          onClick={() => onNavigate('/demo')}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[11.5px] sm:text-[12.5px] font-bold transition-all cursor-pointer touch-manipulation ${
            activeTab === 'whatsapp'
              ? 'bg-white text-[#008F63] shadow-xs'
              : 'text-[#5B6073] hover:text-[#14172B]'
          }`}
        >
          <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          <span>Conversación</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/portal')}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[11.5px] sm:text-[12.5px] font-bold transition-all cursor-pointer touch-manipulation ${
            activeTab === 'portal'
              ? 'bg-white text-[#4648E5] shadow-xs'
              : 'text-[#5B6073] hover:text-[#14172B]'
          }`}
        >
          <LayoutDashboard className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          <span>Tu Panel</span>
        </button>
      </div>
    </div>
  );

  return (
    <section ref={containerRef} className="py-4 sm:py-10 px-2.5 sm:px-6 lg:px-8">
      <div className="max-w-[1060px] mx-auto space-y-4 sm:space-y-0">
        {renderHeader('mobile')}

        {/* 2-Column Layout: Balanced 6/6 on Desktop, 5/7 on Mobile */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-10 items-center">
          {/* LEFT: Desktop Title/Switch + Vertical Steps + Controls */}
          <div className="col-span-5 sm:col-span-6 flex flex-col gap-1.5 sm:gap-3 min-w-0">
            {renderHeader('desktop')}
            {STEPS.map((step, idx) => {
              const active = scene === idx;
              const passed = idx < scene;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`w-full rounded-xl sm:rounded-2xl px-2 py-2 sm:px-3.5 sm:py-3 border text-left transition-all cursor-pointer touch-manipulation ${
                    active
                      ? 'bg-white border-[#4648E5] shadow-[0_6px_18px_rgba(70,72,229,0.10)]'
                      : 'bg-white/75 border-[#EAE8E3] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 sm:gap-2">
                    <span className="font-display font-bold text-[11px] sm:text-[13.5px] text-[#14172B] truncate">
                      {step.label}
                    </span>
                    <span
                      className={`hidden sm:inline-flex text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        active
                          ? 'bg-[#EEF2FF] text-[#4648E5]'
                          : passed
                          ? 'bg-[#ECFDF5] text-[#008F63]'
                          : 'bg-[#F3F4F6] text-[#5B6073]'
                      }`}
                    >
                      {passed ? '✓' : step.tag}
                    </span>
                    {passed && (
                      <span className="sm:hidden text-[9.5px] font-bold text-[#008F63] shrink-0">
                        ✓
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 sm:mt-2 h-0.5 sm:h-1 w-full bg-[#F1EFEA] rounded-full overflow-hidden">
                    <div
                      key={active ? `bar-${tick}` : `bar-idle-${idx}`}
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
                          ? { animationDuration: `${SCENE_DURATION_MS}ms` }
                          : undefined
                      }
                    />
                  </div>
                </button>
              );
            })}

            {/* Compact Playback Controls */}
            <div className="flex items-center justify-between gap-0.5 sm:gap-1.5 pt-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Anterior"
                className="w-6.5 h-6.5 sm:w-9 sm:h-9 rounded-full bg-white border border-[#EAE8E3] flex items-center justify-center text-[#373B4E] hover:text-[#14172B] cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pausar' : 'Reproducir'}
                className="inline-flex items-center justify-center gap-1.5 h-6.5 px-2 sm:h-9 sm:px-3.5 rounded-full bg-[#14172B] hover:bg-[#252A4A] text-white text-[11px] sm:text-[12px] font-semibold cursor-pointer shrink-0"
              >
                {playing ? (
                  <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                ) : (
                  <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" />
                )}
                <span className="hidden sm:inline">{playing ? 'Pausar' : 'Reproducir'}</span>
              </button>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Activar voz' : 'Silenciar voz'}
                title={muted ? 'Activar voz' : 'Silenciar voz'}
                className={`w-6.5 h-6.5 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center cursor-pointer shrink-0 transition-colors ${
                  muted
                    ? 'bg-white border-[#EAE8E3] text-[#5B6073] hover:text-[#14172B]'
                    : 'bg-[#EEF2FF] border-[#C7D2FE] text-[#4648E5]'
                }`}
              >
                {muted ? <VolumeX className="w-3 h-3 sm:w-4 sm:h-4" /> : <Volume2 className="w-3 h-3 sm:w-4 sm:h-4" />}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente"
                className="w-6.5 h-6.5 sm:w-9 sm:h-9 rounded-full bg-white border border-[#EAE8E3] flex items-center justify-center text-[#373B4E] hover:text-[#14172B] cursor-pointer shrink-0"
              >
                <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
              <button
                type="button"
                onClick={handleReplay}
                aria-label="Repetir"
                className="w-6.5 h-6.5 sm:w-9 sm:h-9 rounded-full bg-white border border-[#EAE8E3] flex items-center justify-center text-[#5B6073] hover:text-[#14172B] cursor-pointer shrink-0"
              >
                <RotateCcw className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
              </button>
            </div>
            <audio
              ref={audioRef}
              preload="auto"
              onTimeUpdate={handleAudioTimeUpdate}
              onEnded={handleAudioEnded}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => onNavigate('/registro')}
              className="w-full inline-flex items-center justify-center gap-1 sm:gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[11px] sm:text-[13.5px] px-2.5 py-2 sm:px-5 sm:py-2.5 rounded-full shadow-[0_6px_18px_rgba(70,72,229,0.22)] cursor-pointer transition-colors whitespace-nowrap"
            >
              <span>Activar gratis</span>
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
            </button>
          </div>

          {/* RIGHT: Tall 3D Android Smartphone (no notch) on Clean Showcase Stage or Tu Panel */}
          <div className="col-span-7 sm:col-span-6 flex justify-center min-w-0">
            {activeTab === 'whatsapp' ? (
              <div className="w-full sm:rounded-[32px] sm:bg-white/70 sm:border sm:border-[#EAE8E3] sm:py-6 sm:px-6 flex flex-col items-center">
                <div className="w-full max-w-[230px] sm:max-w-[305px] space-y-3" style={{ perspective: 1200 }}>
                <div className="relative rounded-[26px] sm:rounded-[34px] bg-gradient-to-b from-[#23273D] via-[#14172B] to-[#0D1021] p-[5px] sm:p-[8px] ring-1 ring-white/15 transition-transform duration-500 ease-out [transform:rotateY(-8deg)_rotateX(3deg)_rotateZ(-0.75deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)_rotateZ(0deg)] shadow-[5px_8px_0_#0A0D1B,0_22px_44px_-10px_rgba(11,5,22,0.34)] sm:shadow-[8px_12px_0_#0A0D1B,0_30px_60px_-12px_rgba(11,5,22,0.36)]">
                  {/* Android Side Hardware Buttons */}
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -right-[3px] top-24 w-[3px] h-12 rounded-r-sm bg-[#2D324D]"
                  />
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -right-[3px] top-40 w-[3px] h-7 rounded-r-sm bg-[#2D324D]"
                  />

                  <div className="rounded-[21px] sm:rounded-[27px] overflow-hidden bg-[#EFEAE2] flex flex-col min-h-[430px] sm:min-h-[580px] relative">
                    {/* Android Status Bar with Tiny Punch-Hole Camera (No Notch) */}
                    <div className="bg-[#075E54] px-3 sm:px-4 pt-1.5 pb-1 flex items-center justify-between text-[8px] sm:text-[9.5px] font-semibold text-white/90">
                      <span className="tabular-nums">23:15</span>
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#090D16] ring-1 ring-white/15"
                      />
                      <span className="tabular-nums tracking-tight">5G · 94%</span>
                    </div>

                    {/* Clean WhatsApp Business Header (Incoming Tourist Chat) */}
                    <div className="bg-[#075E54] px-2.5 sm:px-3.5 pb-2 sm:pb-2.5 pt-0.5 flex items-center justify-between gap-2 text-white shadow-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src="/images/avatar-diego.jpg"
                          alt="Turista"
                          referrerPolicy="no-referrer"
                          className="w-6 h-6 sm:w-7.5 sm:h-7.5 rounded-full object-cover border border-white/25 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[10.5px] sm:text-[12.5px] font-bold truncate leading-tight">
                            Turista · City Tour
                          </p>
                          <p className="text-[8px] sm:text-[10px] text-white/80 truncate">
                            en línea
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Conversation Flow Body (White = Tourist left, Green = You/altoque right) */}
                    <div className="flex-1 p-2 sm:p-3 flex flex-col justify-between gap-1.5">
                      <div className="space-y-1.5 sm:space-y-2">
                        <div className="flex justify-center pb-0.5">
                          <span className="px-2 py-0.5 rounded-md bg-white/75 text-[#5B6073] text-[8px] sm:text-[9.5px] font-semibold shadow-2xs">
                            Hoy
                          </span>
                        </div>

                        {/* Step 0: Turista escribe (Blanco a la izquierda) */}
                        <div className="flex justify-start anim-bubble">
                          <div className="bg-white text-[#14172B] rounded-xl sm:rounded-2xl rounded-tl-xs px-2 py-1.5 sm:px-3 sm:py-2 text-[9px] sm:text-[11px] leading-snug shadow-2xs max-w-[90%]">
                            Hola, deseo más info del <strong>City Tour Cusco</strong>. ¿Tienen cupos
                            para mañana?
                            <span className="text-[7.5px] sm:text-[9px] text-[#5B6073] ml-1 tabular-nums">
                              23:15
                            </span>
                          </div>
                        </div>

                        {/* Typing on Step 0 (Tú escribiendo -> derecha) */}
                        {scene === 0 && (
                          <div className="flex justify-end anim-bubble">
                            <div className="bg-[#DCF8C6] rounded-xl sm:rounded-2xl rounded-tr-xs px-2.5 py-1.5 sm:px-3 sm:py-2 flex items-center gap-1 shadow-2xs">
                              <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#075E54] animate-bounce" />
                              <span
                                className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#075E54] animate-bounce"
                                style={{ animationDelay: '0.15s' }}
                              />
                              <span
                                className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#075E54] animate-bounce"
                                style={{ animationDelay: '0.3s' }}
                              />
                            </div>
                          </div>
                        )}

                        {/* Step 1+: Tú respondes (Verde a la derecha) */}
                        {scene >= 1 && (
                          <div className="flex justify-end anim-bubble">
                            <div className="max-w-[92%] bg-[#DCF8C6] text-[#14172B] rounded-xl sm:rounded-2xl rounded-tr-xs px-2 py-1.5 sm:px-3 sm:py-2 text-[8.5px] sm:text-[10.5px] leading-snug shadow-2xs space-y-0.5 sm:space-y-1">
                              <p className="font-bold">¡Sí! Hay cupos (1:30–6:30 p.m.)</p>
                              <p>
                                <strong className="text-[#065F46]">Incluye:</strong> Transporte,
                                guía y Qorikancha, Sacsayhuamán, Qenqo, Puka Pukara y Tambomachay.
                              </p>
                              <p>
                                <strong className="text-[#92400E]">No incluye:</strong> BTG ni
                                ingreso a Qorikancha.
                              </p>
                              <p className="font-semibold">
                                Costo: <strong>S/ 60 c/u</strong>. ¿Deseas reservar?
                                <span className="text-[7.5px] sm:text-[9px] text-[#5B6073] ml-1 inline-flex items-center gap-0.5 tabular-nums">
                                  23:15 <CheckCheck className="w-2.5 h-2.5 text-[#3B82F6]" />
                                </span>
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Step 2+: Turista acepta (Blanco izq) + Tú envías cuentas (Verde der) */}
                        {scene >= 2 && (
                          <>
                            <div className="flex justify-start anim-bubble">
                              <div className="bg-white text-[#14172B] rounded-xl sm:rounded-2xl rounded-tl-xs px-2 py-1 sm:px-3 sm:py-1.5 text-[9px] sm:text-[11px] font-medium shadow-2xs max-w-[85%]">
                                Sí, quiero reservar para 2 personas.
                              </div>
                            </div>

                            <div className="flex justify-end anim-bubble">
                              <div className="max-w-[92%] bg-[#DCF8C6] text-[#14172B] rounded-xl sm:rounded-2xl rounded-tr-xs px-2 py-1.5 sm:px-3 sm:py-2 text-[8.5px] sm:text-[10.5px] leading-snug shadow-2xs space-y-0.5">
                                <p className="font-bold text-[#065F46]">
                                  Total: S/ 120 (2 pax). Reserva aquí:
                                </p>
                                <p className="tabular-nums">
                                  <strong>Yape/Plin:</strong> 984 312 450
                                </p>
                                <p className="tabular-nums">
                                  <strong>BCP:</strong> 285-91847210-0-14
                                </p>
                                <p className="text-[#4B5063]">
                                  Envíanos tu captura para confirmar.
                                  <span className="text-[7.5px] sm:text-[9px] text-[#5B6073] ml-1 inline-flex items-center gap-0.5 tabular-nums">
                                    23:16 <CheckCheck className="w-2.5 h-2.5 text-[#3B82F6]" />
                                  </span>
                                </p>
                              </div>
                            </div>
                          </>
                        )}

                        {/* Step 3: Pago recibido y reserva confirmada */}
                        {scene === 3 && (
                          <div className="bg-[#12B981] text-white rounded-lg sm:rounded-xl px-2 py-1.5 sm:px-2.5 sm:py-2 shadow-sm anim-bubble flex items-center justify-between gap-1">
                            <span className="inline-flex items-center gap-1 font-bold text-[8.5px] sm:text-[10.5px] truncate">
                              <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3] anim-check shrink-0" />
                              #ATQ-409 · 2 pax
                            </span>
                            <span className="text-[8.5px] sm:text-[10.5px] font-extrabold tabular-nums shrink-0">
                              S/ 120 Pagado
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {scene === 3 && (
                  <button
                    type="button"
                    onClick={() => onNavigate('/portal')}
                    className="w-full bg-[#14172B] hover:bg-[#23284A] text-white rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-[10px] sm:text-[12px] font-semibold cursor-pointer anim-bubble shadow-sm"
                  >
                    <span className="truncate">Panel: 2 → 0 · +S/ 120</span>
                    <span className="text-[#A5B4FC] inline-flex items-center gap-1 shrink-0">
                      Ver <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>
                )}
                </div>
              </div>
            ) : (
              /* Tu Panel View, expanded for desktop balance */
              <div className="w-full max-w-[460px] bg-white border border-[#EAE8E3] rounded-[20px] sm:rounded-[26px] shadow-[0_16px_40px_rgba(20,23,43,0.10)] p-3 sm:p-6 space-y-2.5 sm:space-y-4 min-h-[305px] sm:min-h-[460px] flex flex-col justify-between">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-[13px] font-bold text-[#4648E5]">
                      <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Tu Panel
                    </span>
                    <span className="text-[9.5px] sm:text-[11px] font-semibold text-[#008F63] bg-[#ECFDF5] px-2 py-0.5 rounded-full">
                      En vivo
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2.5">
                    <div
                      className={`rounded-xl sm:rounded-2xl p-2 sm:p-3.5 border transition-all ${
                        sold
                          ? 'bg-[#EEF2FF]/70 border-[#4648E5]'
                          : 'bg-[#FEF3C7]/60 border-[#FDE68A]'
                      }`}
                    >
                      <p className="text-[9.5px] sm:text-[11.5px] font-semibold text-[#5B6073] flex items-center gap-1 truncate">
                        <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                        Cupos
                      </p>
                      <p
                        key={`stock-${sold}`}
                        className={`font-display font-extrabold text-[20px] sm:text-[28px] leading-none mt-1 sm:mt-1.5 tabular-nums anim-bubble ${
                          sold ? 'text-[#4648E5]' : 'text-[#B45309]'
                        }`}
                      >
                        {sold ? '0' : '2'}
                      </p>
                      <p className="text-[9.5px] sm:text-[11px] font-bold mt-1 text-[#14172B] truncate">
                        {sold ? '2 → 0' : '2 libres'}
                      </p>
                    </div>

                    <div
                      className={`rounded-xl sm:rounded-2xl p-2 sm:p-3.5 border transition-all ${
                        sold
                          ? 'bg-[#ECFDF5] border-[#10B981]'
                          : 'bg-[#FAF9F6] border-[#EAE8E3]'
                      }`}
                    >
                      <p className="text-[9.5px] sm:text-[11.5px] font-semibold text-[#5B6073] flex items-center gap-1 truncate">
                        <Ticket className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                        Ventas
                      </p>
                      <p
                        key={`sales-${sold}`}
                        className="font-display font-extrabold text-[20px] sm:text-[28px] text-[#14172B] leading-none mt-1 sm:mt-1.5 tabular-nums anim-bubble"
                      >
                        {sold ? '24' : '23'}
                      </p>
                      <p
                        className={`text-[9.5px] sm:text-[11px] font-bold mt-1 tabular-nums truncate ${
                          sold ? 'text-[#008F63]' : 'text-[#5B6073]'
                        }`}
                      >
                        {sold ? '+S/ 300' : 'S/ 1,728'}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`rounded-xl sm:rounded-2xl p-2 sm:p-3 border transition-all flex items-center justify-between gap-1.5 ${
                      sold
                        ? 'bg-[#ECFDF5] border-[#10B981] anim-bubble'
                        : 'bg-[#FAF9F6] border-dashed border-[#D7D4CC]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[10.5px] sm:text-[13px] font-bold text-[#14172B] truncate">
                        {sold ? '#ATQ-409 · Valle' : 'Esperando...'}
                      </p>
                      <p className="text-[9.5px] sm:text-[11.5px] text-[#5B6073] tabular-nums truncate">
                        {sold ? '2 pax · Yape' : 'En chat'}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9.5px] sm:text-[11.5px] font-bold shrink-0 ${
                        sold
                          ? 'bg-[#12B981] text-white'
                          : 'bg-white text-[#5B6073] border border-[#EAE8E3]'
                      }`}
                    >
                      {sold ? 'Pagado' : 'Chat'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1 sm:gap-2 text-center">
                    <div
                      className={`rounded-lg sm:rounded-xl py-1.5 px-1 sm:py-2 sm:px-1.5 border ${
                        sold
                          ? 'bg-[#EEF2FF] border-[#4648E5] text-[#4648E5]'
                          : 'bg-white border-[#EAE8E3] text-[#14172B]'
                      }`}
                    >
                      <p className="text-[8.5px] sm:text-[10.5px] font-semibold">Vie 18</p>
                      <p className="font-display font-extrabold text-[10.5px] sm:text-[14px] tabular-nums">
                        {sold ? '0' : '2'}
                      </p>
                    </div>
                    <div className="rounded-lg sm:rounded-xl py-1.5 px-1 sm:py-2 sm:px-1.5 border border-[#EAE8E3] bg-white">
                      <p className="text-[8.5px] sm:text-[10.5px] font-semibold text-[#5B6073]">Sáb 19</p>
                      <p className="font-display font-extrabold text-[10.5px] sm:text-[14px] text-[#008F63] tabular-nums">
                        10
                      </p>
                    </div>
                    <div className="rounded-lg sm:rounded-xl py-1.5 px-1 sm:py-2 sm:px-1.5 border border-[#EAE8E3] bg-[#F5F4F0]">
                      <p className="text-[8.5px] sm:text-[10.5px] font-semibold text-[#5B6073]">Dom 20</p>
                      <p className="font-display font-bold text-[10px] sm:text-[13px] text-[#5B6073]">
                        Pausa
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#14172B] text-white rounded-xl sm:rounded-2xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex items-center justify-between gap-1 text-[10px] sm:text-[12px]">
                  <span className="inline-flex items-center gap-1 font-semibold truncate">
                    <Lock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#10B981] shrink-0" />
                    Neto: <strong>S/ •••</strong>
                  </span>
                  <span className="text-[9px] sm:text-[11px] text-[#A5B4FC] font-semibold shrink-0">
                    Oculto
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eraser,
  Folder,
  HelpCircle,
  Lock,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '../BrandLogo';
import { useAltoque } from '../../store/altoqueStore';
import { PlanId } from '../../types/altoque';

interface OnboardingWizardProps {
  onNavigate: (path: string) => void;
}

const STEP_LABELS: Record<number, string> = {
  1: 'Datos de tu agencia',
  2: 'Elige tu plan',
  3: 'Casi listo',
  4: 'Conectar WhatsApp',
};

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ onNavigate }) => {
  const { state, updateAgency, setPlan } = useAltoque();
  const { agency } = state;

  const [step, setStep] = useState<number>(1);
  const [maxUnlockedStep, setMaxUnlockedStep] = useState<number>(1);
  const [showHelp, setShowHelp] = useState(false);

  const isDemoSeed = agency.razonSocial === 'Carmen Tours Cusco' && !agency.contractAccepted;
  // Step 1 form state (clean inputs for new agencies, with optional 1-click demo fill)
  const [razonSocial, setRazonSocial] = useState(isDemoSeed ? '' : agency.razonSocial);
  const [ruc, setRuc] = useState(isDemoSeed ? '' : agency.ruc);
  const [propietaria, setPropietaria] = useState(isDemoSeed ? '' : agency.propietaria);
  const [dni, setDni] = useState(isDemoSeed ? '' : agency.dni);
  const [whatsapp, setWhatsapp] = useState(isDemoSeed ? '' : agency.whatsapp);
  const [step1Error, setStep1Error] = useState('');

  // Step 3 signature state — require explicit acceptance during registration
  const [accepted, setAccepted] = useState(false);
  const [sigMode, setSigMode] = useState<'type' | 'draw'>('type');
  const [sigText, setSigText] = useState('');
  const [hasDrawn, setHasDrawn] = useState(false);
  const [step3Error, setStep3Error] = useState('');

  // Canvas drawing refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  // Step 4 WhatsApp connection
  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(false);

  const initials = (razonSocial || 'CT')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  useEffect(() => {
    if (sigMode !== 'draw' || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.strokeStyle = '#1E2448';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
  }, [sigMode, step]);

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    isDrawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    setHasDrawn(true);
  };

  const endDraw = () => {
    isDrawingRef.current = false;
  };

  const clearCanvas = () => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    setHasDrawn(false);
  };

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!razonSocial.trim()) {
      setStep1Error('Ingresa la razón social de tu agencia.');
      return;
    }
    if (!/^\d{11}$/.test(ruc.trim())) {
      setStep1Error('El RUC debe tener exactamente 11 dígitos numéricos.');
      return;
    }
    if (!propietaria.trim()) {
      setStep1Error('Ingresa el nombre del representante legal.');
      return;
    }
    if (!/^\d{8}$/.test(dni.trim())) {
      setStep1Error('El DNI debe tener 8 dígitos numéricos.');
      return;
    }
    if (!whatsapp.trim()) {
      setStep1Error('Ingresa el número de WhatsApp de tu agencia.');
      return;
    }
    setStep1Error('');
    updateAgency({
      razonSocial: razonSocial.trim(),
      ruc: ruc.trim(),
      propietaria: propietaria.trim(),
      dni: dni.trim(),
      whatsapp: whatsapp.trim(),
    });
    if (!sigText) setSigText(propietaria.trim());
    setMaxUnlockedStep((prev) => Math.max(prev, 2));
    setStep(2);
  };

  const handleFillDemo = () => {
    setRazonSocial('Andes Explorer SAC');
    setRuc('20609876543');
    setPropietaria('Mateo Quispe');
    setDni('45123456');
    setWhatsapp('+51 984 555 210');
    setStep1Error('');
  };

  const handleSaveAndExit = () => {
    if (razonSocial.trim()) {
      updateAgency({
        razonSocial: razonSocial.trim(),
        ruc: ruc.trim() || agency.ruc,
        propietaria: propietaria.trim() || agency.propietaria,
        dni: dni.trim() || agency.dni,
        whatsapp: whatsapp.trim() || agency.whatsapp,
      });
    }
    onNavigate('/');
  };

  const handleStep3Submit = () => {
    if (!accepted) {
      setStep3Error('Acepta el contrato digital y anexo de confidencialidad para continuar.');
      return;
    }
    if (sigMode === 'type' && !sigText.trim()) {
      setStep3Error('Escribe tu nombre completo para firmar el contrato.');
      return;
    }
    if (sigMode === 'draw' && !hasDrawn) {
      setStep3Error('Dibuja tu firma en el recuadro o cambia a firma tipográfica.');
      return;
    }
    setStep3Error('');
    updateAgency({
      contractAccepted: true,
      signatureText: sigText.trim() || propietaria,
      signatureDataUrl:
        sigMode === 'draw' && canvasRef.current ? canvasRef.current.toDataURL() : undefined,
    });
    setMaxUnlockedStep((prev) => Math.max(prev, 4));
    setStep(4);
  };

  const handleConnectWhatsApp = () => {
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      setConnected(true);
      updateAgency({ whatsappConnected: true });
    }, 900);
  };

  const handlePlanSelect = (p: PlanId) => {
    setPlan(p);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col">
      {/* Minimalist Top Bar matching Image 4 */}
      <header className="bg-white border-b border-[#EAE8E3] px-4 sm:px-8 py-3.5">
        <div className="max-w-[1140px] mx-auto flex items-center justify-between gap-4">
          <BrandLogo size="sm" onClick={() => onNavigate('/')} />

          {/* Center Progress */}
          <div className="hidden md:flex flex-col items-center flex-1 max-w-[340px]">
            <p className="text-[12.5px] font-medium text-[#5B6073] mb-1.5 tabular-nums">
              Paso {step} de 4 · {STEP_LABELS[step]}
            </p>
            <div className="w-full h-1.5 rounded-full bg-[#EAE8E3] overflow-hidden">
              <div
                className="h-full bg-[#4648E5] rounded-full transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleSaveAndExit}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 rounded-xl border border-[#EAE8E3] bg-white hover:bg-[#FAF9F6] text-[12.5px] sm:text-[13px] font-semibold text-[#14172B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Folder className="w-3.5 h-3.5 text-[#5B6073]" />
              <span className="sm:hidden">Salir</span>
              <span className="hidden sm:inline">Guardar y salir</span>
            </button>
            <button
              type="button"
              onClick={() => setShowHelp((v) => !v)}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-[12.5px] sm:text-[13px] font-medium text-[#5B6073] hover:text-[#14172B] hover:bg-[#FAF9F6] transition-colors cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Ayuda</span>
            </button>
          </div>
        </div>

        {/* Mobile Progress */}
        <div className="md:hidden mt-3">
          <div className="flex justify-between text-[12px] text-[#5B6073] mb-1 tabular-nums">
            <span>Paso {step} de 4</span>
            <span>{STEP_LABELS[step]}</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#EAE8E3] overflow-hidden">
            <div
              className="h-full bg-[#4648E5] rounded-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>
      </header>

      {/* Optional Help Banner */}
      {showHelp && (
        <div className="bg-[#EEF2FF] border-b border-[#D7DDFB] px-4 py-3">
          <div className="max-w-[1000px] mx-auto flex items-center justify-between gap-4 text-[13.5px] text-[#1E2448]">
            <p>
              <strong>Soporte altoque:</strong> Escríbenos directo al WhatsApp{' '}
              <span className="font-semibold tabular-nums">+51 993 414 912</span> o a{' '}
              <span className="font-semibold">hola@altoque.pe</span>.
            </p>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="p-1 text-[#4648E5] cursor-pointer"
              aria-label="Cerrar ayuda"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-8 py-10 sm:py-14">
        <div className="max-w-[1000px] mx-auto">
          {/* Step switcher: allow revisiting unlocked steps without bypassing contract */}
          <div className="flex items-center gap-2 mb-6 overflow-x-auto no-scrollbar sm:flex-wrap pb-1 sm:pb-0">
            {[1, 2, 3, 4].map((s) => {
              const unlocked = s <= maxUnlockedStep;
              return (
                <button
                  key={s}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => unlocked && setStep(s)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors tabular-nums whitespace-nowrap shrink-0 ${
                    step === s
                      ? 'bg-[#14172B] text-white cursor-pointer'
                      : s < step
                      ? 'bg-[#ECFDF5] text-[#008F63] border border-[#A7F3D0] cursor-pointer'
                      : unlocked
                      ? 'bg-white border border-[#EAE8E3] text-[#5B6073] hover:text-[#14172B] cursor-pointer'
                      : 'bg-[#F5F4F0] border border-[#EAE8E3] text-[#9CA0B0] cursor-not-allowed'
                  }`}
                >
                  {s}. {STEP_LABELS[s]}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Wizard Column */}
            <div className="lg:col-span-7">
              {step === 1 && (
                <form onSubmit={handleStep1Next} className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h1 className="font-display font-extrabold text-[28px] sm:text-[32px] tracking-[-0.02em] text-[#14172B]">
                        Datos de tu agencia.
                      </h1>
                      <p className="text-[15px] text-[#5B6073] mt-1">
                        Validamos tu RUC para generar el contrato de confidencialidad Ley 29733.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleFillDemo}
                      className="text-[12.5px] font-semibold text-[#4648E5] hover:underline cursor-pointer py-1"
                    >
                      Rellenar datos demo
                    </button>
                  </div>

                  <div className="bg-white border border-[#EAE8E3] rounded-2xl p-6 space-y-4">
                    <div>
                      <label className="block text-[13px] font-semibold text-[#14172B] mb-1.5">
                        Razón social o nombre comercial
                      </label>
                      <input
                        type="text"
                        value={razonSocial}
                        onChange={(e) => setRazonSocial(e.target.value)}
                        placeholder="Carmen Tours Cusco"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] focus:bg-white focus:border-[#4648E5] focus:outline-none text-[14.5px]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[13px] font-semibold text-[#14172B] mb-1.5">
                          RUC (11 dígitos)
                        </label>
                        <input
                          type="text"
                          maxLength={11}
                          value={ruc}
                          onChange={(e) => setRuc(e.target.value.replace(/\D/g, ''))}
                          placeholder="20601234567"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] focus:bg-white focus:border-[#4648E5] focus:outline-none text-[14.5px] tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] font-semibold text-[#14172B] mb-1.5">
                          DNI representante (8 dígitos)
                        </label>
                        <input
                          type="text"
                          maxLength={8}
                          value={dni}
                          onChange={(e) => setDni(e.target.value.replace(/\D/g, ''))}
                          placeholder="45891234"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] focus:bg-white focus:border-[#4648E5] focus:outline-none text-[14.5px] tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[13px] font-semibold text-[#14172B] mb-1.5">
                          Nombre de propietaria/o
                        </label>
                        <input
                          type="text"
                          value={propietaria}
                          onChange={(e) => setPropietaria(e.target.value)}
                          placeholder="Carmen Rojas"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] focus:bg-white focus:border-[#4648E5] focus:outline-none text-[14.5px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] font-semibold text-[#14172B] mb-1.5">
                          WhatsApp Business
                        </label>
                        <input
                          type="text"
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder="+51 984 312 450"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] focus:bg-white focus:border-[#4648E5] focus:outline-none text-[14.5px] tabular-nums"
                        />
                      </div>
                    </div>

                    {step1Error && (
                      <p className="text-[13px] font-medium text-[#F23F5E]">{step1Error}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[15px] py-3.5 px-6 rounded-xl shadow-[0_8px_20px_rgba(70,72,229,0.25)] transition-all cursor-pointer"
                  >
                    <span>Continuar a elección de plan</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <h1 className="font-display font-extrabold text-[28px] sm:text-[32px] tracking-[-0.02em] text-[#14172B]">
                      Elige cómo quieres empezar.
                    </h1>
                    <p className="text-[15px] text-[#5B6073] mt-1">
                      Puedes cambiar de plan o pausar en temporada baja cuando lo necesites.
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    <button
                      type="button"
                      onClick={() => handlePlanSelect('simbiotico')}
                      className={`w-full text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                        agency.plan === 'simbiotico'
                          ? 'bg-white border-[#4648E5] ring-1 ring-[#4648E5]/20 shadow-sm'
                          : 'bg-white border-[#EAE8E3] hover:border-[#C9C6BE]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-display font-bold text-[17px] text-[#14172B]">
                          Simbiótico · S/ 0 fijo
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[12px] font-semibold">
                          Recomendado piloto
                        </span>
                      </div>
                      <p className="text-[14px] text-[#5B6073]">
                        S/ 0 al mes + 20% por reserva cerrada. Solo pagas cuando cierras una venta.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => handlePlanSelect('escala_mixto')}
                      className={`w-full text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                        agency.plan === 'escala_mixto'
                          ? 'bg-white border-[#4648E5] ring-1 ring-[#4648E5]/20 shadow-sm'
                          : 'bg-white border-[#EAE8E3] hover:border-[#C9C6BE]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-display font-bold text-[17px] text-[#14172B]">
                          Escala Mixto · S/ 199 / mes
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#008F63] text-[12px] font-semibold">
                          15+ ventas / mes
                        </span>
                      </div>
                      <p className="text-[14px] text-[#5B6073]">
                        S/ 199 al mes + 5% por reserva cerrada. Pausable a S/ 0 en temporada baja.
                      </p>
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border border-[#EAE8E3] bg-white text-[14px] font-semibold text-[#14172B] cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Atrás</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMaxUnlockedStep((prev) => Math.max(prev, 3));
                        setStep(3);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[15px] py-3.5 px-6 rounded-xl shadow-[0_8px_20px_rgba(70,72,229,0.25)] transition-all cursor-pointer"
                    >
                      <span>Revisar contrato y confidencialidad</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                /* EXACT MATCH TO IMAGE 4 */
                <div className="space-y-6">
                  <div>
                    <h1 className="font-display font-extrabold text-[28px] sm:text-[34px] leading-tight tracking-[-0.025em] text-[#14172B]">
                      Protegemos tus tarifas y clientes.
                    </h1>
                    <p className="text-[15.5px] text-[#5B6073] mt-1.5">
                      Resumen claro antes de conectar tu WhatsApp.
                    </p>
                  </div>

                  {/* 3 Summary Cards */}
                  <div className="space-y-3">
                    <div className="bg-white border border-[#EAE8E3] rounded-2xl px-5 py-4 flex items-center gap-4 shadow-[0_2px_10px_rgba(20,23,43,0.02)]">
                      <div className="w-11 h-11 rounded-full bg-[#008F63] text-white flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-[15.5px] text-[#14172B]">
                          Tarifas confidenciales
                        </p>
                        <p className="text-[13.5px] text-[#5B6073]">
                          Tus costos netos nunca se muestran al turista.
                        </p>
                      </div>
                    </div>

                    <div className="bg-white border border-[#EAE8E3] rounded-2xl px-5 py-4 flex items-center gap-4 shadow-[0_2px_10px_rgba(20,23,43,0.02)]">
                      <div className="w-11 h-11 rounded-full bg-[#4648E5] text-white flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-[15.5px] text-[#14172B]">
                          Clientes 100% tuyos
                        </p>
                        <p className="text-[13.5px] text-[#5B6073]">
                          Todas las reservas quedan en tu propio WhatsApp.
                        </p>
                      </div>
                    </div>

                    <div className="bg-white border border-[#EAE8E3] rounded-2xl px-5 py-4 flex items-center gap-4 shadow-[0_2px_10px_rgba(20,23,43,0.02)]">
                      <div className="w-11 h-11 rounded-full bg-[#64748B] text-white flex items-center justify-center shrink-0">
                        <Lock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-[15.5px] text-[#14172B]">
                          Datos protegidos · Ley 29733
                        </p>
                        <p className="text-[13.5px] text-[#5B6073]">
                          Pausa o vuelve a S/ 0 fijo en temporada baja.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Checkbox */}
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={accepted}
                      onClick={() => setAccepted((v) => !v)}
                      className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
                        accepted
                          ? 'bg-[#4648E5] border-[#4648E5] text-white'
                          : 'bg-white border-[#C7C9D3]'
                      }`}
                    >
                      {accepted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                    <span className="text-[14px] font-medium text-[#14172B]">
                      Acepto el contrato digital y anexo de confidencialidad
                    </span>
                  </label>

                  {/* Dashed Signature Box */}
                  <div className="rounded-2xl border-2 border-dashed border-[#D6D3CB] bg-white/70 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11.5px] font-medium text-[#8A8E9E]">
                        Firma digital autorizada
                      </span>
                      <div className="inline-flex items-center gap-1 bg-[#F3F2EE] p-0.5 rounded-lg text-[11px] font-semibold">
                        <button
                          type="button"
                          onClick={() => setSigMode('type')}
                          className={`px-2 py-0.5 rounded-md cursor-pointer ${
                            sigMode === 'type' ? 'bg-white text-[#14172B] shadow-xs' : 'text-[#5B6073]'
                          }`}
                        >
                          Tipográfica
                        </button>
                        <button
                          type="button"
                          onClick={() => setSigMode('draw')}
                          className={`px-2 py-0.5 rounded-md cursor-pointer ${
                            sigMode === 'draw' ? 'bg-white text-[#14172B] shadow-xs' : 'text-[#5B6073]'
                          }`}
                        >
                          Dibujar
                        </button>
                      </div>
                    </div>

                    {sigMode === 'type' ? (
                      <div className="py-2 text-center">
                        <input
                          type="text"
                          value={sigText}
                          onChange={(e) => setSigText(e.target.value)}
                          aria-label="Firma tipográfica"
                          className="w-full text-center font-signature text-[40px] leading-none text-[#1E2448] bg-transparent focus:outline-none"
                        />
                      </div>
                    ) : (
                      <div className="relative">
                        <canvas
                          ref={canvasRef}
                          width={440}
                          height={90}
                          onPointerDown={startDraw}
                          onPointerMove={moveDraw}
                          onPointerUp={endDraw}
                          onPointerLeave={endDraw}
                          className="w-full h-[90px] bg-white rounded-xl border border-[#EAE8E3] touch-none cursor-crosshair"
                        />
                        <button
                          type="button"
                          onClick={clearCanvas}
                          className="absolute top-2 right-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#5B6073] hover:text-[#14172B] bg-white/90 px-2 py-1 rounded-md border border-[#EAE8E3] cursor-pointer"
                        >
                          <Eraser className="w-3 h-3" />
                          Limpiar
                        </button>
                      </div>
                    )}

                    <p className="text-center text-[12px] font-medium text-[#6B7083] mt-1 tabular-nums">
                      DNI {dni || agency.dni} · Hoy
                    </p>
                  </div>

                  {step3Error && (
                    <p className="text-[13px] font-medium text-[#F23F5E]">{step3Error}</p>
                  )}

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border border-[#EAE8E3] bg-white text-[14px] font-semibold text-[#14172B] cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Atrás</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleStep3Submit}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[15px] py-3.5 px-6 rounded-xl shadow-[0_8px_22px_rgba(70,72,229,0.28)] transition-all cursor-pointer"
                    >
                      <span>Firmar y conectar WhatsApp</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <h1 className="font-display font-extrabold text-[28px] sm:text-[32px] tracking-[-0.02em] text-[#14172B]">
                      Conecta tu WhatsApp Business.
                    </h1>
                    <p className="text-[15px] text-[#5B6073] mt-1">
                      Escanea el QR con el teléfono de {razonSocial || 'tu agencia'} para activar respuestas automáticas en tu número {whatsapp || 'WhatsApp'}.
                    </p>
                  </div>

                  <div className="bg-white border border-[#EAE8E3] rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6">
                    <div className="w-40 h-40 rounded-2xl bg-[#FAF9F6] border border-[#EAE8E3] flex flex-col items-center justify-center shrink-0">
                      <QrCode className="w-24 h-24 text-[#14172B]" />
                      <span className="text-[11px] font-semibold text-[#5B6073] mt-1 tabular-nums">
                        Código ATQ-2026
                      </span>
                    </div>

                    <div className="space-y-3 flex-1">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12.5px] font-semibold bg-[#ECFDF5] text-[#008F63]">
                        <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                        {connected ? 'WhatsApp Business conectado' : 'Listo para vincular'}
                      </div>
                      <p className="text-[14px] text-[#5B6073] leading-relaxed">
                        1. Abre WhatsApp Business → Dispositivos vinculados.
                        <br />
                        2. Escanea el código o activa el modo piloto ahora.
                      </p>

                      {!connected ? (
                        <button
                          type="button"
                          onClick={handleConnectWhatsApp}
                          disabled={connecting}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#008F63] hover:bg-[#007550] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>
                            {connecting ? 'Vinculando número…' : 'Simular conexión en vivo'}
                          </span>
                        </button>
                      ) : (
                        <p className="text-[13.5px] font-semibold text-[#008F63]">
                          ✓ Número {whatsapp} verificado y respondiendo en 8 seg.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border border-[#EAE8E3] bg-white text-[14px] font-semibold text-[#14172B] cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Atrás</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/app')}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[15px] py-3.5 px-6 rounded-xl shadow-[0_8px_22px_rgba(70,72,229,0.28)] transition-all cursor-pointer"
                    >
                      <span>Entrar al portal de agencia</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Summary Card matching Image 4 */}
            <aside className="lg:col-span-5">
              <div className="bg-white border border-[#EAE8E3] rounded-2xl p-6 shadow-[0_6px_22px_rgba(20,23,43,0.04)] max-w-[340px] lg:ml-auto">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#6E70E8] text-white font-display font-bold text-[15px] flex items-center justify-center shrink-0">
                    {initials || 'CT'}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-[15.5px] text-[#14172B] truncate">
                      {razonSocial || agency.razonSocial}
                    </p>
                    <p className="text-[12.5px] text-[#5B6073] tabular-nums">
                      RUC {ruc || agency.ruc}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#008F63] text-[12.5px] font-semibold mb-5">
                  {agency.plan === 'simbiotico'
                    ? 'Plan Simbiótico · S/ 0 fijo'
                    : 'Escala Mixto · S/ 199/mes'}
                </div>

                <div className="border-t border-[#F1EFEA] pt-4 space-y-2.5">
                  <p className="text-[11px] font-bold tracking-[0.06em] text-[#8A8E9E] uppercase">
                    Siguiente paso
                  </p>
                  <div className="rounded-xl bg-[#ECFDF5]/80 border border-[#D1FAE5] px-3.5 py-2.5 flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-[#22C55E] text-white flex items-center justify-center shrink-0">
                      <MessageCircle className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[13.5px] font-semibold text-[#14172B]">
                      {step === 1
                        ? 'Elige tu plan'
                        : step === 2
                        ? 'Contrato y confidencialidad'
                        : step === 3
                        ? 'Conectar tu número'
                        : 'Abrir portal Hoy'}
                    </span>
                  </div>
                </div>

                <p className="text-[12px] text-[#6B7083] mt-4">
                  Protección Ley 29733 · Activación inmediata
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
};

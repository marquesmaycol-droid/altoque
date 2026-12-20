import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Download, MessageSquare, Sparkles, Users } from 'lucide-react';
import { BrandLogo } from '../BrandLogo';
import {
  downloadValidationCsv,
  getStoredValidationEntries,
  submitValidationEntry,
  ValidationRole,
  ValidationSubmission,
} from './validationConfig';

interface ValidationSurveyProps {
  initialRole: ValidationRole | 'resultados';
  onNavigate: (path: string) => void;
}

const AGENCY_PAINS = [
  'Me escriben de noche y respondo tarde',
  'Repito precios e itinerarios todo el día',
  'Miedo a sobrevender cupos',
  'Confirmar pagos Yape/Plin manual',
];

const DAILY_INQUIRIES = ['1–10 al día', '11–30 al día', '30+ al día'];

const PILOT_OPTIONS = [
  'Sí, quiero probarlo esta semana',
  'Me interesa, pero necesito ajustes',
  'Solo estaba evaluando',
];

const TOURIST_FRUSTRATIONS = [
  'Tardan horas en responder',
  'No confirman si hay cupo real',
  'Desconfianza al pagar por adelantado',
  'Precios o info poco clara',
];

const WAIT_TIMES = ['Menos de 10 min', '15–30 min', 'Más de 1 hora'];

const INSTANT_INTEREST = [
  'Sí, reservaría al instante',
  'Depende del precio',
  'Prefiero esperar confirmación humana',
];

export const ValidationSurvey: React.FC<ValidationSurveyProps> = ({
  initialRole,
  onNavigate,
}) => {
  const [role, setRole] = useState<ValidationRole>(
    initialRole === 'turista' ? 'turista' : 'agencia'
  );
  const [showResults, setShowResults] = useState(initialRole === 'resultados');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [entries, setEntries] = useState<ValidationSubmission[]>(() =>
    getStoredValidationEntries()
  );

  // Agency state
  const [pains, setPains] = useState<string[]>([]);
  const [dailyInquiries, setDailyInquiries] = useState('11–30 al día');
  const [netImportance, setNetImportance] = useState(5);
  const [pilotInterest, setPilotInterest] = useState('Sí, quiero probarlo esta semana');
  const [botNote, setBotNote] = useState('');
  const [agencyName, setAgencyName] = useState('');
  const [city, setCity] = useState('Cusco');
  const [whatsapp, setWhatsapp] = useState('');

  // Tourist state
  const [frustrations, setFrustrations] = useState<string[]>([]);
  const [maxWaitTime, setMaxWaitTime] = useState('Menos de 10 min');
  const [instantInterest, setInstantInterest] = useState('Sí, reservaría al instante');
  const [missingInfo, setMissingInfo] = useState('');
  const [origin, setOrigin] = useState('');

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const payload: ValidationSubmission =
      role === 'agencia'
        ? {
            role: 'agencia',
            createdAt: new Date().toISOString(),
            pains,
            dailyInquiries,
            netPricePrivacyImportance: netImportance,
            pilotInterest,
            botImprovementNote: botNote.trim(),
            agencyName: agencyName.trim(),
            city: city.trim(),
            whatsapp: whatsapp.trim(),
          }
        : {
            role: 'turista',
            createdAt: new Date().toISOString(),
            frustrations,
            maxWaitTime,
            instantBookingInterest: instantInterest,
            missingInfoNote: missingInfo.trim(),
            origin: origin.trim(),
          };

    await submitValidationEntry(payload);
    setEntries(getStoredValidationEntries());
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#14172B] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[#EAE8E3]">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5B6073] hover:text-[#14172B] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver</span>
            </button>
            <span className="h-4 w-px bg-[#EAE8E3]" />
            <BrandLogo size="sm" onClick={() => onNavigate('/')} />
          </div>

          <div className="inline-grid grid-cols-2 p-1 rounded-full bg-[#ECEAE4] border border-[#E2DFD7]">
            <button
              type="button"
              onClick={() => {
                setShowResults(false);
                setSubmitted(false);
                setRole('agencia');
              }}
              className={`px-3 py-1 rounded-full text-[12px] font-bold transition-all cursor-pointer ${
                !showResults && role === 'agencia'
                  ? 'bg-white text-[#4648E5] shadow-xs'
                  : 'text-[#5B6073]'
              }`}
            >
              Agencias
            </button>
            <button
              type="button"
              onClick={() => {
                setShowResults(false);
                setSubmitted(false);
                setRole('turista');
              }}
              className={`px-3 py-1 rounded-full text-[12px] font-bold transition-all cursor-pointer ${
                !showResults && role === 'turista'
                  ? 'bg-white text-[#008F63] shadow-xs'
                  : 'text-[#5B6073]'
              }`}
            >
              Turistas
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[740px] w-full mx-auto px-4 sm:px-6 py-7 sm:py-10">
        {showResults ? (
          <div className="bg-white border border-[#EAE8E3] rounded-[26px] p-5 sm:p-7 shadow-[0_14px_40px_rgba(20,23,43,0.06)] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="font-display font-extrabold text-[22px] sm:text-[26px]">
                  Respuestas guardadas ({entries.length})
                </h1>
                <p className="text-[13.5px] text-[#5B6073]">
                  Respaldo local en este navegador. Configura{' '}
                  <code className="px-1.5 py-0.5 rounded bg-[#FAF9F6] border border-[#EAE8E3] text-[12px]">
                    VITE_SHEETS_WEBHOOK_URL
                  </code>{' '}
                  para recibirlas directo en Google Sheets.
                </p>
              </div>
              <button
                type="button"
                disabled={entries.length === 0}
                onClick={() => downloadValidationCsv(entries)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#4648E5] disabled:opacity-40 text-white text-[13px] font-bold cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Descargar CSV</span>
              </button>
            </div>

            {entries.length === 0 ? (
              <p className="text-[14px] text-[#5B6073] py-6 text-center">
                Aún no hay respuestas registradas en este dispositivo.
              </p>
            ) : (
              <div className="space-y-3">
                {entries.map((item, idx) => (
                  <div
                    key={`${item.createdAt}-${idx}`}
                    className="rounded-2xl border border-[#EAE8E3] bg-[#FAF9F6] p-4 text-[13px] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          item.role === 'agencia'
                            ? 'bg-[#EEF2FF] text-[#4648E5]'
                            : 'bg-[#ECFDF5] text-[#008F63]'
                        }`}
                      >
                        {item.role === 'agencia' ? 'Agencia' : 'Turista'}
                      </span>
                      <span className="text-[11.5px] text-[#5B6073]">
                        {new Date(item.createdAt).toLocaleString()}
                      </span>
                    </div>
                    {item.role === 'agencia' ? (
                      <>
                        <p className="font-bold text-[#14172B]">
                          {item.agencyName || 'Sin nombre'} · {item.city || '—'} ·{' '}
                          {item.whatsapp || '—'}
                        </p>
                        <p className="text-[#4B5063]">
                          <strong>Interés:</strong> {item.pilotInterest} ·{' '}
                          <strong>Consultas:</strong> {item.dailyInquiries} ·{' '}
                          <strong>Privacidad neto:</strong> {item.netPricePrivacyImportance}/5
                        </p>
                        {item.pains.length > 0 && (
                          <p className="text-[#4B5063]">
                            <strong>Dolores:</strong> {item.pains.join(', ')}
                          </p>
                        )}
                        {item.botImprovementNote && (
                          <p className="text-[#14172B] italic">“{item.botImprovementNote}”</p>
                        )}
                      </>
                    ) : (
                      <>
                        <p className="font-bold text-[#14172B]">
                          {item.instantBookingInterest} · Espera máx: {item.maxWaitTime}
                        </p>
                        {item.frustrations.length > 0 && (
                          <p className="text-[#4B5063]">
                            <strong>Frustraciones:</strong> {item.frustrations.join(', ')}
                          </p>
                        )}
                        {item.missingInfoNote && (
                          <p className="text-[#14172B] italic">“{item.missingInfoNote}”</p>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : submitted ? (
          <div className="bg-white border border-[#EAE8E3] rounded-[28px] p-6 sm:p-10 text-center shadow-[0_18px_48px_rgba(20,23,43,0.08)] space-y-5 animate-view-enter">
            <span className="w-14 h-14 rounded-2xl bg-[#ECFDF5] text-[#008F63] inline-flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </span>
            <div className="space-y-2">
              <h1 className="font-display font-extrabold text-[24px] sm:text-[30px] leading-tight">
                {role === 'agencia'
                  ? '¡Gracias! Ya quedaste en la lista piloto'
                  : '¡Gracias por compartir tu experiencia!'}
              </h1>
              <p className="text-[15px] text-[#5B6073] max-w-[460px] mx-auto">
                {role === 'agencia'
                  ? 'Tus respuestas nos ayudan a adaptar altoque exactamente a lo que tu agencia necesita.'
                  : 'Usaremos tus comentarios para hacer que reservar un tour por WhatsApp sea rápido y seguro.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/demo')}
                className="px-5 py-3 rounded-full bg-[#4648E5] hover:bg-[#3739C8] text-white text-[14px] font-semibold cursor-pointer"
              >
                Ver demo interactivo
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="px-5 py-3 rounded-full bg-white border border-[#EAE8E3] text-[#14172B] text-[14px] font-semibold cursor-pointer"
              >
                Volver al inicio
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#EAE8E3] rounded-[28px] p-5 sm:p-8 shadow-[0_18px_48px_rgba(20,23,43,0.06)] space-y-6 animate-view-enter"
          >
            <div className="space-y-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold ${
                  role === 'agencia'
                    ? 'bg-[#EEF2FF] text-[#4648E5]'
                    : 'bg-[#ECFDF5] text-[#008F63]'
                }`}
              >
                {role === 'agencia' ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Validación para agencias · 45 seg
                  </>
                ) : (
                  <>
                    <Users className="w-3.5 h-3.5" />
                    Encuesta rápida para viajeros · 30 seg
                  </>
                )}
              </span>

              <h1 className="font-display font-extrabold text-[24px] sm:text-[32px] leading-[1.1] tracking-[-0.025em]">
                {role === 'agencia'
                  ? '¿Te gustaría probar altoque en tu agencia?'
                  : '¿Cómo te va reservando tours por WhatsApp?'}
              </h1>
              <p className="text-[14.5px] text-[#5B6073]">
                {role === 'agencia'
                  ? 'Cuéntanos qué te hace perder ventas hoy y te anotamos para probar el robot gratis.'
                  : 'Queremos saber qué te frustra al cotizar un tour para mejorar la atención.'}
              </p>
            </div>

            {role === 'agencia' ? (
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-[13.5px] font-bold text-[#14172B]">
                    1. ¿Qué te hace perder más ventas o tiempo hoy en WhatsApp?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {AGENCY_PAINS.map((item) => {
                      const active = pains.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleItem(pains, setPains, item)}
                          className={`px-3.5 py-2 rounded-xl text-[13px] font-semibold border transition-all cursor-pointer text-left ${
                            active
                              ? 'bg-[#EEF2FF] border-[#4648E5] text-[#4648E5]'
                              : 'bg-[#FAF9F6] border-[#EAE8E3] text-[#4B5063] hover:border-[#C7D2FE]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[13.5px] font-bold text-[#14172B]">
                      2. ¿Cuántas consultas recibes?
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {DAILY_INQUIRIES.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setDailyInquiries(opt)}
                          className={`py-2 px-2 rounded-xl text-[12px] font-semibold border cursor-pointer ${
                            dailyInquiries === opt
                              ? 'bg-[#14172B] border-[#14172B] text-white'
                              : 'bg-[#FAF9F6] border-[#EAE8E3] text-[#4B5063]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[13.5px] font-bold text-[#14172B]">
                      3. ¿Qué tan clave es ocultar tu costo neto?
                    </label>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setNetImportance(num)}
                          className={`py-2 rounded-xl text-[13px] font-bold border cursor-pointer ${
                            netImportance === num
                              ? 'bg-[#4648E5] border-[#4648E5] text-white'
                              : 'bg-[#FAF9F6] border-[#EAE8E3] text-[#4B5063]'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[13.5px] font-bold text-[#14172B]">
                    4. Tal como viste el demo, ¿te gustaría probar altoque gratis?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {PILOT_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPilotInterest(opt)}
                        className={`py-2.5 px-3 rounded-xl text-[12.5px] font-semibold border text-left cursor-pointer ${
                          pilotInterest === opt
                            ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                            : 'bg-[#FAF9F6] border-[#EAE8E3] text-[#4B5063]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[13.5px] font-bold text-[#14172B]">
                    5. ¿Qué pregunta difícil te hacen o qué mejoraría el robot para ti?
                  </label>
                  <textarea
                    rows={2}
                    value={botNote}
                    onChange={(e) => setBotNote(e.target.value)}
                    placeholder="Ej: Que entienda si piden recojo en hotel, niños con descuento o pagos con link..."
                    className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] px-3.5 py-2.5 text-[13.5px] focus:outline-none focus:border-[#4648E5]"
                  />
                </div>

                <div className="pt-2 border-t border-[#EAE8E3] grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[12px] font-bold text-[#5B6073] mb-1">
                      Nombre de tu agencia *
                    </label>
                    <input
                      required
                      type="text"
                      value={agencyName}
                      onChange={(e) => setAgencyName(e.target.value)}
                      placeholder="Carmen Tours"
                      className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] px-3 py-2.5 text-[13.5px] focus:outline-none focus:border-[#4648E5]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-bold text-[#5B6073] mb-1">
                      Ciudad *
                    </label>
                    <input
                      required
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Cusco"
                      className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] px-3 py-2.5 text-[13.5px] focus:outline-none focus:border-[#4648E5]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-bold text-[#5B6073] mb-1">
                      WhatsApp de contacto *
                    </label>
                    <input
                      required
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+51 984 312 450"
                      className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] px-3 py-2.5 text-[13.5px] focus:outline-none focus:border-[#4648E5]"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-[13.5px] font-bold text-[#14172B]">
                    1. Cuando cotizas un tour por WhatsApp, ¿qué es lo que más te frustra?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TOURIST_FRUSTRATIONS.map((item) => {
                      const active = frustrations.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleItem(frustrations, setFrustrations, item)}
                          className={`px-3.5 py-2 rounded-xl text-[13px] font-semibold border transition-all cursor-pointer text-left ${
                            active
                              ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                              : 'bg-[#FAF9F6] border-[#EAE8E3] text-[#4B5063]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[13.5px] font-bold text-[#14172B]">
                    2. ¿Cuánto tiempo esperas antes de escribirle a otra agencia?
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {WAIT_TIMES.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setMaxWaitTime(opt)}
                        className={`py-2 px-2.5 rounded-xl text-[12.5px] font-semibold border cursor-pointer ${
                          maxWaitTime === opt
                            ? 'bg-[#14172B] border-[#14172B] text-white'
                            : 'bg-[#FAF9F6] border-[#EAE8E3] text-[#4B5063]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[13.5px] font-bold text-[#14172B]">
                    3. Si te responden en 8 seg con cupo real y código de reserva al instante,
                    ¿reservarías más rápido?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {INSTANT_INTEREST.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setInstantInterest(opt)}
                        className={`py-2.5 px-3 rounded-xl text-[12.5px] font-semibold border text-left cursor-pointer ${
                          instantInterest === opt
                            ? 'bg-[#EEF2FF] border-[#4648E5] text-[#4648E5]'
                            : 'bg-[#FAF9F6] border-[#EAE8E3] text-[#4B5063]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-[13px] font-bold text-[#14172B] mb-1">
                      4. ¿Qué info te falta casi siempre al cotizar un tour?
                    </label>
                    <input
                      type="text"
                      value={missingInfo}
                      onChange={(e) => setMissingInfo(e.target.value)}
                      placeholder="Ej: Hora exacta de recojo, qué incluye, política de cancelación..."
                      className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] px-3.5 py-2.5 text-[13.5px] focus:outline-none focus:border-[#4648E5]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-[#14172B] mb-1">
                      ¿De dónde viajas? (opcional)
                    </label>
                    <input
                      type="text"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      placeholder="Lima / Chile / México"
                      className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] px-3.5 py-2.5 text-[13.5px] focus:outline-none focus:border-[#4648E5]"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] disabled:opacity-60 text-white font-semibold text-[14.5px] px-6 py-3 rounded-full shadow-[0_10px_24px_rgba(70,72,229,0.24)] cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>
                  {submitting
                    ? 'Enviando...'
                    : role === 'agencia'
                    ? 'Enviar y enlistarme al piloto'
                    : 'Enviar respuesta'}
                </span>
              </button>

              {entries.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowResults(true)}
                  className="text-[12.5px] font-semibold text-[#5B6073] hover:text-[#14172B] underline cursor-pointer"
                >
                  Ver respuestas guardadas ({entries.length})
                </button>
              )}
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

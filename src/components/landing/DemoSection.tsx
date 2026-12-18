import React, { useEffect, useRef, useState } from 'react';
import { Check, CheckCheck, MapPin, Phone, RotateCcw, Send, ShieldCheck, Video } from 'lucide-react';
import { useAltoque } from '../../store/altoqueStore';

interface ChatBubble {
  id: string;
  sender: 'tourist' | 'bot' | 'confirmation';
  text: string;
  time: string;
  code?: string;
}

const CHIPS = [
  {
    id: 'cupos',
    label: '¿2 cupos Valle Sagrado mañana?',
    answer:
      '¡Sí! Quedan {stock} cupos para Valle Sagrado Full Day mañana (7:30 a.m.). Tarifa total para 2 pax: S/ 300 (incluye recojo en hotel, Pisac, buffet en Urubamba y Ollantaytambo).',
  },
  {
    id: 'lluvia',
    label: '¿Llueve mucho en la mañana?',
    answer:
      'Entre 7:30 a.m. y 1:00 p.m. suele estar despejado o nublado; si hay llovizna por la tarde entregamos ponchos impermeables y operamos normal.',
  },
  {
    id: 'altura',
    label: '¿Es pesado por la altura?',
    answer:
      'Es muy llevadero: el Valle Sagrado está a 2,800 m (más bajo que Cusco ciudad a 3,399 m). Las caminatas son suaves y el bus llega cerca a cada sitio.',
  },
  {
    id: 'pago',
    label: '¿Aceptan Yape o tarjeta?',
    answer:
      'Sí, aceptamos Yape, Plin, transferencia BCP/BBVA o enlace seguro con tarjeta Visa/Mastercard sin recargo adicional.',
  },
];

interface DemoSectionProps {
  embedded?: boolean;
}

export const DemoSection: React.FC<DemoSectionProps> = ({ embedded = false }) => {
  const { state, updateDayCapacity } = useAltoque();
  const [stock, setStock] = useState<number>(2);
  const [typing, setTyping] = useState(false);
  const [usedChips, setUsedChips] = useState<string[]>([]);
  const [confirmed, setConfirmed] = useState(false);
  const [draft, setDraft] = useState('');
  const threadRef = useRef<HTMLDivElement | null>(null);
  const [messages, setMessages] = useState<ChatBubble[]>([
    {
      id: 'init-1',
      sender: 'bot',
      text: '¡Hola! Soy el asistente de Carmen Tours Cusco. Pregúntame por horarios, clima o cupos para mañana.',
      time: '23:15',
    },
  ]);

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const valle = state.tours.find((t) => t.id === 'valle-sagrado') ?? state.tours[0];

  const handleChip = (chipId: string) => {
    if (typing || usedChips.includes(chipId)) return;
    const chip = CHIPS.find((c) => c.id === chipId);
    if (!chip) return;

    setUsedChips((prev) => [...prev, chipId]);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'tourist', text: chip.label, time: '23:15' },
    ]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: chip.answer.replace('{stock}', String(stock)),
          time: '23:15',
        },
      ]);
    }, 450);
  };

  const handleConfirm = () => {
    if (typing || confirmed || stock < 2) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `u-conf-${Date.now()}`,
        sender: 'tourist',
        text: 'Confirmar 2 cupos para mañana',
        time: '23:16',
      },
    ]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setStock(0);
      setConfirmed(true);
      updateDayCapacity(18, { spots: 0 });
      setMessages((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          sender: 'confirmation',
          text: 'Valle Sagrado Full Day · S/ 300 total · 2 cupos descontados en tiempo real. Recojo 7:30 a.m.',
          code: '#ATQ-409',
          time: '23:16',
        },
      ]);
    }, 550);
  };

  const handleReset = () => {
    setStock(2);
    setConfirmed(false);
    setUsedChips([]);
    setTyping(false);
    setDraft('');
    updateDayCapacity(18, { spots: 2 });
    setMessages([
      {
        id: 'init-1',
        sender: 'bot',
        text: '¡Hola! Soy el asistente de Carmen Tours Cusco. Pregúntame por horarios, clima o cupos para mañana.',
        time: '23:15',
      },
    ]);
  };

  const getCustomReply = (text: string): string => {
    const q = text.toLowerCase();
    if (q.includes('precio') || q.includes('cuanto') || q.includes('cuánto') || q.includes('cuesta')) {
      return `Valle Sagrado Full Day cuesta S/ ${valle.pvp} por 2 pax (S/ ${Math.round(valle.pvp / 2)} por persona). Incluye recojo, Pisac, buffet y Ollantaytambo. Quedan ${stock} cupos.`;
    }
    if (q.includes('yape') || q.includes('plin') || q.includes('pago') || q.includes('tarjeta')) {
      return 'Aceptamos Yape, Plin, transferencia BCP/BBVA o tarjeta Visa/Mastercard sin recargo.';
    }
    if (q.includes('lluev') || q.includes('clima') || q.includes('frio') || q.includes('frío')) {
      return 'Entre 7:30 a.m. y 1:00 p.m. suele estar despejado; si hay llovizna por la tarde entregamos ponchos y operamos normal.';
    }
    if (q.includes('hora') || q.includes('recojo') || q.includes('salida')) {
      return 'El recojo en hotel en el centro de Cusco inicia entre 7:15 a.m. y 7:30 a.m., con retorno aprox. a las 6:30 p.m.';
    }
    return `Tenemos ${stock} cupos disponibles para Valle Sagrado mañana a las 7:30 a.m. (S/ ${valle.pvp} por 2 pax). Si deseas separarlos, toca "Confirmar 2 cupos".`;
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || typing) return;
    setDraft('');
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'tourist', text: trimmed, time: '23:16' },
    ]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, sender: 'bot', text: getCustomReply(trimmed), time: '23:16' },
      ]);
    }, 450);
  };

  const content = (
    <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        {/* Left Controls & Live Stock Indicator (2nd on mobile so phone is first!) */}
        <div className="order-2 lg:order-1 lg:col-span-6 space-y-5 sm:space-y-6">
          <div className="hidden lg:block">
            <p className="text-[13px] font-semibold text-[#4648E5] mb-2">
              Demo interactiva de WhatsApp
            </p>
            <h2 className="font-display font-extrabold text-[30px] sm:text-[40px] leading-[1.12] tracking-[-0.025em] text-[#14172B] text-balance mb-4">
              Pruébalo como si fueras un turista escribiendo a las 11:15 p.m.
            </h2>
            <p className="text-[16px] text-[#5B6073] leading-relaxed">
              Toca las preguntas rápidas. Al confirmar 2 cupos, el sistema descuenta tu inventario real y emite el código de reserva sin exponer tus costos netos.
            </p>
          </div>

          {/* Live Inventory Card (desktop controls; mobile has inline chips inside phone) */}
          <div className="hidden lg:block bg-white border border-[#EAE8E3] rounded-3xl p-5 shadow-[0_10px_28px_rgba(20,23,43,0.04)]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F1EFEA]">
              <div className="flex items-center gap-3">
                <img
                  src={valle.image}
                  alt={valle.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-xl object-cover border border-[#EAE8E3]"
                />
                <div>
                  <p className="font-display font-bold text-[15px] text-[#14172B]">
                    {valle.name} · S/ {valle.pvp}
                  </p>
                  <p className="text-[12.5px] text-[#5B6073]">Salida mañana 7:30 a.m.</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-[13px] font-bold tabular-nums border ${
                  stock > 0
                    ? 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                    : 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]'
                }`}
              >
                Quedan {stock} cupos
              </span>
            </div>

            <div className="pt-4 space-y-3">
              <p className="text-[12.5px] font-semibold text-[#5B6073]">
                Toca un mensaje para simular la conversación:
              </p>
              <div className="flex flex-wrap gap-2">
                {CHIPS.map((chip) => {
                  const used = usedChips.includes(chip.id);
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      disabled={used || typing}
                      onClick={() => handleChip(chip.id)}
                      className={`px-3.5 py-2 rounded-xl text-[13px] font-medium border transition-all cursor-pointer text-left ${
                        used
                          ? 'bg-[#F5F4F0] text-[#9CA0B0] border-[#EAE8E3] cursor-default'
                          : 'bg-[#FAF9F6] hover:bg-[#EEF2FF] hover:border-[#4648E5]/40 text-[#14172B] border-[#EAE8E3]'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleConfirm}
                  disabled={confirmed || typing || stock < 2}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                    confirmed || stock < 2
                      ? 'bg-[#ECFDF5] text-[#008F63] border border-[#A7F3D0] cursor-default'
                      : 'bg-[#4648E5] hover:bg-[#3739C8] text-white shadow-[0_6px_16px_rgba(70,72,229,0.25)]'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>{confirmed ? 'Reserva #ATQ-409 confirmada' : 'Confirmar 2 cupos'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[13px] font-semibold text-[#5B6073] hover:text-[#14172B] hover:bg-[#F1EFEA] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar demo</span>
                </button>
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#008F63]">
            <ShieldCheck className="w-4 h-4" />
            <span>Verificado: el turista nunca ve tu costo neto ni tu piso mínimo.</span>
          </div>
        </div>

        {/* Right Interactive Phone Frame (1st on mobile for instant visual feedback!) */}
        <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center">
          <div className="lg:hidden w-full mb-3 flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display font-extrabold text-[22px] leading-tight text-[#14172B]">
                Simulador WhatsApp 24/7
              </h2>
              <p className="text-[13px] text-[#5B6073]">
                Toca una duda o confirma los cupos abajo
              </p>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-[11.5px] font-bold tabular-nums border shrink-0 ${
                stock > 0
                  ? 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                  : 'bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]'
              }`}
            >
              {stock} cupos
            </span>
          </div>
          <div className="w-full max-w-[380px] lg:max-w-[360px] rounded-[32px] sm:rounded-[42px] bg-[#14172B] p-2.5 sm:p-3 shadow-[0_28px_60px_rgba(20,23,43,0.18)] border border-[#282C45]">
            <div className="rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#EFEAE2] flex flex-col h-[500px] sm:h-[540px]">
              {/* Notch & Status */}
              <div className="bg-white px-5 pt-2.5 pb-1 flex items-center justify-between text-[11px] font-semibold text-[#14172B]">
                <span className="tabular-nums">23:15</span>
                <div className="w-20 h-4 bg-[#14172B] rounded-full" />
                <span>5G</span>
              </div>

              {/* WhatsApp Header */}
              <div className="bg-white px-4 py-2.5 border-b border-[#EAE8E3] flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src="/images/avatar-carmen.jpg"
                    alt="Agencia Carmen"
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover border border-[#EAE8E3] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-bold text-[#14172B] truncate">
                      Agencia Carmen · Altoque AI
                    </p>
                    <p className="text-[11px] text-[#008F63] font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      en línea
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 text-[#4648E5] shrink-0">
                  <Video className="w-4 h-4" />
                  <Phone className="w-4 h-4" />
                </div>
              </div>

              {/* Chat Thread */}
              <div ref={threadRef} className="flex-1 overflow-y-auto p-3.5 space-y-2.5 scroll-smooth">
                {/* Tour Card */}
                <div className="bg-white rounded-2xl overflow-hidden border border-[#EAE8E3] shadow-sm">
                  <img
                    src="/images/valle-sagrado-hero.jpg"
                    alt="Valle Sagrado Full Day"
                    referrerPolicy="no-referrer"
                    className="w-full h-24 object-cover"
                  />
                  <div className="p-2.5 flex items-center justify-between">
                    <div>
                      <p className="text-[12.5px] font-bold text-[#14172B]">
                        Valle Sagrado Full Day
                      </p>
                      <p className="text-[11px] text-[#5B6073] flex items-center gap-1 tabular-nums">
                        <MapPin className="w-3 h-3 text-[#008F63]" />
                        Cusco · {stock} cupos disponibles
                      </p>
                    </div>
                    <span className="text-[13px] font-extrabold text-[#4648E5] tabular-nums">
                      S/ 300
                    </span>
                  </div>
                </div>

                {messages.map((msg) => {
                  if (msg.sender === 'confirmation') {
                    return (
                      <div
                        key={msg.id}
                        className="bg-[#12B981] text-white rounded-2xl p-3 shadow-sm"
                      >
                        <div className="flex items-center gap-1.5 font-bold text-[13px]">
                          <Check className="w-4 h-4 stroke-[2.5]" />
                          <span>Reserva confirmada {msg.code}</span>
                        </div>
                        <p className="text-[12px] text-white/95 mt-1 leading-snug">
                          {msg.text}
                        </p>
                      </div>
                    );
                  }
                  const isTourist = msg.sender === 'tourist';
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isTourist ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] px-3 py-2 text-[12.5px] leading-snug shadow-xs ${
                          isTourist
                            ? 'bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm'
                            : 'bg-white text-[#14172B] rounded-2xl rounded-tl-sm border border-[#EAE8E3]'
                        }`}
                      >
                        <p>{msg.text}</p>
                        <p className="text-[10px] text-[#6B7083] text-right mt-1 inline-flex items-center justify-end gap-1 w-full tabular-nums">
                          {msg.time}
                          {isTourist && <CheckCheck className="w-3 h-3 text-[#4648E5]" />}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {typing && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-[#EAE8E3] rounded-2xl rounded-tl-sm px-3 py-2 text-[12px] text-[#5B6073] italic">
                      escribiendo...
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Inline Quick Chips & Confirm Bar (Right where the thumb is!) */}
              <div className="lg:hidden bg-white/95 border-t border-[#EAE8E3] px-2.5 py-2 space-y-2">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {CHIPS.map((chip) => {
                    const used = usedChips.includes(chip.id);
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        disabled={used || typing}
                        onClick={() => handleChip(chip.id)}
                        className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold border whitespace-nowrap shrink-0 cursor-pointer touch-manipulation ${
                          used
                            ? 'bg-[#F5F4F0] text-[#9CA0B0] border-[#EAE8E3]'
                            : 'bg-[#FAF9F6] text-[#14172B] border-[#EAE8E3] active:bg-[#EEF2FF]'
                        }`}
                      >
                        {chip.label}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleConfirm}
                    disabled={confirmed || typing || stock < 2}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[12.5px] font-semibold cursor-pointer touch-manipulation ${
                      confirmed || stock < 2
                        ? 'bg-[#ECFDF5] text-[#008F63] border border-[#A7F3D0]'
                        : 'bg-[#4648E5] text-white'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{confirmed ? 'Confirmada #ATQ-409' : 'Confirmar 2 cupos'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reiniciar demo"
                    className="p-2 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] text-[#5B6073] cursor-pointer touch-manipulation"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Bottom Interactive Input Bar */}
              <form
                onSubmit={handleSendCustom}
                className="bg-[#F7F6F2] px-3 py-2.5 border-t border-[#EAE8E3] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Escribe una pregunta..."
                  className="flex-1 bg-white border border-[#EAE8E3] rounded-full px-3.5 py-2 sm:py-1.5 text-[14px] sm:text-[12px] text-[#14172B] placeholder:text-[#8A8E9E] focus:outline-none focus:border-[#4648E5]"
                />
                <button
                  type="submit"
                  disabled={!draft.trim() || typing}
                  aria-label="Enviar mensaje de prueba"
                  className="w-8 h-8 rounded-full bg-[#4648E5] disabled:bg-[#9CA0B0] text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section id="demo" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24">
      {content}
    </section>
  );
};

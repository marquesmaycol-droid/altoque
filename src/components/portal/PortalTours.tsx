import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronLeft,
  GripVertical,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  Video,
} from 'lucide-react';
import { useAltoque } from '../../store/altoqueStore';
import { ItineraryStop } from '../../types/altoque';

export const PortalTours: React.FC = () => {
  const { state, updateTourStops, updateTour } = useAltoque();
  const [selectedTourId, setSelectedTourId] = useState<string>(state.tours[0].id);
  const [activeTab, setActiveTab] = useState<'Detalles' | 'Itinerario' | 'Inclusiones' | 'Dudas IA'>('Itinerario');
  const [savedNotice, setSavedNotice] = useState(false);
  const [aiParsing, setAiParsing] = useState(false);
  const [addingStop, setAddingStop] = useState(false);
  const [newTime, setNewTime] = useState('17:45');
  const [newTitle, setNewTitle] = useState('');
  const [newSub, setNewSub] = useState('');
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const tour = state.tours.find((t) => t.id === selectedTourId) ?? state.tours[0];

  const moveStop = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= tour.stops.length) return;
    const next = [...tour.stops];
    const [removed] = next.splice(index, 1);
    next.splice(target, 0, removed);
    updateTourStops(tour.id, next);
  };

  const handleDragStart = (idx: number) => setDragIndex(idx);

  const handleDrop = (idx: number) => {
    if (dragIndex === null || dragIndex === idx) return;
    const next = [...tour.stops];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(idx, 0, moved);
    setDragIndex(null);
    updateTourStops(tour.id, next);
  };

  const handleSimulatePdf = () => {
    setAiParsing(true);
    setTimeout(() => {
      setAiParsing(false);
      const hasChinchero = tour.stops.some((s) => s.title.toLowerCase().includes('chinchero'));
      if (!hasChinchero) {
        const added: ItineraryStop = {
          id: `stop-${Date.now()}`,
          time: '17:30',
          title: 'Chinchero textil',
          subtitle: 'Centro de tejidos y retorno a Cusco',
          image: '/images/stop-pisac.jpg',
        };
        updateTourStops(tour.id, [...tour.stops, added]);
      }
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2000);
    }, 750);
  };

  const handleAddStop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const stop: ItineraryStop = {
      id: `stop-${Date.now()}`,
      time: newTime || '17:30',
      title: newTitle.trim(),
      subtitle: newSub.trim() || 'Parada programada en ruta',
      image: '/images/stop-ollantaytambo.jpg',
    };
    updateTourStops(tour.id, [...tour.stops, stop]);
    setNewTitle('');
    setNewSub('');
    setAddingStop(false);
  };

  const handleDeleteStop = (stopId: string) => {
    if (tour.stops.length <= 1) return;
    updateTourStops(
      tour.id,
      tour.stops.filter((s) => s.id !== stopId)
    );
  };

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Top Breadcrumb + Actions matching Image 6 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[18px] sm:text-[20px] font-medium text-[#5B6073]">Tours</span>
          <span className="text-[#8A8E9E]">/</span>
          <select
            value={tour.id}
            onChange={(e) => setSelectedTourId(e.target.value)}
            aria-label="Seleccionar tour"
            className="font-display font-bold text-[18px] sm:text-[20px] text-[#14172B] bg-transparent focus:outline-none cursor-pointer pr-2"
          >
            {state.tours.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#008F63] text-[12px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            {tour.status}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt,.doc,.docx"
            className="hidden"
            onChange={handleSimulatePdf}
          />
          <button
            type="button"
            onClick={handleSimulatePdf}
            disabled={aiParsing}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#EAE8E3] hover:border-[#4648E5]/50 text-[13.5px] font-semibold text-[#14172B] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-[#4648E5]" />
            <span>{aiParsing ? 'Ordenando PDF…' : 'Subir PDF con IA'}</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4648E5] hover:bg-[#3739C8] text-white text-[13.5px] font-semibold shadow-[0_4px_12px_rgba(70,72,229,0.24)] transition-colors cursor-pointer whitespace-nowrap"
          >
            {savedNotice ? (
              <>
                <Check className="w-4 h-4" />
                <span>Guardado</span>
              </>
            ) : (
              <span>Guardar</span>
            )}
          </button>
        </div>
      </div>

      {/* Main Split Layout matching Image 6 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Editor */}
        <div className="xl:col-span-7 space-y-5">
          {/* Sub-tabs */}
          <div className="flex items-center gap-6 border-b border-[#EAE8E3] overflow-x-auto">
            {(['Detalles', 'Itinerario', 'Inclusiones', 'Dudas IA'] as const).map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 text-[14px] font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#4648E5] text-[#14172B]'
                      : 'border-transparent text-[#5B6073] hover:text-[#14172B]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {activeTab === 'Itinerario' && (
            <div className="space-y-4">
              {/* Soft Indigo AI PDF Banner */}
              <div className="rounded-2xl bg-[#EEF2FF] border border-[#D8DFFA] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#1E2448]">
                  <Sparkles className="w-4 h-4 text-[#4648E5] shrink-0" />
                  <span>Sube tu PDF o pega tu itinerario y lo ordenamos por horarios</span>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-1.5 rounded-xl bg-white border border-[#D8DFFA] text-[12.5px] font-semibold text-[#14172B] hover:border-[#4648E5] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Subir archivo
                </button>
              </div>

              {/* Timeline Cards */}
              <div className="relative space-y-3">
                {tour.stops.map((stop, idx) => (
                  <div
                    key={stop.id}
                    draggable
                    onDragStart={() => handleDragStart(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDrop(idx)}
                    className="relative bg-white border border-[#EAE8E3] rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-[0_2px_8px_rgba(20,23,43,0.03)] hover:border-[#D2CFC7] transition-all group"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <GripVertical className="w-4 h-4 text-[#B4B7C5] shrink-0 cursor-grab" />
                      <span className="px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-[#EAE8E3] text-[13px] font-bold text-[#14172B] tabular-nums shrink-0">
                        {stop.time}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-display font-bold text-[15px] text-[#14172B] truncate">
                          {stop.title}
                        </p>
                        <p className="text-[12.5px] text-[#5B6073] truncate">{stop.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex flex-col gap-0.5 opacity-80 group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => moveStop(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Subir parada"
                          className="p-0.5 rounded hover:bg-[#FAF9F6] text-[#5B6073] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveStop(idx, 1)}
                          disabled={idx === tour.stops.length - 1}
                          aria-label="Bajar parada"
                          className="p-0.5 rounded hover:bg-[#FAF9F6] text-[#5B6073] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {tour.stops.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleDeleteStop(stop.id)}
                          aria-label="Eliminar parada"
                          className="p-1.5 rounded-lg text-[#8A8E9E] hover:text-[#F23F5E] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <img
                        src={stop.image}
                        alt={stop.title}
                        referrerPolicy="no-referrer"
                        className="w-16 h-11 rounded-xl object-cover border border-[#EAE8E3] shrink-0"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Stop Form / Button */}
              {addingStop ? (
                <form
                  onSubmit={handleAddStop}
                  className="bg-white border border-[#4648E5]/40 rounded-2xl p-4 space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      placeholder="17:45"
                      className="px-3 py-2 rounded-xl border border-[#EAE8E3] text-[13.5px] tabular-nums"
                    />
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Nombre de parada"
                      className="sm:col-span-2 px-3 py-2 rounded-xl border border-[#EAE8E3] text-[13.5px]"
                    />
                  </div>
                  <input
                    type="text"
                    value={newSub}
                    onChange={(e) => setNewSub(e.target.value)}
                    placeholder="Detalle corto (ej. Retorno a Plaza Regocijo)"
                    className="w-full px-3 py-2 rounded-xl border border-[#EAE8E3] text-[13.5px]"
                  />
                  <div className="flex items-center gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setAddingStop(false)}
                      className="px-3.5 py-1.5 rounded-xl border border-[#EAE8E3] text-[13px] font-semibold text-[#5B6073] cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-xl bg-[#4648E5] text-white text-[13px] font-semibold cursor-pointer"
                    >
                      Añadir parada
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setAddingStop(true)}
                  className="w-full py-3.5 rounded-2xl border border-dashed border-[#D6D3CB] hover:border-[#4648E5] hover:bg-white text-[14px] font-semibold text-[#14172B] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Agregar parada</span>
                </button>
              )}
            </div>
          )}

          {activeTab === 'Detalles' && (
            <div className="bg-white border border-[#EAE8E3] rounded-2xl p-5 space-y-4">
              <div>
                <label className="block text-[13px] font-semibold text-[#14172B] mb-1.5">
                  Descripción pública (WhatsApp)
                </label>
                <textarea
                  rows={3}
                  value={tour.description}
                  onChange={(e) => updateTour(tour.id, { description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] focus:bg-white focus:border-[#4648E5] focus:outline-none text-[14px]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-semibold text-[#14172B] mb-1.5">
                    Duración total
                  </label>
                  <input
                    type="text"
                    value={tour.duration}
                    onChange={(e) => updateTour(tour.id, { duration: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-[#14172B] mb-1.5">
                    Ventana de recojo
                  </label>
                  <input
                    type="text"
                    value={tour.pickupWindow}
                    onChange={(e) => updateTour(tour.id, { pickupWindow: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] text-[14px]"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Inclusiones' && (
            <div className="bg-white border border-[#EAE8E3] rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-display font-bold text-[15px] text-[#008F63] mb-3">
                  Incluye
                </h3>
                <ul className="space-y-2 text-[13.5px] text-[#14172B]">
                  {tour.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#008F63] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display font-bold text-[15px] text-[#5B6073] mb-3">
                  No incluye
                </h3>
                <ul className="space-y-2 text-[13.5px] text-[#5B6073]">
                  {tour.exclusions.map((exc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#8A8E9E]">•</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'Dudas IA' && (
            <div className="space-y-3">
              {tour.faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-white border border-[#EAE8E3] rounded-2xl p-4 space-y-1.5"
                >
                  <p className="font-display font-bold text-[14.5px] text-[#14172B]">
                    {faq.question}
                  </p>
                  <p className="text-[13.5px] text-[#5B6073] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Live WhatsApp Phone Preview matching Image 6 */}
        <div className="xl:col-span-5 flex flex-col items-center">
          <p className="text-[13px] font-medium text-[#5B6073] mb-3">
            Vista previa del turista (WhatsApp)
          </p>

          <div className="w-full max-w-[310px] rounded-[38px] bg-[#14172B] p-2.5 shadow-[0_22px_48px_rgba(20,23,43,0.16)]">
            <div className="rounded-[30px] overflow-hidden bg-[#EFEAE2] flex flex-col">
              {/* Top status */}
              <div className="bg-white px-5 pt-2.5 pb-1 flex items-center justify-between text-[10.5px] font-semibold text-[#14172B]">
                <span className="tabular-nums">9:41</span>
                <div className="w-16 h-3.5 bg-[#14172B] rounded-full" />
                <span>5G</span>
              </div>

              {/* WA Header */}
              <div className="bg-white px-3 py-2 border-b border-[#EAE8E3] flex items-center justify-between">
                <div className="flex items-center gap-1.5 min-w-0">
                  <ChevronLeft className="w-4 h-4 text-[#4648E5] shrink-0" />
                  <img
                    src="/images/avatar-carmen.jpg"
                    alt="Agencia Carmen"
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold text-[#14172B] truncate">
                      Agencia Carmen · Altoque AI
                    </p>
                    <p className="text-[10px] text-[#008F63] font-medium">● en línea</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[#4648E5] shrink-0">
                  <Video className="w-3.5 h-3.5" />
                  <Phone className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Message Card */}
              <div className="p-3">
                <div className="bg-white rounded-2xl overflow-hidden border border-[#EAE8E3] shadow-sm">
                  <img
                    src={tour.heroImage}
                    alt={tour.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-28 object-cover"
                  />
                  <div className="p-3">
                    <p className="font-display font-bold text-[13.5px] text-[#14172B] tabular-nums">
                      {tour.name} · S/ {tour.pvp}
                    </p>
                    <ul className="mt-2 space-y-1 text-[11px] text-[#2F3347]">
                      {tour.stops.map((s) => (
                        <li key={s.id} className="truncate tabular-nums">
                          • {s.time} · {s.title}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 pt-2.5 border-t border-[#F1EFEA] text-center">
                      <span className="text-[12.5px] font-semibold text-[#4648E5]">
                        Reservar 2 cupos
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#008F63] text-[12px] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verificado: sin tarifas netas expuestas</span>
          </div>
        </div>
      </div>
    </div>
  );
};

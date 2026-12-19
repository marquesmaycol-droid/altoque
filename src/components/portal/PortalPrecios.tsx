import React, { useState } from 'react';
import { Clock, Eye, EyeOff, Lock, Pencil, Plus, X } from 'lucide-react';
import { calculateMargin, useAltoque } from '../../store/altoqueStore';
import { TariffCategory, TourItem } from '../../types/altoque';

export const PortalPrecios: React.FC = () => {
  const { state, togglePrivateMode, updateTourPricing, addTariffRule } = useAltoque();
  const [activeTab, setActiveTab] = useState<TariffCategory>('Tarifa general');
  const [revealedIds, setRevealedIds] = useState<string[]>(['valle-sagrado']);
  const [editingTour, setEditingTour] = useState<TourItem | null>(null);
  const [editPvp, setEditPvp] = useState('');
  const [editNet, setEditNet] = useState('');
  const [editFloor, setEditFloor] = useState('');

  const [showNewRule, setShowNewRule] = useState(false);
  const [ruleLabel, setRuleLabel] = useState('');
  const [ruleTourId, setRuleTourId] = useState(state.tours[0].id);
  const [rulePvp, setRulePvp] = useState('260');
  const [ruleNet, setRuleNet] = useState('190');
  const [ruleFloor, setRuleFloor] = useState('235');

  const [showHistory, setShowHistory] = useState(false);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isRowVisible = (id: string) => {
    if (!state.privateMode) return true;
    return revealedIds.includes(id);
  };

  const openEditModal = (t: TourItem) => {
    setEditingTour(t);
    setEditPvp(String(t.pvp));
    setEditNet(String(t.netCost));
    setEditFloor(String(t.floorPrice));
  };

  const saveEditModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTour) return;
    updateTourPricing(
      editingTour.id,
      Number(editPvp) || editingTour.pvp,
      Number(editNet) || editingTour.netCost,
      Number(editFloor) || editingTour.floorPrice
    );
    setEditingTour(null);
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    const targetTour = state.tours.find((t) => t.id === ruleTourId) ?? state.tours[0];
    const cat: TariffCategory = activeTab === 'Tarifa general' ? 'Nacional / Extranjero' : activeTab;
    addTariffRule({
      category: cat,
      tourId: targetTour.id,
      tourName: targetTour.name,
      label: ruleLabel.trim() || 'Regla personalizada',
      pvp: Number(rulePvp) || 260,
      netCost: Number(ruleNet) || 190,
      floorPrice: Number(ruleFloor) || 235,
    });
    setRuleLabel('');
    setShowNewRule(false);
    setActiveTab(cat);
  };

  const rulesForTab = state.tariffRules.filter((r) => r.category === activeTab);

  return (
    <div className="space-y-6">
      {/* Header matching Image 7 */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display font-extrabold text-[26px] sm:text-[30px] tracking-[-0.02em] text-[#14172B]">
            Precios confidenciales
          </h1>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2F0EB] border border-[#E4E1D9] text-[12px] font-medium text-[#5B6073]">
            <Lock className="w-3.5 h-3.5" />
            Solo visible para ti · Ley 29733
          </span>
        </div>

        {/* Private Mode Toggle Pill */}
        <button
          type="button"
          onClick={togglePrivateMode}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white border border-[#EAE8E3] shadow-xs cursor-pointer"
        >
          <EyeOff className="w-4 h-4 text-[#5B6073]" />
          <span className="text-[13.5px] font-semibold text-[#14172B]">
            Modo privado activo
          </span>
          <span
            className={`w-10 h-6 rounded-full p-0.5 transition-colors flex items-center ${
              state.privateMode ? 'bg-[#008F63] justify-end' : 'bg-[#D1D5DB] justify-start'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
          </span>
        </button>
      </div>

      {/* Category Tabs + Nueva regla */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE8E3]">
        <div className="w-full sm:w-auto flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar pr-2">
          {(['Tarifa general', 'Nacional / Extranjero', 'Privado', 'Temporada'] as TariffCategory[]).map(
            (tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 text-[14px] font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#14172B] text-[#14172B]'
                      : 'border-transparent text-[#5B6073] hover:text-[#14172B]'
                  }`}
                >
                  {tab}
                </button>
              );
            }
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowNewRule(true)}
          className="mb-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#EAE8E3] hover:border-[#4648E5]/50 text-[13px] font-semibold text-[#14172B] cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Nueva regla</span>
        </button>
      </div>

      {/* Vault Card matching Image 7 */}
      <div className="bg-white border border-[#EAE8E3] rounded-3xl overflow-hidden shadow-[0_6px_24px_rgba(20,23,43,0.03)]">
        <div className="px-6 py-4 border-b border-[#F1EFEA] flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display font-bold text-[16.5px] text-[#14172B]">
            Bóveda de tarifas de operador
          </h2>

          {/* Margin Legend */}
          <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-medium text-[#5B6073]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#94A3B8]" />
              Costo neto
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
              Tu ganancia
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4648E5]" />
              Altoque ({state.agency.plan === 'simbiotico' ? '20%' : '5%'})
            </span>
          </div>
        </div>

        {/* Mobile Cards (< md) */}
        <div className="md:hidden divide-y divide-[#F1EFEA]">
          {activeTab === 'Tarifa general'
            ? state.tours.map((t) => {
                const visible = isRowVisible(t.id);
                const { altoqueFee, agencyGain } = calculateMargin(
                  t.pvp,
                  t.netCost,
                  state.agency.plan
                );
                const netPct = Math.round((t.netCost / t.pvp) * 100);
                const gainPct = Math.round((agencyGain / t.pvp) * 100);
                const feePct = Math.max(3, 100 - netPct - gainPct);

                return (
                  <div key={t.id} className="p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={t.image}
                          alt={t.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-full object-cover border border-[#EAE8E3] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-display font-bold text-[14.5px] text-[#14172B] truncate">
                            {t.name}
                          </p>
                          <p className="text-[12px] text-[#5B6073] truncate">{t.subtitle}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => openEditModal(t)}
                        aria-label={`Editar tarifas de ${t.name}`}
                        className="w-9 h-9 rounded-full bg-[#FAF9F6] border border-[#EAE8E3] flex items-center justify-center text-[#5B6073] hover:text-[#4648E5] shrink-0 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[12.5px]">
                      <div className="rounded-xl bg-[#FAF9F6] px-3 py-2">
                        <p className="text-[#6B7083] text-[11px]">PVP público</p>
                        <p className="font-bold text-[#14172B] tabular-nums">
                          S/ {t.pvp.toLocaleString('es-PE')}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#ECFDF5] px-3 py-2">
                        <p className="text-[#008F63] text-[11px]">Tu ganancia</p>
                        <p className="font-bold text-[#008F63] tabular-nums">
                          S/ {agencyGain.toLocaleString('es-PE')}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#FAF9F6] px-3 py-2 flex items-center justify-between gap-1">
                        <div>
                          <p className="text-[#6B7083] text-[11px]">Costo neto</p>
                          <p className="font-semibold text-[#14172B] tabular-nums">
                            {visible ? `S/ ${t.netCost.toLocaleString('es-PE')}` : '••••'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleReveal(t.id)}
                          aria-label={`Mostrar u ocultar costo neto de ${t.name}`}
                          className="p-1.5 text-[#6B7083] hover:text-[#14172B] cursor-pointer"
                        >
                          {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                      </div>
                      <div className="rounded-xl bg-[#FAF9F6] px-3 py-2">
                        <p className="text-[#6B7083] text-[11px]">Piso mínimo</p>
                        <p className="font-semibold text-[#14172B] tabular-nums">
                          {visible ? `S/ ${t.floorPrice.toLocaleString('es-PE')}` : '••••'}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`h-2.5 w-full rounded-full overflow-hidden flex gap-0.5 ${
                        visible ? 'opacity-100' : 'opacity-65'
                      }`}
                      title={`Costo S/ ${t.netCost} · Tu ganancia S/ ${agencyGain} · Altoque S/ ${altoqueFee}`}
                    >
                      <div className="h-full bg-[#94A3B8] rounded-l-full" style={{ width: `${netPct}%` }} />
                      <div className="h-full bg-[#10B981]" style={{ width: `${gainPct}%` }} />
                      <div className="h-full bg-[#4648E5] rounded-r-full" style={{ width: `${feePct}%` }} />
                    </div>
                  </div>
                );
              })
            : rulesForTab.map((rule) => {
                const visible = isRowVisible(rule.id);
                const { agencyGain } = calculateMargin(rule.pvp, rule.netCost, state.agency.plan);
                return (
                  <div key={rule.id} className="p-4 space-y-2.5">
                    <div>
                      <p className="font-display font-bold text-[14.5px] text-[#14172B]">
                        {rule.label}
                      </p>
                      <p className="text-[12px] text-[#5B6073]">{rule.tourName}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[12.5px]">
                      <div className="rounded-xl bg-[#FAF9F6] px-3 py-2">
                        <p className="text-[#6B7083] text-[11px]">PVP público</p>
                        <p className="font-bold text-[#14172B] tabular-nums">
                          S/ {rule.pvp.toLocaleString('es-PE')}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#ECFDF5] px-3 py-2">
                        <p className="text-[#008F63] text-[11px]">Tu ganancia</p>
                        <p className="font-bold text-[#008F63] tabular-nums">
                          S/ {agencyGain.toLocaleString('es-PE')}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#FAF9F6] px-3 py-2 flex items-center justify-between gap-1">
                        <div>
                          <p className="text-[#6B7083] text-[11px]">Costo neto</p>
                          <p className="font-semibold text-[#14172B] tabular-nums">
                            {visible ? `S/ ${rule.netCost.toLocaleString('es-PE')}` : '••••'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleReveal(rule.id)}
                          aria-label={`Mostrar u ocultar costo neto de ${rule.label}`}
                          className="p-1.5 text-[#6B7083] hover:text-[#14172B] cursor-pointer"
                        >
                          {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                      </div>
                      <div className="rounded-xl bg-[#FAF9F6] px-3 py-2">
                        <p className="text-[#6B7083] text-[11px]">Piso mínimo</p>
                        <p className="font-semibold text-[#14172B] tabular-nums">
                          {visible ? `S/ ${rule.floorPrice}` : '••••'}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>

        {/* Desktop Table (>= md) */}
        <div className="hidden md:block overflow-x-auto">
          {activeTab === 'Tarifa general' ? (
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-[#F1EFEA] text-[12.5px] font-medium text-[#6B7083]">
                  <th className="py-3 pl-6 pr-3">Tour</th>
                  <th className="py-3 px-3 text-right">PVP público</th>
                  <th className="py-3 px-3 text-center">Costo neto</th>
                  <th className="py-3 px-3 text-center">Piso mínimo</th>
                  <th className="py-3 px-4">Desglose de margen</th>
                  <th className="py-3 pl-3 pr-6 text-right">Tu ganancia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1EFEA]">
                {state.tours.map((t) => {
                  const visible = isRowVisible(t.id);
                  const { altoqueFee, agencyGain } = calculateMargin(
                    t.pvp,
                    t.netCost,
                    state.agency.plan
                  );
                  const netPct = Math.round((t.netCost / t.pvp) * 100);
                  const gainPct = Math.round((agencyGain / t.pvp) * 100);
                  const feePct = Math.max(3, 100 - netPct - gainPct);

                  return (
                    <tr key={t.id} className="hover:bg-[#FAF9F6]/70 transition-colors">
                      <td className="py-4 pl-6 pr-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={t.image}
                            alt={t.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-full object-cover border border-[#EAE8E3] shrink-0"
                          />
                          <div>
                            <p className="font-display font-bold text-[14.5px] text-[#14172B]">
                              {t.name}
                            </p>
                            <p className="text-[12.5px] text-[#5B6073]">{t.subtitle}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-3 text-right font-semibold text-[14.5px] text-[#14172B] tabular-nums">
                        S/ {t.pvp.toLocaleString('es-PE')}
                      </td>

                      <td className="py-4 px-3 text-center">
                        <div className="inline-flex items-center gap-1.5">
                          {visible ? (
                            <span className="text-[14.5px] font-medium text-[#14172B] tabular-nums">
                              S/ {t.netCost.toLocaleString('es-PE')}
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-lg bg-[#F3F2EE] text-[#6B7083] text-[13px] tracking-widest select-none">
                              ••••
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleReveal(t.id)}
                            aria-label="Mostrar u ocultar costo neto"
                            className="p-1 text-[#6B7083] hover:text-[#14172B] cursor-pointer"
                          >
                            {visible ? (
                              <Eye className="w-4 h-4" />
                            ) : (
                              <EyeOff className="w-4 h-4" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(t)}
                            aria-label="Editar tarifas"
                            className="p-1 text-[#8A8E9E] hover:text-[#4648E5] cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                      <td className="py-4 px-3 text-center">
                        {visible ? (
                          <span className="text-[14.5px] font-medium text-[#14172B] tabular-nums">
                            S/ {t.floorPrice.toLocaleString('es-PE')}
                          </span>
                        ) : (
                          <span className="inline-block px-3 py-1 rounded-lg bg-[#F3F2EE] text-[#9CA0B0] text-[13px] tracking-widest blur-[1.5px] select-none">
                            ••••
                          </span>
                        )}
                      </td>

                      <td className="py-4 px-4 w-[210px]">
                        <div
                          className={`h-3 w-full rounded-full overflow-hidden flex gap-0.5 transition-opacity ${
                            visible ? 'opacity-100' : 'opacity-65'
                          }`}
                          title={`Costo S/ ${t.netCost} · Tu ganancia S/ ${agencyGain} · Altoque S/ ${altoqueFee}`}
                        >
                          <div
                            className="h-full bg-[#94A3B8] rounded-l-full"
                            style={{ width: `${netPct}%` }}
                          />
                          <div
                            className="h-full bg-[#10B981]"
                            style={{ width: `${gainPct}%` }}
                          />
                          <div
                            className="h-full bg-[#4648E5] rounded-r-full"
                            style={{ width: `${feePct}%` }}
                          />
                        </div>
                      </td>

                      <td className="py-4 pl-3 pr-6 text-right font-display font-bold text-[15px] text-[#008F63] tabular-nums">
                        S/ {agencyGain.toLocaleString('es-PE')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-[#F1EFEA] text-[12.5px] font-medium text-[#6B7083]">
                  <th className="py-3 pl-6 pr-3">Regla / Tour</th>
                  <th className="py-3 px-3 text-right">PVP público</th>
                  <th className="py-3 px-3 text-center">Costo neto</th>
                  <th className="py-3 px-3 text-center">Piso mínimo</th>
                  <th className="py-3 pl-3 pr-6 text-right">Tu ganancia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1EFEA]">
                {rulesForTab.map((rule) => {
                  const visible = isRowVisible(rule.id);
                  const { agencyGain } = calculateMargin(
                    rule.pvp,
                    rule.netCost,
                    state.agency.plan
                  );
                  return (
                    <tr key={rule.id} className="hover:bg-[#FAF9F6]/70">
                      <td className="py-4 pl-6 pr-3">
                        <p className="font-display font-bold text-[14.5px] text-[#14172B]">
                          {rule.label}
                        </p>
                        <p className="text-[12.5px] text-[#5B6073]">{rule.tourName}</p>
                      </td>
                      <td className="py-4 px-3 text-right font-semibold text-[#14172B] tabular-nums">
                        S/ {rule.pvp.toLocaleString('es-PE')}
                      </td>
                      <td className="py-4 px-3 text-center">
                        <div className="inline-flex items-center gap-1.5">
                          {visible ? (
                            <span className="tabular-nums text-[14px]">
                              S/ {rule.netCost.toLocaleString('es-PE')}
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-lg bg-[#F3F2EE] text-[#6B7083] text-[13px] tracking-widest">
                              ••••
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleReveal(rule.id)}
                            aria-label={`Mostrar u ocultar costo neto de ${rule.label}`}
                            className="p-1 text-[#6B7083] hover:text-[#14172B] cursor-pointer"
                          >
                            {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                          </button>
                        </div>
                      </td>
                      <td className="py-4 px-3 text-center tabular-nums">
                        {visible ? `S/ ${rule.floorPrice}` : '••••'}
                      </td>
                      <td className="py-4 pl-3 pr-6 text-right font-bold text-[#008F63] tabular-nums">
                        S/ {agencyGain.toLocaleString('es-PE')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Footer matching Image 7 */}
        <div className="px-6 py-3.5 border-t border-[#F1EFEA] bg-[#FAF9F6]/60 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#5B6073]">
          <div className="flex items-center gap-2">
            <span>
              Último cambio: {state.priceHistory[0]?.user ?? 'Carmen Rojas'} ·{' '}
              {state.priceHistory[0]?.timestamp ?? 'Hoy 10:14 a.m.'}
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setShowHistory(true)}
              className="inline-flex items-center gap-1 font-semibold text-[#14172B] hover:text-[#4648E5] cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Ver historial</span>
            </button>
          </div>
        </div>
      </div>

      {/* Edit Pricing Modal */}
      {editingTour && (
        <div className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[1px] flex items-center justify-center p-4">
          <form
            onSubmit={saveEditModal}
            className="bg-white border border-[#EAE8E3] rounded-3xl max-w-[400px] w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-[17px] text-[#14172B]">
                Editar tarifa · {editingTour.name}
              </h3>
              <button
                type="button"
                onClick={() => setEditingTour(null)}
                className="p-1 text-[#5B6073] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-[12.5px] font-semibold text-[#14172B] mb-1">
                  PVP público (S/)
                </label>
                <input
                  type="number"
                  value={editPvp}
                  onChange={(e) => setEditPvp(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EAE8E3] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#14172B] mb-1">
                  Costo neto confidencial (S/)
                </label>
                <input
                  type="number"
                  value={editNet}
                  onChange={(e) => setEditNet(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EAE8E3] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#14172B] mb-1">
                  Piso mínimo autorizado (S/)
                </label>
                <input
                  type="number"
                  value={editFloor}
                  onChange={(e) => setEditFloor(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EAE8E3] tabular-nums"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#4648E5] text-white font-semibold text-[14px] cursor-pointer"
            >
              Guardar en bóveda
            </button>
          </form>
        </div>
      )}

      {/* New Rule Modal */}
      {showNewRule && (
        <div className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[1px] flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateRule}
            className="bg-white border border-[#EAE8E3] rounded-3xl max-w-[420px] w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-[17px] text-[#14172B]">
                Nueva regla de tarifa
              </h3>
              <button
                type="button"
                onClick={() => setShowNewRule(false)}
                className="p-1 text-[#5B6073] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-[12.5px] font-semibold text-[#14172B] mb-1">
                  Tour
                </label>
                <select
                  value={ruleTourId}
                  onChange={(e) => setRuleTourId(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EAE8E3] bg-white"
                >
                  {state.tours.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#14172B] mb-1">
                  Nombre de la regla
                </label>
                <input
                  type="text"
                  value={ruleLabel}
                  onChange={(e) => setRuleLabel(e.target.value)}
                  placeholder="Ej. Tarifa grupo 4+ personas"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EAE8E3]"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11.5px] font-semibold mb-1">PVP</label>
                  <input
                    type="number"
                    value={rulePvp}
                    onChange={(e) => setRulePvp(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl border border-[#EAE8E3] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[11.5px] font-semibold mb-1">Neto</label>
                  <input
                    type="number"
                    value={ruleNet}
                    onChange={(e) => setRuleNet(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl border border-[#EAE8E3] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[11.5px] font-semibold mb-1">Piso</label>
                  <input
                    type="number"
                    value={ruleFloor}
                    onChange={(e) => setRuleFloor(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl border border-[#EAE8E3] tabular-nums"
                  />
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#4648E5] text-white font-semibold text-[14px] cursor-pointer"
            >
              Crear regla confidencial
            </button>
          </form>
        </div>
      )}

      {/* Price History Modal */}
      {showHistory && (
        <div className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white border border-[#EAE8E3] rounded-3xl max-w-[440px] w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-[17px] text-[#14172B]">
                Historial de bóveda
              </h3>
              <button
                type="button"
                onClick={() => setShowHistory(false)}
                className="p-1 text-[#5B6073] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {state.priceHistory.map((h) => (
                <div
                  key={h.id}
                  className="rounded-2xl bg-[#FAF9F6] border border-[#EAE8E3] p-3.5 text-[13px]"
                >
                  <p className="font-semibold text-[#14172B]">{h.detail}</p>
                  <p className="text-[11.5px] text-[#5B6073] mt-1">
                    {h.user} · {h.timestamp}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

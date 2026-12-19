import React, { useState } from 'react';
import { Check, MessageCircle, RotateCcw, ShieldCheck } from 'lucide-react';
import { useAltoque } from '../../store/altoqueStore';

export const PortalCuenta: React.FC = () => {
  const { state, updateAgency, setPlan, setSeasonMode, resetDemoState } = useAltoque();
  const { agency } = state;
  const [resetDone, setResetDone] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [razonSocial, setRazonSocial] = useState(agency.razonSocial);
  const [propietaria, setPropietaria] = useState(agency.propietaria);
  const [whatsapp, setWhatsapp] = useState(agency.whatsapp);

  const initials = (agency.razonSocial || 'AT')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateAgency({
      razonSocial: razonSocial.trim() || agency.razonSocial,
      propietaria: propietaria.trim() || agency.propietaria,
      whatsapp: whatsapp.trim() || agency.whatsapp,
    });
    setEditingProfile(false);
  };

  const handleReset = () => {
    resetDemoState();
    setResetDone(true);
    setTimeout(() => setResetDone(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-[840px]">
      <div>
        <h1 className="font-display font-extrabold text-[26px] sm:text-[30px] tracking-[-0.02em] text-[#14172B]">
          Cuenta y Plan
        </h1>
        <p className="text-[14px] text-[#5B6073]">
          Administra los datos de tu agencia, plan activo y conexión de WhatsApp Business.
        </p>
      </div>

      {/* Agency Identity Card */}
      <div className="bg-white border border-[#EAE8E3] rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-[#4648E5] text-white font-display font-bold text-[16px] flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div>
              <h2 className="font-display font-bold text-[18px] text-[#14172B]">
                {agency.razonSocial}
              </h2>
              <p className="text-[13px] text-[#5B6073] tabular-nums">
                RUC {agency.ruc} · {agency.propietaria} (DNI {agency.dni})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#008F63] text-[12.5px] font-semibold">
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp conectado ({agency.whatsapp})
            </span>
            <button
              type="button"
              onClick={() => {
                setRazonSocial(agency.razonSocial);
                setPropietaria(agency.propietaria);
                setWhatsapp(agency.whatsapp);
                setEditingProfile((v) => !v);
              }}
              className="px-3 py-1.5 rounded-full border border-[#EAE8E3] bg-[#FAF9F6] hover:bg-white text-[12.5px] font-semibold text-[#14172B] cursor-pointer"
            >
              {editingProfile ? 'Cancelar' : 'Editar datos'}
            </button>
          </div>
        </div>

        {editingProfile && (
          <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#F1EFEA]">
            <input
              type="text"
              value={razonSocial}
              onChange={(e) => setRazonSocial(e.target.value)}
              placeholder="Razón social"
              className="px-3 py-2 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] text-[13.5px]"
            />
            <input
              type="text"
              value={propietaria}
              onChange={(e) => setPropietaria(e.target.value)}
              placeholder="Representante"
              className="px-3 py-2 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] text-[13.5px]"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="WhatsApp"
                className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] text-[13.5px]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#4648E5] text-white text-[13px] font-semibold cursor-pointer shrink-0"
              >
                Guardar
              </button>
            </div>
          </form>
        )}

        <div className="pt-3 border-t border-[#F1EFEA] flex items-center gap-2 text-[13px] text-[#008F63] font-medium">
          <ShieldCheck className="w-4 h-4" />
          <span>Contrato digital y anexo de confidencialidad Ley 29733 firmados.</span>
        </div>
      </div>

      {/* Plan Switcher */}
      <div className="bg-white border border-[#EAE8E3] rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display font-bold text-[17px] text-[#14172B]">Plan activo</h3>
            <p className="text-[13.5px] text-[#5B6073]">
              El cambio se refleja en tiempo real en el cálculo de tu bóveda de precios.
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-full bg-[#ECEAE4]">
            <button
              type="button"
              onClick={() => setSeasonMode('alta')}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold cursor-pointer ${
                agency.seasonMode === 'alta' ? 'bg-white text-[#14172B] shadow-xs' : 'text-[#5B6073]'
              }`}
            >
              Temporada alta
            </button>
            <button
              type="button"
              onClick={() => setSeasonMode('baja')}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold cursor-pointer ${
                agency.seasonMode === 'baja' ? 'bg-white text-[#14172B] shadow-xs' : 'text-[#5B6073]'
              }`}
            >
              Temporada baja · S/ 0
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setPlan('simbiotico')}
            className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
              agency.plan === 'simbiotico'
                ? 'border-[#4648E5] bg-[#EEF2FF]/40'
                : 'border-[#EAE8E3] bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-display font-bold text-[15.5px] text-[#14172B]">
                Simbiótico
              </span>
              {agency.plan === 'simbiotico' && <Check className="w-4 h-4 text-[#4648E5]" />}
            </div>
            <p className="text-[13.5px] text-[#5B6073]">S/ 0 / mes + 20% por reserva cerrada</p>
          </button>

          <button
            type="button"
            onClick={() => setPlan('escala_mixto')}
            className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
              agency.plan === 'escala_mixto'
                ? 'border-[#4648E5] bg-[#EEF2FF]/40'
                : 'border-[#EAE8E3] bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-display font-bold text-[15.5px] text-[#14172B]">
                Escala Mixto
              </span>
              {agency.plan === 'escala_mixto' && <Check className="w-4 h-4 text-[#4648E5]" />}
            </div>
            <p className="text-[13.5px] text-[#5B6073]">
              {agency.seasonMode === 'baja' ? 'Pausado S/ 0 / mes' : 'S/ 199 / mes'} + 5% por reserva cerrada
            </p>
          </button>
        </div>
      </div>

      {/* Reset Demo */}
      <div className="bg-white border border-[#EAE8E3] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-display font-bold text-[15px] text-[#14172B]">
            Restaurar datos semilla de la demo
          </p>
          <p className="text-[13px] text-[#5B6073]">
            Vuelve cupos, tarifas e itinerarios a los valores iniciales de Carmen Tours Cusco.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#EAE8E3] hover:bg-[#FAF9F6] text-[13px] font-semibold text-[#14172B] cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{resetDone ? 'Datos restaurados' : 'Restaurar demo'}</span>
        </button>
      </div>
    </div>
  );
};

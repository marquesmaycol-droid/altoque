import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HowItWorksSectionProps {
  embedded?: boolean;
}

const STEPS = [
  {
    num: '1',
    title: 'Llegan de tu anuncio',
    desc: 'El turista toca tu botón y entra a tu WhatsApp.',
    accent: 'from-[#5B5DF0] to-[#4648E5]',
    glow: 'shadow-[0_10px_24px_rgba(70,72,229,0.24)]',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-8 h-8 anim-float" fill="none" aria-hidden="true">
        {/* Megaphone body */}
        <path
          d="M11 21.5C11 19.8 12.3 18.5 14 18.5H19L30.5 12.6C31.7 12 33 12.9 33 14.2V31.8C33 33.1 31.7 34 30.5 33.4L19 27.5H14C12.3 27.5 11 26.2 11 24.5V21.5Z"
          fill="white"
          fillOpacity="0.96"
        />
        <path
          d="M15.5 27.5L17.5 35.2C17.8 36.3 19 36.9 20.1 36.5C21 36.2 21.5 35.2 21.3 34.2L19.8 27.5H15.5Z"
          fill="#C7D2FE"
        />
        {/* Animated sound waves */}
        <path
          d="M36.5 18.5C38.3 20.5 38.3 25.5 36.5 27.5"
          stroke="#A5F3FC"
          strokeWidth="2.6"
          strokeLinecap="round"
          className="anim-wave"
        />
        <path
          d="M40 15.5C42.8 19 42.8 27 40 30.5"
          stroke="#67E8F9"
          strokeWidth="2.4"
          strokeLinecap="round"
          className="anim-wave"
          style={{ animationDelay: '0.35s' }}
        />
      </svg>
    ),
  },
  {
    num: '2',
    title: 'Ven cupos y precio real',
    desc: 'Responde en segundos según tu disponibilidad exacta.',
    accent: 'from-[#0EA5E9] to-[#2563EB]',
    glow: 'shadow-[0_10px_24px_rgba(37,99,235,0.22)]',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-8 h-8 anim-float" style={{ animationDelay: '0.2s' }} fill="none" aria-hidden="true">
        {/* Calendar / Stock card */}
        <rect x="9" y="12" width="28" height="25" rx="6" fill="white" fillOpacity="0.96" />
        <path d="M9 18C9 14.7 11.7 12 15 12H31C34.3 12 37 14.7 37 18V20H9V18Z" fill="#BAE6FD" />
        <rect x="15" y="9" width="3.5" height="6" rx="1.75" fill="#E0F2FE" />
        <rect x="27.5" y="9" width="3.5" height="6" rx="1.75" fill="#E0F2FE" />
        {/* Price & slot bars */}
        <rect x="14" y="24" width="12" height="3" rx="1.5" fill="#2563EB" />
        <rect x="14" y="29.5" width="8" height="2.8" rx="1.4" fill="#93C5FD" />
        {/* Live green pulse badge */}
        <circle cx="35.5" cy="33.5" r="7" fill="#10B981" stroke="#EFF6FF" strokeWidth="2" className="anim-check" />
        <path
          d="M32.8 33.5L34.7 35.3L38.3 31.7"
          stroke="white"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: '3',
    title: 'Resuelve sus dudas',
    desc: 'Aclara clima, altura, recojo y medios de pago 24/7.',
    accent: 'from-[#F59E0B] to-[#F43F5E]',
    glow: 'shadow-[0_10px_24px_rgba(244,63,94,0.22)]',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-8 h-8 anim-float" style={{ animationDelay: '0.4s' }} fill="none" aria-hidden="true">
        {/* Back chat bubble */}
        <rect x="18" y="10" width="21" height="15" rx="5" fill="#FDE68A" />
        {/* Front chat bubble */}
        <path
          d="M9 21C9 17.7 11.7 15 15 15H29C32.3 15 35 17.7 35 21V28C35 31.3 32.3 34 29 34H17L11 38.5V33.4C9.8 32.3 9 30.7 9 29V21Z"
          fill="white"
          fillOpacity="0.97"
        />
        <circle cx="17" cy="24.5" r="2" fill="#F43F5E" className="anim-wave" />
        <circle cx="22.5" cy="24.5" r="2" fill="#F59E0B" className="anim-wave" style={{ animationDelay: '0.2s' }} />
        <circle cx="28" cy="24.5" r="2" fill="#F43F5E" className="anim-wave" style={{ animationDelay: '0.4s' }} />
        {/* Twinkling AI sparkle */}
        <path
          d="M38 11L39.2 14L42.2 15.2L39.2 16.4L38 19.4L36.8 16.4L33.8 15.2L36.8 14L38 11Z"
          fill="#FEF08A"
          className="anim-sparkle"
        />
      </svg>
    ),
  },
  {
    num: '4',
    title: 'Cierra la reserva',
    desc: 'Emite el código al turista y descuenta tus cupos solo.',
    accent: 'from-[#10B981] to-[#059669]',
    glow: 'shadow-[0_10px_24px_rgba(16,185,129,0.25)]',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-8 h-8 anim-float" style={{ animationDelay: '0.6s' }} fill="none" aria-hidden="true">
        {/* Ticket / Reservation Card */}
        <rect x="9" y="13" width="30" height="23" rx="6" fill="white" fillOpacity="0.97" />
        <path d="M9 21H39" stroke="#D1FAE5" strokeWidth="2.5" strokeDasharray="3 3" />
        {/* Animated Check Seal */}
        <circle cx="24" cy="28.5" r="6.5" fill="#10B981" className="anim-check" />
        <path
          d="M21 28.5L23.2 30.7L27.2 26.5"
          stroke="white"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Celebration sparkles */}
        <path
          d="M38 8L39 10.6L41.6 11.6L39 12.6L38 15.2L37 12.6L34.4 11.6L37 10.6L38 8Z"
          fill="#A7F3D0"
          className="anim-sparkle"
        />
        <circle cx="13" cy="17" r="1.6" fill="#059669" />
        <rect x="17" y="15.8" width="12" height="2.4" rx="1.2" fill="#6EE7B7" />
      </svg>
    ),
  },
];

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ embedded = false }) => {
  const content = (
    <div className="max-w-[1160px] mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display font-extrabold text-[24px] sm:text-[28px] tracking-[-0.02em] text-[#14172B]">
            De tu anuncio a reserva confirmada
          </h2>
          <p className="text-[14.5px] text-[#5B6073] mt-0.5">
            Automatiza la venta en WhatsApp mientras mantienes el control de tus cupos y tarifas.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {STEPS.map((step, idx) => (
          <div
            key={step.num}
            className="group relative bg-white border border-[#EAE8E3] hover:border-[#D7D4CC] rounded-2xl p-5 shadow-[0_4px_18px_rgba(20,23,43,0.03)] hover:shadow-[0_10px_28px_rgba(20,23,43,0.07)] transition-all flex flex-col gap-3.5"
          >
            <div className="flex items-center justify-between">
              <div
                className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${step.accent} ${step.glow} flex items-center justify-center transition-transform duration-200 group-hover:scale-105`}
              >
                {step.renderIcon()}
              </div>

              <div className="flex items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-[#FAF9F6] border border-[#EAE8E3] text-[11.5px] font-bold text-[#5B6073] tabular-nums">
                  Paso {step.num}
                </span>
                {idx < STEPS.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-[#C7C9D3]" />
                )}
              </div>
            </div>

            <div>
              <h3 className="font-display font-bold text-[16px] text-[#14172B] leading-snug">
                {step.title}
              </h3>
              <p className="text-[13.5px] text-[#5B6073] mt-1 leading-snug">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section
      id="como-funciona"
      className="py-8 sm:py-11 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24"
    >
      {content}
    </section>
  );
};

import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AltoqueProvider } from './store/altoqueStore';
import { LandingNavbar, TopSpaceId } from './components/landing/LandingNavbar';
import { HeroSection } from './components/landing/HeroSection';
import { WhyAltoqueSection } from './components/landing/WhyAltoqueSection';
import { LandingFooter } from './components/landing/LandingFooter';
import { PortalTab } from './types/altoque';

const LiveExperienceSpace = lazy(() =>
  import('./components/landing/LiveExperienceSpace').then((m) => ({
    default: m.LiveExperienceSpace,
  })),
);
const PlansSection = lazy(() =>
  import('./components/landing/PlansSection').then((m) => ({ default: m.PlansSection })),
);
const TrustFaqSection = lazy(() =>
  import('./components/landing/TrustFaqFooter').then((m) => ({ default: m.TrustFaqSection })),
);
const OnboardingWizard = lazy(() =>
  import('./components/onboarding/OnboardingWizard').then((m) => ({
    default: m.OnboardingWizard,
  })),
);
const PortalShell = lazy(() =>
  import('./components/portal/PortalShell').then((m) => ({ default: m.PortalShell })),
);

type AppRoute =
  | {
      view: 'landing';
      space: TopSpaceId;
      whyTab: 'problema' | 'solucion';
      liveTab: 'whatsapp' | 'portal';
      scrollToFaq?: boolean;
      portalTab: PortalTab;
    }
  | { view: 'registro'; portalTab: PortalTab }
  | { view: 'app'; portalTab: PortalTab };

function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/registro') {
    return { view: 'registro', portalTab: 'hoy' };
  }

  if (clean.startsWith('/app')) {
    const sub = clean.replace('/app', '').replace('/', '') as PortalTab | '';
    const validTabs: PortalTab[] = ['hoy', 'reservas', 'tours', 'precios', 'cupos', 'cuenta'];
    const portalTab = validTabs.includes(sub as PortalTab) ? (sub as PortalTab) : 'hoy';
    return { view: 'app', portalTab };
  }

  if (clean === '/demo') {
    return {
      view: 'landing',
      space: 'demo',
      whyTab: 'problema',
      liveTab: 'whatsapp',
      portalTab: 'hoy',
    };
  }

  if (clean === '/portal') {
    return {
      view: 'landing',
      space: 'portal',
      whyTab: 'problema',
      liveTab: 'portal',
      portalTab: 'hoy',
    };
  }

  if (clean === '/planes' || clean === '/respaldo' || clean === '/confianza' || clean === '/faq') {
    return {
      view: 'landing',
      space: 'planes',
      whyTab: 'problema',
      liveTab: 'whatsapp',
      scrollToFaq: clean !== '/planes',
      portalTab: 'hoy',
    };
  }

  return {
    view: 'landing',
    space: 'inicio',
    whyTab: clean === '/como-funciona' ? 'solucion' : 'problema',
    liveTab: 'whatsapp',
    portalTab: 'hoy',
  };
}

function ViewFallback() {
  return (
    <div className="py-24 flex items-center justify-center">
      <div className="w-7 h-7 rounded-full border-2 border-[#4648E5] border-t-transparent animate-spin" />
    </div>
  );
}

const TITLES: Record<TopSpaceId | 'registro' | 'app', string> = {
  inicio: 'altoque — Ventas al instante para agencias de turismo',
  demo: 'Simulador WhatsApp · altoque',
  portal: 'Portal de agencia · altoque',
  planes: 'Planes y respaldo · altoque',
  registro: 'Activar mi agencia · altoque',
  app: 'Portal de agencia · altoque',
};

function AppRouter() {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const key = route.view === 'landing' ? route.space : route.view;
    document.title = TITLES[key];
  }, [route]);

  useEffect(() => {
    if (route.view === 'landing' && route.space === 'planes' && route.scrollToFaq) {
      const timer = setTimeout(() => {
        document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [route]);

  const navigate = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(parseRoute(path));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectPortalTab = (tab: PortalTab) => {
    const nextPath = tab === 'hoy' ? '/app' : `/app/${tab}`;
    navigate(nextPath);
  };

  if (route.view === 'registro') {
    return (
      <Suspense fallback={<ViewFallback />}>
        <OnboardingWizard onNavigate={navigate} />
      </Suspense>
    );
  }

  if (route.view === 'app') {
    return (
      <Suspense fallback={<ViewFallback />}>
        <PortalShell
          activeTab={route.portalTab}
          onSelectTab={handleSelectPortalTab}
          onNavigateHome={() => navigate('/')}
        />
      </Suspense>
    );
  }

  const renderSpace = () => {
    switch (route.space) {
      case 'inicio':
        return (
          <>
            <HeroSection onNavigate={navigate} onScrollToDemo={() => navigate('/demo')} />
            <WhyAltoqueSection initialTab={route.whyTab} onNavigate={navigate} />
          </>
        );
      case 'demo':
      case 'portal':
        return <LiveExperienceSpace activeTab={route.liveTab} onNavigate={navigate} />;
      case 'planes':
        return (
          <>
            <PlansSection onNavigate={navigate} />
            <TrustFaqSection onNavigate={navigate} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14172B]">
      <LandingNavbar activeSpace={route.space} onNavigate={navigate} />
      <main className="flex-1">
        <Suspense fallback={<ViewFallback />}>
          <AnimatePresence mode="wait">
            <motion.div
              key={route.space === 'portal' ? 'demo' : route.space}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderSpace()}
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>
      <LandingFooter onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <AltoqueProvider>
      <AppRouter />
    </AltoqueProvider>
  );
}

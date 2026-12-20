import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AltoqueProvider } from './store/altoqueStore';
import { LandingNavbar, TopSpaceId } from './components/landing/LandingNavbar';
import { HeroSection } from './components/landing/HeroSection';
import { HowItWorksSection } from './components/landing/HowItWorksSection';
import { SocialProofSection } from './components/landing/SocialProofSection';
import { LiveExperienceSpace } from './components/landing/LiveExperienceSpace';
import { PlansSection } from './components/landing/PlansSection';
import { TrustFaqSection } from './components/landing/TrustFaqFooter';
import { LandingFooter } from './components/landing/LandingFooter';
import { ScrollToTopButton } from './components/landing/ScrollToTopButton';
import { PortalTab } from './types/altoque';
import { VALIDATION_MODE, ValidationRole } from './components/validation/validationConfig';

const OnboardingWizard = lazy(() =>
  import('./components/onboarding/OnboardingWizard').then((m) => ({
    default: m.OnboardingWizard,
  })),
);
const ValidationSurvey = lazy(() =>
  import('./components/validation/ValidationSurvey').then((m) => ({
    default: m.ValidationSurvey,
  })),
);
const PortalShell = lazy(() =>
  import('./components/portal/PortalShell').then((m) => ({ default: m.PortalShell })),
);

type AppRoute =
  | {
      view: 'landing';
      space: TopSpaceId;
      liveTab: 'whatsapp' | 'portal';
      scrollToFaq?: boolean;
      portalTab: PortalTab;
    }
  | { view: 'registro'; portalTab: PortalTab }
  | { view: 'validacion'; role: ValidationRole | 'resultados'; portalTab: PortalTab }
  | { view: 'app'; portalTab: PortalTab };

function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/evaluar') {
    return { view: 'validacion', role: 'agencia', portalTab: 'hoy' };
  }

  if (clean === '/turistas') {
    return { view: 'validacion', role: 'turista', portalTab: 'hoy' };
  }

  if (clean === '/encuestas') {
    return { view: 'validacion', role: 'resultados', portalTab: 'hoy' };
  }

  if (clean === '/registro') {
    if (VALIDATION_MODE) {
      return { view: 'validacion', role: 'agencia', portalTab: 'hoy' };
    }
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
      liveTab: 'whatsapp',
      portalTab: 'hoy',
    };
  }

  if (clean === '/portal') {
    return {
      view: 'landing',
      space: 'portal',
      liveTab: 'portal',
      portalTab: 'hoy',
    };
  }

  if (clean === '/planes' || clean === '/respaldo' || clean === '/confianza' || clean === '/faq') {
    return {
      view: 'landing',
      space: 'planes',
      liveTab: 'whatsapp',
      scrollToFaq: clean !== '/planes',
      portalTab: 'hoy',
    };
  }

  return {
    view: 'landing',
    space: 'inicio',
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

const TITLES: Record<TopSpaceId | 'registro' | 'validacion' | 'app', string> = {
  inicio: 'altoque — Ventas al instante para agencias de turismo',
  demo: 'Simulador WhatsApp · altoque',
  portal: 'Demo · Portal de agencia · altoque',
  planes: 'Planes y respaldo · altoque',
  registro: 'Activar mi agencia · altoque',
  validacion: 'Validación y lista piloto · altoque',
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
    const [cleanPath, hash] = path.split('#');
    const targetPath = cleanPath || '/';
    const samePath = window.location.pathname === targetPath;

    if (!samePath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(parseRoute(targetPath));

    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }

    window.scrollTo({ top: 0, behavior: samePath ? 'smooth' : 'auto' });
  };

  const handleSelectPortalTab = (tab: PortalTab) => {
    const nextPath = tab === 'hoy' ? '/app' : `/app/${tab}`;
    navigate(nextPath);
  };

  if (route.view === 'validacion') {
    return (
      <Suspense fallback={<ViewFallback />}>
        <ValidationSurvey initialRole={route.role} onNavigate={navigate} />
      </Suspense>
    );
  }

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
            <HowItWorksSection />
            <SocialProofSection onNavigate={navigate} />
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
          <div key={route.space === 'portal' ? 'demo' : route.space} className="animate-view-enter">
            {renderSpace()}
          </div>
        </Suspense>
      </main>
      <LandingFooter onNavigate={navigate} />
      <ScrollToTopButton />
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

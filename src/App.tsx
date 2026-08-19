import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EasterEggModal } from './components/EasterEggModal';
import { HeroSection } from './sections/HeroSection';
import { InteractiveDashboard } from './sections/InteractiveDashboard';
import { FeaturesSection } from './sections/FeaturesSection';
import { HowItWorksSection } from './sections/HowItWorksSection';
import { SecuritySection } from './sections/SecuritySection';
import { FinalCTASection } from './sections/FinalCTASection';
import { INITIAL_SERVICES, INITIAL_METRICS, INITIAL_ALERTS } from './data/mockData';
import { InfrastructureAlert, ServiceItem, SystemMetric } from './types';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

export const App: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>(INITIAL_SERVICES);
  const [metrics] = useState<SystemMetric[]>(INITIAL_METRICS);
  const [alerts, setAlerts] = useState<InfrastructureAlert[]>(INITIAL_ALERTS);
  const [isEasterEggOpen, setIsEasterEggOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'warning' } | null>(null);

  const showToast = (text: string, type: 'success' | 'warning' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleExploreClick = () => {
    const el = document.getElementById('product-demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHowItWorksClick = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Interaction: Trigger a simulated incident alert
  const handleTriggerAlert = () => {
    const newAlert: InfrastructureAlert = {
      id: `alt-${Date.now().toString().slice(-3)}`,
      severity: 'warning',
      title: 'Simulated Network Latency Shift (+12ms)',
      service: 'k8s-ingress-controller (us-east-1)',
      timestamp: 'Just now',
      details: 'Synthetic telemetry packet test triggered by user session.',
    };

    setAlerts((prev) => [newAlert, ...prev]);

    // Also update service status temporarily
    setServices((prev) =>
      prev.map((s) =>
        s.id === 'srv-6' ? { ...s, status: 'warning', latencyMs: 38 } : s
      )
    );

    showToast('Simulated incident alert dispatched to live feed!', 'warning');
  };

  // Interaction: Acknowledge an alert
  const handleAcknowledgeAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((alt) => (alt.id === id ? { ...alt, severity: 'resolved' } : alt))
    );

    // Restore service state if resolved
    setServices((prev) =>
      prev.map((s) => (s.id === 'srv-6' ? { ...s, status: 'healthy', latencyMs: 18 } : s))
    );

    showToast('Alert acknowledged and marked resolved.', 'success');
  };

  // Interaction: Easter Egg pulse simulation
  const handleSimulatePulse = () => {
    setServices((prev) =>
      prev.map((svc) => ({
        ...svc,
        cpuUsage: Math.max(10, Math.min(95, svc.cpuUsage + Math.floor(Math.random() * 11) - 5)),
        latencyMs: Math.max(2, Math.min(80, svc.latencyMs + Math.floor(Math.random() * 5) - 2)),
      }))
    );
    showToast('Telemetry pulse sweep updated node metrics in real-time!', 'success');
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-2xl font-mono text-xs ${
              toastMessage.type === 'warning'
                ? 'bg-amber-950/90 border-amber-500/40 text-amber-200 shadow-amber-500/10'
                : 'bg-slate-900/90 border-cyan-500/40 text-cyan-200 shadow-cyan-500/10'
            }`}
          >
            {toastMessage.type === 'warning' ? (
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
            )}
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}

      {/* Navbar */}
      <Navbar
        onOpenEasterEgg={() => setIsEasterEggOpen(true)}
        onExploreClick={handleExploreClick}
      />

      {/* Main Content Sections */}
      <main id="main-content">
        <HeroSection
          services={services}
          onExploreClick={handleExploreClick}
          onHowItWorksClick={handleHowItWorksClick}
        />

        <InteractiveDashboard
          services={services}
          metrics={metrics}
          alerts={alerts}
          onTriggerAlert={handleTriggerAlert}
          onAcknowledgeAlert={handleAcknowledgeAlert}
        />

        <FeaturesSection />

        <HowItWorksSection />

        <SecuritySection />

        <FinalCTASection onExploreClick={handleExploreClick} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Easter Egg Modal */}
      <EasterEggModal
        isOpen={isEasterEggOpen}
        onClose={() => setIsEasterEggOpen(false)}
        onSimulateEvent={handleSimulatePulse}
      />
    </div>
  );
};

export default App;

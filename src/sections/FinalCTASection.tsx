import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '../components/Button';

interface FinalCTASectionProps {
  onExploreClick: () => void;
}

const MotionDiv = motion.div as any;

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ onExploreClick }) => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-grid-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        <MotionDiv
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-8 sm:p-14 rounded-3xl border border-cyan-500/30 cyan-glow space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-300 bg-cyan-950/80 border border-cyan-500/30">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>CloudPulse Workspace</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Make infrastructure <br className="hidden sm:inline" />
            <span className="cyan-gradient-text">easier to understand.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto font-normal">
            See your cloud environment from one focused workspace. Monitor system health, track latency metrics, and triage warnings effortlessly.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={onExploreClick}
              icon={<ArrowRight className="w-5 h-5" />}
              className="w-full sm:w-auto"
            >
              Explore Interactive Demo
            </Button>
          </div>

          <div className="pt-2 flex items-center justify-center gap-2 text-xs font-mono text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Interactive Demo Workspace • Read-Only Interface</span>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
};

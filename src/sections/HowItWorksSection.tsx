import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { HOW_IT_WORKS_STEPS } from '../data/mockData';

const MotionDiv = motion.div as any;

export const HowItWorksSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const sampleSnippets = [
    `# CloudPulse telemetry architecture - Connect

collector:
  mode: read-only

telemetry:
  metrics:
    cpu: enabled
    memory: enabled
    latency: enabled

transport:
  encrypted: planned

storage:
  application_payloads: not represented

status:
  frontend_demo: active`,

    `# CloudPulse telemetry architecture - Observe

mapping:
  node_discovery: automated
  monitored_services: 6
  regions: us-east-1, us-west-2, eu-central-1

health_signals:
  status_feed: sample_telemetry
  frequency: illustrative`,

    `# CloudPulse telemetry architecture - Respond

alert_triage:
  simulated_incident: warning
  service: auth-worker-cluster
  actionable_guidance: review_auto_scaling_policy

triage_state:
  acknowledge: available`,
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-slate-950/80 relative border-y border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Simple Setup"
          title="A simpler path to infrastructure visibility."
          subtitle="Three simple steps to transition from fragmented dashboards to unified cloud infrastructure visibility."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            {HOW_IT_WORKS_STEPS.map((stepItem, idx) => {
              const isActive = activeStep === idx;
              return (
                <MotionDiv
                  key={stepItem.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  onClick={() => setActiveStep(idx)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 border-cyan-500/50 cyan-glow'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm shrink-0 transition-colors ${
                        isActive
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {stepItem.step}
                    </div>

                    <div className="space-y-1.5 flex-1">
                      <h3 className={`text-base font-bold transition-colors ${isActive ? 'text-white' : 'text-slate-300'}`}>
                        {stepItem.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-normal">
                        {stepItem.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {stepItem.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </MotionDiv>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="glass-panel p-1 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden cyan-glow">
              <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono text-slate-300">
                    Architecture Concept — Demo
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>No Infrastructure Changes</span>
                </div>
              </div>

              <div className="p-4 sm:p-6 bg-slate-950 font-mono text-xs sm:text-sm text-cyan-300 overflow-x-auto leading-relaxed min-h-[220px]">
                <pre>{sampleSnippets[activeStep]}</pre>
              </div>

              <div className="px-4 py-3 bg-slate-900/90 border-t border-slate-800 text-xs text-slate-300 font-mono flex items-center justify-between">
                <span>{HOW_IT_WORKS_STEPS[activeStep].detail}</span>
                <span className="text-cyan-400 hidden sm:inline">Concept Demo Preview</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

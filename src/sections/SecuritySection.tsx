import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Key, Eye, FileCheck, Lock } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SECURITY_FEATURES } from '../data/mockData';

const MotionDiv = motion.div as any;

export const SecuritySection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye':
        return <Eye className="w-5 h-5 text-cyan-400" />;
      case 'Key':
        return <Key className="w-5 h-5 text-indigo-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      case 'FileCheck':
      default:
        return <FileCheck className="w-5 h-5 text-sky-400" />;
    }
  };

  return (
    <section id="security" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Security Principles"
          title="Designed with visibility and control in mind."
          subtitle="Your infrastructure metrics should never compromise system security. The demo is designed around a read-only monitoring workflow."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SECURITY_FEATURES.map((item, idx) => (
            <MotionDiv
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-slate-800 space-y-3 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                {getIcon(item.iconName)}
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </MotionDiv>
          ))}
        </div>

        {/* Telemetry Data Handling Concept Banner */}
        <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 shrink-0">
              <Lock className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Telemetry Data Handling — Concept</h4>
              <p className="text-xs text-slate-400 font-mono mt-0.5 max-w-xl">
                A production implementation would process only the telemetry required for infrastructure visibility and avoid unnecessary application payload storage.
              </p>
            </div>
          </div>
          <div className="text-xs font-mono text-cyan-300 bg-cyan-950/80 border border-cyan-500/30 px-3.5 py-2 rounded-xl shrink-0">
            No Infrastructure Changes
          </div>
        </div>
      </div>
    </section>
  );
};

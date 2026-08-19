import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowRight, ShieldCheck, Cpu, HardDrive, Layers } from 'lucide-react';
import { Button } from '../components/Button';
import { StatusBadge } from '../components/StatusBadge';
import type { ServiceItem } from '../types';

interface HeroSectionProps {
  services: ServiceItem[];
  onExploreClick: () => void;
  onHowItWorksClick: () => void;
}

const MotionDiv = motion.div as any;
const MotionH1 = motion.h1 as any;
const MotionP = motion.p as any;

export const HeroSection: React.FC<HeroSectionProps> = ({
  services,
  onExploreClick,
  onHowItWorksClick,
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const dashboardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.4 },
    },
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-grid-pattern">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[250px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MotionDiv
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto space-y-6"
        >
          <MotionDiv variants={itemVariants} className="inline-block">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-slate-900/90 border border-cyan-500/30 text-cyan-300 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Unified Cloud Infrastructure Visibility
            </span>
          </MotionDiv>

          <MotionH1
            variants={itemVariants}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15]"
          >
            Your cloud infrastructure, <br className="hidden sm:inline" />
            <span className="cyan-gradient-text">finally under control.</span>
          </MotionH1>

          <MotionP
            variants={itemVariants}
            className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal"
          >
            Monitor infrastructure health, understand resource usage, and catch problems before they become incidents — from one focused workspace.
          </MotionP>

          <MotionDiv
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={onExploreClick}
              icon={<ArrowRight className="w-5 h-5" />}
              className="w-full sm:w-auto"
            >
              Explore Interactive Demo
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onHowItWorksClick}
              className="w-full sm:w-auto"
            >
              See how it works
            </Button>
          </MotionDiv>

          <MotionDiv
            variants={itemVariants}
            className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-400"
          >
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Read-Only Telemetry Agent</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>Metric Health Signals</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Multi-Cloud Services View</span>
            </div>
          </MotionDiv>
        </MotionDiv>

        {/* HERO PRODUCT VISUALIZATION (Dashboard Mockup) */}
        <MotionDiv
          variants={dashboardVariants}
          initial="hidden"
          animate="visible"
          className="mt-12 sm:mt-16"
        >
          <div className="glass-panel p-2 sm:p-4 rounded-2xl shadow-2xl border border-slate-800/90 cyan-glow overflow-hidden relative">
            {/* Top Mac-style bar */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800/80 mb-3 bg-slate-950/60 rounded-t-xl">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-400 hidden sm:inline">
                  cloudpulse.demo/workspace/sample-cluster
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono text-cyan-300 flex items-center gap-1 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  INTERACTIVE DEMO
                </span>
                <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 hidden sm:inline">
                  Sample Telemetry • Read-Only Interface
                </span>
              </div>
            </div>

            {/* Mock Dashboard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 p-1 sm:p-2">
              {/* Overall Health Card */}
              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="font-medium">Infrastructure Health</span>
                    <Activity className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold font-mono text-white">98.7%</span>
                    <span className="text-xs text-emerald-400 font-mono font-medium">Optimal</span>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 mt-1">
                    Illustrative demo telemetry
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Monitored Nodes: 24</span>
                  <span className="text-slate-300">0 Critical</span>
                </div>
              </div>

              {/* Resource Metrics Mini Panel */}
              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="font-medium">Resource Utilization</span>
                  <Cpu className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className="text-slate-400">Avg CPU Usage</span>
                      <span className="text-cyan-300">42%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400 rounded-full" style={{ width: '42%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className="text-slate-400">Memory Allocation</span>
                      <span className="text-indigo-300">64%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-400 rounded-full" style={{ width: '64%' }} />
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] font-mono text-slate-400 flex justify-between">
                  <span>Throughput: 1.4 GB/s</span>
                  <span>Latency: 18.4ms</span>
                </div>
              </div>

              {/* Service Health List */}
              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 flex flex-col justify-between md:col-span-1">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="font-medium">Critical Services</span>
                  <HardDrive className="w-4 h-4 text-sky-400" />
                </div>
                <div className="space-y-2">
                  {services.slice(0, 3).map((svc) => (
                    <div
                      key={svc.id}
                      className="flex items-center justify-between text-xs py-1 px-2 rounded bg-slate-950/60 border border-slate-800/60"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className="font-mono text-slate-300 text-[11px] truncate">{svc.name}</span>
                      </div>
                      <StatusBadge status={svc.status} size="sm" />
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-[11px] font-mono text-slate-400 text-right">
                  +3 services monitored
                </div>
              </div>
            </div>

            {/* Bottom Dashboard Status Strip */}
            <div className="mt-3 px-3 py-2 bg-slate-950/80 rounded-xl border border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-slate-300">Interactive Demo Telemetry Active</span>
                <span className="text-slate-600">|</span>
                <span className="hidden sm:inline text-slate-400">Sample telemetry • No live cloud connected</span>
              </div>
              <button
                onClick={onExploreClick}
                className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Open Full Interactive Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
};

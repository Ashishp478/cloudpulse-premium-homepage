import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Layers,
  AlertTriangle,
  BarChart3,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Globe,
  Zap,
  RefreshCw,
  WifiOff,
  Inbox,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { StatusBadge } from '../components/StatusBadge';
import { MetricCard } from '../components/MetricCard';
import { Button } from '../components/Button';
import type { ServiceItem, SystemMetric, InfrastructureAlert, DashboardTabType } from '../types';

interface InteractiveDashboardProps {
  services: ServiceItem[];
  metrics: SystemMetric[];
  alerts: InfrastructureAlert[];
  onTriggerAlert: () => void;
  onAcknowledgeAlert: (id: string) => void;
}

const MotionDiv = motion.div as any;

export const InteractiveDashboard: React.FC<InteractiveDashboardProps> = ({
  services,
  metrics,
  alerts,
  onTriggerAlert,
  onAcknowledgeAlert,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTabType>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'healthy' | 'warning'>('all');
  
  // Interactive UI State Demonstration (Demo Feed / Empty / Error)
  const [demoState, setDemoState] = useState<'live' | 'empty' | 'error'>('live');

  const tabs = [
    { id: 'overview' as DashboardTabType, label: 'Overview', icon: Activity },
    { id: 'infrastructure' as DashboardTabType, label: 'Infrastructure Services', icon: Layers },
    { id: 'alerts' as DashboardTabType, label: `Alerts (${demoState === 'empty' ? 0 : alerts.length})`, icon: AlertTriangle },
    { id: 'metrics' as DashboardTabType, label: 'Resource Metrics', icon: BarChart3 },
  ];

  const filteredServices = services.filter((svc) => {
    const matchesSearch =
      svc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      svc.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      svc.region.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' ? true : svc.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <section id="product-demo" className="py-16 md:py-24 bg-slate-950/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Interactive Product Demo"
          title="Everything important, in one view."
          subtitle="CloudPulse brings infrastructure health, alerts, resource usage and service visibility into one focused, interactive workspace."
        />

        {/* MAIN DASHBOARD INTERFACE WRAPPER */}
        <div className="glass-panel rounded-2xl border border-slate-800 shadow-2xl overflow-hidden cyan-glow">
          {/* Dashboard Header Bar */}
          <div className="bg-slate-950/90 px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Activity className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  CloudPulse Interactive Demo Workspace
                  <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950/80 border border-cyan-500/30 px-2 py-0.5 rounded-full">
                    Environment: Demo
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400">Sample Telemetry • Read-Only Interface</div>
              </div>
            </div>

            {/* Controls & Demo State Toggles */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Frontend State Switcher */}
              <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-slate-800 text-[11px] font-mono">
                <button
                  onClick={() => setDemoState('live')}
                  className={`px-2 py-1 rounded transition-colors ${
                    demoState === 'live' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Show sample demo telemetry feed"
                >
                  Demo Feed
                </button>
                <button
                  onClick={() => setDemoState('empty')}
                  className={`px-2 py-1 rounded transition-colors ${
                    demoState === 'empty' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Simulate empty queue state"
                >
                  Empty Queue
                </button>
                <button
                  onClick={() => setDemoState('error')}
                  className={`px-2 py-1 rounded transition-colors ${
                    demoState === 'error' ? 'bg-rose-500/20 text-rose-300 font-semibold' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Simulate feed error state"
                >
                  Simulate Error
                </button>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={onTriggerAlert}
                icon={<Zap className="w-3.5 h-3.5 text-amber-400" />}
              >
                Simulate Incident
              </Button>
            </div>
          </div>

          {/* Tab Selection Bar with Animated Active Indicator */}
          <div className="bg-slate-900/80 px-4 pt-2 border-b border-slate-800/80 overflow-x-auto flex items-center justify-between gap-2 scrollbar-none">
            <div className="flex items-center gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded-t-lg ${
                      isActive ? 'text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span>{tab.label}</span>
                    {isActive && (
                      <MotionDiv
                        layoutId="activeTabIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400 shadow-[0_0_8px_#00f0ff]"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <span className="text-[11px] font-mono text-slate-400 hidden lg:inline-block pr-2">
              Illustrative demo telemetry
            </span>
          </div>

          {/* TAB CONTENT AREA */}
          <div className="p-4 sm:p-6 min-h-[420px] bg-slate-950/40">
            {/* SIMULATED ERROR STATE */}
            {demoState === 'error' ? (
              <div className="p-12 text-center space-y-4 max-w-md mx-auto my-8 bg-slate-900/80 rounded-2xl border border-rose-500/30">
                <div className="w-12 h-12 rounded-xl bg-rose-950/80 border border-rose-500/30 flex items-center justify-center text-rose-400 mx-auto">
                  <WifiOff className="w-6 h-6 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white">Telemetry Feed Disconnected (Demo Error)</h4>
                  <p className="text-xs text-slate-400 font-mono">
                    Failed to receive heartbeat stream. Demonstrating frontend fallback UI state.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setDemoState('live')}
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                >
                  Retry Connection
                </Button>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                {/* 1. OVERVIEW TAB */}
                {activeTab === 'overview' && (
                  <MotionDiv
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    {/* Top Metric Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {metrics.map((met) => (
                        <MetricCard key={met.id} metric={met} />
                      ))}
                    </div>

                    {/* Active Alert Banner if Warnings Exist */}
                    {demoState !== 'empty' && alerts.some((a) => a.severity === 'warning' || a.severity === 'critical') && (
                      <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                            <AlertTriangle className="w-5 h-5 animate-pulse" />
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-amber-200">
                              Simulated Incident: Elevated CPU on auth-worker-cluster
                            </h4>
                            <p className="text-xs text-amber-300/80 font-mono mt-0.5">
                              Recommended action: review auto-scaling policy. Monitored latency remains stable at 68ms.
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setActiveTab('alerts')}
                          className="shrink-0 text-xs"
                        >
                          View Alert Details
                        </Button>
                      </div>
                    )}

                    {/* Services Quick Snapshot Table */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-white flex items-center gap-2">
                          <Layers className="w-4 h-4 text-cyan-400" />
                          Monitored Infrastructure Fleet Summary
                        </h3>
                        <button
                          onClick={() => setActiveTab('infrastructure')}
                          className="text-xs font-mono text-cyan-400 hover:underline"
                        >
                          View All {services.length} Services →
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {services.map((svc) => (
                          <div
                            key={svc.id}
                            className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors"
                          >
                            <div className="space-y-1 truncate">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-mono font-bold text-white truncate">{svc.name}</span>
                                <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                                  {svc.category}
                                </span>
                              </div>
                              <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                                <span>Lat: {svc.latencyMs}ms</span>
                                <span>CPU: {svc.cpuUsage}%</span>
                                <span>Region: {svc.region}</span>
                              </div>
                            </div>
                            <StatusBadge status={svc.status} size="sm" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </MotionDiv>
                )}

                {/* 2. INFRASTRUCTURE SERVICES TAB */}
                {activeTab === 'infrastructure' && (
                  <MotionDiv
                    key="infrastructure"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    {/* Search and Filter Controls */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                      <div className="relative flex-1">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Filter by service name, category, region..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
                        />
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono">
                        <Filter className="w-3.5 h-3.5 text-slate-400 hidden sm:inline" />
                        <button
                          onClick={() => setStatusFilter('all')}
                          className={`px-2.5 py-1 rounded-lg transition-colors ${
                            statusFilter === 'all' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          All ({services.length})
                        </button>
                        <button
                          onClick={() => setStatusFilter('healthy')}
                          className={`px-2.5 py-1 rounded-lg transition-colors ${
                            statusFilter === 'healthy' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          Healthy ({services.filter((s) => s.status === 'healthy').length})
                        </button>
                        <button
                          onClick={() => setStatusFilter('warning')}
                          className={`px-2.5 py-1 rounded-lg transition-colors ${
                            statusFilter === 'warning' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          Warning ({services.filter((s) => s.status === 'warning').length})
                        </button>
                      </div>
                    </div>

                    {/* Services Detailed List/Table */}
                    <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60">
                      <table className="w-full text-left text-xs font-mono">
                        <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider border-b border-slate-800">
                          <tr>
                            <th className="py-3 px-4">Service & Node</th>
                            <th className="py-3 px-4">Type</th>
                            <th className="py-3 px-4">Region</th>
                            <th className="py-3 px-4">Latency</th>
                            <th className="py-3 px-4">CPU Usage</th>
                            <th className="py-3 px-4">Memory</th>
                            <th className="py-3 px-4 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/80">
                          {filteredServices.map((svc) => (
                            <tr key={svc.id} className="hover:bg-slate-900/90 transition-colors">
                              <td className="py-3 px-4 font-bold text-white">
                                {svc.name}
                              </td>
                              <td className="py-3 px-4">
                                <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px]">
                                  {svc.category}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-slate-400">
                                <span className="inline-flex items-center gap-1">
                                  <Globe className="w-3 h-3 text-cyan-400" />
                                  {svc.region}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-slate-300">{svc.latencyMs} ms</td>
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-2">
                                  <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                      className={`h-full rounded-full ${svc.cpuUsage > 80 ? 'bg-amber-400' : 'bg-cyan-400'}`}
                                      style={{ width: `${svc.cpuUsage}%` }}
                                    />
                                  </div>
                                  <span>{svc.cpuUsage}%</span>
                                </div>
                              </td>
                              <td className="py-3 px-4 text-slate-300">{svc.memoryUsage}%</td>
                              <td className="py-3 px-4 text-right">
                                <StatusBadge status={svc.status} size="sm" />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </MotionDiv>
                )}

                {/* 3. ALERTS TAB */}
                {activeTab === 'alerts' && (
                  <MotionDiv
                    key="alerts"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-white flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                        Infrastructure Alert Activity Feed
                      </h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={onTriggerAlert}
                        icon={<Zap className="w-3.5 h-3.5 text-amber-400" />}
                      >
                        Simulate Incident
                      </Button>
                    </div>

                    {demoState === 'empty' ? (
                      <div className="p-12 text-center space-y-3 bg-slate-900/60 rounded-xl border border-slate-800 max-w-md mx-auto my-4">
                        <Inbox className="w-8 h-8 text-slate-500 mx-auto" />
                        <h4 className="text-sm font-bold text-white">No Active Alerts in Queue</h4>
                        <p className="text-xs text-slate-400 font-mono">
                          Demonstrating empty alert state. Click "Simulate Incident" to dispatch a test alert.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {alerts.map((alt) => (
                          <div
                            key={alt.id}
                            className={`p-4 rounded-xl border transition-all ${
                              alt.severity === 'warning'
                                ? 'bg-amber-950/20 border-amber-500/30'
                                : alt.severity === 'critical'
                                ? 'bg-rose-950/20 border-rose-500/30'
                                : 'bg-slate-900/80 border-slate-800'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <StatusBadge status={alt.severity} size="sm" />
                                  <span className="text-sm font-bold text-white font-mono">{alt.title}</span>
                                </div>
                                <p className="text-xs text-slate-300 font-mono">{alt.details}</p>
                                <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400 pt-1">
                                  <span className="flex items-center gap-1">
                                    <Layers className="w-3 h-3 text-cyan-400" />
                                    {alt.service}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3 text-slate-400" />
                                    {alt.timestamp}
                                  </span>
                                </div>
                              </div>

                              {alt.severity !== 'resolved' && (
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  onClick={() => onAcknowledgeAlert(alt.id)}
                                  icon={<CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                                  className="shrink-0"
                                >
                                  Acknowledge
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </MotionDiv>
                )}

                {/* 4. RESOURCE METRICS TAB */}
                {activeTab === 'metrics' && (
                  <MotionDiv
                    key="metrics"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-white">Network Throughput (GB/s)</span>
                          <span className="text-[11px] font-mono text-cyan-400">Peak: 1.82 GB/s</span>
                        </div>
                        <div className="h-44 w-full relative flex items-end justify-between gap-1 pt-4 border-b border-slate-800">
                          {[40, 55, 48, 62, 75, 80, 70, 85, 90, 82, 88, 95, 78, 85].map((h, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                              <div
                                className="w-full bg-gradient-to-t from-cyan-500 to-sky-300 rounded-t transition-all duration-300"
                                style={{ height: `${h}%` }}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between text-[10px] font-mono text-slate-500">
                          <span>-12h</span>
                          <span>-6h</span>
                          <span>-1h</span>
                          <span>Now</span>
                        </div>
                      </div>

                      <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-white">Latency Distribution (p95 / p99)</span>
                          <span className="text-[11px] font-mono text-emerald-400">p95: 18.4ms</span>
                        </div>
                        <div className="h-44 w-full relative flex items-end justify-between gap-1 pt-4 border-b border-slate-800">
                          {[25, 22, 20, 24, 30, 28, 22, 19, 18, 21, 23, 19, 18, 17].map((h, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                              <div
                                className="w-full bg-gradient-to-t from-indigo-500 to-purple-400 rounded-t transition-all duration-300"
                                style={{ height: `${h * 3}%` }}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between text-[10px] font-mono text-slate-500">
                          <span>-12h</span>
                          <span>-6h</span>
                          <span>-1h</span>
                          <span>Now</span>
                        </div>
                      </div>
                    </div>
                  </MotionDiv>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

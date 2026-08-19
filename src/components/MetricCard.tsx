import React from 'react';
import { SystemMetric } from '../types';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  metric: SystemMetric;
  active?: boolean;
  onClick?: () => void;
}

export const MetricCard: React.FC<MetricCardProps> = ({ metric, active, onClick }) => {
  // Generate SVG sparkline path from numbers array
  const generateSparklinePath = (points: number[]) => {
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;
    const width = 120;
    const height = 36;
    
    return points
      .map((val, idx) => {
        const x = (idx / (points.length - 1)) * width;
        const y = height - ((val - min) / range) * (height - 8) - 4;
        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  };

  const sparklinePath = generateSparklinePath(metric.sparkline);

  return (
    <div
      onClick={onClick}
      className={`glass-panel glass-panel-hover p-4 rounded-xl cursor-pointer transition-all duration-300 ${
        active ? 'border-cyan-500/50 bg-slate-900/90 cyan-glow' : 'hover:border-slate-700'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-medium text-slate-400 truncate">{metric.label}</span>
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-mono font-medium px-1.5 py-0.5 rounded ${
            metric.isPositive
              ? 'text-emerald-400 bg-emerald-950/40 border border-emerald-500/20'
              : 'text-rose-400 bg-rose-950/40 border border-rose-500/20'
          }`}
        >
          {metric.isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {metric.change}
        </span>
      </div>

      <div className="flex items-end justify-between gap-4 mt-1">
        <span className="text-2xl font-bold font-mono tracking-tight text-white">{metric.value}</span>
        
        {/* SVG Sparkline */}
        <div className="w-24 h-9 shrink-0">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 120 36">
            <defs>
              <linearGradient id={`grad-${metric.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={metric.isPositive ? '#00F0FF' : '#FB7185'} stopOpacity="0.4" />
                <stop offset="100%" stopColor={metric.isPositive ? '#00F0FF' : '#FB7185'} stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path
              d={`${sparklinePath} L 120 36 L 0 36 Z`}
              fill={`url(#grad-${metric.id})`}
            />
            <path
              d={sparklinePath}
              fill="none"
              stroke={metric.isPositive ? '#00F0FF' : '#FB7185'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

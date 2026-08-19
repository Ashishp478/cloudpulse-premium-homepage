import React from 'react';
import { ServiceStatusType, AlertSeverityType } from '../types';

interface StatusBadgeProps {
  status: ServiceStatusType | AlertSeverityType;
  label?: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label, size = 'md' }) => {
  const getColors = () => {
    switch (status) {
      case 'healthy':
      case 'resolved':
        return {
          bg: 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400',
          dot: 'bg-emerald-400 shadow-emerald-400/50',
          text: label || (status === 'healthy' ? 'Healthy' : 'Resolved'),
        };
      case 'warning':
        return {
          bg: 'bg-amber-950/40 border-amber-500/30 text-amber-300',
          dot: 'bg-amber-400 shadow-amber-400/50',
          text: label || 'Warning',
        };
      case 'degraded':
      case 'critical':
        return {
          bg: 'bg-rose-950/40 border-rose-500/30 text-rose-400',
          dot: 'bg-rose-400 shadow-rose-400/50',
          text: label || (status === 'degraded' ? 'Degraded' : 'Critical'),
        };
      case 'info':
      default:
        return {
          bg: 'bg-sky-950/40 border-sky-500/30 text-sky-300',
          dot: 'bg-sky-400 shadow-sky-400/50',
          text: label || 'Informational',
        };
    }
  };

  const config = getColors();

  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs font-mono' : 'px-2.5 py-1 text-xs font-mono font-medium';

  return (
    <span className={`inline-flex items-center gap-1.5 border rounded-full ${config.bg} ${sizeClasses}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot} animate-pulse shrink-0`} />
      <span>{config.text}</span>
    </span>
  );
};

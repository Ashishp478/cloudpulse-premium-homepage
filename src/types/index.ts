export type ServiceStatusType = 'healthy' | 'warning' | 'degraded';
export type AlertSeverityType = 'critical' | 'warning' | 'info' | 'resolved';
export type DashboardTabType = 'overview' | 'infrastructure' | 'alerts' | 'metrics';

export interface ServiceItem {
  id: string;
  name: string;
  category: 'EC2' | 'RDS' | 'S3' | 'ECS' | 'Lambda' | 'K8s';
  status: ServiceStatusType;
  latencyMs: number;
  cpuUsage: number;
  memoryUsage: number;
  region: string;
  uptimePct: number;
}

export interface SystemMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  unit?: string;
  sparkline: number[];
}

export interface InfrastructureAlert {
  id: string;
  severity: AlertSeverityType;
  title: string;
  service: string;
  timestamp: string;
  details: string;
}

export interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Activity' | 'ShieldAlert' | 'Cpu' | 'Lock' | 'Layers' | 'Zap';
  badge?: string;
  highlights: string[];
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
  detail: string;
  tags: string[];
}

export interface SecurityFeature {
  title: string;
  description: string;
  iconName: 'ShieldCheck' | 'Key' | 'Eye' | 'FileCheck';
}

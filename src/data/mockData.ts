import { ServiceItem, SystemMetric, InfrastructureAlert, FeatureCardItem, StepItem, SecurityFeature } from '../types';

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    name: 'api-gateway-us-east',
    category: 'ECS',
    status: 'healthy',
    latencyMs: 14,
    cpuUsage: 42,
    memoryUsage: 58,
    region: 'us-east-1',
    uptimePct: 99.99,
  },
  {
    id: 'srv-2',
    name: 'postgres-primary-db',
    category: 'RDS',
    status: 'healthy',
    latencyMs: 3,
    cpuUsage: 35,
    memoryUsage: 72,
    region: 'us-east-1',
    uptimePct: 99.99,
  },
  {
    id: 'srv-3',
    name: 'auth-worker-cluster',
    category: 'EC2',
    status: 'warning',
    latencyMs: 68,
    cpuUsage: 86,
    memoryUsage: 79,
    region: 'us-west-2',
    uptimePct: 99.92,
  },
  {
    id: 'srv-4',
    name: 'object-telemetry-bucket',
    category: 'S3',
    status: 'healthy',
    latencyMs: 22,
    cpuUsage: 12,
    memoryUsage: 28,
    region: 'global',
    uptimePct: 100.0,
  },
  {
    id: 'srv-5',
    name: 'realtime-stream-lambda',
    category: 'Lambda',
    status: 'healthy',
    latencyMs: 8,
    cpuUsage: 24,
    memoryUsage: 41,
    region: 'eu-central-1',
    uptimePct: 99.97,
  },
  {
    id: 'srv-6',
    name: 'k8s-ingress-controller',
    category: 'K8s',
    status: 'healthy',
    latencyMs: 18,
    cpuUsage: 51,
    memoryUsage: 63,
    region: 'us-east-1',
    uptimePct: 99.95,
  },
];

export const INITIAL_METRICS: SystemMetric[] = [
  {
    id: 'met-1',
    label: 'Overall Fleet Health',
    value: '98.7%',
    change: '+0.4%',
    isPositive: true,
    sparkline: [95, 96, 96.5, 97, 98, 98.2, 98.7],
  },
  {
    id: 'met-2',
    label: 'Avg Response Latency',
    value: '18.4 ms',
    change: '-2.1 ms',
    isPositive: true,
    sparkline: [24, 22, 21, 19.5, 19, 18.8, 18.4],
  },
  {
    id: 'met-3',
    label: 'Cluster Memory Load',
    value: '64.2%',
    change: '+1.8%',
    isPositive: false,
    sparkline: [58, 60, 61, 63, 62, 63.5, 64.2],
  },
  {
    id: 'met-4',
    label: 'Active Infrastructure Alerts',
    value: '1 Warning',
    change: '-2 resolved',
    isPositive: true,
    sparkline: [5, 4, 3, 3, 2, 2, 1],
  },
];

export const INITIAL_ALERTS: InfrastructureAlert[] = [
  {
    id: 'alt-101',
    severity: 'warning',
    title: 'Elevated CPU Utilization (86%)',
    service: 'auth-worker-cluster (us-west-2)',
    timestamp: '2 mins ago',
    details: 'Recommended action: review auto-scaling policy.',
  },
  {
    id: 'alt-102',
    severity: 'resolved',
    title: 'Database Latency Spike Normalized',
    service: 'postgres-primary-db (us-east-1)',
    timestamp: '18 mins ago',
    details: 'Query execution queue cleared. Connection pool restored to baseline 3ms.',
  },
  {
    id: 'alt-103',
    severity: 'info',
    title: 'SSL/TLS Certificate Renewal Verified',
    service: 'api-gateway-us-east',
    timestamp: '1 hour ago',
    details: 'Automated 90-day certificate rotation completed smoothly without downtime.',
  },
];

export const FEATURES_DATA: FeatureCardItem[] = [
  {
    id: 'feat-1',
    title: 'Unified Infrastructure Health',
    description: 'Monitor nodes, database clusters, containers, and serverless functions in one clean, aggregated workspace.',
    iconName: 'Activity',
    badge: 'Telemetry Visibility',
    highlights: ['Single-pane health indicators', 'Multi-cloud & hybrid node grouping', 'Metric Health Signals'],
  },
  {
    id: 'feat-2',
    title: 'Smart Anomaly Alerts',
    description: 'Catch resource bottlenecks, memory leaks, and unusual latency shifts before they turn into customer-facing incidents.',
    iconName: 'ShieldAlert',
    badge: 'Noise Reduction',
    highlights: ['Contextual issue grouping', 'Configurable urgency thresholds', 'Actionable remediation context'],
  },
  {
    id: 'feat-3',
    title: 'Granular Resource Visibility',
    description: 'Inspect CPU utilization, memory pressure, and network throughput with interactive micro-charts and drill-down metrics.',
    iconName: 'Cpu',
    badge: 'Deep Metrics',
    highlights: ['CPU & Memory Trend Views', 'Network ingress / egress tracking', 'Historical trend comparison'],
  },
  {
    id: 'feat-4',
    title: 'Configuration & Access Audit',
    description: 'Gain clear visibility into environment status, sidecar agent heartbeats, and audit-friendly telemetry routing.',
    iconName: 'Lock',
    badge: 'Security Focused',
    highlights: ['Sidecar integrity monitoring', 'Encrypted telemetry concept', 'Telemetry Data Handling — Concept'],
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    step: '01',
    title: 'Connect Your Workspace',
    description: 'Deploy lightweight, read-only telemetry sidecars or attach standard OpenTelemetry collectors to your cluster.',
    detail: 'No infrastructure modifications required. Standard protocol support for Prometheus, OpenTelemetry, and CloudWatch metrics.',
    tags: ['OpenTelemetry', 'Lightweight Agent', 'Read-Only Access'],
  },
  {
    step: '02',
    title: 'Aggregate & Observe',
    description: 'Watch your infrastructure map populate automatically with service health states, sample metrics, and node dependencies.',
    detail: 'CloudPulse parses telemetry feeds instantly, organizing services by region, node type, and operational status.',
    tags: ['Automated Mapping', 'Health Signals', 'Metric Correlation'],
  },
  {
    step: '03',
    title: 'Triage & Respond',
    description: 'Investigate warnings immediately with correlated diagnostic details and keep your cloud running smoothly.',
    detail: 'Filter by critical priority, review historic baseline spikes, and export diagnostics straight to your team on duty.',
    tags: ['Contextual Alerts', 'Rapid Triage', 'Incident Mitigation'],
  },
];

export const SECURITY_FEATURES: SecurityFeature[] = [
  {
    title: 'Read-Only Telemetry',
    description: 'The demo is designed around a read-only monitoring workflow.',
    iconName: 'Eye',
  },
  {
    title: 'Encrypted Transport',
    description: 'A production implementation would use encrypted channels for telemetry in transit.',
    iconName: 'Key',
  },
  {
    title: 'Access Isolation',
    description: 'The interface is designed around controlled environment visibility and team-level access.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Audit-Friendly Workflows',
    description: 'Dashboard activity and alert acknowledgement are represented through traceable interface states.',
    iconName: 'FileCheck',
  },
];

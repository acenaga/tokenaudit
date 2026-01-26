import type { ChartConfig } from "@/components/ui/chart";

export type MonthlyData = {
  month: string;
  input: number;
  output: number;
  cost: number;
};

export type CountryData = {
  name: string;
  value: number;
  color: string;
};

export type ServiceData = {
  name: string;
  tokens: number;
};

export type ConsultantStatus = 'normal' | 'warning' | 'blocked';

export type Consultant = {
  id: number;
  name: string;
  country: string;
  service: string;
  used: number;
  limit: number;
  percent: number;
  status: ConsultantStatus;
};

export type PendingRequest = {
  id: number;
  consultant: string;
  country: string;
  requested: number;
  reason: string;
  date: string;
};

export const monthlyData: MonthlyData[] = [
  { month: 'Aug', input: 1200, output: 150, cost: 4200 },
  { month: 'Sep', input: 1400, output: 175, cost: 4900 },
  { month: 'Oct', input: 1550, output: 190, cost: 5400 },
  { month: 'Nov', input: 1650, output: 200, cost: 5800 },
  { month: 'Dec', input: 1750, output: 218, cost: 6100 },
  { month: 'Jan', input: 1420, output: 178, cost: 4970 },
];

export const countryData: CountryData[] = [
  { name: 'Argentina', value: 28, color: '#06b6d4' },
  { name: 'Chile', value: 22, color: '#8b5cf6' },
  { name: 'Colombia', value: 18, color: '#f59e0b' },
  { name: 'México', value: 20, color: '#10b981' },
  { name: 'España', value: 12, color: '#ef4444' },
];

export const serviceData: ServiceData[] = [
  { name: 'Culture', tokens: 480 },
  { name: 'Change Management', tokens: 420 },
  { name: 'People Analytics', tokens: 280 },
  { name: 'Innovation', tokens: 160 },
  { name: 'Academy', tokens: 80 },
];

export const consultantsData: Consultant[] = [
  { id: 1, name: 'María González', country: 'Argentina', service: 'Culture', used: 142000, limit: 150000, percent: 95, status: 'warning' },
  { id: 2, name: 'Carlos Ruiz', country: 'Chile', service: 'Change Management', used: 150000, limit: 150000, percent: 100, status: 'blocked' },
  { id: 3, name: 'Ana Martínez', country: 'México', service: 'People Analytics', used: 89000, limit: 150000, percent: 59, status: 'normal' },
  { id: 4, name: 'Pedro López', country: 'Colombia', service: 'Innovation', used: 125000, limit: 150000, percent: 83, status: 'warning' },
  { id: 5, name: 'Laura Sánchez', country: 'España', service: 'Culture', used: 45000, limit: 150000, percent: 30, status: 'normal' },
  { id: 6, name: 'Roberto Díaz', country: 'Argentina', service: 'Academy', used: 150000, limit: 150000, percent: 100, status: 'blocked' },
];

export const pendingRequests: PendingRequest[] = [
  { id: 1, consultant: 'Carlos Ruiz', country: 'Chile', requested: 50000, reason: 'Proyecto Banco Estado - entrega urgente diagnóstico cultural', date: '26 Jan 2026' },
  { id: 2, consultant: 'Roberto Díaz', country: 'Argentina', requested: 30000, reason: 'Capacitación Academy para cliente nuevo', date: '25 Jan 2026' },
];

export const sparklineData = [
  { value: 30 }, { value: 45 }, { value: 35 }, { value: 50 }, { value: 40 }, { value: 60 }, { value: 55 }
];

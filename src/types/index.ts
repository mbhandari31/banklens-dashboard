// Persona types
export type Persona = 'ceo' | 'regional' | 'risk' | 'frontliner';

export interface PersonaInfo {
  id: Persona;
  name: string;
  title: string;
  description: string;
  icon: string;
  primaryQuestion: string;
}

// Revenue types
export interface RevenueData {
  month: string;
  actual: number;
  target: number;
}

export interface BranchRevenue {
  branchId: string;
  branchName: string;
  region: string;
  revenue: number;
  target: number;
  percentAchieved: number;
  trend: 'up' | 'down' | 'stable';
}

export interface ProductRevenue {
  product: string;
  revenue: number;
  percentage: number;
  trend: number;
}

export interface RevenueLeakage {
  id: string;
  type: 'fee_waiver' | 'write_off' | 'reversal';
  branch: string;
  amount: number;
  description: string;
  severity: 'high' | 'medium' | 'low';
  timestamp: string;
}

// Fraud types
export interface FraudAlert {
  id: string;
  accountId: string;
  amount: number;
  rule: string;
  riskScore: number;
  status: 'open' | 'investigating' | 'resolved' | 'false_positive';
  location: string;
  timestamp: string;
  description: string;
}

export interface FraudByBranch {
  branchId: string;
  branchName: string;
  fraudCount: number;
  fraudAmount: number;
  changeFromLastMonth: number;
}

export interface FraudByType {
  type: string;
  count: number;
  amount: number;
  percentage: number;
}

// Operations types
export interface BranchHealth {
  branchId: string;
  branchName: string;
  region: string;
  healthScore: number;
  transactionVolume: number;
  complaintResolution: number;
  slaAdherence: number;
  staffUtilization: number;
  status: 'healthy' | 'warning' | 'critical';
}

export interface ComplaintData {
  category: string;
  count: number;
  resolved: number;
  pending: number;
  avgResolutionDays: number;
}

// Customer types
export interface Customer360 {
  customerId: string;
  name: string;
  products: string[];
  totalBalance: number;
  riskFlag: 'none' | 'low' | 'medium' | 'high';
  npsScore: number;
  openTickets: number;
  kycStatus: 'complete' | 'expired' | 'pending';
  lastTransaction: string;
}

// KPI types
export interface KPICard {
  title: string;
  value: string | number;
  change: number;
  changeType: 'positive' | 'negative' | 'neutral';
  subtitle?: string;
  icon?: string;
}

// Filter types
export interface DateRange {
  start: Date;
  end: Date;
}

export interface DashboardFilters {
  dateRange: DateRange;
  region?: string;
  branch?: string;
  product?: string;
}

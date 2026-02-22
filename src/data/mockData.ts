import type {
  PersonaInfo,
  RevenueData,
  BranchRevenue,
  ProductRevenue,
  RevenueLeakage,
  FraudAlert,
  FraudByBranch,
  FraudByType,
  BranchHealth,
  ComplaintData,
  Customer360,
  KPICard,
} from '../types';

// Persona definitions
export const personas: PersonaInfo[] = [
  {
    id: 'ceo',
    name: 'The Captain',
    title: 'CEO / C-Suite',
    description: 'Daily health snapshot of entire bank',
    icon: 'Building2',
    primaryQuestion: 'Are we safe and profitable today?',
  },
  {
    id: 'regional',
    name: 'The Field General',
    title: 'Regional Manager',
    description: 'Branch comparison, team performance, early warnings',
    icon: 'MapPin',
    primaryQuestion: 'Which of my regions needs help?',
  },
  {
    id: 'risk',
    name: 'The Watchdog',
    title: 'Risk Officer',
    description: 'Fraud signals, anomaly detection, audit trails',
    icon: 'Shield',
    primaryQuestion: 'Is this transaction fraudulent?',
  },
  {
    id: 'frontliner',
    name: 'The Frontliner',
    title: 'Ground Staff',
    description: 'Customer context, quick case resolution tools',
    icon: 'Headphones',
    primaryQuestion: 'How do I solve this issue immediately?',
  },
];

// Revenue Data - Monthly trends
export const revenueMonthlyData: RevenueData[] = [
  { month: 'Apr', actual: 842, target: 800 },
  { month: 'May', actual: 891, target: 850 },
  { month: 'Jun', actual: 923, target: 900 },
  { month: 'Jul', actual: 878, target: 920 },
  { month: 'Aug', actual: 956, target: 940 },
  { month: 'Sep', actual: 1012, target: 960 },
  { month: 'Oct', actual: 1089, target: 1000 },
  { month: 'Nov', actual: 1134, target: 1050 },
  { month: 'Dec', actual: 1203, target: 1100 },
  { month: 'Jan', actual: 1156, target: 1120 },
  { month: 'Feb', actual: 1198, target: 1150 },
  { month: 'Mar', actual: 1245, target: 1200 },
];

// Branch Revenue Data
export const branchRevenueData: BranchRevenue[] = [
  { branchId: 'BR001', branchName: 'Mumbai Central', region: 'West', revenue: 245.6, target: 230, percentAchieved: 106.8, trend: 'up' },
  { branchId: 'BR002', branchName: 'Delhi Connaught Place', region: 'North', revenue: 198.3, target: 210, percentAchieved: 94.4, trend: 'down' },
  { branchId: 'BR003', branchName: 'Bangalore Koramangala', region: 'South', revenue: 187.9, target: 180, percentAchieved: 104.4, trend: 'up' },
  { branchId: 'BR004', branchName: 'Chennai T Nagar', region: 'South', revenue: 156.2, target: 160, percentAchieved: 97.6, trend: 'stable' },
  { branchId: 'BR005', branchName: 'Kolkata Park Street', region: 'East', revenue: 142.8, target: 150, percentAchieved: 95.2, trend: 'down' },
  { branchId: 'BR006', branchName: 'Hyderabad Banjara Hills', region: 'South', revenue: 178.4, target: 170, percentAchieved: 104.9, trend: 'up' },
  { branchId: 'BR007', branchName: 'Pune FC Road', region: 'West', revenue: 134.6, target: 140, percentAchieved: 96.1, trend: 'stable' },
  { branchId: 'BR008', branchName: 'Ahmedabad CG Road', region: 'West', revenue: 123.9, target: 120, percentAchieved: 103.3, trend: 'up' },
  { branchId: 'BR009', branchName: 'Jaipur MI Road', region: 'North', revenue: 98.7, target: 110, percentAchieved: 89.7, trend: 'down' },
  { branchId: 'BR010', branchName: 'Lucknow Hazratganj', region: 'North', revenue: 89.4, target: 95, percentAchieved: 94.1, trend: 'stable' },
];

// Product Revenue Breakdown
export const productRevenueData: ProductRevenue[] = [
  { product: 'Savings Accounts', revenue: 312.4, percentage: 25.1, trend: 8.2 },
  { product: 'Home Loans', revenue: 287.6, percentage: 23.1, trend: 12.5 },
  { product: 'Personal Loans', revenue: 198.3, percentage: 15.9, trend: -2.3 },
  { product: 'Fixed Deposits', revenue: 176.8, percentage: 14.2, trend: 5.7 },
  { product: 'Credit Cards', revenue: 134.2, percentage: 10.8, trend: 15.8 },
  { product: 'Business Loans', revenue: 89.7, percentage: 7.2, trend: 4.1 },
  { product: 'Insurance', revenue: 45.6, percentage: 3.7, trend: 22.4 },
];

// Revenue Leakage Signals
export const revenueLeakageData: RevenueLeakage[] = [
  { id: 'RL001', type: 'fee_waiver', branch: 'Mumbai Central', amount: 12.4, description: 'High volume fee waivers on premium accounts', severity: 'high', timestamp: '2025-02-22T09:30:00' },
  { id: 'RL002', type: 'write_off', branch: 'Delhi CP', amount: 8.7, description: 'Unusual write-offs on Account #9928', severity: 'high', timestamp: '2025-02-22T08:45:00' },
  { id: 'RL003', type: 'reversal', branch: 'Bangalore Koramangala', amount: 5.2, description: 'Multiple transaction reversals flagged', severity: 'medium', timestamp: '2025-02-22T10:15:00' },
  { id: 'RL004', type: 'fee_waiver', branch: 'Chennai T Nagar', amount: 3.8, description: 'Penalty waivers exceeding threshold', severity: 'medium', timestamp: '2025-02-21T16:20:00' },
  { id: 'RL005', type: 'write_off', branch: 'Kolkata Park Street', amount: 2.1, description: 'SME loan partial write-off', severity: 'low', timestamp: '2025-02-21T14:00:00' },
];

// Fraud Alerts
export const fraudAlerts: FraudAlert[] = [
  { id: 'FR001', accountId: 'ACC-78234', amount: 485000, rule: 'FR-01: Geo-mismatch', riskScore: 92, status: 'open', location: 'Mumbai → Delhi', timestamp: '2025-02-22T10:04:30', description: 'Transaction from 2 locations >500km apart within 30 mins' },
  { id: 'FR002', accountId: 'ACC-45891', amount: 250000, rule: 'FR-02: Velocity', riskScore: 87, status: 'investigating', location: 'Chennai', timestamp: '2025-02-22T09:45:00', description: '15 transactions in last hour, exceeds threshold of 5' },
  { id: 'FR003', accountId: 'ACC-23456', amount: 1200000, rule: 'FR-03: Large Round Amount', riskScore: 78, status: 'open', location: 'Bangalore', timestamp: '2025-02-22T09:30:00', description: 'Large round number transaction flagged' },
  { id: 'FR004', accountId: 'ACC-67123', amount: 89000, rule: 'FR-04: Dormant Activation', riskScore: 85, status: 'investigating', location: 'Hyderabad', timestamp: '2025-02-22T08:15:00', description: 'Dormant account (18 months) suddenly active with large txn' },
  { id: 'FR005', accountId: 'ACC-34567', amount: 175000, rule: 'FR-01: Geo-mismatch', riskScore: 71, status: 'resolved', location: 'Pune → Jaipur', timestamp: '2025-02-22T07:30:00', description: 'Verified - customer travelling' },
  { id: 'FR006', accountId: 'ACC-89012', amount: 320000, rule: 'FR-05: Pattern Anomaly', riskScore: 83, status: 'open', location: 'Delhi', timestamp: '2025-02-22T06:45:00', description: 'Unusual spending pattern detected' },
];

// Fraud by Branch
export const fraudByBranch: FraudByBranch[] = [
  { branchId: 'BR001', branchName: 'Mumbai Central', fraudCount: 23, fraudAmount: 45.6, changeFromLastMonth: 15 },
  { branchId: 'BR002', branchName: 'Delhi CP', fraudCount: 19, fraudAmount: 38.2, changeFromLastMonth: -8 },
  { branchId: 'BR003', branchName: 'Bangalore Koramangala', fraudCount: 12, fraudAmount: 24.8, changeFromLastMonth: 5 },
  { branchId: 'BR004', branchName: 'Chennai T Nagar', fraudCount: 15, fraudAmount: 31.4, changeFromLastMonth: 22 },
  { branchId: 'BR005', branchName: 'Kolkata Park Street', fraudCount: 8, fraudAmount: 12.6, changeFromLastMonth: -12 },
  { branchId: 'BR006', branchName: 'Hyderabad Banjara Hills', fraudCount: 11, fraudAmount: 19.8, changeFromLastMonth: 3 },
];

// Fraud by Type
export const fraudByType: FraudByType[] = [
  { type: 'Account Takeover', count: 34, amount: 78.4, percentage: 35 },
  { type: 'Card Fraud', count: 28, amount: 45.2, percentage: 25 },
  { type: 'Loan Fraud', count: 15, amount: 89.6, percentage: 18 },
  { type: 'Insider Transaction', count: 8, amount: 23.4, percentage: 12 },
  { type: 'Identity Theft', count: 12, amount: 34.8, percentage: 10 },
];

// Branch Health Data
export const branchHealthData: BranchHealth[] = [
  { branchId: 'BR001', branchName: 'Mumbai Central', region: 'West', healthScore: 92, transactionVolume: 15420, complaintResolution: 94, slaAdherence: 97, staffUtilization: 88, status: 'healthy' },
  { branchId: 'BR002', branchName: 'Delhi CP', region: 'North', healthScore: 78, transactionVolume: 12890, complaintResolution: 72, slaAdherence: 85, staffUtilization: 82, status: 'warning' },
  { branchId: 'BR003', branchName: 'Bangalore Koramangala', region: 'South', healthScore: 88, transactionVolume: 11234, complaintResolution: 89, slaAdherence: 92, staffUtilization: 85, status: 'healthy' },
  { branchId: 'BR004', branchName: 'Chennai T Nagar', region: 'South', healthScore: 85, transactionVolume: 9876, complaintResolution: 86, slaAdherence: 90, staffUtilization: 79, status: 'healthy' },
  { branchId: 'BR005', branchName: 'Kolkata Park Street', region: 'East', healthScore: 62, transactionVolume: 7654, complaintResolution: 58, slaAdherence: 71, staffUtilization: 68, status: 'critical' },
  { branchId: 'BR006', branchName: 'Hyderabad Banjara Hills', region: 'South', healthScore: 91, transactionVolume: 10234, complaintResolution: 92, slaAdherence: 95, staffUtilization: 87, status: 'healthy' },
  { branchId: 'BR007', branchName: 'Pune FC Road', region: 'West', healthScore: 84, transactionVolume: 8456, complaintResolution: 84, slaAdherence: 88, staffUtilization: 81, status: 'healthy' },
  { branchId: 'BR008', branchName: 'Ahmedabad CG Road', region: 'West', healthScore: 76, transactionVolume: 6789, complaintResolution: 74, slaAdherence: 82, staffUtilization: 75, status: 'warning' },
];

// Complaint Data
export const complaintData: ComplaintData[] = [
  { category: 'Transaction Issues', count: 234, resolved: 198, pending: 36, avgResolutionDays: 2.3 },
  { category: 'Card Related', count: 187, resolved: 156, pending: 31, avgResolutionDays: 3.1 },
  { category: 'Loan Queries', count: 156, resolved: 134, pending: 22, avgResolutionDays: 4.5 },
  { category: 'Digital Banking', count: 143, resolved: 128, pending: 15, avgResolutionDays: 1.8 },
  { category: 'Service Quality', count: 98, resolved: 76, pending: 22, avgResolutionDays: 5.2 },
  { category: 'Fee Disputes', count: 67, resolved: 54, pending: 13, avgResolutionDays: 6.1 },
];

// Customer 360 Data
export const customerData: Customer360[] = [
  { customerId: 'CUS001', name: 'Rajesh Kumar', products: ['Savings', 'Home Loan', 'Credit Card'], totalBalance: 1250000, riskFlag: 'none', npsScore: 9, openTickets: 0, kycStatus: 'complete', lastTransaction: '2025-02-22T10:30:00' },
  { customerId: 'CUS002', name: 'Priya Sharma', products: ['Savings', 'FD', 'Insurance'], totalBalance: 890000, riskFlag: 'low', npsScore: 7, openTickets: 1, kycStatus: 'complete', lastTransaction: '2025-02-21T16:45:00' },
  { customerId: 'CUS003', name: 'Amit Patel', products: ['Current', 'Business Loan'], totalBalance: 3450000, riskFlag: 'medium', npsScore: 6, openTickets: 2, kycStatus: 'expired', lastTransaction: '2025-02-22T09:15:00' },
  { customerId: 'CUS004', name: 'Sunita Reddy', products: ['Savings', 'Personal Loan', 'Credit Card'], totalBalance: 456000, riskFlag: 'high', npsScore: 4, openTickets: 3, kycStatus: 'pending', lastTransaction: '2025-02-20T14:20:00' },
  { customerId: 'CUS005', name: 'Vikram Singh', products: ['Savings', 'FD'], totalBalance: 2340000, riskFlag: 'none', npsScore: 8, openTickets: 0, kycStatus: 'complete', lastTransaction: '2025-02-22T11:00:00' },
];

// CEO KPI Cards
export const ceoKPIs: KPICard[] = [
  { title: 'Total Revenue MTD', value: '₹1,245 Cr', change: 8.2, changeType: 'positive', subtitle: 'vs ₹1,150 Cr target' },
  { title: 'Fraud Detected', value: '₹2.71 Cr', change: -12, changeType: 'positive', subtitle: '23 cases this month' },
  { title: 'NPA Rate', value: '2.34%', change: 0.12, changeType: 'negative', subtitle: 'RBI threshold: 3%' },
  { title: 'Branch Health Avg', value: '84/100', change: 3, changeType: 'positive', subtitle: '412 branches monitored' },
];

// Regional Manager KPIs
export const regionalKPIs: KPICard[] = [
  { title: 'Region Revenue', value: '₹312.4 Cr', change: 6.8, changeType: 'positive', subtitle: 'West Region' },
  { title: 'Branches At Risk', value: '3', change: 1, changeType: 'negative', subtitle: 'Needs attention' },
  { title: 'Complaint Resolution', value: '87%', change: 5, changeType: 'positive', subtitle: 'Within SLA' },
  { title: 'Staff Utilization', value: '82%', change: -2, changeType: 'neutral', subtitle: 'Optimal: 85%' },
];

// Risk Officer KPIs
export const riskKPIs: KPICard[] = [
  { title: 'Active Alerts', value: '12', change: 4, changeType: 'negative', subtitle: 'Requires review' },
  { title: 'Fraud Loss MTD', value: '₹1.82 Cr', change: -18, changeType: 'positive', subtitle: 'vs ₹2.2 Cr last month' },
  { title: 'False Positive Rate', value: '12.4%', change: -2.1, changeType: 'positive', subtitle: 'Target: <15%' },
  { title: 'Avg Response Time', value: '4.2 min', change: -0.8, changeType: 'positive', subtitle: 'Target: <5 min' },
];

// Frontliner KPIs
export const frontlinerKPIs: KPICard[] = [
  { title: 'Open Tickets', value: '8', change: -3, changeType: 'positive', subtitle: 'Assigned to you' },
  { title: 'Resolved Today', value: '12', change: 4, changeType: 'positive', subtitle: 'Great progress!' },
  { title: 'Avg Handle Time', value: '6.5 min', change: -1.2, changeType: 'positive', subtitle: 'Target: 8 min' },
  { title: 'CSAT Score', value: '4.6/5', change: 0.2, changeType: 'positive', subtitle: 'Last 7 days' },
];

// Region options for filters
export const regions = ['All Regions', 'North', 'South', 'East', 'West'];

// Time period options
export const timePeriods = ['Today', 'Last 7 Days', 'Last 30 Days', 'This Quarter', 'YTD'];

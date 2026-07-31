export type ThemeMode = 'dark' | 'light' | 'corporate';

export type UserRole = 'Executive' | 'Senior Analyst' | 'Admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department: string;
  lastActive: string;
}

export interface KPIMetric {
  id: string;
  title: string;
  value: string;
  numericValue: number;
  change: number; // percentage e.g. +14.2
  trend: 'up' | 'down' | 'neutral';
  period: string;
  iconName: string;
  sparklineData: number[];
  targetValue?: string;
}

export interface MonthlyPerformance {
  month: string;
  revenue: number;
  sales: number;
  profit: number;
  expenses: number;
  customers: number;
  inventoryUnits: number;
  churnRate: number;
}

export interface CategoryBreakdown {
  name: string;
  value: number;
  percentage: number;
  growth: number;
  color: string;
}

export interface SHAPFeature {
  feature: string;
  shapValue: number; // positive or negative contribution
  featureValue: string | number;
  impactCategory: 'High' | 'Medium' | 'Low';
  description: string;
}

export interface LIMEFactor {
  rule: string;
  weight: number;
  direction: 'positive' | 'negative';
  actualValue: string | number;
}

export interface DecisionTreeNode {
  id: string;
  name: string;
  rule?: string;
  samples: number;
  value: number[];
  prediction: string;
  children?: DecisionTreeNode[];
}

export interface PredictionModelResult {
  id: string;
  modelName: string;
  targetMetric: string;
  currentValue: number;
  predictedValue: number;
  confidenceScore: number; // e.g. 94.2
  timeHorizon: string;
  growthPercentage: number;
  forecastData: { date: string; actual?: number; predicted: number; lowerBound: number; upperBound: number }[];
  shapFeatures: SHAPFeature[];
  limeFactors: LIMEFactor[];
  businessImpact: string;
  recommendations: string[];
}

export interface SWOTItem {
  id: string;
  category: 'strength' | 'weakness' | 'opportunity' | 'threat';
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Critical';
  metricHighlight?: string;
}

export interface RecommendationItem {
  id: string;
  title: string;
  domain: 'Revenue Growth' | 'Cost Reduction' | 'Inventory & Logistics' | 'Marketing Efficiency' | 'Customer Retention';
  priority: 'High' | 'Critical' | 'Medium';
  expectedRoi: string;
  timeframe: string;
  owner: string;
  completed: boolean;
  actionSteps: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai' | 'system';
  content: string;
  timestamp: string;
  hasCharts?: boolean;
  chartType?: 'bar' | 'line' | 'pie';
  chartData?: any[];
  isThinking?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'info' | 'warning' | 'success' | 'danger';
  read: boolean;
}

export interface DatasetColumn {
  name: string;
  type: 'numeric' | 'categorical' | 'date';
  nullCount: number;
  sampleValue: string | number;
}

export interface UploadedDataset {
  id: string;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  rowCount: number;
  columns: DatasetColumn[];
  rows: Record<string, any>[];
}

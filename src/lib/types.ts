export interface OwnerProfile {
  businessName: string;
  ownerName: string;
  annualRevenue: number;
  ownerSalary: number;
  weeklyHours: number;
  weeksPerYear: number;
}

export type TaskCategory =
  | "admin"
  | "customer-service"
  | "financial"
  | "sales"
  | "marketing"
  | "fulfillment"
  | "management"
  | "strategy"
  | "learning"
  | "interruptions";

export type ValueTier = 1 | 2 | 3 | 4 | 5 | 6;

export type DelegationAction = "eliminate" | "automate" | "delegate" | "keep";

export interface Task {
  id: string;
  name: string;
  category: TaskCategory;
  hoursPerWeek: number;
  valueTier: ValueTier;
  onlyOwnerCanDo: boolean;
  delegationAction: DelegationAction;
  delegationEase: number; // 1-10
  notes: string;
}

export interface DelegationPlan {
  id: string;
  taskId: string;
  who: string;
  roleType: "employee" | "contractor" | "va" | "freelancer" | "existing-team";
  monthlyCost: number;
  timeline: string;
  trainingPlan: string;
  successMetrics: string;
  status: "planned" | "in-progress" | "delegated";
}

export interface JobDescription {
  id: string;
  planId: string;
  title: string;
  purpose: string;
  responsibilities: string[];
  requirements: string[];
  preferred: string[];
  compensation: string;
  arrangement: string;
  generated: boolean;
}

export interface DelegationState {
  profile: OwnerProfile;
  tasks: Task[];
  plans: DelegationPlan[];
  jobDescriptions: JobDescription[];
  setupComplete: boolean;
}

export const CATEGORY_LABELS: Record<TaskCategory, string> = {
  admin: "Admin & Operations",
  "customer-service": "Customer Service",
  financial: "Financial",
  sales: "Sales",
  marketing: "Marketing",
  fulfillment: "Fulfillment",
  management: "Management",
  strategy: "Strategy",
  learning: "Learning",
  interruptions: "Interruptions",
};

export const CATEGORY_MARKET_RATES: Record<TaskCategory, [number, number]> = {
  admin: [15, 25],
  "customer-service": [20, 35],
  financial: [25, 50],
  sales: [50, 500],
  marketing: [30, 75],
  fulfillment: [25, 100],
  management: [50, 100],
  strategy: [100, 500],
  learning: [25, 75],
  interruptions: [15, 50],
};

export const VALUE_TIER_RANGES: Record<ValueTier, { label: string; range: string; min: number; max: number }> = {
  1: { label: "Basic Tasks", range: "$12-18/hr", min: 12, max: 18 },
  2: { label: "Skilled Tasks", range: "$18-25/hr", min: 18, max: 25 },
  3: { label: "Specialist", range: "$25-40/hr", min: 25, max: 40 },
  4: { label: "Management", range: "$40-75/hr", min: 40, max: 75 },
  5: { label: "Professional", range: "$75-150/hr", min: 75, max: 150 },
  6: { label: "Executive", range: "$150+/hr", min: 150, max: 300 },
};

export const ACTION_LABELS: Record<DelegationAction, string> = {
  eliminate: "Eliminate",
  automate: "Automate",
  delegate: "Delegate",
  keep: "Keep",
};

export const ACTION_COLORS: Record<DelegationAction, string> = {
  eliminate: "text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400",
  automate: "text-purple-600 bg-purple-50 dark:bg-purple-950/30 dark:text-purple-400",
  delegate: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400",
  keep: "text-blue-600 bg-blue-50 dark:bg-blue-950/30 dark:text-blue-400",
};

export interface DashboardData {
  // Key Metrics (Row 1 in spreadsheet)
  totalMeetups: number;
  totalWorkshops: number;
  peopleReached: string;
  livesSaved: number;
  githubProjects: number;
  
  // My First Bitcoin (Row 2 in spreadsheet)
  mfbCohorts: number;
  mfbGraduates: number;
  mfbTrainedEducators: number;
  mfbAlumniEvents: number;
  graduateBusinesses: number;
  
  // More Metrics (Row 3 in spreadsheet)
  booksPrinted: number;
  totalMerchants: number;
  bitcoinJobs: number;
  projectsCreated: number;
  communityHashrate: string;
  schoolCooperations: number;
  hostedConferences: number;
  
  // Graph data
  activeCommunityMembers: number;
}

export interface MFBData {
  // Ranking
  rankingMFBNode: number;
  
  // 7 MFB KPIs
  mfbCohorts: number;
  mfbGraduates: number;
  mfbTrainedEducators: number;
  mfbAlumniEvents: number;
  graduateBusinesses: number;
  mfbUnconferences: number;
  mfbWorkshops: number;
  
  // 2026 Targets
  targetGraduates2026: number;
  targetCohorts2026: number;
  targetUnconferences2026: number;
}

export interface MapLocation {
  id: string;
  name: string;
  country?: string;
  area?: string;
  coordinates: [number, number];
  type: string;
  description?: string;
}

export interface MonthlyReport {
  month: string;
  year: number;
  documentUrl: string;
  isLatest?: boolean;
  highlights?: {
    icon: string;
    title: string;
    description: string;
  }[];
  kpiData?: Record<string, string | number>;
}

export interface CommunityGrowthData {
  month: string;
  year: number;
  members: number;
}

export interface MonthlyKPIData {
  month: string;
  year: number;
  documentUrl: string;
  isLatest: boolean;
  kpis: Record<string, string | number>;
  highlights: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export interface User {
  username: string;
  password: string;
  displayedName?: string;
  isAdmin?: boolean;
}
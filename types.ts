
export type UserRole = 
  | 'developer_admin' 
  | 'manager_kazemi' 
  | 'manager' 
  | 'senior_doctor' 
  | 'doctor' 
  | 'viewer';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  password?: string;
  isActive: boolean;
}

export interface Doctor extends User {
  specialty: string;
}

export interface AppSettings {
  isInitialized: boolean;
  developerCode: string;
  // geminiApiKey removed to comply with process.env.API_KEY exclusivity rule
  requireLoginReports: boolean;
  requireLoginResearch: boolean;
  requireLoginOrders: boolean;
  requireLoginDevPanel: boolean;
  logoUrl: string;
  users: User[];
  seoChecklist: { id: string; task: string; isDone: boolean }[];
}

export interface ArticleComment {
  id: string;
  authorName: string;
  authorRole: UserRole;
  text: string;
  createdAt: number;
}

export interface ResearchArticle {
  id: string;
  titleFa: string;
  abstract: string;
  body: string;
  keywords: string[];
  authorId: string;
  authorName: string;
  status: 'Draft' | 'Submitted' | 'Approved' | 'Published' | 'Rejected';
  createdAt: number;
  updatedAt: number;
  images?: string[];
  publishedUrl?: string;
  isApprovedBySenior: boolean;
  discussion: ArticleComment[];
}

export interface ManualMetric {
  id: string;
  year: number;
  month: number;
  week: 1 | 2 | 3 | 4;
  visits: number;
  ranking: number;
  createdAt: number;
}

export interface Worklog {
  id: string;
  title: string;
  category: string;
  workDate: string; 
  createdAt: number;
  body: string;
  status: 'Draft' | 'Published'; 
  year: number;
  month: number;
  week: 1 | 2 | 3 | 4;
  managerFeedback?: {
    text?: string;
    voiceUrl?: string;
  };
}

// Fixed: Added missing properties to SEOMetrics to resolve errors in seoService.ts
export interface SEOMetrics {
  clicks: number;
  impressions: number;
  ctr: number;
  avgPosition: number;
  organicSessions?: number;
  conversions?: number;
  history: { 
    date: string; 
    value: number; 
    clicks?: number; 
    impressions?: number; 
    sessions?: number; 
  }[];
  topQueries?: { query: string; clicks: number; impressions: number; ctr: number }[];
  topPages?: { page: string; clicks: number; impressions: number }[];
  cwv?: { lcp: number; inp: number; cls: number };
}

// Fixed: Added dueDate to SEOTask to resolve errors in SEOTaskBoard.tsx
export interface SEOTask {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Todo' | 'Doing' | 'Done';
  dueDate?: string;
}

export interface CenterInfo {
  name: string;
  floors: number;
  area: string;
  opYear: number;
  mission: string;
  advantage: string;
  services: string[];
  address: string;
  phone: string;
}

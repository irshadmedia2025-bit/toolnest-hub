export interface ResumeExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface ResumeEducation {
  id: string;
  degree: string;
  school: string;
  location: string;
  gradYear: string;
  details?: string;
}

export interface ResumeData {
  fullName: string;
  targetRole: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  summary: string;
  skills: string[];
  experience: ResumeExperience[];
  education: ResumeEducation[];
  certifications: string[];
  template: 'executive' | 'modern' | 'minimal';
}

export interface AtsAnalysisResult {
  score: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'Needs Improvement';
  totalResumeWords: number;
  totalJobWords: number;
  matchedKeywords: { keyword: string; count: number; category: 'hard' | 'soft' | 'domain' }[];
  missingKeywords: { keyword: string; category: 'hard' | 'soft' | 'domain'; importance: 'High' | 'Medium' }[];
  matchRatePercent: number;
  recommendations: string[];
  readabilityAssessment: string;
}

export type SupportedCountry = 'US' | 'UK' | 'UAE' | 'PK';

export interface TaxCalculationResult {
  country: SupportedCountry;
  currencySymbol: string;
  currencyCode: string;
  grossAnnual: number;
  grossMonthly: number;
  incomeTaxAnnual: number;
  incomeTaxMonthly: number;
  socialOrNiAnnual: number;
  socialOrNiMonthly: number;
  totalDeductionsAnnual: number;
  totalDeductionsMonthly: number;
  netAnnual: number;
  netMonthly: number;
  effectiveTaxRatePercent: number;
  notes: string[];
  gratuityOrPerks?: string;
}

export interface InterviewQuestionPrep {
  question: string;
  category: 'Behavioral' | 'Technical' | 'Strategic' | 'Cultural';
  starAnswer: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  interviewerTip: string;
}

export interface CoverLetterResult {
  coverLetterText: string;
  interviewQuestions: InterviewQuestionPrep[];
}

export interface FreelanceCalculationResult {
  minimumHourlyRate: number;
  recommendedHourlyRate: number;
  premiumHourlyRate: number;
  dailyRate: number;
  annualGrossNeeded: number;
  monthlyGrossTarget: number;
  annualBillableHours: number;
  weeklyBillableHours: number;
  totalOverhead: number;
  taxBufferAmount: number;
  profitReserveAmount: number;
}

export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  category: 'Career & ATS' | 'Global Tax & Finance' | 'Freelance & Remote' | 'Salary Negotiation';
  publishDate: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  featuredImage?: string;
  content: string;
  tags: string[];
}

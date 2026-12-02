export type ProfessionType =
  | 'Doctor'
  | 'Dentist'
  | 'Chartered Accountant'
  | 'Company Secretary'
  | 'Architect'
  | 'Consulting Engineer'
  | 'Other eligible profession';

export type FinancingPurpose =
  | 'Medical Equipment'
  | 'Clinic Expansion'
  | 'Office Setup'
  | 'Working Capital'
  | 'Other Professional Needs';

export type ApplicationStage =
  | 'application_received'
  | 'documents_reviewed'
  | 'credit_assessment'
  | 'final_decision'
  | 'agreement'
  | 'disbursement';

export interface CustomerProfile {
  id: string;
  name: string;
  title: string;
  profession: ProfessionType;
  specialization: string;
  council: string;
  regNumber: string;
  experienceYears: number;
  practiceType: 'Independent Clinic / Firm' | 'Partnership Practice' | 'Consulting Practice';
  city: string;
  mobile: string;
  email: string;
  monthlyIncome: number;
  existingEmi: number;
  avatarUrl: string;
}

export interface LoanApplication {
  id: string;
  customerId: string;
  purpose: FinancingPurpose;
  equipmentCategory?: string;
  dealerName?: string;
  quotationAmount?: number;
  requestedAmount: number;
  tenureMonths: number;
  annualInterestRate: number;
  monthlyEmi: number;
  processingFee: number;
  totalRepayment: number;
  apr: number;
  stage: ApplicationStage;
  submittedAt: string;
  preferredRepaymentDate: number; // Day of month (e.g. 5, 10, 15)
  disbursementPreference: 'bank_account' | 'vendor_direct';
  documents: {
    id: string;
    title: string;
    uploaded: boolean;
    fileName?: string;
  }[];
}

export interface PracticeLineAccount {
  totalLimit: number;
  utilizedAmount: number;
  availableLimit: number;
  interestRate: number;
  monthlyInterestDue: number;
  nextBillingDate: string;
  minimumDue: number;
}

export interface ActivityEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'verification' | 'application' | 'document' | 'general';
}

export type AppRoute =
  | 'welcome'
  | 'dashboard'
  | 'verify'
  | 'eligibility'
  | 'consent'
  | 'offer'
  | 'customize'
  | 'apply'
  | 'review'
  | 'track'
  | 'practice-line'
  | 'profile'
  | 'support';

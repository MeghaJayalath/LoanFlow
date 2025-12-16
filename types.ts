export enum LoanStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  PAID = 'PAID',
}

export interface Repayment {
  id: string;
  amount: number;
  date: string;
  note?: string;
}

export interface Loan {
  id: string;
  applicantName: string;
  amount: number;
  termMonths: number;
  interestRate: number; // Percentage
  reason: string;
  status: LoanStatus;
  requestDate: string;
  repayments: Repayment[];
  aiRiskAnalysis?: string; // Cache for AI report
}

export type ViewState = 'DASHBOARD' | 'REQUEST_LOAN' | 'MY_LOANS' | 'ADMIN_PANEL';

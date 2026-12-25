export type BankCategory = 'PUBLIC_SECTOR' | 'PRIVATE_SECTOR' | 'SMALL_FINANCE';
export type PartnershipStatus = 'CATALOGUE_ONLY' | 'SANDBOX_DEMO' | 'AUTHORIZED_PARTNER';

export interface EligibilityRule {
  id: string;
  minAge: number;
  maxAge?: number | null;
  residencyRequired: string;
  occupationAllowed: string[];
  ruleSummary: string;
}

export interface ProductFeature {
  id: string;
  title: string;
  description: string;
  isHighlight: boolean;
}

export interface ProductCharge {
  id: string;
  chargeName: string;
  amountNote: string;
  frequency: string;
  plainNote?: string;
}

export interface BankProduct {
  id: string;
  bankId: string;
  name: string;
  slug: string;
  accountType: string;
  summary: string;
  minOpeningBalance: number;
  minAverageBalance: number;
  averageBalancePeriod: string;
  isZeroBalance: boolean;
  interestRateMin: number;
  interestRateMax: number;
  interestRateNote?: string;
  debitCardType?: string;
  debitCardAnnualFee: number;
  atmFreeLimitNote?: string;
  neftChargeNote: string;
  rtgsChargeNote: string;
  impsChargeNote?: string;
  onlineApplicationEnabled: boolean;
  officialTermsUrl?: string;
  requiredDocuments: string[];
  lastVerifiedAt: string;
  verificationSource?: string;
  bank?: Bank;
  features?: ProductFeature[];
  charges?: ProductCharge[];
  eligibilityRules?: EligibilityRule[];
}

export interface Bank {
  id: string;
  name: string;
  slug: string;
  category: BankCategory;
  shortCode: string;
  logoUrl?: string;
  websiteUrl?: string;
  headquarters?: string;
  description: string;
  partnershipStatus: PartnershipStatus;
  isEnabled: boolean;
  isPopular: boolean;
  lastVerifiedAt: string;
  products?: BankProduct[];
}

export interface ApplicationEvent {
  id: string;
  status: string;
  title: string;
  description: string;
  actor: string;
  isVerified: boolean;
  createdAt: string;
}

export interface Application {
  id: string;
  referenceId: string;
  bankId: string;
  productId: string;
  status: string;
  isDemoMode: boolean;
  isBankVerified: boolean;
  currentStep: number;
  nextRequiredAction: string;
  applicantData?: Record<string, unknown>;
  bankExternalRef?: string;
  submittedAt?: string;
  createdAt: string;
  updatedAt: string;
  bank: Bank;
  product: BankProduct;
  events?: ApplicationEvent[];
}

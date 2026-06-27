export type Status = 'Active' | 'Inactive';
export type LoanStatus = 'Pending' | 'Partial' | 'Settled';
export type PaymentType = 'Cash' | 'Bank Transfer' | 'Cheque';

export interface User {
  id: string;
  googleId: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface Area {
  id: string;
  name: string;
  status: Status;
  createdAt: string;
}

export interface Road {
  id: string;
  areaId: string;
  name: string;
  status: Status;
  createdAt: string;
}

export interface Shop {
  id: string;
  shopName: string;
  ownerName: string;
  contactNumber: string;
  areaId: string;
  roadId: string;
  address: string;
  status: Status;
  createdAt: string;
}

export interface Loan {
  id: string;
  loanNumber: string;
  shopId: string;
  loanDate: string;
  loanAmount: number;
  description: string;
  notes: string;
  nextVisitDate: string;
  status: LoanStatus;
  createdAt: string;
}

export interface Payment {
  id: string;
  receiptNumber: string;
  loanId: string;
  paymentDate: string;
  amount: number;
  paymentType: PaymentType;
  referenceNumber: string;
  notes: string;
  createdAt: string;
}

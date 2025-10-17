export interface Income {
  id: string;
  amount: number;
  category: string;
  source: string;
  date: Date;
  isRecurring: boolean;
  recurringFrequency?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Expense {
  id: string;
  amount: number;
  category: string;
  subcategory?: string;
  paymentMethod: string;
  date: Date;
  isRecurring: boolean;
  recurringFrequency?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Invoice {
  id: string;
  type: string;
  amount: number;
  dueDate: Date;
  status: 'PENDING' | 'PAID' | 'OVERDUE';
  period: string;
  provider: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Credit {
  id: string;
  type: string;
  principal: number;
  interestRate: number;
  monthlyPayment: number;
  remainingBalance: number;
  startDate: Date;
  endDate: Date;
  lender: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Payment {
  id: string;
  relatedType: 'INVOICE' | 'CREDIT' | 'EXPENSE';
  relatedId: string;
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: 'PENDING' | 'PAID' | 'OVERDUE';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  type: 'INCOME' | 'EXPENSE';
  icon?: string;
  color?: string;
}
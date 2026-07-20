export type SupplierStatus = 'ACTIVE' | 'INACTIVE';
export type DebtStatus = 'LUNAS' | 'JATUH_TEMPO' | 'OVERDUE';
export type ReminderType = 'H7' | 'H3' | 'H1' | 'OVERDUE';

export interface Supplier {
  id: string;
  name: string;
  salesName: string;
  company: string;
  phone: string;
  address: string;
  notes?: string;
  status: SupplierStatus;
  createdAt: string;
}

export interface SupplierReminder {
  id: string;
  supplierId: string;
  supplierName: string;
  dueDate: string;
  amount: number;
  reminderType: ReminderType;
}

export interface ConsignmentItem {
  id: string;
  supplierId: string;
  itemName: string;
  totalDeposited: number;
  totalSold: number;
  remaining: number;
  pricePerUnit: number;
  amountOwed: number;
}

export interface SupplierCredit {
  id: string;
  supplierId: string;
  supplierName: string;
  totalDebt: number;
  dueDate: string;
  status: DebtStatus;
  paidAmount: number;
  remainingDebt: number;
}

export interface PaymentHistory {
  id: string;
  creditId: string;
  amount: number;
  date: string;
  note?: string;
}

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export const mockSuppliers: Supplier[] = [
  {
    id: 'sup-1',
    name: 'Pak Budi',
    salesName: 'Budi Santoso',
    company: 'CV Maju Jaya',
    phone: '08123456789',
    address: 'Jl. Pahlawan No. 10, Semarang',
    notes: 'Supplier beras dan sembako',
    status: 'ACTIVE',
    createdAt: '2023-01-15',
  },
  {
    id: 'sup-2',
    name: 'Bu Siti',
    salesName: 'Siti Rahayu',
    company: 'UD Berkah Abadi',
    phone: '08234567890',
    address: 'Jl. Kenanga No. 5, Semarang',
    notes: 'Supplier minyak goreng',
    status: 'ACTIVE',
    createdAt: '2023-03-20',
  },
  {
    id: 'sup-3',
    name: 'Pak Hendra',
    salesName: 'Hendra Wijaya',
    company: 'PT Sumber Makmur',
    phone: '08345678901',
    address: 'Jl. Industri No. 99, Semarang',
    status: 'INACTIVE',
    createdAt: '2023-06-01',
  },
];

export const mockReminders: SupplierReminder[] = [
  { id: 'rem-1', supplierId: 'sup-1', supplierName: 'CV Maju Jaya', dueDate: '2024-07-27', amount: 1500000, reminderType: 'H7' },
  { id: 'rem-2', supplierId: 'sup-2', supplierName: 'UD Berkah Abadi', dueDate: '2024-07-23', amount: 800000, reminderType: 'H3' },
  { id: 'rem-3', supplierId: 'sup-3', supplierName: 'PT Sumber Makmur', dueDate: '2024-07-10', amount: 2200000, reminderType: 'OVERDUE' },
];

export const mockConsignmentItems: ConsignmentItem[] = [
  { id: 'con-1', supplierId: 'sup-1', itemName: 'Beras Super 5kg', totalDeposited: 100, totalSold: 60, remaining: 40, pricePerUnit: 65000, amountOwed: 3900000 },
  { id: 'con-2', supplierId: 'sup-2', itemName: 'Minyak Goreng 2L', totalDeposited: 50, totalSold: 30, remaining: 20, pricePerUnit: 35000, amountOwed: 1050000 },
];

export const mockSupplierCredits: SupplierCredit[] = [
  { id: 'crd-1', supplierId: 'sup-1', supplierName: 'CV Maju Jaya', totalDebt: 3000000, dueDate: '2024-07-27', status: 'JATUH_TEMPO', paidAmount: 1500000, remainingDebt: 1500000 },
  { id: 'crd-2', supplierId: 'sup-2', supplierName: 'UD Berkah Abadi', totalDebt: 800000, dueDate: '2024-07-10', status: 'OVERDUE', paidAmount: 0, remainingDebt: 800000 },
];

export const mockPaymentHistory: PaymentHistory[] = [
  { id: 'pay-1', creditId: 'crd-1', amount: 1500000, date: '2024-07-01', note: 'Bayar sebagian' },
];

export const supplierMockService = {
  getSuppliers: async (): Promise<Supplier[]> => { await delay(); return mockSuppliers; },
  getSupplierById: async (id: string): Promise<Supplier | undefined> => { await delay(); return mockSuppliers.find((s) => s.id === id); },
  getReminders: async (): Promise<SupplierReminder[]> => { await delay(); return mockReminders; },
  getConsignmentItems: async (): Promise<ConsignmentItem[]> => { await delay(); return mockConsignmentItems; },
  getSupplierCredits: async (): Promise<SupplierCredit[]> => { await delay(); return mockSupplierCredits; },
  getPaymentHistory: async (creditId: string): Promise<PaymentHistory[]> => { await delay(); return mockPaymentHistory.filter((p) => p.creditId === creditId); },
};
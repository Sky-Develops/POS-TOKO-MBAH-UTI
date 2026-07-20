export type DebtStatus = 'BELUM_LUNAS' | 'SEBAGIAN' | 'LUNAS' | 'OVERDUE';
export type DebtReminderType = 'H7' | 'H3' | 'H1' | 'HARI_H' | 'OVERDUE';

export interface DebtCustomer {
  id: string;
  name: string;
  phone: string;
  address: string;
  debtDate: string;
  totalDebt: number;
  remainingDebt: number;
  dueDate: string;
  status: DebtStatus;
}

export interface DebtPayment {
  id: string;
  debtId: string;
  amount: number;
  date: string;
  method: 'CASH' | 'TRANSFER' | 'QRIS';
  note?: string;
}

export interface DebtReminder {
  id: string;
  debtId: string;
  customerName: string;
  phone: string;
  dueDate: string;
  amount: number;
  type: DebtReminderType;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const mockDebts: DebtCustomer[] = [
  {
    id: 'dbt-1',
    name: 'Pak RT',
    phone: '08111222333',
    address: 'Jl. Melati No. 1',
    debtDate: '2024-07-01',
    totalDebt: 500000,
    remainingDebt: 500000,
    dueDate: '2024-07-25',
    status: 'BELUM_LUNAS',
  },
  {
    id: 'dbt-2',
    name: 'Bu Tini',
    phone: '08222333444',
    address: 'Jl. Mawar No. 4',
    debtDate: '2024-06-15',
    totalDebt: 1200000,
    remainingDebt: 400000,
    dueDate: '2024-07-15',
    status: 'OVERDUE',
  },
  {
    id: 'dbt-3',
    name: 'Mas Bayu',
    phone: '08333444555',
    address: 'Jl. Dahlia No. 10',
    debtDate: '2024-07-10',
    totalDebt: 250000,
    remainingDebt: 150000,
    dueDate: '2024-07-30',
    status: 'SEBAGIAN',
  },
  {
    id: 'dbt-4',
    name: 'Bu Sari',
    phone: '08444555666',
    address: 'Jl. Kenanga No. 2',
    debtDate: '2024-06-01',
    totalDebt: 300000,
    remainingDebt: 0,
    dueDate: '2024-06-30',
    status: 'LUNAS',
  },
];

export const mockDebtPayments: DebtPayment[] = [
  { id: 'dp-1', debtId: 'dbt-2', amount: 800000, date: '2024-07-01', method: 'CASH', note: 'Cicilan 1' },
  { id: 'dp-2', debtId: 'dbt-3', amount: 100000, date: '2024-07-15', method: 'TRANSFER', note: 'Titip istri' },
  { id: 'dp-3', debtId: 'dbt-4', amount: 300000, date: '2024-06-25', method: 'QRIS', note: 'Lunas' },
];

export const mockDebtReminders: DebtReminder[] = [
  { id: 'drem-1', debtId: 'dbt-1', customerName: 'Pak RT', phone: '08111222333', dueDate: '2024-07-25', amount: 500000, type: 'H7' },
  { id: 'drem-2', debtId: 'dbt-2', customerName: 'Bu Tini', phone: '08222333444', dueDate: '2024-07-15', amount: 400000, type: 'OVERDUE' },
];

// ─── Async Mock Service ───────────────────────────────────────────────────────

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export const debtMockService = {
  getDebts: async (): Promise<DebtCustomer[]> => { await delay(); return mockDebts; },
  getDebtById: async (id: string): Promise<DebtCustomer | undefined> => { await delay(); return mockDebts.find((d) => d.id === id); },
  getPayments: async (debtId: string): Promise<DebtPayment[]> => { await delay(); return mockDebtPayments.filter((p) => p.debtId === debtId); },
  getReminders: async (): Promise<DebtReminder[]> => { await delay(); return mockDebtReminders; },
  searchDebts: async (query: string): Promise<DebtCustomer[]> => {
    await delay(200);
    const q = query.toLowerCase();
    return mockDebts.filter((d) => d.name.toLowerCase().includes(q) || d.phone.includes(q));
  },
};

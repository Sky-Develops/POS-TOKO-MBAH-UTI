export interface DailySales {
  date: string;
  grossIncome: number;
  netIncome: number;
  totalTransactions: number;
  totalItemsSold: number;
}

export interface ReportSummary {
  grossIncome: number;
  netIncome: number;
  totalTransactions: number;
  totalItemsSold: number;
  lowStockCount: number;
  expiredCount: number;
  customerDebt: number;
  supplierDebt: number;
}

export interface CashFlowItem {
  date: string;
  income: number;
  expense: number;
  net: number;
}

export interface InventoryReportItem {
  id: string;
  itemName: string;
  category: string;
  stock: number;
  sold: number;
  revenue: number;
  status: 'OK' | 'LOW' | 'EXPIRED';
}

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export const mockDailySales: DailySales[] = [
  { date: '2024-07-14', grossIncome: 1850000, netIncome: 1350000, totalTransactions: 42, totalItemsSold: 98 },
  { date: '2024-07-15', grossIncome: 2100000, netIncome: 1550000, totalTransactions: 51, totalItemsSold: 115 },
  { date: '2024-07-16', grossIncome: 1670000, netIncome: 1200000, totalTransactions: 38, totalItemsSold: 87 },
  { date: '2024-07-17', grossIncome: 2430000, netIncome: 1800000, totalTransactions: 62, totalItemsSold: 140 },
  { date: '2024-07-18', grossIncome: 1980000, netIncome: 1450000, totalTransactions: 48, totalItemsSold: 105 },
  { date: '2024-07-19', grossIncome: 2700000, netIncome: 2000000, totalTransactions: 70, totalItemsSold: 162 },
  { date: '2024-07-20', grossIncome: 1500000, netIncome: 1100000, totalTransactions: 35, totalItemsSold: 78 },
];

export const mockReportSummary: ReportSummary = {
  grossIncome: 14230000, netIncome: 10450000, totalTransactions: 346,
  totalItemsSold: 785, lowStockCount: 7, expiredCount: 3,
  customerDebt: 1650000, supplierDebt: 2300000,
};

export const mockCashFlow: CashFlowItem[] = [
  { date: '2024-07-14', income: 1850000, expense: 500000, net: 1350000 },
  { date: '2024-07-15', income: 2100000, expense: 550000, net: 1550000 },
  { date: '2024-07-16', income: 1670000, expense: 470000, net: 1200000 },
  { date: '2024-07-17', income: 2430000, expense: 630000, net: 1800000 },
  { date: '2024-07-18', income: 1980000, expense: 530000, net: 1450000 },
  { date: '2024-07-19', income: 2700000, expense: 700000, net: 2000000 },
  { date: '2024-07-20', income: 1500000, expense: 400000, net: 1100000 },
];

export const mockInventoryReport: InventoryReportItem[] = [
  { id: 'ir-1', itemName: 'Beras Super 5kg', category: 'Sembako', stock: 4, sold: 96, revenue: 5760000, status: 'LOW' },
  { id: 'ir-2', itemName: 'Minyak Goreng 2L', category: 'Sembako', stock: 12, sold: 38, revenue: 1520000, status: 'OK' },
  { id: 'ir-3', itemName: 'Gula Pasir 1kg', category: 'Sembako', stock: 2, sold: 48, revenue: 1440000, status: 'LOW' },
  { id: 'ir-4', itemName: 'Susu Kental 385g', category: 'Minuman', stock: 8, sold: 22, revenue: 660000, status: 'EXPIRED' },
];

export const reportMockService = {
  getSummary: async (): Promise<ReportSummary> => { await delay(); return mockReportSummary; },
  getDailySales: async (): Promise<DailySales[]> => { await delay(); return mockDailySales; },
  getCashFlow: async (): Promise<CashFlowItem[]> => { await delay(); return mockCashFlow; },
  getInventoryReport: async (): Promise<InventoryReportItem[]> => { await delay(); return mockInventoryReport; },
};

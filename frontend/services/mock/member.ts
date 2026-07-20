export interface Member {
  id: string;
  name: string;
  phone: string;
  address: string;
  joinDate: string;
  totalSpend: number;
  totalPoint: number;
  isActive: boolean;
}

export interface PointHistory {
  id: string;
  memberId: string;
  type: 'EARNED' | 'USED' | 'EXPIRED';
  points: number;
  description: string;
  date: string;
}

export interface MemberTransaction {
  id: string;
  memberId: string;
  invoiceNo: string;
  total: number;
  pointEarned: number;
  date: string;
  items: string[];
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const mockMembers: Member[] = [
  {
    id: 'mbr-1',
    name: 'Ibu Ratna',
    phone: '08111222333',
    address: 'Jl. Melati No. 5, Semarang',
    joinDate: '2023-02-10',
    totalSpend: 4500000,
    totalPoint: 450,
    isActive: true,
  },
  {
    id: 'mbr-2',
    name: 'Pak Dodi',
    phone: '08222333444',
    address: 'Jl. Mawar No. 12, Semarang',
    joinDate: '2023-05-20',
    totalSpend: 2200000,
    totalPoint: 220,
    isActive: true,
  },
  {
    id: 'mbr-3',
    name: 'Mbak Lina',
    phone: '08333444555',
    address: 'Jl. Dahlia No. 8, Ungaran',
    joinDate: '2022-11-01',
    totalSpend: 8100000,
    totalPoint: 810,
    isActive: false,
  },
];

export const mockPointHistory: PointHistory[] = [
  { id: 'ph-1', memberId: 'mbr-1', type: 'EARNED', points: 150, description: 'Belanja Rp 1.500.000', date: '2024-06-01' },
  { id: 'ph-2', memberId: 'mbr-1', type: 'USED', points: -50, description: 'Redeem diskon', date: '2024-06-15' },
  { id: 'ph-3', memberId: 'mbr-1', type: 'EARNED', points: 200, description: 'Belanja Rp 2.000.000', date: '2024-07-01' },
  { id: 'ph-4', memberId: 'mbr-2', type: 'EARNED', points: 120, description: 'Belanja Rp 1.200.000', date: '2024-07-05' },
];

export const mockTransactions: MemberTransaction[] = [
  {
    id: 'trx-1',
    memberId: 'mbr-1',
    invoiceNo: 'INV-20240601-001',
    total: 1500000,
    pointEarned: 150,
    date: '2024-06-01',
    items: ['Beras Super 5kg', 'Minyak Goreng 2L'],
  },
  {
    id: 'trx-2',
    memberId: 'mbr-1',
    invoiceNo: 'INV-20240701-003',
    total: 2000000,
    pointEarned: 200,
    date: '2024-07-01',
    items: ['Beras Premium 10kg', 'Gula Pasir 1kg', 'Tepung Terigu'],
  },
  {
    id: 'trx-3',
    memberId: 'mbr-2',
    invoiceNo: 'INV-20240705-007',
    total: 1200000,
    pointEarned: 120,
    date: '2024-07-05',
    items: ['Minyak Goreng 5L'],
  },
];

// ─── Async Mock Service ───────────────────────────────────────────────────────

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export const memberMockService = {
  getMembers: async (): Promise<Member[]> => { await delay(); return mockMembers; },
  getMemberById: async (id: string): Promise<Member | undefined> => { await delay(); return mockMembers.find((m) => m.id === id); },
  getPointHistory: async (memberId: string): Promise<PointHistory[]> => { await delay(); return mockPointHistory.filter((p) => p.memberId === memberId); },
  getTransactions: async (memberId: string): Promise<MemberTransaction[]> => { await delay(); return mockTransactions.filter((t) => t.memberId === memberId); },
  searchMembers: async (query: string): Promise<Member[]> => {
    await delay(200);
    const q = query.toLowerCase();
    return mockMembers.filter((m) => m.name.toLowerCase().includes(q) || m.phone.includes(q));
  },
};

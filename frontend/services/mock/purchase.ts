export type PurchaseStatus = 'DRAFT' | 'ORDERED' | 'RECEIVED' | 'COMPLETED' | 'CANCELLED';

export interface PurchaseItem {
  id: string;
  itemName: string;
  qty: number;
  buyPrice: number;
  subtotal: number;
}

export interface Purchase {
  id: string;
  purchaseNo: string;
  supplierId: string;
  supplierName: string;
  date: string;
  status: PurchaseStatus;
  items: PurchaseItem[];
  total: number;
  note?: string;
}

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export const mockPurchases: Purchase[] = [
  {
    id: 'po-1', purchaseNo: 'PO-20240701-001', supplierId: 'sup-1', supplierName: 'CV Maju Jaya',
    date: '2024-07-01', status: 'RECEIVED', total: 3250000,
    items: [
      { id: 'pi-1', itemName: 'Beras Super 5kg', qty: 20, buyPrice: 60000, subtotal: 1200000 },
      { id: 'pi-2', itemName: 'Minyak Goreng 2L', qty: 25, buyPrice: 32000, subtotal: 800000 },
      { id: 'pi-3', itemName: 'Gula Pasir 1kg', qty: 25, buyPrice: 50000, subtotal: 1250000 },
    ],
  },
  {
    id: 'po-2', purchaseNo: 'PO-20240710-002', supplierId: 'sup-2', supplierName: 'UD Berkah Abadi',
    date: '2024-07-10', status: 'ORDERED', total: 1500000, note: 'Segera dikirim',
    items: [
      { id: 'pi-4', itemName: 'Tepung Terigu 1kg', qty: 50, buyPrice: 15000, subtotal: 750000 },
      { id: 'pi-5', itemName: 'Kecap Manis 600ml', qty: 30, buyPrice: 25000, subtotal: 750000 },
    ],
  },
  {
    id: 'po-3', purchaseNo: 'PO-20240715-003', supplierId: 'sup-1', supplierName: 'CV Maju Jaya',
    date: '2024-07-15', status: 'DRAFT', total: 0,
    items: [],
  },
];

export const purchaseMockService = {
  getPurchases: async (): Promise<Purchase[]> => { await delay(); return mockPurchases; },
  getPurchaseById: async (id: string): Promise<Purchase | undefined> => { await delay(); return mockPurchases.find((p) => p.id === id); },
};

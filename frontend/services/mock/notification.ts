export type NotificationType =
  | 'STOCK_LOW' | 'STOCK_EXPIRED'
  | 'SUPPLIER_H7' | 'SUPPLIER_H3' | 'SUPPLIER_H1'
  | 'DEBT_H7' | 'DEBT_H3' | 'DEBT_H1'
  | 'SYNC_FAILED' | 'BACKUP_FAILED' | 'SERVER_OFFLINE';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  link?: string;
}

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const mockNotifications: AppNotification[] = [
  { id: 'n-1', type: 'STOCK_LOW', title: 'Stok Menipis', message: 'Beras Super 5kg tersisa 4 pcs', isRead: false, createdAt: '2024-07-20T08:00:00', link: '/inventory/item-stock' },
  { id: 'n-2', type: 'STOCK_EXPIRED', title: 'Barang Hampir Expired', message: 'Susu Kental 385g expired dalam 14 hari', isRead: false, createdAt: '2024-07-20T08:05:00', link: '/inventory/expired-item' },
  { id: 'n-3', type: 'SUPPLIER_H3', title: 'Tagihan Supplier H-3', message: 'Tagihan UD Berkah Abadi jatuh tempo 3 hari lagi: Rp 800.000', isRead: false, createdAt: '2024-07-20T09:00:00', link: '/supplier/reminder' },
  { id: 'n-4', type: 'DEBT_H7', title: 'Hutang Pelanggan H-7', message: 'Pak RT belum bayar hutang Rp 500.000, jatuh tempo 7 hari', isRead: true, createdAt: '2024-07-19T10:00:00', link: '/debt/reminder' },
  { id: 'n-5', type: 'DEBT_H1', title: 'Hutang Pelanggan H-1', message: 'Bu Tini hutang jatuh tempo BESOK: Rp 400.000', isRead: false, createdAt: '2024-07-20T07:30:00', link: '/debt/reminder' },
  { id: 'n-6', type: 'SYNC_FAILED', title: 'Sinkronisasi Gagal', message: '3 transaksi offline belum berhasil disinkronkan', isRead: true, createdAt: '2024-07-19T22:00:00' },
  { id: 'n-7', type: 'BACKUP_FAILED', title: 'Backup Gagal', message: 'Backup otomatis gagal, periksa koneksi internet', isRead: true, createdAt: '2024-07-19T03:00:00' },
];

export const notificationMockService = {
  getAll: async (): Promise<AppNotification[]> => { await delay(); return [...mockNotifications]; },
  getById: async (id: string): Promise<AppNotification | undefined> => { await delay(); return mockNotifications.find((n) => n.id === id); },
  markRead: async (id: string): Promise<void> => {
    await delay(100);
    const n = mockNotifications.find((n) => n.id === id);
    if (n) n.isRead = true;
  },
  markAllRead: async (): Promise<void> => {
    await delay(200);
    mockNotifications.forEach((n) => { n.isRead = true; });
  },
  getUnreadCount: () => mockNotifications.filter((n) => !n.isRead).length,
};

export interface StoreProfile {
  name: string;
  address: string;
  phone: string;
  receiptFooter: string;
  logoUrl?: string;
}

export interface AppUser {
  id: string;
  name: string;
  role: 'OWNER' | 'ADMIN';
  loginMethod: 'GOOGLE' | 'INTERNAL';
  isActive: boolean;
  lastLogin?: string;
}

export interface PrinterConfig {
  type: 'BLUETOOTH' | 'USB' | 'NONE';
  name?: string;
  address?: string;
}

export interface BackupInfo {
  lastBackup: string;
  status: 'SUCCESS' | 'FAILED' | 'NEVER';
  autoBackup: boolean;
}

export interface SystemInfo {
  appVersion: string;
  dbVersion: string;
  offlineMode: boolean;
  pendingSyncCount: number;
  storageUsed: string;
}

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export let mockStoreProfile: StoreProfile = {
  name: 'Toko Mbah Uti', address: 'Jl. Pahlawan No. 10, Semarang',
  phone: '08123456789', receiptFooter: 'Terima kasih sudah berbelanja!',
};

export const mockUsers: AppUser[] = [
  { id: 'u-1', name: 'Owner (Tegar)', role: 'OWNER', loginMethod: 'GOOGLE', isActive: true, lastLogin: '2024-07-20T08:00' },
  { id: 'u-2', name: 'AdminRita', role: 'ADMIN', loginMethod: 'INTERNAL', isActive: true, lastLogin: '2024-07-20T07:45' },
  { id: 'u-3', name: 'AdminYola', role: 'ADMIN', loginMethod: 'INTERNAL', isActive: true, lastLogin: '2024-07-19T16:00' },
  { id: 'u-4', name: 'AdminIzaaz', role: 'ADMIN', loginMethod: 'INTERNAL', isActive: false },
  { id: 'u-5', name: 'AdminFitri', role: 'ADMIN', loginMethod: 'INTERNAL', isActive: true, lastLogin: '2024-07-18T14:30' },
];

export let mockPrinterConfig: PrinterConfig = { type: 'BLUETOOTH', name: 'POS-58mm', address: '00:11:22:33:44:55' };

export const mockBackupInfo: BackupInfo = {
  lastBackup: '2024-07-19T23:00:00', status: 'SUCCESS', autoBackup: true,
};

export const mockSystemInfo: SystemInfo = {
  appVersion: '1.0.0-beta', dbVersion: '20240720', offlineMode: false,
  pendingSyncCount: 3, storageUsed: '124 MB',
};

export const settingsMockService = {
  getStoreProfile: async (): Promise<StoreProfile> => { await delay(); return mockStoreProfile; },
  saveStoreProfile: async (data: StoreProfile): Promise<void> => { await delay(600); Object.assign(mockStoreProfile, data); },
  getUsers: async (): Promise<AppUser[]> => { await delay(); return mockUsers; },
  getPrinterConfig: async (): Promise<PrinterConfig> => { await delay(); return mockPrinterConfig; },
  savePrinterConfig: async (data: PrinterConfig): Promise<void> => { await delay(600); Object.assign(mockPrinterConfig, data); },
  getBackupInfo: async (): Promise<BackupInfo> => { await delay(); return mockBackupInfo; },
  getSystemInfo: async (): Promise<SystemInfo> => { await delay(); return mockSystemInfo; },
};

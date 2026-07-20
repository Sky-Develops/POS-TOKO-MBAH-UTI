'use client';
import React from 'react';
import SettingsCard from '@/components/settings/SettingsCard';

const MENU_GROUPS = [
  {
    title: 'Toko & Profil',
    items: [
      { href: '/settings/store', icon: '🏪', title: 'Profil Toko', description: 'Nama, alamat, dan struk' },
      { href: '/settings/user', icon: '👥', title: 'Manajemen User', description: 'Atur hak akses admin dan kasir' },
      { href: '/settings/multi-branch', icon: '🏢', title: 'Multi Cabang', description: 'Atur banyak toko', badge: 'Soon', badgeColor: 'bg-purple-100 text-purple-700' },
    ],
  },
  {
    title: 'Perangkat & Notifikasi',
    items: [
      { href: '/settings/printer', icon: '🖨️', title: 'Pengaturan Printer', description: 'Bluetooth atau USB thermal' },
      { href: '/settings/notification', icon: '🔔', title: 'Notifikasi', description: 'Atur notif stok dan hutang', badge: 'Soon', badgeColor: 'bg-gray-100 text-gray-500' },
    ],
  },
  {
    title: 'Sistem & Keamanan',
    items: [
      { href: '/settings/backup', icon: '💾', title: 'Backup & Restore', description: 'Amankan data ke cloud' },
      { href: '/settings/system', icon: '⚙️', title: 'Informasi Sistem', description: 'Versi aplikasi dan database' },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 sticky top-0 z-10 shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">⚙️ Pengaturan</h1>
      </div>

      <div className="px-4 py-6 space-y-6">
        {MENU_GROUPS.map((group) => (
          <div key={group.title}>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-1">{group.title}</h2>
            <div className="space-y-3">
              {group.items.map((item) => (
                <SettingsCard key={item.href} {...item} />
              ))}
            </div>
          </div>
        ))}
        
        <div className="pt-4 flex justify-center">
          <button className="text-sm font-semibold text-red-600 bg-red-50 px-6 py-2.5 rounded-full hover:bg-red-100 transition active:scale-95">
            Keluar (Logout)
          </button>
        </div>
      </div>
    </div>
  );
}

'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppNotification, notificationMockService } from '@/services/mock/notification';
import NotificationCard from '@/components/notification/NotificationCard';

type Filter = 'ALL' | 'UNREAD';

export default function NotificationPage() {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [filter, setFilter] = useState<Filter>('ALL');
  const [loading, setLoading] = useState(true);
  const [markingAll, setMarkingAll] = useState(false);

  const load = () => {
    notificationMockService.getAll().then((d) => { setNotifications(d); setLoading(false); });
  };

  useEffect(() => { load(); }, []);

  const filtered = filter === 'UNREAD' ? notifications.filter((n) => !n.isRead) : notifications;
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleMarkAll = async () => {
    setMarkingAll(true);
    await notificationMockService.markAllRead();
    load();
    setMarkingAll(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900">🔔 Notifikasi</h1>
            {unreadCount > 0 && <p className="text-xs text-blue-600 font-medium">{unreadCount} belum dibaca</p>}
          </div>
          {unreadCount > 0 && (
            <button onClick={handleMarkAll} disabled={markingAll}
              className="text-xs text-blue-600 font-semibold hover:underline disabled:opacity-50">
              {markingAll ? 'Menandai...' : 'Tandai semua dibaca'}
            </button>
          )}
        </div>
        <div className="flex gap-2">
          {(['ALL', 'UNREAD'] as Filter[]).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
              {f === 'ALL' ? 'Semua' : `Belum Dibaca${unreadCount > 0 ? ` (${unreadCount})` : ''}`}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 space-y-3">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg mb-1">Tidak ada notifikasi</p>
            <p className="text-sm">Semua sudah dibaca.</p>
          </div>
        ) : (
          filtered.map((n) => <NotificationCard key={n.id} notification={n} />)
        )}
      </div>
    </div>
  );
}

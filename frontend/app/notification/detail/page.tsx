'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppNotification, notificationMockService } from '@/services/mock/notification';
import Link from 'next/link';

export default function NotificationDetailPage() {
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get('id') ?? '';
  const [notif, setNotif] = useState<AppNotification | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    notificationMockService.getById(id).then(async (data) => {
      if (data && !data.isRead) await notificationMockService.markRead(id);
      setNotif(data ?? null);
      setLoading(false);
    });
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Detail Notifikasi</h1>
      </div>
      <div className="px-4 py-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : !notif ? (
          <p className="text-center text-gray-400 py-10">Notifikasi tidak ditemukan.</p>
        ) : (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="font-bold text-gray-900 text-base">{notif.title}</h2>
              <p className="text-xs text-gray-400 mt-1">{notif.createdAt.replace('T', ' ')}</p>
              <p className="text-sm text-gray-700 mt-4 leading-relaxed">{notif.message}</p>
            </div>
            {notif.link && (
              <Link href={notif.link}
                className="block text-center bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition">
                Lihat Detail →
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

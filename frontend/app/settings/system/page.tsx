'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { settingsMockService, SystemInfo } from '@/services/mock/settings';
import SystemInfoCard from '@/components/settings/SystemInfoCard';

export default function SystemInfoPage() {
  const router = useRouter();
  const [info, setInfo] = useState<SystemInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { settingsMockService.getSystemInfo().then((d) => { setInfo(d); setLoading(false); }); }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Informasi Sistem</h1>
      </div>
      <div className="px-4 py-4 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : info && (
          <>
            <SystemInfoCard info={info} />
            <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
               <h3 className="font-bold text-gray-900 text-sm mb-2">Diagnostic Data</h3>
               <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                 Kirim data diagnostik ke server untuk membantu pengembangan aplikasi jika terjadi crash.
               </p>
               <button className="w-full border-2 border-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl hover:bg-gray-50 transition text-sm">
                 Kirim Laporan Crash
               </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

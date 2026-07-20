'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { settingsMockService, BackupInfo } from '@/services/mock/settings';
import BackupSettings from '@/components/settings/BackupSettings';

export default function BackupSettingsPage() {
  const router = useRouter();
  const [info, setInfo] = useState<BackupInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { settingsMockService.getBackupInfo().then((d) => { setInfo(d); setLoading(false); }); }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Backup & Restore</h1>
      </div>
      <div className="px-4 py-4 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : info && (
          <>
            <BackupSettings info={info} />
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5">
              <h3 className="font-bold text-orange-900 text-sm mb-2">Restore Data</h3>
              <p className="text-xs text-orange-800 mb-4 leading-relaxed">
                Fitur restore akan menimpa seluruh data saat ini dengan data dari backup terakhir. Lakukan dengan hati-hati.
              </p>
              <button onClick={() => alert('Mock: Restore Data...')} className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2.5 rounded-xl transition text-sm">
                Restore dari Cloud
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

'use client';
import React, { useState } from 'react';
import { BackupInfo } from '@/services/mock/settings';

interface Props { info: BackupInfo; }

export default function BackupSettings({ info }: Props) {
  const [loading, setLoading] = useState(false);
  const [last, setLast] = useState(info.lastBackup);
  
  const handleBackup = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLast(new Date().toISOString().slice(0, 19).replace('T', ' '));
    setLoading(false);
    alert('Backup manual berhasil disimpan ke cloud mock.');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div>
          <p className="font-semibold text-gray-900 text-sm">Status Backup Otomatis</p>
          <p className="text-xs text-gray-500 mt-0.5">Berjalan setiap pukul 23:00</p>
        </div>
        <div className={`w-10 h-6 rounded-full flex items-center p-1 cursor-pointer transition ${info.autoBackup ? 'bg-green-500 justify-end' : 'bg-gray-300 justify-start'}`}>
          <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
        </div>
      </div>

      <div>
        <p className="text-xs text-gray-500 mb-1">Terakhir Berhasil Backup</p>
        <p className="font-bold text-gray-900">{last.replace('T', ' ')}</p>
      </div>

      <button onClick={handleBackup} disabled={loading}
        className="w-full bg-blue-50 text-blue-700 font-semibold py-3 rounded-xl hover:bg-blue-100 transition mt-2">
        {loading ? 'Memproses Backup...' : 'Backup Manual Sekarang'}
      </button>
      
      <p className="text-[10px] text-gray-400 text-center mt-2">Data disimpan terenkripsi di Google Drive Owner.</p>
    </div>
  );
}

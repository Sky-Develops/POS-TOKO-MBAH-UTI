'use client';
import React, { useState } from 'react';
import { PrinterConfig } from '@/services/mock/settings';

interface Props {
  initial: PrinterConfig;
  onSubmit: (data: PrinterConfig) => void;
  loading?: boolean;
}

export default function PrinterSettings({ initial, onSubmit, loading = false }: Props) {
  const [config, setConfig] = useState<PrinterConfig>(initial);

  const testPrint = () => alert('Mock: Mencetak test print...');

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Tipe Printer</label>
        <div className="grid grid-cols-3 gap-2">
          {(['NONE', 'BLUETOOTH', 'USB'] as const).map((t) => (
            <button
              key={t} type="button"
              onClick={() => setConfig({ ...config, type: t })}
              className={`py-2 text-xs font-bold rounded-xl border transition ${
                config.type === t ? 'bg-blue-50 border-blue-500 text-blue-700' : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              {t === 'NONE' ? 'Tidak Ada' : t}
            </button>
          ))}
        </div>
      </div>

      {config.type !== 'NONE' && (
        <div className="space-y-4 pt-2 border-t border-gray-100">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Printer</label>
            <input type="text" value={config.name || ''} onChange={(e) => setConfig({ ...config, name: e.target.value })}
              placeholder="Contoh: POS-58" className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Alamat (MAC / Port)</label>
            <input type="text" value={config.address || ''} onChange={(e) => setConfig({ ...config, address: e.target.value })}
              placeholder="00:11:22:33:44:55" className="w-full border border-gray-300 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
          </div>
          <button type="button" onClick={testPrint} className="w-full bg-gray-100 text-gray-700 font-semibold py-2 rounded-xl text-sm hover:bg-gray-200">
            🖨️ Test Print
          </button>
        </div>
      )}

      <button onClick={() => onSubmit(config)} disabled={loading}
        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-50">
        {loading ? 'Menyimpan...' : 'Simpan Pengaturan'}
      </button>
    </div>
  );
}

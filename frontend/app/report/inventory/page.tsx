'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { reportMockService, InventoryReportItem } from '@/services/mock/report';
import ReportExportButton from '@/components/report/ReportExportButton';

const STATUS_BADGE: Record<InventoryReportItem['status'], string> = {
  OK: 'bg-green-100 text-green-700',
  LOW: 'bg-yellow-100 text-yellow-700',
  EXPIRED: 'bg-red-100 text-red-700',
};

export default function InventoryReportPage() {
  const router = useRouter();
  const [data, setData] = useState<InventoryReportItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { reportMockService.getInventoryReport().then((d) => { setData(d); setLoading(false); }); }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
          <h1 className="text-xl font-bold text-gray-900">Laporan Inventori</h1>
        </div>
        <ReportExportButton onExport={() => alert('Export Excel')} />
      </div>
      <div className="px-4 py-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-4 py-3 text-left">Barang</th>
                  <th className="px-4 py-3 text-right">Stok</th>
                  <th className="px-4 py-3 text-right">Terjual</th>
                  <th className="px-4 py-3 text-right">Pendapatan</th>
                  <th className="px-4 py-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {data.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{d.itemName}</p>
                      <p className="text-xs text-gray-400">{d.category}</p>
                    </td>
                    <td className="px-4 py-3 text-right">{d.stock}</td>
                    <td className="px-4 py-3 text-right text-green-600">{d.sold}</td>
                    <td className="px-4 py-3 text-right font-semibold">Rp {d.revenue.toLocaleString('id-ID')}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_BADGE[d.status]}`}>{d.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

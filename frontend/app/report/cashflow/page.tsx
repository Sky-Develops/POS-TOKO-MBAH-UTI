'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { reportMockService, CashFlowItem } from '@/services/mock/report';
import ReportExportButton from '@/components/report/ReportExportButton';

export default function CashFlowReportPage() {
  const router = useRouter();
  const [data, setData] = useState<CashFlowItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { reportMockService.getCashFlow().then((d) => { setData(d); setLoading(false); }); }, []);

  const totalIn = data.reduce((s, d) => s + d.income, 0);
  const totalOut = data.reduce((s, d) => s + d.expense, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
          <h1 className="text-xl font-bold text-gray-900">Arus Kas</h1>
        </div>
        <ReportExportButton onExport={() => alert('Export Excel')} />
      </div>
      <div className="px-4 py-4 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="bg-green-50 rounded-xl p-3 text-green-700">
                <p className="text-xs font-medium">Total Masuk</p>
                <p className="font-bold">Rp {totalIn.toLocaleString('id-ID')}</p>
              </div>
              <div className="bg-red-50 rounded-xl p-3 text-red-700">
                <p className="text-xs font-medium">Total Keluar</p>
                <p className="font-bold">Rp {totalOut.toLocaleString('id-ID')}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-3 text-blue-700">
                <p className="text-xs font-medium">Net Cash</p>
                <p className="font-bold">Rp {(totalIn - totalOut).toLocaleString('id-ID')}</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-3 text-left">Tanggal</th>
                    <th className="px-4 py-3 text-right">Masuk</th>
                    <th className="px-4 py-3 text-right">Keluar</th>
                    <th className="px-4 py-3 text-right">Net</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {data.map((d) => (
                    <tr key={d.date} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">{d.date}</td>
                      <td className="px-4 py-3 text-right text-green-600">+{d.income.toLocaleString('id-ID')}</td>
                      <td className="px-4 py-3 text-right text-red-600">-{d.expense.toLocaleString('id-ID')}</td>
                      <td className="px-4 py-3 text-right font-semibold">Rp {d.net.toLocaleString('id-ID')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DailySales, reportMockService } from '@/services/mock/report';
import ReportChart from '@/components/report/ReportChart';
import ReportExportButton from '@/components/report/ReportExportButton';

export default function DailyReportPage() {
  const router = useRouter();
  const [data, setData] = useState<DailySales[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { reportMockService.getDailySales().then((d) => { setData(d); setLoading(false); }); }, []);

  const total = data.reduce((s, d) => s + d.grossIncome, 0);
  const totalNet = data.reduce((s, d) => s + d.netIncome, 0);
  const totalTrx = data.reduce((s, d) => s + d.totalTransactions, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
          <h1 className="text-xl font-bold text-gray-900">Laporan Harian</h1>
        </div>
        <ReportExportButton onExport={() => alert('Export Excel')} />
      </div>
      <div className="px-4 py-4 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Omset Kotor', value: `Rp ${total.toLocaleString('id-ID')}`, color: 'bg-green-50 text-green-700' },
                { label: 'Omset Bersih', value: `Rp ${totalNet.toLocaleString('id-ID')}`, color: 'bg-blue-50 text-blue-700' },
                { label: 'Transaksi', value: String(totalTrx), color: 'bg-gray-50 text-gray-700' },
              ].map((m) => (
                <div key={m.label} className={`${m.color} rounded-xl p-3`}>
                  <p className="text-[10px] font-medium uppercase">{m.label}</p>
                  <p className="font-bold text-sm mt-1">{m.value}</p>
                </div>
              ))}
            </div>
            <ReportChart data={data} />
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-3 text-left">Tanggal</th>
                    <th className="px-4 py-3 text-right">Kotor</th>
                    <th className="px-4 py-3 text-right">Bersih</th>
                    <th className="px-4 py-3 text-right">Trx</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {data.map((d) => (
                    <tr key={d.date}>
                      <td className="px-4 py-3 font-medium">{d.date}</td>
                      <td className="px-4 py-3 text-right text-green-600">Rp {d.grossIncome.toLocaleString('id-ID')}</td>
                      <td className="px-4 py-3 text-right">Rp {d.netIncome.toLocaleString('id-ID')}</td>
                      <td className="px-4 py-3 text-right">{d.totalTransactions}</td>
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

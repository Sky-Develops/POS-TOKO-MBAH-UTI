'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { reportMockService, DailySales } from '@/services/mock/report';
import ReportExportButton from '@/components/report/ReportExportButton';

const MONTHS = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

interface MonthlyRow { month: string; grossIncome: number; netIncome: number; totalTransactions: number; }

export default function MonthlyReportPage() {
  const router = useRouter();
  const [rows, setRows] = useState<MonthlyRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportMockService.getDailySales().then((daily: DailySales[]) => {
      // Group by month (mock: all same month, expand with mock data)
      const monthlyMap: Record<string, MonthlyRow> = {};
      MONTHS.slice(0, 7).forEach((m, i) => {
        monthlyMap[m] = {
          month: m, grossIncome: (i + 1) * 12000000 + Math.random() * 5000000,
          netIncome: (i + 1) * 8000000 + Math.random() * 3000000,
          totalTransactions: (i + 1) * 200 + Math.floor(Math.random() * 100),
        };
      });
      setRows(Object.values(monthlyMap));
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
          <h1 className="text-xl font-bold text-gray-900">Laporan Bulanan</h1>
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
                  <th className="px-4 py-3 text-left">Bulan</th>
                  <th className="px-4 py-3 text-right">Omset Kotor</th>
                  <th className="px-4 py-3 text-right">Omset Bersih</th>
                  <th className="px-4 py-3 text-right">Transaksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {rows.map((r) => (
                  <tr key={r.month} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{r.month} 2024</td>
                    <td className="px-4 py-3 text-right text-green-600">Rp {Math.round(r.grossIncome).toLocaleString('id-ID')}</td>
                    <td className="px-4 py-3 text-right">Rp {Math.round(r.netIncome).toLocaleString('id-ID')}</td>
                    <td className="px-4 py-3 text-right">{r.totalTransactions}</td>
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

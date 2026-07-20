'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { reportMockService, ReportSummary } from '@/services/mock/report';
import ReportExportButton from '@/components/report/ReportExportButton';

export default function ProfitReportPage() {
  const router = useRouter();
  const [summary, setSummary] = useState<ReportSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { reportMockService.getSummary().then((s) => { setSummary(s); setLoading(false); }); }, []);

  const margin = summary ? Math.round((summary.netIncome / summary.grossIncome) * 100) : 0;
  const expenses = summary ? summary.grossIncome - summary.netIncome : 0;

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
          <h1 className="text-xl font-bold text-gray-900">Laporan Profit</h1>
        </div>
        <ReportExportButton onExport={() => alert('Export Excel')} />
      </div>
      <div className="px-4 py-4 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : summary && (
          <>
            <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-5 text-white">
              <p className="text-sm text-green-100">Net Profit (Periode Ini)</p>
              <p className="text-3xl font-bold mt-1">Rp {summary.netIncome.toLocaleString('id-ID')}</p>
              <p className="text-sm text-green-200 mt-1">Margin: {margin}%</p>
            </div>
            {[
              { label: 'Total Omset', value: `Rp ${summary.grossIncome.toLocaleString('id-ID')}`, color: 'bg-blue-50 text-blue-700' },
              { label: 'Total HPP & Biaya', value: `Rp ${expenses.toLocaleString('id-ID')}`, color: 'bg-red-50 text-red-700' },
              { label: 'Laba Bersih', value: `Rp ${summary.netIncome.toLocaleString('id-ID')}`, color: 'bg-green-50 text-green-700' },
              { label: 'Margin Keuntungan', value: `${margin}%`, color: 'bg-purple-50 text-purple-700' },
            ].map((r) => (
              <div key={r.label} className={`${r.color} rounded-xl p-4 flex justify-between items-center`}>
                <span className="text-sm font-medium">{r.label}</span>
                <span className="font-bold">{r.value}</span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

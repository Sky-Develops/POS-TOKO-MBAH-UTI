'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import ReportExportButton from '@/components/report/ReportExportButton';

const YEARLY_DATA = [
  { year: '2022', grossIncome: 80000000, netIncome: 55000000, transactions: 1820 },
  { year: '2023', grossIncome: 126000000, netIncome: 89000000, transactions: 2940 },
  { year: '2024', grossIncome: 84000000, netIncome: 61000000, transactions: 1650 },
];

export default function YearlyReportPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
          <h1 className="text-xl font-bold text-gray-900">Laporan Tahunan</h1>
        </div>
        <ReportExportButton onExport={() => alert('Export Excel')} />
      </div>
      <div className="px-4 py-4 space-y-4">
        {YEARLY_DATA.map((y) => (
          <div key={y.year} className="bg-white rounded-2xl shadow-sm p-5">
            <h3 className="font-bold text-gray-900 text-base mb-3">Tahun {y.year}</h3>
            <dl className="grid grid-cols-3 gap-4 text-sm">
              <div className="bg-green-50 rounded-xl p-3">
                <dt className="text-xs text-green-600 mb-1">Omset Kotor</dt>
                <dd className="font-bold text-green-700">Rp {y.grossIncome.toLocaleString('id-ID')}</dd>
              </div>
              <div className="bg-blue-50 rounded-xl p-3">
                <dt className="text-xs text-blue-600 mb-1">Omset Bersih</dt>
                <dd className="font-bold text-blue-700">Rp {y.netIncome.toLocaleString('id-ID')}</dd>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <dt className="text-xs text-gray-500 mb-1">Transaksi</dt>
                <dd className="font-bold text-gray-700">{y.transactions.toLocaleString('id-ID')}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}

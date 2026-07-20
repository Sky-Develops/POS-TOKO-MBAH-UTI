'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { reportMockService, ReportSummary, DailySales } from '@/services/mock/report';
import ReportSummaryGrid from '@/components/report/ReportSummary';
import ReportChart from '@/components/report/ReportChart';
import ReportExportButton from '@/components/report/ReportExportButton';

const NAV_ITEMS = [
  { href: '/report/daily', label: '📅 Harian' },
  { href: '/report/monthly', label: '🗓️ Bulanan' },
  { href: '/report/yearly', label: '📆 Tahunan' },
  { href: '/report/profit', label: '💹 Profit' },
  { href: '/report/cashflow', label: '💸 Arus Kas' },
  { href: '/report/inventory', label: '📦 Inventori' },
];

export default function ReportPage() {
  const [summary, setSummary] = useState<ReportSummary | null>(null);
  const [dailyData, setDailyData] = useState<DailySales[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([reportMockService.getSummary(), reportMockService.getDailySales()])
      .then(([s, d]) => { setSummary(s); setDailyData(d); setLoading(false); });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xl font-bold text-gray-900">📊 Laporan</h1>
          <ReportExportButton onExport={() => alert('Export Excel (coming soon)')} />
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Quick nav */}
        <div className="grid grid-cols-3 gap-2">
          {NAV_ITEMS.map((n) => (
            <Link key={n.href} href={n.href}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 text-center text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition">
              {n.label}
            </Link>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <>
            {summary && <ReportSummaryGrid summary={summary} />}
            <ReportChart data={dailyData} />
          </>
        )}
      </div>
    </div>
  );
}

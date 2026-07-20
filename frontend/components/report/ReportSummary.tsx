'use client';
import React from 'react';
import { ReportSummary } from '@/services/mock/report';
import ReportCard from './ReportCard';

interface Props { summary: ReportSummary; }

const fmt = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

export default function ReportSummaryGrid({ summary }: Props) {
  const metrics = [
    { label: 'Penghasilan Kotor', value: fmt(summary.grossIncome), icon: '💰', color: 'green' as const },
    { label: 'Penghasilan Bersih', value: fmt(summary.netIncome), icon: '✨', color: 'blue' as const },
    { label: 'Total Transaksi', value: String(summary.totalTransactions), icon: '🧾', color: 'blue' as const },
    { label: 'Item Terjual', value: String(summary.totalItemsSold), icon: '📦', color: 'green' as const },
    { label: 'Stok Menipis', value: `${summary.lowStockCount} item`, icon: '⚠️', color: 'yellow' as const },
    { label: 'Barang Expired', value: `${summary.expiredCount} item`, icon: '🚨', color: 'red' as const },
    { label: 'Hutang Pelanggan', value: fmt(summary.customerDebt), icon: '📖', color: 'red' as const },
    { label: 'Hutang Supplier', value: fmt(summary.supplierDebt), icon: '🏭', color: 'yellow' as const },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {metrics.map((m) => <ReportCard key={m.label} {...m} />)}
    </div>
  );
}

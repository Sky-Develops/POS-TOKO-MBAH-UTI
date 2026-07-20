'use client';
import React from 'react';
import { Purchase } from '@/services/mock/purchase';
import { useRouter } from 'next/navigation';
import PurchaseStatusBadge from './PurchaseStatusBadge';

interface Props { purchases: Purchase[]; }

export default function PurchaseTable({ purchases }: Props) {
  const router = useRouter();
  if (purchases.length === 0) {
    return <div className="bg-white rounded-xl p-8 text-center text-gray-400 text-sm">Belum ada purchase order.</div>;
  }
  return (
    <div className="overflow-x-auto rounded-xl shadow-sm">
      <table className="min-w-full bg-white text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-4 py-3 text-left">Nomor PO</th>
            <th className="px-4 py-3 text-left">Supplier</th>
            <th className="px-4 py-3 text-left">Tanggal</th>
            <th className="px-4 py-3 text-right">Total</th>
            <th className="px-4 py-3 text-center">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {purchases.map((p) => (
            <tr key={p.id} className="hover:bg-blue-50 cursor-pointer transition-colors" onClick={() => router.push(`/purchase/detail?id=${p.id}`)}>
              <td className="px-4 py-3 font-medium text-gray-900">{p.purchaseNo}</td>
              <td className="px-4 py-3 text-gray-600">{p.supplierName}</td>
              <td className="px-4 py-3 text-gray-500">{p.date}</td>
              <td className="px-4 py-3 text-right font-semibold">Rp {p.total.toLocaleString('id-ID')}</td>
              <td className="px-4 py-3 text-center"><PurchaseStatusBadge status={p.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

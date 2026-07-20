'use client';
import React from 'react';
import { PurchaseItem } from '@/services/mock/purchase';

interface Props { items: PurchaseItem[]; }

export default function PurchaseItemTable({ items }: Props) {
  if (items.length === 0) {
    return <div className="bg-gray-50 rounded-xl p-6 text-center text-gray-400 text-sm">Belum ada item ditambahkan.</div>;
  }
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100">
      <table className="min-w-full bg-white text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-3 py-2 text-left">Item</th>
            <th className="px-3 py-2 text-right">Qty</th>
            <th className="px-3 py-2 text-right">Harga Kulak</th>
            <th className="px-3 py-2 text-right">Subtotal</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {items.map((i) => (
            <tr key={i.id}>
              <td className="px-3 py-2 font-medium text-gray-900">{i.itemName}</td>
              <td className="px-3 py-2 text-right text-gray-600">{i.qty}</td>
              <td className="px-3 py-2 text-right text-gray-600">Rp {i.buyPrice.toLocaleString('id-ID')}</td>
              <td className="px-3 py-2 text-right font-semibold">Rp {i.subtotal.toLocaleString('id-ID')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

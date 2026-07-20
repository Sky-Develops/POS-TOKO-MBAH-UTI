'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Purchase, purchaseMockService, PurchaseStatus } from '@/services/mock/purchase';
import PurchaseCard from '@/components/purchase/PurchaseCard';
import PurchaseTable from '@/components/purchase/PurchaseTable';

type Filter = 'ALL' | PurchaseStatus;
const FILTERS: Filter[] = ['ALL', 'DRAFT', 'ORDERED', 'RECEIVED', 'COMPLETED', 'CANCELLED'];

export default function PurchaseListPage() {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [filter, setFilter] = useState<Filter>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    purchaseMockService.getPurchases().then((d) => { setPurchases(d); setLoading(false); });
  }, []);

  const filtered = filter === 'ALL' ? purchases : purchases.filter((p) => p.status === filter);

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900">🛒 Purchase Order</h1>
          <Link href="/purchase/create" className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-blue-700 transition">
            + Buat PO
          </Link>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold transition flex-shrink-0 ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
              {f === 'ALL' ? 'Semua' : f}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400"><p className="font-medium">Tidak ada purchase order</p></div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
              {filtered.map((p) => <PurchaseCard key={p.id} purchase={p} />)}
            </div>
            <div className="hidden md:block"><PurchaseTable purchases={filtered} /></div>
          </>
        )}
      </div>
    </div>
  );
}

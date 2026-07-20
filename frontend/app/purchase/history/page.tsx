'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Purchase, purchaseMockService } from '@/services/mock/purchase';
import PurchaseCard from '@/components/purchase/PurchaseCard';

export default function PurchaseHistoryPage() {
  const router = useRouter();
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    purchaseMockService.getPurchases().then((d) => {
      setPurchases(d.filter((p) => p.status === 'COMPLETED' || p.status === 'CANCELLED'));
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Riwayat Pembelian</h1>
      </div>
      <div className="px-4 py-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : purchases.length === 0 ? (
          <p className="text-center text-gray-400 py-10">Belum ada riwayat pembelian.</p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {purchases.map((p) => <PurchaseCard key={p.id} purchase={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}

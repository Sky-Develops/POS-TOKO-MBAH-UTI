'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { MemberTransaction, memberMockService } from '@/services/mock/member';
import MemberTransactionHistory from '@/components/member/MemberTransactionHistory';

export default function MemberHistoryPage() {
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get('id') ?? '';

  const [transactions, setTransactions] = useState<MemberTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    memberMockService.getTransactions(id).then((data) => {
      setTransactions(data);
      setLoading(false);
    });
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Riwayat Belanja</h1>
      </div>

      <div className="px-4 py-4 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <MemberTransactionHistory transactions={transactions} />
        )}
      </div>
    </div>
  );
}

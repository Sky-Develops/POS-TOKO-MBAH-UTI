'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Member, PointHistory, memberMockService } from '@/services/mock/member';
import MemberPointCard from '@/components/member/MemberPointCard';
import MemberPointHistory from '@/components/member/MemberPointHistory';

export default function MemberPointPage() {
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get('id') ?? '';

  const [member, setMember] = useState<Member | null>(null);
  const [history, setHistory] = useState<PointHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      memberMockService.getMemberById(id),
      memberMockService.getPointHistory(id),
    ]).then(([m, h]) => {
      setMember(m ?? null);
      setHistory(h);
      setLoading(false);
    });
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Point Member</h1>
      </div>

      <div className="px-4 py-4 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : member ? (
          <>
            <MemberPointCard member={member} />
            <MemberPointHistory history={history} />
          </>
        ) : (
          <p className="text-center text-gray-400 py-10">Member tidak ditemukan.</p>
        )}
      </div>
    </div>
  );
}

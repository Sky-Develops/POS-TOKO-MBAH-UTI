'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import MemberForm from '@/components/member/MemberForm';
import { mockMembers } from '@/services/mock/member';

export default function MemberCreatePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (data: any) => {
    setLoading(true);
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 700));
    
    // Mock save
    mockMembers.unshift({
      ...data,
      id: `mbr-${Date.now()}`,
      joinDate: new Date().toISOString().split('T')[0],
      totalSpend: 0,
      totalPoint: 0,
    });
    
    setLoading(false);
    setSuccess(true);
    setTimeout(() => router.push('/member'), 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3">
        <button onClick={() => router.back()} className="text-gray-500 hover:text-gray-900 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Tambah Member</h1>
      </div>

      <div className="px-4 py-6">
        {success ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm text-center">
            ✅ Member berhasil ditambahkan! Mengalihkan...
          </div>
        ) : (
          <MemberForm
            onSubmit={handleSubmit}
            loading={loading}
            submitLabel="Tambah Member"
          />
        )}
      </div>
    </div>
  );
}

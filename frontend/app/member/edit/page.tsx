'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Member, memberMockService, mockMembers } from '@/services/mock/member';
import MemberForm from '@/components/member/MemberForm';

export default function MemberEditPage() {
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get('id') ?? '';

  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    memberMockService.getMemberById(id).then((data) => {
      setMember(data ?? null);
      setLoading(false);
    });
  }, [id]);

  const handleSubmit = async (data: any) => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    
    // Mock update
    const idx = mockMembers.findIndex((m) => m.id === id);
    if (idx !== -1) Object.assign(mockMembers[idx], data);
    
    setSaving(false);
    setSuccess(true);
    setTimeout(() => router.push(`/member/detail?id=${id}`), 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Edit Member</h1>
      </div>

      <div className="px-4 py-4">
        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        {!loading && !member && (
          <p className="text-gray-500 text-sm text-center py-10">Member tidak ditemukan.</p>
        )}
        {!loading && member && !success && (
          <MemberForm
            initial={member}
            onSubmit={handleSubmit}
            loading={saving}
            submitLabel="Simpan Perubahan"
          />
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm text-center">
            ✅ Perubahan berhasil disimpan! Mengalihkan...
          </div>
        )}
      </div>
    </div>
  );
}

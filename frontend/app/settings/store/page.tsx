'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { settingsMockService, StoreProfile } from '@/services/mock/settings';
import StoreProfileForm from '@/components/settings/StoreProfileForm';

export default function StoreProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<StoreProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => { settingsMockService.getStoreProfile().then((d) => { setProfile(d); setLoading(false); }); }, []);

  const handleSubmit = async (data: StoreProfile) => {
    setSaving(true);
    await settingsMockService.saveStoreProfile(data);
    setSaving(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Profil Toko</h1>
      </div>
      <div className="px-4 py-4 space-y-4">
        {success && <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm text-center">✅ Profil berhasil disimpan!</div>}
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : profile && (
          <StoreProfileForm initial={profile} onSubmit={handleSubmit} loading={saving} />
        )}
      </div>
    </div>
  );
}

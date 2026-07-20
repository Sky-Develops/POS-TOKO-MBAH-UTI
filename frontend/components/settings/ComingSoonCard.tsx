'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

interface Props { featureName: string; }

export default function ComingSoonCard({ featureName }: Props) {
  const router = useRouter();
  
  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">{featureName}</h1>
      </div>
      <div className="px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="text-6xl mb-4">🚀</div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Coming Soon</h2>
        <p className="text-sm text-gray-500 max-w-xs">
          Fitur {featureName} sedang dalam tahap pengembangan dan akan hadir pada pembaruan berikutnya.
        </p>
        <button onClick={() => router.back()} className="mt-8 bg-gray-900 text-white font-semibold px-6 py-2.5 rounded-full hover:bg-gray-800 transition">
          Kembali
        </button>
      </div>
    </div>
  );
}

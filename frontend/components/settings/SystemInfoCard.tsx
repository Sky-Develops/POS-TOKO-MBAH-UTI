'use client';
import React from 'react';
import { SystemInfo } from '@/services/mock/settings';

interface Props { info: SystemInfo; }

export default function SystemInfoCard({ info }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <h3 className="font-bold text-gray-900 text-sm mb-4">Informasi Sistem</h3>
      <dl className="space-y-3 text-sm">
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <dt className="text-gray-500">Versi Aplikasi</dt>
          <dd className="font-medium text-gray-900">{info.appVersion}</dd>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <dt className="text-gray-500">Versi Database</dt>
          <dd className="font-medium text-gray-900">{info.dbVersion}</dd>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <dt className="text-gray-500">Penyimpanan Offline</dt>
          <dd className="font-medium text-gray-900">{info.storageUsed}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-gray-500">Pending Sync</dt>
          <dd className={`font-medium ${info.pendingSyncCount > 0 ? 'text-orange-500' : 'text-green-500'}`}>
            {info.pendingSyncCount} Item
          </dd>
        </div>
      </dl>
    </div>
  );
}

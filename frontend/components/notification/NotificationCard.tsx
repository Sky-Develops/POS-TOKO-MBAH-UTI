'use client';
import React from 'react';
import { AppNotification, NotificationType } from '@/services/mock/notification';
import { useRouter } from 'next/navigation';

interface Props { notification: AppNotification; }

const TYPE_CONFIG: Record<NotificationType, { icon: string; color: string }> = {
  STOCK_LOW: { icon: '📦', color: 'bg-yellow-100 text-yellow-700' },
  STOCK_EXPIRED: { icon: '🚨', color: 'bg-red-100 text-red-700' },
  SUPPLIER_H7: { icon: '🏭', color: 'bg-yellow-100 text-yellow-700' },
  SUPPLIER_H3: { icon: '🏭', color: 'bg-orange-100 text-orange-700' },
  SUPPLIER_H1: { icon: '🏭', color: 'bg-red-100 text-red-700' },
  DEBT_H7: { icon: '📖', color: 'bg-yellow-100 text-yellow-700' },
  DEBT_H3: { icon: '📖', color: 'bg-orange-100 text-orange-700' },
  DEBT_H1: { icon: '📖', color: 'bg-red-100 text-red-700' },
  SYNC_FAILED: { icon: '🔄', color: 'bg-purple-100 text-purple-700' },
  BACKUP_FAILED: { icon: '💾', color: 'bg-gray-100 text-gray-700' },
  SERVER_OFFLINE: { icon: '🌐', color: 'bg-red-100 text-red-700' },
};

export default function NotificationCard({ notification }: Props) {
  const router = useRouter();
  const config = TYPE_CONFIG[notification.type];
  const timeAgo = notification.createdAt.slice(0, 16).replace('T', ' ');

  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border p-4 cursor-pointer hover:shadow-md transition-all active:scale-[0.99] ${
        notification.isRead ? 'border-gray-100 opacity-70' : 'border-blue-200'
      }`}
      onClick={() => router.push(`/notification/detail?id=${notification.id}`)}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg ${config.color}`}>
          {config.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className={`text-sm font-semibold ${notification.isRead ? 'text-gray-600' : 'text-gray-900'}`}>
              {notification.title}
            </p>
            {!notification.isRead && (
              <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1.5" />
            )}
          </div>
          <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{notification.message}</p>
          <p className="text-[10px] text-gray-400 mt-1">{timeAgo}</p>
        </div>
      </div>
    </div>
  );
}

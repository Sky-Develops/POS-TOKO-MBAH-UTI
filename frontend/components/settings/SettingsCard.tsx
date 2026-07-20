'use client';
import React from 'react';
import Link from 'next/link';

interface Props {
  href: string;
  icon: string;
  title: string;
  description?: string;
  badge?: string;
  badgeColor?: string;
}

export default function SettingsCard({ href, icon, title, description, badge, badgeColor = 'bg-gray-100 text-gray-600' }: Props) {
  return (
    <Link href={href}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 hover:shadow-md hover:border-blue-200 active:scale-[0.98] transition-all cursor-pointer">
      <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-semibold text-gray-900 text-sm">{title}</p>
          {badge && <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold flex-shrink-0 ${badgeColor}`}>{badge}</span>}
        </div>
        {description && <p className="text-xs text-gray-500 mt-0.5 truncate">{description}</p>}
      </div>
      <span className="text-gray-300 text-lg">›</span>
    </Link>
  );
}

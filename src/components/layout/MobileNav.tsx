'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Home, Search, PlusCircle, User, Shield } from 'lucide-react';

export default function MobileNav() {
  const pathname = usePathname();
  const { currentUser, isAuthenticated } = useAuth();

  const isAdmin = currentUser?.role === 'admin';

  const navItems = isAdmin
    ? [
        { href: '/', icon: Home, label: 'ホーム' },
        { href: '/admin', icon: Shield, label: '管理' },
        { href: '/admin/requests', icon: Search, label: '依頼' },
        { href: '/admin/points', icon: PlusCircle, label: 'ポイント' },
      ]
    : [
        { href: '/', icon: Home, label: 'ホーム' },
        { href: '/check', icon: Search, label: 'チェック' },
        { href: '/request', icon: PlusCircle, label: '出品依頼' },
        { href: isAuthenticated ? '/mypage' : '/login', icon: User, label: isAuthenticated ? 'マイページ' : 'ログイン' },
      ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 z-50 safe-area-bottom">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-colors min-w-[64px] ${
                isActive
                  ? 'text-indigo-600'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <item.icon className={`h-5 w-5 mb-0.5 ${isActive ? 'stroke-[2.5]' : ''}`} />
              <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

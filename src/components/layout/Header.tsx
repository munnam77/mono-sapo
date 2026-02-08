'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { getAvatarGradient, getJapaneseInitial } from '@/lib/utils';
import { Package, LogOut, LayoutDashboard, Shield } from 'lucide-react';

export default function Header() {
  const { currentUser, logout, isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Package className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-extrabold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              モノサポ
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link href="/check" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
              出品チェック
            </Link>
            <Link href="/request" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
              出品依頼
            </Link>
            {isAuthenticated && currentUser?.role === 'user' && (
              <Link href="/mypage" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                マイページ
              </Link>
            )}
            {isAuthenticated && currentUser?.role === 'admin' && (
              <Link href="/admin" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                <span className="flex items-center"><Shield className="h-4 w-4 mr-1" />管理画面</span>
              </Link>
            )}
          </nav>

          {/* Auth */}
          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <Link href={currentUser?.role === 'admin' ? '/admin' : '/mypage'} className="hidden md:flex items-center space-x-2 hover:opacity-80 transition-opacity">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarGradient(currentUser?.name || '')} flex items-center justify-center shadow-sm`}>
                    <span className="text-xs font-bold text-white">{getJapaneseInitial(currentUser?.name || '')}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-700">{currentUser?.name}</span>
                </Link>
                <Button variant="ghost" size="sm" onClick={logout} className="text-gray-500 hover:text-red-500">
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Link href="/login">
                <Button size="sm" className="bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white shadow-md">
                  ログイン
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

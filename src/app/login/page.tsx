'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useRequestDraft } from '@/contexts/RequestContext';
import { getAvatarGradient, getJapaneseInitial } from '@/lib/utils';
import { Package, User, Shield, ArrowRight, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const { hasDraft } = useRequestDraft();
  const router = useRouter();

  const handleLogin = (userId: string, role: string) => {
    login(userId);
    if (hasDraft && role === 'user') {
      router.push('/request');
    } else if (role === 'admin') {
      router.push('/admin');
    } else {
      router.push('/mypage');
    }
  };

  const demoUsers = [
    { id: 'user-1', name: '田中 太郎', role: 'user' as const, description: 'リピーターユーザー。複数の出品実績あり。ポイント残高あり。', icon: User, gradient: 'from-indigo-500 to-blue-600' },
    { id: 'user-2', name: '佐藤 花子', role: 'user' as const, description: 'ブランド品を中心に出品。高額取引の実績あり。', icon: Sparkles, gradient: 'from-pink-500 to-rose-600' },
    { id: 'admin-1', name: '管理者', role: 'admin' as const, description: 'システム管理者。全機能にアクセス可能。', icon: Shield, gradient: 'from-gray-700 to-gray-900' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 md:py-16">
      <div className="container mx-auto px-4 max-w-lg">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
            <Package className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">ログイン</h1>
          <p className="text-gray-500">モノサポにログインして出品管理を始めましょう</p>
        </div>

        {hasDraft && (
          <div className="mb-6 bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex items-start space-x-3">
            <Package className="h-5 w-5 text-indigo-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-indigo-800">入力中の依頼があります</p>
              <p className="text-xs text-indigo-600 mt-1">ログイン後、入力内容は引き継がれます。</p>
            </div>
          </div>
        )}

        <Card className="shadow-xl border-0 overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-500 to-blue-600 px-6 py-4">
            <h2 className="text-lg font-bold text-white">デモログイン</h2>
            <p className="text-indigo-100 text-sm">アカウントを選択してワンクリックログイン</p>
          </div>
          <CardContent className="p-4 md:p-6 space-y-3">
            {demoUsers.map((user) => (
              <button
                key={user.id}
                onClick={() => handleLogin(user.id, user.role)}
                className="w-full flex items-center space-x-4 p-4 rounded-xl border-2 border-gray-100 hover:border-indigo-300 hover:bg-indigo-50/50 transition-all duration-200 text-left group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getAvatarGradient(user.name)} flex items-center justify-center shadow-md flex-shrink-0`}>
                  <span className="text-lg font-bold text-white">{getJapaneseInitial(user.name)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <p className="font-bold text-gray-900">{user.name}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${user.role === 'admin' ? 'bg-gray-800 text-white' : 'bg-indigo-100 text-indigo-700'}`}>
                      {user.role === 'admin' ? '管理者' : 'ユーザー'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-1">{user.description}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-indigo-500 transition-colors flex-shrink-0" />
              </button>
            ))}
          </CardContent>
        </Card>

        <p className="text-center text-xs text-gray-400 mt-6">これはデモアプリです。実際のログイン機能は本番実装で追加されます。</p>
      </div>
    </div>
  );
}

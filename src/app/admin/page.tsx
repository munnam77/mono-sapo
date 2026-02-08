'use client';

import React from 'react';
import Link from 'next/link';
import { ProtectedRoute } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { consignmentRequests } from '@/data/requests';
import { users } from '@/data/users';
import { pointTransactions, cashoutRequests } from '@/data/points';
import { STATUS_LABELS, STATUS_COLORS, CATEGORIES } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { getAvatarGradient, getJapaneseInitial } from '@/lib/utils';
import { Shield, Users, Package, Coins, Banknote, ArrowRight, ClipboardList, AlertCircle, TrendingUp, Clock } from 'lucide-react';

function AdminContent() {
  const totalUsers = users.filter((u) => u.role === 'user').length;
  const totalRequests = consignmentRequests.length;
  const pendingRequests = consignmentRequests.filter((r) => ['received', 'arrived', 'assessing'].includes(r.status));
  const pendingCashouts = cashoutRequests.filter((c) => c.status === 'pending');
  const totalRevenue = consignmentRequests
    .filter((r) => r.status === 'settled')
    .reduce((sum, r) => sum + (r.commission || 0), 0);
  const totalSettled = consignmentRequests
    .filter((r) => r.status === 'settled')
    .reduce((sum, r) => sum + (r.settlementAmount || 0), 0);

  const recentRequests = [...consignmentRequests]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Admin Banner */}
      <div className="bg-gradient-to-r from-gray-900 via-slate-800 to-gray-900 px-4 py-10 md:py-12">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center space-x-5">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-xl ring-4 ring-white/20">
              <Shield className="h-8 w-8 md:h-10 md:w-10 text-white" />
            </div>
            <div className="text-white">
              <h1 className="text-2xl md:text-3xl font-bold mb-1">管理ダッシュボード</h1>
              <p className="text-white/60 text-sm">モノサポ管理画面</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 -mt-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'ユーザー数', value: totalUsers, icon: Users, color: 'text-blue-600', bg: 'from-blue-50 to-indigo-50' },
            { label: '依頼件数', value: totalRequests, icon: Package, color: 'text-indigo-600', bg: 'from-indigo-50 to-violet-50' },
            { label: '手数料収益', value: formatCurrency(totalRevenue), icon: TrendingUp, color: 'text-emerald-600', bg: 'from-emerald-50 to-teal-50' },
            { label: '精算済み額', value: formatCurrency(totalSettled), icon: Banknote, color: 'text-violet-600', bg: 'from-violet-50 to-purple-50' },
          ].map(({ label, value, icon: Icon, color, bg }) => (
            <Card key={label} className="shadow-md border-0">
              <CardContent className="p-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${bg} flex items-center justify-center mb-3`}>
                  <Icon className={`h-5 w-5 ${color}`} />
                </div>
                <p className="text-xs text-gray-500 font-medium">{label}</p>
                <p className={`text-lg md:text-xl font-extrabold ${color}`}>{value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Alerts */}
        {(pendingRequests.length > 0 || pendingCashouts.length > 0) && (
          <div className="space-y-3 mb-8">
            {pendingRequests.length > 0 && (
              <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <AlertCircle className="h-5 w-5 text-amber-500" />
                  <span className="text-sm font-semibold text-amber-800">処理待ちの依頼が{pendingRequests.length}件あります</span>
                </div>
                <Link href="/admin/requests">
                  <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white">確認する</Button>
                </Link>
              </div>
            )}
            {pendingCashouts.length > 0 && (
              <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Coins className="h-5 w-5 text-purple-500" />
                  <span className="text-sm font-semibold text-purple-800">換金申請が{pendingCashouts.length}件あります</span>
                </div>
                <Link href="/admin/points">
                  <Button size="sm" className="bg-purple-500 hover:bg-purple-600 text-white">確認する</Button>
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Quick Nav */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { href: '/admin/requests', icon: ClipboardList, label: '依頼管理', desc: `${totalRequests}件の依頼`, gradient: 'from-indigo-500 to-blue-600' },
            { href: '/admin/users', icon: Users, label: 'ユーザー管理', desc: `${totalUsers}名のユーザー`, gradient: 'from-blue-500 to-cyan-600' },
            { href: '/admin/points', icon: Coins, label: 'ポイント・換金', desc: 'ポイント台帳・換金承認', gradient: 'from-emerald-500 to-teal-600' },
          ].map(({ href, icon: Icon, label, desc, gradient }) => (
            <Link key={href} href={href} className="block">
              <Card className="shadow-md border-0 hover:shadow-lg transition-all cursor-pointer group">
                <CardContent className="p-5 flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{label}</p>
                    <p className="text-xs text-gray-500">{desc}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-indigo-500 transition-colors" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Recent Requests */}
        <Card className="shadow-lg border-0 mb-8">
          <CardContent className="p-5 md:p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900">最近の依頼</h2>
              <Link href="/admin/requests">
                <Button variant="ghost" size="sm" className="text-indigo-600">すべて見る<ArrowRight className="h-4 w-4 ml-1" /></Button>
              </Link>
            </div>
            <div className="space-y-3">
              {recentRequests.map((req) => {
                const user = users.find((u) => u.id === req.userId);
                const cat = CATEGORIES.find((c) => c.id === req.items[0]?.category);
                return (
                  <div key={req.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="flex items-center space-x-3 flex-1 min-w-0">
                      <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${getAvatarGradient(user?.name || '')} flex items-center justify-center flex-shrink-0`}>
                        <span className="text-xs font-bold text-white">{getJapaneseInitial(user?.name || '?')}</span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 text-sm truncate">{req.items[0]?.itemName}</p>
                        <p className="text-xs text-gray-500">{user?.name} · {new Date(req.updatedAt).toLocaleDateString('ja-JP')}</p>
                      </div>
                    </div>
                    <Badge className={STATUS_COLORS[req.status]}>{STATUS_LABELS[req.status]}</Badge>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminContent />
    </ProtectedRoute>
  );
}

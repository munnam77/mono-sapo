'use client';

import React from 'react';
import Link from 'next/link';
import { ProtectedRoute, useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { consignmentRequests } from '@/data/requests';
import { pointTransactions, cashoutRequests } from '@/data/points';
import { STATUS_LABELS, STATUS_COLORS, CATEGORIES } from '@/types';
import { formatCurrency, formatPoints, getAvatarGradient, getJapaneseInitial } from '@/lib/utils';
import { Package, Coins, ArrowRight, TrendingUp, Clock, Banknote, AlertTriangle, PlusCircle, ClipboardList, CreditCard } from 'lucide-react';

function MypageContent() {
  const { currentUser } = useAuth();
  if (!currentUser) return null;

  const userRequests = consignmentRequests.filter((r) => r.userId === currentUser.id);
  const activeRequests = userRequests.filter((r) => !['settled', 'cancelled'].includes(r.status));
  const userPoints = pointTransactions.filter((t) => t.userId === currentUser.id);
  const pendingCashouts = cashoutRequests.filter((c) => c.userId === currentUser.id && c.status === 'pending');

  const totalItems = userRequests.reduce((sum, r) => sum + r.items.length, 0);
  const settledAmount = userRequests
    .filter((r) => r.status === 'settled')
    .reduce((sum, r) => sum + (r.settlementAmount || 0), 0);

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 px-4 py-10 md:py-12">
        <div className="container mx-auto max-w-5xl">
          <div className="flex items-center space-x-5">
            <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${getAvatarGradient(currentUser.name)} flex items-center justify-center shadow-xl ring-4 ring-white/20`}>
              <span className="text-2xl md:text-3xl font-bold text-white">{getJapaneseInitial(currentUser.name)}</span>
            </div>
            <div className="text-white">
              <h1 className="text-2xl md:text-3xl font-bold mb-1">{currentUser.name}さん</h1>
              <p className="text-white/70 text-sm">{currentUser.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-4 -mt-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'ポイント残高', value: formatPoints(currentUser.pointBalance), icon: Coins, color: currentUser.pointBalance >= 0 ? 'text-emerald-600' : 'text-red-600', bg: 'from-emerald-50 to-teal-50' },
            { label: '保留中ポイント', value: formatPoints(currentUser.pendingPoints), icon: Clock, color: 'text-amber-600', bg: 'from-amber-50 to-yellow-50' },
            { label: '累計精算額', value: formatCurrency(settledAmount), icon: TrendingUp, color: 'text-indigo-600', bg: 'from-indigo-50 to-blue-50' },
            { label: '出品中', value: `${activeRequests.length}件`, icon: Package, color: 'text-blue-600', bg: 'from-blue-50 to-sky-50' },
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

        {/* Negative balance warning */}
        {currentUser.pointBalance < 0 && (
          <div className="mb-6 bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-red-800">マイナス残高があります</p>
              <p className="text-xs text-red-600 mt-1">
                次回の売上から相殺されます。{currentUser.pointBalance < -5000 ? '−5,000円超のため、請求対象となります。' : ''}
              </p>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Link href="/request" className="block">
            <Card className="shadow-md border-0 hover:shadow-lg transition-all cursor-pointer group">
              <CardContent className="p-5 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shadow-md">
                  <PlusCircle className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">新規出品依頼</p>
                  <p className="text-xs text-gray-500">商品を追加する</p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-indigo-500 transition-colors" />
              </CardContent>
            </Card>
          </Link>
          <Link href="/mypage/requests" className="block">
            <Card className="shadow-md border-0 hover:shadow-lg transition-all cursor-pointer group">
              <CardContent className="p-5 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-md">
                  <ClipboardList className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">依頼一覧</p>
                  <p className="text-xs text-gray-500">{userRequests.length}件の依頼</p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-blue-500 transition-colors" />
              </CardContent>
            </Card>
          </Link>
          <Link href="/mypage/points" className="block">
            <Card className="shadow-md border-0 hover:shadow-lg transition-all cursor-pointer group">
              <CardContent className="p-5 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md">
                  <CreditCard className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">ポイント・換金</p>
                  <p className="text-xs text-gray-500">{formatPoints(currentUser.pointBalance)}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-emerald-500 transition-colors" />
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Active Requests */}
        <Card className="shadow-lg border-0 mb-8">
          <CardContent className="p-5 md:p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900">進行中の依頼</h2>
              <Link href="/mypage/requests">
                <Button variant="ghost" size="sm" className="text-indigo-600 hover:text-indigo-700">
                  すべて見る<ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
            {activeRequests.length > 0 ? (
              <div className="space-y-3">
                {activeRequests.map((req) => (
                  <div key={req.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-indigo-200 transition-colors">
                    <div className="flex items-center space-x-3 flex-1">
                      <div className="text-2xl">{req.items[0] ? (CATEGORIES.find((c) => c.id === req.items[0].category)?.icon || '📦') : '📦'}</div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 text-sm truncate">{req.items.map((i) => i.itemName).join(', ')}</p>
                        <p className="text-xs text-gray-500">{req.items.length}点 · {new Date(req.updatedAt).toLocaleDateString('ja-JP')}</p>
                      </div>
                    </div>
                    <Badge className={STATUS_COLORS[req.status]}>{STATUS_LABELS[req.status]}</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <Package className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">進行中の依頼はありません</p>
                <Link href="/request">
                  <Button className="mt-4 bg-gradient-to-r from-indigo-500 to-blue-600 text-white">新規出品依頼</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function MypagePage() {
  return (
    <ProtectedRoute allowedRoles={['user']}>
      <MypageContent />
    </ProtectedRoute>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { ProtectedRoute } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { pointTransactions, cashoutRequests } from '@/data/points';
import { users } from '@/data/users';
import { formatCurrency, formatPoints, getAvatarGradient, getJapaneseInitial } from '@/lib/utils';
import { ArrowLeft, Coins, ArrowDownLeft, ArrowUpRight, CheckCircle, Clock, XCircle, Settings } from 'lucide-react';

function AdminPointsContent() {
  const allTransactions = [...pointTransactions].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const pendingCashouts = cashoutRequests.filter((c) => c.status === 'pending');
  const allCashouts = [...cashoutRequests].sort((a, b) => new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime());

  const handleApproveCashout = (id: string) => {
    alert(`換金申請 ${id} を承認しました`);
  };

  const handleRejectCashout = (id: string) => {
    alert(`換金申請 ${id} を却下しました`);
  };

  const handleMarkPaid = (id: string) => {
    alert(`換金申請 ${id} を支払済みに更新しました`);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center space-x-4 mb-6">
          <Link href="/admin">
            <Button variant="ghost" size="icon" className="rounded-xl"><ArrowLeft className="h-5 w-5" /></Button>
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">ポイント・換金管理</h1>
          </div>
        </div>

        {/* Pending Cashouts Alert */}
        {pendingCashouts.length > 0 && (
          <div className="mb-6 bg-purple-50 border-2 border-purple-200 rounded-xl p-4">
            <p className="font-bold text-purple-800 mb-1">承認待ちの換金申請: {pendingCashouts.length}件</p>
            <p className="text-xs text-purple-600">下の「換金申請」タブで処理してください</p>
          </div>
        )}

        <Tabs defaultValue="ledger">
          <TabsList className="bg-white p-1 shadow-md border-2 border-gray-200 w-full">
            <TabsTrigger value="ledger" className="flex-1 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-blue-600 data-[state=active]:text-white font-semibold">
              ポイント台帳
            </TabsTrigger>
            <TabsTrigger value="cashout" className="flex-1 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-blue-600 data-[state=active]:text-white font-semibold">
              換金申請
              {pendingCashouts.length > 0 && (
                <Badge className="ml-2 bg-red-500 text-white border-0 text-[10px] px-1.5">{pendingCashouts.length}</Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Point Ledger */}
          <TabsContent value="ledger" className="mt-4">
            <div className="space-y-3">
              {allTransactions.map((tx) => {
                const user = users.find((u) => u.id === tx.userId);
                return (
                  <Card key={tx.id} className="shadow-sm border-0">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          tx.amount >= 0 ? 'bg-emerald-100' : 'bg-red-100'
                        }`}>
                          {tx.amount >= 0 ? <ArrowDownLeft className="h-5 w-5 text-emerald-600" /> : <ArrowUpRight className="h-5 w-5 text-red-600" />}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${getAvatarGradient(user?.name || '')} flex items-center justify-center`}>
                              <span className="text-[8px] font-bold text-white">{getJapaneseInitial(user?.name || '?')}</span>
                            </div>
                            <span className="text-sm font-medium text-gray-700">{user?.name}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">{tx.description}</p>
                          <p className="text-[10px] text-gray-400">{new Date(tx.createdAt).toLocaleDateString('ja-JP')}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${tx.amount >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                          {tx.amount >= 0 ? '+' : ''}{formatPoints(tx.amount)}
                        </p>
                        <Badge className={
                          tx.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          tx.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                          'bg-blue-50 text-blue-700 border-blue-200'
                        }>
                          {tx.status === 'confirmed' ? '確定' : tx.status === 'pending' ? '保留' : '処理済み'}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Manual Adjustment */}
            <Card className="mt-6 shadow-md border-0">
              <CardContent className="p-5">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                  <Settings className="h-4 w-4 mr-2 text-gray-500" />手動調整
                </h3>
                <p className="text-xs text-gray-500 mb-3">ポイントの手動調整は理由の入力が必須です。</p>
                <Button variant="outline" onClick={() => alert('手動調整画面は本番実装で追加されます')} className="w-full border-2 border-dashed border-gray-300 text-gray-500 hover:border-indigo-300 hover:text-indigo-600">
                  ポイント手動調整
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Cashout Requests */}
          <TabsContent value="cashout" className="mt-4">
            <div className="space-y-4">
              {allCashouts.map((co) => {
                const user = users.find((u) => u.id === co.userId);
                return (
                  <Card key={co.id} className={`shadow-md border-0 overflow-hidden ${co.status === 'pending' ? 'ring-2 ring-purple-200' : ''}`}>
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getAvatarGradient(user?.name || '')} flex items-center justify-center shadow-md`}>
                            <span className="text-sm font-bold text-white">{getJapaneseInitial(user?.name || '?')}</span>
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">{user?.name}</p>
                            <p className="text-xs text-gray-500">{new Date(co.requestedAt).toLocaleDateString('ja-JP')} 申請</p>
                          </div>
                        </div>
                        <Badge className={
                          co.status === 'paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          co.status === 'rejected' ? 'bg-red-50 text-red-700 border-red-200' :
                          co.status === 'pending' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                          'bg-blue-50 text-blue-700 border-blue-200'
                        }>
                          {co.status === 'paid' ? '支払済み' : co.status === 'rejected' ? '却下' : co.status === 'pending' ? '承認待ち' : '承認済み'}
                        </Badge>
                      </div>

                      <div className="bg-gray-50 rounded-xl p-4 mb-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">換金額</span>
                          <span className="text-2xl font-extrabold text-gray-900">{formatCurrency(co.amount)}</span>
                        </div>
                        {user?.bankInfo && (
                          <p className="text-xs text-gray-500 mt-2">
                            振込先: {user.bankInfo.bankName} {user.bankInfo.branchName} {user.bankInfo.accountType} {user.bankInfo.accountNumber}
                          </p>
                        )}
                      </div>

                      {co.adminNote && (
                        <p className="text-xs text-gray-500 mb-4 bg-amber-50 p-2 rounded-lg">備考: {co.adminNote}</p>
                      )}

                      {co.status === 'pending' && (
                        <div className="flex space-x-2">
                          <Button size="sm" onClick={() => handleApproveCashout(co.id)} className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white">
                            <CheckCircle className="h-4 w-4 mr-1" />承認
                          </Button>
                          <Button size="sm" onClick={() => handleRejectCashout(co.id)} variant="outline" className="flex-1 text-red-500 border-red-200 hover:bg-red-50">
                            <XCircle className="h-4 w-4 mr-1" />却下
                          </Button>
                        </div>
                      )}
                      {co.status === 'approved' && (
                        <Button size="sm" onClick={() => handleMarkPaid(co.id)} className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                          支払済みにする
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default function AdminPointsPage() {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminPointsContent />
    </ProtectedRoute>
  );
}

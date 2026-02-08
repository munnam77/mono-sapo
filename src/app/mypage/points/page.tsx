'use client';

import React, { useState } from 'react';
import { ProtectedRoute, useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { pointTransactions, cashoutRequests } from '@/data/points';
import { formatCurrency, formatPoints } from '@/lib/utils';
import { Coins, ArrowLeft, ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, XCircle, Banknote, AlertTriangle, Info } from 'lucide-react';
import Link from 'next/link';

function PointsContent() {
  const { currentUser } = useAuth();
  const [showCashoutDialog, setShowCashoutDialog] = useState(false);
  if (!currentUser) return null;

  const userTransactions = pointTransactions
    .filter((t) => t.userId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const userCashouts = cashoutRequests
    .filter((c) => c.userId === currentUser.id)
    .sort((a, b) => new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime());

  const canCashout = currentUser.pointBalance >= 5000;

  return (
    <div className="min-h-screen bg-gray-50/50 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="flex items-center space-x-4 mb-6">
          <Link href="/mypage">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">ポイント・換金</h1>
          </div>
        </div>

        {/* Balance Card */}
        <Card className="shadow-xl border-0 overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 px-6 py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-100 text-sm font-medium mb-1">ポイント残高</p>
                <p className={`text-3xl md:text-4xl font-extrabold text-white ${currentUser.pointBalance < 0 ? '' : ''}`}>
                  {formatPoints(currentUser.pointBalance)}
                </p>
              </div>
              <Coins className="h-12 w-12 text-white/30" />
            </div>
            {currentUser.pendingPoints > 0 && (
              <div className="mt-4 bg-white/10 rounded-xl px-4 py-3 flex items-center space-x-2">
                <Clock className="h-4 w-4 text-white/70" />
                <span className="text-sm text-white/80">保留中: {formatPoints(currentUser.pendingPoints)}（翌月末確定予定）</span>
              </div>
            )}
          </div>
          <CardContent className="p-5">
            <div className="space-y-3">
              <Button
                onClick={() => {
                  if (canCashout) {
                    setShowCashoutDialog(!showCashoutDialog);
                  } else {
                    alert('換金には5,000pt以上の残高が必要です。');
                  }
                }}
                className={`w-full py-5 rounded-xl shadow-md font-semibold ${
                  canCashout
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Banknote className="h-5 w-5 mr-2" />
                換金申請する
              </Button>
              {!canCashout && (
                <p className="text-xs text-gray-500 text-center">換金には5,000pt以上の残高が必要です（月1回まで）</p>
              )}
            </div>

            {showCashoutDialog && canCashout && (
              <div className="mt-4 bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4">
                <p className="font-bold text-emerald-800 mb-2">換金申請</p>
                <p className="text-sm text-emerald-700 mb-3">
                  {formatPoints(currentUser.pointBalance)}を換金申請しますか？
                  <br />振込先: {currentUser.bankInfo ? `${currentUser.bankInfo.bankName} ${currentUser.bankInfo.branchName}` : '未登録'}
                </p>
                <div className="flex space-x-2">
                  <Button
                    onClick={() => { alert('換金申請が完了しました！'); setShowCashoutDialog(false); }}
                    className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white"
                    size="sm"
                  >
                    申請する
                  </Button>
                  <Button
                    onClick={() => setShowCashoutDialog(false)}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    キャンセル
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Negative balance warning */}
        {currentUser.pointBalance < 0 && (
          <div className="mb-6 bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-red-800">マイナス残高: {formatPoints(currentUser.pointBalance)}</p>
              <p className="text-xs text-red-600 mt-1">
                次回の売上から相殺されます。
                {currentUser.pointBalance < -5000 && ' −5,000pt超のため、別途請求対象となる場合があります。'}
              </p>
            </div>
          </div>
        )}

        {/* Point Rules */}
        <div className="mb-6 bg-indigo-50 border border-indigo-100 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <Info className="h-5 w-5 text-indigo-500 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-indigo-700 space-y-1">
              <p className="font-semibold text-sm text-indigo-800">ポイント制度について</p>
              <p>売却後の精算額がポイントとして付与されます</p>
              <p>ポイント確定: 翌月末</p>
              <p>換金条件: 5,000pt以上 / 月1回</p>
              <p>マイナス残高は次回売上と相殺</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="history">
          <TabsList className="bg-white p-1 shadow-md border-2 border-gray-200 w-full">
            <TabsTrigger value="history" className="flex-1 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-blue-600 data-[state=active]:text-white font-semibold">
              ポイント履歴
            </TabsTrigger>
            <TabsTrigger value="cashout" className="flex-1 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-blue-600 data-[state=active]:text-white font-semibold">
              換金履歴
            </TabsTrigger>
          </TabsList>

          <TabsContent value="history" className="mt-4">
            <div className="space-y-3">
              {userTransactions.map((tx) => (
                <Card key={tx.id} className="shadow-sm border-0">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        tx.amount >= 0 ? 'bg-emerald-100' : 'bg-red-100'
                      }`}>
                        {tx.amount >= 0 ? <ArrowDownLeft className="h-5 w-5 text-emerald-600" /> : <ArrowUpRight className="h-5 w-5 text-red-600" />}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{tx.description}</p>
                        <p className="text-xs text-gray-500">{new Date(tx.createdAt).toLocaleDateString('ja-JP')}</p>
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
                        {tx.status === 'confirmed' ? '確定' : tx.status === 'pending' ? '保留中' : '処理済み'}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="cashout" className="mt-4">
            <div className="space-y-3">
              {userCashouts.length > 0 ? userCashouts.map((co) => (
                <Card key={co.id} className="shadow-sm border-0">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        co.status === 'paid' ? 'bg-emerald-100' :
                        co.status === 'rejected' ? 'bg-red-100' :
                        'bg-amber-100'
                      }`}>
                        {co.status === 'paid' ? <CheckCircle className="h-5 w-5 text-emerald-600" /> :
                         co.status === 'rejected' ? <XCircle className="h-5 w-5 text-red-600" /> :
                         <Clock className="h-5 w-5 text-amber-600" />}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{formatCurrency(co.amount)}</p>
                        <p className="text-xs text-gray-500">{new Date(co.requestedAt).toLocaleDateString('ja-JP')}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={
                        co.status === 'paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        co.status === 'rejected' ? 'bg-red-50 text-red-700 border-red-200' :
                        co.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                        'bg-blue-50 text-blue-700 border-blue-200'
                      }>
                        {co.status === 'paid' ? '支払済み' :
                         co.status === 'rejected' ? '却下' :
                         co.status === 'pending' ? '承認待ち' : '承認済み'}
                      </Badge>
                      {co.adminNote && <p className="text-xs text-gray-500 mt-1">{co.adminNote}</p>}
                    </div>
                  </CardContent>
                </Card>
              )) : (
                <div className="text-center py-10 text-gray-500">
                  <Banknote className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p>換金履歴はありません</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default function PointsPage() {
  return (
    <ProtectedRoute allowedRoles={['user']}>
      <PointsContent />
    </ProtectedRoute>
  );
}

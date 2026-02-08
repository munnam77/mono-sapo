'use client';

import React from 'react';
import Link from 'next/link';
import { ProtectedRoute } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { users } from '@/data/users';
import { consignmentRequests } from '@/data/requests';
import { formatCurrency, formatPoints, getAvatarGradient, getJapaneseInitial } from '@/lib/utils';
import { ArrowLeft, Package, Coins, AlertTriangle } from 'lucide-react';

function AdminUsersContent() {
  const userList = users.filter((u) => u.role === 'user');

  return (
    <div className="min-h-screen bg-gray-50/50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center space-x-4 mb-6">
          <Link href="/admin">
            <Button variant="ghost" size="icon" className="rounded-xl"><ArrowLeft className="h-5 w-5" /></Button>
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">ユーザー管理</h1>
            <p className="text-sm text-gray-500">{userList.length}名のユーザー</p>
          </div>
        </div>

        <div className="space-y-4">
          {userList.map((user) => {
            const userReqs = consignmentRequests.filter((r) => r.userId === user.id);
            const activeReqs = userReqs.filter((r) => !['settled', 'cancelled'].includes(r.status));
            const totalSettled = userReqs
              .filter((r) => r.status === 'settled')
              .reduce((sum, r) => sum + (r.settlementAmount || 0), 0);

            return (
              <Card key={user.id} className="shadow-md border-0 overflow-hidden hover:shadow-lg transition-all">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${getAvatarGradient(user.name)} flex items-center justify-center shadow-lg ring-2 ring-white`}>
                        <span className="text-xl font-bold text-white">{getJapaneseInitial(user.name)}</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{user.name}</h3>
                        <p className="text-sm text-gray-500">{user.email}</p>
                        <p className="text-xs text-gray-400 mt-1">登録: {new Date(user.createdAt).toLocaleDateString('ja-JP')}</p>
                      </div>
                    </div>
                    {user.pointBalance < 0 && (
                      <Badge className="bg-red-50 text-red-700 border-red-200 flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>マイナス残高</span>
                      </Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-3 mt-5">
                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                      <Package className="h-4 w-4 text-indigo-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">依頼</p>
                      <p className="font-bold text-gray-900">{userReqs.length}件</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                      <Coins className={`h-4 w-4 mx-auto mb-1 ${user.pointBalance >= 0 ? 'text-emerald-500' : 'text-red-500'}`} />
                      <p className="text-xs text-gray-500">ポイント</p>
                      <p className={`font-bold ${user.pointBalance >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>{formatPoints(user.pointBalance)}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                      <Coins className="h-4 w-4 text-amber-500 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">保留中</p>
                      <p className="font-bold text-amber-600">{formatPoints(user.pendingPoints)}</p>
                    </div>
                  </div>

                  {user.bankInfo && (
                    <div className="mt-4 bg-blue-50 rounded-xl p-3 text-xs text-blue-700">
                      振込先: {user.bankInfo.bankName} {user.bankInfo.branchName} {user.bankInfo.accountType} {user.bankInfo.accountNumber} {user.bankInfo.accountHolder}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function AdminUsersPage() {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminUsersContent />
    </ProtectedRoute>
  );
}

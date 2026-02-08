'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ProtectedRoute } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { consignmentRequests } from '@/data/requests';
import { users } from '@/data/users';
import { STATUS_LABELS, STATUS_COLORS, CATEGORIES, CONDITION_LABELS, RequestStatus } from '@/types';
import { formatCurrency, getAvatarGradient, getJapaneseInitial } from '@/lib/utils';
import { ArrowLeft, Search, ChevronRight, Truck, Calendar, DollarSign } from 'lucide-react';

const STATUS_FLOW: RequestStatus[] = ['received', 'arrived', 'assessing', 'listed', 'sold', 'settled'];

function AdminRequestsContent() {
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRequests = consignmentRequests
    .filter((r) => filter === 'all' || r.status === filter)
    .filter((r) => {
      if (!searchQuery) return true;
      const user = users.find((u) => u.id === r.userId);
      return r.items.some((i) => i.itemName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        user?.name.includes(searchQuery) || r.id.includes(searchQuery);
    })
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  const handleStatusUpdate = (reqId: string, newStatus: RequestStatus) => {
    alert(`依頼 ${reqId} のステータスを「${STATUS_LABELS[newStatus]}」に更新しました`);
  };

  const handleSettle = (reqId: string) => {
    alert(`依頼 ${reqId} の精算処理を実行しました`);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex items-center space-x-4 mb-6">
          <Link href="/admin">
            <Button variant="ghost" size="icon" className="rounded-xl"><ArrowLeft className="h-5 w-5" /></Button>
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">依頼管理</h1>
            <p className="text-sm text-gray-500">{consignmentRequests.length}件の依頼</p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="mb-6 space-y-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="依頼ID、商品名、ユーザー名で検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-5 rounded-xl border-2 border-gray-200"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {['all', 'received', 'arrived', 'assessing', 'listed', 'sold', 'settled', 'cancelled'].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  filter === s ? 'bg-indigo-500 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300'
                }`}
              >
                {s === 'all' ? 'すべて' : STATUS_LABELS[s as RequestStatus]}
                {s !== 'all' && ` (${consignmentRequests.filter((r) => r.status === s).length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Request List */}
        <div className="space-y-4">
          {filteredRequests.map((req) => {
            const user = users.find((u) => u.id === req.userId);
            const cat = CATEGORIES.find((c) => c.id === req.items[0]?.category);
            const nextStatus = STATUS_FLOW[STATUS_FLOW.indexOf(req.status) + 1];

            return (
              <Card key={req.id} className="shadow-md border-0 overflow-hidden hover:shadow-lg transition-all">
                <CardContent className="p-0">
                  {/* Header */}
                  <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarGradient(user?.name || '')} flex items-center justify-center`}>
                        <span className="text-[10px] font-bold text-white">{getJapaneseInitial(user?.name || '?')}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900 text-sm">{user?.name}</span>
                        <span className="text-xs text-gray-400 ml-2 font-mono">{req.id}</span>
                      </div>
                    </div>
                    <Badge className={STATUS_COLORS[req.status]}>{STATUS_LABELS[req.status]}</Badge>
                  </div>

                  {/* Items */}
                  <div className="px-5 py-4">
                    {req.items.map((item, i) => (
                      <div key={i} className="flex items-center space-x-3 mb-2 last:mb-0">
                        <span className="text-lg">{cat?.icon || '📦'}</span>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900 text-sm">{item.itemName}</p>
                          <div className="flex flex-wrap gap-1.5 mt-1">
                            {item.brand && <Badge className="bg-indigo-50 text-indigo-700 border-indigo-200 text-[10px]">{item.brand}</Badge>}
                            <Badge className="bg-gray-100 text-gray-600 text-[10px]">{CONDITION_LABELS[item.condition]}</Badge>
                          </div>
                        </div>
                        {item.estimatedPrice && <span className="text-sm font-medium text-gray-500">{formatCurrency(item.estimatedPrice)}</span>}
                      </div>
                    ))}
                  </div>

                  {/* Meta */}
                  <div className="px-5 py-3 bg-gray-50 flex flex-wrap items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center"><Calendar className="h-3.5 w-3.5 mr-1" />{new Date(req.updatedAt).toLocaleDateString('ja-JP')}</span>
                    <span className="flex items-center"><Truck className="h-3.5 w-3.5 mr-1" />{req.shippingMethod === 'self_ship' ? '自己発送' : '集荷'}</span>
                    {req.trackingNumber && <span className="font-mono">追跡: {req.trackingNumber}</span>}
                    {req.auctionPrice && <span className="flex items-center"><DollarSign className="h-3.5 w-3.5 mr-1" />落札: {formatCurrency(req.auctionPrice)}</span>}
                  </div>

                  {/* Settlement Info */}
                  {req.settlementAmount && (
                    <div className="px-5 py-3 bg-emerald-50 border-t border-emerald-100 flex items-center justify-between text-sm">
                      <span className="text-emerald-700">精算額: <strong>{formatCurrency(req.settlementAmount)}</strong></span>
                      <span className="text-emerald-600 text-xs">手数料 {req.commissionRate}% ({formatCurrency(req.commission || 0)})</span>
                    </div>
                  )}

                  {/* Actions */}
                  {!['settled', 'cancelled'].includes(req.status) && (
                    <div className="px-5 py-3 border-t border-gray-100 flex items-center space-x-2">
                      {nextStatus && nextStatus !== 'settled' && (
                        <Button size="sm" onClick={() => handleStatusUpdate(req.id, nextStatus)} className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white">
                          {STATUS_LABELS[nextStatus]}に更新 <ChevronRight className="h-3 w-3 ml-1" />
                        </Button>
                      )}
                      {req.status === 'sold' && (
                        <Button size="sm" onClick={() => handleSettle(req.id)} className="bg-gradient-to-r from-emerald-500 to-green-600 text-white">
                          精算処理
                        </Button>
                      )}
                      <Button size="sm" variant="outline" onClick={() => alert(`依頼 ${req.id} をキャンセルしました`)} className="text-red-500 border-red-200 hover:bg-red-50">
                        キャンセル
                      </Button>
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

export default function AdminRequestsPage() {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminRequestsContent />
    </ProtectedRoute>
  );
}

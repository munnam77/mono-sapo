'use client';

import React from 'react';
import { ProtectedRoute, useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { consignmentRequests } from '@/data/requests';
import { STATUS_LABELS, STATUS_COLORS, CATEGORIES, CONDITION_LABELS } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { Package, Calendar, Truck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

function RequestsContent() {
  const { currentUser } = useAuth();
  if (!currentUser) return null;

  const userRequests = consignmentRequests
    .filter((r) => r.userId === currentUser.id)
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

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
            <h1 className="text-2xl font-extrabold text-gray-900">依頼一覧</h1>
            <p className="text-sm text-gray-500">{userRequests.length}件の依頼</p>
          </div>
        </div>

        <div className="space-y-4">
          {userRequests.map((req) => {
            const cat = CATEGORIES.find((c) => c.id === req.items[0]?.category);
            return (
              <Card key={req.id} className="shadow-md border-0 overflow-hidden hover:shadow-lg transition-all">
                <CardContent className="p-0">
                  <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{cat?.icon || '📦'}</span>
                      <span className="text-xs text-gray-500 font-mono">{req.id}</span>
                    </div>
                    <Badge className={STATUS_COLORS[req.status]}>{STATUS_LABELS[req.status]}</Badge>
                  </div>
                  <div className="px-5 py-4">
                    {req.items.map((item, i) => (
                      <div key={i} className="mb-3 last:mb-0">
                        <p className="font-semibold text-gray-900">{item.itemName}</p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {item.brand && <Badge className="bg-indigo-50 text-indigo-700 border-indigo-200 text-xs">{item.brand}</Badge>}
                          <Badge className="bg-gray-100 text-gray-600 text-xs">{CONDITION_LABELS[item.condition]}</Badge>
                          <Badge className="bg-gray-100 text-gray-600 text-xs">{item.quantity}点</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-5 py-3 bg-gray-50 flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4 text-gray-500">
                      <span className="flex items-center"><Calendar className="h-3.5 w-3.5 mr-1" />{new Date(req.updatedAt).toLocaleDateString('ja-JP')}</span>
                      <span className="flex items-center"><Truck className="h-3.5 w-3.5 mr-1" />{req.shippingMethod === 'self_ship' ? '自己発送' : '集荷'}</span>
                    </div>
                    {req.settlementAmount && (
                      <span className="font-bold text-emerald-600">{formatCurrency(req.settlementAmount)}</span>
                    )}
                  </div>
                  {req.adminNotes && (
                    <div className="px-5 py-3 bg-amber-50 border-t border-amber-100 text-xs text-amber-700">
                      管理者メモ: {req.adminNotes}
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

export default function RequestsPage() {
  return (
    <ProtectedRoute allowedRoles={['user']}>
      <RequestsContent />
    </ProtectedRoute>
  );
}

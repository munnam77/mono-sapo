'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useRequestDraft } from '@/contexts/RequestContext';
import { CATEGORIES, CONDITION_LABELS } from '@/types';
import { ArrowRight, ArrowLeft, Package, Camera, Truck, MapPin, CheckCircle, Lock } from 'lucide-react';

type Step = 'items' | 'details' | 'shipping' | 'confirm';
const STEPS: Step[] = ['items', 'details', 'shipping', 'confirm'];
const STEP_LABELS = ['商品情報', '詳細入力', '発送方法', '確認・送信'];

export default function RequestPage() {
  const { isAuthenticated } = useAuth();
  const { draft, addItem, removeItem, updateDraft } = useRequestDraft();
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState<Step>('items');
  const [itemForm, setItemForm] = useState({
    category: '', brand: '', itemName: '', condition: '', quantity: 1, description: '',
  });

  const stepIndex = STEPS.indexOf(currentStep);

  const handleAddItem = () => {
    if (!itemForm.category || !itemForm.itemName || !itemForm.condition) return;
    const cat = CATEGORIES.find((c) => c.id === itemForm.category);
    addItem({
      category: itemForm.category,
      subcategory: cat?.label || '',
      brand: itemForm.brand,
      itemName: itemForm.itemName,
      condition: itemForm.condition,
      quantity: itemForm.quantity,
      description: itemForm.description,
    });
    setItemForm({ category: '', brand: '', itemName: '', condition: '', quantity: 1, description: '' });
  };

  const handleNext = () => {
    if (currentStep === 'shipping' && !isAuthenticated) {
      router.push('/login');
      return;
    }
    const nextIndex = stepIndex + 1;
    if (nextIndex < STEPS.length) setCurrentStep(STEPS[nextIndex]);
  };

  const handleSubmit = () => {
    alert('出品依頼が送信されました！マイページで進捗をご確認ください。');
    router.push('/mypage');
  };

  const catInfo = CATEGORIES.find((c) => c.id === itemForm.category);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 md:py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">出品依頼</h1>
            {!isAuthenticated && <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">会員登録なしで入力可</Badge>}
          </div>
          {/* Progress Bar */}
          <div className="flex items-center space-x-1">
            {STEPS.map((s, i) => (
              <React.Fragment key={s}>
                <div className="flex flex-col items-center">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${
                    stepIndex === i ? 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-md' :
                    stepIndex > i ? 'bg-indigo-100 text-indigo-600' :
                    'bg-gray-200 text-gray-500'
                  }`}>
                    {stepIndex > i ? <CheckCircle className="h-4 w-4" /> : i + 1}
                  </div>
                  <span className="text-[10px] text-gray-500 mt-1 hidden md:block">{STEP_LABELS[i]}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`flex-1 h-1 rounded-full mt-[-12px] md:mt-0 ${stepIndex > i ? 'bg-indigo-300' : 'bg-gray-200'}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Step 1: Items */}
        {currentStep === 'items' && (
          <div className="space-y-6">
            <Card className="shadow-lg border-0 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 to-blue-600 px-6 py-4">
                <h2 className="text-lg font-bold text-white">商品を追加</h2>
                <p className="text-indigo-100 text-sm">出品したい商品の情報を入力してください</p>
              </div>
              <CardContent className="p-4 md:p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">カテゴリ</label>
                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setItemForm({ ...itemForm, category: cat.id })}
                        className={`flex items-center space-x-2 p-3 rounded-lg border-2 text-left text-sm transition-all ${
                          itemForm.category === cat.id ? 'border-indigo-400 bg-indigo-50' : 'border-gray-100 hover:border-indigo-200'
                        }`}
                      >
                        <span>{cat.icon}</span>
                        <span className="font-medium text-gray-700">{cat.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">ブランド名</label>
                    <Input
                      placeholder="例: Louis Vuitton"
                      value={itemForm.brand}
                      onChange={(e) => setItemForm({ ...itemForm, brand: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">数量</label>
                    <Input
                      type="number"
                      min="1"
                      value={itemForm.quantity}
                      onChange={(e) => setItemForm({ ...itemForm, quantity: parseInt(e.target.value) || 1 })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">商品名 *</label>
                  <Input
                    placeholder="例: ネヴァーフル MM モノグラム"
                    value={itemForm.itemName}
                    onChange={(e) => setItemForm({ ...itemForm, itemName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">商品の状態 *</label>
                  <div className="space-y-2">
                    {Object.entries(CONDITION_LABELS).map(([key, label]) => (
                      <button
                        key={key}
                        onClick={() => setItemForm({ ...itemForm, condition: key })}
                        className={`w-full text-left p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                          itemForm.condition === key ? 'border-indigo-400 bg-indigo-50 text-indigo-700' : 'border-gray-100 hover:border-indigo-200 text-gray-700'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">備考・説明</label>
                  <Textarea
                    placeholder="付属品の有無、購入時期、傷の詳細など"
                    value={itemForm.description}
                    onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <Camera className="h-8 w-8 text-gray-400" />
                  <div>
                    <p className="text-sm font-semibold text-gray-700">写真の添付</p>
                    <p className="text-xs text-gray-500">本番版では写真アップロード機能が追加されます</p>
                  </div>
                </div>
                <Button
                  onClick={handleAddItem}
                  disabled={!itemForm.category || !itemForm.itemName || !itemForm.condition}
                  className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 text-white py-5 rounded-xl shadow-md disabled:opacity-50"
                >
                  商品を追加
                </Button>
              </CardContent>
            </Card>

            {/* Added Items */}
            {draft.items.length > 0 && (
              <Card className="shadow-lg border-0">
                <CardContent className="p-4 md:p-6">
                  <h3 className="font-bold text-gray-900 mb-4">追加済みの商品 ({draft.items.length}点)</h3>
                  <div className="space-y-3">
                    {draft.items.map((item, i) => {
                      const cat = CATEGORIES.find((c) => c.id === item.category);
                      return (
                        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{cat?.icon}</span>
                            <div>
                              <p className="font-semibold text-gray-900 text-sm">{item.itemName}</p>
                              <p className="text-xs text-gray-500">{item.brand ? `${item.brand} · ` : ''}{CONDITION_LABELS[item.condition]} · {item.quantity}点</p>
                            </div>
                          </div>
                          <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-600 text-sm font-medium">削除</button>
                        </div>
                      );
                    })}
                  </div>
                  <Button
                    onClick={handleNext}
                    className="w-full mt-4 bg-gradient-to-r from-indigo-500 to-blue-600 text-white py-5 rounded-xl shadow-md"
                  >
                    次のステップへ<ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Step 2: Details */}
        {currentStep === 'details' && (
          <Card className="shadow-lg border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
              <h2 className="text-lg font-bold text-white">詳細情報</h2>
              <p className="text-blue-100 text-sm">{draft.items.length}点の商品</p>
            </div>
            <CardContent className="p-4 md:p-6 space-y-4">
              <div className="space-y-3">
                {draft.items.map((item, i) => {
                  const cat = CATEGORIES.find((c) => c.id === item.category);
                  return (
                    <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-xl">{cat?.icon}</span>
                        <p className="font-semibold text-gray-900">{item.itemName}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.brand && <Badge className="bg-indigo-50 text-indigo-700 border-indigo-200 text-xs">{item.brand}</Badge>}
                        <Badge className="bg-gray-100 text-gray-700 border-gray-200 text-xs">{CONDITION_LABELS[item.condition]}</Badge>
                        <Badge className="bg-gray-100 text-gray-700 border-gray-200 text-xs">{item.quantity}点</Badge>
                      </div>
                      {item.description && <p className="text-xs text-gray-500 mt-2">{item.description}</p>}
                    </div>
                  );
                })}
              </div>

              <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                <p className="text-sm font-semibold text-indigo-800 mb-1">手数料について</p>
                <p className="text-xs text-indigo-600">落札額の20%が手数料となります。売れなかった場合は手数料は発生しません。</p>
              </div>

              <div className="flex space-x-3">
                <Button variant="outline" onClick={() => setCurrentStep('items')} className="flex-1 py-5 rounded-xl border-2">
                  <ArrowLeft className="h-4 w-4 mr-2" />戻る
                </Button>
                <Button onClick={handleNext} className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-5 rounded-xl shadow-md">
                  発送方法へ<ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Shipping (Requires login) */}
        {currentStep === 'shipping' && (
          <Card className="shadow-lg border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-cyan-500 to-teal-600 px-6 py-4">
              <h2 className="text-lg font-bold text-white">発送方法</h2>
            </div>
            <CardContent className="p-4 md:p-6 space-y-4">
              {!isAuthenticated && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start space-x-3 mb-4">
                  <Lock className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-amber-800">ログインが必要です</p>
                    <p className="text-xs text-amber-700 mt-1">発送手続きに進むにはログインしてください。入力内容は保持されます。</p>
                  </div>
                </div>
              )}

              <button
                onClick={() => updateDraft({ shippingMethod: 'self_ship' })}
                className={`w-full p-5 rounded-xl border-2 text-left transition-all ${
                  draft.shippingMethod === 'self_ship' ? 'border-teal-400 bg-teal-50' : 'border-gray-100 hover:border-teal-200'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <Truck className="h-8 w-8 text-teal-500" />
                  <div>
                    <p className="font-bold text-gray-900">自分で発送</p>
                    <p className="text-sm text-gray-500">梱包してお近くのコンビニ・営業所から発送</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => updateDraft({ shippingMethod: 'pickup' })}
                className={`w-full p-5 rounded-xl border-2 text-left transition-all ${
                  draft.shippingMethod === 'pickup' ? 'border-teal-400 bg-teal-50' : 'border-gray-100 hover:border-teal-200'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <MapPin className="h-8 w-8 text-teal-500" />
                  <div>
                    <p className="font-bold text-gray-900">集荷依頼</p>
                    <p className="text-sm text-gray-500">ご自宅まで集荷に伺います（+500円）</p>
                  </div>
                </div>
              </button>

              <div className="flex space-x-3 mt-4">
                <Button variant="outline" onClick={() => setCurrentStep('details')} className="flex-1 py-5 rounded-xl border-2">
                  <ArrowLeft className="h-4 w-4 mr-2" />戻る
                </Button>
                {isAuthenticated ? (
                  <Button
                    onClick={handleNext}
                    disabled={!draft.shippingMethod}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-600 text-white py-5 rounded-xl shadow-md disabled:opacity-50"
                  >
                    確認画面へ<ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={() => router.push('/login')}
                    className="flex-1 bg-gradient-to-r from-indigo-500 to-blue-600 text-white py-5 rounded-xl shadow-md"
                  >
                    <Lock className="h-4 w-4 mr-2" />ログインして進む
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Confirm */}
        {currentStep === 'confirm' && (
          <div className="space-y-6">
            <Card className="shadow-lg border-0 overflow-hidden">
              <div className="bg-gradient-to-r from-teal-500 to-emerald-600 px-6 py-4">
                <h2 className="text-lg font-bold text-white">依頼内容の確認</h2>
              </div>
              <CardContent className="p-4 md:p-6 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">商品一覧</h3>
                  {draft.items.map((item, i) => {
                    const cat = CATEGORIES.find((c) => c.id === item.category);
                    return (
                      <div key={i} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg mb-2">
                        <span className="text-xl">{cat?.icon}</span>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{item.itemName}</p>
                          <p className="text-xs text-gray-500">{item.brand ? `${item.brand} · ` : ''}{item.quantity}点</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="text-sm text-gray-600">発送方法</span>
                  <span className="font-semibold text-gray-900">
                    {draft.shippingMethod === 'self_ship' ? '自分で発送' : '集荷依頼'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                  <span className="text-sm text-indigo-600">手数料</span>
                  <span className="font-bold text-indigo-700">落札額の20%</span>
                </div>
              </CardContent>
            </Card>

            <div className="flex space-x-3">
              <Button variant="outline" onClick={() => setCurrentStep('shipping')} className="flex-1 py-5 rounded-xl border-2">
                <ArrowLeft className="h-4 w-4 mr-2" />戻る
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-5 rounded-xl shadow-lg font-semibold"
              >
                <Package className="h-5 w-5 mr-2" />依頼を送信
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

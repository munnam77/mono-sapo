'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CATEGORIES, CONDITION_LABELS } from '@/types';
import { CheckCircle, XCircle, ArrowRight, ArrowLeft, Package, Info } from 'lucide-react';

type Step = 'category' | 'condition' | 'result';

export default function CheckPage() {
  const [step, setStep] = useState<Step>('category');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCondition, setSelectedCondition] = useState('');

  const canAccept = selectedCondition !== 'poor';

  const getEstimatedRange = () => {
    const ranges: Record<string, string> = {
      brand_bag: '30,000〜300,000',
      watch: '20,000〜500,000',
      jewelry: '10,000〜1,000,000',
      brand_clothes: '5,000〜100,000',
      electronics: '5,000〜300,000',
      hobby: '3,000〜100,000',
      sports: '3,000〜80,000',
      musical: '10,000〜500,000',
      furniture: '5,000〜200,000',
      other: '1,000〜50,000',
    };
    return ranges[selectedCategory] || '---';
  };

  const categoryInfo = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 md:py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">出品チェック</h1>
            <Badge className="bg-indigo-50 text-indigo-700 border-indigo-200">会員登録不要</Badge>
          </div>
          <div className="flex items-center space-x-2">
            {['category', 'condition', 'result'].map((s, i) => (
              <React.Fragment key={s}>
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                  step === s ? 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-md' :
                  ['category', 'condition', 'result'].indexOf(step) > i ? 'bg-indigo-100 text-indigo-600' :
                  'bg-gray-200 text-gray-500'
                }`}>
                  {i + 1}
                </div>
                {i < 2 && <div className={`flex-1 h-1 rounded-full ${['category', 'condition', 'result'].indexOf(step) > i ? 'bg-indigo-300' : 'bg-gray-200'}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Step 1: Category */}
        {step === 'category' && (
          <Card className="shadow-lg border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-blue-600 px-6 py-4">
              <h2 className="text-lg font-bold text-white">カテゴリを選択</h2>
              <p className="text-indigo-100 text-sm">売りたい商品のカテゴリを選んでください</p>
            </div>
            <CardContent className="p-4 md:p-6">
              <div className="grid grid-cols-2 gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                      selectedCategory === cat.id
                        ? 'border-indigo-400 bg-indigo-50 shadow-md'
                        : 'border-gray-100 hover:border-indigo-200 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-2xl">{cat.icon}</span>
                    <span className={`text-sm font-medium ${selectedCategory === cat.id ? 'text-indigo-700' : 'text-gray-700'}`}>
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-6">
                <Button
                  onClick={() => setStep('condition')}
                  disabled={!selectedCategory}
                  className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white py-6 text-base rounded-xl shadow-md disabled:opacity-50"
                >
                  次へ進む
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Condition */}
        {step === 'condition' && (
          <Card className="shadow-lg border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-600 px-6 py-4">
              <h2 className="text-lg font-bold text-white">商品の状態を選択</h2>
              <p className="text-blue-100 text-sm">{categoryInfo?.icon} {categoryInfo?.label}</p>
            </div>
            <CardContent className="p-4 md:p-6">
              <div className="space-y-3">
                {Object.entries(CONDITION_LABELS).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedCondition(key)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                      selectedCondition === key
                        ? 'border-blue-400 bg-blue-50 shadow-md'
                        : 'border-gray-100 hover:border-blue-200 hover:bg-gray-50'
                    }`}
                  >
                    <span className={`font-medium ${selectedCondition === key ? 'text-blue-700' : 'text-gray-700'}`}>
                      {label}
                    </span>
                    {selectedCondition === key && (
                      <CheckCircle className="h-5 w-5 text-blue-500" />
                    )}
                  </button>
                ))}
              </div>

              {selectedCondition === 'poor' && (
                <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start space-x-3">
                  <Info className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-amber-800">状態が悪い商品について</p>
                    <p className="text-xs text-amber-700 mt-1">傷や汚れが著しい場合、出品をお断りする場合がございます。</p>
                  </div>
                </div>
              )}

              <div className="flex space-x-3 mt-6">
                <Button variant="outline" onClick={() => setStep('category')} className="flex-1 py-6 rounded-xl border-2">
                  <ArrowLeft className="h-4 w-4 mr-2" />戻る
                </Button>
                <Button
                  onClick={() => setStep('result')}
                  disabled={!selectedCondition}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white py-6 rounded-xl shadow-md disabled:opacity-50"
                >
                  結果を見る<ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Result */}
        {step === 'result' && (
          <div className="space-y-6">
            <Card className={`shadow-lg border-2 overflow-hidden ${canAccept ? 'border-emerald-200' : 'border-amber-200'}`}>
              <div className={`px-6 py-5 text-center ${canAccept ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-gradient-to-r from-amber-500 to-orange-500'}`}>
                {canAccept ? (
                  <div className="flex items-center justify-center space-x-3">
                    <CheckCircle className="h-8 w-8 text-white" />
                    <h2 className="text-2xl font-bold text-white">出品可能です！</h2>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-3">
                    <XCircle className="h-8 w-8 text-white" />
                    <h2 className="text-2xl font-bold text-white">要相談</h2>
                  </div>
                )}
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <span className="text-sm text-gray-600">カテゴリ</span>
                    <span className="font-semibold text-gray-900">{categoryInfo?.icon} {categoryInfo?.label}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <span className="text-sm text-gray-600">状態</span>
                    <span className="font-semibold text-gray-900">{CONDITION_LABELS[selectedCondition]}</span>
                  </div>
                  {canAccept && (
                    <div className="p-5 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl border border-indigo-100">
                      <p className="text-sm text-indigo-600 mb-1">参考価格帯</p>
                      <p className="text-2xl font-extrabold text-indigo-700">¥{getEstimatedRange()}</p>
                      <p className="text-xs text-indigo-500 mt-1">※実際の査定額は商品により異なります</p>
                    </div>
                  )}
                  <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                    <p className="text-sm text-indigo-600 mb-1">手数料</p>
                    <p className="text-lg font-bold text-indigo-700">落札額の <span className="text-2xl">20%</span></p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3">
              {canAccept && (
                <Link href="/request" className="block">
                  <Button className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white py-6 text-base rounded-xl shadow-lg font-semibold">
                    <Package className="h-5 w-5 mr-2" />出品依頼に進む
                  </Button>
                </Link>
              )}
              <Button
                variant="outline"
                onClick={() => { setStep('category'); setSelectedCategory(''); setSelectedCondition(''); }}
                className="w-full py-6 rounded-xl border-2"
              >
                もう一度チェックする
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Package, Search, Truck, Banknote, CheckCircle, Shield, Clock, ArrowRight, Star } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Mobile First */}
      <section className="relative bg-gradient-to-br from-indigo-50 via-blue-50/50 to-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 left-10 text-9xl">📦</div>
          <div className="absolute bottom-20 right-10 text-8xl">💰</div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/30 via-transparent to-blue-100/30" />

        <div className="container mx-auto px-4 relative z-10 max-w-5xl">
          <div className="text-center">
            <div className="inline-block mb-6">
              <span className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md">
                出品代行サービス
              </span>
            </div>
            <h1 className="text-4xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
              売りたいモノ、
              <span className="block mt-2 bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                おまかせください。
              </span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-600 mb-4 font-medium">
              面倒な出品作業はすべてプロにおまかせ。
            </p>
            <p className="text-base md:text-lg text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
              写真撮影・商品説明・出品・取引対応・発送まで。
              <br className="hidden md:block" />
              あなたは送るだけで、あとは換金を待つだけ。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Link href="/check">
                <Button className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all font-semibold">
                  <Search className="h-5 w-5 mr-2" />
                  まずは出品チェック
                </Button>
              </Link>
              <Link href="/request">
                <Button variant="outline" className="w-full sm:w-auto border-2 border-indigo-300 text-indigo-600 hover:bg-indigo-50 px-8 py-6 text-lg rounded-xl font-semibold">
                  出品依頼する
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-4 text-gray-600">
              <div className="flex items-center space-x-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-gray-100">
                <Shield className="h-4 w-4 text-indigo-500" />
                <span className="text-xs font-semibold">会員登録なしで診断OK</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-gray-100">
                <Clock className="h-4 w-4 text-indigo-500" />
                <span className="text-xs font-semibold">最短3日で出品</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-gray-100">
                <Star className="h-4 w-4 text-indigo-500" />
                <span className="text-xs font-semibold">手数料20%のみ</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">ご利用の流れ</h2>
            <p className="text-lg text-gray-600 font-medium">4つのステップで簡単換金</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            <div className="hidden md:block absolute top-16 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-indigo-200 via-blue-300 to-indigo-200" />

            {[
              { icon: Search, title: '出品チェック', desc: 'カテゴリと状態を入力して、出品可否と見積もりを確認', num: 1, color: 'from-indigo-500 to-blue-600' },
              { icon: Package, title: '商品を発送', desc: '梱包して発送するだけ。集荷依頼もOK', num: 2, color: 'from-blue-500 to-cyan-600' },
              { icon: Truck, title: 'プロが出品', desc: '撮影・出品・取引対応をすべて代行', num: 3, color: 'from-cyan-500 to-teal-600' },
              { icon: Banknote, title: 'ポイント換金', desc: '売却後ポイント付与。5,000円から換金可能', num: 4, color: 'from-teal-500 to-emerald-600' },
            ].map(({ icon: Icon, title, desc, num, color }) => (
              <Card key={num} className="border-2 border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-300 relative">
                <CardContent className="p-6 text-center">
                  <div className="relative mb-6">
                    <div className={`bg-gradient-to-br ${color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <div className={`absolute -top-2 -right-2 bg-gradient-to-r ${color} text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md`}>
                      {num}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">選ばれる理由</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '📸', title: 'プロ品質の出品', desc: '商品撮影から説明文作成まで、売れるノウハウを持つスタッフが対応。平均落札率95%以上。' },
              { icon: '🔒', title: '安心の取引管理', desc: '出品状況をリアルタイムで確認。ステータス更新通知で、いつでも進捗がわかります。' },
              { icon: '💴', title: '透明な料金体系', desc: '手数料は落札額の20%のみ。売れなかった場合は手数料ゼロ。追加費用は一切なし。' },
            ].map(({ icon, title, desc }) => (
              <Card key={title} className="border-2 border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="text-5xl mb-5">{icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                  <p className="text-gray-600 leading-relaxed">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">取扱カテゴリ</h2>
            <p className="text-lg text-gray-600">幅広いジャンルに対応しています</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[
              { icon: '👜', label: 'ブランドバッグ' }, { icon: '⌚', label: '腕時計' },
              { icon: '💎', label: 'ジュエリー' }, { icon: '👔', label: 'ブランド衣類' },
              { icon: '📷', label: '家電・カメラ' }, { icon: '🎨', label: 'ホビー' },
              { icon: '⚽', label: 'スポーツ' }, { icon: '🎸', label: '楽器' },
              { icon: '🪑', label: '家具' }, { icon: '📦', label: 'その他' },
            ].map(({ icon, label }) => (
              <div key={label} className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl hover:bg-indigo-50 hover:shadow-md transition-all duration-200 cursor-pointer border border-gray-100 hover:border-indigo-200">
                <span className="text-3xl mb-2">{icon}</span>
                <span className="text-sm font-medium text-gray-700">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">シンプルな料金体系</h2>
          </div>

          <Card className="border-2 border-indigo-200 shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-blue-600 px-8 py-6 text-center">
              <h3 className="text-2xl font-bold text-white">出品代行手数料</h3>
            </div>
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <span className="text-6xl font-extrabold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">20</span>
                <span className="text-2xl font-bold text-gray-500 ml-1">%</span>
              </div>
              <p className="text-gray-600 mb-8 text-lg">落札額に対してのみ発生</p>
              <div className="space-y-3 text-left max-w-sm mx-auto">
                {['売れなかった場合は手数料ゼロ', '返却送料のみお客様負担', '写真撮影・出品代行費込み', '追加費用・月額費用なし'].map((text) => (
                  <div key={text} className="flex items-center text-gray-700">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                    <span className="text-sm font-medium">{text}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-8xl rotate-12">📦</div>
          <div className="absolute bottom-10 right-10 text-8xl -rotate-12">💰</div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
            まずは無料で
            <br />
            出品チェック
          </h2>
          <p className="text-lg md:text-xl mb-10 opacity-90 leading-relaxed">
            会員登録なしで、あなたのアイテムが
            <br />
            いくらで売れるかすぐにチェックできます。
          </p>
          <Link href="/check">
            <Button className="bg-white text-indigo-600 hover:bg-gray-50 px-10 py-6 text-lg font-bold shadow-2xl hover:shadow-3xl transition-all hover:scale-105 rounded-xl">
              無料チェックを試す
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

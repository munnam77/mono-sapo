import React from 'react';
import { Package } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="hidden md:block bg-gray-900 text-gray-400 border-t border-gray-800">
      <div className="h-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-500" />
      <div className="container mx-auto px-4 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Package className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">モノサポ</span>
            </div>
            <p className="text-sm leading-relaxed">
              出品から換金まで、あなたの「売りたい」をプロがサポートします。
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">サービス</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-white transition-colors cursor-pointer">出品チェック</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">出品依頼</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">料金プラン</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">よくある質問</span></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">サポート</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-white transition-colors cursor-pointer">ご利用ガイド</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">お問い合わせ</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">取引の流れ</span></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">運営情報</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-white transition-colors cursor-pointer">運営会社</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">利用規約</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">プライバシーポリシー</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">特定商取引法に基づく表記</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-500">
          <p>&copy; 2026 モノサポ All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  createdAt: string;
  pointBalance: number;
  pendingPoints: number;
  bankInfo?: {
    bankName: string;
    branchName: string;
    accountType: string;
    accountNumber: string;
    accountHolder: string;
  };
}

export type RequestStatus =
  | 'draft'
  | 'received'
  | 'arrived'
  | 'assessing'
  | 'listed'
  | 'sold'
  | 'settled'
  | 'cancelled';

export interface ConsignmentItem {
  id: string;
  category: string;
  subcategory: string;
  brand?: string;
  itemName: string;
  condition: 'new' | 'like_new' | 'good' | 'fair' | 'poor';
  quantity: number;
  description: string;
  photos: string[];
  estimatedPrice?: number;
}

export interface ConsignmentRequest {
  id: string;
  userId: string;
  status: RequestStatus;
  items: ConsignmentItem[];
  shippingMethod: 'self_ship' | 'pickup';
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
  // Settlement info
  auctionPrice?: number;
  commission?: number;
  commissionRate?: number;
  settlementAmount?: number;
  settledAt?: string;
  // Admin notes
  adminNotes?: string;
}

export interface PointTransaction {
  id: string;
  userId: string;
  requestId?: string;
  type: 'earned' | 'cashout' | 'adjustment' | 'offset';
  amount: number;
  status: 'pending' | 'confirmed' | 'processed';
  description: string;
  createdAt: string;
  confirmedAt?: string;
}

export interface CashoutRequest {
  id: string;
  userId: string;
  amount: number;
  status: 'pending' | 'approved' | 'paid' | 'rejected';
  requestedAt: string;
  processedAt?: string;
  adminNote?: string;
}

export const STATUS_LABELS: Record<RequestStatus, string> = {
  draft: '下書き',
  received: '受付済み',
  arrived: '到着確認',
  assessing: '査定中',
  listed: '出品中',
  sold: '落札済み',
  settled: '精算済み',
  cancelled: 'キャンセル',
};

export const STATUS_COLORS: Record<RequestStatus, string> = {
  draft: 'bg-gray-100 text-gray-700 border-gray-200',
  received: 'bg-blue-50 text-blue-700 border-blue-200',
  arrived: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  assessing: 'bg-amber-50 text-amber-700 border-amber-200',
  listed: 'bg-purple-50 text-purple-700 border-purple-200',
  sold: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  settled: 'bg-green-50 text-green-700 border-green-200',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
};

export const CONDITION_LABELS: Record<string, string> = {
  new: '新品・未使用',
  like_new: '未使用に近い',
  good: '目立った傷汚れなし',
  fair: 'やや傷や汚れあり',
  poor: '傷や汚れあり',
};

export const CATEGORIES = [
  { id: 'brand_bag', label: 'ブランドバッグ', icon: '👜' },
  { id: 'watch', label: '腕時計', icon: '⌚' },
  { id: 'jewelry', label: 'ジュエリー・アクセサリー', icon: '💎' },
  { id: 'brand_clothes', label: 'ブランド衣類', icon: '👔' },
  { id: 'electronics', label: '家電・カメラ', icon: '📷' },
  { id: 'hobby', label: 'ホビー・コレクション', icon: '🎨' },
  { id: 'sports', label: 'スポーツ用品', icon: '⚽' },
  { id: 'musical', label: '楽器', icon: '🎸' },
  { id: 'furniture', label: '家具・インテリア', icon: '🪑' },
  { id: 'other', label: 'その他', icon: '📦' },
];


export enum LayerType {
  FRONTEND = 'FRONTEND',
  GATEWAY = 'GATEWAY',
  BACKEND = 'BACKEND',
  AI = 'AI',
  DATA = 'DATA',
  INFRA = 'INFRA'
}

export type MarketplacePlatform = 'EliteAsset' | 'CreativeHub' | 'AuctionSentinel' | 'Shopee' | 'Lazada' | 'Amazon' | 'Rakuten' | 'Internal';
export type AssetCategory = 'fine_art' | 'antique' | 'real_estate' | 'luxury_vehicle' | 'digital_asset';
export type KYCStatus = 'pending' | 'verified' | 'failed';
export type Language = 'vi' | 'en';

export interface Reputation {
  score: number; // 0-1000
  history: string[];
  lastTransactionDate: string;
  violationsCount: number;
}

export interface UserProfile {
  id: string;
  kycStatus: KYCStatus;
  reputation: Reputation;
  balance: number;
  depositHold: number;
}

export interface BidEntry {
  id: string;
  userId: string;
  amount: number;
  timestamp: string;
  isFlagged: boolean;
  ipHash: string;
}

export interface HighValueAsset {
  id: string;
  name: string;
  price: number; // Reserve price
  currency: string;
  expertValuation: number;
  assetCategory: AssetCategory;
  image: string;
  view360Url?: string;
  isAuction: boolean;
  auctionData?: {
    currentBid: number;
    endTime: string;
    totalBids: number;
    minIncrement: number;
    bids: BidEntry[];
    requiredDepositRatio: number; // e.g., 0.1 for 10%
  };
  certificate: {
    contractAddress: string;
    tokenId: string;
    blockchain: string;
    mintDate: string;
    verificationHash: string;
    ownerAddress?: string;
  };
  content: Record<Language, { story: string; description: string; specs: Record<string, string> }>;
  // Common fields for compatibility
  platform: MarketplacePlatform;
  rating: number;
  reviews: number;
  stock: number;
  url: string;
}

// Architecture types
export interface Node {
  id: string;
  label: string;
  icon: string;
  description: string;
  layer: LayerType;
  x: number;
  y: number;
  width: number;
  height: number;
  subItems?: string[];
}

export interface Edge {
  id: string;
  from: string;
  to: string;
}

export interface ArchitectureData {
  nodes: Node[];
  edges: Edge[];
}

// Marketplace types
export interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  platform: MarketplacePlatform;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  url: string;
  content: Record<Language, { story: string; description: string; specs: Record<string, string> }>;
  originalPrice?: number;
  isAiRecommended?: boolean;
}

export interface Bundle {
  id: string;
  type: 'functional' | 'style';
  name: Record<Language, string>;
  description: Record<Language, string>;
  products: Product[];
  discount: number;
}

// Creative Hub types
export type LicenseType = 'personal' | 'commercial';

export interface CreativeProduct extends Product {
  category: 'music' | 'model3d' | 'book' | 'architecture';
  creator: string;
  previewUrl: string;
  tags: string[];
  licenses: {
    type: LicenseType;
    price: number;
    description: Record<Language, string>;
  }[];
}

// Experience Hub types
export interface Course {
  id: string;
  title: string;
  thumbnail: string;
  lessons: number;
  enrolled: number;
  duration: string;
  instructor: string;
}

export interface LiveEvent {
  id: string;
  title: string;
  thumbnail: string;
  viewerCount: number;
  startTime: string;
  type: string;
}

export type Category = 'air-fryer' | 'blender' | 'coffee-maker';

export type CleaningDifficulty = 'easy' | 'medium' | 'hard';

export interface SellingPoint {
  title: string;
  description: string;
}

export interface ProductSpecs {
  capacity: string;
  power: string;
  cleaningDifficulty: CleaningDifficulty;
  warranty: string;
  weight?: string;
  dimensions?: string;
  material?: string;
  [key: string]: string | undefined;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  brand: string;
  price: number;
  image: string;
  sellingPoints: SellingPoint[];
  specs: ProductSpecs;
}

export interface AppState {
  compareList: string[];
  favorites: string[];
  currentCategory: Category | 'all';
  addToCompare: (productId: string) => void;
  removeFromCompare: (productId: string) => void;
  toggleFavorite: (productId: string) => void;
  setCurrentCategory: (category: Category | 'all') => void;
  clearCompare: () => void;
}

export const CATEGORY_LABELS: Record<Category | 'all', string> = {
  'all': '全部',
  'air-fryer': '空气炸锅',
  'blender': '破壁机',
  'coffee-maker': '咖啡机',
};

export const CLEANING_LABELS: Record<CleaningDifficulty, string> = {
  'easy': '易清洗',
  'medium': '中等',
  'hard': '较难',
};

export const SPEC_LABELS: Record<string, string> = {
  capacity: '容量',
  power: '功率',
  cleaningDifficulty: '清洗难度',
  warranty: '售后政策',
  weight: '重量',
  dimensions: '尺寸',
  material: '材质',
};

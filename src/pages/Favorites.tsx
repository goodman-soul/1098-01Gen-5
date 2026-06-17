import { Heart, ShoppingCart } from 'lucide-react';
import { Product } from '@/types';
import FavoriteList from '@/components/FavoriteList';
import ShoppingList from '@/components/ShoppingList';
import { useAppStore } from '@/store/useAppStore';
import { getProductById } from '@/data/products';

export default function Favorites() {
  const { favorites } = useAppStore();
  const products = favorites
    .map(id => getProductById(id))
    .filter((p): p is Product => p !== undefined);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50/30">
      <section className="pt-24 pb-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div
            className="flex items-center gap-3 mb-8"
            style={{ animation: 'fadeInUp 0.5s ease-out' }}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Heart className="w-6 h-6 text-white" fill="white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 font-serif">我的收藏</h1>
              <p className="text-sm text-slate-500">
                共收藏 {products.length} 款产品
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div
              className="lg:col-span-2"
              style={{ animation: 'fadeInUp 0.5s ease-out 0.1s both' }}
            >
              <h2 className="text-lg font-bold text-slate-800 mb-4 font-serif flex items-center gap-2">
                <Heart className="w-5 h-5 text-orange-500" />
                收藏列表
              </h2>
              <FavoriteList products={products} />
            </div>

            <div style={{ animation: 'fadeInUp 0.5s ease-out 0.2s both' }}>
              <h2 className="text-lg font-bold text-slate-800 mb-4 font-serif flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-teal-600" />
                购买清单
              </h2>
              <ShoppingList products={products} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

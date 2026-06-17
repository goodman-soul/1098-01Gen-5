import { Heart, Trash2, ShoppingCart, Scale } from 'lucide-react';
import { Product } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { useNavigate } from 'react-router-dom';

interface FavoriteListProps {
  products: Product[];
}

export default function FavoriteList({ products }: FavoriteListProps) {
  const navigate = useNavigate();
  const { toggleFavorite, addToCompare, compareList } = useAppStore();

  if (products.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
          <Heart className="w-8 h-8 text-slate-300" />
        </div>
        <h3 className="text-lg font-medium text-slate-600 mb-2">还没有收藏</h3>
        <p className="text-sm text-slate-400 mb-6">去产品页逛逛，收藏心仪的小家电吧</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-full font-medium text-sm hover:shadow-lg hover:shadow-teal-500/30 transition-all"
        >
          去逛逛
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {products.map((product, idx) => {
        const isInCompare = compareList.includes(product.id);
        const canAdd = compareList.length < 4 && !isInCompare;

        return (
          <div
            key={product.id}
            className="bg-white rounded-xl border border-slate-100 p-4 flex items-center gap-4 hover:shadow-md hover:border-teal-200 transition-all group"
            style={{ animation: `fadeInUp 0.4s ease-out ${idx * 0.08}s both` }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
            />

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-slate-800 truncate">{product.name}</h3>
              <p className="text-sm text-slate-500 mb-2">{product.brand}</p>
              <p className="text-lg font-bold text-teal-700 font-serif">¥{product.price}</p>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => {
                  if (!isInCompare) addToCompare(product.id);
                  navigate('/');
                }}
                disabled={!canAdd}
                className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all ${
                  isInCompare
                    ? 'bg-teal-50 text-teal-700'
                    : canAdd
                    ? 'bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700'
                    : 'bg-slate-50 text-slate-300 cursor-not-allowed'
                }`}
              >
                <Scale className="w-4 h-4" />
                {isInCompare ? '已对比' : '对比'}
              </button>

              <button
                onClick={() => toggleFavorite(product.id)}
                className="w-10 h-10 rounded-lg bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500 flex items-center justify-center transition-all"
                title="移除收藏"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

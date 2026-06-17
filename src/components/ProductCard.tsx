import { Heart, Scale, Check, X, Sparkles, Info } from 'lucide-react';
import { Product, CATEGORY_LABELS, CLEANING_LABELS } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { compareList, favorites, addToCompare, removeFromCompare, toggleFavorite } = useAppStore();

  const isInCompare = compareList.includes(product.id);
  const isFavorite = favorites.includes(product.id);
  const canAddToCompare = compareList.length < 4 && !isInCompare;

  const handleCompareClick = () => {
    if (isInCompare) {
      removeFromCompare(product.id);
    } else if (canAddToCompare) {
      addToCompare(product.id);
    }
  };

  return (
    <div
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 hover:border-teal-200 hover:-translate-y-1"
      style={{
        animation: `fadeInUp 0.5s ease-out ${index * 0.08}s both`,
      }}
    >
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-slate-600 shadow-sm">
            {CATEGORY_LABELS[product.category]}
          </span>
        </div>
        <button
          onClick={() => toggleFavorite(product.id)}
          className={cn(
            "absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200",
            isFavorite
              ? "bg-orange-500 text-white shadow-lg shadow-orange-500/40 scale-110"
              : "bg-white/90 backdrop-blur-sm text-slate-400 hover:text-orange-500 hover:bg-white"
          )}
        >
          <Heart className="w-4 h-4" fill={isFavorite ? "currentColor" : "none"} />
        </button>

        <button
          onClick={handleCompareClick}
          className={cn(
            "absolute bottom-3 right-3 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all duration-200",
            isInCompare
              ? "bg-teal-600 text-white shadow-lg shadow-teal-500/40"
              : canAddToCompare
              ? "bg-white/90 backdrop-blur-sm text-slate-600 hover:bg-teal-50 hover:text-teal-700"
              : "bg-white/50 text-slate-400 cursor-not-allowed"
          )}
          disabled={!isInCompare && !canAddToCompare}
        >
          {isInCompare ? (
            <>
              <Check className="w-3.5 h-3.5" />
              已加入对比
            </>
          ) : (
            <>
              <Scale className="w-3.5 h-3.5" />
              加入对比
            </>
          )}
        </button>
      </div>

      <div className="p-5">
        <div className="text-xs text-slate-400 mb-1">{product.brand}</div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2 line-clamp-1">
          {product.name}
        </h3>
        <div className="text-2xl font-bold text-teal-700 mb-4 font-serif">
          ¥{product.price}
        </div>

        <div className="space-y-3">
          <div className="p-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-100">
            <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              广告卖点
            </div>
            <p className="text-sm text-amber-800 line-clamp-2 italic">
              "{product.sellingPoints[0]?.description}"
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
              <Info className="w-3.5 h-3.5" />
              真实参数
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="text-slate-500">
                容量：<span className="text-slate-700 font-medium">{product.specs.capacity}</span>
              </div>
              <div className="text-slate-500">
                功率：<span className="text-slate-700 font-medium">{product.specs.power}</span>
              </div>
              <div className="text-slate-500">
                清洗：<span className="text-slate-700 font-medium">{CLEANING_LABELS[product.specs.cleaningDifficulty]}</span>
              </div>
              <div className="text-slate-500">
                售后：<span className="text-slate-700 font-medium">{product.specs.warranty.replace('全国联保', '')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

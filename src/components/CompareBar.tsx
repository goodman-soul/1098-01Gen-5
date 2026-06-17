import { Product } from '@/types';
import { useNavigate } from 'react-router-dom';
import { Scale, X, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { getProductById } from '@/data/products';
import { cn } from '@/lib/utils';

export default function CompareBar() {
  const navigate = useNavigate();
  const { compareList, removeFromCompare, clearCompare } = useAppStore();

  const products = compareList
    .map(id => getProductById(id))
    .filter((p): p is Product => p !== undefined);
  const isVisible = compareList.length > 0;
  const canCompare = compareList.length >= 2;

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      <div className="bg-white/90 backdrop-blur-lg border-t border-slate-200/60 shadow-2xl shadow-slate-900/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="flex items-center gap-2 text-slate-600">
                <Scale className="w-5 h-5 text-teal-600" />
                <span className="font-medium">对比栏</span>
                <span className="text-sm text-slate-400">({compareList.length}/4)</span>
              </div>

              <div className="flex items-center gap-3 flex-1 min-w-0 overflow-x-auto pb-1">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className={cn(
                      "relative flex items-center gap-2 px-3 py-2 rounded-xl flex-shrink-0",
                      "bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200"
                    )}
                    style={{
                      animation: 'slideIn 0.3s ease-out',
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div className="min-w-0 max-w-[120px]">
                      <p className="text-sm font-medium text-slate-700 truncate">{product.name}</p>
                      <p className="text-xs text-teal-600 font-semibold">¥{product.price}</p>
                    </div>
                    <button
                      onClick={() => removeFromCompare(product.id)}
                      className="ml-1 w-5 h-5 rounded-full bg-white text-slate-400 hover:text-slate-700 hover:bg-slate-200 flex items-center justify-center transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {compareList.length < 4 && (
                  <div className="text-sm text-slate-400 flex-shrink-0 px-2">
                    还可添加 {4 - compareList.length} 个产品
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                onClick={clearCompare}
                className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors"
              >
                清空
              </button>
              <button
                onClick={() => navigate('/compare')}
                disabled={!canCompare}
                className={cn(
                  "px-6 py-2.5 rounded-full font-medium text-sm flex items-center gap-2 transition-all duration-200",
                  canCompare
                    ? "bg-gradient-to-r from-teal-600 to-teal-700 text-white shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 hover:scale-105"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                )}
              >
                开始对比
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

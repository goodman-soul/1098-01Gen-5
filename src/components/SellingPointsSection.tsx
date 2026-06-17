import { Sparkles, AlertTriangle } from 'lucide-react';
import { Product } from '@/types';

interface SellingPointsSectionProps {
  products: Product[];
}

export default function SellingPointsSection({ products }: SellingPointsSectionProps) {
  if (products.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800 font-serif">广告卖点</h2>
          <div className="flex items-center gap-1.5 text-xs text-amber-600">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>以下为厂商营销话术，请理性参考</span>
          </div>
        </div>
      </div>

      <div className={`grid gap-4 ${
        products.length === 1 ? 'grid-cols-1' :
        products.length === 2 ? 'md:grid-cols-2' :
        products.length === 3 ? 'md:grid-cols-3' :
        'md:grid-cols-2 lg:grid-cols-4'
      }`}>
        {products.map((product, idx) => (
          <div
            key={product.id}
            className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 rounded-2xl p-5 border border-amber-200/50 relative overflow-hidden"
            style={{ animation: `fadeInUp 0.5s ease-out ${idx * 0.1}s both` }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-200/40 to-transparent rounded-full -translate-y-1/2 translate-x-1/2" />

            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 rounded-xl object-cover shadow-md"
                />
                <div>
                  <h3 className="font-semibold text-amber-900">{product.name}</h3>
                  <p className="text-sm text-amber-700 font-medium">¥{product.price}</p>
                </div>
              </div>

              <div className="space-y-3">
                {product.sellingPoints.map((point, pIdx) => (
                  <div key={pIdx} className="bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-amber-200/50">
                    <h4 className="text-sm font-semibold text-amber-800 mb-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
                      {point.title}
                    </h4>
                    <p className="text-sm text-amber-700 italic leading-relaxed">
                      "{point.description}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

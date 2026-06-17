import { CheckCircle, ShieldCheck } from 'lucide-react';
import { Product, SPEC_LABELS, CLEANING_LABELS, CleaningDifficulty } from '@/types';

interface RealSpecsSectionProps {
  products: Product[];
}

const specKeys = ['capacity', 'power', 'cleaningDifficulty', 'warranty', 'weight', 'dimensions', 'material'];

export default function RealSpecsSection({ products }: RealSpecsSectionProps) {
  if (products.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
          <ShieldCheck className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800 font-serif">真实参数</h2>
          <div className="flex items-center gap-1.5 text-xs text-teal-600">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>以下为客观参数数据，可放心参考</span>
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
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden"
            style={{ animation: `fadeInUp 0.5s ease-out ${idx * 0.1}s both` }}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-emerald-500" />

            <div className="flex items-center gap-3 mb-4 mt-1">
              <img
                src={product.image}
                alt={product.name}
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div>
                <h3 className="font-semibold text-slate-800">{product.name}</h3>
                <p className="text-sm text-teal-600 font-medium">¥{product.price}</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {specKeys.map((specKey) => {
                const value = product.specs[specKey];
                if (!value) return null;

                const label = SPEC_LABELS[specKey] || specKey;
                let displayValue = value;
                if (specKey === 'cleaningDifficulty') {
                  displayValue = CLEANING_LABELS[value as CleaningDifficulty];
                }

                return (
                  <div key={specKey} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                    <span className="text-sm text-slate-500">{label}</span>
                    <span className="text-sm font-medium text-slate-700">{displayValue}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

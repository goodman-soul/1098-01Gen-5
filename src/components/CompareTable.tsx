import { Check, X, TrendingUp, Sparkles, Info } from 'lucide-react';
import { Product, SPEC_LABELS, CLEANING_LABELS, CleaningDifficulty } from '@/types';
import { cn } from '@/lib/utils';

interface CompareTableProps {
  products: Product[];
}

const cleaningOrder: Record<CleaningDifficulty, number> = {
  'easy': 1,
  'medium': 2,
  'hard': 3,
};

function parseCapacity(value: string): number {
  const match = value.match(/([\d.]+)/);
  return match ? parseFloat(match[1]) : 0;
}

function parsePower(value: string): number {
  const match = value.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

function parseWarrantyYears(value: string): number {
  const match = value.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

export default function CompareTable({ products }: CompareTableProps) {
  if (products.length === 0) {
    return null;
  }

  const getBestValue = (specKey: string, isHigherBetter: boolean): string | null => {
    if (products.length < 2) return null;

    let bestId: string | null = null;
    let bestValue = isHigherBetter ? -Infinity : Infinity;

    products.forEach(product => {
      let value: number;
      const specValue = product.specs[specKey];

      if (!specValue) return;

      switch (specKey) {
        case 'capacity':
          value = parseCapacity(specValue);
          break;
        case 'power':
          value = parsePower(specValue);
          break;
        case 'cleaningDifficulty':
          value = cleaningOrder[specValue as CleaningDifficulty];
          break;
        case 'warranty':
          value = parseWarrantyYears(specValue);
          break;
        default:
          return;
      }

      if (isHigherBetter ? value > bestValue : value < bestValue) {
        bestValue = value;
        bestId = product.id;
      }
    });

    return bestId;
  };

  const specKeys = ['capacity', 'power', 'cleaningDifficulty', 'warranty', 'weight', 'dimensions', 'material'];
  const higherBetter: Record<string, boolean> = {
    capacity: true,
    power: true,
    cleaningDifficulty: false,
    warranty: true,
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="bg-gradient-to-r from-slate-50 to-slate-100">
              <th className="text-left px-6 py-4 w-36 flex-shrink-0 sticky left-0 bg-slate-50 z-10">
                <span className="text-sm font-semibold text-slate-500">参数对比</span>
              </th>
              {products.map((product, idx) => (
                <th
                  key={product.id}
                  className="px-4 py-4 text-center min-w-[180px]"
                  style={{ animation: `fadeInUp 0.4s ease-out ${idx * 0.1}s both` }}
                >
                  <div className="flex flex-col items-center gap-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div className="text-sm font-semibold text-slate-800">{product.name}</div>
                    <div className="text-lg font-bold text-teal-700 font-serif">¥{product.price}</div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {specKeys.map((specKey, idx) => {
              const label = SPEC_LABELS[specKey] || specKey;
              const bestId = getBestValue(specKey, higherBetter[specKey] ?? true);
              const isHighlight = products.length >= 2 && bestId !== null;

              return (
                <tr key={specKey} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="px-6 py-3 sticky left-0 z-10 bg-inherit">
                    <span className="text-sm font-medium text-slate-600">{label}</span>
                  </td>
                  {products.map((product) => {
                    const value = product.specs[specKey];
                    const isBest = isHighlight && product.id === bestId;
                    let displayValue = value;
                    if (specKey === 'cleaningDifficulty' && value) {
                      displayValue = CLEANING_LABELS[value as CleaningDifficulty];
                    }

                    return (
                      <td key={product.id} className="px-4 py-3 text-center">
                        {value ? (
                          <span
                            className={cn(
                              "text-sm inline-flex items-center gap-1",
                              isBest
                                ? "font-bold text-teal-700 bg-teal-50 px-2 py-1 rounded-lg"
                                : "text-slate-700"
                            )}
                          >
                            {isBest && <TrendingUp className="w-3.5 h-3.5" />}
                            {displayValue}
                          </span>
                        ) : (
                          <span className="text-sm text-slate-300">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

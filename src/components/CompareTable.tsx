import { Product, SPEC_LABELS, CLEANING_LABELS, CleaningDifficulty } from '@/types';

interface CompareTableProps {
  products: Product[];
}

export default function CompareTable({ products }: CompareTableProps) {
  if (products.length === 0) {
    return null;
  }

  const specKeys = ['capacity', 'power', 'cleaningDifficulty', 'warranty', 'weight', 'dimensions', 'material'];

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

              return (
                <tr key={specKey} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="px-6 py-3 sticky left-0 z-10 bg-inherit">
                    <span className="text-sm font-medium text-slate-600">{label}</span>
                  </td>
                  {products.map((product) => {
                    const value = product.specs[specKey];
                    let displayValue = value;
                    if (specKey === 'cleaningDifficulty' && value) {
                      displayValue = CLEANING_LABELS[value as CleaningDifficulty];
                    }

                    return (
                      <td key={product.id} className="px-4 py-3 text-center">
                        {value ? (
                          <span className="text-sm text-slate-700">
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

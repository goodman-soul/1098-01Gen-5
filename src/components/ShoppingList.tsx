import { useState } from 'react';
import { Printer, ShoppingCart, X, Download, Check, AlertCircle } from 'lucide-react';
import { Product } from '@/types';
import { cn } from '@/lib/utils';

interface ShoppingListProps {
  products: Product[];
}

export default function ShoppingList({ products }: ShoppingListProps) {
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const totalPrice = products.reduce((sum, p) => sum + p.price, 0);

  const handleCopy = async () => {
    const text = products.map(
      (p, i) => `${i + 1}. ${p.name} - ¥${p.price}`
    ).join('\n') + `\n\n总计: ¥${totalPrice}`;

    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard API not available');
      }
      await navigator.clipboard.writeText(text);
      setCopyError(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      setCopied(false);
      setCopyError(true);
      setTimeout(() => setCopyError(false), 3000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (products.length === 0) return null;

  return (
    <>
      <div className="bg-gradient-to-br from-teal-600 to-emerald-700 rounded-2xl p-6 text-white shadow-xl shadow-teal-500/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg">购买清单</h3>
              <p className="text-sm text-teal-100">{products.length} 件商品</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-teal-200">预估总价</p>
            <p className="text-2xl font-bold font-serif">¥{totalPrice}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setShowModal(true)}
            className="flex-1 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2"
          >
            查看清单
          </button>
          <button
            onClick={handleCopy}
            className={cn(
              "px-4 py-2.5 backdrop-blur-sm rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2",
              copyError
                ? "bg-red-500/30 hover:bg-red-500/40"
                : "bg-white/20 hover:bg-white/30"
            )}
          >
            {copyError ? (
              <>
                <AlertCircle className="w-4 h-4" />
                复制失败
              </>
            ) : copied ? (
              <>
                <Check className="w-4 h-4" />
                已复制
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                复制
              </>
            )}
          </button>
        </div>

        {copyError && (
          <div className="mt-3 p-2 bg-red-500/20 rounded-lg text-sm text-red-100 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>复制失败，请手动选择文本复制</span>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-hidden flex flex-col"
            style={{ animation: 'fadeInUp 0.3s ease-out' }}
          >
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-800">购买清单</h3>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              <div className="space-y-3" id="shopping-list-print">
                {products.map((product, idx) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl"
                  >
                    <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {idx + 1}
                    </span>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 truncate">{product.name}</p>
                      <p className="text-xs text-slate-500">{product.brand}</p>
                    </div>
                    <p className="text-sm font-bold text-teal-700 flex-shrink-0">¥{product.price}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-4 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-xl border border-teal-100">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 font-medium">合计</span>
                  <span className="text-xl font-bold text-teal-700 font-serif">¥{totalPrice}</span>
                </div>
              </div>

              <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-100">
                <p className="text-xs text-amber-700">
                  💡 提示：价格仅供参考，请以实际购买页面为准
                </p>
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 flex gap-3 print:hidden">
              <button
                onClick={handlePrint}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl font-medium text-slate-700 text-sm transition-all flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                打印清单
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-xl font-medium text-sm hover:shadow-lg hover:shadow-teal-500/30 transition-all"
              >
                完成
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #shopping-list-print, #shopping-list-print * {
            visibility: visible;
          }
          #shopping-list-print {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}

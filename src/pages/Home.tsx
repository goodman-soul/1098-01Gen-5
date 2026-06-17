import { Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import CategoryTabs from '@/components/CategoryTabs';
import ProductCard from '@/components/ProductCard';
import CompareBar from '@/components/CompareBar';
import { useAppStore } from '@/store/useAppStore';
import { getProductsByCategory } from '@/data/products';

export default function Home() {
  const { currentCategory, compareList } = useAppStore();
  const products = getProductsByCategory(currentCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
      <section className="pt-28 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-50 border border-teal-200 rounded-full text-sm text-teal-700 mb-4"
              style={{ animation: 'fadeInDown 0.6s ease-out' }}
            >
              <Sparkles className="w-4 h-4" />
              理性选购，不踩坑
            </div>
            <h1
              className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 font-serif"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.1s both' }}
            >
              厨房小家电<span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">对比平台</span>
            </h1>
            <p
              className="text-lg text-slate-500 max-w-2xl mx-auto"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.2s both' }}
            >
              广告卖点和真实参数分开看，帮你做出最明智的购买决策
            </p>
          </div>

          <div
            className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12"
            style={{ animation: 'fadeInUp 0.6s ease-out 0.3s both' }}
          >
            <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm">广告卖点</p>
                <p className="text-xs text-slate-500">厂商营销话术</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-teal-500" />
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm">真实参数</p>
                <p className="text-xs text-slate-500">客观数据对比</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center">
                <ArrowRight className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm">收藏清单</p>
                <p className="text-xs text-slate-500">一键生成购买单</p>
              </div>
            </div>
          </div>

          <div
            className="mb-8"
            style={{ animation: 'fadeInUp 0.6s ease-out 0.4s both' }}
          >
            <h2 className="text-xl font-bold text-slate-800 mb-4 font-serif">选择品类</h2>
            <CategoryTabs />
          </div>

          <div
            className="mb-4 flex items-center justify-between"
            style={{ animation: 'fadeInUp 0.6s ease-out 0.5s both' }}
          >
            <h2 className="text-xl font-bold text-slate-800 font-serif">
              全部产品
              <span className="ml-2 text-sm font-normal text-slate-400">
                ({products.length} 款)
              </span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-32">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CompareBar />
    </div>
  );
}

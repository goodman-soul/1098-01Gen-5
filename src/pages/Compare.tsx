import { Product } from '@/types';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Scale, AlertCircle, Sparkles } from 'lucide-react';
import CompareTable from '@/components/CompareTable';
import SellingPointsSection from '@/components/SellingPointsSection';
import RealSpecsSection from '@/components/RealSpecsSection';
import CompareBar from '@/components/CompareBar';
import { useAppStore } from '@/store/useAppStore';
import { getProductById } from '@/data/products';

export default function Compare() {
  const navigate = useNavigate();
  const { compareList } = useAppStore();

  const products = compareList
    .map(id => getProductById(id))
    .filter((p): p is Product => p !== undefined);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30 pb-32">
      <section className="pt-24 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6 transition-colors"
            style={{ animation: 'fadeInLeft 0.4s ease-out' }}
          >
            <ArrowLeft className="w-4 h-4" />
            返回产品列表
          </button>

          <div
            className="flex items-center gap-3 mb-8"
            style={{ animation: 'fadeInUp 0.5s ease-out' }}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
              <Scale className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 font-serif">产品对比</h1>
              <p className="text-sm text-slate-500">
                共 {products.length} 款产品 · 广告卖点与真实参数分开看
              </p>
            </div>
          </div>

          {products.length < 2 ? (
            <div
              className="text-center py-16 bg-white rounded-2xl border border-slate-100"
              style={{ animation: 'fadeInUp 0.5s ease-out 0.1s both' }}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-lg font-medium text-slate-600 mb-2">
                请至少选择 2 款产品进行对比
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                返回产品列表，选择你感兴趣的产品加入对比
              </p>
              <button
                onClick={() => navigate('/')}
                className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-full font-medium text-sm hover:shadow-lg hover:shadow-teal-500/30 transition-all"
              >
                去选择产品
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              <div style={{ animation: 'fadeInUp 0.5s ease-out 0.1s both' }}>
                <CompareTable products={products} />
              </div>

              <div
                className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl"
                style={{ animation: 'fadeInUp 0.5s ease-out 0.2s both' }}
              >
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-amber-800 mb-1">温馨提示</p>
                    <p className="text-sm text-amber-700">
                      下方分为「广告卖点」和「真实参数」两个区域。广告卖点为厂商营销话术，仅供参考；
                      真实参数为客观数据，可放心对比。请理性判断，不要被营销话术误导。
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ animation: 'fadeInUp 0.5s ease-out 0.3s both' }}>
                <SellingPointsSection products={products} />
              </div>

              <div style={{ animation: 'fadeInUp 0.5s ease-out 0.4s both' }}>
                <RealSpecsSection products={products} />
              </div>
            </div>
          )}
        </div>
      </section>

      <CompareBar />
    </div>
  );
}

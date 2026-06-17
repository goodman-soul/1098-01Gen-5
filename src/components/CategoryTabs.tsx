import { Wind, Blend, Coffee, LayoutGrid } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { Category, CATEGORY_LABELS } from '@/types';

const categories: (Category | 'all')[] = ['all', 'air-fryer', 'blender', 'coffee-maker'];

const categoryIcons: Record<Category | 'all', React.ComponentType<{ className?: string }>> = {
  'all': LayoutGrid,
  'air-fryer': Wind,
  'blender': Blend,
  'coffee-maker': Coffee,
};

export default function CategoryTabs() {
  const { currentCategory, setCurrentCategory } = useAppStore();

  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((cat) => {
        const Icon = categoryIcons[cat];
        const isActive = currentCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => setCurrentCategory(cat)}
            className={`relative px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
              isActive
                ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white shadow-lg shadow-teal-500/30 scale-105'
                : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
            }`}
          >
            <Icon className="w-4 h-4" />
            {CATEGORY_LABELS[cat]}
          </button>
        );
      })}
    </div>
  );
}

import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'airfryer-001',
    name: '智烹空气炸锅 Pro',
    category: 'air-fryer',
    brand: '智烹',
    price: 899,
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=600&q=80',
    sellingPoints: [
      {
        title: '无油更健康',
        description: '360° 热风循环，无需放油也能做出酥脆口感，减脂期必备神器'
      },
      {
        title: '超大容量',
        description: '6.5L 超大容量，全家分享，一次性搞定整只炸鸡'
      },
      {
        title: '智能触控',
        description: 'LED 大彩屏，8 大菜单一键选择，厨房小白也能秒变大厨'
      }
    ],
    specs: {
      capacity: '6.5L',
      power: '1500W',
      cleaningDifficulty: 'medium',
      warranty: '全国联保2年',
      weight: '5.2kg',
      dimensions: '320×320×380mm',
      material: '食品级不粘涂层',
    }
  },
  {
    id: 'airfryer-002',
    name: '轻食空气炸锅 Mini',
    category: 'air-fryer',
    brand: '轻食',
    price: 399,
    image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=600&q=80',
    sellingPoints: [
      {
        title: '小巧省空间',
        description: '迷你身材，租房党必备，轻松收纳不占地'
      },
      {
        title: '性价比之王',
        description: '入门首选，百元价格享受千元体验'
      },
      {
        title: '操作简单',
        description: '双旋钮设计，老人小孩都能用'
      }
    ],
    specs: {
      capacity: '3L',
      power: '1000W',
      cleaningDifficulty: 'easy',
      warranty: '全国联保1年',
      weight: '3kg',
      dimensions: '240×240×280mm',
      material: '食品级不粘涂层',
    }
  },
  {
    id: 'airfryer-003',
    name: '大厨空气炸锅 Max',
    category: 'air-fryer',
    brand: '大厨',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=600&q=80',
    sellingPoints: [
      {
        title: '顶流配置',
        description: '双风机设计，加热更均匀，专业级烹饪体验'
      },
      {
        title: '超大容量',
        description: '8L 家庭装，朋友聚餐不用等'
      },
      {
        title: 'APP 智能互联',
        description: '手机远程操控，海量云食谱实时更新'
      }
    ],
    specs: {
      capacity: '8L',
      power: '2000W',
      cleaningDifficulty: 'hard',
      warranty: '全国联保3年',
      weight: '7.8kg',
      dimensions: '380×380×420mm',
      material: '304 不锈钢 + 不粘涂层',
    }
  },
  {
    id: 'blender-001',
    name: '营养破壁机 旗舰款',
    category: 'blender',
    brand: '营养',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600&q=80',
    sellingPoints: [
      {
        title: '破壁免滤',
        description: '德国进口8叶刀头，粉碎更彻底，口感丝滑无渣'
      },
      {
        title: '预约功能',
        description: '12小时预约，早上起床就能喝到热豆浆'
      },
      {
        title: '静音设计',
        description: '隔音罩降噪技术，早上打豆浆不吵醒家人'
      }
    ],
    specs: {
      capacity: '1.75L',
      power: '1200W',
      cleaningDifficulty: 'medium',
      warranty: '全国联保2年',
      weight: '4.5kg',
      dimensions: '200×200×450mm',
      material: '高硼硅玻璃杯体',
    }
  },
  {
    id: 'blender-002',
    name: '便携破壁机 随身杯',
    category: 'blender',
    brand: '便携',
    price: 299,
    image: 'https://images.unsplash.com/photo-1590414825561-94b4145573e7?w=600&q=80',
    sellingPoints: [
      {
        title: '随身携带',
        description: 'USB 充电，无线使用，运动后来一杯鲜榨果汁'
      },
      {
        title: '一杯两用',
        description: '打完直接当水杯喝，出门带一个就够了'
      },
      {
        title: '颜值担当',
        description: '马卡龙色系，时尚外观，拿在手里就是潮流'
      }
    ],
    specs: {
      capacity: '0.5L',
      power: '150W',
      cleaningDifficulty: 'easy',
      warranty: '全国联保1年',
      weight: '0.8kg',
      dimensions: '80×80×200mm',
      material: 'Tritan 材质',
    }
  },
  {
    id: 'blender-003',
    name: '商用破壁机 专业级',
    category: 'blender',
    brand: '商用',
    price: 2599,
    image: 'https://images.unsplash.com/photo-1572892664531-e056d2f5d3d3?w=600&q=80',
    sellingPoints: [
      {
        title: '商用级动力',
        description: '2200W 大功率，冰沙、鱼骨统统搞定'
      },
      {
        title: '经久耐用',
        description: '全铜电机，连续工作不烧机，奶茶店专用'
      },
      {
        title: '大容量',
        description: '2.5L 大容量，商用家用两相宜'
      }
    ],
    specs: {
      capacity: '2.5L',
      power: '2200W',
      cleaningDifficulty: 'hard',
      warranty: '全国联保3年',
      weight: '6.8kg',
      dimensions: '220×220×520mm',
      material: '食品级 PC 杯体',
    }
  },
  {
    id: 'coffee-001',
    name: '精品意式咖啡机',
    category: 'coffee-maker',
    brand: '精品',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&q=80',
    sellingPoints: [
      {
        title: '意式浓缩',
        description: '15Bar 高压萃取，浓郁油脂，咖啡馆级别体验'
      },
      {
        title: '一键奶泡',
        description: '蒸汽打奶泡，在家也能做拿铁、卡布奇诺'
      },
      {
        title: '温度可控',
        description: 'PID 精准控温，每一帧都是最佳萃取温度'
      }
    ],
    specs: {
      capacity: '1.8L',
      power: '1350W',
      cleaningDifficulty: 'medium',
      warranty: '全国联保2年',
      weight: '5.5kg',
      dimensions: '280×320×380mm',
      material: '不锈钢机身',
    }
  },
  {
    id: 'coffee-002',
    name: '便捷胶囊咖啡机',
    category: 'coffee-maker',
    brand: '便捷',
    price: 699,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
    sellingPoints: [
      {
        title: '30秒出杯',
        description: '一键操作，胶囊放入就搞定，小白也会用'
      },
      {
        title: '口味丰富',
        description: '20+ 种胶囊口味选择，每天不重样'
      },
      {
        title: '小巧精致',
        description: '简约设计，办公桌、吧台都能放'
      }
    ],
    specs: {
      capacity: '0.8L',
      power: '1200W',
      cleaningDifficulty: 'easy',
      warranty: '全国联保1年',
      weight: '2.8kg',
      dimensions: '150×300×250mm',
      material: 'ABS 工程塑料',
    }
  },
  {
    id: 'coffee-003',
    name: '全自动美式咖啡机',
    category: 'coffee-maker',
    brand: '全自动',
    price: 1099,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    sellingPoints: [
      {
        title: '现磨现煮',
        description: '内置研磨器，咖啡豆现磨，新鲜每一杯'
      },
      {
        title: '预约功能',
        description: '设定时间，早上被咖啡香叫醒'
      },
      {
        title: '大容量',
        description: '12 杯大容量，家庭聚会不用等'
      }
    ],
    specs: {
      capacity: '1.5L',
      power: '1000W',
      cleaningDifficulty: 'medium',
      warranty: '全国联保2年',
      weight: '4.2kg',
      dimensions: '250×400×350mm',
      material: '不锈钢 + 玻璃壶',
    }
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
};

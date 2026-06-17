## 1. 架构设计

```mermaid
flowchart LR
    A["React 前端应用"] --> B["状态管理 (React useState + useContext)"]
    A --> C["本地存储 (localStorage)"]
    A --> D["Mock 数据 (静态 JSON)"]
```

纯前端单页应用，所有数据使用 Mock 数据，收藏和对比状态持久化到 localStorage。

## 2. 技术描述

- **前端**：React@18 + TypeScript + Vite
- **样式方案**：TailwindCSS@3 + CSS 变量
- **初始化工具**：Vite 官方脚手架
- **后端**：无后端，纯前端应用
- **数据库**：无数据库，使用 localStorage 持久化用户数据
- **图标**：Lucide React 图标库

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 首页 - 产品浏览、分类筛选、快速对比 |
| /compare | 对比页 - 多产品横向参数对比 |
| /favorites | 收藏页 - 收藏列表和购买清单 |

使用 React Router v6 管理路由。

## 4. 数据模型

### 4.1 产品数据模型

```typescript
interface Product {
  id: string;
  name: string;
  category: 'air-fryer' | 'blender' | 'coffee-maker';
  brand: string;
  price: number;
  image: string;
  
  // 广告卖点（营销话术）
  sellingPoints: {
    title: string;
    description: string;
  }[];
  
  // 真实参数（客观数据）
  specs: {
    capacity: string;        // 容量
    power: string;           // 功率
    cleaningDifficulty: 'easy' | 'medium' | 'hard';  // 清洗难度
    warranty: string;        // 售后政策
    [key: string]: string;
  };
  
  // 其他参数
  weight?: string;
  dimensions?: string;
  material?: string;
}
```

### 4.2 应用状态模型

```typescript
interface AppState {
  compareList: string[];    // 对比产品 ID 列表，最多 4 个
  favorites: string[];      // 收藏产品 ID 列表
  currentCategory: 'all' | 'air-fryer' | 'blender' | 'coffee-maker';
}
```

## 5. 组件结构

```
src/
├── components/
│   ├── Header.tsx          # 顶部导航
│   ├── CategoryTabs.tsx    # 分类标签
│   ├── ProductCard.tsx     # 产品卡片
│   ├── CompareBar.tsx      # 底部对比栏
│   ├── CompareTable.tsx    # 对比表格
│   ├── SellingPointsCard.tsx  # 广告卖点卡片
│   ├── SpecsCard.tsx       # 真实参数卡片
│   ├── FavoriteList.tsx    # 收藏列表
│   └── ShoppingList.tsx    # 购买清单
├── pages/
│   ├── Home.tsx            # 首页
│   ├── Compare.tsx         # 对比页
│   └── Favorites.tsx       # 收藏页
├── data/
│   └── products.ts         # Mock 产品数据
├── context/
│   └── AppContext.tsx      # 全局状态管理
├── hooks/
│   └── useLocalStorage.ts  # localStorage 钩子
├── types/
│   └── index.ts            # 类型定义
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 核心功能实现方案

### 6.1 对比功能
- 最多支持 4 个产品同时对比
- 使用 React Context 管理对比列表状态
- 超过 4 个时提示用户先移除
- 对比表支持固定左侧产品名列，横向滚动查看更多参数

### 6.2 广告卖点与真实参数分离
- 数据层面分离：`sellingPoints`（营销话术）和 `specs`（客观参数）两个独立字段
- UI 层面分离：两种不同视觉风格的卡片，明确标注「广告卖点」和「真实参数」
- 广告卖点使用斜体或特殊样式暗示其营销属性

### 6.3 收藏与购买清单
- 收藏数据持久化到 localStorage
- 购买清单基于收藏列表生成
- 支持打印样式（CSS print media query）

### 6.4 性能优化
- 产品图片使用占位图懒加载
- 列表使用 React.memo 优化重渲染
- 对比状态变更使用防抖处理

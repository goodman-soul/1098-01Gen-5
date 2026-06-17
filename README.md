# 智厨对比 - 厨房小家电理性选购平台

帮助用户理性选购空气炸锅、破壁机、咖啡机等厨房电器。通过将广告卖点与真实参数分开展示，避免用户被营销话术误导，支持多产品横向对比、收藏和生成购买清单。

## 功能特性

### 🏠 产品浏览
- 分类筛选：空气炸锅 / 破壁机 / 咖啡机
- 9 款精选产品，覆盖不同价位段
- 产品卡片同时展示广告卖点预览和真实参数预览

### ⚖️ 产品对比
- 最多支持 4 款产品同时对比
- 横向对比容量、功率、清洗难度、售后政策等 7 项核心参数
- **广告卖点与真实参数分离展示**：
  - 广告卖点：暖色调卡片，明确标注"广告卖点"，斜体展示营销话术
  - 真实参数：冷色调卡片，明确标注"真实参数"，客观数据呈现

### ❤️ 收藏与购买清单
- 一键收藏心仪产品
- 自动生成购买清单，显示总价格
- 支持复制清单文本和打印功能
- 数据本地持久化存储

## 技术栈

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：TailwindCSS 3
- **状态管理**：Zustand + localStorage 持久化
- **路由**：React Router v7
- **图标**：Lucide React

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 类型检查
npm run check

# 构建生产版本
npm run build
```

## 项目结构

```
src/
├── components/          # 组件
│   ├── Header.tsx       # 顶部导航
│   ├── CategoryTabs.tsx # 分类标签
│   ├── ProductCard.tsx  # 产品卡片
│   ├── CompareBar.tsx   # 底部对比栏
│   ├── CompareTable.tsx # 对比表格
│   ├── SellingPointsSection.tsx  # 广告卖点区
│   ├── RealSpecsSection.tsx      # 真实参数区
│   ├── FavoriteList.tsx # 收藏列表
│   └── ShoppingList.tsx # 购买清单
├── pages/               # 页面
│   ├── Home.tsx         # 首页
│   ├── Compare.tsx      # 对比页
│   └── Favorites.tsx    # 收藏页
├── data/                # Mock 数据
│   └── products.ts      # 产品数据
├── store/               # 状态管理
│   └── useAppStore.ts   # Zustand store
├── types/               # 类型定义
│   └── index.ts
├── App.tsx              # 应用入口
├── main.tsx             # React 入口
└── index.css            # 全局样式
```

## 设计原则

### 理性选购，不被营销
- 广告卖点和真实参数**数据层面分离**：`sellingPoints` 和 `specs` 两个独立字段
- 广告卖点和真实参数**UI 层面分离**：不同视觉风格的卡片，明确标注区分
- 广告卖点使用斜体和暖色调，暗示其营销属性

## 开发规范

- 组件文件保持在 200 行以内
- 使用 TypeScript 类型安全
- 遵循 TailwindCSS 原子化 CSS 规范
- 使用 Lucide React 图标库
- 状态管理使用 Zustand

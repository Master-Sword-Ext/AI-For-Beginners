# Vue.js 模块项目

一个现代化的 Vue.js 组件库项目模板，使用 TypeScript、Vite 和最新的开发工具链。

## ✨ 特性

- 🚀 **Vue 3** - 使用最新的 Vue 3 Composition API
- 🔧 **TypeScript** - 完整的 TypeScript 支持
- ⚡ **Vite** - 快速的开发服务器和构建工具
- 🎨 **组件库** - 可复用的 Vue 组件
- 🧪 **Vitest** - 快速的单元测试框架
- 📦 **ESLint + Prettier** - 代码质量和格式化
- 🔄 **Composables** - 可复用的组合式函数

## 📦 项目结构

```
vue-module-project/
├── src/
│   ├── components/          # Vue 组件
│   │   ├── HelloWorld.vue
│   │   └── Counter.vue
│   ├── composables/         # 组合式函数
│   │   └── useCounter.ts
│   ├── App.vue             # 主应用组件
│   ├── main.ts             # 应用入口
│   └── index.ts            # 库入口文件
├── dist/                   # 构建输出
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## 🚀 快速开始

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 开发模式

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看演示。

### 构建项目

```bash
# 构建应用
npm run build

# 构建库
npm run build:lib
```

### 运行测试

```bash
# 运行测试
npm run test

# 运行测试 UI
npm run test:ui
```

### 代码检查和格式化

```bash
# ESLint 检查
npm run lint

# Prettier 格式化
npm run format
```

## 📚 组件使用

### HelloWorld 组件

```vue
<template>
  <HelloWorld 
    title="自定义标题"
    message="自定义消息"
    @click="handleClick"
  />
</template>

<script setup>
import { HelloWorld } from 'vue-module-project'

const handleClick = (event) => {
  console.log('点击事件:', event)
}
</script>
```

### Counter 组件

```vue
<template>
  <Counter 
    :initial-value="10"
    :min="0"
    :max="100"
    :step="5"
    @change="handleChange"
    @reset="handleReset"
  />
</template>

<script setup>
import { Counter } from 'vue-module-project'

const handleChange = (value) => {
  console.log('计数变化:', value)
}

const handleReset = () => {
  console.log('计数器重置')
}
</script>
```

### useCounter Composable

```vue
<script setup>
import { useCounter } from 'vue-module-project'

const { count, increment, decrement, reset } = useCounter(0, {
  min: 0,
  max: 10,
  step: 1,
  onChange: (value) => console.log('值变化:', value)
})
</script>

<template>
  <div>
    <p>当前值: {{ count }}</p>
    <button @click="increment">增加</button>
    <button @click="decrement">减少</button>
    <button @click="reset">重置</button>
  </div>
</template>
```

## 🔧 配置

### Vite 配置

项目支持两种构建模式：

1. **开发模式** - 用于开发和演示
2. **库模式** - 用于构建可发布的组件库

### TypeScript 配置

项目使用严格的 TypeScript 配置，包括：

- 完整的类型检查
- 路径别名支持 (`@/` 指向 `src/`)
- 声明文件生成

### ESLint 配置

使用 Vue 3 推荐的 ESLint 配置，包括：

- Vue 3 规则
- TypeScript 支持
- Prettier 集成

## 📝 开发指南

### 添加新组件

1. 在 `src/components/` 目录下创建新的 `.vue` 文件
2. 在 `src/index.ts` 中导出新组件
3. 在 `src/App.vue` 中添加演示

### 添加新的 Composable

1. 在 `src/composables/` 目录下创建新的 `.ts` 文件
2. 在 `src/index.ts` 中导出新的 composable
3. 编写相应的测试文件

### 测试

使用 Vitest 进行单元测试：

```bash
# 运行所有测试
npm run test

# 监听模式
npm run test -- --watch

# 生成覆盖率报告
npm run test -- --coverage
```

## 📦 发布

构建库文件：

```bash
npm run build:lib
```

这将在 `dist/` 目录生成：

- `index.js` - CommonJS 格式
- `index.esm.js` - ES Module 格式
- `index.d.ts` - TypeScript 声明文件

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

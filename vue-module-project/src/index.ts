// 主入口文件 - 导出所有组件和工具
import type { App } from 'vue'
import HelloWorld from './components/HelloWorld.vue'
import Counter from './components/Counter.vue'
import { useCounter } from './composables/useCounter'

// 组件导出
export { HelloWorld, Counter }

// Composables 导出
export { useCounter }

// 插件安装函数
export function install(app: App) {
  app.component('HelloWorld', HelloWorld)
  app.component('Counter', Counter)
}

// 默认导出
export default {
  install
}

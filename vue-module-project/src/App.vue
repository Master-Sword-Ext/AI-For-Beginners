<template>
  <div id="app">
    <header class="app-header">
      <h1>Vue.js 模块项目演示</h1>
      <p>这是一个现代化的 Vue.js 组件库项目模板</p>
    </header>

    <main class="app-main">
      <section class="demo-section">
        <HelloWorld 
          title="欢迎使用组件库"
          message="这是 HelloWorld 组件的演示"
          @click="handleHelloWorldClick"
        />
      </section>

      <section class="demo-section">
        <Counter 
          :initial-value="5"
          :min="0"
          :max="20"
          :step="2"
          @change="handleCounterChange"
          @reset="handleCounterReset"
        />
      </section>

      <section class="demo-section">
        <div class="composable-demo">
          <h3>Composable 演示</h3>
          <p>当前计数: {{ customCount }}</p>
          <div class="controls">
            <button @click="customIncrement" class="btn">增加</button>
            <button @click="customDecrement" class="btn">减少</button>
            <button @click="customReset" class="btn">重置</button>
          </div>
        </div>
      </section>
    </main>

    <footer class="app-footer">
      <p>© 2024 Vue.js 模块项目</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import Counter from './components/Counter.vue'
import { useCounter } from './composables/useCounter'

// 使用 composable
const { count: customCount, increment: customIncrement, decrement: customDecrement, reset: customReset } = useCounter(10, {
  min: 0,
  max: 50,
  onChange: (value) => console.log('Custom counter changed:', value)
})

// 事件处理
const handleHelloWorldClick = (event: MouseEvent) => {
  console.log('HelloWorld clicked:', event)
}

const handleCounterChange = (value: number) => {
  console.log('Counter changed:', value)
}

const handleCounterReset = () => {
  console.log('Counter reset')
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  line-height: 1.6;
  color: #333;
  background: #f7fafc;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
  padding: 3rem 1rem;
}

.app-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.app-header p {
  font-size: 1.2rem;
  opacity: 0.9;
}

.app-main {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.demo-section {
  margin-bottom: 3rem;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.composable-demo {
  text-align: center;
}

.composable-demo h3 {
  margin-bottom: 1rem;
  color: #2d3748;
}

.composable-demo p {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #4299e1;
  font-weight: bold;
}

.controls {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  background: #4299e1;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s ease;
}

.btn:hover {
  background: #3182ce;
}

.app-footer {
  background: #2d3748;
  color: white;
  text-align: center;
  padding: 1rem;
}

@media (max-width: 768px) {
  .app-main {
    padding: 1rem;
  }
  
  .demo-section {
    padding: 1rem;
  }
  
  .controls {
    flex-direction: column;
    align-items: center;
  }
}
</style>

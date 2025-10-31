<template>
  <div class="hello-world">
    <h1 class="title">{{ title }}</h1>
    <p class="message">{{ message }}</p>
    <div class="actions">
      <button @click="handleClick" class="btn">点击我</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  title?: string
  message?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: '欢迎使用 Vue.js 模块项目',
  message: '这是一个现代化的 Vue.js 组件库模板'
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const clickCount = ref(0)

const handleClick = (event: MouseEvent) => {
  clickCount.value++
  emit('click', event)
}
</script>

<style scoped>
.hello-world {
  text-align: center;
  padding: 2rem;
  border-radius: 8px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.title {
  font-size: 2rem;
  margin-bottom: 1rem;
  font-weight: bold;
}

.message {
  font-size: 1.1rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.actions {
  margin-top: 1rem;
}

.btn {
  background: rgba(255, 255, 255, 0.2);
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.btn:hover {
  background: rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}

.btn:active {
  transform: translateY(0);
}
</style>

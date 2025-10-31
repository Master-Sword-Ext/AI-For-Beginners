<template>
  <div class="counter">
    <h2 class="counter-title">计数器组件</h2>
    <div class="counter-display">
      <span class="count">{{ count }}</span>
    </div>
    <div class="counter-controls">
      <button @click="decrement" class="btn btn-danger" :disabled="count <= min">
        -
      </button>
      <button @click="reset" class="btn btn-secondary">
        重置
      </button>
      <button @click="increment" class="btn btn-success" :disabled="count >= max">
        +
      </button>
    </div>
    <div class="counter-info">
      <small>范围: {{ min }} - {{ max }}</small>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCounter } from '@/composables/useCounter'

interface Props {
  initialValue?: number
  min?: number
  max?: number
  step?: number
}

const props = withDefaults(defineProps<Props>(), {
  initialValue: 0,
  min: 0,
  max: 100,
  step: 1
})

const emit = defineEmits<{
  change: [value: number]
  reset: []
}>()

const { count, increment, decrement, reset } = useCounter(
  props.initialValue,
  {
    min: props.min,
    max: props.max,
    step: props.step,
    onChange: (value) => emit('change', value),
    onReset: () => emit('reset')
  }
)
</script>

<style scoped>
.counter {
  max-width: 300px;
  margin: 0 auto;
  padding: 2rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.counter-title {
  text-align: center;
  color: #2d3748;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.counter-display {
  text-align: center;
  margin-bottom: 2rem;
}

.count {
  font-size: 3rem;
  font-weight: bold;
  color: #4299e1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.counter-controls {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
  min-width: 50px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-success {
  background: #48bb78;
  color: white;
}

.btn-success:hover:not(:disabled) {
  background: #38a169;
}

.btn-danger {
  background: #f56565;
  color: white;
}

.btn-danger:hover:not(:disabled) {
  background: #e53e3e;
}

.btn-secondary {
  background: #a0aec0;
  color: white;
}

.btn-secondary:hover {
  background: #718096;
}

.counter-info {
  text-align: center;
  color: #718096;
}
</style>

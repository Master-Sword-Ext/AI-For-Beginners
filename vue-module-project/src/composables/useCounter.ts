import { ref, computed } from 'vue'

export interface CounterOptions {
  min?: number
  max?: number
  step?: number
  onChange?: (value: number) => void
  onReset?: () => void
}

/**
 * 计数器 Composable
 * @param initialValue 初始值
 * @param options 配置选项
 */
export function useCounter(initialValue = 0, options: CounterOptions = {}) {
  const {
    min = Number.MIN_SAFE_INTEGER,
    max = Number.MAX_SAFE_INTEGER,
    step = 1,
    onChange,
    onReset
  } = options

  const count = ref(initialValue)
  const initialCount = initialValue

  // 计算属性
  const canIncrement = computed(() => count.value < max)
  const canDecrement = computed(() => count.value > min)
  const isAtMin = computed(() => count.value === min)
  const isAtMax = computed(() => count.value === max)

  // 增加
  const increment = () => {
    if (canIncrement.value) {
      count.value = Math.min(count.value + step, max)
      onChange?.(count.value)
    }
  }

  // 减少
  const decrement = () => {
    if (canDecrement.value) {
      count.value = Math.max(count.value - step, min)
      onChange?.(count.value)
    }
  }

  // 重置
  const reset = () => {
    count.value = initialCount
    onReset?.()
    onChange?.(count.value)
  }

  // 设置值
  const setValue = (value: number) => {
    const clampedValue = Math.max(min, Math.min(max, value))
    count.value = clampedValue
    onChange?.(count.value)
  }

  return {
    count,
    increment,
    decrement,
    reset,
    setValue,
    canIncrement,
    canDecrement,
    isAtMin,
    isAtMax
  }
}

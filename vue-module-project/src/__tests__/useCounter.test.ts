import { describe, it, expect, vi } from 'vitest'
import { useCounter } from '../composables/useCounter'

describe('useCounter', () => {
  it('应该初始化为默认值', () => {
    const { count } = useCounter()
    expect(count.value).toBe(0)
  })

  it('应该初始化为指定值', () => {
    const { count } = useCounter(10)
    expect(count.value).toBe(10)
  })

  it('应该能够增加计数', () => {
    const { count, increment } = useCounter(0)
    increment()
    expect(count.value).toBe(1)
  })

  it('应该能够减少计数', () => {
    const { count, decrement } = useCounter(5)
    decrement()
    expect(count.value).toBe(4)
  })

  it('应该能够重置计数', () => {
    const { count, increment, reset } = useCounter(0)
    increment()
    increment()
    expect(count.value).toBe(2)
    reset()
    expect(count.value).toBe(0)
  })

  it('应该遵守最小值限制', () => {
    const { count, decrement } = useCounter(5, { min: 3 })
    decrement()
    decrement()
    decrement() // 应该停在最小值
    expect(count.value).toBe(3)
  })

  it('应该遵守最大值限制', () => {
    const { count, increment } = useCounter(8, { max: 10 })
    increment()
    increment()
    increment() // 应该停在最大值
    expect(count.value).toBe(10)
  })

  it('应该使用自定义步长', () => {
    const { count, increment, decrement } = useCounter(10, { step: 5 })
    increment()
    expect(count.value).toBe(15)
    decrement()
    expect(count.value).toBe(10)
  })

  it('应该调用 onChange 回调', () => {
    const onChange = vi.fn()
    const { increment } = useCounter(0, { onChange })
    increment()
    expect(onChange).toHaveBeenCalledWith(1)
  })

  it('应该调用 onReset 回调', () => {
    const onReset = vi.fn()
    const { reset } = useCounter(5, { onReset })
    reset()
    expect(onReset).toHaveBeenCalled()
  })

  it('应该正确设置值', () => {
    const { count, setValue } = useCounter(0, { min: 0, max: 100 })
    setValue(50)
    expect(count.value).toBe(50)
    
    // 测试边界值
    setValue(-10) // 应该被限制为最小值
    expect(count.value).toBe(0)
    
    setValue(150) // 应该被限制为最大值
    expect(count.value).toBe(100)
  })

  it('应该正确计算状态', () => {
    const { canIncrement, canDecrement, isAtMin, isAtMax } = useCounter(5, { min: 0, max: 10 })
    
    expect(canIncrement.value).toBe(true)
    expect(canDecrement.value).toBe(true)
    expect(isAtMin.value).toBe(false)
    expect(isAtMax.value).toBe(false)
  })

  it('在边界值时应该正确计算状态', () => {
    const { canIncrement, canDecrement, isAtMin, isAtMax } = useCounter(0, { min: 0, max: 10 })
    
    expect(canIncrement.value).toBe(true)
    expect(canDecrement.value).toBe(false)
    expect(isAtMin.value).toBe(true)
    expect(isAtMax.value).toBe(false)
  })
})

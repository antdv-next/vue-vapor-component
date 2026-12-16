<script setup vapor lang="ts">
  import type { CSSProperties } from 'vue'

  import type { OnStartMove } from '../interface'

  import { computed, shallowRef, useSlots } from 'vue'

  import { getIndex } from '../util'
  import Handle from './Handle.vue'

  defineOptions({ name: 'SliderHandles' })

  const props = withDefaults(
    defineProps<{
      prefixCls: string
      values: number[]
      handleStyle?: CSSProperties | CSSProperties[]
      draggingIndex?: number
      draggingDelete?: boolean
    }>(),
    {
      prefixCls: 'vc-slider',
      values: () => [],
      draggingIndex: -1,
      draggingDelete: false,
    },
  )
  const emit = defineEmits<{
    startMove: [e: MouseEvent | TouchEvent, valueIndex: number]
    offsetChange: [offset: number | 'min' | 'max', valueIndex: number]
    delete: [index: number]
    focus: [e: FocusEvent]
    blur: [e: FocusEvent]
    changeComplete: []
  }>()

  const slots = useSlots()
  const handleRefs = shallowRef<Record<number, any>>({})
  const activeVisible = shallowRef(false)
  const activeIndex = shallowRef(-1)

  function setHandleRef(index: number, node: any) {
    if (!node) {
      delete handleRefs.value[index]
    } else {
      handleRefs.value[index] = node
    }
  }

  function onActive(index: number) {
    activeIndex.value = index
    activeVisible.value = true
  }

  function onHandleFocus(e: FocusEvent, index: number) {
    onActive(index)
    emit('focus', e)
  }

  function onHandleMouseEnter(_e: MouseEvent, index: number) {
    onActive(index)
  }

  const activeHandleValue = computed(
    () => props.values[activeIndex.value] as number,
  )

  defineExpose({
    focus: (index: number) => {
      handleRefs.value[index]?.focus?.()
    },
    hideHelp: () => {
      activeVisible.value = false
    },
  })
</script>

<template>
  <template v-for="(value, index) in values" :key="index">
    <Handle
      :ref="(node: any) => setHandleRef(index, node)"
      :prefix-cls="prefixCls"
      :value="value as number"
      :value-index="index"
      :dragging="draggingIndex === index"
      :dragging-delete="draggingIndex === index && draggingDelete"
      :style="getIndex(handleStyle, index)"
      @startMove="
        (e: MouseEvent | TouchEvent, vi: number) => emit('startMove', e, vi)
      "
      @offsetChange="
        (offset: number | 'min' | 'max', vi: number) =>
          emit('offsetChange', offset, vi)
      "
      @delete="(i: number) => emit('delete', i)"
      @focus="(e: FocusEvent) => onHandleFocus(e, index)"
      @blur="(e: FocusEvent) => emit('blur', e)"
      @mouseenter="(_e: MouseEvent) => onHandleMouseEnter(_e, index)"
      @changeComplete="() => emit('changeComplete')"
    >
      <template v-if="slots.handleRender" #handleRender="data">
        <slot name="handleRender" v-bind="data" />
      </template>
    </Handle>
  </template>
  <Handle
    v-if="slots.activeHandleRender && activeVisible"
    :key="'a11y'"
    :prefix-cls="prefixCls"
    :value="activeHandleValue"
    :value-index="null"
    :dragging="draggingIndex !== -1"
    :dragging-delete="draggingDelete"
    @startMove="
      (e: MouseEvent | TouchEvent, vi: number) => emit('startMove', e, vi)
    "
    @offsetChange="
      (offset: number | 'min' | 'max', vi: number) =>
        emit('offsetChange', offset, vi)
    "
    @delete="(i: number) => emit('delete', i)"
    @blur="(e: FocusEvent) => emit('blur', e)"
    @changeComplete="() => emit('changeComplete')"
  >
    <template #handleRender="data">
      <slot name="activeHandleRender" v-bind="data" />
    </template>
  </Handle>
</template>

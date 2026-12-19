<script setup vapor lang="ts">
  import type { CSSProperties } from 'vue'

  import type { AxisType } from '../../interface'

  defineOptions({ name: 'ColorPickerHandlerInput', inheritAttrs: false })

  const props = defineProps<{
    prefixCls?: string
    axisType: AxisType
    attrs?: Record<string, any>
    onChange: (axisType: AxisType, event: Event) => void
    onFocus: (axisType: AxisType, event: FocusEvent) => void
  }>()

  // Opacity keeps inputs focusable and exposed to assistive technology.
  // Inline styles also cover consumers that do not load our stylesheet.
  const RANGE_INPUT_STYLE: CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    margin: 0,
    padding: 0,
    opacity: 0,
    pointerEvents: 'none',
  }
</script>

<template>
  <input
    v-bind="attrs ?? {}"
    type="range"
    :min="attrs?.min ?? 0"
    :max="attrs?.max ?? 100"
    step="1"
    :class="`${prefixCls}-handler-range`"
    :style="RANGE_INPUT_STYLE"
    @input="(event: Event) => onChange(axisType, event)"
    @focus="(event: FocusEvent) => onFocus(axisType, event)"
  />
</template>

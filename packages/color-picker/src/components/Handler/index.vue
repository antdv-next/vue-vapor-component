<script setup vapor lang="ts">
  import type { AxisType, HandlerAxis, HandlerProps } from '../../interface'

  import { omit } from '@v-c/util'
  import useMobile from '@v-c/util/dist/hooks/useMobile'
  import { shallowRef, useTemplateRef, watch } from 'vue'

  import HandlerInput from './Input.vue'

  defineOptions({ name: 'ColorPickerHandler', inheritAttrs: false })

  const {
    size = 'default',
    color,
    prefixCls,
    disabled,
    x,
    y,
  } = defineProps<HandlerProps>()

  // Keep pending values until completion; controlled props may lag behind.
  // A null value means this axis has not changed in the current interaction.
  const pendingValues: Record<AxisType, number | null> = { x: null, y: null }
  const xInputRef = useTemplateRef<HTMLInputElement>('xInputRef')
  const yInputRef = useTemplateRef<HTMLInputElement>('yInputRef')

  const keyPressing = shallowRef(false)

  // Only the active axis is in the tab order; x is the initial axis.
  const activeAxis = shallowRef<AxisType | null>(null)

  const exposeBothAxes = useMobile()

  const getAxis = (axisName: AxisType): HandlerAxis | undefined =>
    axisName === 'x' ? x : y

  // ========================= Axis Helpers =========================
  const stepAxis = (axisName: AxisType, direction: 1 | -1) => {
    const axis = getAxis(axisName)
    if (!axis) {
      return
    }
    const min = Number(axis.min ?? 0)
    const max = Number(axis.max ?? 100)
    const current = pendingValues[axisName] ?? axis.value

    const next = Math.min(max, Math.max(min, Math.round(current) + direction))

    if (next === current) {
      return
    }
    pendingValues[axisName] = next
    axis.onChange(next)
  }

  // Clear both candidates before notifying consumers to avoid duplicate completion.
  const completeInteraction = () => {
    const xValue = pendingValues.x
    const yValue = pendingValues.y
    pendingValues.x = null
    pendingValues.y = null

    if (xValue !== null) {
      x?.onChangeComplete(xValue)
    } else if (yValue !== null) {
      y?.onChangeComplete(yValue)
    }
  }

  // ============================ Focus =============================
  watch(
    activeAxis,
    axis => {
      if (axis) {
        const input = axis === 'y' ? yInputRef.value : xInputRef.value
        input?.focus()
      }
    },
    { flush: 'post' },
  )

  // `focusout` bubbles (React's `onBlur`), so it covers both inputs.
  const onFocusout = (event: FocusEvent) => {
    const container = event.currentTarget as HTMLElement
    if (container.contains(event.relatedTarget as Node | null)) {
      return
    }
    keyPressing.value = false

    // Blur can interrupt a key press before keyup.
    completeInteraction()
  }

  // ======================= Keyboard Events ========================
  // Horizontal keys adjust x; vertical keys adjust y, or x for a single-axis slider.
  const VALUE_KEYS = [
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
    'Home',
    'End',
    'PageUp',
    'PageDown',
  ]

  const onInputKeyDown = (event: KeyboardEvent) => {
    if (!VALUE_KEYS.includes(event.key)) {
      return
    }

    keyPressing.value = true

    switch (event.key) {
      case 'ArrowRight':
        activeAxis.value = 'x'
        stepAxis('x', 1)
        break
      case 'ArrowLeft':
        activeAxis.value = 'x'
        stepAxis('x', -1)
        break
      case 'ArrowUp':
        if (y) {
          activeAxis.value = 'y'
          stepAxis('y', 1)
        } else {
          activeAxis.value = 'x'
          stepAxis('x', 1)
        }
        break
      case 'ArrowDown':
        if (y) {
          activeAxis.value = 'y'
          stepAxis('y', -1)
        } else {
          activeAxis.value = 'x'
          stepAxis('x', -1)
        }
        break
      default:
        // Native range behavior handles Home/End/PageUp/PageDown.
        return
    }
    event.preventDefault()
  }

  const onInputKeyUp = (event: KeyboardEvent) => {
    if (!VALUE_KEYS.includes(event.key)) {
      return
    }
    keyPressing.value = false
    completeInteraction()
  }

  // ========================= Input Events =========================
  const onInputChange = (axisName: AxisType, event: Event) => {
    const axis = getAxis(axisName)
    if (!axis) {
      return
    }
    const next = Number((event.target as HTMLInputElement).value)

    if (keyPressing.value) {
      pendingValues[axisName] = next
      axis.onChange(next)
      return
    }

    // Assistive technology changes have no keyup, so complete them immediately.
    axis.onChange(next)
    axis.onChangeComplete(next)
  }

  const onInputFocus = (axisName: AxisType) => {
    activeAxis.value = axisName
  }

  // ============================ Attrs ============================
  const xAttrs = () => ({
    ...omit<HandlerAxis, 'onChange' | 'onChangeComplete'>(
      x ?? ({} as HandlerAxis),
      ['onChange', 'onChangeComplete'],
    ),
    min: x?.min ?? 0,
    max: x?.max ?? 100,
    value: x?.value,
    disabled: disabled,
    'aria-orientation': 'horizontal',
    tabindex: !activeAxis.value || activeAxis.value === 'x' ? 0 : -1,
    'aria-hidden':
      activeAxis.value === 'y' && !(exposeBothAxes.value || keyPressing.value)
        ? true
        : undefined,
    onKeydown: onInputKeyDown,
    onKeyup: onInputKeyUp,
  })

  const yAttrs = () => ({
    ...omit<HandlerAxis, 'onChange' | 'onChangeComplete'>(
      y ?? ({} as HandlerAxis),
      ['onChange', 'onChangeComplete'],
    ),
    min: y?.min ?? 0,
    max: y?.max ?? 100,
    value: y?.value,
    disabled: disabled,
    'aria-orientation': 'vertical',
    tabindex: activeAxis.value === 'y' ? 0 : -1,
    'aria-hidden':
      activeAxis.value !== 'y' && !(exposeBothAxes.value || keyPressing.value)
        ? true
        : undefined,
    onKeydown: onInputKeyDown,
    onKeyup: onInputKeyUp,
  })
</script>

<template>
  <div
    :class="[
      `${prefixCls}-handler`,
      size === 'small' ? `${prefixCls}-handler-sm` : '',
    ]"
    :style="{ position: 'relative', backgroundColor: color }"
    @focusout="onFocusout"
  >
    <HandlerInput
      v-if="x"
      ref="xInputRef"
      :prefix-cls="prefixCls"
      axis-type="x"
      :attrs="xAttrs()"
      :on-change="onInputChange"
      :on-focus="onInputFocus"
    />
    <HandlerInput
      v-if="y"
      ref="yInputRef"
      :prefix-cls="prefixCls"
      axis-type="y"
      :attrs="yAttrs()"
      :on-change="onInputChange"
      :on-focus="onInputFocus"
    />
  </div>
</template>

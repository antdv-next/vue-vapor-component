<script setup vapor lang="ts">
  import type { Ref } from 'vue'

  import type { Color } from '../color'
  import type { ColorPickerLocale, TransformOffset } from '../interface'

  import { computed, ref, useTemplateRef } from 'vue'

  import useColorDrag from '../hooks/useColorDrag'
  import {
    calcOffset,
    calculateColor,
    generateColor,
    mergeLocale,
  } from '../util'
  import Handler from './Handler/index.vue'
  import Palette from './Palette.vue'
  import Transform from './Transform.vue'

  defineOptions({ name: 'ColorPickerPicker' })

  const {
    color,
    prefixCls,
    disabled = false,
    locale,
  } = defineProps<{
    color?: Color
    prefixCls: string
    disabled?: boolean
    locale?: ColorPickerLocale
  }>()

  const emit = defineEmits<{
    change: [color: Color]
    changeComplete: [color: Color]
  }>()

  const mergedLocale = computed(() => mergeLocale(locale))

  const pickerRef = useTemplateRef<HTMLDivElement>('picker')
  const transformRef = useTemplateRef<{ transformDomRef: HTMLDivElement }>(
    'transform',
  )

  // Pending color during an interaction; null restores the controlled value.
  let pendingColor: Color | null = null
  const colorRef = ref<Color>(color as Color)

  const getLatestColor = () => pendingColor ?? color

  const completeColor = () => {
    const latest = getLatestColor()
    pendingColor = null
    if (latest) {
      emit('changeComplete', latest)
    }
  }

  // Drop the pending color so later interactions start from the controlled value.
  const cancelColor = () => {
    pendingColor = null
  }

  const onDragChange = (offsetValue: TransformOffset) => {
    const calcColor = calculateColor({
      offset: offsetValue,
      color,
    })
    pendingColor = calcColor
    colorRef.value = calcColor
    emit('change', calcColor)
  }

  const [offset, dragStartHandle] = useColorDrag({
    color: () => color,
    containerRef: pickerRef as Ref<HTMLDivElement>,
    targetRef: transformRef as Ref<{ transformDomRef: HTMLDivElement }>,
    calculate: () =>
      color ? calcOffset(color) : ({ x: 0, y: 0 } as TransformOffset),
    onDragChange,
    onDragChangeComplete: completeColor,
    onDragCancel: cancelColor,
    disabledDrag: () => disabled,
  })

  const saturationBg = computed(() => {
    const current = colorRef.value ?? color
    if (!current) return ''
    const hsb = current.toHsb()
    return `hsl(${hsb.h},100%, 50%)`
  })

  // Preserve both axes when key presses precede the parent's next render.
  const changeColor = (channel: 's' | 'b', percent: number) => {
    const latest = getLatestColor()
    if (!latest) return
    const next = generateColor({
      ...latest.toHsb(),
      [channel]: percent / 100,
    })
    pendingColor = next
    colorRef.value = next
    emit('change', next)
  }

  const currentColor = computed(() => colorRef.value ?? color)

  const hsbPercent = computed(() => {
    const hsb = currentColor.value?.toHsb()
    return {
      saturation: hsb ? Math.round(hsb.s * 100) : 0,
      brightness: hsb ? Math.round(hsb.b * 100) : 0,
    }
  })

  const handlerX = computed(() => ({
    value: hsbPercent.value.saturation,
    'aria-label': mergedLocale.value.picker,
    'aria-roledescription': mergedLocale.value.pickerDescription,
    'aria-valuetext': `${mergedLocale.value.saturation}: ${hsbPercent.value.saturation}%`,
    onChange: (percent: number) => changeColor('s', percent),
    onChangeComplete: completeColor,
  }))

  const handlerY = computed(() => ({
    value: hsbPercent.value.brightness,
    'aria-label': mergedLocale.value.picker,
    'aria-roledescription': mergedLocale.value.pickerDescription,
    'aria-valuetext': `${mergedLocale.value.brightness}: ${hsbPercent.value.brightness}%`,
    onChange: (percent: number) => changeColor('b', percent),
    onChangeComplete: completeColor,
  }))
</script>

<template>
  <div
    ref="picker"
    :class="`${prefixCls}-select`"
    @mousedown="dragStartHandle"
    @touchstart="dragStartHandle"
  >
    <Palette :prefix-cls="prefixCls">
      <Transform :x="offset.x" :y="offset.y" ref="transform">
        <Handler
          :color="color?.toRgbString()"
          :prefix-cls="prefixCls"
          :disabled="disabled"
          :x="handlerX"
          :y="handlerY"
        />
      </Transform>
      <div
        :class="`${prefixCls}-saturation`"
        :style="{
          backgroundColor: saturationBg,
          backgroundImage:
            'linear-gradient(0deg, #000, transparent),linear-gradient(90deg, #fff, hsla(0, 0%, 100%, 0))',
        }"
      />
    </Palette>
  </div>
</template>

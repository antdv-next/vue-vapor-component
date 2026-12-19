<script setup vapor lang="ts">
  import type { Ref } from 'vue'

  import type { HsbaColorType, TransformOffset } from '../interface'

  import { computed, ref, useTemplateRef } from 'vue'

  import { Color } from '../color'
  import useColorDrag from '../hooks/useColorDrag'
  import { calcOffset, calculateColor } from '../util'
  import Gradient from './Gradient.vue'
  import Handler from './Handler/index.vue'
  import Palette from './Palette.vue'
  import Transform from './Transform.vue'

  defineOptions({ name: 'ColorPickerSlider' })

  const {
    colors,
    type,
    color,
    prefixCls,
    disabled = false,
    'aria-label': ariaLabel,
  } = defineProps<{
    prefixCls: string
    colors: { percent: number; color: string }[]
    min: number
    max: number
    value: number
    disabled?: boolean
    type: HsbaColorType
    color?: Color
    'aria-label'?: string
  }>()

  const emit = defineEmits<{
    change: [value: number]
    changeComplete: [value: number]
  }>()

  const sliderRef = useTemplateRef<HTMLDivElement>('slider')
  const transformRef = useTemplateRef<{ transformDomRef: HTMLDivElement }>(
    'transform',
  )
  const colorRef = ref<Color>(color as Color)

  const getValue = (c: Color) => {
    return type === 'hue' ? c.getHue() : c.a * 100
  }

  const onDragChange = (offsetValue: TransformOffset) => {
    const calcColor = calculateColor({
      offset: offsetValue,
      color,
      type,
    })
    colorRef.value = calcColor
    emit('change', getValue(calcColor))
  }

  const [offset, dragStartHandle] = useColorDrag({
    color: () => color,
    targetRef: transformRef as Ref<{ transformDomRef: HTMLDivElement }>,
    containerRef: sliderRef as Ref<HTMLDivElement>,
    calculate: () =>
      color ? calcOffset(color, type) : ({ x: 0, y: 50 } as TransformOffset),
    onDragChange,
    onDragChangeComplete: () => {
      emit('changeComplete', getValue(colorRef.value as Color))
    },
    direction: 'x',
    disabledDrag: () => disabled,
  })

  const handleColor = computed(() => {
    if (!color) return null
    if (type === 'hue') {
      const hsb = color.toHsb()
      hsb.s = 1
      hsb.b = 1
      hsb.a = 1
      return new Color(hsb)
    }
    return color
  })

  const gradientList = computed(() =>
    colors.map(info => `${info.color} ${info.percent}%`),
  )
</script>

<template>
  <div
    ref="slider"
    :class="[`${prefixCls}-slider`, `${prefixCls}-slider-${type}`]"
    @mousedown="dragStartHandle"
    @touchstart="dragStartHandle"
  >
    <Palette :prefix-cls="prefixCls">
      <Transform :x="offset.x" :y="offset.y" ref="transform">
        <Handler
          size="small"
          :color="handleColor ? handleColor.toHexString() : ''"
          :prefix-cls="prefixCls"
          :disabled="disabled"
          :x="{
            value: value,
            min: min,
            max: max,
            'aria-label': ariaLabel ?? (type === 'hue' ? 'Hue' : 'Alpha'),
            onChange: (val: number) => emit('change', val),
            onChangeComplete: (val: number) => emit('changeComplete', val),
          }"
        />
      </Transform>
      <Gradient :colors="gradientList" :type="type" :prefix-cls="prefixCls" />
    </Palette>
  </div>
</template>

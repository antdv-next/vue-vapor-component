<script setup vapor lang="ts">
  import type { ColorBlockProps } from '../interface'

  import { clsx } from '@v-c/util'
  import { computed, useAttrs } from 'vue'

  defineOptions({ name: 'ColorPickerColorBlock', inheritAttrs: false })

  const { color, prefixCls, innerClassName, innerStyle } =
    defineProps<ColorBlockProps>()

  const attrs = useAttrs()

  // Render a native button when clickable so it is focusable and keyboard operable.
  const interactive = computed(() => !!attrs.onClick)
  const tag = computed(() => (interactive.value ? 'button' : 'div'))
  const innerTag = computed(() => (interactive.value ? 'span' : 'div'))
  const blockCls = computed(() => clsx(`${prefixCls}-color-block`, attrs.class))
  const blockStyle = computed(() => attrs.style)
</script>

<template>
  <component
    :is="tag"
    :type="interactive ? 'button' : undefined"
    :aria-label="interactive ? color : undefined"
    v-bind="attrs"
    :class="blockCls"
    :style="blockStyle"
  >
    <component
      :is="innerTag"
      :class="clsx(`${prefixCls}-color-block-inner`, innerClassName)"
      :style="{ background: color, ...innerStyle }"
    />
  </component>
</template>

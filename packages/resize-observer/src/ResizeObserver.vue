<script setup vapor lang="ts">
  import type { ResizeObserverEmits, ResizeObserverProps } from './interface'

  import SingleObserver from './SingleObserver/index.vue'

  defineOptions({ name: 'ResizeObserver', inheritAttrs: false })
  const props = defineProps<ResizeObserverProps>()
  const emit = defineEmits<ResizeObserverEmits>()
</script>

<template>
  <SingleObserver v-bind="props" @resize="e => emit('resize', e)">
    <slot />
  </SingleObserver>
</template>

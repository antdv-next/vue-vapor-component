<script setup vapor lang="ts">
  import type { OptGroupSlots } from './interface'

  defineOptions({ name: 'SelectOptGroup' })
  defineSlots<OptGroupSlots>()
</script>

<template vapor>
  <slot />
</template>

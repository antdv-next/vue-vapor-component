<script setup vapor lang="ts">
  import type { OptGroupSlots } from './Select'

  defineOptions({ name: 'SelectOptGroup' })
  defineSlots<OptGroupSlots>()
</script>

<template vapor>
  <slot />
</template>

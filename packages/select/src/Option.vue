<script setup vapor lang="ts">
  import type { DefaultOptionType } from './Select'
  import type { OptionSlots } from './Select'

  defineOptions({ name: 'SelectOption' })
  defineProps<DefaultOptionType>()
  defineSlots<OptionSlots>()
</script>

<template vapor>
  <slot />
</template>

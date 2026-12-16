<script setup vapor lang="ts">
  import type { DefaultOptionType } from './interface'
  import type { OptionSlots } from './interface'

  defineOptions({ name: 'SelectOption' })
  defineProps<DefaultOptionType>()
  defineSlots<OptionSlots>()
</script>

<template vapor>
  <slot />
</template>

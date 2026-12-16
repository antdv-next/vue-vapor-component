<script setup vapor lang="ts">
  import type { TabNavListWrapperProps } from '../interface'

  import TabNavList from './index.vue'

  defineOptions({ name: 'VcTabNavListWrapper', inheritAttrs: false })

  const props = defineProps<TabNavListWrapperProps>()

  const emit = defineEmits<{
    tabClick: [key: string, e: MouseEvent | KeyboardEvent]
    tabScroll: [info: { direction: 'left' | 'right' | 'top' | 'bottom' }]
    edit: [
      type: 'add' | 'remove',
      info: { key?: string; event: MouseEvent | KeyboardEvent },
    ]
  }>()
</script>

<template>
  <TabNavList
    v-bind="props"
    @tabClick="
      (key: string, e: MouseEvent | KeyboardEvent) => emit('tabClick', key, e)
    "
    @tabScroll="
      (info: { direction: 'left' | 'right' | 'top' | 'bottom' }) =>
        emit('tabScroll', info)
    "
    @edit="
      (
        type: 'add' | 'remove',
        info: { key?: string; event: MouseEvent | KeyboardEvent },
      ) => emit('edit', type, info)
    "
  >
    <slot />
  </TabNavList>
</template>

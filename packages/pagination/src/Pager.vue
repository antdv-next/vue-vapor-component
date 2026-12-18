<script setup vapor lang="ts">
  import type { PagerSlots } from './interface'

  import { clsx } from '@v-c/util'
  import { computed, useAttrs } from 'vue'

  defineOptions({ name: 'PaginationPager', inheritAttrs: false })
  defineSlots<PagerSlots>()

  const props = defineProps<{
    rootPrefixCls: string
    page: number
    active?: boolean
    showTitle: boolean
  }>()
  const emit = defineEmits<{
    click: [page: number]
  }>()

  const attrs = useAttrs()

  const prefixCls = computed(() => `${props.rootPrefixCls}-item`)

  const itemCls = computed(() =>
    clsx(
      prefixCls.value,
      `${prefixCls.value}-${props.page}`,
      {
        [`${prefixCls.value}-active`]: props.active,
        [`${prefixCls.value}-disabled`]: !props.page,
      },
      (attrs as any).class,
    ),
  )

  function handleClick() {
    emit('click', props.page)
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.keyCode === 13) {
      handleClick()
    }
  }

  // default node handed to the `itemRender` slot scope
  const itemNode = computed(() => `<a rel="nofollow">${props.page}</a>`)
</script>

<template>
  <li
    :title="showTitle ? String(page) : undefined"
    :class="itemCls"
    :style="(attrs as any).style"
    @click="handleClick"
    @keydown="handleKeydown"
    tabindex="0"
  >
    <slot name="itemRender" :page="page" type="page" :default-node="itemNode">
      <a rel="nofollow">{{ page }}</a>
    </slot>
  </li>
</template>

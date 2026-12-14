<script setup vapor lang="ts">
  import type { VueNode } from '@v-c/util/dist/type'
  import type { CSSProperties } from 'vue'

  import type { SemanticName } from '../interface'
  import type {
    ClosableConfig,
    DefaultPanelSlotData,
    TourStepSlots,
  } from '../interface'

  import { computed } from 'vue'

  import DefaultPanel from './DefaultPanel.vue'

  defineOptions({ name: 'TourStep', inheritAttrs: false })

  const props = withDefaults(
    defineProps<{
      prefixCls?: string
      current?: number
      total?: number
      title?: VueNode
      description?: VueNode
      placement?: string
      className?: string
      style?: CSSProperties
      mask?: boolean | { style?: CSSProperties; color?: string }
      scrollIntoViewOptions?: boolean | ScrollIntoViewOptions
      closeIcon?: VueNode
      closable?: ClosableConfig | null
      arrow?: boolean | { pointAtCenter: boolean }
      classNames?: Partial<Record<SemanticName, string>>
      styles?: Partial<Record<SemanticName, CSSProperties>>
    }>(),
    {
      prefixCls: 'vc-tour',
      current: 0,
      total: 1,
      closable: null,
    },
  )
  const emit = defineEmits<{
    close: []
    prev: []
    next: []
    finish: []
  }>()

  const slots = defineSlots<TourStepSlots>()

  const panelData = computed<DefaultPanelSlotData>(() => ({
    prefixCls: props.prefixCls,
    current: props.current,
    total: props.total,
    title: props.title,
    description: props.description,
    onClose: () => emit('close'),
    onPrev: () => emit('prev'),
    onNext: () => emit('next'),
    onFinish: () => emit('finish'),
    closable: props.closable,
    classNames: props.classNames || {},
    styles: props.styles || {},
  }))
</script>

<template>
  <slot v-if="slots.panel" name="panel" v-bind="panelData" />
  <DefaultPanel
    v-else
    :prefix-cls="prefixCls"
    :current="current"
    :total="total"
    :title="title"
    :description="description"
    @close="() => emit('close')"
    @prev="() => emit('prev')"
    @next="() => emit('next')"
    @finish="() => emit('finish')"
    :closable="closable"
    :close-icon="closeIcon"
    :class-names="classNames"
    :styles="styles"
  >
    <template v-if="slots.title" #title="nodeProps">
      <slot name="title" v-bind="nodeProps" />
    </template>
    <template v-if="slots.description" #description="nodeProps">
      <slot name="description" v-bind="nodeProps" />
    </template>
    <template v-if="slots.closeIcon" #closeIcon="nodeProps">
      <slot name="closeIcon" v-bind="nodeProps" />
    </template>
    <template v-if="slots.actions" #actions="nodeProps">
      <slot name="actions" v-bind="nodeProps" />
    </template>
  </DefaultPanel>
</template>

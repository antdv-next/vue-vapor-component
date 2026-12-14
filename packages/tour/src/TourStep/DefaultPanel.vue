<script setup vapor lang="ts">
  import type { VueNode } from '@v-c/util/dist/type'
  import type { CSSProperties } from 'vue'

  import type { SemanticName } from '../interface'
  import type {
    ClosableConfig,
    DefaultPanelSlots,
    TourNodeSlotProps,
  } from '../interface'

  import { clsx } from '@v-c/util'
  import { computed } from 'vue'

  defineOptions({ name: 'TourDefaultPanel', inheritAttrs: false })

  const props = withDefaults(
    defineProps<{
      prefixCls?: string
      current?: number
      total?: number
      title?: VueNode
      description?: VueNode
      closable?: ClosableConfig | null
      closeIcon?: VueNode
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

  const slots = defineSlots<DefaultPanelSlots>()

  const mergedClosable = computed(() => !!props.closable)
  const mergedCloseIcon = computed(
    () => props.closeIcon ?? props.closable?.closeIcon,
  )

  /** 供 `title` / `description` / `closeIcon` 插槽使用的作用域 */
  const nodeSlotProps = computed<TourNodeSlotProps>(() => ({
    prefixCls: props.prefixCls,
    current: props.current,
    total: props.total,
    title: props.title,
    description: props.description,
    closeIcon: props.closeIcon,
    closable: props.closable,
    classNames: props.classNames || {},
    styles: props.styles || {},
    onClose: () => emit('close'),
    onPrev: () => emit('prev'),
    onNext: () => emit('next'),
    onFinish: () => emit('finish'),
  }))

  const sliderList = computed(() => {
    if (props.total <= 1) return []
    return Array.from({ length: props.total }, (_, i) => i)
  })

  const showPrev = computed(() => props.current !== 0)
  const isLast = computed(
    () => props.total > 1 && props.current === props.total - 1,
  )
</script>

<template>
  <div :class="`${prefixCls}-panel`">
    <div
      :class="clsx(`${prefixCls}-section`, classNames?.section)"
      :style="styles?.section"
    >
      <button
        v-if="mergedClosable"
        type="button"
        :class="clsx(`${prefixCls}-close`, classNames?.close)"
        :style="styles?.close"
        aria-label="Close"
        @click="() => emit('close')"
      >
        <slot name="closeIcon" v-bind="nodeSlotProps">
          <span
            v-if="mergedCloseIcon === undefined"
            :class="`${prefixCls}-close-x`"
            >&times;</span
          >
          <template v-else>{{ mergedCloseIcon }}</template>
        </slot>
      </button>

      <div
        :class="clsx(`${prefixCls}-header`, classNames?.header)"
        :style="styles?.header"
      >
        <div
          :class="clsx(`${prefixCls}-title`, classNames?.title)"
          :style="styles?.title"
        >
          <slot name="title" v-bind="nodeSlotProps">{{ title }}</slot>
        </div>
      </div>

      <div
        v-if="slots.description || description"
        :class="clsx(`${prefixCls}-description`, classNames?.description)"
        :style="styles?.description"
      >
        <slot name="description" v-bind="nodeSlotProps">{{ description }}</slot>
      </div>

      <div
        :class="clsx(`${prefixCls}-footer`, classNames?.footer)"
        :style="styles?.footer"
      >
        <div v-if="sliderList.length" :class="`${prefixCls}-sliders`">
          <span
            v-for="index in sliderList"
            :key="index"
            :class="{ active: index === current }"
          />
        </div>

        <div
          :class="clsx(`${prefixCls}-actions`, classNames?.actions)"
          :style="styles?.actions"
        >
          <slot name="actions" v-bind="nodeSlotProps">
            <button
              v-if="showPrev"
              :class="`${prefixCls}-prev-btn`"
              @click="() => emit('prev')"
            >
              Prev
            </button>
            <button
              v-if="isLast"
              :class="`${prefixCls}-finish-btn`"
              @click="() => emit('finish')"
            >
              Finish
            </button>
            <button
              v-if="!isLast && total > 1"
              :class="`${prefixCls}-next-btn`"
              @click="() => emit('next')"
            >
              Next
            </button>
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>

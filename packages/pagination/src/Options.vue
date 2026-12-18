<script setup vapor lang="ts">
  import type { VueNode } from '@v-c/util/dist/type'

  import type { PaginationLocale, OptionsSlots } from './interface'

  import KeyCode from '@v-c/util/dist/KeyCode'
  import { computed, nextTick, ref } from 'vue'

  defineOptions({ name: 'PaginationOptions' })
  defineSlots<OptionsSlots>()

  const props = defineProps<{
    disabled?: boolean
    locale: PaginationLocale
    rootPrefixCls: string
    pageSize: number
    pageSizeOptions?: number[]
    goButton?: boolean | string | VueNode
    buildOptionText?: (value: string | number) => string
    changeSize?: (size: number) => void
    quickGo?: (value: number | undefined) => void
    showSizeChanger: boolean
  }>()

  const defaultPageSizeOptions = [10, 20, 50, 100]

  const goInputText = ref('')

  const getValidValue = computed(() => {
    return !goInputText.value || Number.isNaN(Number(goInputText.value))
      ? undefined
      : Number(goInputText.value)
  })

  const mergeBuildOptionText = computed(() =>
    typeof props.buildOptionText === 'function'
      ? props.buildOptionText
      : (value: string | number) => `${value} ${props.locale.items_per_page}`,
  )

  const getterPageSizeOptions = computed(
    () => props.pageSizeOptions || defaultPageSizeOptions,
  )

  const getPageSizeOptions = () => {
    if (
      getterPageSizeOptions.value.some(
        option => option.toString() === props.pageSize.toString(),
      )
    ) {
      return getterPageSizeOptions.value
    }
    return getterPageSizeOptions.value.concat([props.pageSize]).sort((a, b) => {
      const numberA = Number.isNaN(Number(a)) ? 0 : Number(a)
      const numberB = Number.isNaN(Number(b)) ? 0 : Number(b)
      return numberA - numberB
    })
  }

  const prefixCls = computed(() => `${props.rootPrefixCls}-options`)

  function handleChange(e: Event) {
    const { value } = e.target as HTMLInputElement
    if (/^\d*$/.test(value)) {
      goInputText.value = value
    }
  }

  function handleBlur(e: FocusEvent) {
    if (props.goButton || goInputText.value === '') {
      return
    }
    nextTick(() => {
      goInputText.value = ''
    })
    const relTarget = e.relatedTarget as HTMLInputElement | null
    if (
      relTarget?.closest?.(
        `.${props.rootPrefixCls}-item-link, .${props.rootPrefixCls}-item`,
      )
    ) {
      return
    }
    props.quickGo?.(getValidValue.value)
  }

  function go(e: any) {
    if (goInputText.value === '') {
      return
    }
    if (e.keyCode === KeyCode.ENTER || e.type === 'click') {
      nextTick(() => {
        goInputText.value = ''
      })
      props.quickGo?.(getValidValue.value)
    }
  }

  // size changer slot scope
  const pageSizeOptionList = computed(() =>
    getPageSizeOptions().map(opt => ({
      label: mergeBuildOptionText.value(opt),
      value: opt,
    })),
  )

  const onSizeChange = (value: string | number) => {
    props.changeSize?.(Number(value))
  }

  // go button
  const showGotoButton = computed(() => !!props.goButton)

  // quick jumper div
  const showQuickJumper = computed(() => !!props.quickGo)
</script>

<template>
  <li :class="prefixCls">
    <template v-if="showSizeChanger || quickGo">
      <slot
        v-if="showSizeChanger"
        name="sizeChanger"
        :disabled="disabled"
        :size="pageSize"
        :on-size-change="onSizeChange"
        :aria-label="locale.page_size"
        :class-name="`${prefixCls}-size-changer`"
        :options="pageSizeOptionList"
      />
      <div v-if="showQuickJumper" :class="`${prefixCls}-quick-jumper`">
        {{ locale.jump_to }}
        <input
          :disabled="disabled"
          type="text"
          :value="goInputText"
          @input="handleChange"
          @keyup="go"
          @blur="handleBlur"
          :aria-label="locale.page"
        />
        {{ locale.page }}
        <template v-if="showGotoButton">
          <button
            v-if="typeof goButton === 'boolean'"
            type="button"
            @click="go"
            @keyup="go"
            :disabled="disabled"
            :class="`${prefixCls}-quick-jumper-button`"
          >
            {{ locale.jump_to_confirm }}
          </button>
          <span v-else @click="go" @keyup="go">
            {{ goButton }}
          </span>
        </template>
      </div>
    </template>
  </li>
</template>

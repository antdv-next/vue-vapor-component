import type { VueNode } from '@v-c/util/dist/type'
import type { CSSProperties } from 'vue'

export type { VueNode }

export interface PaginationLocale {
  items_per_page?: string
  jump_to?: string
  jump_to_confirm?: string
  page?: string
  prev_page?: string
  next_page?: string
  prev_5?: string
  next_5?: string
  prev_3?: string
  next_3?: string
  page_size?: string
}

export type SemanticName = 'item'

export interface PaginationProps {
  prefixCls?: string
  selectPrefixCls?: string
  current?: number
  defaultCurrent?: number
  total?: number
  pageSize?: number
  defaultPageSize?: number
  pageSizeOptions?: number[]
  hideOnSinglePage?: boolean
  align?: 'start' | 'center' | 'end'
  showSizeChanger?: boolean
  showLessItems?: boolean
  showPrevNextJumpers?: boolean
  showQuickJumper?: boolean | object
  showTitle?: boolean
  simple?: boolean | { readOnly?: boolean }
  disabled?: boolean
  locale?: PaginationLocale
  classNames?: Partial<Record<SemanticName, string>>
  styles?: Partial<Record<SemanticName, CSSProperties>>
  role?: string
  totalBoundaryShowSizeChanger?: number
}

export interface PagerProps {
  rootPrefixCls: string
  page: number
  active?: boolean
  showTitle: boolean
}

// ========================= Pagination Slots =========================

export interface PaginationSlots {
  itemRender?: (slotProps: {
    page: number
    type: 'page' | 'prev' | 'next' | 'jump-prev' | 'jump-next'
    defaultNode: VueNode
  }) => any
  showTotal?: (slotProps: { total: number; range: [number, number] }) => any
  prevIcon?: () => any
  nextIcon?: () => any
  jumpPrevIcon?: () => any
  jumpNextIcon?: () => any
}

export interface OptionsSlots {
  sizeChanger?: (slotProps: {
    disabled: boolean
    size: number
    onSizeChange: (value: string | number) => void
    ariaLabel: string
    className: string
    options: { label: string; value: string | number }[]
  }) => any
}

export interface PagerSlots {
  itemRender?: (slotProps: {
    page: number
    type: 'page'
    defaultNode: VueNode
  }) => any
}

export interface OptionsProps {
  disabled?: boolean
  locale: PaginationLocale
  rootPrefixCls: string
  pageSize: number
  pageSizeOptions?: number[]
  goButton?: string | VueNode
  changeSize?: (size: number) => void
  quickGo?: (value: number | undefined) => void
  showSizeChanger: boolean
}

// ========================= Pagination Emits =========================

export interface PaginationOnChangeInfo {
  recommendPage?: number
}

export interface PaginationEmits {
  change: [page: number, pageSize: number, info: PaginationOnChangeInfo]
  showSizeChange: [current: number, size: number]
}

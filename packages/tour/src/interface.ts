import type { VueNode } from '@v-c/util/dist/type'
import type { TriggerProps } from '@vapor-component/trigger'
import type { AriaAttributes, CSSProperties, Ref } from 'vue'

import type { Gap } from './hooks/useTarget'
import type { PlacementType } from './placements'

export type SemanticName =
  | 'section'
  | 'footer'
  | 'actions'
  | 'header'
  | 'title'
  | 'description'
  | 'mask'
  | 'close'

export type HTMLAriaDataAttributes = AriaAttributes & {
  [key: `data-${string}`]: unknown
  role?: string
}

export interface TourStepInfo {
  arrow?: boolean | { pointAtCenter: boolean }
  target?:
    | Ref<HTMLElement | null | undefined>
    | HTMLElement
    | null
    | (() => HTMLElement | null | undefined)
  title: VueNode
  description?: VueNode
  placement?: PlacementType
  className?: string
  style?: CSSProperties
  mask?:
    | boolean
    | {
        style?: CSSProperties
        color?: string
      }
  scrollIntoViewOptions?: boolean | ScrollIntoViewOptions
  closeIcon?: VueNode
  closable?: boolean | ({ closeIcon?: VueNode } & HTMLAriaDataAttributes)
}

export interface TourStepProps extends TourStepInfo {
  prefixCls?: string
  total?: number
  current?: number
  classNames?: Partial<Record<SemanticName, string>>
  styles?: Partial<Record<SemanticName, CSSProperties>>
}

export interface DefaultPanelSlotData {
  prefixCls: string
  current: number
  total: number
  title: VueNode
  description: VueNode
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  onFinish: () => void
  closable: ClosableConfig | null
  classNames: Partial<Record<SemanticName, string>>
  styles: Partial<Record<SemanticName, CSSProperties>>
}

export type ClosableConfig = {
  closeIcon?: VueNode
} & HTMLAriaDataAttributes

/** `title` / `description` / `closeIcon` 插槽作用域 */
export type TourNodeSlotProps = TourPanelSlotProps & {
  /** 当前步骤的 `title` prop（未传时为空） */
  title: VueNode
  /** 当前步骤的 `description` prop（未传时为空） */
  description: VueNode
  /** 当前步骤的 `closeIcon` prop（未传时为空） */
  closeIcon: VueNode
}

/** `panel` / `actions` 插槽作用域 */
export type TourPanelSlotProps = DefaultPanelSlotData

/** `Tour` 组件插槽 */
export interface TourSlots {
  /** 自定义标题，替代当前步骤的 `title` prop */
  title?: (slotProps: TourNodeSlotProps) => any
  /** 自定义描述，替代当前步骤的 `description` prop */
  description?: (slotProps: TourNodeSlotProps) => any
  /** 自定义关闭图标，替代当前步骤的 `closeIcon` prop */
  closeIcon?: (slotProps: TourNodeSlotProps) => any
  /** 自定义整个面板（含默认 Footer），为空时由步骤 `title` / `description` / `closeIcon` prop 渲染默认面板 */
  panel?: (slotProps: TourPanelSlotProps) => any
  /** 自定义底部操作区（默认渲染 Prev / Next / Finish 按钮） */
  actions?: (slotProps: TourPanelSlotProps) => any
}

/** `TourStep` 组件插槽（内部组件，由 `Tour` 转发） */
export interface TourStepSlots {
  title?: (slotProps: TourNodeSlotProps) => any
  description?: (slotProps: TourNodeSlotProps) => any
  closeIcon?: (slotProps: TourNodeSlotProps) => any
  panel?: (slotProps: TourPanelSlotProps) => any
  actions?: (slotProps: TourPanelSlotProps) => any
}

/** `DefaultPanel` 组件插槽 */
export interface DefaultPanelSlots {
  /** 自定义标题；未提供时渲染 `title` prop */
  title?: (slotProps: TourNodeSlotProps) => any
  /** 自定义描述；未提供时渲染 `description` prop */
  description?: (slotProps: TourNodeSlotProps) => any
  /** 自定义关闭图标；未提供时渲染 `closeIcon` prop 或 i18n 关闭图标 */
  closeIcon?: (slotProps: TourNodeSlotProps) => any
  /** 自定义底部操作区；未提供时渲染默认按钮 */
  actions?: (slotProps: TourPanelSlotProps) => any
}

export interface TourProps {
  classNames?: Partial<Record<SemanticName, string>>
  styles?: Partial<Record<SemanticName, CSSProperties>>
  className?: string
  style?: CSSProperties
  steps?: TourStepInfo[]
  open?: boolean
  defaultOpen?: boolean
  defaultCurrent?: number
  current?: number
  closeIcon?: TourStepProps['closeIcon']
  closable?: TourStepProps['closable']
  mask?:
    | boolean
    | {
        style?: CSSProperties
        color?: string
      }
  arrow?: boolean | { pointAtCenter: boolean }
  rootClassName?: string
  placement?: PlacementType
  prefixCls?: string
  gap?: Gap
  animated?: boolean | { placeholder: boolean }
  scrollIntoViewOptions?: boolean | ScrollIntoViewOptions
  zIndex?: number
  /**
   * 自定义挂载容器；传 `false` 时为 inline 模式（遮罩/气泡随父级定位，不做 fixed 定位与滚动锁定）
   */
  getPopupContainer?: ((node: HTMLElement) => HTMLElement) | false
  builtinPlacements?:
    | TriggerProps['builtinPlacements']
    | ((config?: {
        arrowPointAtCenter?: boolean
      }) => TriggerProps['builtinPlacements'])
  disabledInteraction?: boolean
  keyboard?: boolean
}

// ========================= Tour Emits =========================

export interface TourEmits {
  change: [current: number]
  close: [current: number]
  finish: []
}

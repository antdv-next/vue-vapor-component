import type { CSSProperties } from 'vue'

import type { Color } from './color'

export interface HSB {
  h: number | string
  s: number | string
  b: number | string
}

export interface RGB {
  r: number | string
  g: number | string
  b: number | string
}

export interface HSBA extends HSB {
  a: number
}

export interface RGBA extends RGB {
  a: number
}

export type ColorGenInput<T = any> =
  | string
  | number
  | RGB
  | RGBA
  | HSB
  | HSBA
  | T

export type ColorValueType<T = any> = T | string

export type ColorFormatType = 'hex' | 'rgb' | 'hsb'

export type HsbaColorType = 'hue' | 'alpha'

export interface TransformOffset {
  x: number
  y: number
}

export interface ColorPickerLocale {
  picker?: string
  pickerDescription?: string
  hue?: string
  alpha?: string
  saturation?: string
  brightness?: string
}

export interface ColorPickerProps {
  prefixCls?: string
  value?: ColorGenInput
  defaultValue?: ColorGenInput
  valueFormat?: ColorFormatType | ((value: any) => string)
  disabled?: boolean
  disabledAlpha?: boolean
  locale?: ColorPickerLocale
}

// ========================= ColorPicker Slots =========================

export interface ColorPickerSlots {
  panelRender?: () => any
}

export interface PickerProps {
  prefixCls: string
  color?: any
  disabled?: boolean
  locale?: ColorPickerLocale
}

export interface SliderProps {
  prefixCls: string
  colors: { percent: number; color: string }[]
  min: number
  max: number
  value: number
  disabled?: boolean
  type: HsbaColorType
  color?: any
  'aria-label'?: string
}

export interface ColorBlockProps {
  color: string
  prefixCls?: string
  innerClassName?: string
  innerStyle?: CSSProperties
}

export interface TransformProps {
  x: number
  y: number
}

export type HandlerSize = 'default' | 'small'
export type AxisType = 'x' | 'y'

export interface HandlerAxis {
  value: number
  min?: number
  max?: number
  'aria-label'?: string
  'aria-roledescription'?: string
  'aria-valuetext'?: string
  onChange: (value: number) => void
  onChangeComplete: (value: number) => void
}

export interface HandlerProps {
  size?: HandlerSize
  color?: string
  prefixCls?: string
  disabled?: boolean
  x?: HandlerAxis
  y?: HandlerAxis
}

export interface GradientProps {
  colors: (string | any)[]
  direction?: string
  type?: HsbaColorType
  prefixCls?: string
}

// ========================= ColorPicker Emits =========================

export interface ColorPickerEmits {
  change: [
    value: Color | string,
    info?: { type?: 'hue' | 'alpha'; value?: number },
  ]
  changeComplete: [
    value: Color | string,
    info?: { type?: 'hue' | 'alpha'; value?: number },
  ]
  'update:value': [value: Color | string]
}

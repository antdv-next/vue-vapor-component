export interface InputHTMLAttributesType {
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  type?: string
  title?: string
  onChange?: (e: Event) => void
  value?: any
}

export interface CheckboxChangeEvent {
  target: CheckboxChangeEventTarget
  stopPropagation: () => void
  preventDefault: () => void
  nativeEvent: any
}

export interface CheckboxChangeEventTarget extends CheckboxProps {
  checked: boolean
}

export interface CheckBoxInstance {
  focus: () => void
  blur: () => void
  input: HTMLInputElement | null
  nativeElement: HTMLDivElement | null
}

export interface CheckboxProps extends Omit<
  InputHTMLAttributesType,
  'onChange'
> {
  prefixCls?: string
  onChange?: (e: CheckboxChangeEvent) => void
  'onUpdate:checked'?: (value: boolean) => void
}

// ========================= Checkbox Emits =========================

export interface CheckboxEmits {
  change: [e: CheckboxChangeEvent]
  'update:checked': [checked: boolean]
}

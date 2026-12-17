import type { MantineColor } from '@mantine/core'
import type { Icon } from '@phosphor-icons/react'
export type TFormFieldType =
  | 'text'
  | 'number'
  | 'password'
  | 'select'
  | 'checkbox'
  | 'phone'
  | 'textarea'
  | 'multi-select'
  | 'multi-select-searchable'
  | 'date'
  | 'date-picker-input'
  | 'file'
  | 'switch'
  | 'url'
  | 'custom'
  | 'mask'
  | 'currency-range'
  | 'rich-text'

export type CtBy2ColsFormField = {
  name: string
  label: string
  type: TFormFieldType
  description?: string
  options?: {
    label: string
    value: string
    icon?: Icon
    action?: () => void
  }[]
  required?: boolean
  cols: number
  alias?: string
  readonly?: boolean
  hidden?: boolean
  placeholder?: string
  disabled?: boolean
  suffix?: string
  maxSize?: number
  dateType?: 'multiple' | 'range'
  listItems?: React.ReactNode
  maxNumber?: number
  mask?: string | (RegExp | string)[]
  acceptMultipleFiles?: boolean
  acceptedTypes?: readonly string[]
}

export type CtBy2ColsFormFields = {
  title: string
  description?: string
  fields: CtBy2ColsFormField[]
}


export type CtMenuItem = {
  type: 'item' | 'divider' | 'label'
  label?: string
  icon?: Icon
  onClick?: () => void
  disabled?: boolean
  color?: MantineColor
  hidden?: boolean
}

export type CtActionPopoverOption = {
  label: string
  action: () => void
  color: MantineColor
  icon?: Icon
  hidden?: boolean
}

export type CtTabs = {
  label: string
  value: string
  icon?: Icon
  disabled?: boolean
  color?: MantineColor
  value2?: number
  color2?: MantineColor
}

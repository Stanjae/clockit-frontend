import { CaretDownIcon, CaretUpIcon } from '@phosphor-icons/react'
import { ActionIcon } from '@mantine/core'

const CtButtonNumberInput = ({
  size,
  variant,
  miw=60,
  value,
  increment,
  decrement,
  disabled,
}: {
  size: 'xs' | 'sm' | 'md' | 'lg'
  variant?: 'default' | 'filled' | 'outline' | 'light' | 'subtle'
  miw?: number
  value: number
  increment: () => void
  decrement: () => void
  disabled?: boolean
}) => {

  return (
    <ActionIcon.Group>
      <ActionIcon
        variant={variant ?? 'default'}
        size={size}
        onClick={decrement}
        aria-label="Decrement value"
        disabled={disabled}
      >
        <CaretDownIcon color="var(--mantine-color-red-text)" />
      </ActionIcon>
      <ActionIcon.GroupSection
        variant={variant ?? 'default'}
        size={size}
        bg="var(--mantine-color-body)"
        miw={miw}
      >
        {value}
      </ActionIcon.GroupSection>
      <ActionIcon
        variant={variant ?? 'default'}
        size={size}
        onClick={increment}
        aria-label="Increment value"
        disabled={disabled}
      >
        <CaretUpIcon color="var(--mantine-color-teal-text)" />
      </ActionIcon>
    </ActionIcon.Group>
  )
}
export default CtButtonNumberInput

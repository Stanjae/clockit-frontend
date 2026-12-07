import { Button } from '@mantine/core'
import type { ButtonProps } from '@mantine/core'

type CtButtonProps = ButtonProps & {
  children: React.ReactNode
  type?: 'button' | 'submit' | 'reset'
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  className?: string
}

const CtButton = ({ children, ...props }: CtButtonProps) => {
  return <Button {...props}>{children}</Button>
}

export default CtButton

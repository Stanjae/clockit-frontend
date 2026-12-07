
import type { CtMenuItem } from '#/lib'
import { Menu, UnstyledButton } from '@mantine/core'
import type { ButtonProps } from '@mantine/core'

type CtButtonDropdownProps = ButtonProps & {
  type?: 'button' | 'submit' | 'reset'
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  className?: string
  btnContent?: React.ReactNode
  options: CtMenuItem[]
  width?: number
}
const CtButtonDropdown = ({
  width,
  btnContent,
  options,
  ...props
}: CtButtonDropdownProps) => {
  const defaultClassName = props.className ?? 'hover:bg-gray-300 px-2 py-1.5 rounded-sm'
  return (
    <Menu shadow="md" width={width ?? 320}>
      <Menu.Target>
        <UnstyledButton className={defaultClassName}>
          {btnContent}
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        {options
          .filter((item) => !item.hidden)
          .map((option, index) => {
            if (option.type === 'divider') {
              return <Menu.Divider key={index} />
            }
            if (option.type === 'item') {
              return (
                <Menu.Item
                  className="py-2"
                  key={index}
                  color={option.color}
                  leftSection={
                    option.icon ? <option.icon size={14} /> : undefined
                  }
                  disabled={option.disabled}
                  onClick={option.onClick}
                >
                  {option.label}
                </Menu.Item>
              )
            }
            return null
          })}
      </Menu.Dropdown>
    </Menu>
  )
}

export default CtButtonDropdown

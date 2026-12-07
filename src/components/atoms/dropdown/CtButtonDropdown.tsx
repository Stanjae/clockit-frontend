import { CtButton } from '#/components/atoms'
import type { CtMenuItem } from '#/lib'
import { Menu } from '@mantine/core'
import type { ButtonProps } from '@mantine/core'
import { CaretDownIcon } from '@phosphor-icons/react'

type CtButtonDropdownProps = ButtonProps & {
  type?: 'button' | 'submit' | 'reset'
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  className?: string
  btnText: string
  options: CtMenuItem[]
  width?: number
}
const CtButtonDropdown = ({
  width,
  btnText,
  options,
  ...props
}: CtButtonDropdownProps) => {
  return (
    <Menu shadow="md" width={width ?? 320}>
      <Menu.Target>
        <CtButton rightSection={<CaretDownIcon />} {...props}>
          {btnText}
        </CtButton>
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

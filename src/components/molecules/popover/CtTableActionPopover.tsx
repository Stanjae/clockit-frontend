import { CtPopover } from '#/components'
import type { CtActionPopoverOption } from '#/lib'
import { ActionIcon } from '@mantine/core'
import { DotsThreeIcon } from '@phosphor-icons/react'
import { useState } from 'react'

type CtTableActionPopoverProps = {
  data: CtActionPopoverOption[]
  variant?: 'light' | 'transparent' | 'subtle' | 'outline'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  width?: number
}

const CtTableActionPopover = ({
  data,
  variant,
  size,
  width,
}: CtTableActionPopoverProps) => {
  const [opened, setOpened] = useState(false)
  return (
    <CtPopover
      width={width ?? 200}
      opened={opened}
      onDismiss={() => setOpened(false)}
      position="bottom-end"
      shadow="md"
      trigger={
        <ActionIcon
          onClick={(e) => {
            e.stopPropagation()
            setOpened((o) => !o)
          }}
          variant={variant ?? 'transparent'}
          size={size ?? 'md'}
        >
          <DotsThreeIcon size={32} />
        </ActionIcon>
      }
    >
      {data.map(
        (item: CtActionPopoverOption, index: number) =>
          !item.hidden && (
            <div
              style={{ color: item.color }}
              className="hover:bg-gray-100 cursor-pointer flex items-center p-1.5 text-sm font-medium gap-1"
              onClick={(e) => {
                e.stopPropagation()
                item.action()
                setOpened(false)
              }}
              key={index}
            >
              {item.icon && <item.icon className="mr-2" />}
              {item.label}
            </div>
          ),
      )}
    </CtPopover>
  )
}

export default CtTableActionPopover

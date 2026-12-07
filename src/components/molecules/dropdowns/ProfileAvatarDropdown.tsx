import { CtAvatar } from '#/components/atoms'
import { CtUnstyledButtonDropdown } from '#/components/atoms'
import { useAuth, type CtMenuItem } from '#/lib'
import { Group } from '@mantine/core'

const ProfileAvatarDropdown = () => {
  const { session, handleSignOut } = useAuth()

  const options: CtMenuItem[] = [
    {
      type: 'item',
      label: 'Sign Out',
      color: 'red',
      onClick: handleSignOut,
    },
  ]
  return (
    <CtUnstyledButtonDropdown
      width={200}
      btnContent={
        <Group>
          <span>{session?.user?.name}</span>
          <CtAvatar size={'md'} name={session?.user?.name} color="initials" />
        </Group>
      }
      options={options}
    />
  )
}

export default ProfileAvatarDropdown

import { ActionIcon, Text } from '@mantine/core'
import { ArrowLeftIcon } from '@phosphor-icons/react'
import { useRouter } from '@tanstack/react-router'

type CtGoBackNavigationProps = {
  label: string
}

const CtGoBackNavigation = ({ label }: CtGoBackNavigationProps) => {
    const router = useRouter()
  return (
    <div className="flex items-center gap-2">
      <ActionIcon onClick={() => router.history.back()} variant="default">
        <ArrowLeftIcon />
      </ActionIcon>
      <Text fz={20} fw={500}>{label}</Text>
    </div>
  )
}

export default CtGoBackNavigation

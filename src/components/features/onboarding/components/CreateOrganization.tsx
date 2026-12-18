import { useLocation, useNavigate } from '@tanstack/react-router'
import CtCreateOrganizationForm from '../forms/CtCreateOrganizationForm'
import OnboardingLayout from './OnboardingLayout'
import { Paper } from '@mantine/core'
import { useCtStore } from '#/lib/store'
import { ArrowRightIcon, CheckCircleIcon } from '@phosphor-icons/react'
import { CtAvatar, CtButton } from '#/components/atoms'

const CreateOrganization = ({ id }: { id?: string }) => {
  const { hash } = useLocation()
  const { currentOrganization } = useCtStore()
  const navigate = useNavigate()
  return (
    <OnboardingLayout>
      {!hash && (
        <Paper
          withBorder
          className="rounded-md p-6 sm:p-10 space-y-6 mx-auto max-w-2xl"
        >
          <div className="flex flex-col space-y-1">
            <h1 className="font-semibold text-3xl text-secondary">
              {id ? 'Edit' : 'Create'} your organization
            </h1>
            <p className="font-normal text-sm text-background-9 text-pretty">
              {id ? 'Update' : 'Set up'} your workspace profile. Country and
              timezone determine local shift schedules and attendance logs.
            </p>
          </div>
          <CtCreateOrganizationForm id={id} />
        </Paper>
      )}
      {hash === 'success' && (
        <Paper
          withBorder
          className="rounded-md p-6 sm:p-10 space-y-6 mx-auto max-w-lg"
        >
          <div className="flex justify-center">
            <CheckCircleIcon
              className="animate-pulse text-green-600"
              size={64}
              weight="fill"
            />
          </div>
          <div className="flex mx-auto gap-2 bg-background border border-background-3/30 p-2 rounded-md w-fit">
            <CtAvatar
              radius={'sm'}
              name={currentOrganization?.name || ''}
              src={currentOrganization?.logo}
              color="secondaryColor.9"
              variant='filled'
              size={'md'}
            />
            <div>
              <p className="font-semibold text-sm text-secondary">
                {currentOrganization?.name}
              </p>
              <p className="font-normal text-xs text-dimmed text-pretty">
                {currentOrganization?.timezone}
              </p>
            </div>
          </div>
          <div className="flex flex-col space-y-1 text-center">
            <h1 className="font-semibold text-2xl text-secondary">
              Organization has been created successfully!
            </h1>
            <p className="font-normal text-xs text-background-9 text-pretty">
              Your workspace is ready for configuration. Next, choose a
              subscription plan for {currentOrganization?.name}. Start free or
              select a paid tier.
            </p>
          </div>
          <CtButton
            rightSection={<ArrowRightIcon size={16} weight="bold" />}
            fullWidth
            size="md"
            onClick={()=> navigate({to:'/pricing'})}
          >
            Choose Plan
          </CtButton>
        </Paper>
      )}
    </OnboardingLayout>
  )
}

export default CreateOrganization

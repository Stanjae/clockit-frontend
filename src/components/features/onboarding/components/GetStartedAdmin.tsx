import { Divider, Paper } from '@mantine/core'
import OnboardingLayout from './OnboardingLayout'
import {
  ArrowRightIcon,
  BuildingApartmentIcon,
  BuildingOfficeIcon,
  CirclesThreeIcon,
} from '@phosphor-icons/react'
import React from 'react'
import { CtButton } from '#/components/atoms'
import { useNavigate } from '@tanstack/react-router'

const GetStartedAdmin = () => {
  const navigate = useNavigate()
  const options = [
    {
      label: ' Dedicated organization workspaces',
      description:
        'Each organization has its own employees, attendance rules, administrators, and subscription plan.',
      icon: CirclesThreeIcon,
    },
    {
      label: 'One Clockit account, multiple organizations',
      description:
        'You can create additional organizations anytime and switch between them without signing out.',
      icon: BuildingApartmentIcon,
    },
  ]
  return (
    <OnboardingLayout>
      <Paper withBorder className="rounded-md p-6 sm:p-10 space-y-6">
        <div className="w-16 h-16 text-primary rounded-md bg-primary-100 border border-primary/15 flex items-center justify-center">
          <BuildingOfficeIcon className="size-8" />
        </div>

        <div className="flex flex-col space-y-2">
          <h1 className="font-semibold text-3xl text-secondary">
            Let&#39;s set up your organization
          </h1>
          <p className="font-normal text-sm text-background-9 text-pretty">
            Create your first organization and start managing your workforce
            with Clockit.
          </p>
        </div>
        <div className="rounded-md bg-background border border-background p-4 flex flex-col space-y-3">
          {options.map((option, index) => (
            <React.Fragment key={index}>
              <div className="flex gap-3">
                <option.icon size={32} />
                <div className="flex flex-col gap-space-1">
                  <span
                    data-design-text-token="label-lg"
                    className="font-medium text-base text-secondary"
                  >
                    {option.label}
                  </span>
                  <span
                    data-design-text-token="body-sm"
                    className="font-light text-sm text-background-9 text-pretty"
                  >
                    {option.description}
                  </span>
                </div>
              </div>
              {index != options.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </div>

        <CtButton onClick={()=> navigate({to:'/organizations/new'})} rightSection={<ArrowRightIcon size={16} />} fullWidth>
          Create organization
        </CtButton>
      </Paper>
    </OnboardingLayout>
  )
}

export default GetStartedAdmin

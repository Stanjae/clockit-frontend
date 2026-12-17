import {
  getStatusColor,
  useDeleteOrganization,
  useFetchOrganizations,
  type CtActionPopoverOption,
  type CtOrganizationDetails,
} from '#/lib'
import { Badge, Paper } from '@mantine/core'
import OnboardingLayout from './OnboardingLayout'
import { CtConfirmation, CtTableActionPopover } from '#/components/molecules'
import { useCtStore } from '#/lib/store'
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { PlusCircleIcon } from '@phosphor-icons/react'
import { CtAvatar } from '#/components/atoms'

const FetchOrganizations = () => {
  const { data: organizations } = useFetchOrganizations()
  const deleteMutation = useDeleteOrganization()
  const [selectedId, setSelectedId] = useState<string>()
  const navigate = useNavigate()

  const { setOrganizationDetails } = useCtStore()

  const handleOrgClick = (org: CtOrganizationDetails | null) => {
    if(org?.status === 'pending'){
      setOrganizationDetails(org)
      navigate({
        to: '/organizations/$id/subscriptions',
        params: { id: org?.id as string },
      })
    }
    if (org?.status === 'active') {
      setOrganizationDetails(org)
      navigate({
        to: '/admin-dashboard/$organizationId',
        params: { organizationId: org?.id as string },
      })
    }
  }

  const options = (org: CtOrganizationDetails): CtActionPopoverOption[] => [
    {
      label: 'Edit',
      action: () => navigate({ to: '/organizations/edit', search: { id: org.id } }),
      color: '',
    },
    {
      label: 'Manage Plans',
      action: () => {
        setOrganizationDetails(org)
        navigate({ to: '/organizations/$id/subscriptions', params: { id: org.id } })
      },
      color: 'blue',
    },
    {
      label: 'Delete',
      action: () => setSelectedId(org.id),
      color: 'red',
    },
  ]

  const handleDelete = async () => {
    try {
      if (selectedId) {
        await deleteMutation.mutateAsync(selectedId)
        setSelectedId(undefined)
      }
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <OnboardingLayout
      disableFooter={true}
      parentClassName="min-h-screen p-6 sm:p-10 bg-background space-y-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col space-y-1">
          <h1 className="font-semibold text-3xl text-secondary text-center">
            Organization Console
          </h1>
          <p className="font-normal text-center text-sm text-background-9 text-pretty">
            Launch and manage your organization here.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {organizations?.data?.map((org) => {
            const variant = getStatusColor(org.status)
            return (
              <Paper
                className="hover:bg-background cursor-pointer hover:translate-y-0.5 transition-all"
                onClick={() => handleOrgClick(org)}
                withBorder
                p={0}
                key={org.id}
              >
                <div className="flex justify-between p-2">
                  <Badge
                    size="xs"
                    color={variant.color}
                    variant={variant.variant}
                  >
                    {org.status}
                  </Badge>
                  <CtTableActionPopover
                    data={options(org)}
                    size="sm"
                    width={150}
                  />
                </div>

                <div className="text-center pb-3">
                  <CtAvatar
                    size={'xl'}
                    src={org.logo}
                    alt={`${org.name} logo`}
                    name={org.name}
                    color="initials"
                    className="mb-2 block mx-auto rounded-full"
                  />
                  <h2 className="font-semibold text-lg">{org.name}</h2>
                  <p className="text-xs text-background-9">{org.description}</p>
                </div>
              </Paper>
            )
          })}
          <div
            onClick={() => navigate({ to: '/organizations/new' })}
            className="border-2 cursor-pointer space-y-2 rounded-md border-dashed border-dimmed p-4 flex items-center justify-center"
          >
            <div className="text-dimmed">
              <PlusCircleIcon size={56} className="mx-auto" />
              <p className="text-center">Create Organization</p>
            </div>
          </div>
        </div>
      </div>
      <CtConfirmation
        opened={!!selectedId}
        onClose={() => setSelectedId(undefined)}
        onConfirm={handleDelete}
        isCritical={true}
        confirmText="Yes, Delete"
        title="Delete Organization"
        message="Are you sure you want to delete this organization?"
      />
    </OnboardingLayout>
  )
}

export default FetchOrganizations

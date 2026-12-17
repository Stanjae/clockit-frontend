import {
  countryOptions,
  useCreateOrganization,
  useCtForm,
  useFetchOrganizationById,
  useUpdateOrganization,
  useUpload,
  type CtBy2ColsFormField,
} from '#/lib'
import { useNavigate, useRouter } from '@tanstack/react-router'
import {
  createOrganizationSchema,
  type CtCreateOrganizationSchemaPayload,
} from '../schema'
import {
  companyTypes,
  createOrganizationFormInitials,
  industryTypes,
  timezones,
} from '../constants'
import CtProfileAvatarFileUpload from '../components/CtProfileAvatarFileUpload'
import { useEffect } from 'react'
import { useCtStore } from '#/lib/store'

const useCreateEditOrganization = ({ id }: { id?: string }) => {
  const navigate = useNavigate()
  const router = useRouter()

  const {setOrganizationDetails} = useCtStore()

  const { data: organization } = useFetchOrganizationById(id as string)

  const form = useCtForm({
    defaultValues: createOrganizationFormInitials,
    schema: createOrganizationSchema,
  })

  useEffect(() => {
    const data = organization?.data
    if (data && id) {
      const values = {
        name: data.name,
        slug: data.slug,
        email: data.email,
        phone: data.phone,
        organizationType: data.organizationType,
        industry: data.industry,
        country: data.country,
        timezone: data.timezone,
        description: data.description,
        logo: data.logo,
      }
      form.setValues(values)
      form.initialize(values)
      form.resetDirty()
    }
  }, [organization, id])

  const isFormValid = form.isValid() && form.isDirty()

  const goBack = () => router.history.back()

  form.watch('name', ({ value }) => {
    form.setFieldValue('slug', value?.toLowerCase().replace(/\s+/g, '-'))
  })

  const createOrganization = useCreateOrganization()
  const updateOrganization = useUpdateOrganization()
  const upload = useUpload()

  const fields: CtBy2ColsFormField[] = [
    {
      type: 'custom',
      listItems: (
        <CtProfileAvatarFileUpload
          value={form.getValues().logo as string}
          sizeInMB={2}
          onFileChange={(file) => form.setFieldValue('logo', file as File)}
        />
      ),
      name: '',
      label: '',
      cols: 12,
    },
    {
      name: 'name',
      label: 'Organization Name',
      type: 'text',
      cols: 6,
      required: true,
    },
    {
      name: 'slug',
      label: 'Organization Slug',
      type: 'text',
      cols: 6,
      required: true,
    },
    {
      name: 'email',
      label: 'Work Email',
      type: 'text',
      cols: 6,
      required: true,
    },
    {
      name: 'phone',
      label: 'Organization Phone',
      type: 'phone',
      cols: 6,
    },
    {
      name: 'organizationType',
      label: 'Organization Type',
      type: 'select',
      options: companyTypes,
      cols: 6,
      required: true,
    },
    {
      name: 'industry',
      label: 'Industry',
      type: 'select',
      cols: 6,
      options: industryTypes,
      required: true,
    },
    {
      name: 'country',
      label: 'Country',
      type: 'select',
      cols: 6,
      options: countryOptions,
      description:
        'Country of the organization. This will be used for localization and compliance purposes.',
      required: true,
    },
    {
      type: 'select',
      name: 'timezone',
      label: 'Timezone',
      options: timezones,
      cols: 6,
      description:
        "All clock-ins, shift windows, and overtime calculations use this organization's timezone.",
      required: true,
    },
    {
      name: 'description',
      label: 'Description',
      type: 'textarea',
      cols: 12,
      placeholder: 'Provide a brief description of the organization.',
    },
  ]

  const handleSubmit = async () => {
    form.onSubmit(async (values: any) => {
      const data = values as CtCreateOrganizationSchemaPayload
      let logoUrl = data.logo as string
      try {
        if (data.logo instanceof File) {
          const formData = new FormData()
          formData.append('files', data.logo)
          const response = await upload.mutateAsync(formData)
          logoUrl = response?.data?.files[0]?.url || ''
        }
        if (id) {
          await updateOrganization.mutateAsync({ id, ...data, logo: logoUrl })
        } else {
          const response = await createOrganization.mutateAsync({ ...data, logo: logoUrl })
          setOrganizationDetails(response?.data)
          navigate({ to: '/organizations/new', hash:'success' })
        }
      } catch (error) {
        console.error('Error during sign up:', error)
      }
    })()
  }

  return {
    fields,
    form,
    handleSubmit,
    isFormValid,
    loading: createOrganization.isPending || upload.isPending || updateOrganization.isPending,
    goBack,
  }
}

export default useCreateEditOrganization

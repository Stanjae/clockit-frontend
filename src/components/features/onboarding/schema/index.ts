import {
  createFileOrStringSchema,
  emailSchema,
  intlPhoneSchema,
  stringSchema,
  zodObjectSchema,
} from '#/lib'
import z from 'zod'

const isWorkEmail = (email: string): boolean => {
  const personalDomains = [
    'gmail.com',
    'yahoo.com',
    'outlook.com',
    'hotmail.com',
    'aol.com',
    'mail.com',
    'protonmail.com',
    'yandex.com',
    'icloud.com',
    'msn.com',
  ]

  const domain = email.split('@')[1]?.toLowerCase()
  return domain ? !personalDomains.includes(domain) : false
}

export const createOrganizationSchema = zodObjectSchema({
  name: stringSchema().min(1).max(120),
  slug: stringSchema()
    .min(1)
    .max(63)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      'Use lowercase letters, numbers, and single hyphens',
    ),
  logo: createFileOrStringSchema({
    maxSizeMB: 2,
    acceptedTypes: ['image/jpeg', 'image/png'],
  }),
  email: emailSchema()
    .refine(isWorkEmail, {
      message: 'Please enter a valid work email',
    })
    .optional(),
  description: stringSchema().optional(),
  country: stringSchema().nonempty('Country is required'),
  organizationType: stringSchema().nonempty('Organization type is required'),
  industry: stringSchema().nonempty('Industry is required'),
  phone: intlPhoneSchema().optional(),
  timezone: stringSchema()
    .min(1)
    .max(64)
    .refine((value) => {
      try {
        new Intl.DateTimeFormat('en', { timeZone: value })
        return true
      } catch (error) {
        if (error instanceof RangeError) return false
        throw error
      }
    }, 'Invalid time zone'),
})

export const updateOrganizationSchema = zodObjectSchema({
  ...createOrganizationSchema.shape,
  id: stringSchema().nonempty('ID is required'),
}).partial()

export type CtUpdateOrganizationSchemaPayload = z.infer<
  typeof updateOrganizationSchema
>
export type CtCreateOrganizationSchemaPayload = z.infer<
  typeof createOrganizationSchema
>

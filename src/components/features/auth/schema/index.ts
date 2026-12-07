import { booleanSchema, emailSchema, passwordSchema, stringSchema, zodObjectSchema } from "#/lib";
import z from "zod";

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

export const signUpSchema = zodObjectSchema({
    firstName: stringSchema().nonempty("First name is required"),
    lastName: stringSchema().nonempty("Last name is required"),
    email: emailSchema().nonempty("Email is required"),/* .refine(isWorkEmail, {
      message: 'Please enter a valid work email',
    }), */
    password: passwordSchema(),
    terms: booleanSchema().catch(false).refine((val) => val === true, {
      message: 'You must agree to the terms and conditions and privacy policy',
    }),
})


export const loginSchema = zodObjectSchema({
  email: emailSchema().nonempty('Email is required') /* .refine(isWorkEmail, {
      message: 'Please enter a valid work email',
    }), */,
  password: passwordSchema(),
})

export type CtLoginSchemaPayload = z.infer<typeof loginSchema>
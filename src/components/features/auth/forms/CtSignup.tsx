import { Paper } from '@mantine/core'
import { useSignUpForm } from '../hooks'
import CtPlainFormLayout from '#/components/molecules/forms/CtPlainFormLayout'
import { CtButton } from '#/components/atoms'
import { Link } from '@tanstack/react-router'

const CtSignupForm = () => {
  const { fields, form, handleSubmit, loading , isFormValid } = useSignUpForm()
  return (
    <Paper withBorder p={'xl'}>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-secondary">
          Get Started with {import.meta.env.VITE_APP_NAME}
        </h1>
        <p className="text-sm">
          Create your account and take control of your organization's workforce
        </p>
      </div>
      <CtPlainFormLayout fields={fields} form={form} />
      <CtButton
        loading={loading}
        disabled={loading || !isFormValid}
        fullWidth
        className="mt-5 mb-6.5"
        onClick={handleSubmit}
      >
        Create Account
      </CtButton>
      <p className="text-center text-sm text-background-6">
        Already have an account?{' '}
        <Link className="text-primary" to="/auth/login">
          Log in
        </Link>
      </p>
    </Paper>
  )
}

export default CtSignupForm

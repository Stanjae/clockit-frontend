import { Paper } from '@mantine/core'
import { useLoginForm } from '../hooks'
import CtPlainFormLayout from '#/components/molecules/forms/CtPlainFormLayout'
import { CtButton } from '#/components/atoms'
import { Link } from '@tanstack/react-router'

const CtSignupForm = () => {
  const { fields, form, handleSubmit, loading , isFormValid } = useLoginForm()
  return (
    <Paper withBorder p={'xl'}>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-secondary">
          Login to your account
        </h1>
        <p className="text-sm">
          Enter your email and password to access your account.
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
        Login
      </CtButton>
      <p className="text-center text-sm text-background-6">
        Don't have an account?{' '}
        <Link className="text-primary" to="/auth/signup">
          Sign up for an account
        </Link>
      </p>
    </Paper>
  )
}

export default CtSignupForm

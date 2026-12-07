import { CtSignupForm } from '../forms'
import AuthLayout from './AuthLayout'

const CtSignup = () => {
  const steps = [
    'Create & verify your Clockit account',
    'Set up your first organization',
    'Choose Free or Paid plan',
  ]
  return (
    <AuthLayout
      header={
        <div className="flex flex-col gap-6 my-auto py-8 max-w-md">
          <div className="inline-flex w-max items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-blue-100/20">
            <span className="w-2 h-2 rounded-full bg-accent"></span>
            <span className="text-smx text-white">
              Organization Owner Account
            </span>
          </div>

          <div className="space-y-3">
            <h2 className="text-4xl font-semibold text-white">
              One account for every organization you run.
            </h2>
            <p className="text-md text-soft-blue text-pretty">
              Create your personal Clockit owner account first, then set up one
              or more organization workspaces, invite administrators, and choose
              a plan per organization.
            </p>
          </div>
          <div className="space-y-3 pt-2">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center gap-3">
                <span
                  className={`${index === 0 ? 'bg-primary text-white' : 'bg-primary-0/20 border border-primary-0/20 text-white'} w-6 h-6 rounded-full flex items-center justify-center font-medium text-md tabular-nums`}
                >
                  {index + 1}
                </span>
                <span
                  className={`${index === 0 ? 'text-white' : 'text-soft-blue'} text-md`}
                >
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>
      }
      footerText="Joining an existing team? Use the invitation link sent by your
            administrator."
    >
      <CtSignupForm />
    </AuthLayout>
  )
}

export default CtSignup

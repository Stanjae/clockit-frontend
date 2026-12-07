import { CtLoginForm } from '../forms'
import AuthLayout from './AuthLayout'

const CtLogin = () => {
  return (
    <AuthLayout
      header={
        <div className="flex flex-col gap-6 my-auto py-8 max-w-md">
          <div className="inline-flex w-max items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-blue-100/20">
            <span className="w-2 h-2 rounded-full bg-accent"></span>
            <span className="text-smx text-white">Welcome Back</span>
          </div>

          <div className="space-y-3">
            <h2 className="text-4xl font-semibold text-white">
              Your organizations, all in one place.
            </h2>
            <p className="text-md text-soft-blue text-pretty">
              Sign in to your Clockit account to access your organization
              workspaces and manage your teams.
            </p>
          </div>
        </div>
      }
      footerText="Workforce management, made effortless."
    >
      <CtLoginForm />
    </AuthLayout>
  )
}

export default CtLogin

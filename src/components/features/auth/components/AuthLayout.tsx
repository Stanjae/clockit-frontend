import { CLogoText } from '#/components/atoms'

type Props = {
  children?: React.ReactNode
  header: React.ReactNode
  footerText?: string
}

const AuthLayout = ({ children, header, footerText }: Props) => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 h-screen">
      <div className="bg-secondary hidden lg:flex flex-col justify-between lg:col-span-5 p-12">
        <CLogoText type="dark" />

        {header}

        <div className="text-soft-blue">
          <span
            data-design-text-token="body-sm"
            className="font-medium text-sm"
          >
            Workforce management, made effortless.
          </span>
        </div>
      </div>
      <div className="lg:col-span-7 bg-background p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
        <div className="lg:hidden block">
          <CLogoText />
        </div>
        <div className="w-full max-w-115 mx-auto my-auto py-4">
          {children}
        </div>
        {footerText && (
          <footer className="flex items-center justify-center text-background-9 pt-4">
            <span className="text-sm">
              {footerText}
            </span>
          </footer>
        )}
      </div>
    </section>
  )
}

export default AuthLayout
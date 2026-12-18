import { CLogoText } from '#/components/atoms'
import { CtProfileAvatarDropdown } from '#/components/molecules/dropdowns'

const OnboardingLayout = ({
  children,
  parentClassName,
  disableFooter,
  footerText,
}: {
  children: React.ReactNode
  parentClassName?: string
  disableFooter?: boolean
  footerText?: string
}) => {
  const containerClassName =
    parentClassName ??
    'min-h-screen flex flex-col justify-between p-6 sm:p-10 bg-background'
  return (
    <div className={containerClassName}>
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between">
        <CLogoText />

        <CtProfileAvatarDropdown />
      </header>

      <main className="w-full my-auto py-8">{children}</main>

      {!disableFooter && (
        <footer className="w-full max-w-4xl mx-auto flex items-center justify-center text-on-surface-muted">
          <span className="text-sm">{footerText ?? 'Workforce management, made effortless.'}</span>
        </footer>
      )}
    </div>
  )
}

export default OnboardingLayout

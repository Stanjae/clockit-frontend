import { CLogoText } from '#/components/atoms'
import { CtProfileAvatarDropdown } from '#/components/molecules/dropdowns'

const OnboardingLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col justify-between p-6 sm:p-10 bg-background">
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between">
        <CLogoText />

        <CtProfileAvatarDropdown />
      </header>

      <main className="w-full max-w-xl mx-auto my-auto py-8">{children}</main>

      <footer className="w-full max-w-4xl mx-auto flex items-center justify-center text-on-surface-muted">
        <span className="text-sm">Workforce management, made effortless.</span>
      </footer>
    </div>
  )
}

export default OnboardingLayout
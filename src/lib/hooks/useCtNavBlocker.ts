import { useBlocker } from '@tanstack/react-router'

const useCtNavBlocker = (condition: boolean, exemptedRoute: string) => {


  useBlocker({
    shouldBlockFn: ({next}) => {
      if (!condition || next.pathname.endsWith(exemptedRoute)) return false

      const shouldLeave = confirm('Are you sure you want to leave?')
      return !shouldLeave
    },
    enableBeforeUnload: condition,
  })

  // ...
}
export default useCtNavBlocker

import { createAuthClient } from 'better-auth/react'
import { inferAdditionalFields } from 'better-auth/client/plugins'
export const authClient = createAuthClient({
  /** The base URL of the server (optional if you're using the same domain) */
  baseURL: `${import.meta.env.VITE_CLOCKIT_API_URL}auth`,
  fetchOptions: {
    credentials: 'include',
  },
  plugins: [
    inferAdditionalFields({
      user: {
        isSystemAdmin: {
          type: 'boolean',
          required: false,
        },
      },
    }),
  ],
})

import { create } from 'zustand'
import type { ExtractState } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createAuthSlice } from './auth.slice'
import type { CtAuth } from './auth.slice'
import { createToastSlice } from './toast.slice'
import type { CtToast } from './toast.slice'

type CtStore = CtAuth & CtToast

export const useCtStore = create<CtStore>()(
  persist(
    (...a) => ({
      ...createAuthSlice(...a),
      ...createToastSlice(...a),
    }),
    {
      name: 'ct-storage',
      partialize: ({ opened, data, setToast, clearToast, ...state }) => state,
      merge: (persisted, current) => ({
        ...current,
        ...(persisted as Partial<CtStore>),
        opened: current.opened,
        data: current.data,
      }),
      storage: createJSONStorage(() => localStorage, {
        replacer: (_, value) => {
          if (value instanceof Map) {
            return { __type: 'Map', entries: [...value.entries()] }
          }
          return value
        },
        reviver: (_, value) => {
          if (value && typeof value === 'object' && '__type' in value) {
            const typedValue = value as {
              __type: string
              entries?: [string, unknown][]
            }

            if (
              typedValue.__type === 'Map' &&
              Array.isArray(typedValue.entries)
            ) {
              return new Map(typedValue.entries)
            }
          }

          return value
        },
      }),
      onRehydrateStorage: () => () => {
        /* if (state && !(state.cart instanceof Map)) {
          state.cart = new Map(Object.entries(state.cart));
        } */
      },
    },
  ),
)

export type CtState = ExtractState<typeof useCtStore>

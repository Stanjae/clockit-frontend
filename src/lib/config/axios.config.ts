import axios from 'axios'
import type {
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
  AxiosError,
} from 'axios'
import { notifications } from '@mantine/notifications'
import { getRouter } from '#/router'
import { authClient } from './better-auth.config'
import { getErrorMessage } from '../utils'

const api = axios.create({
  baseURL: `${import.meta.env.VITE_CLOCKIT_API_URL}v1`,
  timeout: import.meta.env.VITE_HTTP_TIMEOUT || 200000,
  withCredentials: true,
})

let count = 0

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    return config
  },
  (error: AxiosError) => Promise.reject(error),
)

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      await authClient.signOut()
      count++
      if (count === 1) {
        notifications.show({
          title: 'Session Expired',
          message: 'Your session has expired. Redirecting to login.',
          color: 'red',
          loading: true,
        })
      }
      getRouter().navigate({ to: '/auth/login' })
      return Promise.reject(error)
    }
    if (error.response?.status !== 401) {
      notifications.show({
        title: 'Error',
        message: getErrorMessage(error),
        color: 'red',
      })
      return Promise.reject(error)
    }

    return Promise.reject(error)
  },
)

export default class Client {
  static async get<T>(url: string, options?: AxiosRequestConfig<unknown>) {
    const response = await api.get<T>(url, options)
    return response.data
  }
  static async post<T>(
    url: string,
    data?: unknown,
    options?: AxiosRequestConfig<unknown>,
  ) {
    const response = await api.post<T>(url, data, options)
    return response.data
  }
  static async put<T>(url: string, data?: unknown) {
    const response = await api.put<T>(url, data)
    return response.data
  }
  static async patch<T>(
    url: string,
    data?: unknown,
    options?: AxiosRequestConfig<unknown>,
  ) {
    const response = await api.patch<T>(url, data, options)
    return response.data
  }
  static async delete<T>(url: string, options?: AxiosRequestConfig<unknown>) {
    const response = await api.delete<T>(url, options)
    return response.data
  }
}

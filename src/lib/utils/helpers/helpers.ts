import type { AxiosError } from "axios"
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import RelativeTime from 'dayjs/plugin/relativeTime'


dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(RelativeTime)
const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone

export const newDayjs = (date?: string | Date) => dayjs(date).tz(userTz)

export const newDayjsWithTimezone = (timezone:string, date?: string | Date) => dayjs(date).tz(timezone)

export const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case 'active':
    case 'online':
      return { variant: 'dot', color: 'green' }
    case 'yes':
    case 'approved':
      return { variant: 'light', color: 'green' }
    case 'inactive':
    case 'deactivated':
      return { variant: 'light', color: 'red' }
    case 'cancelled':
    case 'no':
    case 'abandoned':
      return { variant: 'light', color: 'orange' }
    case 'pending':
      return { variant: 'light', color: 'blue' }
    case 'archived':
    case 'draft':
    case 'offline':
      return { variant: 'light', color: 'gray' }
    case 'completed':
      return { variant: 'filled', color: 'green' }
    case 'scheduled':
      return { variant: 'light', color: 'purple' }
    case 'rejected':
      return { variant: 'filled', color: 'red' }
    default:
      return { variant: 'subtle', color: 'gray' }
  }
}

export const documentHelper = ({
  title,
  content,
  name,
}: {
  title: string
  content: string
  name: string
}) => ({
  meta: [
    {
      name,
      content,
    },
    {
      title,
    },
  ],
  links: [
    {
      rel: 'icon',
      href: '/images/svg/favicon.ico',
    },
  ],
  styles: [
    {
      media: 'all and (max-width: 500px)',
      children: `p {
                  color: blue;
                  background-color: yellow;
                }`,
    },
  ],
  scripts: [
    {
      src: 'https://www.google-analytics.com/analytics.js',
    },
  ],
})

export const getErrorMessage = (error: any): string => {
  const errorMessage =
    (error as AxiosError<{ message: string }>)?.response?.data?.message ??
    (error as Error).message
  return errorMessage
}

const parseCurrencyAmount = (amount: string): number | null => {
  const value = amount.trim()
  if (!/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(value)) {
    return null
  }
  const parsed = Number(value.replace(/,/g, ''))
  return Number.isFinite(parsed) ? parsed : null
}

const formatValue = (value: string | number | null | undefined) =>
  value === null || value === undefined || value === ''
    ? 'Not provided'
    : String(value)

export const formatCurrency = (
  amount: string,
  currency: 'NGN' | 'USD' = 'NGN',
  displayStyle: 'narrowSymbol' | 'symbol' | 'code' = 'narrowSymbol',
): string => {
  const value = parseCurrencyAmount(amount)
  if (value === null) return formatValue(amount)
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    currencyDisplay: displayStyle,
  }).format(value)
}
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

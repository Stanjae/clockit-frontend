import { Group, Radio, Text } from '@mantine/core'
import classes from '#/styles/css/modules/RadioCard.module.css'
import type { Icon } from '@phosphor-icons/react'

type CtRadioCardProps = {
    label: string
    value: string
    description: string
    image?: string
    logo?: Icon
}

const CtRadioCard = ({ label, value, description, image, logo: Logo }: CtRadioCardProps) => {
  return (
    <Radio.Card className={classes.root} value={value} key={value}>
      <Group wrap="nowrap" align="flex-start">
        <Radio.Indicator />
        <div>
          <Text className={classes.label}>{label}</Text>
          <Text className={classes.description}>{description}</Text>
        </div>
        <div className={'ml-auto'}>
          {image && <img className={'w-20'} src={image} alt={label} />}
          {Logo && <Logo size={24} />}
        </div>
      </Group>
    </Radio.Card>
  )
}

export default CtRadioCard

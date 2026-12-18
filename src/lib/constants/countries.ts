import countries from 'i18n-iso-countries'
import en from 'i18n-iso-countries/langs/en.json'

countries.registerLocale(en)

export type CountryOption = { label: string; value: string }

export const countryOptions: CountryOption[] = Object.entries(
  countries.getNames('en', { select: 'official' }),
)
  .map(([code, name]) => ({ label: name, value: code }))
  .sort((a, b) => a.label.localeCompare(b.label))

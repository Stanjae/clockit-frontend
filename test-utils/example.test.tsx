import { describe, expect, it } from 'vitest'
import '@testing-library/jest-dom/vitest'
import { render, screen } from '../test-utils'

const Welcome = () => <a href="https://mantine.dev/guides/next/">this guide</a>

describe('Welcome component', () => {
  it('has correct Next.js theming section link', () => {
    render(<Welcome />)
    expect(screen.getByText('this guide')).toHaveAttribute(
      'href',
      'https://mantine.dev/guides/next/',
    )
  })
})

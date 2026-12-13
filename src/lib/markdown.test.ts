// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { countWords, renderMarkdown } from './markdown'

describe('renderMarkdown', () => {
  it('renders headings, emphasis and tables', () => {
    const html = renderMarkdown('# Hi\n\nSome **bold** text.\n\n| A | B |\n|---|---|\n| 1 | 2 |')
    expect(html).toContain('<h1')
    expect(html).toContain('<strong>bold</strong>')
    expect(html).toContain('<table>')
  })

  it('strips scripts and event handlers from the preview', () => {
    const html = renderMarkdown('Hello <script>alert(1)</script> <img src=x onerror=alert(1)>')
    expect(html).not.toContain('<script')
    expect(html).not.toContain('onerror')
    expect(html).toContain('Hello')
  })
})

describe('countWords', () => {
  it('counts words across whitespace and ignores empties', () => {
    expect(countWords('one two\n\nthree  ')).toBe(3)
    expect(countWords('')).toBe(0)
    expect(countWords('   ')).toBe(0)
  })
})

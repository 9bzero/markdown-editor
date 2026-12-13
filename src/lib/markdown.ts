import { marked } from 'marked'
import DOMPurify from 'dompurify'

/** Render Markdown to HTML, sanitized before it ever reaches the preview pane. */
export function renderMarkdown(content: string): string {
  return DOMPurify.sanitize(marked.parse(content) as string)
}

export function countWords(content: string): number {
  return content.trim().split(/\s+/).filter(Boolean).length
}

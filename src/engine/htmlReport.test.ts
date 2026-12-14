import { describe, expect, it } from 'vitest'
import { analyseRequest } from './analyser.ts'
import { buildHtmlBrief } from './htmlReport.ts'

describe('buildHtmlBrief', () => {
  it('creates a standalone printable report with the original request and analysis sections', () => {
    const html = buildHtmlBrief(analyseRequest('Build a 4-page website by May 20.'))
    expect(html).toContain('<!doctype html>')
    expect(html).toContain('Original client request')
    expect(html).toContain('Confirmed details')
    expect(html).toContain('Confirmed deliverables')
    expect(html).toContain('Decisions to confirm')
    expect(html).toContain('print')
  })

  it('escapes user-provided HTML so request text is displayed rather than executed', () => {
    const html = buildHtmlBrief(analyseRequest('<script>alert("x")</script>'))
    expect(html).not.toContain('<script>alert')
    expect(html).toContain('&lt;script&gt;')
  })
})

import { describe, expect, it } from 'vitest'
import { analyseRequest } from './analyser.ts'
import { buildProjectBrief } from './report.ts'

describe('buildProjectBrief', () => {
  it('includes the original request, confirmed facts, deliverables and open questions', () => {
    const input = 'Build a 4-page website by May 20. Use a modern design.'
    const report = buildProjectBrief(analyseRequest(input))

    expect(report).toContain('## Original client request')
    expect(report).toContain('> Build a 4-page website by May 20. Use a modern design.')
    expect(report).toContain('## Confirmed details')
    expect(report).toContain('4-page')
    expect(report).toContain('## Confirmed deliverables')
    expect(report).toContain('website')
    expect(report).toContain('## Unclear wording')
    expect(report).toContain('modern')
    expect(report).toContain('## Decisions to confirm')
    expect(report).toContain('Why:')
  })

  it('clearly labels empty sections instead of inventing content', () => {
    const report = buildProjectBrief(analyseRequest(''))

    expect(report).toContain('> No request was provided.')
    expect(report).toContain('- No concrete details were stated.')
    expect(report).toContain('- No deliverables were explicitly identified.')
    expect(report).toContain('- None detected.')
    expect(report).toContain('- No open decisions detected.')
  })
})

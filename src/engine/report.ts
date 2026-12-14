import type { AnalysisResult } from './types.ts'

/**
 * Build a shareable report from the analysis result.
 * Every reported fact and deliverable comes directly from the source request.
 */
export function buildProjectBrief(result: AnalysisResult): string {
  const source = result.input
    .split(/\r?\n/)
    .map((line) => (line.length ? `> ${line}` : '>'))
    .join('\n')

  const confirmed = result.facts.map((fact) => `- **${fact.label}:** ${fact.value}`)
  const deliverables = result.deliverables.map((item) => `- ${item}`)
  const unclear = result.unclearItems.map((item) => `- “${item.term}” — ${item.reason}`)
  const questions = result.checklist.map(
    (item, index) => `${index + 1}. **${item.priority.toUpperCase()} · ${item.label}:** ${item.question}\n   - Why: ${item.why}`,
  )

  return [
    '# BriefReady — evidence-backed project brief',
    '',
    '## Original client request',
    source || '> No request was provided.',
    '',
    '## Confirmed details',
    ...(confirmed.length ? confirmed : ['- No concrete details were stated.']),
    '',
    '## Confirmed deliverables',
    ...(deliverables.length ? deliverables : ['- No deliverables were explicitly identified.']),
    '',
    '## Unclear wording',
    ...(unclear.length ? unclear : ['- None detected.']),
    '',
    '## Decisions to confirm',
    ...(questions.length ? questions : ['- No open decisions detected.']),
    '',
    '> Evidence policy: confirmed details and deliverables are quoted from the original request. Missing or unclear information is not assumed.',
  ].join('\n')
}

import type { AnalysisResult } from './types.ts'

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }
    return entities[character]
  })
}

function list(items: string[], emptyMessage: string): string {
  if (!items.length) return `<p class="empty">${escapeHtml(emptyMessage)}</p>`
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
}

/** Create a self-contained, printable HTML report. All user-provided text is escaped. */
export function buildHtmlBrief(result: AnalysisResult): string {
  const facts = result.facts.map((fact) => `${fact.label}: ${fact.value}`)
  const deliverables = result.deliverables
  const unclear = result.unclearItems.map((item) => `${item.term} — ${item.reason}`)
  const questions = result.checklist.map(
    (item) => `${item.priority.toUpperCase()} · ${item.label}: ${item.question} Why: ${item.why}`,
  )

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>BriefReady — Project Brief</title>
<style>
  :root{color-scheme:light;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#172033;background:#f4f6fb}
  body{margin:0;padding:40px 18px}.report{max-width:820px;margin:0 auto;padding:clamp(24px,5vw,48px);background:#fff;border:1px solid #e4e8f0;border-radius:18px;box-shadow:0 12px 36px #18223a12}
  header{border-bottom:1px solid #e7eaf1;padding-bottom:22px;margin-bottom:28px}h1{font-size:28px;margin:0 0 8px}header p,.muted{color:#68738a;margin:0;font-size:14px}
  section{margin:26px 0}h2{font-size:17px;margin:0 0 12px;color:#3345a0}p,li{line-height:1.65;font-size:14px}ul{padding-left:22px;margin:8px 0}blockquote{white-space:pre-wrap;overflow-wrap:anywhere;margin:0;padding:16px 18px;background:#f5f7fb;border-left:3px solid #6978d8;border-radius:6px;font-size:14px;line-height:1.65}
  .empty{color:#68738a;font-style:italic}.policy{margin-top:32px;padding:14px 16px;background:#f1f5ff;border-radius:8px;font-size:13px;line-height:1.6}
  @media print{body{padding:0;background:#fff}.report{max-width:none;border:0;box-shadow:none;padding:0}section{break-inside:avoid}}
</style>
</head>
<body><main class="report">
<header><h1>BriefReady — Evidence-backed project brief</h1><p>Generated from the original client request. Review open decisions before work begins.</p></header>
<section><h2>Original client request</h2><blockquote>${escapeHtml(result.input || 'No request was provided.')}</blockquote></section>
<section><h2>Confirmed details</h2>${list(facts, 'No concrete details were stated.')}</section>
<section><h2>Confirmed deliverables</h2>${list(deliverables, 'No deliverables were explicitly identified.')}</section>
<section><h2>Unclear wording</h2>${list(unclear, 'None detected.')}</section>
<section><h2>Decisions to confirm</h2>${list(questions, 'No open decisions detected.')}</section>
<p class="policy"><strong>Evidence policy:</strong> This report distinguishes details stated in the request from unclear wording and unanswered questions. Missing information is not assumed.</p>
</main></body></html>`
}

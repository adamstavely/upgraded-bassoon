/**
 * Site-wide acronyms. Every page gets these as markdown-it-abbr definitions,
 * so each use renders as <abbr title="..."> with a hover explanation.
 * Add a line here rather than defining acronyms page by page.
 */
export const GLOSSARY: Record<string, string> = {
  SI: 'Superintelligence',
  MCP: 'Model Context Protocol',
  MACH: 'Microservices, API-first, Cloud-native and Headless',
  API: 'Application programming interface',
  APIs: 'Application programming interfaces',
  IAM: 'Identity and access management',
  ICD: 'Intelligence Community Directive',
  ACH: 'Analysis of competing hypotheses',
  ADR: 'Architecture decision record',
  RFC: 'Request for comments',
  SRE: 'Site reliability engineering',
  ML: 'Machine learning',
  ATO: 'Authority to operate',
  DORA: 'DevOps Research and Assessment metrics'
}

export const GLOSSARY_MD = Object.entries(GLOSSARY)
  .map(([k, v]) => `*[${k}]: ${v}`)
  .join('\n')

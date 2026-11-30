import { demoPortraits } from './demoPortraits'
import aiAgentFindingsImage from './resources/enterprise-ai-agent-findings.jpeg'

export type Resource = {
  id: string
  name: string
  kind: string
  size: string
  description: string
  contents?: string
  file?: File
  image?: {
    url: string
    alt: string
    width: number
    height: number
    transcript: string[]
  }
}

export type DemoMoment = {
  time: string
  label: string
  kind: 'solution' | 'question' | 'challenge'
  text: string
}

export type DemoArtifact = {
  title: string
  provider: string
  duration: string
  recordedAt: string
  summary: string
  transcript: string
  moments: DemoMoment[]
}

export type LinkedSource = {
  provider: string
  title: string
  detail: string
}

export type LeadershipStory = {
  challenge: string
  solution: string
  outcome: string
}

export type PresenterTrack = {
  duration: string
  steps: {
    title: string
    cue?: string
    resourceId?: string
    paragraphs: string[]
  }[]
}

export type Contribution = {
  id: string
  title: string
  type: string
  description: string
  implementation?: string
  context?: string
  author: string
  authorPortrait?: string
  date: string
  validation: string
  resources: Resource[]
}

export type UseCase = {
  id: string
  title: string
  summary: string
  category: string
  tags: string[]
  author: string
  authorPortrait?: string
  date: string
  updated: string
  ask: string
  context: string
  technologies: string
  constraints: string
  solution: string
  implementation: string
  outcome: string
  lessons: string
  reusable: string
  resources: Resource[]
  demo?: DemoArtifact
  sources?: LinkedSource[]
  leadershipStory?: LeadershipStory
  presenterTrack?: PresenterTrack
  contributions: Contribution[]
}

const resource = (name: string, kind: string, size: string, description: string, contents: string): Resource => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, kind, size, description, contents,
})

const aiAgentFindings: Resource = {
  id: 'enterprise-ai-agent-findings',
  name: 'enterprise-ai-agent-findings.jpeg',
  kind: 'JPEG',
  size: '124 KB',
  description: 'Enterprise AI agent findings and their potential impact, as captured in the supplied assessment artifact.',
  image: {
    url: aiAgentFindingsImage,
    alt: 'Table of 14 enterprise AI agent findings and their primary risk impacts.',
    width: 1280,
    height: 599,
    transcript: [
      'AI agents missing a description — Cannot calculate intent',
      'Orphan agents (no active owner) — Abandoned execution',
      'Secrets stored as plaintext environment variables — Credential leakage',
      'Agents without prompt-attack guardrails — Prompt injection risk',
      'Weak content moderation safety setting — Toxic or unsafe output',
      'Agents with no authentication enabled — Unauthorized access',
      'AI agents without guardrails (General/AWS) — Unconstrained behavior',
      'Agents with disabled UserInput setting — Unmonitored actions',
      'Agents with unrestricted internet access — Data exfiltration or server-side request forgery (SSRF)',
      'Agents performing write actions without confirmation — Destructive writes',
      'Agents running on unapproved LLM models — Shadow AI or compliance risk',
      'Inactive tools and topics connected — Overprivileged scope',
      'Knowledge base sync warnings — Hallucination or stale data',
      'Maker’s delegated permissions configured — Privilege escalation',
    ],
  },
}

const aiAgentPresenterTrack: PresenterTrack = {
  duration: '3 minutes',
  steps: [
    {
      title: 'Open with the exposed agent',
      paragraphs: [
        'Imagine a support team launches an AI agent for a pilot. The pilot ends, the team moves on, and the public support URL stays live. In this demo, the URL still routes to the agent, anyone can invoke it without signing in, and prompt-attack protections are missing. What can someone on the internet cause this agent to do?',
      ],
    },
    {
      title: 'Reveal the enterprise findings',
      cue: 'Show the findings image. Point out the rows for no authentication, missing prompt-attack guardrails, write actions without confirmation, and orphan agents.',
      resourceId: aiAgentFindings.id,
      paragraphs: [
        'This is the findings artifact from the enterprise assessment. It gives us the controls to check against the pilot. In our scenario, we trace the public route to the deployed agent, then follow its identity to the ticketing connector. It can update support tickets without approval, and the agent has no active owner. We’d propose a Critical rating because a public, unauthenticated request can reach an agent with unapproved write access.',
        'The report also flags plaintext secrets, unrestricted outbound internet access, and delegated maker permissions. Those rows guide the next reviews. We check each deployment for the controls and permissions that actually apply to it.',
      ],
    },
    {
      title: 'Contain the exposure and govern access',
      cue: 'Show the existing AI agent access policy and approval workflow.',
      paragraphs: [
        'First, restrict who can invoke the agent, pause ticket updates, and assign an active owner. If the team still needs the agent, enable prompt-attack protections and give it a dedicated identity with access limited to its approved purpose. Let the ticketing owner approve the write scope, require confirmation before an update, and set a date to review or revoke access. Recheck the route, guardrails, and connector permissions before closing the finding.',
      ],
    },
    {
      title: 'Close with a discovery question',
      paragraphs: [
        'If we assessed your environment today, could you name every agent reachable from the internet, what each one can read or change, and who owns it? We’d start with the public routes and follow them through to the deployed agents, their tools, and their permissions.',
      ],
    },
  ],
}

const aiAgentAccessBlueprint = `# AI Agent Access Policy & Approval Workflow

> Portfolio demo sample.

## Agent profile

| Field | Example |
| --- | --- |
| Agent | Order Assist QA |
| Identity | agent-order-assist-qa |
| Business purpose | Summarize test order issues for the support team |
| Human sponsor | Jordan Lee, Support Operations |
| Backup sponsor | Morgan Patel, Support Operations |
| Environment | Non-production only |
| Review cadence | Every 90 days |
| Access expiry | 30 days after approval |

The agent has its own non-human identity. The sponsor is accountable for its purpose but does not lend the agent their personal credentials or inherited permissions.

## Example policy

**Policy:** Support QA agent — read-only, non-production

- Permit only the registered agent identity and approved runtime.
- Allow read access to the synthetic order-support dataset and test-status API.
- Deny customer production records, write actions, credential stores, and unlisted tools.
- Require a business justification, named sponsor, resource-owner approval, and an expiry date.
- Require security approval for any production, write, export, or elevated-risk request.
- Revoke access when the agent is retired, its sponsor is no longer responsible, or its purpose changes.

## Approval route

1. **Sponsor submits** the agent identity, business purpose, requested resources, actions, environment, and duration.
2. **Identity governance checks** that the identity is unique, linked to an active employee sponsor, and within policy.
3. **Resource owner reviews** each requested application or dataset and approves or rejects its specific scope with a reason.
4. **Security reviews elevated access** when the request includes production data, writes, exports, or sensitive tools.
5. **Provision only approved permissions**, record the decision, and set the expiry and next review date.
6. **Review or revoke** at the scheduled review, on sponsor change, or when the agent is no longer needed.

## Example request and decision

- **Requested:** Read orders-test records and call test-status in the staging environment for 30 days.
- **Business reason:** Help support staff identify recurring issues in synthetic test orders.
- **Sponsor:** Jordan Lee, Support Operations.
- **Dataset owner:** Avery Brooks — approved read-only test data; production data excluded.
- **API owner:** Casey Rivera — approved GET /test-status only; write routes excluded.
- **Security reviewer:** Sam Kim — approved non-production scope; no elevated access requested.
- **Decision:** Approved with the listed limits. Expires after 30 days; review on day 25.

## Audit record to retain

Record the agent identity, sponsor, purpose, requested and approved scopes, each owner's decision and reason, security review where required, provisioned permissions, expiry, review outcome, and revocation date. Never store tokens, passwords, customer records, or other secrets in this sample.
`

const sampleUseCases: UseCase[] = [
  {
    id: 'govern-ai-agent-access',
    title: 'Discover exposed AI agents and govern their access',
    summary: 'Find an internet-facing support agent with missing guardrails, trace what it can change, and bring its access under accountable ownership and approval.',
    category: 'Identity & Access Management',
    tags: ['AI Agents', 'Agent Discovery', 'Internet Exposure', 'IGA', 'Access Policies', 'Approvals'], author: 'Jordan Lee', date: 'Oct 21, 2026', updated: 'Nov 30, 2026',
    ask: 'Security needs to know which agents are reachable from the internet, what they can read or change, and who owns them. In the demo scenario, a retired support pilot remains publicly callable without authentication or prompt-attack guardrails. Its connector can update support tickets without confirmation, and the agent has no active owner.',
    context: 'Enterprise identity governance · Synthetic support-agent scenario with a supplied findings artifact', technologies: 'API gateway, agent platform, ticketing connector, non-human identities, identity governance, approval workflows',
    constraints: 'Use read-only configuration and inventory evidence during discovery. Give each retained agent a dedicated identity and an employee sponsor. Route access requests to the application or data owners and make grants time-bound, reviewable, and revocable.',
    solution: 'Correlate public routes with deployed agents, then verify invocation policy, guardrails, and effective tool permissions. Restrict invocation, pause unapproved writes, and assign an active owner to the exposed agent. Apply prompt-attack protections to retained deployments and use the access policy and approval workflow to scope their tools and data. Record the business justification, require resource-owner approval for grants, and require confirmation for ticket updates.',
    implementation: 'Start with the gateway and agent inventory. Verify that the route reaches the deployed agent, check sign-in and prompt-attack settings, then trace the execution identity to its enabled connectors and approved actions. Recheck the route and permissions after containment. For a retained agent, record its purpose, identity, sponsor, and backup contact. Route access requests to resource owners and elevated requests to Security. Record approved scope and expiry, review grants periodically, reassign ownership when needed, and revoke access at retirement.',
    outcome: 'The demo gives Security a repeatable way to identify exposed agents with consequential permissions, assign a remediation owner, and verify that access and tool controls are enforced after remediation.',
    leadershipStory: {
      challenge: 'A support pilot stays online after the project ends. Anyone can call the agent, it can change support tickets without approval, and nobody is listed as responsible for it.',
      solution: 'Trace the public route to the agent and its ticketing permissions. Restrict who can call it, pause writes, and assign a named owner. Let the teams that own the apps and data approve what it can use and for how long.',
      outcome: 'The demo shows how Security can verify that the exposure was contained and see who owns, approves, and reviews any access the agent keeps.',
    },
    lessons: 'Verify public reachability, authentication, prompt protections, and confirmation for writes individually. The business sponsor owns the agent’s purpose, and application or data owners approve the agent’s own access to their resources.',
    reusable: 'For each agent, record its public route and invocation policy, guardrails, unique identity, sponsor, business purpose, tools and effective permissions, resource owners, approval record, expiry, review date, and retirement owner.',
    resources: [
      aiAgentFindings,
      resource('ai-agent-access-policy-and-approval-workflow.md', 'Markdown', '4 KB', 'Example access policy, owner approval route, sample decision, and audit checklist.', aiAgentAccessBlueprint),
    ],
    presenterTrack: aiAgentPresenterTrack,
    demo: {
      title: 'Assigning an owner to a discovered AI agent',
      provider: 'Zoom meeting',
      duration: '08:42',
      recordedAt: 'Oct 21, 2026',
      summary: 'The SE demonstrates how an unowned AI agent appears in the inventory, how a business sponsor is assigned, and how access requests route to resource owners. Viewers asked how ownership is maintained when a sponsor leaves and whether the agent inherits that person’s permissions. The demo clarifies that the sponsor is accountable for the agent’s purpose; the agent keeps its own identity and access scope.',
      transcript: 'SE: This agent was discovered without a listed owner, so it is flagged for ownership review.\nViewer 1: What happens if the person who owns it leaves the company?\nSE: We flag the sponsor change and require reassignment. The agent has its own identity; it does not inherit the sponsor’s permissions.\nViewer 2: Can the application owner approve only the API scope they manage?\nSE: Yes. Each resource owner approves only their application or data scope, and the grant can expire.',
      moments: [
        { time: '00:38', label: 'Discovered agent', kind: 'solution', text: 'An agent with no accountable owner is marked for review, similar to an orphaned account.' },
        { time: '02:14', label: 'Viewer question', kind: 'question', text: 'What happens if the person who owns the agent leaves the company?' },
        { time: '02:42', label: 'Ownership challenge', kind: 'challenge', text: 'The sponsor must be reassigned; the agent keeps a separate identity and does not inherit the sponsor’s permissions.' },
        { time: '05:16', label: 'Viewer question', kind: 'question', text: 'Can each application owner approve only the scope they manage?' },
        { time: '05:48', label: 'Access approval', kind: 'solution', text: 'Resource owners approve their own scope, with an expiry and review date.' },
      ],
    },
    sources: [
      { provider: 'Microsoft Teams', title: 'AI agent governance evaluation', detail: 'Transcript · 32 min' },
      { provider: 'Zoom', title: 'Agent access and ownership review', detail: 'Transcript · 08:42' },
    ],
    contributions: [],
  },
  {
    id: 'scim-provisioning',
    title: 'Automate identity provisioning with SCIM',
    summary: 'A repeatable pattern for connecting an HR source to a SaaS identity provider and keeping access in sync.',
    category: 'Identity & Access Management',
    tags: ['SCIM', 'Okta', 'Lifecycle'], author: 'Jordan Lee', date: 'Oct 18, 2026', updated: 'Oct 20, 2026',
    ask: 'An 800-person software company needed new hires provisioned automatically and leavers deprovisioned on the same day.',
    context: 'Mid-market technology', technologies: 'Workday, Okta, SCIM 2.0, Slack',
    constraints: 'The HR system remained the source of truth. Existing group assignments needed to stay intact during migration.',
    solution: 'Mapped the HR worker lifecycle to SCIM user and group events, then added a staged rollout with a small pilot group before enabling the full directory.',
    implementation: 'Normalize department and location attributes before mapping. Use an immutable employee ID as the external identifier. Send deactivation as an active=false update and retain the original HR record for audit context.',
    outcome: 'The pilot reduced manual account setup steps and gave the team a consistent checklist for validating joiner, mover, and leaver flows.',
    leadershipStory: {
      challenge: 'New hires needed their work apps ready when they started, and people leaving the company needed to lose access that same day.',
      solution: 'The team set up work accounts to follow changes in HR records, then tested the process with a small group before a wider rollout.',
      outcome: 'In the pilot, the team had fewer manual setup steps and a checklist to verify what happens when someone joins, changes roles, or leaves.',
    },
    lessons: 'Resolve attribute ownership before building mappings. A clear reactivation path is as important as deprovisioning.',
    reusable: 'Start with the included attribute mapping worksheet and run the lifecycle checklist for each pilot group.',
    resources: [resource('scim-mapping-example.csv', 'CSV', '18 KB', 'Synthetic attribute mapping worksheet.', 'source,target,required\nworker_id,externalId,true\nwork_email,userName,true\ndepartment,department,false\nmanager_email,manager.value,false')],
    sources: [
      { provider: 'Google Meet', title: 'SCIM lifecycle evaluation', detail: 'Transcript · 27 min' },
    ],
    contributions: [
      { id: 'c-scim-1', title: 'Add a safe reactivation check', type: 'Workflow improvement', description: 'Before reactivating an account, check that the HR record is still active and that the primary email matches the current worker profile.', implementation: 'Add a preflight lookup by immutable worker ID and stop the reactivation if the HR status is inactive.', context: 'Workday, SCIM 2.0', author: 'Priya Nair', date: 'Oct 20, 2026', validation: 'Tested in demo or development environment', resources: [] },
      { id: 'c-scim-2', title: 'SCIM pagination troubleshooting notes', type: 'Troubleshooting or lesson learned', description: 'If a directory import appears incomplete, verify that the client follows the pagination cursor until the response has no next page.', author: 'Alex Kim', date: 'Oct 19, 2026', validation: 'Proposed', resources: [] },
    ],
  },
  {
    id: 'webhook-replay',
    title: 'Make webhook retries safe to replay',
    summary: 'An idempotency-key pattern that prevents duplicate downstream work when an event delivery needs a retry.',
    category: 'API & Integrations', tags: ['Webhooks', 'REST API', 'Reliability'], author: 'Morgan Ellis', date: 'Oct 16, 2026', updated: 'Oct 18, 2026',
    ask: 'A payments platform needed a clear way to retry delayed webhook events without creating duplicate records.',
    context: 'Fintech · Synthetic integration exercise', technologies: 'REST, HMAC signatures, PostgreSQL',
    constraints: 'Events may arrive more than once and out of order. The receiver must acknowledge quickly and process asynchronously.',
    solution: 'Use the provider event ID as an idempotency key, persist it before processing, and return the original result when the same event is replayed.',
    implementation: 'Validate the signature against the raw request body, write the event ID to a table with a unique constraint, enqueue work, and return a 2xx response. Keep retry handling separate from business logic.',
    outcome: 'The receiving service now has an explicit replay path and a simple way to detect duplicate deliveries during a demo.',
    leadershipStory: {
      challenge: 'When a payment update arrived late, the team needed to send it again without creating a second record for the same update.',
      solution: 'The receiving system remembers the reference number on each update. If the same update comes back, it recognizes it and returns the earlier result.',
      outcome: 'The demo shows how the team can resend an update and see when it has already been received.',
    },
    lessons: 'Document the idempotency window and define what happens if processing fails after the event ID is stored.',
    reusable: 'Use the included request examples to test duplicate delivery and signature failure paths.',
    resources: [resource('webhook-replay.postman_collection.json', 'JSON', '9 KB', 'Synthetic Postman request collection.', '{\n  "info": { "name": "Webhook replay example" },\n  "item": [{ "name": "Replay duplicate event", "request": { "method": "POST", "url": "{{baseUrl}}/events" } }]\n}')],
    contributions: [{ id: 'c-hook-1', title: 'Include signature rotation', type: 'Documentation', description: 'Keep the current and next signing keys available during rotation, and remove the old key after the overlap window closes.', author: 'Taylor Brooks', date: 'Oct 17, 2026', validation: 'Tested in demo or development environment', resources: [] }],
  },
  {
    id: 'csv-normalization',
    title: 'Normalize partner CSV files before import',
    summary: 'A low-friction validation pipeline for inconsistent partner exports, with clear row-level feedback.',
    category: 'Data Transformation', tags: ['CSV', 'ETL', 'Validation'], author: 'Sam Rivera', date: 'Oct 14, 2026', updated: 'Oct 15, 2026',
    ask: 'An operations team received weekly partner exports with different headers, date formats, and blank values.',
    context: 'Business operations · Synthetic sample data', technologies: 'Python, CSV, JSON Schema',
    constraints: 'Operators needed to understand rejected rows without reading application logs.',
    solution: 'Add a normalization step that maps known header aliases, validates each row, and exports a clean file alongside a concise error report.',
    implementation: 'Trim whitespace, normalize headers, parse dates against an explicit format list, and validate required values. Never silently coerce unknown values.',
    outcome: 'The workflow turns partner files into a consistent import shape and gives operators a short list of corrections to make.',
    leadershipStory: {
      challenge: 'Partners sent weekly spreadsheets with different column names, date formats, and missing information. The operations team needed a clear way to spot what had to be fixed.',
      solution: 'The workflow puts familiar formats into a common layout, checks each row, and lists the rows that need attention.',
      outcome: 'Staff get a file they can import and a short list of corrections they can make without digging through system logs.',
    },
    lessons: 'Keep source row numbers in the error report so a rejected record can be found quickly.',
    reusable: 'The sample file contains synthetic records only. Duplicate it and change values to test the validation rules.',
    resources: [resource('partner-export-sample.csv', 'CSV', '4 KB', 'Synthetic example input file.', 'partner_id,customer_name,created_date\nP-001,Example North,2026-09-14\nP-002,Example South,2026-09-15')],
    contributions: [],
  },
  {
    id: 'demo-data-reset',
    title: 'Reset demo data between customer sessions',
    summary: 'A lightweight environment reset checklist for keeping a shared proof-of-concept clean and predictable.',
    category: 'Demo & Proof of Concept', tags: ['Demo', 'Environment', 'Checklist'], author: 'Casey Bennett', date: 'Oct 12, 2026', updated: 'Oct 15, 2026',
    ask: 'An SE team wanted the same proof-of-concept environment to be ready for back-to-back demo sessions.',
    context: 'Enterprise software · Demo account', technologies: 'REST API, seed data, environment variables',
    constraints: 'Reset actions must not affect shared configuration or customer-facing environments.',
    solution: 'Separate the demo tenant from shared configuration, then run a checklist-driven reset that clears only session records and re-seeds synthetic examples.',
    implementation: 'Tag demo-only records with a session namespace. Confirm the tenant ID before each reset, clear only records with that namespace, then run a smoke test against the starting state.',
    outcome: 'The team can restore the demo flow consistently and has a clear preflight checklist to hand off to another SE.',
    leadershipStory: {
      challenge: 'Back-to-back customer demos needed to begin with the same examples, even when the previous session changed the data.',
      solution: 'The team uses a separate demo space and a checklist to clear the previous session’s records and reload sample data. Shared settings and customer systems stay separate.',
      outcome: 'The next presenter can follow the same checklist and verify the demo is ready before the call.',
    },
    lessons: 'Put a visible environment label on every reset screen. Avoid destructive buttons that rely on a remembered account context.',
    reusable: 'Use the preflight checklist before customer sessions and after each reset.',
    resources: [resource('demo-reset-checklist.md', 'MD', '2 KB', 'Checklist for synthetic demo environments.', '# Demo reset checklist\n\n- Confirm the environment label\n- Verify the demo tenant ID\n- Clear only session-scoped records\n- Re-seed synthetic examples\n- Run the preflight smoke test')],
    sources: [
      { provider: 'Zoom', title: 'Synthetic tenant reset walkthrough', detail: 'Transcript · 06:18' },
      { provider: 'Microsoft Teams', title: 'Demo environment readiness', detail: 'Transcript · 24 min' },
    ],
    contributions: [],
  },
  {
    id: 'oauth-troubleshooting',
    title: 'Troubleshoot an OAuth redirect mismatch',
    summary: 'A short checklist to isolate redirect URI, environment, and encoding issues during an OAuth setup.',
    category: 'Troubleshooting', tags: ['OAuth 2.0', 'Redirect URI', 'Debugging'], author: 'Jamie Chen', date: 'Oct 10, 2026', updated: 'Oct 12, 2026',
    ask: 'An integration returned an authorization error even though the client ID and scopes appeared correct.',
    context: 'SaaS integration · Synthetic troubleshooting example', technologies: 'OAuth 2.0, browser network tools',
    constraints: 'The same integration had separate local, preview, and production callback URLs.',
    solution: 'Compare the exact redirect URI sent in the authorization request to the provider allowlist, including scheme, host, path, and encoded characters.',
    implementation: 'Inspect the authorize URL, decode the redirect_uri once, compare it to the configured value, then verify the callback route is available in the active environment.',
    outcome: 'The team narrowed the issue to an outdated preview URL in the provider configuration.',
    leadershipStory: {
      challenge: 'An app couldn’t finish connecting to another service, even though its setup looked right at first.',
      solution: 'The team compared the return address the app requested with the address the sign-in service had approved.',
      outcome: 'The comparison pointed to an outdated address for the preview site, giving the team a specific setting to correct.',
    },
    lessons: 'Avoid copying callback URLs across environments without checking the hostname and trailing slash.',
    reusable: 'Use the included checklist before rotating credentials or changing requested scopes.',
    resources: [resource('oauth-debug-checklist.txt', 'TXT', '1 KB', 'Synthetic quick-check guide.', '1. Inspect the authorization request URL\n2. Decode redirect_uri once\n3. Compare exact scheme, host, and path\n4. Verify the active environment callback route\n5. Retry without changing scopes')],
    contributions: [],
  },
  {
    id: 'usage-report',
    title: 'Build a weekly usage report from an API',
    summary: 'A paginated API-to-CSV workflow that creates a compact weekly adoption snapshot for a demo team.',
    category: 'Reporting & Analytics', tags: ['REST API', 'Pagination', 'CSV'], author: 'Riley Foster', date: 'Oct 8, 2026', updated: 'Oct 11, 2026',
    ask: 'A platform team wanted a weekly summary of active workspaces and feature usage without manual spreadsheet cleanup.',
    context: 'Developer tools · Synthetic reporting scenario', technologies: 'REST API, Python, CSV',
    constraints: 'The report should stay within API rate limits and avoid exposing personal-level activity.',
    solution: 'Fetch workspace-level usage records with cursor pagination, aggregate them by week, and export a synthetic-friendly CSV summary.',
    implementation: 'Read the next-page cursor, apply a bounded retry with backoff for rate limits, and aggregate only the fields needed for the report.',
    outcome: 'The demo team now has a repeatable summary file and a clear record of the reporting window.',
    leadershipStory: {
      challenge: 'The platform team needed a weekly view of which workspaces were active and which features they used, without cleaning up spreadsheets by hand.',
      solution: 'The process collects activity totals by workspace and combines them into one weekly report. It leaves out individual activity.',
      outcome: 'The team can produce the same summary each week and see exactly which dates it covers.',
    },
    lessons: 'Store the report window with the output and keep the API token out of scripts checked into source control.',
    reusable: 'Use the sample response fixture to test pagination without a live API.',
    resources: [resource('usage-report-response.json', 'JSON', '6 KB', 'Synthetic API response fixture.', '{\n  "data": [{ "workspace": "Example Alpha", "activeUsers": 12, "week": "2026-W40" }],\n  "nextCursor": null\n}')],
    contributions: [],
  },
]

export const initialUseCases = sampleUseCases.map((item) => ({
  ...item,
  authorPortrait: demoPortraits[item.author],
  contributions: item.contributions.map((contribution) => ({
    ...contribution,
    authorPortrait: demoPortraits[contribution.author],
  })),
}))

export const categories = [
  'All categories', 'Identity & Access Management', 'API & Integrations', 'Workflow Automation',
  'Demo & Proof of Concept', 'Data Transformation', 'Troubleshooting', 'Reporting & Analytics', 'Other',
]

export const contributionTypes = [
  'Alternative implementation', 'New integration', 'Script or code improvement', 'Workflow improvement',
  'Documentation', 'Troubleshooting or lesson learned', 'Demo or example', 'Other',
]

export const validationStatuses = [
  'Proposed', 'Tested in demo or development environment', 'Validated in a customer environment', 'Deployed in production',
]

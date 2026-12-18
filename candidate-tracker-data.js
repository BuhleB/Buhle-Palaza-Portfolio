/* Cohort Manager: content. Edit this file only; the page renders from it.
   Publish only completed work and real evidence. Empty lists render as "nothing published yet". */
window.CT_DATA = {
  phases: [
    { name: 'Requirements analysis', status: 'complete', artefacts: [
      { title: 'Software Requirements Specification', type: 'PDF', href: 'evidence/candidate-tracker/cohort-manager-srs.pdf' },
      { title: 'Clarification requests and decision log', type: 'PDF, 6 pages', href: 'evidence/candidate-tracker/cohort-manager-clarification-log.pdf' }
    ] },
    { name: 'Test planning', status: 'complete', artefacts: [
      { title: 'Software Test Plan', type: 'PDF, 12 pages', href: 'evidence/candidate-tracker/cohort-manager-test-plan.pdf' }
    ] },
    { name: 'Test analysis and design', status: 'in-progress', artefacts: [
      { title: 'Requirements traceability matrix', type: 'Excel, 57 of 142 requirements analysed', href: 'evidence/candidate-tracker/cohort-manager-traceability-matrix.xlsx' },
      { title: 'Evidence submission state models', type: 'PDF, 6 pages', href: 'evidence/candidate-tracker/cohort-manager-evidence-submission-state-models.pdf' }
    ] },
    { name: 'Test implementation', status: 'upcoming' },
    { name: 'Manual testing', status: 'upcoming' },
    { name: 'Test automation', status: 'upcoming' },
    { name: 'Confirmation and regression testing', status: 'upcoming' },
    { name: 'Test completion', status: 'upcoming' }
  ],

  /* Actual counts only. Set a number to null to show "–" (not yet known). */
  metrics: {
    testCasesDesigned: 0,
    testsExecuted: 0,
    passed: 0,
    failed: 0,
    blocked: 0,
    defectsRecorded: 0,
    automatedTests: 0
  },

  /* Areas follow the specification (SRS v1.1). Statuses stay 'not-started' until test cases exist.
     status: 'not-started' | 'in-progress' | 'complete'
     Optional per area: requirements, testCases, executed, passed, failed, defects (numbers). */
  coverage: [
    { area: 'Accounts and access', status: 'not-started', requirements: 13 },
    { area: 'Learning setup', status: 'not-started', requirements: 23 },
    { area: 'Evidence and submission', status: 'not-started', requirements: 15 },
    { area: 'Review and progress', status: 'not-started', requirements: 20 },
    { area: 'Governance', status: 'not-started', requirements: 11 },
    { area: 'Account lifecycle and onboarding', status: 'not-started', requirements: 13 },
    { area: 'Team credit, history and dashboards', status: 'not-started', requirements: 24 },
    { area: 'Non-functional requirements', status: 'not-started', requirements: 23 }
  ],

  /* Roadmap phases: status 'upcoming' | 'in-progress' | 'complete'. Add artefacts: [{ title, type, href }]
     to a phase to show a "View ..." link on its row. Items without an href show as plain text. */

  /* Newest first. Fields: id, date (YYYY-MM-DD), phase, title, objective, approach,
     completed[], findings[], decisions[], blocks[], next[]
     Block types: text, table, stats, testcases, code, results, defects, images, links */
  journal: [
    {
      id: 'test-analysis-checkpoint',
      date: '2026-12-14',
      phase: 'Test analysis and design',
      title: 'Turning the requirements into test conditions',
      objective: 'Break the requirements into conditions that can each be checked, find where the specification is silent or contradicts itself, and model the lifecycles that need state-based tests.',
      approach: 'I worked through the requirements in dependency order: the 36 setup requirements first, because every other test depends on accounts and learning setup, then evidence and submission, which carries the most risk. For each requirement I wrote conditions that state an observable result, chose a design technique and set a priority against the risk register. Where the specification does not fix an expected result, the condition records the question instead of guessing.',
      completed: [
        'Analysed 57 of 142 requirements and wrote 192 test conditions in the traceability matrix.',
        'Raised 30 clarification requests, each with a proposed reading, in a decision log.',
        'Built a decision table of administrator-only functions by actor.',
        'Modelled evidence submission as two linked state models, one for each uploaded file and one for each submission attempt, with 13 invalid transitions mapped to conditions.',
        'Applied a priority rule: a condition is top priority only when its requirement sits under a risk scoring 6 or higher and failure would cause unauthorised access, data loss, an irreversible state or a blocked core path. 91 of 192 conditions meet it, and each records its risk.'
      ],
      findings: [
        'The specification does not say whether approving a submission stops further submissions. An earlier delivery checklist said it does. I raised it as a clarification request, not a defect.',
        'Eligible is used across many requirements without a definition. More than fifty conditions depend on it.',
        'One file limit is stated two ways: five files per submission in one requirement and per attempt in another.',
        'Uploads that expire or are abandoned have no stated duration, so the cleanup requirements cannot be tested exactly yet.',
        'The specification calls one account state both disabled and deactivated.'
      ],
      decisions: [
        'A condition that depends on an unresolved question records the ambiguity and asserts no expected result.',
        'Each uploaded file and each submission attempt has its own lifecycle, because an attempt can hold several files plus links.',
        'Exact timing boundaries, such as code expiry, are not measured by stopwatch. They need controllable timing or evidence from the implementation.'
      ],
      blocks: [
        { type: 'stats', title: 'Where the analysis stands', items: [
          { label: 'Requirements analysed (of 142)', value: 57 },
          { label: 'Test conditions', value: 192 },
          { label: 'Clarification requests', value: 30 },
          { label: 'Top-priority conditions', value: 91 }
        ] },
        { type: 'links', title: 'Documents from this work', items: [
          { title: 'Clarification requests and decision log (PDF)', href: 'evidence/candidate-tracker/cohort-manager-clarification-log.pdf' },
          { title: 'Requirements traceability matrix (Excel, 57 of 142 requirements analysed)', href: 'evidence/candidate-tracker/cohort-manager-traceability-matrix.xlsx' },
          { title: 'Evidence submission state models (PDF)', href: 'evidence/candidate-tracker/cohort-manager-evidence-submission-state-models.pdf' }
        ] }
      ],
      next: [
        'Decide the clarification requests that block the most conditions, starting with the meaning of eligible.',
        'Analyse the remaining 85 requirements: review and progress, governance, account lifecycle and onboarding, team credit and the other non-functional requirements.',
        'Draft the remaining state models: review and approval, archive and team roster freeze.',
        'Design test cases for the setup requirements once their questions are decided.'
      ]
    },
    {
      id: 'requirements-matrix',
      date: '2026-12-06',
      phase: 'Test analysis and design',
      title: 'Building the traceability matrix, starting with the setup requirements',
      objective: 'Map each requirement to test conditions that can be observed, starting with the requirements that every later test depends on.',
      approach: 'I built a traceability matrix with one row per requirement, then worked through the 36 setup requirements (accounts and access, and learning setup) in one batch. Each test condition describes an outcome I can observe, not "handled according to the requirement".',
      completed: [
        'Built the matrix for all 142 requirements, with one row each and a status that starts at "Not analysed".',
        'Analysed the 36 setup requirements and wrote test conditions for each of them.',
        'Chose a design technique and a priority for every condition.'
      ],
      findings: [
        'Every test condition traces back to a requirement and carries a design technique and a priority.',
        'The five Administrator-only functions share one decision table of four conditions, so the same checks are not written five times.'
      ],
      decisions: [
        'A requirement counts as Verified only when every mapped test case has passed with evidence. Designing or running a test on its own never makes it Verified.',
        'The matrix is the single source for coverage: every result is recorded against a requirement.'
      ],
      blocks: [
        { type: 'stats', title: 'Where the analysis stands', items: [
          { label: 'Requirements in matrix', value: 142 },
          { label: 'Setup requirements analysed', value: 36 }
        ] }
      ]
    },
    {
      id: 'requirements-review',
      date: '2026-12-05',
      phase: 'Requirements analysis',
      title: 'Reviewing the requirements and planning the test approach',
      objective: 'Establish the test basis from the requirements specification and decide how the application will be tested.',
      approach: 'I read the whole specification as the test basis, ranked the risks, and wrote a test plan that sets out scope, test design techniques and what evidence each requirement needs.',
      completed: [
        'Reviewed all 142 requirements in the specification: 119 functional and 23 non-functional.',
        'Ranked 23 product and test risks by likelihood and impact. 21 are rated High and 2 Medium.',
        'Sorted the 23 non-functional requirements by how they can be verified: 8 from the browser alone, 13 needing evidence beyond the browser (source, database or hosting records), and 2 conditional.',
        'Wrote the test plan (12 pages), including boundary values for every stated limit.'
      ],
      findings: [
        'The 21 High risks decide what is tested first.',
        'Every result is recorded against a build identifier, so each run can be traced to the version it tested.'
      ],
      decisions: [
        'Manual testing first. A test is only automated with Playwright after two identical manual runs.',
        'Results without a confirmed build identifier are not counted as coverage.',
        'No load or fault testing on the hosted environment without a recorded decision to proceed, because it uses Production configuration.'
      ],
      blocks: [
        { type: 'stats', title: 'Requirements and risks', items: [
          { label: 'Requirements reviewed', value: 142 },
          { label: 'Risks ranked', value: 23 },
          { label: 'High risks', value: 21 },
          { label: 'Test plan pages', value: 12 }
        ] }
      ]
    }
  ],

};

/* Candidate Progress Tracker: content. Edit this file only; the page renders from it.
   Publish only completed work and real evidence. Empty lists render as "nothing published yet". */
window.CT_DATA = {
  phases: [
    { name: 'Requirements analysis', status: 'complete', artefacts: [
      { title: 'Software Requirements Specification v1.1', type: 'PDF', href: 'evidence/candidate-tracker/candidate-tracker-srs-v1.1.pdf' }
    ] },
    { name: 'Test planning', status: 'complete', artefacts: [
      { title: 'Software Test Plan v0.5', type: 'PDF', href: 'evidence/candidate-tracker/candidate-tracker-test-plan-v0.5.pdf' }
    ] },
    { name: 'Test analysis and design', status: 'in-progress' },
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

  /* Provisional until requirements analysis is complete.
     status: 'not-started' | 'in-progress' | 'complete'
     Optional per area: requirements, testCases, executed, passed, failed, defects (numbers). */
  coverage: [
    { area: 'Authentication and account management', status: 'not-started' },
    { area: 'Role-based access', status: 'not-started' },
    { area: 'Evidence and document upload', status: 'not-started' },
    { area: 'Submission review and approval', status: 'not-started' },
    { area: 'Candidate dashboard and progress', status: 'not-started' },
    { area: 'Cross-role workflows', status: 'not-started' }
  ],

  /* Roadmap phases: status 'upcoming' | 'in-progress' | 'complete'. Add artefacts: [{ title, type, href }]
     to a phase to show a "View ..." link on its row. Items without an href show as plain text. */

  /* Newest first. Fields: id, date (YYYY-MM-DD), phase, title, objective, approach,
     completed[], findings[], decisions[], blocks[], next[]
     Block types: text, table, stats, testcases, code, results, defects, images, links */
  journal: [
    {
      id: 'requirements-matrix',
      date: '2026-12-06',
      phase: 'Test analysis and design',
      title: 'Building the traceability matrix, starting with the setup requirements',
      objective: 'Map each requirement to test conditions that can be observed, starting with the requirements that every later test depends on.',
      approach: 'I built a traceability matrix with one row per requirement, then worked through the 36 setup requirements (accounts and access, and learning setup) in one batch. Each test condition describes an outcome I can observe, not "handled according to the requirement".',
      completed: [
        'Built the matrix for all 142 requirements, with one row each and a status that starts at "Not analysed".',
        'Analysed the 36 setup requirements and wrote 101 test conditions for them.',
        'Chose a design technique for each condition: 51 equivalence partitioning, 23 state transition, 15 decision table, 10 boundary value analysis and 2 evidence review.',
        'Set priorities: 66 conditions are TP1 and 35 are TP2.'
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
          { label: 'Analysed so far', value: 36 },
          { label: 'Not yet analysed', value: 106 },
          { label: 'Test conditions', value: 101 }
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
        'Sorted the 23 non-functional requirements by who can supply the evidence: 8 I can verify alone, 13 need evidence from the environment owner, and 2 are conditional.',
        'Wrote the test plan (33 pages), including boundary values for every stated limit.'
      ],
      findings: [
        'The 21 High risks decide what is tested first.',
        'Every result is recorded against a build identifier, so each run can be traced to the version it tested.'
      ],
      decisions: [
        'Manual testing first. A test is only automated with Playwright after two identical manual runs.',
        'Results without a confirmed build identifier are not counted as coverage.',
        'No load or fault testing on the hosted environment without approval, because it uses Production configuration.'
      ],
      blocks: [
        { type: 'stats', title: 'Requirements and risks', items: [
          { label: 'Requirements reviewed', value: 142 },
          { label: 'Risks ranked', value: 23 },
          { label: 'High risks', value: 21 },
          { label: 'Test plan pages', value: 33 }
        ] }
      ]
    }
  ],

};

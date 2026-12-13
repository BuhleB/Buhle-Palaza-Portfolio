/* Renders the Candidate Progress Tracker case study from window.CT_DATA. */
(function () {
  var D = window.CT_DATA;
  if (!D) return;

  var PHASE_STATUS = { 'in-progress': 'In progress', upcoming: 'Upcoming', complete: 'Complete' };
  var COV_STATUS = { 'not-started': 'Not started', 'in-progress': 'In progress', complete: 'Complete' };
  var ARTEFACT_GROUPS = [
    ['requirements-analysis', 'Requirements analysis'], ['test-planning', 'Test planning'],
    ['test-design', 'Test design and traceability'], ['manual-testing', 'Manual testing'],
    ['exploratory-testing', 'Exploratory testing'], ['defect-investigation', 'Defect investigation'],
    ['api-testing', 'API testing'], ['test-automation', 'Test automation'],
    ['regression-testing', 'Regression testing'], ['test-completion', 'Test completion']
  ];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function add(parent) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) parent.appendChild(arguments[i]); return parent; }
  function num(v) { return typeof v === 'number' && isFinite(v) ? String(v) : '–'; }
  function safeHref(h) { return typeof h === 'string' && /^(https?:\/\/|[\w./#-]+$)/.test(h) ? h : null; }
  function linkIcon() {
    var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'ct-link-icon'); svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    ['M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.7 1.7', 'M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.7-1.7'].forEach(function (d) {
      var path = document.createElementNS(NS, 'path'); path.setAttribute('d', d); svg.appendChild(path);
    });
    return svg;
  }
  function link(text, href) {
    var h = safeHref(href);
    if (!h) return el('span', null, text);
    var a = el('a', null, text); a.href = h;
    if (/^https?:/.test(h)) { a.rel = 'noopener'; a.target = '_blank'; }
    if (/\.pdf$/i.test(h)) a.appendChild(linkIcon());
    return a;
  }
  function list(items, cls) {
    var ul = el('ul', cls);
    (items || []).forEach(function (t) { add(ul, el('li', null, t)); });
    return ul;
  }
  function section(parent, title, id) {
    var s = el('section', 'cs-sub quick-section'); if (id) s.id = id;
    add(s, el('h2', null, title)); add(parent, s); return s;
  }
  function table(headers, rows, caption) {
    var wrap = el('div', 'table-scroll'), t = el('table', 'audit-table');
    if (caption) add(t, el('caption', 'sr-only', caption));
    var tr = el('tr'); headers.forEach(function (h) { var th = el('th', null, h); th.scope = 'col'; add(tr, th); });
    add(t, add(el('thead'), tr));
    var tb = el('tbody');
    rows.forEach(function (r) { var row = el('tr'); r.forEach(function (c) { add(row, el('td', null, c == null || c === '' ? '–' : String(c))); }); add(tb, row); });
    add(t, tb); return add(wrap, t);
  }

  /* ---------- Roadmap ---------- */
  function renderRoadmap(host) {
    var s = section(host, 'Testing roadmap', 'roadmap'), ol = el('ol', 'steps');
    D.phases.forEach(function (p, i) {
      var li = el('li', 'step' + (p.status === 'in-progress' ? ' is-current' : p.status === 'complete' ? ' is-done' : ''));
      var n = el('span', 'step-n', String(i + 1)); n.setAttribute('aria-hidden', 'true');
      var st = el('span', 'status ' + (p.status === 'in-progress' ? 'status-live' : p.status === 'complete' ? 'status-done' : 'status-todo'), PHASE_STATUS[p.status] || 'Upcoming');
      var body = add(el('div', 'step-body'), el('h3', null, p.name));
      if (p.artefacts && p.artefacts.length) {
        var ul = el('ul', 'ct-step-links');
        p.artefacts.forEach(function (a) {
          var li2 = el('li'); add(li2, link('View ' + a.title, a.href));
          if (a.type) add(li2, el('span', 'ct-art-type', ' · ' + a.type));
          add(ul, li2);
        });
        add(body, ul);
      }
      add(li, n, body, st); add(ol, li);
    });
    add(s, ol);
  }

  /* ---------- Metrics ---------- */
  function renderMetrics(host) {
    var m = D.metrics || {};
    if (!(m.testsExecuted > 0 || m.testCasesDesigned > 0)) return;
    var s = section(host, 'Testing progress', 'progress'), g = el('dl', 'ct-metrics');
    [['Test cases designed', 'testCasesDesigned'], ['Tests executed', 'testsExecuted'], ['Passed', 'passed'],
     ['Failed', 'failed'], ['Blocked', 'blocked'], ['Defects recorded', 'defectsRecorded'], ['Automated tests', 'automatedTests']
    ].forEach(function (x) {
      var d = el('div', 'ct-metric'); add(d, el('dt', null, x[0]), el('dd', null, num(m[x[1]]))); add(g, d);
    });
    add(s, g);
    var note = (m.testsExecuted > 0)
      ? 'Counts are taken from the execution log.'
      : 'Counts update as testing is completed. No tests have been executed yet.';
    add(s, el('p', 'ct-note', note));
  }

  /* ---------- Next steps ---------- */
  function renderNext(host) {
    var s = section(host, 'Next steps', 'next');
    add(s, list(D.nextSteps, 'ct-bullets'));
  }

  /* ---------- Journal ---------- */
  var BLOCKS = {
    text: function (b) { return el('p', null, b.text); },
    table: function (b) { return add(el('div', 'ct-block'), b.title && el('h4', null, b.title), table(b.headers || [], b.rows || [], b.title)); },
    stats: function (b) {
      var g = el('dl', 'ct-metrics ct-metrics-sm');
      (b.items || []).forEach(function (x) { add(g, add(el('div', 'ct-metric'), el('dt', null, x.label), el('dd', null, num(x.value)))); });
      return add(el('div', 'ct-block'), b.title && el('h4', null, b.title), g);
    },
    testcases: function (b) {
      return add(el('div', 'ct-block'), el('h4', null, b.title || 'Test case preview'),
        table(['ID', 'Title', 'Technique', 'Priority', 'Traces to'], (b.cases || []).map(function (c) { return [c.id, c.title, c.technique, c.priority, c.requirement]; }), 'Test case preview'));
    },
    code: function (b) {
      var pre = el('pre', 'ct-code'), c = el('code', null, b.code || ''); add(pre, c);
      return add(el('div', 'ct-block'), el('h4', null, b.title || 'Source code'), b.file && el('p', 'ct-note', b.file), pre);
    },
    results: function (b) {
      return add(el('div', 'ct-block'), el('h4', null, b.title || 'Execution results'),
        table(['Test', 'Result', 'Notes'], (b.rows || []).map(function (r) { return [r.test, r.result, r.notes]; }), 'Execution results'),
        b.report && add(el('p', 'ct-note'), link('View report', b.report)));
    },
    defects: function (b) {
      return add(el('div', 'ct-block'), el('h4', null, b.title || 'Associated defects'),
        table(['ID', 'Title', 'Severity', 'Status'], (b.items || []).map(function (d) { return [d.id, d.title, d.severity, d.status]; }), 'Associated defects'));
    },
    images: function (b) {
      var g = el('div', 'ct-shots');
      (b.items || []).forEach(function (i) {
        if (!safeHref(i.src)) return;
        var f = el('figure'), img = el('img'); img.src = i.src; img.alt = i.alt || ''; img.loading = 'lazy';
        add(f, img, i.caption && el('figcaption', null, i.caption)); add(g, f);
      });
      return add(el('div', 'ct-block'), el('h4', null, b.title || 'Screenshots'), g);
    },
    links: function (b) {
      var ul = el('ul', 'ct-bullets');
      (b.items || []).forEach(function (i) { if (safeHref(i.href)) add(ul, add(el('li'), link(i.title, i.href))); });
      return ul.children.length ? add(el('div', 'ct-block'), el('h4', null, b.title || 'Supporting artefacts'), ul) : null;
    }
  };

  function field(parent, label, content) {
    if (!content) return;
    var d = el('div', 'ct-field'); add(d, el('h4', null, label), content); add(parent, d);
  }
  function renderEntry(e, isOpen) {
    var li = el('li', 'ct-entry'); if (e.id) li.id = e.id;
    var det = el('details', 'ct-entry-details'); if (isOpen) det.open = true;
    var sum = el('summary', 'ct-entry-summary');
    var meta = el('div', 'ct-entry-meta');
    add(meta, el('span', 'log-tag', e.date || ''), e.phase && el('span', 'pill', e.phase));
    add(sum, meta, add(el('div', 'ct-entry-head'), el('h3', null, e.title), el('span', 'ct-entry-toggle', '')));
    var body = el('div', 'ct-entry-body');
    field(body, 'Objective', e.objective && el('p', null, e.objective));
    field(body, 'Approach', e.approach && el('p', null, e.approach));
    field(body, 'Work completed', e.completed && e.completed.length ? list(e.completed, 'ct-bullets') : null);
    field(body, 'Findings', e.findings && e.findings.length ? list(e.findings, 'ct-bullets') : null);
    field(body, 'Technical decisions', e.decisions && e.decisions.length ? list(e.decisions, 'ct-bullets') : null);
    (e.blocks || []).forEach(function (b) { var f = BLOCKS[b.type]; if (f) add(body, f(b)); });
    field(body, 'Next steps', e.next && e.next.length ? list(e.next, 'ct-bullets') : null);
    return add(li, add(det, sum, body));
  }
  function renderJournal(host) {
    var s = section(host, 'Work journal', 'log');
    if (!D.journal.length) {
      add(s, el('p', null, 'The formal staging test cycle has not started. Entries, findings and evidence will be added here as each activity is completed.'));
      return;
    }
    var ol = el('ol', 'ct-journal');
    D.journal.forEach(function (e, i) { add(ol, renderEntry(e, i === 0)); });
    add(s, ol);
  }

  /* ---------- Coverage ---------- */
  function renderCoverage(host) {
    if (!(D.coverage || []).some(function (c) { return c.status !== 'not-started'; })) return;
    var s = section(host, 'Functional coverage', 'coverage');
    add(s, el('p', null, 'Provisional scope. It will be confirmed when requirements analysis is complete.'));
    var rows = D.coverage.map(function (c) {
      return [c.area, COV_STATUS[c.status] || 'Not started', num(c.requirements), num(c.testCases), num(c.executed), c.passed == null && c.failed == null ? '–' : num(c.passed) + ' / ' + num(c.failed), num(c.defects)];
    });
    add(s, table(['Application area', 'Status', 'Requirements', 'Test cases', 'Executed', 'Passed / failed', 'Defects'], rows, 'Functional coverage by application area'));
  }

  var host = document.getElementById('ct-root');
  if (!host) return;
  host.textContent = '';
  renderRoadmap(host); renderMetrics(host); renderJournal(host); renderCoverage(host);
})();

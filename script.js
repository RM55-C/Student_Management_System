// ── DATA ─────────────────────────────────────────────────
const STUDENTS = {
  'rm0118@srmist.edu.in': { password: 'rm1234', name: 'Rijuta' },
  'sb8671@srmist.edu.in': { password: 'sb1234', name: 'Shayantan' },
  'tm8510@srmist.edu.in': { password: 'tm1234', name: 'Taher' },
  'pp6783@srmist.edu.in': { password: 'pp1234', name: 'Pritam' }
};

const FACULTIES = {
  'F001': { key: 'ACCA2024', subject: 'ACCA' },
  'F002': { key: 'CHEM2024', subject: 'CHEM' },
  'F003': { key: 'PHE2024',  subject: 'PHE'  },
  'F004': { key: 'CHIN2024', subject: 'CHIN' },
  'F005': { key: 'ME2024',   subject: 'ME'   },
  'F006': { key: 'ICB2024',  subject: 'ICB'  },
  'F007': { key: 'OODP2024', subject: 'OODP' },
  'F008': { key: 'NSO2024',  subject: 'NSO'  }
};

// Subject meta: fullName, type (FT/CT), hasA3, max
const THEORY_META = {
  ACCA: { full: 'Advanced Calculus',        testType: 'FT', hasA3: true,  maxMarks: 60 },
  ICB:  { full: 'Computational Biology',    testType: 'FT', hasA3: true,  maxMarks: 60 },
  CHIN: { full: 'Chinese Language',         testType: 'FT', hasA3: true,  maxMarks: 60 },
  OODP: { full: 'Object Oriented Design',   testType: 'FT', hasA3: true,  maxMarks: 60 },
  CHEM: { full: 'Chemistry',                testType: 'CT', hasA3: false, maxMarks: 55 },
  PHE:  { full: 'Philosophy',               testType: 'CT', hasA3: false, maxMarks: 55 }
};

const PRACTICAL_META = {
  CHEM: { full: 'Chemistry Lab',     max: 25 },
  PHE:  { full: 'Philosophy Lab',    max: 25 },
  ME:   { full: 'Mechanical Lab',    max: 50 },
  NSO:  { full: 'NSO Activity',      max: 50 }
};

// Marks storage — mutated by faculty save
const MARKS = {
  'rm0118@srmist.edu.in': {
    theory: {
      ACCA: { a1:4, a2:4, a3:4, t1:12, t2:11, t3:12 },
      ICB:  { a1:4, a2:3, a3:4, t1:11, t2:12, t3:12 },
      CHIN: { a1:4, a2:4, a3:4, t1:12, t2:12, t3:11 },
      OODP: { a1:0, a2:0, a3:0, t1:0,  t2:0,  t3:0  },
      CHEM: { a1:4, a2:4,       t1:12, t2:12, t3:11 },
      PHE:  { a1:4, a2:3,       t1:11, t2:12, t3:11 }
    },
    practical: {
      CHEM: { p1:13, p2:12 },
      PHE:  { p1:13, p2:12 },
      ME:   { p1:12, p2:11, p3:12, p4:11 },
      NSO:  { p1:12, p2:12, p3:11, p4:12 }
    }
  },
  'sb8671@srmist.edu.in': {
    theory: {
      ACCA: { a1:3, a2:4, a3:3, t1:11, t2:10, t3:11 },
      ICB:  { a1:4, a2:4, a3:3, t1:12, t2:11, t3:10 },
      CHIN: { a1:4, a2:3, a3:4, t1:10, t2:11, t3:12 },
      OODP: { a1:0, a2:0, a3:0, t1:0,  t2:0,  t3:0  },
      CHEM: { a1:3, a2:4,       t1:11, t2:10, t3:12 },
      PHE:  { a1:4, a2:4,       t1:12, t2:11, t3:10 }
    },
    practical: {
      CHEM: { p1:12, p2:11 },
      PHE:  { p1:14, p2:11 },
      ME:   { p1:11, p2:12, p3:11, p4:10 },
      NSO:  { p1:13, p2:11, p3:12, p4:11 }
    }
  },
  'tm8510@srmist.edu.in': {
    theory: {
      ACCA: { a1:4, a2:3, a3:4, t1:10, t2:11, t3:10 },
      ICB:  { a1:3, a2:3, a3:4, t1:10, t2:11, t3:11 },
      CHIN: { a1:3, a2:4, a3:3, t1:11, t2:10, t3:11 },
      OODP: { a1:0, a2:0, a3:0, t1:0,  t2:0,  t3:0  },
      CHEM: { a1:4, a2:3,       t1:10, t2:11, t3:10 },
      PHE:  { a1:3, a2:4,       t1:11, t2:10, t3:11 }
    },
    practical: {
      CHEM: { p1:12, p2:10 },
      PHE:  { p1:11, p2:12 },
      ME:   { p1:10, p2:11, p3:12, p4:11 },
      NSO:  { p1:11, p2:12, p3:10, p4:11 }
    }
  },
  'pp6783@srmist.edu.in': {
    theory: {
      ACCA: { a1:4, a2:4, a3:3, t1:12, t2:12, t3:10 },
      ICB:  { a1:4, a2:4, a3:4, t1:12, t2:12, t3:11 },
      CHIN: { a1:3, a2:3, a3:4, t1:11, t2:12, t3:12 },
      OODP: { a1:0, a2:0, a3:0, t1:0,  t2:0,  t3:0  },
      CHEM: { a1:4, a2:4,       t1:11, t2:12, t3:12 },
      PHE:  { a1:4, a2:3,       t1:12, t2:11, t3:12 }
    },
    practical: {
      CHEM: { p1:14, p2:11 },
      PHE:  { p1:12, p2:13 },
      ME:   { p1:12, p2:13, p3:11, p4:12 },
      NSO:  { p1:12, p2:11, p3:13, p4:12 }
    }
  }
};

// ── SESSION STATE ─────────────────────────────────────────
let currentRole = null;   // 'student' | 'faculty'
let currentUser = null;   // email string or faculty ID
let currentFaculty = null;
let editingStudent = null;

// ── GRADE LOGIC ───────────────────────────────────────────
function getGrade(pct) {
  if (pct >= 91) return { g: 'O',  cls: 'grade-O',  label: 'Outstanding' };
  if (pct >= 81) return { g: 'A+', cls: 'grade-Ap', label: 'Excellent' };
  if (pct >= 71) return { g: 'A',  cls: 'grade-A',  label: 'Very Good' };
  if (pct >= 61) return { g: 'B+', cls: 'grade-Bp', label: 'Good' };
  if (pct >= 50) return { g: 'B',  cls: 'grade-B',  label: 'Average' };
  return             { g: 'F',  cls: 'grade-F',  label: 'Fail' };
}

function pct(got, max) { return max ? ((got / max) * 100).toFixed(1) : '0.0'; }

function theoryTotal(m, subj) {
  const meta = THEORY_META[subj];
  const internals = m.a1 + m.a2 + (meta.hasA3 ? (m.a3 || 0) : 0);
  const tests = m.t1 + m.t2 + m.t3;
  return internals + tests;
}

function practicalTotal(p, subj) {
  return Object.values(p).reduce((s, v) => s + v, 0);
}

// Need marks for A+ (81%) and O (91%)
function needFor(total, max) {
  const needAp = Math.max(0, Math.ceil(0.81 * max) - total);
  const needO  = Math.max(0, Math.ceil(0.91 * max) - total);
  return { needAp, needO };
}

// ── AUTH ──────────────────────────────────────────────────
let loginRole = 'student';

function setLoginRole(role) {
  loginRole = role;
  document.getElementById('seg-student').classList.toggle('active', role === 'student');
  document.getElementById('seg-faculty').classList.toggle('active', role === 'faculty');
  document.getElementById('student-form-block').classList.toggle('active', role === 'student');
  document.getElementById('faculty-form-block').classList.toggle('active', role === 'faculty');
  document.getElementById('stu-err').textContent = '';
  document.getElementById('fac-err').textContent = '';
}

function doStudentLogin() {
  const id   = document.getElementById('stu-id-input').value.trim();
  const pass = document.getElementById('stu-pass-input').value;
  const stu  = STUDENTS[id];
  if (!stu || stu.password !== pass) {
    document.getElementById('stu-err').textContent = '✗ Invalid Student ID or password.';
    return;
  }
  currentRole = 'student';
  currentUser = id;
  bootStudentApp(id, stu.name);
}

function doFacultyLogin() {
  const id  = document.getElementById('fac-id-input').value.trim().toUpperCase();
  const key = document.getElementById('fac-key-input').value.trim();
  const fac = FACULTIES[id];
  if (!fac || fac.key !== key) {
    document.getElementById('fac-err').textContent = '✗ Invalid Faculty ID or key.';
    return;
  }
  currentRole    = 'faculty';
  currentUser    = id;
  currentFaculty = fac;
  bootFacultyApp(id, fac);
}

function doLogout() {
  currentRole = currentUser = currentFaculty = editingStudent = null;
  // Clear inputs
  ['stu-id-input','stu-pass-input','fac-id-input','fac-key-input','search-stu-input'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('stu-err').textContent = '';
  document.getElementById('fac-err').textContent = '';
  document.getElementById('edit-section').classList.add('hidden');
  setPage('login-page');
}

// ── PAGE / PANEL SWITCHING ─────────────────────────────────
function setPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showPanel(name) {
  document.querySelectorAll('.content-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('panel-' + name).classList.add('active');

  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navEl = document.getElementById('nav-' + name) || document.getElementById('nav-fac-edit');
  if (navEl) navEl.classList.add('active');
}

// ── STUDENT BOOT ───────────────────────────────────────────
function bootStudentApp(id, name) {
  document.getElementById('sb-avatar').textContent = name[0].toUpperCase();
  document.getElementById('sb-name').textContent   = name;
  document.getElementById('sb-role').textContent   = 'Student';
  document.getElementById('student-nav').classList.remove('hidden');
  document.getElementById('faculty-nav').classList.add('hidden');
  showPanel('theory');
  renderTheory(id);
  renderPractical(id);
  renderSummary(id);
  setPage('app-page');
}

// ── FACULTY BOOT ───────────────────────────────────────────
function bootFacultyApp(id, fac) {
  document.getElementById('sb-avatar').textContent = 'F';
  document.getElementById('sb-name').textContent   = id;
  document.getElementById('sb-role').textContent   = 'Faculty · ' + fac.subject;
  document.getElementById('student-nav').classList.add('hidden');
  document.getElementById('faculty-nav').classList.remove('hidden');
  document.getElementById('fac-subject-label').textContent =
    'You can edit marks for: ' + fac.subject;
  document.getElementById('fac-subj-tag').textContent = fac.subject;
  document.getElementById('edit-subj-tag').textContent  = fac.subject;
  showPanel('fac-edit');
  setPage('app-page');
}

// ── THEORY RENDER ─────────────────────────────────────────
function renderTheory(stuId) {
  const name  = STUDENTS[stuId].name;
  const data  = MARKS[stuId].theory;
  document.getElementById('theory-subtitle').textContent =
    name + "'s theory marks — academic year 2025–26";

  const grid = document.getElementById('theory-grid');
  grid.innerHTML = '';

  Object.keys(THEORY_META).forEach(subj => {
    const meta  = THEORY_META[subj];
    const m     = data[subj];
    const total = theoryTotal(m, subj);
    const p     = pct(total, meta.maxMarks);
    const gr    = getGrade(parseFloat(p));
    const { needAp, needO } = needFor(total, meta.maxMarks);

    const internals = meta.hasA3
      ? `<div class="mark-chip"><span class="mk-label">A1</span><span class="mk-val">${m.a1}</span></div>
         <div class="mark-chip"><span class="mk-label">A2</span><span class="mk-val">${m.a2}</span></div>
         <div class="mark-chip"><span class="mk-label">A3</span><span class="mk-val">${m.a3}</span></div>`
      : `<div class="mark-chip"><span class="mk-label">A1</span><span class="mk-val">${m.a1}</span></div>
         <div class="mark-chip"><span class="mk-label">A2</span><span class="mk-val">${m.a2}</span></div>`;

    const tLabel = meta.testType;
    const tests = `
      <div class="mark-chip"><span class="mk-label">${tLabel}1</span><span class="mk-val">${m.t1}</span></div>
      <div class="mark-chip"><span class="mk-label">${tLabel}2</span><span class="mk-val">${m.t2}</span></div>
      <div class="mark-chip"><span class="mk-label">${tLabel}3</span><span class="mk-val">${m.t3}</span></div>`;

    const fillW = Math.min(100, parseFloat(p));

    grid.innerHTML += `
      <div class="subject-card">
        <div class="subject-header">
          <div>
            <div class="subject-name">${subj}</div>
            <div class="subject-full-name">${meta.full}</div>
          </div>
          <span class="grade-badge ${gr.cls}">${gr.g}</span>
        </div>
        <div class="marks-row">${internals}${tests}</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${fillW}%"></div>
        </div>
        <div class="subject-footer">
          <span class="total-str">${total} / ${meta.maxMarks}</span>
          <span>${p}%</span>
        </div>
        <div class="need-info">
          Need <strong>${needAp}</strong> more for A+ &nbsp;|&nbsp; Need <strong>${needO}</strong> more for O
        </div>
      </div>`;
  });
}

// ── PRACTICAL RENDER ──────────────────────────────────────
function renderPractical(stuId) {
  const data = MARKS[stuId].practical;
  const grid = document.getElementById('practical-grid');
  grid.innerHTML = '';

  Object.keys(PRACTICAL_META).forEach(subj => {
    const meta  = PRACTICAL_META[subj];
    const p     = data[subj];
    const total = practicalTotal(p, subj);
    const pctVal= pct(total, meta.max);
    const gr    = getGrade(parseFloat(pctVal));

    const chips = Object.entries(p).map(([k, v], i) =>
      `<div class="mark-chip"><span class="mk-label">P${i+1}</span><span class="mk-val">${v}</span></div>`
    ).join('');

    grid.innerHTML += `
      <div class="prac-card">
        <h3>${subj}</h3>
        <div class="prac-subname">${meta.full}</div>
        <div class="prac-marks-row">${chips}</div>
        <div class="prac-total">${total}</div>
        <div class="prac-max">/ ${meta.max}</div>
        <br/>
        <span class="grade-badge ${gr.cls}" style="margin-top:0.5rem">${gr.g} · ${pctVal}%</span>
      </div>`;
  });
}

// ── SUMMARY RENDER ─────────────────────────────────────────
function renderSummary(stuId) {
  const tData = MARKS[stuId].theory;
  const pData = MARKS[stuId].practical;

  let grandTotal = 0;
  const rows = [];

  Object.keys(THEORY_META).forEach(subj => {
    const meta  = THEORY_META[subj];
    const total = theoryTotal(tData[subj], subj);
    const p     = pct(total, meta.maxMarks);
    const gr    = getGrade(parseFloat(p));
    grandTotal += total;
    rows.push({ subj, full: meta.full, total, max: meta.maxMarks, p, gr, type: 'Theory' });
  });

  Object.keys(PRACTICAL_META).forEach(subj => {
    const meta  = PRACTICAL_META[subj];
    const total = practicalTotal(pData[subj], subj);
    const p     = pct(total, meta.max);
    const gr    = getGrade(parseFloat(p));
    grandTotal += total;
    rows.push({ subj, full: meta.full, total, max: meta.max, p, gr, type: 'Practical' });
  });

  const grandMax  = 480;
  const grandPct  = pct(grandTotal, grandMax);
  const grandGr   = getGrade(parseFloat(grandPct));

  document.getElementById('sum-total').textContent      = grandTotal;
  document.getElementById('sum-perc').textContent       = grandPct + '%';
  document.getElementById('sum-grade').textContent      = grandGr.g;
  document.getElementById('sum-grade').className        = 'stat-val ' + grandGr.cls;
  document.getElementById('sum-grade-label').textContent = grandGr.label;

  const table = `
    <table style="width:100%;border-collapse:collapse;">
      <thead>
        <tr style="border-bottom:1px solid var(--border);">
          <th style="text-align:left;padding:0.7rem 0.5rem;font-size:0.75rem;color:var(--text-muted);font-weight:600;text-transform:uppercase;">Subject</th>
          <th style="text-align:left;padding:0.7rem 0.5rem;font-size:0.75rem;color:var(--text-muted);font-weight:600;text-transform:uppercase;">Type</th>
          <th style="text-align:right;padding:0.7rem 0.5rem;font-size:0.75rem;color:var(--text-muted);font-weight:600;text-transform:uppercase;">Marks</th>
          <th style="text-align:right;padding:0.7rem 0.5rem;font-size:0.75rem;color:var(--text-muted);font-weight:600;text-transform:uppercase;">%</th>
          <th style="text-align:center;padding:0.7rem 0.5rem;font-size:0.75rem;color:var(--text-muted);font-weight:600;text-transform:uppercase;">Grade</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(r => `
          <tr style="border-bottom:1px solid var(--border);">
            <td style="padding:0.7rem 0.5rem;">
              <div style="font-weight:600;font-size:0.9rem;">${r.subj}</div>
              <div style="font-size:0.75rem;color:var(--text-muted)">${r.full}</div>
            </td>
            <td style="padding:0.7rem 0.5rem;font-size:0.8rem;color:var(--text-muted)">${r.type}</td>
            <td style="padding:0.7rem 0.5rem;text-align:right;font-weight:600">${r.total} / ${r.max}</td>
            <td style="padding:0.7rem 0.5rem;text-align:right;color:var(--text-muted);font-size:0.88rem">${r.p}%</td>
            <td style="padding:0.7rem 0.5rem;text-align:center"><span class="grade-badge ${r.gr.cls}">${r.gr.g}</span></td>
          </tr>`).join('')}
      </tbody>
    </table>`;

  document.getElementById('summary-breakdown').innerHTML = table;
}

// ── FACULTY EDIT ──────────────────────────────────────────
function loadStudentEdit() {
  const id  = document.getElementById('search-stu-input').value.trim();
  const stu = STUDENTS[id];
  if (!stu) { showToast('Student not found!', 'error'); return; }
  if (!MARKS[id]) { showToast('No marks data for this student.', 'error'); return; }

  editingStudent = id;
  const subj = currentFaculty.subject;
  document.getElementById('edit-avatar').textContent  = stu.name[0].toUpperCase();
  document.getElementById('edit-stu-name').textContent = stu.name;
  document.getElementById('edit-stu-id').textContent  = id;

  buildEditFields(id, subj);
  document.getElementById('edit-section').classList.remove('hidden');
  showToast('Student loaded: ' + stu.name, 'success');
}

function buildEditFields(stuId, subj) {
  const grid = document.getElementById('edit-fields-grid');
  grid.innerHTML = '';

  // Theory subjects
  if (THEORY_META[subj]) {
    const meta = THEORY_META[subj];
    const m = MARKS[stuId].theory[subj];

    const internalMax = meta.hasA3 ? 5 : 5; // each internal max 5

    const internals = meta.hasA3
      ? [['A1', m.a1, 5], ['A2', m.a2, 5], ['A3', m.a3, 5]]
      : [['A1', m.a1, 5], ['A2', m.a2, 5]];

    const tests = [
      [meta.testType + '1', m.t1, 15],
      [meta.testType + '2', m.t2, 15],
      [meta.testType + '3', m.t3, 15]
    ];

    grid.innerHTML += `<div class="section-divider">Internals</div>`;
    internals.forEach(([lbl, val, max]) => {
      grid.innerHTML += efField(lbl, val, max);
    });
    grid.innerHTML += `<div class="section-divider">Test Marks</div>`;
    tests.forEach(([lbl, val, max]) => {
      grid.innerHTML += efField(lbl, val, max);
    });
  }

  // Practical-only subjects
  if (PRACTICAL_META[subj] && !THEORY_META[subj]) {
    const p = MARKS[stuId].practical[subj];
    const max = PRACTICAL_META[subj].max;
    const perPart = Math.floor(max / Object.keys(p).length);

    grid.innerHTML += `<div class="section-divider">Practical Marks</div>`;
    Object.entries(p).forEach(([k, v], i) => {
      grid.innerHTML += efField('P' + (i+1), v, perPart);
    });
  }

  // CHEM / PHE have both theory and practical
  if (PRACTICAL_META[subj] && THEORY_META[subj]) {
    const p = MARKS[stuId].practical[subj];
    grid.innerHTML += `<div class="section-divider">Practical</div>`;
    Object.entries(p).forEach(([k, v], i) => {
      grid.innerHTML += efField('P' + (i+1), v, 15);
    });
  }
}

function efField(label, value, max) {
  return `
    <div class="ef-group">
      <label>${label}</label>
      <input type="number" id="ef-${label.toLowerCase()}" value="${value}" min="0" max="${max}" />
      <div class="hint">max ${max}</div>
    </div>`;
}

function saveEditedMarks() {
  if (!editingStudent) return;
  const subj = currentFaculty.subject;
  const stuId = editingStudent;

  // Helper to read field
  function rf(id) {
    const el = document.getElementById('ef-' + id.toLowerCase());
    return el ? parseInt(el.value) || 0 : 0;
  }

  if (THEORY_META[subj]) {
    const meta = THEORY_META[subj];
    const m = MARKS[stuId].theory[subj];
    m.a1 = rf('a1'); m.a2 = rf('a2');
    if (meta.hasA3) m.a3 = rf('a3');
    m.t1 = rf(meta.testType + '1');
    m.t2 = rf(meta.testType + '2');
    m.t3 = rf(meta.testType + '3');
  }

  if (PRACTICAL_META[subj]) {
    const p = MARKS[stuId].practical[subj];
    const keys = Object.keys(p);
    keys.forEach((k, i) => { p[k] = rf('p' + (i+1)); });
  }

  showToast('Marks saved for ' + STUDENTS[stuId].name + '!', 'success');
  document.getElementById('edit-section').classList.add('hidden');
  document.getElementById('search-stu-input').value = '';
  editingStudent = null;
}

// ── TOAST ─────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className   = 'toast ' + type;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ── KEYBOARD ENTER SUPPORT ─────────────────────────────────
document.getElementById('stu-pass-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') doStudentLogin();
});
document.getElementById('fac-key-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') doFacultyLogin();
});
/* ============================================================================
   STUDENT MARKS ENTRY — frontend
   Vanilla JS. No student data, no IDs, no credentials in this file.
   ==========================================================================*/

/* ── 1. CONFIG — the only block you edit ───────────────────────────────── */
var CONFIG = {

  // Paste the /exec URL from Deploy > New deployment > Web app
  WEB_APP_URL: 'https://script.google.com/macros/s/AKfycbyFDqhViYxESylibhCGBPPCOJCKJE-PcEmRh4j3F6JEjIvktNp9RgG5cGwfbO7GQt6N/exec',

  APP_TITLE: 'Student Marks Entry',

  DEFAULT_LANG: 'en',          // 'en' or 'ar'

  CENTERS: ['بر الياس', 'تعنايل', 'تعلبايا', 'سعدنايل',
            'المرج', 'قب الياس', 'الدلهمية', 'جب جنين'],

  PROGRAMS: ['BLN', 'YBLN', 'ECE', 'RS', 'YFS'],

  SECTIONS: {
    BLN : ['A','B','C','D','E','F','G','H','I','J'],
    YBLN: ['A','B','C','D','E'],
    ECE : ['A','B','C','D','E'],
    RS  : ['A','B','C','D','E'],
    YFS : ['A','B','C','D','E']
  },

  MAX_QUESTIONS: 20,
  MAX_FUTURE_DAYS: 30,
  REQUEST_TIMEOUT_MS: 25000
};
/* ── end CONFIG ────────────────────────────────────────────────────────── */


/* ── 2. Wording ────────────────────────────────────────────────────────── */
var T = {
  en: {
    gateEyebrow:'Staff access', gateTitle:'Enter your access code',
    gateNote:'Your supervisor gives you this code. You only type it once on this phone.',
    gateBtn:'Continue', gateBad:'That code is not valid. Check it with your supervisor.',
    mastheadEyebrow:'Education centers', changeCode:'Change code',
    stepCenter:'Center', stepProgram:'Program', stepSection:'Section',
    stepStudent:'Student', stepExam:'Exam', stepDate:'Exam date',
    stepMarks:'Marks', stepReview:'Review',
    searchStudent:'Search by name or ID',
    today:'Today', yesterday:'Yesterday',
    loadQuestions:'Load questions', reviewBtn:'Review before submitting',
    editBtn:'Back to marks', submitBtn:'Submit marks',
    saved:'Saved', doneTitle:'Marks submitted successfully.',
    anotherStudent:'Enter another student', startOver:'Start over from center',
    runningTotal:'Running total', cancel:'Cancel',
    updateExisting:'Update existing record', dupTitle:'Already entered',
    change:'Change', of:'of', level:'Level',
    loadingStudents:'Loading students…', loadingExams:'Loading exams…',
    loadingQuestions:'Loading questions…', saving:'Saving…',
    noStudents:'No students found in this center, program and section. Check the Students sheet.',
    noExams:'No active exam is set up for this program and level yet.',
    noMatch:'No student matches that search.',
    offline:'No internet connection. Your entry is kept on this phone — press Submit again when you are back online.',
    unreachable:'Cannot reach the server. Check your connection and try again.',
    fixMarks:'Fix the marks marked in red first.',
    pickDate:'Choose the date the exam was taken.',
    total:'Total', percentage:'Percentage', maximum:'Maximum',
    savedTo:'Saved to sheet', updatedOk:'Existing record updated.',
    draftFound:'An unsent entry was found on this phone.',
    progress:'Step {n} of 8 — {label}', done:'All steps complete'
  },
  ar: {
    gateEyebrow:'دخول الموظفين', gateTitle:'أدخل رمز الدخول',
    gateNote:'يعطيك المشرف هذا الرمز. تكتبه مرة واحدة فقط على هذا الهاتف.',
    gateBtn:'متابعة', gateBad:'هذا الرمز غير صحيح. راجع المشرف.',
    mastheadEyebrow:'المراكز التعليمية', changeCode:'تغيير الرمز',
    stepCenter:'المركز', stepProgram:'البرنامج', stepSection:'الشعبة',
    stepStudent:'الطالب', stepExam:'الامتحان', stepDate:'تاريخ الامتحان',
    stepMarks:'العلامات', stepReview:'المراجعة',
    searchStudent:'ابحث بالاسم أو الرقم',
    today:'اليوم', yesterday:'أمس',
    loadQuestions:'تحميل الأسئلة', reviewBtn:'مراجعة قبل الإرسال',
    editBtn:'العودة للعلامات', submitBtn:'إرسال العلامات',
    saved:'تم الحفظ', doneTitle:'تم إرسال العلامات بنجاح.',
    anotherStudent:'إدخال طالب آخر', startOver:'البدء من المركز',
    runningTotal:'المجموع', cancel:'إلغاء',
    updateExisting:'تحديث السجل الموجود', dupTitle:'مُدخل مسبقاً',
    change:'تعديل', of:'من', level:'المستوى',
    loadingStudents:'جاري تحميل الطلاب…', loadingExams:'جاري تحميل الامتحانات…',
    loadingQuestions:'جاري تحميل الأسئلة…', saving:'جاري الحفظ…',
    noStudents:'لا يوجد طلاب في هذا المركز والبرنامج والشعبة. راجع ورقة Students.',
    noExams:'لا يوجد امتحان مفعّل لهذا البرنامج والمستوى.',
    noMatch:'لا يوجد طالب مطابق للبحث.',
    offline:'لا يوجد اتصال بالإنترنت. تم حفظ الإدخال على الهاتف — اضغط إرسال مرة أخرى عند عودة الاتصال.',
    unreachable:'تعذّر الوصول إلى الخادم. تحقق من الاتصال وحاول مرة أخرى.',
    fixMarks:'صحّح العلامات المحددة بالأحمر أولاً.',
    pickDate:'اختر تاريخ إجراء الامتحان.',
    total:'المجموع', percentage:'النسبة', maximum:'العلامة القصوى',
    savedTo:'حُفظ في ورقة', updatedOk:'تم تحديث السجل الموجود.',
    draftFound:'يوجد إدخال غير مُرسل على هذا الهاتف.',
    progress:'الخطوة {n} من 8 — {label}', done:'اكتملت جميع الخطوات'
  }
};

var lang = localStorage.getItem('sme_lang') || CONFIG.DEFAULT_LANG;
function t(k){ return (T[lang] && T[lang][k]) || T.en[k] || k; }


/* ── 3. State ──────────────────────────────────────────────────────────── */
var S = {
  center:'', program:'', section:'',
  student:null,              // {id, name, level}
  students:[],
  exam:'', exams:[],
  examDate:'',
  questions:[],              // [{n,label,max}]
  marks:[],                  // strings as typed
  step:'center'
};

var STEPS = ['center','program','section','student','exam','date','marks','review'];
var $ = function(id){ return document.getElementById(id); };


/* ── 4. Network ────────────────────────────────────────────────────────── */
/* text/plain avoids a CORS preflight, which Apps Script cannot answer.     */
function api(action, payload){
  var body = Object.assign({ action: action, accessCode: getCode() }, payload || {});
  var ctrl = new AbortController();
  var timer = setTimeout(function(){ ctrl.abort(); }, CONFIG.REQUEST_TIMEOUT_MS);

  return fetch(CONFIG.WEB_APP_URL, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body),
    signal: ctrl.signal
  })
  .then(function(r){
    clearTimeout(timer);
    if (!r.ok) throw netError();
    return r.text();
  })
  .then(function(txt){
    try { return JSON.parse(txt); }
    catch (e) { throw netError(); }
  })
  .catch(function(err){
    clearTimeout(timer);
    if (err && err.__net) throw err;
    throw netError();
  });
}
function netError(){
  var e = new Error(navigator.onLine ? t('unreachable') : t('offline'));
  e.__net = true;
  return e;
}


/* ── 5. Access code ────────────────────────────────────────────────────── */
function getCode(){ return localStorage.getItem('sme_code') || ''; }

function openGate(msg){
  $('app').hidden = true;
  $('gate').hidden = false;
  $('gateError').hidden = !msg;
  $('gateError').textContent = msg || '';
  $('gateInput').value = '';
  $('gateInput').focus();
}

function tryCode(code){
  if (!code) return;
  localStorage.setItem('sme_code', code);
  busy(true, t('gateBtn'));
  api('config').then(function(res){
    busy(false);
    if (!res.ok){
      localStorage.removeItem('sme_code');
      openGate(res.code === 'BAD_ACCESS_CODE' ? t('gateBad') : res.message);
      return;
    }
    startApp(res);
  }).catch(function(err){
    busy(false);
    localStorage.removeItem('sme_code');
    openGate(err.message);
  });
}


/* ── 6. Boot ───────────────────────────────────────────────────────────── */
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
    el.placeholder = t(el.getAttribute('data-i18n-ph'));
  });
  $('langBtn').textContent = (lang === 'ar') ? 'English' : 'العربية';
  $('langBtn').lang = (lang === 'ar') ? 'en' : 'ar';
  $('appTitle').textContent = CONFIG.APP_TITLE;
  document.title = CONFIG.APP_TITLE;
}

function boot(){
  applyLang();

  if (CONFIG.WEB_APP_URL.indexOf('PASTE_') === 0){
    $('gate').hidden = false;
    $('gateError').hidden = false;
    $('gateError').textContent = 'Set CONFIG.WEB_APP_URL in app.js before using this page.';
    return;
  }

  $('gateBtn').addEventListener('click', function(){ tryCode($('gateInput').value.trim()); });
  $('gateInput').addEventListener('keydown', function(e){
    if (e.key === 'Enter') tryCode($('gateInput').value.trim());
  });
  $('langBtn').addEventListener('click', function(){
    lang = (lang === 'ar') ? 'en' : 'ar';
    localStorage.setItem('sme_lang', lang);
    applyLang(); render();
  });
  $('signOutBtn').addEventListener('click', function(){
    localStorage.removeItem('sme_code');
    openGate('');
  });

  if (getCode()) tryCode(getCode()); else openGate('');
}

function startApp(serverConfig){
  if (serverConfig && serverConfig.centers && serverConfig.centers.length){
    CONFIG.CENTERS  = serverConfig.centers;
    CONFIG.PROGRAMS = serverConfig.programs;
    CONFIG.SECTIONS = serverConfig.sections;
  }
  $('gate').hidden = true;
  $('app').hidden = false;
  wireStatic();
  render();
  resendDraft();
}

/** An entry that failed to send is kept on the device and retried once. */
function resendDraft(){
  var raw = localStorage.getItem('sme_draft');
  if (!raw) return;
  var draft;
  try { draft = JSON.parse(raw); } catch (e) { localStorage.removeItem('sme_draft'); return; }

  api('submit', draft)
    .then(function(res){
      localStorage.removeItem('sme_draft');
      if (res.ok) toast(t('doneTitle'));
      else if (res.code === 'DUPLICATE') toast(res.message);
      else toast(res.message, true);
    })
    .catch(function(){ /* still offline — keep the draft */ });
}


/* ── 7. Rendering ──────────────────────────────────────────────────────── */
function render(){
  applyLang();
  renderLedger();
  renderRail();

  STEPS.concat(['done']).forEach(function(name){
    var el = $('step-' + name);
    if (el) el.hidden = (name !== S.step);
  });

  if (S.step === 'center')  renderChoices('centerChoices', CONFIG.CENTERS, S.center, pickCenter);
  if (S.step === 'program') renderChoices('programChoices', CONFIG.PROGRAMS, S.program, pickProgram);
  if (S.step === 'section') renderChoices('sectionChoices', CONFIG.SECTIONS[S.program] || [], S.section, pickSection);
  if (S.step === 'student') renderStudentList($('studentSearch').value);
  if (S.step === 'exam')    renderExams();
  if (S.step === 'date')    renderDate();
  if (S.step === 'marks')   renderMarks();
  if (S.step === 'review')  renderReview();

  $('tally').hidden = !(S.step === 'marks' || S.step === 'review');
  $('footNote').textContent = 'v1.0 · ' + (S.center || '—');
  window.scrollTo(0, 0);
}

function renderRail(){
  var i = STEPS.indexOf(S.step);
  var done = (S.step === 'done');
  var n = done ? STEPS.length : Math.max(i, 0);
  $('railFill').style.width = ((done ? 9 : n + 1) / 9 * 100) + '%';
  $('railLabel').textContent = done
    ? t('done')
    : t('progress').replace('{n}', String(n + 1)).replace('{label}', t(stepLabelKey(S.step)));
}

function stepLabelKey(s){
  return { center:'stepCenter', program:'stepProgram', section:'stepSection',
           student:'stepStudent', exam:'stepExam', date:'stepDate',
           marks:'stepMarks', review:'stepReview' }[s] || 'stepCenter';
}

/** Completed choices become tappable ruled lines. */
function renderLedger(){
  var lines = [];
  if (S.center)   lines.push(['stepCenter',  S.center,  'center']);
  if (S.program)  lines.push(['stepProgram', S.program, 'program']);
  if (S.section)  lines.push(['stepSection', S.section, 'section']);
  if (S.student)  lines.push(['stepStudent', S.student.name + ' · ' + S.student.id, 'student']);
  if (S.student)  lines.push(['level',       S.student.level, null]);
  if (S.exam)     lines.push(['stepExam',    S.exam, 'exam']);
  if (S.examDate) lines.push(['stepDate',    S.examDate, 'date']);

  var order = STEPS.indexOf(S.step);
  var ol = $('ledger');
  ol.innerHTML = '';

  lines.forEach(function(l){
    var target = l[2];
    if (target && STEPS.indexOf(target) >= order && S.step !== 'done') return;
    var li = document.createElement('li');
    var b  = document.createElement(target ? 'button' : 'div');
    b.className = 'ledger__line';
    b.innerHTML =
      '<span class="ledger__key"></span><span class="ledger__val"></span>' +
      (target ? '<span class="ledger__edit"></span>' : '');
    b.querySelector('.ledger__key').textContent = t(l[0]);
    b.querySelector('.ledger__val').textContent = l[1];
    if (target){
      b.querySelector('.ledger__edit').textContent = t('change');
      b.type = 'button';
      b.addEventListener('click', function(){ goBackTo(target); });
    }
    li.appendChild(b);
    ol.appendChild(li);
  });
}

function goBackTo(step){
  var i = STEPS.indexOf(step);
  if (i <= STEPS.indexOf('student')) { S.student = null; S.exams = []; }
  if (i <= STEPS.indexOf('exam'))    { S.exam = ''; S.questions = []; S.marks = []; }
  if (i <= STEPS.indexOf('section')) { S.section = ''; S.students = []; }
  if (i <= STEPS.indexOf('program')) { S.program = ''; }
  S.step = step;
  render();
}

function renderChoices(containerId, items, selected, onPick){
  var box = $(containerId);
  box.innerHTML = '';
  items.forEach(function(v){
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'choice';
    b.setAttribute('role','radio');
    b.setAttribute('aria-checked', String(v === selected));
    b.textContent = v;
    b.addEventListener('click', function(){ onPick(v); });
    box.appendChild(b);
  });
}


/* ── 8. Steps ──────────────────────────────────────────────────────────── */
function pickCenter(v){ S.center = v; S.step = 'program'; render(); }

function pickProgram(v){
  S.program = v; S.section = ''; S.student = null;
  S.step = 'section'; render();
}

function pickSection(v){
  S.section = v; S.student = null;
  busy(true, t('loadingStudents'));
  api('getStudents', { center:S.center, program:S.program, section:S.section })
    .then(function(res){
      busy(false);
      if (!res.ok) return fail(res);
      S.students = res.students || [];
      S.step = 'student';
      render();
      $('studentHint').textContent = S.students.length ? '' : t('noStudents');
    })
    .catch(showNetError);
}

function renderStudentList(filter){
  var list = $('studentList');
  var q = (filter || '').trim().toLowerCase();
  var rows = S.students.filter(function(s){
    if (!q) return true;
    return s.name.toLowerCase().indexOf(q) !== -1 || s.id.toLowerCase().indexOf(q) !== -1;
  });

  list.innerHTML = '';
  list.hidden = false;
  $('studentSearch').setAttribute('aria-expanded','true');

  if (!S.students.length){ list.hidden = true; return; }

  if (!rows.length){
    var e = document.createElement('li');
    e.className = 'combo__empty';
    e.textContent = t('noMatch');
    list.appendChild(e);
    return;
  }

  rows.slice(0, 80).forEach(function(s){
    var li = document.createElement('li');
    li.className = 'combo__item';
    li.setAttribute('role','option');
    li.innerHTML = '<span class="combo__name"></span><span class="combo__id"></span>';
    li.querySelector('.combo__name').textContent = s.name;
    li.querySelector('.combo__id').textContent = s.id;
    li.addEventListener('click', function(){ pickStudent(s); });
    list.appendChild(li);
  });
}

function pickStudent(s){
  var keepExam = S.exam;
  S.student = s; S.questions = []; S.marks = [];
  busy(true, t('loadingExams'));
  api('getExams', { program:S.program, level:s.level })
    .then(function(res){
      busy(false);
      if (!res.ok) return fail(res);
      S.exams = res.exams || [];

      // Same class, same exam, same date -> skip straight to the marks.
      if (keepExam && S.exams.indexOf(keepExam) !== -1 && S.examDate){
        S.exam = keepExam;
        loadQuestions();
        return;
      }
      S.exam = '';
      S.step = 'exam';
      render();
    })
    .catch(showNetError);
}

function renderExams(){
  $('levelBadge').textContent = t('level') + ': ' + S.student.level;
  if (!S.exams.length){
    $('examChoices').innerHTML = '';
    var p = document.createElement('p');
    p.className = 'hint';
    p.textContent = t('noExams');
    $('examChoices').appendChild(p);
    return;
  }
  renderChoices('examChoices', S.exams, S.exam, function(v){
    S.exam = v; S.step = 'date'; render();
  });
}

function renderDate(){
  var input = $('examDate');
  var today = new Date();
  var max = new Date(today.getTime() + CONFIG.MAX_FUTURE_DAYS * 86400000);
  input.max = iso(max);
  input.value = S.examDate || iso(today);
  S.examDate = input.value;
}

function iso(d){
  return d.getFullYear() + '-' +
         String(d.getMonth() + 1).padStart(2,'0') + '-' +
         String(d.getDate()).padStart(2,'0');
}

function loadQuestions(){
  if (S.step === 'date') S.examDate = $('examDate').value;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(S.examDate)){ toast(t('pickDate'), true); return; }
  busy(true, t('loadingQuestions'));
  api('getQuestions', { exam:S.exam, program:S.program, level:S.student.level })
    .then(function(res){
      busy(false);
      if (!res.ok) return fail(res);
      S.questions = res.questions || [];
      S.marks = S.questions.map(function(){ return ''; });
      S.step = 'marks';
      render();
    })
    .catch(showNetError);
}

/* ── Marks ─────────────────────────────────────────────────────────────── */
/* ٠١٢ / ۰۱۲ -> 012, so an Arabic keyboard works. */
function asciiDigits(s){
  return String(s)
    .replace(/[\u0660-\u0669]/g, function(c){ return String(c.charCodeAt(0) - 0x0660); })
    .replace(/[\u06F0-\u06F9]/g, function(c){ return String(c.charCodeAt(0) - 0x06F0); });
}

function renderMarks(){
  var box = $('marksList');
  box.innerHTML = '';

  S.questions.forEach(function(q, i){
    var row = document.createElement('div');
    row.className = 'qrow';
    row.innerHTML =
      '<div><span class="qrow__num">Q' + q.n + '</span>' +
      '<span class="qrow__label"></span></div>' +
      '<div class="qrow__entry">' +
        '<input class="qrow__input" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="5">' +
        '<span class="qrow__max"></span>' +
      '</div>' +
      '<p class="qrow__err" hidden></p>';

    row.querySelector('.qrow__label').textContent = q.label;
    row.querySelector('.qrow__max').textContent = '/ ' + q.max;

    var input = row.querySelector('.qrow__input');
    input.value = S.marks[i] || '';
    input.setAttribute('aria-label', q.label + ' / ' + q.max);

    input.addEventListener('beforeinput', function(e){
      if (e.data && /[^0-9\u0660-\u0669\u06F0-\u06F9]/.test(e.data)) e.preventDefault();
    });
    input.addEventListener('input', function(){
      input.value = asciiDigits(input.value).replace(/[^0-9]/g, '');
      S.marks[i] = input.value;
      checkMark(row, input, q);
      updateTally();
    });
    input.addEventListener('keydown', function(e){
      if (e.key === 'Enter'){
        var all = box.querySelectorAll('.qrow__input');
        if (all[i + 1]) all[i + 1].focus(); else $('marksNext').focus();
      }
    });

    box.appendChild(row);
    if (S.marks[i] !== '') checkMark(row, input, q);
  });

  updateTally();
}

function checkMark(row, input, q){
  var err = row.querySelector('.qrow__err');
  var v = input.value;
  var bad = '';
  if (v !== '' && Number(v) > q.max) bad = '"' + q.label + '" ' + t('maximum').toLowerCase() + ' ' + q.max;
  input.classList.toggle('is-bad', !!bad);
  err.hidden = !bad;
  err.textContent = bad;
  return !bad;
}

function totals(){
  var total = 0, max = 0, complete = true;
  S.questions.forEach(function(q, i){
    max += q.max;
    var v = S.marks[i];
    if (v === '' || v === undefined){ complete = false; return; }
    total += Number(v);
    if (Number(v) > q.max) complete = false;
  });
  return { total: total, max: max,
           pct: max ? Math.round(total / max * 10000) / 100 : 0,
           complete: complete };
}

function updateTally(){
  var x = totals();
  $('tallyTotal').textContent = x.total;
  $('tallyMax').textContent = x.max;
  $('tallyPct').textContent = x.pct.toFixed(2) + '%';
  var el = $('tally');
  el.classList.remove('is-bump');
  void el.offsetWidth;
  el.classList.add('is-bump');
  $('marksNext').disabled = !x.complete;
}

/* ── Review ────────────────────────────────────────────────────────────── */
function renderReview(){
  var x = totals();
  var c = $('reviewCard');
  var rows = [
    [t('stepCenter'),  S.center],
    [t('stepProgram'), S.program],
    [t('stepSection'), S.section],
    ['ID',             S.student.id],
    [t('stepStudent'), S.student.name],
    [t('level'),       S.student.level],
    [t('stepExam'),    S.exam],
    [t('stepDate'),    S.examDate]
  ];
  var html = '<div class="card__head"><strong>' + esc(S.student.name) +
             '</strong> · <span class="card__v--num">' + esc(S.student.id) + '</span></div>';
  rows.forEach(function(r){
    html += '<div class="card__row"><span class="card__k">' + esc(r[0]) +
            '</span><span class="card__v">' + esc(r[1]) + '</span></div>';
  });
  S.questions.forEach(function(q, i){
    html += '<div class="card__row"><span class="card__k">Q' + q.n + ' ' + esc(q.label) +
            '</span><span class="card__v card__v--num">' + esc(S.marks[i]) + ' / ' + q.max +
            '</span></div>';
  });
  html += '<div class="card__total"><span>' + esc(t('total')) + '</span>' +
          '<span><b>' + x.total + '</b> <span>/ ' + x.max + ' · ' + x.pct.toFixed(2) + '%</span></span></div>';
  c.innerHTML = html;
  updateTally();
}

function esc(v){
  return String(v === undefined || v === null ? '' : v)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}


/* ── 9. Submit ─────────────────────────────────────────────────────────── */
function buildPayload(mode){
  return {
    center: S.center, program: S.program, section: S.section,
    studentId: S.student.id, exam: S.exam, examDate: S.examDate,
    marks: S.marks.slice(), mode: mode || 'insert'
  };
}

function submit(mode){
  var x = totals();
  if (!x.complete){ toast(t('fixMarks'), true); S.step = 'marks'; render(); return; }

  var payload = buildPayload(mode);
  localStorage.setItem('sme_draft', JSON.stringify(payload));

  busy(true, t('saving'));
  api('submit', payload)
    .then(function(res){
      busy(false);
      if (res.ok){
        localStorage.removeItem('sme_draft');
        $('doneSub').textContent =
          (res.updated ? t('updatedOk') + ' ' : '') +
          t('savedTo') + ': ' + res.sheet + ' · ' + res.total + '/' + res.maximum +
          ' · ' + Number(res.percentage).toFixed(2) + '%';
        S.step = 'done';
        render();
        return;
      }
      if (res.code === 'DUPLICATE'){ openDuplicate(res); return; }
      localStorage.removeItem('sme_draft');
      fail(res);
    })
    .catch(function(err){
      busy(false);
      toast(err.message, true);   // draft stays in localStorage
    });
}

function openDuplicate(res){
  var e = res.existing || {};
  $('dupBody').textContent = res.message +
    (e.total ? ' (' + e.total + '/' + e.maximum + ' · ' + e.percentage + '% · ' + e.timestamp + ')' : '');
  $('dupModal').hidden = false;
}


/* ── 10. Chrome: toast, busy, errors ───────────────────────────────────── */
var toastTimer = null;
function toast(msg, isError){
  var el = $('toast');
  el.textContent = msg;
  el.classList.toggle('is-error', !!isError);
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ el.hidden = true; }, 5200);
}

function busy(on, label){
  $('busy').hidden = !on;
  $('busyText').textContent = label || '';
}

function fail(res){
  toast(res && res.message ? res.message : t('unreachable'), true);
  if (res && (res.code === 'BAD_ACCESS_CODE' || res.code === 'NO_CODES_SET')){
    localStorage.removeItem('sme_code');
    openGate(res.message);
  }
}

function showNetError(err){ busy(false); toast(err.message, true); }


/* ── 11. Wiring + reset ────────────────────────────────────────────────── */
function wireStatic(){
  if (wireStatic.done) return;
  wireStatic.done = true;

  $('studentSearch').addEventListener('input', function(){ renderStudentList(this.value); });
  $('studentSearch').addEventListener('focus', function(){ renderStudentList(this.value); });

  document.querySelectorAll('.quickdates .chip').forEach(function(b){
    b.addEventListener('click', function(){
      var d = new Date();
      d.setDate(d.getDate() + Number(b.dataset.offset));
      $('examDate').value = iso(d);
      S.examDate = $('examDate').value;
    });
  });
  $('examDate').addEventListener('change', function(){ S.examDate = this.value; });
  $('dateNext').addEventListener('click', loadQuestions);

  $('marksNext').addEventListener('click', function(){ S.step = 'review'; render(); });
  $('reviewBack').addEventListener('click', function(){ S.step = 'marks'; render(); });
  $('reviewSubmit').addEventListener('click', function(){ submit('insert'); });

  $('dupCancel').addEventListener('click', function(){ $('dupModal').hidden = true; });
  $('dupUpdate').addEventListener('click', function(){
    $('dupModal').hidden = true;
    submit('update');
  });

  $('againBtn').addEventListener('click', nextStudent);
  $('restartBtn').addEventListener('click', function(){
    S.center=''; S.program=''; S.section=''; S.students=[];
    S.student=null; S.exam=''; S.examDate=''; S.questions=[]; S.marks=[];
    S.step='center'; render();
  });

  window.addEventListener('online', function(){
    if (localStorage.getItem('sme_draft')){ toast(t('draftFound')); resendDraft(); }
  });
}

/* Keeps center, program, section, exam and date. Clears the student. */
function nextStudent(){
  S.student = null;
  S.marks = S.questions.map(function(){ return ''; });
  S.step = 'student';
  $('studentSearch').value = '';
  render();
  $('studentSearch').focus();
}

document.addEventListener('DOMContentLoaded', boot);

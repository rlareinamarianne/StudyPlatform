(function (global) {
  'use strict';

  const SCOPE_STORE_KEY = 'sp_active_scope_v1';

  const GRADE_ZH = { p5: '小五', p6: '小六' };
  const GRADE_FULL_ZH = { p5: '五年級', p6: '六年級' };
  const GRADE_NUM_ZH = { p5: '五', p6: '六' };
  const GRADE_EN = { p5: 'P5', p6: 'P6' };
  const TERM_ZH = { sem1: '上學期', sem2: '下學期', year: '全學年' };
  const TERM_SHORT_ZH = { sem1: '上', sem2: '下', year: '全學年' };
  const TERM_EN = { sem1: '1st Term', sem2: '2nd Term', year: 'Full Year' };
  const BOOK_CODE_EN = { 'p5:sem1': '5A', 'p5:sem2': '5B', 'p6:sem1': '6A', 'p6:sem2': '6B' };

  function formatLabel(grade, term, lang) {
    if (lang === 'en') {
      return `${GRADE_EN[grade] || grade.toUpperCase()} · ${TERM_EN[term] || term}`;
    }
    return `${GRADE_ZH[grade] || grade.toUpperCase()}${TERM_ZH[term] || term}`;
  }

  function describe(scope) {
    const sc = scope || getActiveScope();
    const g = (sc && sc.grade) || 'p5';
    const t = (sc && sc.term) || 'sem1';
    const gradeZh = GRADE_ZH[g] || g.toUpperCase();
    const gradeFullZh = GRADE_FULL_ZH[g] || gradeZh;
    const gradeEn = GRADE_EN[g] || g.toUpperCase();
    const termZh = TERM_ZH[t] || t;
    const termEn = TERM_EN[t] || t;
    const shortZh = t === 'year'
      ? `${gradeZh}全學年`
      : `${GRADE_NUM_ZH[g] || gradeZh}${TERM_SHORT_ZH[t] || ''}`;
    const bookCodeEn = BOOK_CODE_EN[`${g}:${t}`] || `${gradeEn} ${termEn}`;
    return {
      grade: g,
      term: t,
      key: `${g}:${t}`,
      gradeZh: gradeZh,
      gradeFullZh: gradeFullZh,
      gradeEn: gradeEn,
      termZh: termZh,
      termEn: termEn,
      shortZh: shortZh,
      bookCodeEn: bookCodeEn,
      labelZh: formatLabel(g, t, 'zh'),
      labelEn: formatLabel(g, t, 'en')
    };
  }

  function getAvailableScopes(subject) {
    const reg = global.STUDY_REGISTRY || global.StudyManifest;
    if (!reg || !reg.subjects) {
      return [{ grade: 'p5', term: 'sem1', key: 'p5:sem1', labelZh: '小五上學期', labelEn: 'P5 · 1st Term' }];
    }

    const subjKeys = subject && reg.subjects[subject]
      ? [subject]
      : Object.keys(reg.subjects);

    const seen = new Map();
    subjKeys.forEach((sKey) => {
      const entry = reg.subjects[sKey];
      if (!entry || !Array.isArray(entry.packs)) return;
      entry.packs.forEach((p) => {
        if (!p || p.enabled === false) return;
        const g = p.grade || reg.defaultGrade || 'p5';
        const t = p.term || reg.defaultTerm || 'sem1';
        const k = `${g}:${t}`;
        if (!seen.has(k)) {
          seen.set(k, {
            grade: g,
            term: t,
            key: k,
            labelZh: formatLabel(g, t, 'zh'),
            labelEn: formatLabel(g, t, 'en')
          });
        }
      });
    });

    const list = Array.from(seen.values());
    list.sort((a, b) => a.key.localeCompare(b.key));
    return list.length ? list : [{ grade: 'p5', term: 'sem1', key: 'p5:sem1', labelZh: '小五上學期', labelEn: 'P5 · 1st Term' }];
  }

  function getActiveScope(subject) {
    const available = getAvailableScopes(subject);
    const byKey = new Map(available.map((s) => [s.key, s]));

    try {
      const params = new URLSearchParams(global.location.search || '');
      const qg = params.get('grade');
      const qt = params.get('term');
      if (qg && qt && byKey.has(`${qg}:${qt}`)) {
        return byKey.get(`${qg}:${qt}`);
      }
    } catch (e) {}

    try {
      const saved = localStorage.getItem(SCOPE_STORE_KEY);
      if (saved && byKey.has(saved)) {
        return byKey.get(saved);
      }
    } catch (e) {}

    const reg = global.STUDY_REGISTRY || global.StudyManifest || {};
    const defKey = `${reg.defaultGrade || 'p5'}:${reg.defaultTerm || 'sem1'}`;
    return byKey.get(defKey) || available[0];
  }

  function setActiveScope(grade, term, reloadPage) {
    const key = `${grade}:${term}`;
    try { localStorage.setItem(SCOPE_STORE_KEY, key); } catch (e) {}
    if (reloadPage) {
      try {
        const url = new URL(global.location.href);
        url.searchParams.set('grade', grade);
        url.searchParams.set('term', term);
        global.location.href = url.toString();
      } catch (e) {
        global.location.search = `?grade=${encodeURIComponent(grade)}&term=${encodeURIComponent(term)}`;
      }
    }
  }

  function buildLink(href, scope) {
    if (!scope || !href) return href;
    const base = String(href).split('?')[0];
    return `${base}?grade=${encodeURIComponent(scope.grade)}&term=${encodeURIComponent(scope.term)}`;
  }

  function mount(containerEl, opts) {
    if (!containerEl) return null;
    const o = opts || {};
    const lang = o.lang === 'en' ? 'en' : 'zh';
    const available = getAvailableScopes(o.subject);
    const active = getActiveScope(o.subject);

    containerEl.innerHTML = '';
    if (available.length <= 1) {
      const pill = document.createElement('span');
      pill.className = 'sp-scope-badge';
      pill.textContent = '📚 ' + (lang === 'en' ? active.labelEn : active.labelZh);
      containerEl.appendChild(pill);
      return active;
    }

    const sel = document.createElement('select');
    sel.className = 'sp-scope-select';
    sel.setAttribute('aria-label', lang === 'en' ? 'Select Grade & Term' : '選擇年級與學期');
    available.forEach((sc) => {
      const opt = document.createElement('option');
      opt.value = sc.key;
      opt.textContent = '📚 ' + (lang === 'en' ? sc.labelEn : sc.labelZh);
      if (sc.key === active.key) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.addEventListener('change', () => {
      const [g, t] = sel.value.split(':');
      if (typeof o.onChange === 'function') {
        setActiveScope(g, t, false);
        o.onChange({ grade: g, term: t, key: sel.value });
      } else {
        setActiveScope(g, t, true);
      }
    });
    containerEl.appendChild(sel);
    return active;
  }

  global.StudyScope = {
    describe: describe,
    getAvailableScopes: getAvailableScopes,
    getActiveScope: getActiveScope,
    setActiveScope: setActiveScope,
    buildLink: buildLink,
    mount: mount
  };
})(window);

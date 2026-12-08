(function (global) {
  'use strict';

  const DEFAULT_TIMEOUT_MS = 8000;
  const loadedScripts = new Set();

  function loadScriptOnce(src, timeoutMs) {
    if (loadedScripts.has(src)) {
      return Promise.resolve({ ok: true, src: src, cached: true });
    }
    return new Promise((resolve) => {
      let settled = false;
      const script = document.createElement('script');
      script.src = src;
      script.async = false;

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        resolve({ ok: false, src: src, reason: 'timeout' });
      }, timeoutMs || DEFAULT_TIMEOUT_MS);

      script.onload = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        loadedScripts.add(src);
        resolve({ ok: true, src: src });
      };

      script.onerror = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve({ ok: false, src: src, reason: 'load_error' });
      };

      document.head.appendChild(script);
    });
  }

  function getRegistry() {
    return global.STUDY_REGISTRY || global.StudyManifest || null;
  }

  /**
   * Read registry metadata for a subject without loading its data scripts (fast, ideal for index.html).
   */
  function getManifestScope(subject, filterScope) {
    const manifest = getRegistry();
    const entry = manifest && manifest.subjects && manifest.subjects[subject];
    if (!entry || !Array.isArray(entry.packs)) {
      return { grades: [], terms: [], stages: [], books: [], packCount: 0, labelZh: '', labelEn: '' };
    }
    const allEnabled = entry.packs.filter((p) => p && p.enabled !== false);
    const filtered = (filterScope && (filterScope.grade || filterScope.term))
      ? allEnabled.filter((p) => {
          if (filterScope.grade && p.grade && p.grade !== filterScope.grade) return false;
          if (filterScope.term && p.term && p.term !== 'year' && p.term !== filterScope.term) return false;
          return true;
        })
      : allEnabled;
    const enabledPacks = filtered.length ? filtered : allEnabled;
    const gradeSet = new Set();
    const termSet = new Set();
    const stageSet = new Set();
    const bookSet = new Set();

    enabledPacks.forEach((p) => {
      if (p.grade) gradeSet.add(p.grade);
      if (p.term && p.term !== 'year' && p.term !== 'all') termSet.add(p.term);
      if (p.scope === 'year' || p.term === 'year') {
        termSet.add('sem1');
        termSet.add('sem2');
        ['s1', 's2', 's3', 's4'].forEach((s) => stageSet.add(s));
      }
      if (Array.isArray(p.stages)) {
        p.stages.forEach((s) => { if (s && s !== 'all') stageSet.add(s); });
      } else if (p.stage && p.stage !== 'all') {
        stageSet.add(p.stage);
      }
      if (p.book) bookSet.add(p.book);
    });

    const grades = Array.from(gradeSet).sort();
    const terms = ['sem1', 'sem2'].filter((t) => termSet.has(t));
    const stages = ['s1', 's2', 's3', 's4'].filter((s) => stageSet.has(s));
    const books = Array.from(bookSet);

    const fmt = global.StudyData && global.StudyData.formatScopeLabel;
    const labelZh = fmt ? fmt(grades, terms, stages, 'zh') : '';
    const labelEn = fmt ? fmt(grades, terms, stages, 'en') : '';

    return {
      grades: grades,
      terms: terms,
      stages: stages,
      books: books,
      packCount: enabledPacks.length,
      labelZh: books.length === 1 && labelZh ? (labelZh + ' (' + books[0] + ')') : labelZh,
      labelEn: books.length === 1 && labelEn ? (labelEn + ' (' + books[0] + ')') : labelEn
    };
  }

  /**
   * Sequentially and safely load all enabled packs for a subject from StudyManifest.
   * Supports optional filter { grade, term, stage } and falls back gracefully with StudyUI.renderLoadError.
   */
  async function loadSubject(subject, opts) {
    const o = opts || {};
    const manifest = getRegistry();
    const entry = manifest && manifest.subjects && manifest.subjects[subject];

    if (!global.StudyData || !global.StudyStorage || !global.StudyUI) {
      return { ok: false, missingFiles: ['shared/registry.js', 'shared/storage.js', 'shared/ui.js'] };
    }

    if (!entry || !Array.isArray(entry.packs) || !entry.packs.length) {
      const missing = ['data/registry.js (' + subject + ')'];
      if (o.renderError !== false) {
        global.StudyUI.renderLoadError({
          subjectName: o.subjectName || subject,
          missingFiles: missing,
          lang: o.lang || 'zh',
          replaceContainer: true
        });
      }
      return { ok: false, missingFiles: missing };
    }

    const packs = entry.packs.filter((p) => {
      if (!p || p.enabled === false) return false;
      if (o.grade && o.grade !== 'all' && p.grade && p.grade !== o.grade) return false;
      if (o.term && o.term !== 'all' && p.term && p.term !== 'year' && p.term !== o.term) return false;
      if (o.stage && o.stage !== 'all') {
        const pStages = Array.isArray(p.stages) ? p.stages : (p.stage ? [p.stage] : []);
        if (pStages.length && !pStages.includes('all') && !pStages.includes(o.stage)) return false;
      }
      return true;
    });

    const filesToLoad = [];
    packs.forEach((p) => {
      if (Array.isArray(p.files)) {
        p.files.forEach((f) => {
          if (f && !filesToLoad.includes(f)) filesToLoad.push(f);
        });
      }
    });

    const failedFiles = [];
    for (let i = 0; i < filesToLoad.length; i++) {
      const src = filesToLoad[i];
      const res = await loadScriptOnce(src, o.timeoutMs);
      if (!res.ok) {
        failedFiles.push(src + (res.reason === 'timeout' ? ' (載入逾時)' : ''));
        global.StudyData.recordLoadError(subject, src);
      }
    }

    const data = global.StudyData.getSubjectData(subject, {
      grade: o.grade,
      term: o.term,
      stage: o.stage
    });

    const hasContent =
      (data.questions && data.questions.length > 0) ||
      (data.decks && data.decks.length > 0) ||
      (data.unitOrder && data.unitOrder.length > 0) ||
      (data.generators && Object.keys(data.generators).length > 0);

    if (failedFiles.length > 0 || !hasContent) {
      const reportedMissing = failedFiles.length ? failedFiles : filesToLoad;
      if (o.renderError !== false) {
        global.StudyUI.renderLoadError({
          subjectName: o.subjectName || (o.lang === 'en' ? entry.nameEn : entry.nameZh) || subject,
          missingFiles: reportedMissing,
          lang: o.lang || 'zh',
          replaceContainer: true
        });
      }
      return { ok: false, missingFiles: reportedMissing, data: data };
    }

    const gradeKey = o.grade || (manifest && manifest.defaultGrade) || 'p5';
    const termKey = o.term || (manifest && manifest.defaultTerm) || 'sem1';
    const bankSlot = (global.STUDY_BANK && global.STUDY_BANK[gradeKey] && global.STUDY_BANK[gradeKey][termKey] && global.STUDY_BANK[gradeKey][termKey][subject]) || null;

    return { ok: true, missingFiles: [], data: data, bank: bankSlot };
  }

  global.StudyLoader = {
    loadScriptOnce: loadScriptOnce,
    getManifestScope: getManifestScope,
    loadSubject: loadSubject
  };
})(window);

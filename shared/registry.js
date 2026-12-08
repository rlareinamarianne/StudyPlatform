(function (global) {
  'use strict';

  const STAGE_ORDER = ['s1', 's2', 's3', 's4'];
  const TERM_ORDER = ['sem1', 'sem2'];

  const STAGE_META = {
    s1: { zh: '第一學段', en: 'Stage 1', term: 'sem1' },
    s2: { zh: '第二學段', en: 'Stage 2', term: 'sem1' },
    s3: { zh: '第三學段', en: 'Stage 3', term: 'sem2' },
    s4: { zh: '第四學段', en: 'Stage 4', term: 'sem2' },
    all: { zh: '跨學段', en: 'All Stages', term: 'all' }
  };

  const TERM_META = {
    sem1: { zh: '上學期', en: '1st Term', stages: ['s1', 's2'] },
    sem2: { zh: '下學期', en: '2nd Term', stages: ['s3', 's4'] },
    year: { zh: '全學年', en: 'Full Year', stages: ['s1', 's2', 's3', 's4'] }
  };

  const GRADE_META = {
    p5: { zh: '五年級', shortZh: '五', en: 'P5' },
    p6: { zh: '六年級', shortZh: '六', en: 'P6' }
  };

  // Internal store: { [subject]: { packs: [], errors: [] } }
  const registry = Object.create(null);

  // Canonical global namespace: window.STUDY_BANK[grade][term][subject]
  const STUDY_BANK = global.STUDY_BANK && typeof global.STUDY_BANK === 'object'
    ? global.STUDY_BANK
    : (global.STUDY_BANK = {});

  function ensureStudyBankSlot(grade, term, subject) {
    const g = String(grade || 'p5');
    const t = String(term || 'sem1');
    const s = String(subject || 'unknown');
    if (!STUDY_BANK[g]) STUDY_BANK[g] = {};
    if (!STUDY_BANK[g][t]) STUDY_BANK[g][t] = {};
    if (!STUDY_BANK[g][t][s]) {
      STUDY_BANK[g][t][s] = {
        questions: [],
        decks: [],
        lessons: {},
        unitOrder: [],
        lessonGroups: [],
        passages: {},
        reference: {},
        mockExams: {},
        svgs: {},
        generators: {},
        reviewPools: {},
        typeLabels: {},
        unitLabels: {},
        config: {}
      };
    }
    return STUDY_BANK[g][t][s];
  }

  function syncPackToStudyBank(pack) {
    const slot = ensureStudyBankSlot(pack.grade, pack.term, pack.subject);
    const defaults = {
      subject: pack.subject,
      grade: pack.grade,
      term: pack.term,
      stage: pack.stage || (Array.isArray(pack.stages) && pack.stages.length === 1 ? pack.stages[0] : 'all'),
      book: pack.book || '',
      bookLabel: pack.bookLabel || pack.book || ''
    };
    if (Array.isArray(pack.questions)) {
      mergeArrayById(slot.questions, pack.questions, defaults, null);
    }
    if (Array.isArray(pack.decks)) {
      mergeArrayById(slot.decks, pack.decks, defaults, null);
    }
    if (pack.lessons && typeof pack.lessons === 'object') {
      mergeObject(slot.lessons, pack.lessons);
    }
    if (Array.isArray(pack.unitOrder)) {
      pack.unitOrder.forEach((uKey) => {
        if (!slot.unitOrder.includes(uKey)) slot.unitOrder.push(uKey);
      });
    } else if (pack.lessons && typeof pack.lessons === 'object') {
      Object.keys(pack.lessons).forEach((uKey) => {
        if (!slot.unitOrder.includes(uKey)) slot.unitOrder.push(uKey);
      });
    }
    if (Array.isArray(pack.lessonGroups)) {
      pack.lessonGroups.forEach((grp) => {
        const exists = slot.lessonGroups.findIndex((g) => g.unitKey === grp.unitKey);
        if (exists >= 0) slot.lessonGroups[exists] = grp;
        else slot.lessonGroups.push(grp);
      });
    }
    if (pack.passages && typeof pack.passages === 'object') {
      mergeObject(slot.passages, pack.passages);
    }
    if (pack.audioScripts && typeof pack.audioScripts === 'object') {
      if (!slot.passages._audioScripts) slot.passages._audioScripts = {};
      mergeObject(slot.passages._audioScripts, pack.audioScripts);
    }
    if (pack.reference && typeof pack.reference === 'object') {
      mergeObject(slot.reference, pack.reference);
    }
    if (pack.notes && typeof pack.notes === 'object') {
      if (!slot.reference.notes) slot.reference.notes = {};
      mergeObject(slot.reference.notes, pack.notes);
    }
    if (pack.mockExams && typeof pack.mockExams === 'object') {
      mergeObject(slot.mockExams, pack.mockExams);
    }
    if (pack.svgs && typeof pack.svgs === 'object') {
      mergeObject(slot.svgs, pack.svgs);
    }
    if (pack.generators && typeof pack.generators === 'object') {
      mergeObject(slot.generators, pack.generators);
    }
    if (pack.reviewPools && typeof pack.reviewPools === 'object') {
      mergeObject(slot.reviewPools, pack.reviewPools);
    }
    if (pack.typeLabels && typeof pack.typeLabels === 'object') {
      mergeObject(slot.typeLabels, pack.typeLabels);
    }
    if (pack.unitLabels && typeof pack.unitLabels === 'object') {
      mergeObject(slot.unitLabels, pack.unitLabels);
    }
    if (pack.config && typeof pack.config === 'object') {
      mergeObject(slot.config, pack.config);
    }
  }

  function ensureSubject(subject) {
    if (!registry[subject]) {
      registry[subject] = { packs: [], errors: [] };
    }
    return registry[subject];
  }

  function normalizeStages(pack) {
    if (Array.isArray(pack.stages) && pack.stages.length > 0) {
      return pack.stages.slice();
    }
    if (pack.stage && pack.stage !== 'all') {
      return [pack.stage];
    }
    if (pack.scope === 'year' || pack.term === 'year') {
      return STAGE_ORDER.slice();
    }
    if (pack.term && TERM_META[pack.term]) {
      return TERM_META[pack.term].stages.slice();
    }
    return [];
  }

  function validatePack(pack) {
    if (!pack || typeof pack !== 'object') {
      return '題庫套件格式無效（非物件）。';
    }
    if (!pack.subject || typeof pack.subject !== 'string') {
      return '題庫套件缺少 subject 欄位。';
    }
    if (!pack.grade || typeof pack.grade !== 'string') {
      return '題庫套件缺少 grade 欄位。';
    }
    return null;
  }

  /**
   * Register a data pack (supports scope: 'stage' | 'term' | 'year').
   * Multiple packs for the same subject are automatically merged and deduped by id.
   */
  function registerPack(pack) {
    const err = validatePack(pack);
    if (err) {
      console.error('[StudyData] registerPack failed:', err, pack);
      return { ok: false, error: err };
    }
    const bucket = ensureSubject(pack.subject);
    const normalized = Object.assign({}, pack, {
      scope: pack.scope || (pack.stage ? 'stage' : pack.term === 'year' ? 'year' : 'term'),
      term: pack.term || (pack.stage && STAGE_META[pack.stage] ? STAGE_META[pack.stage].term : 'sem1'),
      stages: normalizeStages(pack),
      registeredAt: Date.now()
    });

    // Replace existing pack with identical packId if re-imported
    if (normalized.packId) {
      const idx = bucket.packs.findIndex((p) => p.packId === normalized.packId);
      if (idx >= 0) {
        bucket.packs[idx] = normalized;
        syncPackToStudyBank(normalized);
        return { ok: true, replaced: true, packId: normalized.packId };
      }
    }
    bucket.packs.push(normalized);
    syncPackToStudyBank(normalized);
    return { ok: true, replaced: false, packId: normalized.packId || null };
  }

  function importPack(packOrJson) {
    try {
      const pack = typeof packOrJson === 'string' ? JSON.parse(packOrJson) : packOrJson;
      return registerPack(pack);
    } catch (e) {
      return { ok: false, error: 'JSON 解析失敗：' + (e && e.message ? e.message : String(e)) };
    }
  }

  function recordLoadError(subject, src) {
    const bucket = ensureSubject(subject);
    if (src && !bucket.errors.includes(src)) {
      bucket.errors.push(src);
    }
  }

  function getLoadErrors(subject) {
    return ensureSubject(subject).errors.slice();
  }

  function matchesFilter(item, filter) {
    if (!filter) return true;
    if (filter.grade && filter.grade !== 'all' && item.grade && item.grade !== filter.grade) {
      return false;
    }
    if (filter.term && filter.term !== 'all' && item.term && item.term !== 'all' && item.term !== filter.term) {
      return false;
    }
    if (filter.stage && filter.stage !== 'all' && item.stage && item.stage !== 'all' && item.stage !== filter.stage) {
      return false;
    }
    if (filter.unit && filter.unit !== 'all' && item.unit && item.unit !== filter.unit) {
      return false;
    }
    return true;
  }

  const VALID_DIFFS = new Set(['basic', 'standard', 'advanced']);

  /**
   * Enforce unified 13+ common fields across all 6 subjects:
   * id, grade, term, stage, bookLabel, subject, unit, lesson, topic, type, diff, tags, prompt, explain
   */
  function normalizeItem(raw, defaults) {
    const def = defaults || {};
    const item = Object.assign({}, def, raw || {});
    const resolvedId = item.id || item.key || '';
    if (resolvedId) {
      item.id = String(resolvedId);
      if (!item.key) item.key = item.id;
    }
    item.grade = String(item.grade || def.grade || 'p5');
    item.term = String(item.term || def.term || 'sem1');
    item.stage = String(item.stage || def.stage || 'all');
    item.book = String(item.book || def.book || '');
    item.bookLabel = String(item.bookLabel || def.bookLabel || item.book || '');
    item.subject = String(item.subject || def.subject || '');
    item.unit = String(item.unit || def.unit || '');
    item.lesson = String(item.lesson || item.chapter || def.lesson || '');
    item.topic = String(
      item.topic ||
      item.chapter ||
      (item.tag && (item.tag.zh || item.tag.en)) ||
      item.deckTitle ||
      item.unitLabel ||
      def.topic ||
      item.lesson ||
      item.unit ||
      ''
    );
    item.type = String(item.type || item.mode || def.type || 'standard');
    item.diff = VALID_DIFFS.has(item.diff) ? item.diff : (VALID_DIFFS.has(def.diff) ? def.diff : 'standard');
    if (Array.isArray(item.tags)) {
      item.tags = item.tags.filter(Boolean).map(String);
    } else {
      const autoTags = [];
      if (item.examTag) autoTags.push(String(item.examTag));
      if (item.stage && item.stage !== 'all') autoTags.push(item.stage);
      item.tags = autoTags;
    }
    if (item.prompt == null) {
      item.prompt = String(
        item.stem ||
        (item.qText && (item.qText.zh || item.qText.en)) ||
        item.statement ||
        item.rawText ||
        item.text ||
        ''
      );
    }
    if (item.explain == null) {
      if (item.steps && Array.isArray(item.steps.zh) && item.steps.zh.length) {
        item.explain = item.steps.zh.join(' ');
      } else if (item.steps && Array.isArray(item.steps.en) && item.steps.en.length) {
        item.explain = item.steps.en.join(' ');
      } else {
        item.explain = String(item.hint && typeof item.hint === 'string' ? item.hint : '');
      }
    }
    return item;
  }

  function mergeArrayById(targetArr, sourceArr, defaults, filter) {
    if (!Array.isArray(sourceArr)) return;
    const indexMap = new Map();
    targetArr.forEach((item, idx) => {
      const k = item && (item.id || item.key);
      if (k) indexMap.set(k, idx);
    });
    sourceArr.forEach((raw) => {
      if (!raw || typeof raw !== 'object') return;
      const item = normalizeItem(raw, defaults);
      if (!matchesFilter(item, filter)) return;
      const k = item.id || item.key;
      if (k && indexMap.has(k)) {
        targetArr[indexMap.get(k)] = item;
      } else {
        if (k) indexMap.set(k, targetArr.length);
        targetArr.push(item);
      }
    });
  }

  function mergeObject(targetObj, sourceObj) {
    if (!sourceObj || typeof sourceObj !== 'object') return;
    Object.keys(sourceObj).forEach((k) => {
      targetObj[k] = sourceObj[k];
    });
  }

  /**
   * Merge all registered packs for a subject, optionally filtered by { grade, term, stage, unit }.
   */
  function getSubjectData(subject, filter) {
    const bucket = ensureSubject(subject);
    const merged = {
      subject: subject,
      packs: bucket.packs.slice(),
      questions: [],
      decks: [],
      lessons: {},
      unitOrder: [],
      passages: {},
      audioScripts: {},
      notes: {},
      svgs: {},
      mockExams: {},
      lessonGroups: [],
      reference: {},
      config: {},
      generators: {},
      reviewPools: {},
      typeLabels: {},
      unitLabels: {},
      legacyIdMap: {}
    };

    const unitOrderSet = new Set();

    bucket.packs.forEach((pack) => {
      const defaults = {
        subject: pack.subject,
        grade: pack.grade,
        term: pack.term,
        stage: pack.stage || (pack.stages.length === 1 ? pack.stages[0] : 'all'),
        book: pack.book || '',
        bookLabel: pack.bookLabel || pack.book || ''
      };

      mergeArrayById(merged.questions, pack.questions, defaults, filter);
      mergeArrayById(merged.decks, pack.decks, defaults, filter);

      if (pack.lessons && typeof pack.lessons === 'object') {
        const orderedKeys = Array.isArray(pack.unitOrder) && pack.unitOrder.length
          ? pack.unitOrder.concat(Object.keys(pack.lessons).filter((k) => !pack.unitOrder.includes(k)))
          : Object.keys(pack.lessons);
        orderedKeys.forEach((uKey) => {
          if (!pack.lessons[uKey]) return;
          const lesson = Object.assign({}, defaults, pack.lessons[uKey]);
          if (matchesFilter(lesson, filter)) {
            merged.lessons[uKey] = lesson;
            if (!unitOrderSet.has(uKey)) {
              unitOrderSet.add(uKey);
              merged.unitOrder.push(uKey);
            }
          }
        });
      }

      if (Array.isArray(pack.lessonGroups)) {
        pack.lessonGroups.forEach((grp) => {
          const exists = merged.lessonGroups.findIndex((g) => g.unitKey === grp.unitKey);
          if (exists >= 0) merged.lessonGroups[exists] = grp;
          else merged.lessonGroups.push(grp);
        });
      }

      mergeObject(merged.passages, pack.passages);
      mergeObject(merged.audioScripts, pack.audioScripts);
      mergeObject(merged.notes, pack.notes);
      mergeObject(merged.svgs, pack.svgs);
      mergeObject(merged.mockExams, pack.mockExams);
      mergeObject(merged.reference, pack.reference);
      mergeObject(merged.config, pack.config);
      mergeObject(merged.generators, pack.generators);
      mergeObject(merged.reviewPools, pack.reviewPools);
      mergeObject(merged.typeLabels, pack.typeLabels);
      mergeObject(merged.unitLabels, pack.unitLabels);
      mergeObject(merged.legacyIdMap, pack.legacyIdMap);
    });

    return merged;
  }

  function hasData(subject) {
    const bucket = ensureSubject(subject);
    return bucket.packs.length > 0 && bucket.errors.length === 0;
  }

  function hasAnyPack(subject) {
    return ensureSubject(subject).packs.length > 0;
  }

  /**
   * Inspect what grades / terms / stages / books are currently loaded for a subject.
   */
  function getAvailableScopes(subject) {
    const bucket = ensureSubject(subject);
    const gradeSet = new Set();
    const termSet = new Set();
    const stageSet = new Set();
    const bookSet = new Set();

    function collectFromItem(item) {
      if (!item || typeof item !== 'object') return;
      if (item.grade) gradeSet.add(item.grade);
      if (item.term && item.term !== 'all' && item.term !== 'year') termSet.add(item.term);
      if (item.stage && item.stage !== 'all') stageSet.add(item.stage);
      if (item.book) bookSet.add(item.book);
    }

    bucket.packs.forEach((p) => {
      if (p.grade) gradeSet.add(p.grade);
      if (p.term && p.term !== 'year' && p.term !== 'all') termSet.add(p.term);
      if (Array.isArray(p.stages)) {
        p.stages.forEach((s) => { if (s && s !== 'all') stageSet.add(s); });
      }
      if (p.book) bookSet.add(p.book);
      if (Array.isArray(p.questions)) p.questions.forEach(collectFromItem);
      if (Array.isArray(p.decks)) p.decks.forEach(collectFromItem);
      if (p.lessons && typeof p.lessons === 'object') {
        Object.keys(p.lessons).forEach((k) => collectFromItem(p.lessons[k]));
      }
    });

    const grades = Array.from(gradeSet).sort();
    const terms = TERM_ORDER.filter((t) => termSet.has(t));
    const stages = STAGE_ORDER.filter((s) => stageSet.has(s));
    const books = Array.from(bookSet);

    return {
      grades: grades,
      terms: terms,
      stages: stages,
      books: books,
      labelZh: formatScopeLabel(grades, terms, stages, 'zh'),
      labelEn: formatScopeLabel(grades, terms, stages, 'en')
    };
  }

  function formatScopeLabel(grades, terms, stages, lang) {
    const isEn = lang === 'en';
    const gLabel = grades.length === 1 && GRADE_META[grades[0]]
      ? (isEn ? GRADE_META[grades[0]].en : GRADE_META[grades[0]].shortZh)
      : (grades.length > 1 ? grades.map((g) => g.toUpperCase()).join('/') : (isEn ? 'P5' : '五'));

    let tLabel = '';
    if (terms.length === 2) {
      tLabel = isEn ? 'Full Year' : '全學年';
    } else if (terms.length === 1 && TERM_META[terms[0]]) {
      tLabel = isEn ? TERM_META[terms[0]].en : (terms[0] === 'sem1' ? '上' : '下');
    }

    let sLabel = '';
    if (stages.length === 4) {
      sLabel = isEn ? 'Stages 1–4' : '第一～四學段';
    } else if (stages.length === 1 && STAGE_META[stages[0]]) {
      sLabel = isEn ? STAGE_META[stages[0]].en : STAGE_META[stages[0]].zh;
    } else if (stages.length > 1) {
      const nums = stages.map((s) => s.replace('s', ''));
      const zhNums = { '1': '一', '2': '二', '3': '三', '4': '四' };
      sLabel = isEn
        ? 'Stages ' + nums[0] + '–' + nums[nums.length - 1]
        : '第' + (zhNums[nums[0]] || nums[0]) + '～' + (zhNums[nums[nums.length - 1]] || nums[nums.length - 1]) + '學段';
    }

    if (isEn) {
      return [gLabel, tLabel, sLabel].filter(Boolean).join(' · ');
    }
    const prefix = (tLabel === '上' || tLabel === '下') ? (gLabel + tLabel) : [gLabel, tLabel].filter(Boolean).join('');
    return [prefix, sLabel].filter(Boolean).join(' · ');
  }

  global.StudyData = {
    STUDY_BANK: STUDY_BANK,
    STAGE_ORDER: STAGE_ORDER,
    TERM_ORDER: TERM_ORDER,
    STAGE_META: STAGE_META,
    TERM_META: TERM_META,
    GRADE_META: GRADE_META,
    registerPack: registerPack,
    importPack: importPack,
    recordLoadError: recordLoadError,
    getLoadErrors: getLoadErrors,
    getSubjectData: getSubjectData,
    hasData: hasData,
    hasAnyPack: hasAnyPack,
    normalizeItem: normalizeItem,
    getAvailableScopes: getAvailableScopes,
    formatScopeLabel: formatScopeLabel
  };
})(window);

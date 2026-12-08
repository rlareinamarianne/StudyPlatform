(function (global) {
  'use strict';

  const SCHEMA_VERSION = 2;
  const DEFAULT_MASTERY_TARGET = 2;
  const SUBJECT_IDS = ['chinese', 'chi_dictation', 'english', 'eng_dictation', 'math', 'gs'];

  const STORAGE_KEYS = {
    chinese: 'sp_v2_chinese',
    chi_dictation: 'sp_v2_chi_dictation',
    english: 'sp_v2_english',
    eng_dictation: 'sp_v2_eng_dictation',
    math: 'sp_v2_math',
    gs: 'sp_v2_gs'
  };

  const LEGACY_KEYS = {
    chinese: 'p5_chinese_5b_stats_v1',
    chi_dictation: 'p5_chi_dictation_t1_p2_clean_v1',
    english: 'p5_eng_5a_workbook_v1',
    eng_dictation: 'p5_eng_dictation_t1_ch4_6_v2',
    math: 'p5_math_5a_workbook_v1',
    gs: 'p5_gs_5a_workbook_v1'
  };

  const LEGACY_RECENT_KEY_ENG = 'p5_eng_5a_recent_keys_v1';

  const SUBJECT_LABELS = {
    chinese: { zh: '中文練習本', en: 'Chinese Workbook' },
    chi_dictation: { zh: '中文默書助手', en: 'Chinese Dictation' },
    english: { zh: 'English Workbook', en: 'English Workbook' },
    eng_dictation: { zh: 'English Dictation', en: 'English Dictation' },
    math: { zh: '數學練習本', en: 'Math Workbook' },
    gs: { zh: '常識練習本', en: 'General Studies Workbook' }
  };

  function safeGetItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  let quotaWarnedThisSession = false;

  function safeSetItem(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (e) {
      if (!quotaWarnedThisSession && global.StudyUI && typeof global.StudyUI.toast === 'function') {
        quotaWarnedThisSession = true;
        global.StudyUI.toast('儲存空間接近上限，建議先返回主頁匯出備份（v2）並清理舊錯題！', { tone: 'warn', duration: 4200 });
      }
      return false;
    }
  }

  /**
   * Namespace unitStats keys by grade & term (e.g. 'p5:sem2:u1') to prevent collisions
   * when sem2 or p6 packs reuse unit codes like 'u1' or 'ch1'.
   * Existing p5:sem1 legacy unprefixed keys remain readable via getUnitStat().
   */
  function makeUnitStatKey(unitKey, grade, term) {
    if (!unitKey) return '';
    if (String(unitKey).includes(':')) return String(unitKey);
    if (grade && term && !(grade === 'p5' && term === 'sem1')) {
      return `${grade}:${term}:${unitKey}`;
    }
    return String(unitKey);
  }

  function getUnitStat(subject, unitKey, grade, term) {
    const rec = load(subject);
    if (!rec.unitStats || !unitKey) return null;
    const namespaced = (grade && term) ? `${grade}:${term}:${unitKey}` : null;
    if (namespaced && rec.unitStats[namespaced]) return rec.unitStats[namespaced];
    return rec.unitStats[unitKey] || null;
  }

  function defaultRecord(subject) {
    return {
      schemaVersion: SCHEMA_VERSION,
      subject: subject,
      totalAnswered: 0,
      totalCorrect: 0,
      totalSessions: 0,
      conqueredCount: 0,
      lastPracticedAt: null,
      unitStats: {},
      wrongItems: {},
      prefs: {
        activeDeckId: null,
        recentIds: []
      }
    };
  }

  function normalizeWrongEntry(subject, id, raw) {
    const entry = raw && typeof raw === 'object' ? raw : {};
    return {
      id: String(entry.id || id),
      legacyId: entry.legacyId ? String(entry.legacyId) : null,
      subject: entry.subject || subject,
      grade: entry.grade || 'p5',
      term: entry.term || 'sem1',
      stage: entry.stage || 'all',
      book: entry.book || '',
      unit: entry.unit || '',
      lesson: entry.lesson || '',
      label: entry.label || '',
      wrongCount: Math.max(1, Number(entry.wrongCount) || 1),
      correctStreak: Math.max(0, Number(entry.correctStreak) || 0),
      masteryTarget: Math.max(1, Number(entry.masteryTarget) || DEFAULT_MASTERY_TARGET),
      lastWrongAt: Number(entry.lastWrongAt) || Date.now(),
      lastPracticedAt: Number(entry.lastPracticedAt) || Number(entry.lastWrongAt) || Date.now(),
      snapshot: entry.snapshot || null
    };
  }

  function normalizeRecord(subject, raw) {
    const base = defaultRecord(subject);
    if (!raw || typeof raw !== 'object') return base;

    base.totalAnswered = Math.max(0, Number(raw.totalAnswered) || 0);
    base.totalCorrect = Math.max(0, Number(raw.totalCorrect) || 0);
    base.totalSessions = Math.max(0, Number(raw.totalSessions) || 0);
    base.conqueredCount = Math.max(0, Number(raw.conqueredCount) || 0);
    base.lastPracticedAt = raw.lastPracticedAt ? Number(raw.lastPracticedAt) : null;

    if (raw.unitStats && typeof raw.unitStats === 'object') {
      Object.keys(raw.unitStats).forEach((uKey) => {
        const u = raw.unitStats[uKey];
        if (u && typeof u === 'object') {
          base.unitStats[uKey] = {
            total: Math.max(0, Number(u.total != null ? u.total : u.totalQ) || 0),
            correct: Math.max(0, Number(u.correct != null ? u.correct : u.correctQ) || 0),
            attempts: Math.max(0, Number(u.attempts) || 0),
            bestScore: Math.max(0, Number(u.bestScore) || 0),
            lastPracticedAt: u.lastPracticedAt ? Number(u.lastPracticedAt) : null
          };
        }
      });
    }

    if (raw.wrongItems && typeof raw.wrongItems === 'object' && !Array.isArray(raw.wrongItems)) {
      Object.keys(raw.wrongItems).forEach((id) => {
        base.wrongItems[id] = normalizeWrongEntry(subject, id, raw.wrongItems[id]);
      });
    }

    if (raw.prefs && typeof raw.prefs === 'object') {
      base.prefs.activeDeckId = raw.prefs.activeDeckId || null;
      base.prefs.recentIds = Array.isArray(raw.prefs.recentIds) ? raw.prefs.recentIds.slice(0, 120) : [];
    }

    return base;
  }

  function migrateFromLegacyObject(subject, d) {
    const rec = defaultRecord(subject);
    if (!d || typeof d !== 'object') return rec;
    const now = Date.now();

    if (subject === 'chinese' || subject === 'gs') {
      rec.totalAnswered = Number(d.totalQ) || 0;
      rec.totalCorrect = Number(d.correctQ) || 0;
      rec.totalSessions = Number(d.sessions) || 0;
      rec.conqueredCount = Number(d.conqueredCount) || 0;
      if (Array.isArray(d.wrongIds)) {
        d.wrongIds.forEach((id) => {
          if (!id) return;
          const sid = String(id);
          rec.wrongItems[sid] = normalizeWrongEntry(subject, sid, {
            id: sid,
            legacyId: sid,
            grade: 'p5',
            term: 'sem1',
            stage: subject === 'chinese' ? 's2' : 'all',
            book: subject === 'chinese' ? '5上2' : '5A',
            wrongCount: 1,
            correctStreak: 0,
            lastWrongAt: now
          });
        });
      }
      return rec;
    }

    if (subject === 'english' || subject === 'math') {
      rec.totalAnswered = Number(d.totalQuestions) || 0;
      rec.totalCorrect = Number(d.totalCorrect) || 0;
      rec.totalSessions = Number(d.totalSessions) || 0;
      rec.conqueredCount = Number(d.conqueredCount) || 0;
      if (d.unitStats && typeof d.unitStats === 'object') {
        Object.keys(d.unitStats).forEach((uKey) => {
          const u = d.unitStats[uKey];
          if (u && typeof u === 'object') {
            rec.unitStats[uKey] = {
              total: Number(u.totalQ) || 0,
              correct: Number(u.correctQ) || 0,
              attempts: Number(u.attempts) || 0,
              bestScore: Number(u.bestScore) || 0,
              lastPracticedAt: null
            };
          }
        });
      }
      if (Array.isArray(d.wrongBank)) {
        d.wrongBank.forEach((item) => {
          if (!item || !item.key) return;
          const sid = String(item.key);
          rec.wrongItems[sid] = normalizeWrongEntry(subject, sid, {
            id: sid,
            legacyId: sid,
            grade: 'p5',
            term: 'sem1',
            stage: 'all',
            book: '5A',
            unit: item.unitKey || '',
            wrongCount: Number(item.wrongCount) || 1,
            correctStreak: 0,
            lastWrongAt: Number(item.lastWrongAt) || now,
            snapshot: item.question || null
          });
        });
      }
      if (subject === 'english') {
        try {
          const recentRaw = safeGetItem(LEGACY_RECENT_KEY_ENG);
          const recentArr = recentRaw ? JSON.parse(recentRaw) : [];
          if (Array.isArray(recentArr)) {
            rec.prefs.recentIds = recentArr.slice(0, 80);
          }
        } catch (e) {}
      }
      return rec;
    }

    if (subject === 'chi_dictation') {
      rec.prefs.activeDeckId = d.activeDeckId || null;
      if (Array.isArray(d.wrongVocab)) {
        d.wrongVocab.forEach((item) => {
          if (!item || !item.text) return;
          const word = String(item.text).trim();
          if (!word) return;
          const sid = 'chi_word:' + word;
          rec.wrongItems[sid] = normalizeWrongEntry(subject, sid, {
            id: sid,
            legacyId: word,
            grade: 'p5',
            term: 'sem1',
            stage: 's2',
            book: 'T1P2',
            unit: item.deckTitle || '',
            label: word,
            wrongCount: 1,
            correctStreak: 0,
            lastWrongAt: now
          });
        });
      }
      return rec;
    }

    if (subject === 'eng_dictation') {
      if (Array.isArray(d.wrongIds)) {
        d.wrongIds.forEach((id) => {
          if (!id) return;
          const sid = String(id);
          const parts = sid.split(':');
          rec.wrongItems[sid] = normalizeWrongEntry(subject, sid, {
            id: sid,
            legacyId: sid,
            grade: 'p5',
            term: 'sem1',
            stage: 's2',
            book: 'T1_Ch4-6',
            unit: parts[1] || '',
            lesson: parts[0] || '',
            wrongCount: 1,
            correctStreak: 0,
            lastWrongAt: now
          });
        });
      }
      return rec;
    }

    return rec;
  }

  function load(subject) {
    const key = STORAGE_KEYS[subject];
    if (!key) return defaultRecord(subject);

    const raw = safeGetItem(key);
    if (raw) {
      try {
        return normalizeRecord(subject, JSON.parse(raw));
      } catch (e) {
        return defaultRecord(subject);
      }
    }

    // Attempt transparent legacy migration
    const legacyKey = LEGACY_KEYS[subject];
    const legacyRaw = legacyKey ? safeGetItem(legacyKey) : null;
    if (legacyRaw) {
      try {
        const migrated = migrateFromLegacyObject(subject, JSON.parse(legacyRaw));
        save(subject, migrated);
        return migrated;
      } catch (e) {
        return defaultRecord(subject);
      }
    }

    return defaultRecord(subject);
  }

  function save(subject, record) {
    const key = STORAGE_KEYS[subject];
    if (!key) return false;
    const normalized = normalizeRecord(subject, record);
    return safeSetItem(key, JSON.stringify(normalized));
  }

  function migrateAllLegacy() {
    SUBJECT_IDS.forEach((subj) => {
      load(subj);
    });
  }

  function findWrongKey(rec, id, legacyId) {
    if (id && rec.wrongItems[id]) return id;
    if (legacyId && rec.wrongItems[legacyId]) return legacyId;
    if (id || legacyId) {
      const keys = Object.keys(rec.wrongItems);
      for (let i = 0; i < keys.length; i++) {
        const entry = rec.wrongItems[keys[i]];
        if (!entry) continue;
        if (id && (entry.id === id || entry.legacyId === id)) return keys[i];
        if (legacyId && (entry.id === legacyId || entry.legacyId === legacyId)) return keys[i];
      }
    }
    return null;
  }

  /**
   * Unified closed-loop answer recorder:
   * - Wrong -> add/increment wrongCount, reset correctStreak = 0
   * - Correct on wrong item -> increment correctStreak; remove & increment conqueredCount once >= masteryTarget (default 2)
   */
  function recordAnswer(subject, opts) {
    const rec = load(subject);
    const now = Date.now();
    const id = String(opts.id || opts.key || '');
    const legacyId = opts.legacyId ? String(opts.legacyId) : null;
    const isCorrect = Boolean(opts.isCorrect);
    const unitKey = makeUnitStatKey(opts.unitKey || opts.unit || '', opts.grade, opts.term);
    const countTotals = opts.countTotals !== false;
    const masteryTarget = Math.max(1, Number(opts.masteryTarget) || DEFAULT_MASTERY_TARGET);
    const maxWrongItems = Number(opts.maxWrongItems) || (opts.snapshot ? 100 : 0);

    if (countTotals) {
      rec.totalAnswered += 1;
      if (isCorrect) rec.totalCorrect += 1;
    }
    rec.lastPracticedAt = now;

    if (unitKey && countTotals) {
      if (!rec.unitStats[unitKey]) {
        rec.unitStats[unitKey] = { total: 0, correct: 0, attempts: 0, bestScore: 0, lastPracticedAt: now };
      }
      rec.unitStats[unitKey].total += 1;
      if (isCorrect) rec.unitStats[unitKey].correct += 1;
      rec.unitStats[unitKey].lastPracticedAt = now;
    }

    const existingKey = findWrongKey(rec, id, legacyId);
    let outcome = {
      status: isCorrect ? 'correct' : 'wrong',
      conquered: false,
      inWrongBank: false,
      wrongCount: 0,
      correctStreak: 0,
      masteryTarget: masteryTarget
    };

    if (isCorrect) {
      if (existingKey) {
        const entry = rec.wrongItems[existingKey];
        entry.correctStreak = (Number(entry.correctStreak) || 0) + 1;
        entry.lastPracticedAt = now;
        const target = Math.max(1, Number(entry.masteryTarget) || masteryTarget);
        if (entry.correctStreak >= target) {
          delete rec.wrongItems[existingKey];
          rec.conqueredCount += 1;
          outcome = {
            status: 'conquered',
            conquered: true,
            inWrongBank: false,
            wrongCount: entry.wrongCount,
            correctStreak: entry.correctStreak,
            masteryTarget: target
          };
        } else {
          outcome = {
            status: 'progress',
            conquered: false,
            inWrongBank: true,
            wrongCount: entry.wrongCount,
            correctStreak: entry.correctStreak,
            masteryTarget: target
          };
        }
      }
    } else if (id) {
      if (existingKey) {
        const entry = rec.wrongItems[existingKey];
        // Re-key to canonical id if matched via legacyId
        if (existingKey !== id) {
          delete rec.wrongItems[existingKey];
          entry.id = id;
          rec.wrongItems[id] = entry;
        }
        entry.wrongCount = (Number(entry.wrongCount) || 0) + 1;
        entry.correctStreak = 0;
        entry.lastWrongAt = now;
        entry.lastPracticedAt = now;
        if (opts.snapshot) entry.snapshot = opts.snapshot;
        if (opts.label) entry.label = opts.label;
        if (opts.unit) entry.unit = opts.unit;
        if (opts.lesson) entry.lesson = opts.lesson;
        if (opts.stage) entry.stage = opts.stage;
        if (opts.term) entry.term = opts.term;
        if (opts.grade) entry.grade = opts.grade;
        if (opts.book) entry.book = opts.book;
        outcome = {
          status: 'wrong',
          conquered: false,
          inWrongBank: true,
          wrongCount: entry.wrongCount,
          correctStreak: 0,
          masteryTarget: entry.masteryTarget || masteryTarget
        };
      } else {
        rec.wrongItems[id] = normalizeWrongEntry(subject, id, {
          id: id,
          legacyId: legacyId,
          subject: subject,
          grade: opts.grade || 'p5',
          term: opts.term || 'sem1',
          stage: opts.stage || 'all',
          book: opts.book || '',
          unit: unitKey,
          lesson: opts.lesson || '',
          label: opts.label || '',
          wrongCount: 1,
          correctStreak: 0,
          masteryTarget: masteryTarget,
          lastWrongAt: now,
          lastPracticedAt: now,
          snapshot: opts.snapshot || null
        });

        // Optional cap (e.g. 60 for large procedural math snapshots)
        if (maxWrongItems > 0) {
          const allKeys = Object.keys(rec.wrongItems);
          if (allKeys.length > maxWrongItems) {
            allKeys
              .sort((a, b) => (rec.wrongItems[b].lastWrongAt || 0) - (rec.wrongItems[a].lastWrongAt || 0))
              .slice(maxWrongItems)
              .forEach((oldKey) => { delete rec.wrongItems[oldKey]; });
          }
        }

        outcome = {
          status: 'wrong',
          conquered: false,
          inWrongBank: true,
          wrongCount: 1,
          correctStreak: 0,
          masteryTarget: masteryTarget
        };
      }
    }

    save(subject, rec);
    return outcome;
  }

  function recordSessionComplete(subject, opts) {
    const rec = load(subject);
    const now = Date.now();
    rec.totalSessions += 1;
    rec.lastPracticedAt = now;

    if (opts && opts.unitKey) {
      const uKey = makeUnitStatKey(opts.unitKey, opts.grade, opts.term);
      if (!rec.unitStats[uKey]) {
        rec.unitStats[uKey] = { total: 0, correct: 0, attempts: 0, bestScore: 0, lastPracticedAt: now };
      }
      rec.unitStats[uKey].attempts += 1;
      rec.unitStats[uKey].lastPracticedAt = now;
      if (typeof opts.scorePct === 'number' && opts.scorePct > rec.unitStats[uKey].bestScore) {
        rec.unitStats[uKey].bestScore = opts.scorePct;
      }
    }

    save(subject, rec);
    return rec;
  }

  function getWrongItems(subject, filter) {
    const rec = load(subject);
    const items = Object.keys(rec.wrongItems).map((k) => rec.wrongItems[k]);
    const filtered = items.filter((item) => {
      if (!filter) return true;
      if (filter.grade && filter.grade !== 'all' && item.grade && item.grade !== filter.grade) return false;
      if (filter.term && filter.term !== 'all' && item.term && item.term !== 'all' && item.term !== filter.term) return false;
      if (filter.stage && filter.stage !== 'all' && item.stage && item.stage !== 'all' && item.stage !== filter.stage) return false;
      if (filter.unit && filter.unit !== 'all' && item.unit && item.unit !== filter.unit) return false;
      return true;
    });
    filtered.sort((a, b) => (b.lastWrongAt || 0) - (a.lastWrongAt || 0));
    return filtered;
  }

  function getWrongItem(subject, id, legacyId) {
    const rec = load(subject);
    const k = findWrongKey(rec, id, legacyId);
    return k ? rec.wrongItems[k] : null;
  }

  function resetStats(subject, opts) {
    const keepWrongItems = !opts || opts.keepWrongItems !== false;
    const prev = load(subject);
    const next = defaultRecord(subject);
    if (keepWrongItems) {
      next.wrongItems = prev.wrongItems;
    }
    next.prefs = prev.prefs;
    save(subject, next);
    return next;
  }

  function clearWrongItems(subject) {
    const rec = load(subject);
    rec.wrongItems = {};
    save(subject, rec);
    return rec;
  }

  function updatePrefs(subject, patch) {
    const rec = load(subject);
    rec.prefs = Object.assign({}, rec.prefs, patch);
    save(subject, rec);
    return rec.prefs;
  }

  function getSummary(subject) {
    const rec = load(subject);
    const wrongCount = Object.keys(rec.wrongItems).length;
    const accuracy = rec.totalAnswered > 0 ? Math.round((rec.totalCorrect / rec.totalAnswered) * 100) : null;
    return {
      subject: subject,
      totalAnswered: rec.totalAnswered,
      totalCorrect: rec.totalCorrect,
      totalSessions: rec.totalSessions,
      conqueredCount: rec.conqueredCount,
      wrongCount: wrongCount,
      accuracy: accuracy,
      lastPracticedAt: rec.lastPracticedAt
    };
  }

  function getAllSummaries() {
    const bySubject = {};
    let totalAnswered = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let totalConquered = 0;
    let lastPracticedAt = null;

    SUBJECT_IDS.forEach((subj) => {
      const s = getSummary(subj);
      bySubject[subj] = s;
      totalAnswered += s.totalAnswered;
      totalCorrect += s.totalCorrect;
      totalWrong += s.wrongCount;
      totalConquered += s.conqueredCount;
      if (s.lastPracticedAt && (!lastPracticedAt || s.lastPracticedAt > lastPracticedAt)) {
        lastPracticedAt = s.lastPracticedAt;
      }
    });

    return {
      bySubject: bySubject,
      overall: {
        totalAnswered: totalAnswered,
        totalCorrect: totalCorrect,
        accuracy: totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null,
        totalWrong: totalWrong,
        totalConquered: totalConquered,
        lastPracticedAt: lastPracticedAt
      }
    };
  }

  function exportBackup() {
    migrateAllLegacy();
    const subjects = {};
    const summary = {};
    SUBJECT_IDS.forEach((subj) => {
      const rec = load(subj);
      subjects[subj] = rec;
      summary[subj] = {
        totalAnswered: rec.totalAnswered,
        totalCorrect: rec.totalCorrect,
        wrongCount: Object.keys(rec.wrongItems).length,
        conqueredCount: rec.conqueredCount
      };
    });
    return {
      app: 'P5_Study_Platform',
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      summary: summary,
      subjects: subjects
    };
  }

  /**
   * Parse and validate either a v2 backup or a legacy v1 backup JSON string.
   */
  function parseBackup(rawText) {
    let parsed;
    try {
      parsed = JSON.parse(String(rawText || ''));
    } catch (e) {
      return { ok: false, error: '檔案格式錯誤，請選擇正確的 JSON 備份檔。' };
    }
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: '備份檔內容為空或格式不正確。' };
    }

    const subjectsToRestore = {};
    let sourceVersion = 1;

    // v2 format
    if (parsed.schemaVersion >= 2 && parsed.subjects && typeof parsed.subjects === 'object') {
      sourceVersion = parsed.schemaVersion;
      SUBJECT_IDS.forEach((subj) => {
        if (parsed.subjects[subj] && typeof parsed.subjects[subj] === 'object') {
          subjectsToRestore[subj] = normalizeRecord(subj, parsed.subjects[subj]);
        }
      });
    } else {
      // Legacy v1 format ({ exportedAt, version: 1, data: { [legacyKey]: ... } })
      const dataObj = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
      SUBJECT_IDS.forEach((subj) => {
        const legacyKey = LEGACY_KEYS[subj];
        const v2Key = STORAGE_KEYS[subj];
        if (dataObj[v2Key] && typeof dataObj[v2Key] === 'object') {
          subjectsToRestore[subj] = normalizeRecord(subj, dataObj[v2Key]);
        } else if (dataObj[legacyKey] && typeof dataObj[legacyKey] === 'object') {
          subjectsToRestore[subj] = migrateFromLegacyObject(subj, dataObj[legacyKey]);
        }
      });
    }

    const subjectList = Object.keys(subjectsToRestore);
    if (subjectList.length === 0) {
      return { ok: false, error: '備份檔案中未找到任何有效的學習紀錄。' };
    }

    let totalAnswered = 0;
    let totalWrong = 0;
    const details = subjectList.map((subj) => {
      const rec = subjectsToRestore[subj];
      const w = Object.keys(rec.wrongItems).length;
      totalAnswered += rec.totalAnswered;
      totalWrong += w;
      return {
        subject: subj,
        name: SUBJECT_LABELS[subj] ? SUBJECT_LABELS[subj].zh : subj,
        totalAnswered: rec.totalAnswered,
        wrongCount: w,
        conqueredCount: rec.conqueredCount
      };
    });

    return {
      ok: true,
      sourceVersion: sourceVersion,
      exportedAt: parsed.exportedAt || null,
      subjectCount: subjectList.length,
      totalAnswered: totalAnswered,
      totalWrong: totalWrong,
      details: details,
      subjects: subjectsToRestore
    };
  }

  function applyBackup(parsedBackup) {
    if (!parsedBackup || !parsedBackup.ok || !parsedBackup.subjects) {
      return { ok: false, restored: 0, details: [] };
    }
    let restored = 0;
    Object.keys(parsedBackup.subjects).forEach((subj) => {
      if (save(subj, parsedBackup.subjects[subj])) {
        restored += 1;
      }
    });
    return {
      ok: restored > 0,
      restored: restored,
      details: parsedBackup.details || []
    };
  }

  global.StudyStorage = {
    SCHEMA_VERSION: SCHEMA_VERSION,
    DEFAULT_MASTERY_TARGET: DEFAULT_MASTERY_TARGET,
    SUBJECT_IDS: SUBJECT_IDS,
    STORAGE_KEYS: STORAGE_KEYS,
    LEGACY_KEYS: LEGACY_KEYS,
    SUBJECT_LABELS: SUBJECT_LABELS,
    load: load,
    save: save,
    migrateAllLegacy: migrateAllLegacy,
    recordAnswer: recordAnswer,
    recordSessionComplete: recordSessionComplete,
    getWrongItems: getWrongItems,
    getWrongItem: getWrongItem,
    makeUnitStatKey: makeUnitStatKey,
    getUnitStat: getUnitStat,
    resetStats: resetStats,
    clearWrongItems: clearWrongItems,
    updatePrefs: updatePrefs,
    getSummary: getSummary,
    getAllSummaries: getAllSummaries,
    exportBackup: exportBackup,
    parseBackup: parseBackup,
    applyBackup: applyBackup
  };
})(window);

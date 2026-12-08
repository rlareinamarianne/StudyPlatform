(function (global) {
  'use strict';

  let activeDialogResolve = null;
  let dialogEl = null;
  let refModalEl = null;
  let toastWrapEl = null;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function ensureDialogEl() {
    if (dialogEl) return dialogEl;
    const wrap = document.createElement('div');
    wrap.className = 'sp-backdrop';
    wrap.id = 'spGlobalDialog';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML = [
      '<div class="sp-dialog">',
      '  <div class="sp-dialog-head">',
      '    <h3 class="sp-dialog-title" id="spDialogTitle"></h3>',
      '    <button type="button" class="sp-dialog-close" id="spDialogClose" aria-label="Close">✕</button>',
      '  </div>',
      '  <div class="sp-dialog-body">',
      '    <div id="spDialogMsg"></div>',
      '    <div class="sp-dialog-detail" id="spDialogDetail" style="display:none;"></div>',
      '  </div>',
      '  <div class="sp-dialog-foot" id="spDialogFoot"></div>',
      '</div>'
    ].join('');
    document.body.appendChild(wrap);

    wrap.addEventListener('click', (e) => {
      if (e.target === wrap) closeDialog(false);
    });
    wrap.querySelector('#spDialogClose').addEventListener('click', () => closeDialog(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && wrap.classList.contains('sp-open')) {
        closeDialog(false);
      }
    });

    dialogEl = wrap;
    return wrap;
  }

  function closeDialog(result) {
    if (!dialogEl) return;
    dialogEl.classList.remove('sp-open');
    const fn = activeDialogResolve;
    activeDialogResolve = null;
    if (typeof fn === 'function') fn(result);
  }

  /**
   * Tablet-friendly double confirmation modal returning Promise<boolean>.
   */
  function confirm(opts) {
    const o = opts || {};
    const isEn = o.lang === 'en';
    const wrap = ensureDialogEl();
    wrap.querySelector('#spDialogTitle').textContent = o.title || (isEn ? 'Please Confirm' : '請確定操作');
    wrap.querySelector('#spDialogMsg').innerHTML = o.messageHtml || escapeHtml(o.message || '');

    const detailEl = wrap.querySelector('#spDialogDetail');
    if (o.detailHtml) {
      detailEl.innerHTML = o.detailHtml;
      detailEl.style.display = '';
    } else if (o.detail) {
      detailEl.textContent = o.detail;
      detailEl.style.display = '';
    } else {
      detailEl.style.display = 'none';
    }

    const foot = wrap.querySelector('#spDialogFoot');
    foot.innerHTML = '';

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'sp-btn';
    cancelBtn.textContent = o.cancelText || (isEn ? 'Cancel' : '取消');
    cancelBtn.addEventListener('click', () => closeDialog(false));

    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'sp-btn ' + (o.danger ? 'sp-btn-danger' : 'sp-btn-primary');
    okBtn.textContent = o.confirmText || (isEn ? 'Confirm' : '確定');
    okBtn.addEventListener('click', () => closeDialog(true));

    foot.appendChild(cancelBtn);
    foot.appendChild(okBtn);

    wrap.classList.add('sp-open');
    return new Promise((resolve) => {
      activeDialogResolve = resolve;
    });
  }

  /**
   * Tablet-friendly alert modal returning Promise<void>.
   */
  function alert(opts) {
    const o = typeof opts === 'string' ? { message: opts } : (opts || {});
    const isEn = o.lang === 'en';
    const wrap = ensureDialogEl();
    wrap.querySelector('#spDialogTitle').textContent = o.title || (isEn ? 'Notice' : '溫馨提示');
    wrap.querySelector('#spDialogMsg').innerHTML = o.messageHtml || escapeHtml(o.message || '');

    const detailEl = wrap.querySelector('#spDialogDetail');
    if (o.detailHtml) {
      detailEl.innerHTML = o.detailHtml;
      detailEl.style.display = '';
    } else if (o.detail) {
      detailEl.textContent = o.detail;
      detailEl.style.display = '';
    } else {
      detailEl.style.display = 'none';
    }

    const foot = wrap.querySelector('#spDialogFoot');
    foot.innerHTML = '';

    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'sp-btn sp-btn-primary';
    okBtn.textContent = o.okText || (isEn ? 'Got it' : '知道了');
    okBtn.addEventListener('click', () => closeDialog(true));
    foot.appendChild(okBtn);

    wrap.classList.add('sp-open');
    return new Promise((resolve) => {
      activeDialogResolve = () => resolve();
    });
  }

  function toast(message, opts) {
    const o = opts || {};
    if (!toastWrapEl) {
      toastWrapEl = document.createElement('div');
      toastWrapEl.className = 'sp-toast-wrap';
      document.body.appendChild(toastWrapEl);
    }
    const el = document.createElement('div');
    el.className = 'sp-toast' + (o.tone ? ' sp-tone-' + o.tone : '');
    el.textContent = message;
    toastWrapEl.appendChild(el);
    requestAnimationFrame(() => el.classList.add('sp-show'));
    const dur = Math.max(1200, Number(o.duration) || 2600);
    setTimeout(() => {
      el.classList.remove('sp-show');
      setTimeout(() => el.remove(), 260);
    }, dur);
  }

  /**
   * Enhance an existing modal (like #notesModal) with consistent Escape + backdrop close behavior.
   */
  function enhanceModal(modalEl, opts) {
    if (!modalEl || modalEl.dataset.spEnhanced === '1') return;
    modalEl.dataset.spEnhanced = '1';
    const o = opts || {};
    const openClass = o.openClass || 'open';

    function closeIt() {
      modalEl.classList.remove(openClass);
      if (typeof o.onClose === 'function') o.onClose();
    }

    if (o.closeBtn) {
      o.closeBtn.addEventListener('click', closeIt);
    }
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeIt();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalEl.classList.contains(openClass)) {
        closeIt();
      }
    });
  }

  /**
   * Unified Reference / Formula Sheet Modal (for pages that don't have a built-in one, e.g. math, eng_dictation).
   */
  function openRefModal(opts) {
    const o = opts || {};
    const tabs = Array.isArray(o.tabs) ? o.tabs : [];
    if (!refModalEl) {
      const wrap = document.createElement('div');
      wrap.className = 'sp-backdrop';
      wrap.id = 'spRefModal';
      wrap.setAttribute('role', 'dialog');
      wrap.setAttribute('aria-modal', 'true');
      wrap.innerHTML = [
        '<div class="sp-dialog sp-dialog-wide">',
        '  <div class="sp-dialog-head">',
        '    <h3 class="sp-dialog-title" id="spRefTitle"></h3>',
        '    <button type="button" class="sp-dialog-close" id="spRefClose" aria-label="Close">✕</button>',
        '  </div>',
        '  <div class="sp-ref-tabs" id="spRefTabs"></div>',
        '  <div class="sp-dialog-body" id="spRefBody"></div>',
        '</div>'
      ].join('');
      document.body.appendChild(wrap);
      enhanceModal(wrap, {
        openClass: 'sp-open',
        closeBtn: wrap.querySelector('#spRefClose')
      });
      refModalEl = wrap;
    }

    refModalEl.querySelector('#spRefTitle').textContent = o.title || (o.lang === 'en' ? 'Quick Reference' : '速查筆記');
    const tabsEl = refModalEl.querySelector('#spRefTabs');
    const bodyEl = refModalEl.querySelector('#spRefBody');
    tabsEl.innerHTML = '';

    let currentKey = o.activeTab || (tabs[0] && tabs[0].key) || '';

    function selectTab(key) {
      currentKey = key;
      tabsEl.querySelectorAll('.sp-ref-tab').forEach((btn) => {
        btn.classList.toggle('sp-active', btn.dataset.tabKey === key);
      });
      const found = tabs.find((t) => t.key === key) || tabs[0];
      bodyEl.innerHTML = found ? (typeof found.render === 'function' ? found.render() : (found.html || '')) : '';
      bodyEl.scrollTop = 0;
    }

    if (tabs.length <= 1) {
      tabsEl.style.display = 'none';
    } else {
      tabsEl.style.display = 'flex';
      tabs.forEach((t) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sp-ref-tab';
        btn.dataset.tabKey = t.key;
        btn.textContent = t.label;
        btn.addEventListener('click', () => selectTab(t.key));
        tabsEl.appendChild(btn);
      });
    }

    selectTab(currentKey);
    refModalEl.classList.add('sp-open');
  }

  function closeRefModal() {
    if (refModalEl) refModalEl.classList.remove('sp-open');
  }

  /**
   * Render friendly load error card when external data files fail to load.
   */
  function renderLoadError(opts) {
    const o = opts || {};
    const isEn = o.lang === 'en';
    const target = o.container || document.body;
    const files = Array.isArray(o.missingFiles) ? o.missingFiles : [];
    const card = document.createElement('div');
    card.className = 'sp-load-error-overlay';
    card.innerHTML = [
      '<h2>' + (isEn ? '⚠️ Unable to Load Study Data' : '⚠️ 題庫資料載入失敗') + '</h2>',
      '<p>' + escapeHtml(
        isEn
          ? 'Some external question bank files for ' + (o.subjectName || 'this module') + ' could not be loaded. Please check that the data folder is intact.'
          : '找不到或無法讀取「' + (o.subjectName || '本科') + '」的外部題庫檔案，請確認 data/ 資料夾是否完整且未移位。'
      ) + '</p>',
      files.length > 0
        ? '<ul>' + files.map((f) => '<li><code>' + escapeHtml(f) + '</code></li>').join('') + '</ul>'
        : '',
      '<div class="sp-load-error-actions">',
      '  <button type="button" class="sp-btn sp-btn-primary" onclick="location.reload()">' + (isEn ? '🔄 Reload Page' : '🔄 重新載入') + '</button>',
      '  <a class="sp-btn" href="index.html" style="text-decoration:none;display:inline-flex;align-items:center;">' + (isEn ? '🏠 Home' : '🏠 返回主頁') + '</a>',
      '</div>'
    ].join('');

    if (o.replaceContainer) {
      target.innerHTML = '';
    }
    target.prepend(card);
    return card;
  }

  /**
   * Format mastery progress badge text/HTML for the 2x consecutive-correct closed loop.
   */
  function formatMasteryBadge(outcome, lang) {
    if (!outcome) return { text: '', html: '' };
    const isEn = lang === 'en';
    const target = outcome.masteryTarget || 2;
    const streak = outcome.correctStreak || 0;

    if (outcome.status === 'conquered') {
      const txt = isEn
        ? '🏆 Conquered! Removed from Wrong Bank'
        : '🏆 已攻克！已移出錯題本';
      return {
        text: txt,
        html: '<span class="sp-streak-pill sp-streak-conquered">' + escapeHtml(txt) + '</span>'
      };
    }
    if (outcome.status === 'progress') {
      const rem = Math.max(1, target - streak);
      const txt = isEn
        ? '🔥 ' + streak + '/' + target + ' Mastery (' + rem + ' more to clear)'
        : '🔥 ' + streak + '/' + target + ' 攻克（再答對 ' + rem + ' 次移出）';
      return {
        text: txt,
        html: '<span class="sp-streak-pill sp-streak-progress">' + escapeHtml(txt) + '</span>'
      };
    }
    if (outcome.status === 'wrong' && outcome.wrongCount > 0) {
      const txt = isEn
        ? '📌 Saved to Wrong Bank (0/' + target + ' Mastery)'
        : '📌 已加入錯題本（0/' + target + ' 攻克）';
      return {
        text: txt,
        html: '<span class="sp-streak-pill sp-streak-wrong">' + escapeHtml(txt) + '</span>'
      };
    }
    return { text: '', html: '' };
  }

  function formatRelativeTime(ts, lang) {
    if (!ts) return lang === 'en' ? 'Not practiced yet' : '尚未練習';
    const diffMs = Date.now() - Number(ts);
    const isEn = lang === 'en';
    if (diffMs < 60 * 1000) return isEn ? 'Just now' : '剛剛';
    const mins = Math.floor(diffMs / 60000);
    if (mins < 60) return isEn ? mins + 'm ago' : mins + ' 分鐘前';
    const hours = Math.floor(mins / 60);
    if (hours < 24) return isEn ? hours + 'h ago' : hours + ' 小時前';
    const days = Math.floor(hours / 24);
    if (days < 7) return isEn ? days + 'd ago' : days + ' 天前';
    const d = new Date(Number(ts));
    const m = d.getMonth() + 1;
    const day = d.getDate();
    return isEn ? m + '/' + day : m + '月' + day + '日';
  }

  global.StudyUI = {
    escapeHtml: escapeHtml,
    confirm: confirm,
    alert: alert,
    toast: toast,
    enhanceModal: enhanceModal,
    openRefModal: openRefModal,
    closeRefModal: closeRefModal,
    renderLoadError: renderLoadError,
    formatMasteryBadge: formatMasteryBadge,
    formatRelativeTime: formatRelativeTime
  };
})(window);

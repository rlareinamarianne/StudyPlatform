(function (global) {
  'use strict';

  var toastTimers = typeof WeakMap === 'function' ? new WeakMap() : null;

  function escapeHtml(value) {
    if (global.StudyUI && typeof global.StudyUI.escapeHtml === 'function') {
      return global.StudyUI.escapeHtml(value == null ? '' : String(value));
    }
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(arr) {
    var list = Array.isArray(arr) ? arr.slice() : [];
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  function formatMMSS(totalSec) {
    var s = Math.max(0, Math.floor(Number(totalSec) || 0));
    var mm = String(Math.floor(s / 60)).padStart(2, '0');
    var ss = String(s % 60).padStart(2, '0');
    return mm + ':' + ss;
  }

  function showToast(elOrId, msg, durationMs) {
    var el = typeof elOrId === 'string' ? document.getElementById(elOrId) : elOrId;
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimers) {
      var prev = toastTimers.get(el);
      if (prev) clearTimeout(prev);
      toastTimers.set(el, setTimeout(function () {
        el.classList.remove('show');
      }, durationMs || 2600));
    } else {
      setTimeout(function () { el.classList.remove('show'); }, durationMs || 2600);
    }
  }

  function createExamTimer(opts) {
    var timerId = null;
    function stop() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }
    function start() {
      stop();
      var pill = typeof opts.getPill === 'function' ? opts.getPill() : opts.pillEl;
      if (pill) pill.classList.remove('urgent');
      var limitMin = typeof opts.getLimitMin === 'function' ? Number(opts.getLimitMin()) : 0;
      var limitSec = limitMin > 0 ? limitMin * 60 : 0;
      var tick = function () {
        var startTime = typeof opts.getStartTime === 'function' ? opts.getStartTime() : Date.now();
        var elapsed = Math.max(0, Math.floor((Date.now() - startTime) / 1000));
        if (limitSec > 0) {
          var rem = Math.max(0, limitSec - elapsed);
          if (pill) {
            pill.textContent = '⏳ ' + formatMMSS(rem);
            pill.classList.toggle('urgent', rem <= 60);
          }
          if (rem <= 0) {
            stop();
            if (typeof opts.onExpire === 'function') opts.onExpire();
          }
        } else if (pill) {
          pill.textContent = '⏱️ ' + formatMMSS(elapsed);
        }
      };
      tick();
      timerId = setInterval(tick, 1000);
    }
    return { start: start, stop: stop };
  }

  function bindScopeBackLinks(subjectId, selector) {
    if (!global.StudyScope || typeof global.StudyScope.buildLink !== 'function') return;
    var activeScope = typeof global.StudyScope.getActiveScope === 'function'
      ? global.StudyScope.getActiveScope(subjectId)
      : null;
    if (!activeScope) return;
    var links = document.querySelectorAll(selector || 'a.hub-back-link, a.hub-link');
    links.forEach(function (a) {
      var rawHref = a.getAttribute('href') || 'index.html';
      a.setAttribute('href', global.StudyScope.buildLink(rawHref, activeScope));
    });
  }

  function compressImageFile(file, options) {
    var opts = options || {};
    var maxEdge = opts.maxEdge || 1280;
    var quality = typeof opts.quality === 'number' ? opts.quality : 0.78;
    var mimeType = opts.mimeType || 'image/jpeg';

    return new Promise(function (resolve) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0) {
        resolve('');
        return;
      }

      var objectUrl = '';
      var fallbackRead = function () {
        if (objectUrl) {
          try { URL.revokeObjectURL(objectUrl); } catch (_) {}
        }
        var reader = new FileReader();
        reader.onload = function () {
          resolve(typeof reader.result === 'string' ? reader.result : '');
        };
        reader.onerror = function () { resolve(''); };
        reader.readAsDataURL(file);
      };

      if (typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
        fallbackRead();
        return;
      }

      objectUrl = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;
          if (!w || !h) {
            fallbackRead();
            return;
          }
          var scale = Math.min(1, maxEdge / Math.max(w, h));
          var targetW = Math.max(1, Math.round(w * scale));
          var targetH = Math.max(1, Math.round(h * scale));
          var canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          var ctx = canvas.getContext('2d');
          if (!ctx) {
            fallbackRead();
            return;
          }
          ctx.drawImage(img, 0, 0, targetW, targetH);
          var out = canvas.toDataURL(mimeType, quality);
          try { URL.revokeObjectURL(objectUrl); } catch (_) {}
          resolve(out || '');
        } catch (_) {
          fallbackRead();
        }
      };
      img.onerror = fallbackRead;
      img.src = objectUrl;
    });
  }

  function registerSW() {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    if (!global.location || (global.location.protocol !== 'https:' && global.location.protocol !== 'http:')) return;
    global.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  global.StudyWorkbook = {
    escapeHtml: escapeHtml,
    shuffle: shuffle,
    formatMMSS: formatMMSS,
    showToast: showToast,
    createExamTimer: createExamTimer,
    bindScopeBackLinks: bindScopeBackLinks,
    compressImageFile: compressImageFile,
    registerSW: registerSW
  };
})(window);

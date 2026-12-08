(function (global) {
  'use strict';

  const synth = ('speechSynthesis' in global) ? global.speechSynthesis : null;
  let paused = false;
  let token = 0;

  function pickVoice(lang) {
    if (!synth) return null;
    const voices = synth.getVoices() || [];
    const target = String(lang || 'zh-HK').toLowerCase();
    if (target === 'zh-hk') {
      return voices.find((v) => v.lang.toLowerCase() === 'zh-hk')
        || voices.find((v) => v.lang.toLowerCase().includes('hk') || v.name.includes('Cantonese') || v.name.includes('粵'))
        || voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
    }
    return voices.find((v) => v.lang.toLowerCase() === target)
      || voices.find((v) => v.lang.toLowerCase().startsWith(target.split('-')[0]));
  }

  function isActive() {
    return Boolean(synth && (synth.speaking || synth.pending || paused));
  }

  function isPaused() {
    return paused;
  }

  function stop(onStateChange) {
    token++;
    paused = false;
    if (synth) {
      try { synth.cancel(); } catch (e) {}
    }
    if (typeof onStateChange === 'function') onStateChange(false, false);
  }

  function speak(text, opts) {
    if (!synth || !text) return false;
    const o = opts || {};
    token++;
    const myToken = token;
    paused = false;
    try { synth.cancel(); } catch (e) {}

    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = o.lang || 'zh-HK';
    u.rate = Number(o.rate) || 0.94;
    u.pitch = Number(o.pitch) || 1.0;
    const v = pickVoice(u.lang);
    if (v) u.voice = v;

    u.onstart = () => {
      if (myToken !== token) return;
      if (typeof o.onStateChange === 'function') o.onStateChange(true, false);
      if (typeof o.onStart === 'function') o.onStart();
    };
    u.onend = () => {
      if (myToken !== token) return;
      paused = false;
      if (typeof o.onStateChange === 'function') o.onStateChange(false, false);
      if (typeof o.onEnd === 'function') o.onEnd();
    };
    u.onerror = () => {
      if (myToken !== token) return;
      paused = false;
      if (typeof o.onStateChange === 'function') o.onStateChange(false, false);
      if (typeof o.onError === 'function') o.onError();
    };

    try {
      synth.speak(u);
      if (typeof o.onStateChange === 'function') o.onStateChange(true, false);
      return true;
    } catch (e) {
      paused = false;
      if (typeof o.onStateChange === 'function') o.onStateChange(false, false);
      return false;
    }
  }

  function togglePause(onStateChange) {
    if (!synth) return false;
    if (!paused && synth.speaking) {
      try { synth.pause(); } catch (e) {}
      paused = true;
    } else if (paused) {
      try { synth.resume(); } catch (e) {}
      paused = false;
    }
    if (typeof onStateChange === 'function') onStateChange(isActive(), paused);
    return paused;
  }

  global.addEventListener('pagehide', () => stop());
  global.addEventListener('beforeunload', () => stop());

  global.StudyTTS = {
    supported: Boolean(synth),
    pickVoice: pickVoice,
    speak: speak,
    stop: stop,
    togglePause: togglePause,
    isActive: isActive,
    isPaused: isPaused
  };
})(window);

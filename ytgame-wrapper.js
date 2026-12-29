// ============================================
// YouTube Playables SDK Wrapper
// Safely handles YouTube's environment when published,
// and falls back to localStorage when testing locally.
// ============================================

const YTBridge = (() => {
  const SAVE_KEY = "shabdrush_save_v1";
  const yt = typeof globalThis !== "undefined" ? globalThis.ytgame : undefined;
  const inPlayables = Boolean(yt && yt.IN_PLAYABLES_ENV);

  let audioEnabled = true;
  let paused = false;
  const pauseListeners = [];
  const resumeListeners = [];
  const audioListeners = [];

  function init() {
    if (!inPlayables) {
      return;
    }

    try {
      if (yt.system && typeof yt.system.isAudioEnabled === "function") {
        audioEnabled = yt.system.isAudioEnabled();
      }

      if (yt.system && typeof yt.system.onAudioEnabledChange === "function") {
        yt.system.onAudioEnabledChange((enabled) => {
          audioEnabled = Boolean(enabled);
          audioListeners.forEach((fn) => fn(audioEnabled));
        });
      }

      if (yt.system && typeof yt.system.onPause === "function") {
        yt.system.onPause(() => {
          paused = true;
          pauseListeners.forEach((fn) => fn());
        });
      }

      if (yt.system && typeof yt.system.onResume === "function") {
        yt.system.onResume(() => {
          paused = false;
          resumeListeners.forEach((fn) => fn());
        });
      }
    } catch (err) {
      console.warn("YTBridge init warning:", err);
    }
  }

  function firstFrameReady() {
    if (inPlayables && yt.game && typeof yt.game.firstFrameReady === "function") {
      yt.game.firstFrameReady();
    }
  }

  function gameReady() {
    if (inPlayables && yt.game && typeof yt.game.gameReady === "function") {
      yt.game.gameReady();
    }
  }

  async function loadSave(defaultSave) {
    try {
      if (inPlayables && yt.game && typeof yt.game.loadData === "function") {
        const raw = await yt.game.loadData();
        if (raw) {
          return { ...defaultSave, ...JSON.parse(raw) };
        }
        return { ...defaultSave };
      }

      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        return { ...defaultSave, ...JSON.parse(raw) };
      }
    } catch (err) {
      console.warn("YTBridge loadSave fallback:", err);
    }
    return { ...defaultSave };
  }

  async function save(data) {
    try {
      const json = JSON.stringify(data);
      if (inPlayables && yt.game && typeof yt.game.saveData === "function") {
        await yt.game.saveData(json);
        return;
      }
      localStorage.setItem(SAVE_KEY, json);
    } catch (err) {
      console.warn("YTBridge save warning:", err);
    }
  }

  function onPause(fn) {
    pauseListeners.push(fn);
  }

  function onResume(fn) {
    resumeListeners.push(fn);
  }

  function onAudioChange(fn) {
    audioListeners.push(fn);
  }

  return {
    init,
    firstFrameReady,
    gameReady,
    loadSave,
    save,
    onPause,
    onResume,
    onAudioChange,
    isAudioEnabled: () => audioEnabled,
    isPaused: () => paused,
    isInPlayables: () => inPlayables
  };
})();

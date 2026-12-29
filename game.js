// ============================================
// ShabdRush (शब्द रश) — Psychology-Backed Engine
// 4 Mini-Games · Journey Map · Spaced Repetition
// Streak Shield · Badges · Confetti · YT Playables
// ============================================

(() => {
  const DEFAULT_SAVE = {
    highScore: 0,
    coins: 0,
    bestStreak: 0,
    shields: 1,
    unlockedWorld: 1,
    worldStars: {},
    badges: [],
    reviewQueue: [], // [{ mode: "shabd"|"trap"|"grammar", itemId: "..." }]
    totalCorrect: 0,
    dailyDate: "",
    dailyCount: 0,
    dailyClaimed: false,
    dayStreak: 1,
    lastPlayDate: "",
    theme: "saffron",
    ownedThemes: ["saffron"]
  };
  const DAILY_GOAL_TARGET = 10;
  const SHIELD_COST = 40;

  // DOM refs
  const confettiCanvas = document.getElementById("confettiCanvas");
  const confettiCtx = confettiCanvas.getContext("2d");

  const homeScreen = document.getElementById("homeScreen");
  const playScreen = document.getElementById("playScreen");
  const resultScreen = document.getElementById("resultScreen");
  const pauseOverlay = document.getElementById("pauseOverlay");
  const toastEl = document.getElementById("toast");

  const homeBtn = document.getElementById("homeBtn");
  const soundBtn = document.getElementById("soundBtn");
  const resumeBtn = document.getElementById("resumeBtn");
  const playerTitlePill = document.getElementById("playerTitlePill");

  const coinsVal = document.getElementById("coinsVal");
  const homeBestStreak = document.getElementById("homeBestStreak");
  const shieldsVal = document.getElementById("shieldsVal");
  const homeStarsTotal = document.getElementById("homeStarsTotal");
  const recallBanner = document.getElementById("recallBanner");
  const recallCountText = document.getElementById("recallCountText");
  const journeyList = document.getElementById("journeyList");
  const badgesRow = document.getElementById("badgesRow");

  const hudScore = document.getElementById("hudScore");
  const hudStreak = document.getElementById("hudStreak");
  const streakChip = document.getElementById("streakChip");
  const hudRightLabel = document.getElementById("hudRightLabel");
  const hudRightValue = document.getElementById("hudRightValue");
  const progressBar = document.getElementById("progressBar");
  const progressFill = document.getElementById("progressFill");

  // Mode views
  const shabdView = document.getElementById("shabdView");
  const sentenceView = document.getElementById("sentenceView");
  const chatView = document.getElementById("chatView");
  const trapView = document.getElementById("trapView");
  const grammarView = document.getElementById("grammarView");

  // Grammar refs
  const grammarTag = document.getElementById("grammarTag");
  const grammarHintBtn = document.getElementById("grammarHintBtn");
  const grammarHindi = document.getElementById("grammarHindi");
  const grammarHinglish = document.getElementById("grammarHinglish");
  const grammarBlank = document.getElementById("grammarBlank");
  const grammarInlineRule = document.getElementById("grammarInlineRule");
  const grammarOptions = document.getElementById("grammarOptions");

  // Pocket Guide refs
  const guideBtn = document.getElementById("guideBtn");
  const guideOverlay = document.getElementById("guideOverlay");
  const closeGuideBtn = document.getElementById("closeGuideBtn");
  const guideBody = document.getElementById("guideBody");
  const guideTabs = Array.from(document.querySelectorAll(".guide-tab"));

  // Daily Goal, Quick Mix, Listen & Reset refs
  const dailyGoalCard = document.getElementById("dailyGoalCard");
  const dailyGoalTitle = document.getElementById("dailyGoalTitle");
  const dailyGoalReward = document.getElementById("dailyGoalReward");
  const dailyGoalFill = document.getElementById("dailyGoalFill");
  const quickMixBtn = document.getElementById("quickMixBtn");
  const listenBtn = document.getElementById("listenBtn");
  const slowListenBtn = document.getElementById("slowListenBtn");
  const masterySummary = document.getElementById("masterySummary");
  const resetProgressBtn = document.getElementById("resetProgressBtn");
  const resetOverlay = document.getElementById("resetOverlay");
  const cancelResetBtn = document.getElementById("cancelResetBtn");
  const confirmResetBtn = document.getElementById("confirmResetBtn");

  // Mascot, Shop, Pairs & Certificate refs
  const mascotText = document.getElementById("mascotText");
  const shopBtn = document.getElementById("shopBtn");
  const shopOverlay = document.getElementById("shopOverlay");
  const closeShopBtn = document.getElementById("closeShopBtn");
  const shopCoinsVal = document.getElementById("shopCoinsVal");
  const shopBody = document.getElementById("shopBody");
  const pairsBtn = document.getElementById("pairsBtn");
  const pairsView = document.getElementById("pairsView");
  const pairsHindiCol = document.getElementById("pairsHindiCol");
  const pairsEngCol = document.getElementById("pairsEngCol");
  const certBanner = document.getElementById("certBanner");
  const certOverlay = document.getElementById("certOverlay");
  const closeCertBtn = document.getElementById("closeCertBtn");
  const certTitle = document.getElementById("certTitle");
  const certStats = document.getElementById("certStats");
  const certDate = document.getElementById("certDate");

  // Shabd Pop refs
  const shabdTag = document.getElementById("shabdTag");
  const shabdEmoji = document.getElementById("shabdEmoji");
  const shabdHindi = document.getElementById("shabdHindi");
  const shabdHinglish = document.getElementById("shabdHinglish");
  const shabdOptions = document.getElementById("shabdOptions");

  // Sentence Flip refs
  const sentHindi = document.getElementById("sentHindi");
  const sentHinglish = document.getElementById("sentHinglish");
  const buildZone = document.getElementById("buildZone");
  const tileBank = document.getElementById("tileBank");
  const clearSentenceBtn = document.getElementById("clearSentenceBtn");
  const checkSentenceBtn = document.getElementById("checkSentenceBtn");

  // Situation Chat refs
  const chatAvatar = document.getElementById("chatAvatar");
  const chatSceneTitle = document.getElementById("chatSceneTitle");
  const chatSceneSub = document.getElementById("chatSceneSub");
  const confidenceVal = document.getElementById("confidenceVal");
  const chatThread = document.getElementById("chatThread");
  const chatChoices = document.getElementById("chatChoices");

  // Trap Buster refs
  const bossCard = document.getElementById("bossCard");
  const bossEmoji = document.getElementById("bossEmoji");
  const bossName = document.getElementById("bossName");
  const bossHpFill = document.getElementById("bossHpFill");
  const playerHearts = document.getElementById("playerHearts");
  const trapHindi = document.getElementById("trapHindi");
  const trapHinglish = document.getElementById("trapHinglish");
  const trapChoices = document.getElementById("trapChoices");

  // Feedback bar
  const feedbackBar = document.getElementById("feedbackBar");
  const feedbackTitle = document.getElementById("feedbackTitle");
  const feedbackBody = document.getElementById("feedbackBody");
  const nextBtn = document.getElementById("nextBtn");

  // Results refs
  const resultEmoji = document.getElementById("resultEmoji");
  const resultTitle = document.getElementById("resultTitle");
  const resultSub = document.getElementById("resultSub");
  const resultStars = document.getElementById("resultStars");
  const resScore = document.getElementById("resScore");
  const resCoins = document.getElementById("resCoins");
  const resStreak = document.getElementById("resStreak");
  const unlockNote = document.getElementById("unlockNote");
  const teaserNote = document.getElementById("teaserNote");
  const nextWorldBtn = document.getElementById("nextWorldBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const backHomeBtn = document.getElementById("backHomeBtn");

  // State
  let saveData = { ...DEFAULT_SAVE };
  let localMute = false;
  let audioCtx = null;
  let toastTimer = null;

  let activeWorld = null;
  let isRecallMode = false;
  let isQuickMix = false;
  let isPairsMode = false;
  let pairsSelectedHi = null;
  let pairsSelectedEn = null;
  let pairsMatched = 0;
  let pairsStartMs = 0;
  let lastSpokenText = "";
  let lastSpokenItemId = "";
  let activeAudioEl = null;
  let roundQueue = [];
  let qIndex = 0;
  let totalSteps = 0;
  let score = 0;
  let roundCoins = 0;
  let streak = 0;
  let roundBestStreak = 0;
  let correctCount = 0;
  let answered = false;
  let nextAction = null;

  // Sentence Flip state
  let sentTiles = [];
  let placedIndices = [];

  // Chat state
  let chatTurnIndex = 0;
  let confidence = 100;

  // Boss state
  let hearts = 3;
  let bossHp = 100;

  // Lookup maps
  const itemLookup = new Map();
  const allShabdEnglish = [];
  WORLDS.forEach((w) => {
    w.items.forEach((item) => {
      itemLookup.set(item.id, { mode: w.mode, item, world: w });
      if (w.mode === "shabd") allShabdEnglish.push(item.english);
    });
  });

  // ============================================
  // Audio (Offline Web Audio API — 0 KB files!)
  // ============================================
  function isSoundOn() {
    return !localMute && YTBridge.isAudioEnabled() && !YTBridge.isPaused();
  }

  function playTone(freq, duration, type = "sine", volume = 0.12, delay = 0) {
    if (!isSoundOn()) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      const t = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(volume, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + duration);
    } catch {
      // ignore
    }
  }

  const sfxTap = () => playTone(440, 0.05, "sine", 0.06);
  const sfxCorrect = () => {
    playTone(523.25, 0.11, "triangle", 0.13, 0);
    playTone(659.25, 0.16, "triangle", 0.13, 0.08);
  };
  const sfxBonus = () => {
    playTone(587.33, 0.1, "triangle", 0.13, 0);
    playTone(783.99, 0.12, "triangle", 0.13, 0.07);
    playTone(987.77, 0.18, "triangle", 0.13, 0.14);
  };
  const sfxGentleWrong = () => {
    playTone(260, 0.14, "sine", 0.09, 0);
    playTone(220, 0.2, "sine", 0.09, 0.1);
  };
  const sfxShield = () => {
    playTone(392, 0.12, "triangle", 0.14, 0);
    playTone(523.25, 0.18, "triangle", 0.14, 0.08);
  };
  const sfxWin = () => {
    playTone(523.25, 0.13, "triangle", 0.13, 0);
    playTone(659.25, 0.13, "triangle", 0.13, 0.1);
    playTone(783.99, 0.13, "triangle", 0.13, 0.2);
    playTone(1046.5, 0.28, "triangle", 0.15, 0.3);
  };

  function updateSoundBtn() {
    soundBtn.textContent = !localMute && YTBridge.isAudioEnabled() ? "🔊" : "🔇";
  }

  // ============================================
  // Confetti Juice (Pure Canvas)
  // ============================================
  function launchConfetti() {
    const w = (confettiCanvas.width = window.innerWidth);
    const h = (confettiCanvas.height = window.innerHeight);
    const colors = ["#f97316", "#eab308", "#10b981", "#3b82f6", "#ec4899", "#8b5cf6"];
    const pieces = Array.from({ length: 65 }, () => ({
      x: Math.random() * w,
      y: -20 - Math.random() * h * 0.3,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      size: 6 + Math.random() * 6,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 10,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frames = 0;
    function tick() {
      frames += 1;
      confettiCtx.clearRect(0, 0, w, h);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        confettiCtx.save();
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate((p.rot * Math.PI) / 180);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        confettiCtx.restore();
      });
      if (frames < 110) {
        requestAnimationFrame(tick);
      } else {
        confettiCtx.clearRect(0, 0, w, h);
      }
    }
    requestAnimationFrame(tick);
  }

  // ============================================
  // Helpers
  // ============================================
  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2300);
  }

  function showScreen(target) {
    [homeScreen, playScreen, resultScreen].forEach((s) =>
      s.classList.toggle("active", s === target)
    );
  }

  function haptic(pattern) {
    try {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        navigator.vibrate(pattern);
      }
    } catch {
      // safe no-op
    }
  }

  function applyTheme(themeId) {
    document.body.setAttribute("data-theme", themeId || "saffron");
  }

  function updateDayStreak() {
    const today = todayKey();
    if (!saveData.lastPlayDate) {
      saveData.lastPlayDate = today;
      saveData.dayStreak = 1;
      return;
    }
    if (saveData.lastPlayDate === today) return;

    const prev = new Date(saveData.lastPlayDate + "T00:00:00");
    const now = new Date(today + "T00:00:00");
    const diffDays = Math.round((now - prev) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      saveData.dayStreak = (saveData.dayStreak || 1) + 1;
      showToast(`🔥 Day ${saveData.dayStreak} Streak!`);
    } else if (diffDays > 1 && saveData.shields > 0) {
      saveData.shields -= 1;
      showToast("🛡️ Streak Shield saved your Day Streak!");
    } else if (diffDays > 1) {
      saveData.dayStreak = 1;
    }
    saveData.lastPlayDate = today;
  }

  function updateMascotHome(clearedWorlds) {
    if (clearedWorlds >= WORLDS.length) {
      mascotText.textContent = "Shabash champion! You beat all 8 worlds — check your Certificate! 🎓";
    } else if (saveData.reviewQueue.length > 0) {
      mascotText.textContent = "Psst! Tap 2× Bonus Recall to lock missed words into memory!";
    } else if (saveData.dailyClaimed) {
      mascotText.textContent = "Daily Goal crushed! Try Tap Pairs or explore the next world!";
    } else if (saveData.dayStreak >= 3) {
      mascotText.textContent = `Amazing ${saveData.dayStreak}-day streak! Keep the fire going! 🔥`;
    } else {
      mascotText.textContent = "Namaste! Just 1 minute today makes your English stronger! 💪";
    }
  }

  function showMode(target) {
    [shabdView, sentenceView, chatView, trapView, grammarView, pairsView].forEach((v) =>
      v.classList.toggle("hidden", v !== target)
    );
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function syncDailyGoal() {
    const today = todayKey();
    if (saveData.dailyDate !== today) {
      saveData.dailyDate = today;
      saveData.dailyCount = 0;
      saveData.dailyClaimed = false;
    }
  }

  function pickEnglishVoice() {
    try {
      const voices = window.speechSynthesis.getVoices() || [];
      return (
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en-in")) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en-gb")) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en-us")) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en")) ||
        null
      );
    } catch {
      return null;
    }
  }

  function setSpeakingUI(active) {
    listenBtn.classList.toggle("speaking", active);
    slowListenBtn.classList.toggle("speaking", active);
  }

  function speakWithTTS(text, slow = false) {
    if (!text || !isSoundOn()) return;
    try {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const voice = pickEnglishVoice();
      if (voice) utter.voice = voice;
      utter.lang = voice ? voice.lang : "en-IN";
      utter.rate = slow ? 0.6 : 0.92;
      utter.onstart = () => setSpeakingUI(true);
      utter.onend = () => setSpeakingUI(false);
      utter.onerror = () => setSpeakingUI(false);
      window.speechSynthesis.speak(utter);
    } catch {
      setSpeakingUI(false);
    }
  }

  // Set to true ONLY after placing MP3 files inside an audio/ folder (e.g., audio/w1_1.mp3)
  // Keeping this false prevents 404 console errors in YouTube's Playables Test Suite.
  const HAS_LOCAL_AUDIO_FILES = false;

  // Plays local MP3 (audio/<id>.mp3) if enabled, else falls back cleanly to browser TTS.
  function playPronunciation(text, itemId = "", slow = false) {
    if (!isSoundOn()) return;
    if (activeAudioEl) {
      activeAudioEl.pause();
      activeAudioEl = null;
    }

    if (HAS_LOCAL_AUDIO_FILES && itemId) {
      const audio = new Audio(`audio/${itemId}.mp3`);
      audio.playbackRate = slow ? 0.72 : 1.0;
      activeAudioEl = audio;
      audio.onplay = () => setSpeakingUI(true);
      audio.onended = () => setSpeakingUI(false);
      audio.onerror = () => {
        activeAudioEl = null;
        speakWithTTS(text, slow);
      };
      audio.play().catch(() => {
        activeAudioEl = null;
        speakWithTTS(text, slow);
      });
      return;
    }

    speakWithTTS(text, slow);
  }

  function currentTitle() {
    if (saveData.badges.includes("fluent_pro")) return "Fluent Pro";
    if (saveData.badges.includes("grammar_pro")) return "Grammar Pro";
    if (saveData.badges.includes("preposition_ninja")) return "Prep Ninja";
    if (saveData.badges.includes("tense_master")) return "Tense Master";
    if (saveData.badges.includes("trap_buster")) return "Trap Buster";
    if (saveData.badges.includes("daily_talker")) return "Daily Talker";
    if (saveData.badges.includes("sentence_builder")) return "Sentence Builder";
    if (saveData.badges.includes("shuruat_star")) return "Shuruat Star";
    return "Beginner";
  }

  function addToReviewQueue(mode, itemId) {
    if (mode !== "shabd" && mode !== "trap" && mode !== "grammar") return;
    if (!saveData.reviewQueue.some((r) => r.itemId === itemId)) {
      saveData.reviewQueue.push({ mode, itemId });
      if (saveData.reviewQueue.length > 20) saveData.reviewQueue.shift();
    }
  }

  function removeFromReviewQueue(itemId) {
    saveData.reviewQueue = saveData.reviewQueue.filter((r) => r.itemId !== itemId);
  }

  function awardBadge(badgeId) {
    if (!badgeId || saveData.badges.includes(badgeId)) return null;
    saveData.badges.push(badgeId);
    const b = BADGES.find((x) => x.id === badgeId);
    if (b) showToast(`${b.icon} Badge Unlocked: ${b.label}!`);
    return b;
  }

  function handleCorrect(basePoints = 10, baseCoins = 2) {
    streak += 1;
    roundBestStreak = Math.max(roundBestStreak, streak);
    correctCount += 1;
    saveData.totalCorrect += 1;

    syncDailyGoal();
    saveData.dailyCount += 1;
    if (saveData.dailyCount >= DAILY_GOAL_TARGET && !saveData.dailyClaimed) {
      saveData.dailyClaimed = true;
      roundCoins += 25;
      showToast("🎯 Daily Goal Hit! +25 🪙 Bonus!");
    }

    const bonus = streak >= 3 ? 5 : 0;
    const mult = isRecallMode ? 2 : 1;
    const pts = (basePoints + bonus) * mult;
    const coins = baseCoins * mult;
    score += pts;
    roundCoins += coins;

    if (streak === 4 && saveData.shields < 2) {
      saveData.shields += 1;
      showToast("🛡️ Streak Shield Earned!");
    }
    if (streak >= 5) awardBadge("streak_hero");

    if (isRecallMode || bonus > 0) sfxBonus();
    else sfxCorrect();
    haptic(25);

    return { pts, coins, bonus };
  }

  function handleMiss(mode, itemId) {
    if (mode && itemId) addToReviewQueue(mode, itemId);
    let shielded = false;
    haptic([25, 40, 25]);
    if (streak >= 2 && saveData.shields > 0) {
      saveData.shields -= 1;
      shielded = true;
      sfxShield();
      showToast("🛡️ Streak Shield saved your streak!");
    } else {
      streak = 0;
      sfxGentleWrong();
    }
    return shielded;
  }

  function updateHud(rightLabel = "Step", rightVal = null) {
    hudScore.textContent = String(score);
    hudStreak.textContent = String(streak);
    streakChip.classList.toggle("hot", streak >= 3);
    hudRightLabel.textContent = rightLabel;
    hudRightValue.textContent = rightVal || `${Math.min(qIndex + 1, totalSteps)}/${totalSteps}`;
    const pct = totalSteps > 0 ? Math.round((qIndex / totalSteps) * 100) : 0;
    progressFill.style.width = `${pct}%`;
    progressBar.setAttribute("aria-valuenow", String(pct));
  }

  function showFeedback(isGood, title, body, btnText, onNext, speakText = "", speakItemId = "") {
    feedbackBar.classList.toggle("gentle", !isGood);
    feedbackTitle.textContent = title;
    feedbackBody.textContent = body;
    nextBtn.textContent = btnText;
    nextAction = onNext;

    lastSpokenText = speakText || "";
    lastSpokenItemId = speakItemId || "";
    const canSpeak = Boolean(lastSpokenText);
    listenBtn.classList.toggle("hidden", !canSpeak);
    slowListenBtn.classList.toggle("hidden", !canSpeak);
    setSpeakingUI(false);

    feedbackBar.classList.remove("hidden");
  }

  // ============================================
  // HOME: JOURNEY MAP
  // ============================================
  function renderHome() {
    syncDailyGoal();
    updateDayStreak();
    applyTheme(saveData.theme);
    playerTitlePill.textContent = currentTitle();
    coinsVal.textContent = String(saveData.coins);
    homeBestStreak.textContent = `${saveData.dayStreak || 1}d`;
    shieldsVal.textContent = String(saveData.shields);
    const totalStars = Object.values(saveData.worldStars).reduce((a, b) => a + b, 0);
    homeStarsTotal.textContent = String(totalStars);

    // Daily Goal UI
    const dCount = Math.min(saveData.dailyCount, DAILY_GOAL_TARGET);
    const dPct = Math.round((dCount / DAILY_GOAL_TARGET) * 100);
    dailyGoalCard.classList.toggle("done", saveData.dailyClaimed);
    dailyGoalTitle.textContent = saveData.dailyClaimed
      ? "🎉 Daily Goal Complete!"
      : `🎯 Daily Goal: ${dCount} / ${DAILY_GOAL_TARGET}`;
    dailyGoalReward.textContent = saveData.dailyClaimed ? "Claimed ✓" : "🎁 +25 🪙";
    dailyGoalFill.style.width = `${dPct}%`;

    // Mastery Footer & Certificate Banner
    const clearedWorlds = WORLDS.filter((w) => (saveData.worldStars[w.id] || 0) >= 1).length;
    masterySummary.textContent = `${clearedWorlds} / ${WORLDS.length} Worlds · ${totalStars} / ${WORLDS.length * 3} Stars`;
    certBanner.classList.toggle("hidden", clearedWorlds < WORLDS.length);
    updateMascotHome(clearedWorlds);

    // 2x Recall Banner (Hidden Spaced Repetition!)
    if (saveData.reviewQueue.length > 0) {
      recallBanner.classList.remove("hidden");
      const n = saveData.reviewQueue.length;
      recallCountText.textContent = `${n} missed ${n === 1 ? "word" : "words"} ready for 2× coins!`;
    } else {
      recallBanner.classList.add("hidden");
    }

    journeyList.innerHTML = "";
    WORLDS.forEach((world) => {
      const unlocked = world.id <= saveData.unlockedWorld;
      const stars = saveData.worldStars[world.id] || 0;
      const starsStr = "⭐".repeat(stars) + "☆".repeat(3 - stars);

      const card = document.createElement("button");
      card.type = "button";
      card.className = `world-card${unlocked ? "" : " locked"}`;
      card.disabled = !unlocked;
      card.innerHTML = `
        <div class="world-icon">${unlocked ? world.icon : "🔒"}</div>
        <div class="world-info">
          <div class="world-title-row">
            <span class="world-name">${world.name}</span>
            <span class="world-hi">${world.hindiName}</span>
          </div>
          <div class="world-sub">${world.subtitle}</div>
        </div>
        <div class="world-right">
          <span class="world-stars">${unlocked ? starsStr : ""}</span>
          <span class="world-go">${unlocked ? (stars > 0 ? "Replay →" : "Start →") : "Locked"}</span>
        </div>
      `;
      if (unlocked) card.addEventListener("click", () => startWorld(world));
      journeyList.appendChild(card);
    });

    // Teaser Worlds 5 & 6 (Zeigarnik pull!)
    UPCOMING_WORLDS.forEach((u) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "world-card upcoming";
      card.disabled = true;
      card.innerHTML = `
        <div class="world-icon">${u.icon}</div>
        <div class="world-info">
          <div class="world-title-row">
            <span class="world-name">${u.name}</span>
            <span class="world-hi">${u.hindiName}</span>
          </div>
          <div class="world-sub">${u.subtitle}</div>
        </div>
        <div class="world-right"><span class="world-go">Soon</span></div>
      `;
      journeyList.appendChild(card);
    });

    // Badges
    badgesRow.innerHTML = "";
    BADGES.forEach((b) => {
      const earned = saveData.badges.includes(b.id);
      const div = document.createElement("div");
      div.className = `badge-chip${earned ? " earned" : ""}`;
      div.innerHTML = `<span class="b-icon">${b.icon}</span><span class="b-label">${b.label}</span>`;
      badgesRow.appendChild(div);
    });

    showScreen(homeScreen);
  }

  // ============================================
  // ROUND STARTERS
  // ============================================
  function resetRoundCounters() {
    qIndex = 0;
    score = 0;
    roundCoins = 0;
    streak = 0;
    roundBestStreak = 0;
    correctCount = 0;
    answered = false;
    feedbackBar.classList.add("hidden");
  }

  function startWorld(world) {
    isRecallMode = false;
    isQuickMix = false;
    isPairsMode = false;
    activeWorld = world;
    resetRoundCounters();

    if (world.mode === "shabd") {
      // Flow state: keep first 2 easy, shuffle rest
      const easy = world.items.slice(0, 2);
      const rest = shuffle(world.items.slice(2));
      roundQueue = [...easy, ...rest];
      totalSteps = roundQueue.length;
      showScreen(playScreen);
      renderShabd();
    } else if (world.mode === "sentence") {
      roundQueue = shuffle(world.items);
      totalSteps = roundQueue.length;
      showScreen(playScreen);
      renderSentence();
    } else if (world.mode === "chat") {
      roundQueue = world.items;
      totalSteps = world.items.reduce((sum, s) => sum + s.turns.length, 0);
      chatTurnIndex = 0;
      confidence = 100;
      showScreen(playScreen);
      renderChatScene();
    } else if (world.mode === "trap") {
      roundQueue = shuffle(world.items);
      totalSteps = roundQueue.length;
      hearts = 3;
      bossHp = 100;
      showScreen(playScreen);
      renderTrap();
    } else if (world.mode === "grammar") {
      // Keep World 5 Tenses in timeline order (Present -> Past -> Future) for easy learning!
      roundQueue = world.id === 5 ? [...world.items] : shuffle(world.items);
      totalSteps = roundQueue.length;
      showScreen(playScreen);
      renderGrammar();
    }
  }

  function startQuickMix() {
    isRecallMode = false;
    isQuickMix = true;
    activeWorld = null;
    resetRoundCounters();

    // Gather eligible items from unlocked worlds (shabd, grammar, trap)
    const pool = [];
    WORLDS.filter((w) => w.id <= saveData.unlockedWorld).forEach((w) => {
      if (w.mode === "shabd" || w.mode === "grammar" || w.mode === "trap") {
        w.items.forEach((item) => pool.push({ mode: w.mode, item, world: w }));
      }
    });

    roundQueue = shuffle(pool).slice(0, 8);
    if (roundQueue.length === 0) return;
    totalSteps = roundQueue.length;
    showScreen(playScreen);
    renderRecallStep();
  }

  function startRecallSession() {
    if (saveData.reviewQueue.length === 0) return;
    isRecallMode = true;
    isQuickMix = false;
    activeWorld = null;
    resetRoundCounters();

    roundQueue = saveData.reviewQueue
      .map((entry) => itemLookup.get(entry.itemId))
      .filter(Boolean);

    if (roundQueue.length === 0) {
      saveData.reviewQueue = [];
      renderHome();
      return;
    }

    totalSteps = roundQueue.length;
    showScreen(playScreen);
    renderRecallStep();
  }

  function renderRecallStep() {
    const entry = roundQueue[qIndex];
    if (entry.mode === "trap") {
      renderTrap(entry.item);
    } else if (entry.mode === "grammar") {
      renderGrammar(entry.item);
    } else {
      renderShabd(entry.item);
    }
  }

  // ============================================
  // MODE 1: SHABD POP (Quick Match)
  // ============================================
  function renderShabd(forcedItem = null) {
    answered = false;
    feedbackBar.classList.add("hidden");
    showMode(shabdView);

    const item = forcedItem || roundQueue[qIndex];
    shabdTag.textContent = isRecallMode ? "🧠 2× Bonus Recall" : isQuickMix ? "⚡ Quick Mix" : "World 1 · First Words";
    shabdTag.classList.toggle("recall", isRecallMode || isQuickMix);
    shabdEmoji.textContent = item.emoji || "✨";
    shabdHindi.textContent = item.hindi;
    shabdHinglish.textContent = item.hinglish;

    const distractors = [];
    for (const word of shuffle(allShabdEnglish)) {
      if (word !== item.english && !distractors.includes(word)) distractors.push(word);
      if (distractors.length === 3) break;
    }
    const choices = shuffle([item.english, ...distractors]);

    shabdOptions.innerHTML = "";
    choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = choice;
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const ok = choice === item.english;
        Array.from(shabdOptions.querySelectorAll(".option-btn")).forEach((b) => {
          b.disabled = true;
          if (b.textContent === item.english) b.classList.add("correct");
          else if (b === btn && !ok) b.classList.add("wrong");
          else b.classList.add("dimmed");
        });

        const pronLine = item.pronHi ? `उच्चारण: ${item.pronHi} · ` : "";
        if (ok) {
          removeFromReviewQueue(item.id);
          const { pts, coins } = handleCorrect(10, 2);
          showFeedback(
            true,
            isRecallMode ? `Nailed it! +${pts} (2× Coins!)` : `Shabash! +${pts} (+${coins}🪙)`,
            `${pronLine}${item.example}`,
            qIndex >= totalSteps - 1 ? "Finish →" : "Next →",
            advanceStep,
            `${item.english}. ${item.example}`,
            item.id
          );
        } else {
          handleMiss("shabd", item.id);
          showFeedback(
            false,
            `Almost! It means "${item.english}"`,
            `${pronLine}${item.example} (We'll bring this back for 2× coins!)`,
            qIndex >= totalSteps - 1 ? "Finish →" : "Got it →",
            advanceStep,
            `${item.english}. ${item.example}`,
            item.id
          );
        }
        updateHud();
      });
      shabdOptions.appendChild(btn);
    });

    updateHud();
  }

  // ============================================
  // MODE 2: SENTENCE FLIP (Block Builder)
  // ============================================
  function renderSentence() {
    answered = false;
    feedbackBar.classList.add("hidden");
    showMode(sentenceView);

    const item = roundQueue[qIndex];
    sentHindi.textContent = item.hindi;
    sentHinglish.textContent = item.hinglish;

    sentTiles = shuffle([...item.answer, ...(item.distractors || [])]);
    placedIndices = [];
    drawSentenceTiles();
    updateHud();
  }

  function drawSentenceTiles() {
    buildZone.innerHTML = "";
    buildZone.classList.toggle("empty", placedIndices.length === 0);
    placedIndices.forEach((tileIdx, pos) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "word-tile placed";
      btn.textContent = sentTiles[tileIdx];
      btn.disabled = answered;
      btn.addEventListener("click", () => {
        if (answered) return;
        sfxTap();
        placedIndices.splice(pos, 1);
        drawSentenceTiles();
      });
      buildZone.appendChild(btn);
    });

    tileBank.innerHTML = "";
    sentTiles.forEach((word, idx) => {
      const used = placedIndices.includes(idx);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `word-tile${used ? " used" : ""}`;
      btn.textContent = word;
      btn.disabled = used || answered;
      btn.addEventListener("click", () => {
        if (answered || used) return;
        sfxTap();
        placedIndices.push(idx);
        drawSentenceTiles();
      });
      tileBank.appendChild(btn);
    });

    checkSentenceBtn.disabled = placedIndices.length === 0 || answered;
    clearSentenceBtn.disabled = placedIndices.length === 0 || answered;
  }

  clearSentenceBtn.addEventListener("click", () => {
    if (answered) return;
    sfxTap();
    placedIndices = [];
    drawSentenceTiles();
  });

  checkSentenceBtn.addEventListener("click", () => {
    if (answered) return;
    answered = true;
    const item = roundQueue[qIndex];
    const userSent = placedIndices.map((i) => sentTiles[i]).join(" ");
    const rightSent = item.answer.join(" ");
    const ok = userSent === rightSent;
    drawSentenceTiles();

    if (ok) {
      const { pts, coins } = handleCorrect(15, 3);
      showFeedback(
        true,
        `Perfect order! +${pts} (+${coins}🪙)`,
        item.flipTip,
        qIndex >= totalSteps - 1 ? "Finish →" : "Next →",
        advanceStep,
        rightSent,
        item.id
      );
    } else {
      handleMiss("sentence", item.id);
      showFeedback(
        false,
        `Natural English: "${rightSent}"`,
        item.flipTip,
        qIndex >= totalSteps - 1 ? "Finish →" : "Got it →",
        advanceStep,
        rightSent,
        item.id
      );
    }
    updateHud();
  });

  // ============================================
  // MODE 3: SITUATION CHAT (Mini Stories)
  // ============================================
  let currentSceneIdx = 0;

  function renderChatScene(sceneIdx = 0) {
    currentSceneIdx = sceneIdx;
    chatTurnIndex = 0;
    const scene = roundQueue[currentSceneIdx];
    chatAvatar.textContent = scene.avatar;
    chatSceneTitle.textContent = scene.scene;
    chatSceneSub.textContent = `${scene.hindiScene} · Real-life reply`;
    confidenceVal.textContent = `${confidence}%`;
    chatThread.innerHTML = "";
    showMode(chatView);
    renderChatTurn();
  }

  function renderChatTurn() {
    answered = false;
    feedbackBar.classList.add("hidden");
    const scene = roundQueue[currentSceneIdx];
    const turn = scene.turns[chatTurnIndex];

    const themBubble = document.createElement("div");
    themBubble.className = "bubble them";
    themBubble.innerHTML = `${turn.prompt}<small>${turn.hindiHint}</small>`;
    chatThread.appendChild(themBubble);
    chatThread.scrollTop = chatThread.scrollHeight;

    chatChoices.innerHTML = "";
    shuffle(turn.choices).forEach((ch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-line-btn";
      btn.textContent = ch.text;
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        Array.from(chatChoices.querySelectorAll(".choice-line-btn")).forEach((b) => {
          b.disabled = true;
          if (b === btn) b.classList.add(ch.correct ? "correct" : "wrong");
        });

        const meBubble = document.createElement("div");
        meBubble.className = "bubble me";
        meBubble.textContent = ch.correct ? ch.text : turn.choices.find((c) => c.correct).text;
        chatThread.appendChild(meBubble);
        chatThread.scrollTop = chatThread.scrollHeight;

        const isVeryLast =
          currentSceneIdx >= roundQueue.length - 1 &&
          chatTurnIndex >= scene.turns.length - 1;

        if (ch.correct) {
          const { pts, coins } = handleCorrect(12, 3);
          confidence = Math.min(100, confidence + 5);
          showFeedback(
            true,
            `Natural reply! +${pts} (+${coins}🪙)`,
            `${scene.speaker}: "${ch.reply}"`,
            isVeryLast ? "Finish →" : "Continue →",
            advanceChat
          );
        } else {
          confidence = Math.max(40, confidence - 10);
          handleMiss("chat", scene.id);
          showFeedback(
            false,
            "Nice try! Better option:",
            ch.note,
            isVeryLast ? "Finish →" : "Continue →",
            advanceChat
          );
        }
        confidenceVal.textContent = `${confidence}%`;
        updateHud("Turn");
      });
      chatChoices.appendChild(btn);
    });

    updateHud("Turn");
  }

  function advanceChat() {
    qIndex += 1;
    const scene = roundQueue[currentSceneIdx];
    if (chatTurnIndex < scene.turns.length - 1) {
      chatTurnIndex += 1;
      renderChatTurn();
    } else if (currentSceneIdx < roundQueue.length - 1) {
      renderChatScene(currentSceneIdx + 1);
    } else {
      finishRound();
    }
  }

  // ============================================
  // MODE 4: TRAP BUSTER (Boss Fight)
  // ============================================
  function renderTrap(forcedItem = null) {
    answered = false;
    feedbackBar.classList.add("hidden");
    showMode(trapView);

    const item = forcedItem || roundQueue[qIndex];
    bossName.textContent = isRecallMode ? "Recall Challenge" : isQuickMix ? "Quick Mix" : "Galti Monster";
    bossEmoji.textContent = isRecallMode ? "🧠" : isQuickMix ? "⚡" : "👾";
    bossHpFill.style.width = `${Math.max(0, bossHp)}%`;
    playerHearts.textContent = (isRecallMode || isQuickMix)
      ? (isRecallMode ? "2× Coins" : "Sprint")
      : "❤️".repeat(hearts) + "🤍".repeat(Math.max(0, 3 - hearts));

    trapHindi.textContent = item.hindi;
    trapHinglish.textContent = item.hinglish;

    trapChoices.innerHTML = "";
    shuffle([
      { text: item.natural, ok: true },
      { text: item.trap, ok: false }
    ]).forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = opt.text;
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        Array.from(trapChoices.querySelectorAll(".option-btn")).forEach((b) => {
          b.disabled = true;
          if (b.textContent === item.natural) b.classList.add("correct");
          else if (b === btn && !opt.ok) b.classList.add("wrong");
        });

        if (opt.ok) {
          removeFromReviewQueue(item.id);
          if (!isRecallMode) {
            bossHp = Math.max(0, bossHp - Math.ceil(100 / totalSteps));
            bossHpFill.style.width = `${bossHp}%`;
            bossCard.classList.remove("shake");
            void bossCard.offsetWidth;
            bossCard.classList.add("shake");
          }
          const { pts, coins } = handleCorrect(15, 4);
          showFeedback(
            true,
            isRecallMode ? `Trap busted! +${pts} (2× Coins!)` : `Direct Hit! +${pts} (+${coins}🪙)`,
            item.tip,
            qIndex >= totalSteps - 1 ? "Finish →" : "Next →",
            advanceStep,
            item.natural,
            item.id
          );
        } else {
          if (!isRecallMode && !isQuickMix) hearts = Math.max(0, hearts - 1);
          handleMiss("trap", item.id);
          playerHearts.textContent = (isRecallMode || isQuickMix)
            ? (isRecallMode ? "2× Coins" : "Sprint")
            : "❤️".repeat(hearts) + "🤍".repeat(Math.max(0, 3 - hearts));
          const lostAll = !isRecallMode && !isQuickMix && hearts === 0;
          showFeedback(
            false,
            `Trap! Natural: "${item.natural}"`,
            item.tip,
            lostAll ? "See Result →" : qIndex >= totalSteps - 1 ? "Finish →" : "Got it →",
            lostAll ? finishRound : advanceStep,
            item.natural,
            item.id
          );
        }
        updateHud();
      });
      trapChoices.appendChild(btn);
    });

    updateHud(isRecallMode ? "Recall" : "Trap");
  }

  // ============================================
  // MODE 5: GRAMMAR MASTER (Tenses, Prepositions & Rules)
  // ============================================
  function formatBlankSentence(sentence, replacement = "___", stateClass = "") {
    const safeText = replacement === "___" ? "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" : replacement;
    return sentence.replace(
      "___",
      `<span class="blank-slot${stateClass ? " " + stateClass : ""}">${safeText}</span>`
    );
  }

  function renderGrammar(forcedItem = null) {
    answered = false;
    feedbackBar.classList.add("hidden");
    showMode(grammarView);

    const item = forcedItem || roundQueue[qIndex];
    grammarTag.textContent = isRecallMode ? "🧠 2× Recall · " + item.tag : isQuickMix ? "⚡ Quick Mix · " + item.tag : item.tag;
    grammarTag.classList.toggle("recall", isRecallMode || isQuickMix);
    grammarHindi.textContent = item.hindi;
    grammarHinglish.textContent = item.hinglish;
    grammarBlank.innerHTML = formatBlankSentence(item.blankSentence);
    grammarInlineRule.textContent = `💡 ${item.rule}`;
    grammarInlineRule.classList.add("hidden");
    grammarHintBtn.textContent = "💡 Rule";

    grammarOptions.innerHTML = "";
    shuffle(item.options).forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = choice;
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const ok = choice === item.answer;
        Array.from(grammarOptions.querySelectorAll(".option-btn")).forEach((b) => {
          b.disabled = true;
          if (b.textContent === item.answer) b.classList.add("correct");
          else if (b === btn && !ok) b.classList.add("wrong");
          else b.classList.add("dimmed");
        });

        grammarBlank.innerHTML = formatBlankSentence(
          item.blankSentence,
          item.answer,
          ok ? "filled-good" : "filled-warn"
        );
        grammarInlineRule.classList.remove("hidden");

        if (ok) {
          removeFromReviewQueue(item.id);
          const { pts, coins } = handleCorrect(12, 3);
          showFeedback(
            true,
            isRecallMode ? `Rule mastered! +${pts} (2× Coins!)` : `Correct! +${pts} (+${coins}🪙)`,
            item.rule,
            qIndex >= totalSteps - 1 ? "Finish →" : "Next →",
            advanceStep,
            item.blankSentence.replace("___", item.answer),
            item.id
          );
        } else {
          handleMiss("grammar", item.id);
          showFeedback(
            false,
            `Answer: "${item.answer}"`,
            `${item.rule} (Added to 2× Recall!)`,
            qIndex >= totalSteps - 1 ? "Finish →" : "Got it →",
            advanceStep,
            item.blankSentence.replace("___", item.answer),
            item.id
          );
        }
        updateHud(isRecallMode ? "Recall" : "Rule");
      });
      grammarOptions.appendChild(btn);
    });

    updateHud(isRecallMode ? "Recall" : "Rule");
  }

  grammarHintBtn.addEventListener("click", () => {
    sfxTap();
    const hidden = grammarInlineRule.classList.toggle("hidden");
    grammarHintBtn.textContent = hidden ? "💡 Rule" : "Hide Rule";
  });

  // ============================================
  // POCKET GRAMMAR GUIDE MODAL
  // ============================================
  function renderGuideTab(tabName) {
    guideTabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tabName));
    guideBody.innerHTML = "";

    if (tabName === "tenses") {
      const timeline = document.createElement("div");
      timeline.className = "timeline-bar";
      timeline.innerHTML = `
        <div class="tl-pill past">⏳ PAST<br/>था / गया</div>
        <div class="tl-pill present">⚡ PRESENT<br/>है / रहा है</div>
        <div class="tl-pill future">🚀 FUTURE<br/>गा / होगा</div>
      `;
      guideBody.appendChild(timeline);

      ["PRESENT", "PAST", "FUTURE"].forEach((grp) => {
        const heading = document.createElement("div");
        heading.className = "guide-group-title";
        heading.textContent =
          grp === "PRESENT" ? "⚡ Present Tenses (वर्तमान)" :
          grp === "PAST" ? "⏳ Past Tenses (भूतकाल)" :
          "🚀 Future Tenses (भविष्य)";
        guideBody.appendChild(heading);

        GRAMMAR_GUIDE.tenses
          .filter((t) => t.group === grp)
          .forEach((t) => {
            const el = document.createElement("div");
            el.className = "guide-item";
            el.innerHTML = `
              <div class="guide-item-head">
                <strong>${t.name}</strong>
                <span class="guide-hi-chip">${t.hi}</span>
              </div>
              <div class="guide-use">${t.use}</div>
              <div class="guide-forms">
                <span><strong>+</strong> ${t.pos}</span>
                <span><strong>−</strong> ${t.neg}</span>
                <span><strong>?</strong> ${t.q}</span>
              </div>
            `;
            guideBody.appendChild(el);
          });
      });
    } else if (tabName === "prepositions") {
      GRAMMAR_GUIDE.prepositions.forEach((p) => {
        const el = document.createElement("div");
        el.className = "guide-item";
        el.innerHTML = `
          <div class="guide-item-head">
            <strong>${p.word}</strong>
            <span class="guide-hi-chip">${p.use}</span>
          </div>
          <div class="guide-ex">${p.ex}</div>
        `;
        guideBody.appendChild(el);
      });
    } else {
      GRAMMAR_GUIDE.rules.forEach((r) => {
        const el = document.createElement("div");
        el.className = "guide-item";
        el.innerHTML = `
          <div class="guide-item-head"><strong>${r.title}</strong></div>
          <div class="guide-ex">${r.tip}</div>
        `;
        guideBody.appendChild(el);
      });
    }
  }

  guideBtn.addEventListener("click", () => {
    sfxTap();
    renderGuideTab("tenses");
    guideOverlay.classList.remove("hidden");
  });

  closeGuideBtn.addEventListener("click", () => {
    guideOverlay.classList.add("hidden");
  });

  guideOverlay.addEventListener("click", (e) => {
    if (e.target === guideOverlay) guideOverlay.classList.add("hidden");
  });

  guideTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      sfxTap();
      renderGuideTab(tab.dataset.tab);
    });
  });

  // ============================================
  // ADVANCING & RESULTS
  // ============================================
  function advanceStep() {
    if (qIndex < totalSteps - 1) {
      qIndex += 1;
      if (isRecallMode || isQuickMix) renderRecallStep();
      else if (activeWorld.mode === "shabd") renderShabd();
      else if (activeWorld.mode === "sentence") renderSentence();
      else if (activeWorld.mode === "trap") renderTrap();
      else if (activeWorld.mode === "grammar") renderGrammar();
    } else {
      finishRound();
    }
  }

  async function finishRound() {
    progressFill.style.width = "100%";
    progressBar.setAttribute("aria-valuenow", "100");

    const ratio = totalSteps > 0 ? correctCount / totalSteps : 0;
    const stars = ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : ratio >= 0.4 ? 1 : 0;
    const passed = (isRecallMode || isQuickMix) ? correctCount >= 1 : stars >= 1;

    saveData.coins += roundCoins;
    if (score > saveData.highScore) saveData.highScore = score;
    if (roundBestStreak > saveData.bestStreak) saveData.bestStreak = roundBestStreak;

    let unlockedText = "";
    let teaserText = "";

    if (!isRecallMode && !isQuickMix && activeWorld) {
      const prevStars = saveData.worldStars[activeWorld.id] || 0;
      if (stars > prevStars) saveData.worldStars[activeWorld.id] = stars;

      if (passed) {
        sfxWin();
        launchConfetti();
        awardBadge(activeWorld.badgeId);
        const nextWorld = WORLDS.find((w) => w.id === activeWorld.id + 1);
        if (nextWorld && saveData.unlockedWorld < nextWorld.id) {
          saveData.unlockedWorld = nextWorld.id;
          unlockedText = `🔓 Unlocked: ${nextWorld.icon} ${nextWorld.name}!`;
        } else if (nextWorld) {
          teaserText = `Next stop: ${nextWorld.icon} ${nextWorld.name} (${nextWorld.hindiName})`;
        } else {
          unlockedText = "🏆 You completed all 8 worlds! You're a Fluent Pro!";
        }
      } else {
        sfxGentleWrong();
        teaserText = "Get just 40% right to earn a star and unlock the next world!";
      }
    } else if (isQuickMix) {
      sfxWin();
      launchConfetti();
      unlockedText = `⚡ Quick Mix complete! ${correctCount}/${totalSteps} right.`;
    } else {
      sfxWin();
      launchConfetti();
      unlockedText =
        saveData.reviewQueue.length === 0
          ? "🧠 Brain refreshed! All missed words mastered!"
          : `🧠 ${saveData.reviewQueue.length} words left to review anytime.`;
    }

    await YTBridge.save(saveData);

    resultEmoji.textContent = isRecallMode ? "🧠" : isQuickMix ? "⚡" : stars === 3 ? "🏆" : passed ? "🎉" : "💪";
    resultTitle.textContent = isRecallMode
      ? "Memory Boosted!"
      : isQuickMix
        ? "Great Sprint!"
        : stars === 3
          ? "Brilliant!"
          : passed
            ? "Well Done!"
            : "Nice Try!";
    resultSub.textContent = isRecallMode
      ? "2× Bonus Recall Complete"
      : isQuickMix
        ? "Quick Mix Sprint"
        : `${activeWorld.name} (${activeWorld.hindiName})`;
    resultStars.textContent = isRecallMode
      ? "🪙×2"
      : isQuickMix
        ? `${correctCount}/${totalSteps}`
        : "⭐".repeat(stars) + "☆".repeat(3 - stars);

    resScore.textContent = String(score);
    resCoins.textContent = `+${roundCoins}`;
    resStreak.textContent = String(roundBestStreak);

    unlockNote.textContent = unlockedText;
    unlockNote.classList.toggle("hidden", !unlockedText);

    teaserNote.textContent = teaserText;
    teaserNote.classList.toggle("hidden", !teaserText);

    const nextWorld =
      !isRecallMode && activeWorld
        ? WORLDS.find((w) => w.id === activeWorld.id + 1)
        : null;

    if (nextWorld && nextWorld.id <= saveData.unlockedWorld) {
      nextWorldBtn.classList.remove("hidden");
      nextWorldBtn.textContent = `Next: ${nextWorld.icon} ${nextWorld.name} →`;
      nextWorldBtn.onclick = () => startWorld(nextWorld);
    } else {
      nextWorldBtn.classList.add("hidden");
    }

    playAgainBtn.onclick = () => {
      if (isRecallMode) {
        if (saveData.reviewQueue.length > 0) startRecallSession();
        else renderHome();
      } else if (isQuickMix) {
        startQuickMix();
      } else {
        startWorld(activeWorld);
      }
    };

    showScreen(resultScreen);
  }

  // ============================================
  // MODE 6: TAP-THE-PAIRS (Speed Match!)
  // ============================================
  function startPairs() {
    isRecallMode = false;
    isQuickMix = false;
    isPairsMode = true;
    activeWorld = null;
    resetRoundCounters();
    pairsSelectedHi = null;
    pairsSelectedEn = null;
    pairsMatched = 0;
    pairsStartMs = Date.now();

    const chosen = shuffle(PAIR_WORDS).slice(0, 5);
    totalSteps = chosen.length;

    pairsHindiCol.innerHTML = "";
    pairsEngCol.innerHTML = "";

    shuffle(chosen).forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pair-tile";
      btn.dataset.id = item.id;
      btn.innerHTML = `<strong>${item.hindi}</strong><small>${item.hinglish}</small>`;
      btn.addEventListener("click", () => handlePairPick("hi", btn, item));
      pairsHindiCol.appendChild(btn);
    });

    shuffle(chosen).forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pair-tile";
      btn.dataset.id = item.id;
      btn.innerHTML = `<strong>${item.english}</strong>`;
      btn.addEventListener("click", () => handlePairPick("en", btn, item));
      pairsEngCol.appendChild(btn);
    });

    showMode(pairsView);
    showScreen(playScreen);
    updateHud("Pairs", `0/${totalSteps}`);
  }

  function handlePairPick(side, btn, item) {
    if (btn.classList.contains("matched")) return;
    sfxTap();

    if (side === "hi") {
      if (pairsSelectedHi) pairsSelectedHi.btn.classList.remove("selected");
      pairsSelectedHi = { btn, item };
      btn.classList.add("selected");
    } else {
      if (pairsSelectedEn) pairsSelectedEn.btn.classList.remove("selected");
      pairsSelectedEn = { btn, item };
      btn.classList.add("selected");
    }

    if (!pairsSelectedHi || !pairsSelectedEn) return;

    const hi = pairsSelectedHi;
    const en = pairsSelectedEn;
    pairsSelectedHi = null;
    pairsSelectedEn = null;

    if (hi.item.id === en.item.id) {
      hi.btn.classList.remove("selected");
      en.btn.classList.remove("selected");
      hi.btn.classList.add("matched");
      en.btn.classList.add("matched");
      hi.btn.disabled = true;
      en.btn.disabled = true;
      pairsMatched += 1;
      qIndex = pairsMatched;
      handleCorrect(12, 3);
      playPronunciation(en.item.english, "", false);
      updateHud("Pairs", `${pairsMatched}/${totalSteps}`);

      if (pairsMatched >= totalSteps) {
        const secs = Math.max(1, Math.round((Date.now() - pairsStartMs) / 1000));
        setTimeout(() => finishPairs(secs), 400);
      }
    } else {
      hi.btn.classList.remove("selected");
      en.btn.classList.remove("selected");
      hi.btn.classList.add("mismatch");
      en.btn.classList.add("mismatch");
      sfxGentleWrong();
      haptic([20, 30, 20]);
      setTimeout(() => {
        hi.btn.classList.remove("mismatch");
        en.btn.classList.remove("mismatch");
      }, 320);
    }
  }

  async function finishPairs(secs) {
    sfxWin();
    launchConfetti();
    haptic([30, 40, 60]);
    progressFill.style.width = "100%";
    progressBar.setAttribute("aria-valuenow", "100");
    saveData.coins += roundCoins;
    if (score > saveData.highScore) saveData.highScore = score;
    await YTBridge.save(saveData);

    resultEmoji.textContent = "🎴";
    resultTitle.textContent = `Cleared in ${secs}s!`;
    resultSub.textContent = "Tap-the-Pairs Speed Match";
    resultStars.textContent = secs <= 18 ? "⭐⭐⭐" : secs <= 30 ? "⭐⭐" : "⭐";
    resScore.textContent = String(score);
    resCoins.textContent = `+${roundCoins}`;
    resStreak.textContent = String(roundBestStreak);
    unlockNote.textContent = "Fast recall builds instant English fluency!";
    unlockNote.classList.remove("hidden");
    teaserNote.classList.add("hidden");
    nextWorldBtn.classList.add("hidden");
    playAgainBtn.onclick = startPairs;
    showScreen(resultScreen);
  }

  // ============================================
  // COIN SHOP MODAL
  // ============================================
  function renderShop() {
    shopCoinsVal.textContent = String(saveData.coins);
    shopBody.innerHTML = "";

    // Streak Shield item
    const shieldRow = document.createElement("div");
    shieldRow.className = "shop-item";
    const maxShields = saveData.shields >= 3;
    shieldRow.innerHTML = `
      <div class="shop-left">
        <span class="shop-icon">🛡️</span>
        <div>
          <strong>Streak Shield (${saveData.shields}/3)</strong>
          <small>Protects your streak if you slip</small>
        </div>
      </div>
      <button class="shop-buy-btn" type="button" ${maxShields || saveData.coins < SHIELD_COST ? "disabled" : ""}>
        ${maxShields ? "Full" : `${SHIELD_COST} 🪙`}
      </button>
    `;
    shieldRow.querySelector("button").addEventListener("click", async () => {
      if (saveData.shields >= 3 || saveData.coins < SHIELD_COST) return;
      saveData.coins -= SHIELD_COST;
      saveData.shields += 1;
      sfxBonus();
      showToast("🛡️ Streak Shield added!");
      await YTBridge.save(saveData);
      renderShop();
      renderHome();
    });
    shopBody.appendChild(shieldRow);

    // Themes
    SHOP_THEMES.forEach((t) => {
      const owned = saveData.ownedThemes.includes(t.id);
      const equipped = saveData.theme === t.id;
      const row = document.createElement("div");
      row.className = "shop-item";
      row.innerHTML = `
        <div class="shop-left">
          <span class="shop-icon">${t.icon}</span>
          <div>
            <strong>${t.name}</strong>
            <small>${t.desc}</small>
          </div>
        </div>
        <button class="shop-buy-btn${equipped ? " equipped" : owned ? " equip" : ""}" type="button" ${(!owned && saveData.coins < t.cost) ? "disabled" : ""}>
          ${equipped ? "Using ✓" : owned ? "Use" : `${t.cost} 🪙`}
        </button>
      `;
      row.querySelector("button").addEventListener("click", async () => {
        if (equipped) return;
        if (!owned) {
          if (saveData.coins < t.cost) return;
          saveData.coins -= t.cost;
          saveData.ownedThemes.push(t.id);
          sfxBonus();
          showToast(`${t.icon} ${t.name} unlocked!`);
        } else {
          sfxTap();
        }
        saveData.theme = t.id;
        applyTheme(t.id);
        await YTBridge.save(saveData);
        renderShop();
        renderHome();
      });
      shopBody.appendChild(row);
    });
  }

  // ============================================
  // CERTIFICATE MODAL
  // ============================================
  function openCertificate() {
    const totalStars = Object.values(saveData.worldStars).reduce((a, b) => a + b, 0);
    certTitle.textContent = currentTitle();
    certStats.textContent = `${WORLDS.length}/${WORLDS.length} Worlds · ${totalStars}/${WORLDS.length * 3} Stars · ${saveData.dayStreak || 1}d Streak`;
    certDate.textContent = `Earned on ${new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`;
    certOverlay.classList.remove("hidden");
    launchConfetti();
    sfxWin();
  }

  // ============================================
  // Global Controls & Boot
  // ============================================
  nextBtn.addEventListener("click", () => {
    if (typeof nextAction === "function") nextAction();
  });

  recallBanner.addEventListener("click", startRecallSession);
  quickMixBtn.addEventListener("click", startQuickMix);
  pairsBtn.addEventListener("click", startPairs);
  homeBtn.addEventListener("click", renderHome);
  backHomeBtn.addEventListener("click", renderHome);

  shopBtn.addEventListener("click", () => {
    sfxTap();
    renderShop();
    shopOverlay.classList.remove("hidden");
  });
  closeShopBtn.addEventListener("click", () => shopOverlay.classList.add("hidden"));
  shopOverlay.addEventListener("click", (e) => {
    if (e.target === shopOverlay) shopOverlay.classList.add("hidden");
  });

  certBanner.addEventListener("click", openCertificate);
  closeCertBtn.addEventListener("click", () => certOverlay.classList.add("hidden"));
  certOverlay.addEventListener("click", (e) => {
    if (e.target === certOverlay) certOverlay.classList.add("hidden");
  });

  listenBtn.addEventListener("click", () => {
    playPronunciation(lastSpokenText, lastSpokenItemId, false);
  });

  slowListenBtn.addEventListener("click", () => {
    playPronunciation(lastSpokenText, lastSpokenItemId, true);
  });

  // In-game Reset Progress Modal
  resetProgressBtn.addEventListener("click", () => {
    sfxTap();
    resetOverlay.classList.remove("hidden");
  });
  cancelResetBtn.addEventListener("click", () => {
    resetOverlay.classList.add("hidden");
  });
  resetOverlay.addEventListener("click", (e) => {
    if (e.target === resetOverlay) resetOverlay.classList.add("hidden");
  });
  confirmResetBtn.addEventListener("click", async () => {
    saveData = { ...DEFAULT_SAVE };
    syncDailyGoal();
    await YTBridge.save(saveData);
    resetOverlay.classList.add("hidden");
    showToast("Progress reset! Ready for a fresh start.");
    renderHome();
  });

  // Desktop Keyboard Shortcuts (1-4 to pick, Enter to continue, Esc to close modals)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      guideOverlay.classList.add("hidden");
      resetOverlay.classList.add("hidden");
      shopOverlay.classList.add("hidden");
      certOverlay.classList.add("hidden");
      return;
    }

    if (
      !guideOverlay.classList.contains("hidden") ||
      !resetOverlay.classList.contains("hidden") ||
      !shopOverlay.classList.contains("hidden") ||
      !certOverlay.classList.contains("hidden") ||
      !pauseOverlay.classList.contains("hidden")
    ) {
      return;
    }

    if (!playScreen.classList.contains("active")) return;

    if ((e.key === "Enter" || e.key === " ") && !feedbackBar.classList.contains("hidden")) {
      e.preventDefault();
      nextBtn.click();
      return;
    }

    const num = Number(e.key);
    if (num >= 1 && num <= 4 && !answered) {
      let buttons = [];
      if (!shabdView.classList.contains("hidden")) buttons = Array.from(shabdOptions.querySelectorAll("button"));
      else if (!grammarView.classList.contains("hidden")) buttons = Array.from(grammarOptions.querySelectorAll("button"));
      else if (!trapView.classList.contains("hidden")) buttons = Array.from(trapChoices.querySelectorAll("button"));
      else if (!chatView.classList.contains("hidden")) buttons = Array.from(chatChoices.querySelectorAll("button"));

      if (buttons[num - 1] && !buttons[num - 1].disabled) {
        buttons[num - 1].click();
      }
    }
  });

  soundBtn.addEventListener("click", () => {
    localMute = !localMute;
    updateSoundBtn();
  });

  resumeBtn.addEventListener("click", () => {
    pauseOverlay.classList.add("hidden");
  });

  async function boot() {
    YTBridge.init();

    YTBridge.onPause(() => {
      pauseOverlay.classList.remove("hidden");
      if (activeAudioEl) activeAudioEl.pause();
      try {
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
      } catch {
        // ignore
      }
      if (audioCtx && audioCtx.state === "running") audioCtx.suspend().catch(() => {});
    });

    YTBridge.onResume(() => {
      pauseOverlay.classList.add("hidden");
      if (audioCtx && audioCtx.state === "suspended" && isSoundOn()) audioCtx.resume().catch(() => {});
    });

    YTBridge.onAudioChange((enabled) => {
      if (!enabled) {
        if (activeAudioEl) activeAudioEl.pause();
        try {
          if (typeof window !== "undefined" && "speechSynthesis" in window) {
            window.speechSynthesis.cancel();
          }
        } catch {
          // ignore
        }
      }
      updateSoundBtn();
    });

    requestAnimationFrame(() => YTBridge.firstFrameReady());

    saveData = await YTBridge.loadSave(DEFAULT_SAVE);
    if (!Array.isArray(saveData.reviewQueue)) saveData.reviewQueue = [];
    if (!Array.isArray(saveData.badges)) saveData.badges = [];
    if (!Array.isArray(saveData.ownedThemes)) saveData.ownedThemes = ["saffron"];
    if (!saveData.theme) saveData.theme = "saffron";
    if (!saveData.worldStars || typeof saveData.worldStars !== "object") saveData.worldStars = {};

    applyTheme(saveData.theme);
    updateSoundBtn();
    renderHome();

    YTBridge.gameReady();
  }

  boot();
})();

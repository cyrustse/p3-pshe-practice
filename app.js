import {
  playSfx,
  setSfxEnabled,
  isSfxEnabled,
  speakCantonese
} from './audio-engine.js';
import { STAGES, CHALLENGES, HK_LANDMARKS, DAILY_HABITS } from './stages-data.js';
import { DAILY_BANK } from './daily-bank.js';

const ALL_QUESTIONS = [...CHALLENGES, ...DAILY_BANK];
const DAILY_COUNT = 30;
const DAILY_ID_SET = new Set(DAILY_BANK.map((q) => q.id));

const STORAGE = {
  stars: 'p3_pshe_stars',
  streak: 'p3_pshe_streak',
  badges: 'p3_pshe_badges',
  stageScores: 'p3_pshe_stage_scores',
  wrongIds: 'p3_pshe_wrong_ids',
  habits: 'p3_pshe_habits',
  dailyDates: 'p3_pshe_daily_dates',
  seenIds: 'p3_pshe_seen_ids'
};

const state = {
  view: 'map',
  playMode: 'stage', // 'stage' | 'daily' | 'wrong'
  stars: Number(localStorage.getItem(STORAGE.stars) || 0),
  streak: Number(localStorage.getItem(STORAGE.streak) || 0),
  badges: JSON.parse(localStorage.getItem(STORAGE.badges) || '[]'),
  stageScores: JSON.parse(localStorage.getItem(STORAGE.stageScores) || '{}'),
  wrongIds: JSON.parse(localStorage.getItem(STORAGE.wrongIds) || '[]'),
  checkedHabits: JSON.parse(localStorage.getItem(STORAGE.habits) || '[]'),
  dailyDates: JSON.parse(localStorage.getItem(STORAGE.dailyDates) || '[]'),
  seenIds: JSON.parse(localStorage.getItem(STORAGE.seenIds) || '[]'),
  activeLandmarkId: null,
  activeStage: null,
  list: [],
  idx: 0,
  answered: false,
  sessionCorrect: 0,
  // per-challenge interactive states
  selectedChoice: null,
  selectedRpgAction: null,
  sortSelectedItem: null,
  sortPlacements: {}
};

const el = {
  starCount: document.getElementById('starCount'),
  streakCount: document.getElementById('streakCount'),
  badgeCount: document.getElementById('badgeCount'),
  wrongBadge: document.getElementById('wrongBadge'),
  sfxToggleBtn: document.getElementById('sfxToggleBtn'),
  viewMap: document.getElementById('view-map'),
  viewPlay: document.getElementById('view-play'),
  viewExplore: document.getElementById('view-explore'),
  viewBadges: document.getElementById('view-badges'),
  dailyBanner: document.getElementById('dailyBanner'),
  stagesGrid: document.getElementById('stagesGrid'),
  arenaCard: document.getElementById('arenaCard'),
  badgesGrid: document.getElementById('badgesGrid'),
  hkMapGrid: document.getElementById('hkMapGrid'),
  landmarkDetail: document.getElementById('landmarkDetail'),
  habitsList: document.getElementById('habitsList'),
  habitProgressText: document.getElementById('habitProgressText'),
  habitProgressFill: document.getElementById('habitProgressFill'),
  habitBanner: document.getElementById('habitBanner'),
  resetHabitsBtn: document.getElementById('resetHabitsBtn')
};

function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function saveState() {
  localStorage.setItem(STORAGE.stars, String(state.stars));
  localStorage.setItem(STORAGE.streak, String(state.streak));
  localStorage.setItem(STORAGE.badges, JSON.stringify(state.badges));
  localStorage.setItem(STORAGE.stageScores, JSON.stringify(state.stageScores));
  localStorage.setItem(STORAGE.wrongIds, JSON.stringify(state.wrongIds));
  localStorage.setItem(STORAGE.habits, JSON.stringify(state.checkedHabits));
  localStorage.setItem(STORAGE.dailyDates, JSON.stringify(state.dailyDates));
  localStorage.setItem(STORAGE.seenIds, JSON.stringify(state.seenIds));
  renderHUD();
}

function renderHUD() {
  el.starCount.textContent = state.stars;
  el.streakCount.textContent = state.streak;
  el.badgeCount.textContent = state.badges.length;
  el.wrongBadge.textContent = state.wrongIds.length;
}

function switchView(view) {
  state.view = view;
  document.querySelectorAll('.nav-btn[data-view]').forEach((b) => {
    b.classList.toggle('active', b.dataset.view === view);
  });

  const isPlayView = view === 'play' || view === 'daily' || view === 'wrong';
  el.viewMap.classList.toggle('hidden', view !== 'map');
  el.viewPlay.classList.toggle('hidden', !isPlayView);
  el.viewExplore.classList.toggle('hidden', view !== 'explore');
  el.viewBadges.classList.toggle('hidden', view !== 'badges');

  if (view === 'map') renderMap();
  if (view === 'daily') startDailyChallenge();
  if (view === 'badges') renderBadges();
  if (view === 'explore') {
    renderHkMap();
    renderHabits();
  }
  if (view === 'wrong') startWrongReview();
}

function renderDailyBanner() {
  if (!el.dailyBanner) return;
  const todayKey = getTodayKey();
  const checkedInToday = state.dailyDates.includes(todayKey);
  const totalDays = state.dailyDates.length;
  const seenCount = state.seenIds.filter((id) => DAILY_ID_SET.has(id)).length;

  el.dailyBanner.innerHTML = `
    <div class="daily-banner-info">
      <div class="daily-banner-title">📅 每日 30 題人文挑戰（150 題專屬題庫）</div>
      <div class="daily-banner-sub">
        智能優先重溫錯題及未做新題，連續 5 日 30 題不重複，輕鬆鞏固小三人文科知識！
      </div>
      <div class="daily-status-row">
        <span class="daily-pill ${checkedInToday ? 'done' : ''}">
          ${checkedInToday ? '✅ 今日已打卡' : '📅 今日未打卡'}
        </span>
        <span class="daily-pill streak">🔥 累積打卡 ${totalDays} 天</span>
        <span class="daily-pill progress">📚 題庫進度 ${seenCount} / ${DAILY_BANK.length} 題</span>
      </div>
    </div>
    <button class="daily-cta-btn" id="startDailyBannerBtn">📅 開始今日 30 題挑戰</button>
  `;

  document.getElementById('startDailyBannerBtn').addEventListener('click', () => {
    playSfx('pop');
    switchView('daily');
  });
}

function renderMap() {
  renderDailyBanner();
  el.stagesGrid.innerHTML = STAGES.map((st) => {
    const best = state.stageScores[st.id] || 0;
    const total = CHALLENGES.filter((c) => c.stageId === st.id).length;
    const starsEarned = best >= total ? 3 : best >= 5 ? 2 : best >= 3 ? 1 : 0;
    const starStr = '⭐'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);
    const hasBadge = state.badges.includes(st.id);

    return `
      <div class="stage-card" style="background:${st.bg}" data-stage="${st.id}">
        <div class="stage-top">
          <div class="stage-icon">${st.icon}</div>
          <div>
            <div class="stage-num" style="color:${st.color}">第 ${st.num} 島 ${hasBadge ? '・🏅已獲徽章' : ''}</div>
            <div class="stage-title">${st.title}</div>
            <div class="stage-sub">${st.subtitle}</div>
          </div>
        </div>
        <div class="stage-footer">
          <div class="stage-stars" title="最高紀錄 ${best}/${total}">${starStr}</div>
          <span class="play-pill">開始闖關 →</span>
        </div>
      </div>
    `;
  }).join('');

  el.stagesGrid.querySelectorAll('.stage-card').forEach((card) => {
    card.addEventListener('click', () => startStage(card.dataset.stage));
  });
}

function renderBadges() {
  el.badgesGrid.innerHTML = STAGES.map((st) => {
    const unlocked = state.badges.includes(st.id);
    return `
      <div class="badge-card ${unlocked ? '' : 'locked'}">
        <div class="badge-emoji">${st.icon}</div>
        <div style="font-weight:900;font-size:1.05rem;">${st.badgeName}</div>
        <div style="font-size:0.84rem;color:#64748b;margin-top:4px;">
          ${unlocked ? '✅ 已解鎖！好犀利！' : `於「${st.title}」答對 5 題解鎖`}
        </div>
      </div>
    `;
  }).join('');
}

function startStage(stageId) {
  state.playMode = 'stage';
  state.activeStage = STAGES.find((s) => s.id === stageId);
  state.list = CHALLENGES.filter((c) => c.stageId === stageId);
  state.idx = 0;
  state.sessionCorrect = 0;
  state.view = 'play';
  el.viewMap.classList.add('hidden');
  el.viewExplore.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function startDailyChallenge() {
  state.playMode = 'daily';
  state.activeStage = null;

  const wrongSet = new Set(state.wrongIds);
  const seenSet = new Set(state.seenIds);

  const wrongDaily = shuffle(DAILY_BANK.filter((q) => wrongSet.has(q.id)));
  const unseenDaily = shuffle(DAILY_BANK.filter((q) => !wrongSet.has(q.id) && !seenSet.has(q.id)));

  const picked = [];
  const pickedIds = new Set();

  for (const q of [...wrongDaily, ...unseenDaily]) {
    if (picked.length >= DAILY_COUNT) break;
    picked.push(q);
    pickedIds.add(q.id);
  }

  // 若未做題目不足以湊夠 30 題，重置已見紀錄展開新一輪 5 日循環
  if (picked.length < DAILY_COUNT) {
    state.seenIds = [];
    saveState();
    const rest = shuffle(DAILY_BANK.filter((q) => !pickedIds.has(q.id)));
    for (const q of rest) {
      if (picked.length >= DAILY_COUNT) break;
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  state.list = picked.map((q) => ({
    ...q,
    options: shuffle(q.options)
  }));
  state.idx = 0;
  state.sessionCorrect = 0;
  el.viewMap.classList.add('hidden');
  el.viewExplore.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function startWrongReview() {
  state.playMode = 'wrong';
  state.activeStage = null;
  state.list = ALL_QUESTIONS.filter((c) => state.wrongIds.includes(c.id)).map((c) =>
    c.type === 'choice' ? { ...c, options: shuffle(c.options) } : c
  );
  state.idx = 0;
  state.sessionCorrect = 0;
  el.viewMap.classList.add('hidden');
  el.viewExplore.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');

  if (state.list.length === 0) {
    el.arenaCard.innerHTML = `
      <div style="text-align:center;padding:30px 10px;">
        <div style="font-size:3.2rem">🎉</div>
        <h2 style="margin:10px 0">錯題本暫時清空！</h2>
        <p style="color:#64748b;margin-bottom:18px;">表現非常好，快去其他人文探險島嶼或「每日 30 題」繼續冒險啦！</p>
        <div class="action-row">
          <button class="btn-primary" id="emptyBackBtn">🗺️ 返回探險地圖</button>
          <button class="btn-secondary" id="emptyDailyBtn">📅 開始每日 30 題</button>
        </div>
      </div>
    `;
    document.getElementById('emptyBackBtn').addEventListener('click', () => switchView('map'));
    document.getElementById('emptyDailyBtn').addEventListener('click', () => switchView('daily'));
    return;
  }
  renderChallenge();
}

function resetPerChallengeState() {
  state.answered = false;
  state.selectedChoice = null;
  state.selectedRpgAction = null;
  state.sortSelectedItem = null;
  state.sortPlacements = {};
}

function renderChallenge() {
  if (state.idx >= state.list.length) {
    renderStageComplete();
    return;
  }

  const c = state.list[state.idx];
  resetPerChallengeState();
  const total = state.list.length;
  const pct = Math.round((state.idx / total) * 100);
  const stageLabel =
    state.playMode === 'daily'
      ? '📅 每日 30 題挑戰'
      : state.activeStage
        ? `${state.activeStage.icon} ${state.activeStage.title}`
        : '📕 錯題重溫';

  let interactiveHtml = '';
  let submitLabel = '檢查答案 ✨';

  if (c.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    interactiveHtml = `
      ${c.svg ? `<div class="svg-wrap">${c.svg()}</div>` : ''}
      <div class="options-grid">
        ${c.options
          .map(
            (opt, i) => `
          <button class="opt-btn" data-idx="${i}">
            <span class="opt-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (c.type === 'rpg_scenario') {
    submitLabel = '決定行動 ✨';
    interactiveHtml = `
      ${c.svg ? `<div class="svg-wrap">${c.svg()}</div>` : ''}
      <div class="rpg-scene-box">
        <span class="rpg-scene-badge">${c.sceneBadge}</span>
        <div class="rpg-story-text">${c.story}</div>
      </div>
      <div class="rpg-actions-list">
        ${c.actions
          .map(
            (act) => `
          <button class="rpg-action-btn" data-action="${act.id}">
            <span class="rpg-action-icon">${act.icon}</span>
            <span>${act.label}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (c.type === 'sort_bins') {
    const gridClass = c.bins.length === 3 ? 'bins-grid bins-3' : 'bins-grid';
    interactiveHtml = `
      <p class="sort-hint">
        玩法：先撳上面一個項目，再撳下面要放入嘅分類箱！
      </p>
      <div class="sort-items" id="sortItems">
        ${c.items
          .map(
            (it) => `
          <button class="sort-chip" data-item="${it.id}">
            <span>${it.emoji}</span><span>${it.label}</span>
          </button>
        `
          )
          .join('')}
      </div>
      <div class="${gridClass}" id="binsGrid">
        ${c.bins
          .map(
            (b) => `
          <div class="bin-box ${b.colorClass || ''}" data-bin="${b.id}">
            <div class="bin-title">${b.label}</div>
            <div class="bin-contents" id="bin-content-${b.id}"></div>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetSortBtn">🔄 重新分類</button>
      </div>
    `;
  }

  const isDaily = state.playMode === 'daily';
  const unitLabel = state.playMode === 'stage' ? '關' : '題';
  const nextLabel =
    state.idx + 1 < total
      ? `下一${unitLabel} →`
      : isDaily
        ? '完成今日打卡 🏆'
        : state.playMode === 'stage'
          ? '查看過關獎勵 🏆'
          : '查看重溫成績 🏆';

  el.arenaCard.innerHTML = `
    <div class="arena-top">
      <button class="back-btn" id="backMapBtn">← 返回地圖</button>
      <span style="font-weight:900;color:#b43e1f">${stageLabel} ・ ${c.topic}</span>
      <span style="font-weight:800;color:#64748b">第 ${state.idx + 1} / ${total} ${unitLabel}</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="prompt-row">
      <div class="prompt-text">${c.prompt}</div>
      <button class="tts-btn" id="ttsPromptBtn">🔊 讀題</button>
    </div>

    ${interactiveHtml}

    <div class="action-row">
      <button class="btn-primary" id="submitBtn">${submitLabel}</button>
      <button class="btn-primary hidden" id="nextBtn">${nextLabel}</button>
    </div>

    <div id="feedbackBox" class="feedback-box hidden"></div>
  `;

  document.getElementById('backMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('ttsPromptBtn').addEventListener('click', () => {
    const speakText = c.type === 'rpg_scenario' ? `${c.prompt} ${c.story}` : c.prompt;
    speakCantonese(speakText);
  });
  document.getElementById('submitBtn').addEventListener('click', () => handleSubmit(c));
  document.getElementById('nextBtn').addEventListener('click', () => {
    state.idx += 1;
    renderChallenge();
  });

  bindChallengeEvents(c);
}

function bindChallengeEvents(c) {
  if (c.type === 'choice') {
    document.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.answered) return;
        state.selectedChoice = c.options[Number(btn.dataset.idx)];
        document.querySelectorAll('.opt-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        playSfx('pop');
      });
    });
  } else if (c.type === 'rpg_scenario') {
    document.querySelectorAll('.rpg-action-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.answered) return;
        state.selectedRpgAction = btn.dataset.action;
        document.querySelectorAll('.rpg-action-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        playSfx('pop');
      });
    });
  } else if (c.type === 'sort_bins') {
    const renderBins = () => {
      c.bins.forEach((b) => {
        const box = document.getElementById(`bin-content-${b.id}`);
        const placed = c.items.filter((it) => state.sortPlacements[it.id] === b.id);
        box.innerHTML = placed.map((it) => `<span class="bin-pill">${it.emoji} ${it.label}</span>`).join('');
      });
      document.querySelectorAll('.sort-chip').forEach((ch) => {
        const id = ch.dataset.item;
        ch.classList.toggle('active', state.sortSelectedItem === id);
        ch.classList.toggle('placed', Boolean(state.sortPlacements[id]));
      });
    };
    document.querySelectorAll('.sort-chip').forEach((ch) => {
      ch.addEventListener('click', () => {
        if (state.answered) return;
        state.sortSelectedItem = ch.dataset.item;
        playSfx('pop');
        renderBins();
      });
    });
    document.querySelectorAll('.bin-box').forEach((bin) => {
      bin.addEventListener('click', () => {
        if (state.answered || !state.sortSelectedItem) return;
        state.sortPlacements[state.sortSelectedItem] = bin.dataset.bin;
        state.sortSelectedItem = null;
        playSfx('splash');
        renderBins();
      });
    });
    document.getElementById('resetSortBtn').addEventListener('click', () => {
      if (state.answered) return;
      state.sortPlacements = {};
      state.sortSelectedItem = null;
      renderBins();
    });
  }
}

function handleSubmit(c) {
  if (state.answered) return;
  let isCorrect = false;
  let consequenceHtml = '';

  if (c.type === 'choice') {
    if (!state.selectedChoice) return alert('請先揀一個答案呀！');
    isCorrect = state.selectedChoice === c.answer;
    document.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.disabled = true;
      const optVal = c.options[Number(btn.dataset.idx)];
      if (optVal === c.answer) btn.classList.add('correct');
      else if (optVal === state.selectedChoice && !isCorrect) btn.classList.add('wrong');
    });
  } else if (c.type === 'rpg_scenario') {
    if (!state.selectedRpgAction) return alert('請先揀一個你要採取嘅行動呀！');
    const chosen = c.actions.find((a) => a.id === state.selectedRpgAction);
    const best = c.actions.find((a) => a.isBest);
    isCorrect = Boolean(chosen && chosen.isBest);
    document.querySelectorAll('.rpg-action-btn').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.action === best.id) btn.classList.add('correct');
      else if (btn.dataset.action === state.selectedRpgAction && !isCorrect) btn.classList.add('wrong');
    });
    if (chosen) {
      consequenceHtml = `
        <div class="consequence-box">
          📖 <strong>故事結局：</strong>${chosen.consequence}
        </div>
      `;
    }
  } else if (c.type === 'sort_bins') {
    if (Object.keys(state.sortPlacements).length < c.items.length) {
      return alert(`請將全部 ${c.items.length} 個項目都分類放入分類箱先！`);
    }
    isCorrect = c.items.every((it) => state.sortPlacements[it.id] === it.bin);
  }

  state.answered = true;
  if (DAILY_ID_SET.has(c.id) && !state.seenIds.includes(c.id)) {
    state.seenIds.push(c.id);
  }

  if (isCorrect) {
    state.sessionCorrect += 1;
    state.stars += 1;
    state.streak += 1;
    if (state.playMode !== 'stage') {
      state.wrongIds = state.wrongIds.filter((id) => id !== c.id);
    }
    playSfx('correct');
  } else {
    state.streak = 0;
    if (!state.wrongIds.includes(c.id)) state.wrongIds.push(c.id);
    playSfx('wrong');
  }
  saveState();

  const fb = document.getElementById('feedbackBox');
  fb.classList.remove('hidden', 'ok', 'no');
  fb.classList.add(isCorrect ? 'ok' : 'no');
  fb.innerHTML = `
    <div style="font-size:1.1rem;margin-bottom:6px;">
      ${isCorrect ? '🎉 太犀利喇！過關成功，加 1 粒星！' : '💡 差少少呀！唔緊要，睇下小貼士再加油！'}
    </div>
    ${consequenceHtml}
    <div style="margin-top:8px;">${c.explanation}</div>
  `;

  document.getElementById('submitBtn').classList.add('hidden');
  document.getElementById('nextBtn').classList.remove('hidden');
}

function renderStageComplete() {
  const total = state.list.length;
  const ok = state.sessionCorrect;
  const pct = total > 0 ? Math.round((ok / total) * 100) : 0;

  if (state.playMode === 'daily') {
    const todayKey = getTodayKey();
    const isFirstToday = !state.dailyDates.includes(todayKey);
    if (isFirstToday) {
      state.dailyDates.push(todayKey);
      saveState();
    }
    const seenCount = state.seenIds.filter((id) => DAILY_ID_SET.has(id)).length;
    playSfx('win');

    el.arenaCard.innerHTML = `
      <div style="text-align:center;padding:24px 10px;">
        <div style="font-size:3.6rem">${pct >= 80 ? '🏆' : '🎉'}</div>
        <h2 style="font-size:1.65rem;margin:8px 0;">📅 每日 30 題挑戰完成！</h2>
        <div style="font-size:2.6rem;font-weight:900;color:#d9532f;margin:8px 0;">${ok} / ${total} <span style="font-size:1.2rem;color:#0f766e;">(${pct}%)</span></div>
        <div class="daily-checkin-card">
          <div style="font-size:1.12rem;">✅ ${isFirstToday ? '今日打卡成功！太叻喇！' : '今日已完成打卡，額外加操好勤力！'}</div>
          <div>🔥 累積打卡：${state.dailyDates.length} 天</div>
          <div>📚 每日題庫進度：已練習 ${seenCount} / ${DAILY_BANK.length} 題</div>
        </div>
        <p style="color:#64748b;margin:14px 0 20px;">
          ${pct >= 80 ? '你嘅小三人文科常識好紮實，繼續保持每日打卡好習慣！' : '做得好！可以去「📕 錯題重溫」重溫答錯嘅題目，下次一定更高分！'}
        </p>
        <div class="action-row">
          <button class="btn-primary" id="doneMapBtn">🗺️ 返回探險地圖</button>
          <button class="btn-secondary" id="replayDailyBtn">🔄 再挑戰 30 題</button>
          ${state.wrongIds.length > 0 ? '<button class="btn-secondary" id="goWrongBtn">📕 重溫錯題</button>' : ''}
        </div>
      </div>
    `;

    document.getElementById('doneMapBtn').addEventListener('click', () => switchView('map'));
    document.getElementById('replayDailyBtn').addEventListener('click', () => startDailyChallenge());
    const goWrongBtn = document.getElementById('goWrongBtn');
    if (goWrongBtn) goWrongBtn.addEventListener('click', () => switchView('wrong'));
    return;
  }

  let newBadgeMsg = '';
  if (state.activeStage) {
    const prev = state.stageScores[state.activeStage.id] || 0;
    if (ok > prev) state.stageScores[state.activeStage.id] = ok;
    if (ok >= 5 && !state.badges.includes(state.activeStage.id)) {
      state.badges.push(state.activeStage.id);
      newBadgeMsg = `<div style="margin:12px 0;padding:12px;background:#fef3c7;border-radius:14px;font-weight:900;color:#92400e;">🏅 恭喜解鎖新徽章：【${state.activeStage.badgeName}】！</div>`;
    }
    saveState();
  }
  playSfx('win');

  el.arenaCard.innerHTML = `
    <div style="text-align:center;padding:24px 10px;">
      <div style="font-size:3.5rem">${ok >= 5 ? '🏆' : '🌟'}</div>
      <h2 style="font-size:1.6rem;margin:8px 0;">${state.activeStage ? state.activeStage.title : '錯題重溫'} 完成！</h2>
      <div style="font-size:2.6rem;font-weight:900;color:#d9532f;margin:8px 0;">${ok} / ${total}</div>
      ${newBadgeMsg}
      <p style="color:#64748b;margin-bottom:20px;">
        ${ok >= 5 ? '你已經掌握晒呢個人文島嶼嘅小公民秘訣！' : '多玩一次或去錯題本重溫，答對 5 題就可以拎徽章！'}
      </p>
      <div class="action-row">
        <button class="btn-primary" id="doneMapBtn">🗺️ 返回探險地圖</button>
        <button class="btn-secondary" id="replayStageBtn">🔄 再玩一次</button>
      </div>
    </div>
  `;

  document.getElementById('doneMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('replayStageBtn').addEventListener('click', () => {
    if (state.activeStage) startStage(state.activeStage.id);
    else startWrongReview();
  });
}

// ================= 香港探索角：社區小地圖 + 每日好習慣打卡板 =================
function renderHkMap() {
  el.hkMapGrid.innerHTML = HK_LANDMARKS.map(
    (lm) => `
    <button class="landmark-tile ${state.activeLandmarkId === lm.id ? 'active' : ''}" data-landmark="${lm.id}">
      <span class="landmark-emoji">${lm.emoji}</span>
      <span class="landmark-name">${lm.name}</span>
      <span class="landmark-tag">${lm.tag}</span>
    </button>
  `
  ).join('');

  el.hkMapGrid.querySelectorAll('.landmark-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      state.activeLandmarkId = tile.dataset.landmark;
      playSfx('pop');
      renderHkMap();
      renderLandmarkDetail();
    });
  });

  if (state.activeLandmarkId) renderLandmarkDetail();
}

function renderLandmarkDetail() {
  const lm = HK_LANDMARKS.find((item) => item.id === state.activeLandmarkId);
  if (!lm) return;

  el.landmarkDetail.innerHTML = `
    <div class="landmark-detail-top">
      <div class="landmark-detail-title">${lm.title}</div>
      <button class="tts-btn" id="ttsLandmarkBtn">🔊 廣東話朗讀介紹</button>
    </div>
    <ul class="landmark-fact-list">
      ${lm.facts.map((f) => `<li>✨ ${f}</li>`).join('')}
    </ul>
  `;

  document.getElementById('ttsLandmarkBtn').addEventListener('click', () => speakCantonese(lm.tts));
}

function renderHabits() {
  const total = DAILY_HABITS.length;
  const done = state.checkedHabits.length;
  const pct = Math.round((done / total) * 100);

  el.habitProgressText.textContent = `今日已打卡：${done} / ${total}`;
  el.habitProgressFill.style.width = `${pct}%`;

  el.habitsList.innerHTML = DAILY_HABITS.map((h) => {
    const checked = state.checkedHabits.includes(h.id);
    return `
      <button class="habit-item ${checked ? 'checked' : ''}" data-habit="${h.id}">
        <span class="habit-check-box">${checked ? '✓' : ''}</span>
        <span>${h.icon} ${h.text}</span>
      </button>
    `;
  }).join('');

  el.habitsList.querySelectorAll('.habit-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.habit;
      if (state.checkedHabits.includes(id)) {
        state.checkedHabits = state.checkedHabits.filter((x) => x !== id);
        playSfx('pop');
      } else {
        state.checkedHabits.push(id);
        if (state.checkedHabits.length === total) {
          playSfx('win');
        } else {
          playSfx('check');
        }
      }
      saveState();
      renderHabits();
    });
  });

  if (done === total) {
    el.habitBanner.classList.remove('hidden');
    el.habitBanner.textContent = '🌟 太棒喇！你已經完成晒全部 6 個好習慣，係今日嘅「香港模範小公民」！';
  } else if (done >= 3) {
    el.habitBanner.classList.remove('hidden');
    el.habitBanner.textContent = `👍 已經完成 ${done} 個好習慣！繼續加油，向模範小公民出發！`;
  } else {
    el.habitBanner.classList.add('hidden');
  }
}

// ================= 初始化 =================
document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

el.sfxToggleBtn.addEventListener('click', () => {
  const next = !isSfxEnabled();
  setSfxEnabled(next);
  el.sfxToggleBtn.textContent = next ? '🔊 音效：開' : '🔇 音效：關';
});

el.resetHabitsBtn.addEventListener('click', () => {
  state.checkedHabits = [];
  saveState();
  renderHabits();
  playSfx('pop');
});

renderHUD();
renderMap();
renderHkMap();
renderHabits();

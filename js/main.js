/* ═══════════════════════════════════════════════════════════════════
   main.js — Boot, screen registration, event wiring
   ═══════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // ── Init state ────────────────────────────────────────────────
  State.init();

  // ── Init sprites ──────────────────────────────────────────────
  initSprites();

  // ── Register screens ──────────────────────────────────────────
  Screens.register('screen-title', {
    onEnter() { Title.render(); }
  });

  Screens.register('screen-world-map', {
    onEnter() { WorldMap.render(); }
  });

  Screens.register('screen-module-select', {
    onEnter() {} // populated by WorldMap.showModules()
  });

  Screens.register('screen-lesson', {
    onEnter(p) {
      if (p && p.worldId && p.moduleId) Lesson.show(p.worldId, p.moduleId);
    }
  });

  Screens.register('screen-battle', {
    onEnter(p) {
      if (p && p.worldId && p.moduleId) {
        Battle.start(p.worldId, p.moduleId);
      }
      Player.updateHUD();
    }
  });

  Screens.register('screen-battle-result', {
    onEnter(p) { Result.render(p); }
  });

  Screens.register('screen-level-up', {
    onEnter(p) { LevelUp.render(p); }
  });

  Screens.register('screen-settings', {
    onEnter() { Settings.render(); }
  });

  // ── Wire global buttons ───────────────────────────────────────

  /* Title screen */
  document.getElementById('btn-new-game')?.addEventListener('click', Title.startNewGame);
  document.getElementById('btn-continue')?.addEventListener('click', () => {
    Screens.go('screen-world-map');
  });
  document.getElementById('btn-new-from-continue')?.addEventListener('click', () => {
    Confirm.show(
      'RESET SAVE?',
      'This will erase all progress. Sabrina will be devastated. (No she won\'t.)',
      () => { State.reset(); Screens.go('screen-title'); Title.render(); }
    );
  });
  document.getElementById('btn-title-settings')?.addEventListener('click', () => {
    Screens.go('screen-settings');
  });

  /* World map */
  document.getElementById('btn-wm-settings')?.addEventListener('click', () => {
    Screens.go('screen-settings');
  });

  /* Module select */
  document.getElementById('btn-ms-back')?.addEventListener('click', () => {
    Screens.go('screen-world-map');
  });

  /* Lesson */
  document.getElementById('btn-lesson-back')?.addEventListener('click', () => {
    const worldId = State.get().progress.currentWorldId || 'world1';
    WorldMap.showModules(worldId);
  });
  document.getElementById('btn-start-battle')?.addEventListener('click', () => {
    Lesson.startBattle();
  });

  /* Battle */
  document.getElementById('btn-submit-answer')?.addEventListener('click', () => {
    Battle.submit();
  });
  document.getElementById('btn-use-hint')?.addEventListener('click', () => {
    Battle.useHint();
  });
  document.getElementById('btn-use-skip')?.addEventListener('click', () => {
    Battle.useSkip();
  });
  document.getElementById('btn-formula-card')?.addEventListener('click', () => {
    Battle.showFormulaCard();
  });
  document.getElementById('btn-close-formula')?.addEventListener('click', () => {
    document.getElementById('formula-overlay').style.display = 'none';
  });

  /* Settings */
  document.getElementById('btn-settings-back')?.addEventListener('click', () => {
    const prev = State.get().progress.currentWorldId ? 'screen-world-map' : 'screen-title';
    Screens.go(prev);
  });
  document.getElementById('btn-toggle-sound')?.addEventListener('click', (e) => {
    const s = State.get();
    s.settings.soundEnabled = !s.settings.soundEnabled;
    State.save();
    e.target.textContent = s.settings.soundEnabled ? 'ON' : 'OFF';
    e.target.classList.toggle('off', !s.settings.soundEnabled);
  });
  document.getElementById('btn-toggle-roast')?.addEventListener('click', (e) => {
    const s = State.get();
    const levels = ['full', 'mild', 'off'];
    const cur = levels.indexOf(s.settings.sabrineRoastLevel);
    s.settings.sabrineRoastLevel = levels[(cur + 1) % levels.length];
    State.save();
    const labels = { full: 'FULL CHAOS', mild: 'MILD', off: 'OFF' };
    e.target.textContent = labels[s.settings.sabrineRoastLevel];
  });
  document.getElementById('btn-reset-game')?.addEventListener('click', () => {
    Confirm.show(
      'RESET ALL PROGRESS?',
      'Everything will be deleted. Your XP, your progress, your pride. Gone.',
      () => {
        State.reset();
        Screens.go('screen-title');
        Title.render();
      }
    );
  });

  /* Confirm dialog */
  document.getElementById('btn-confirm-no')?.addEventListener('click', () => {
    document.getElementById('confirm-overlay').style.display = 'none';
  });

  /* Result screen */
  document.getElementById('btn-result-continue')?.addEventListener('click', () => {
    Screens.go('screen-world-map');
  });
  document.getElementById('btn-result-retry')?.addEventListener('click', () => {
    const s = State.get();
    const moduleId = s.battle.moduleId || 'w1m1';
    const worldId  = 'world' + moduleId.charAt(1);
    Screens.go('screen-lesson', { worldId, moduleId });
    Lesson.show(worldId, moduleId);
  });

  /* Level-up continue */
  document.getElementById('btn-levelup-continue')?.addEventListener('click', () => {
    Screens.go('screen-world-map');
  });

  // ── Initial screen ────────────────────────────────────────────
  Screens.go('screen-title');
});

// ── Title ──────────────────────────────────────────────────────────
const Title = {
  render() {
    const hasSave = State.hasSave();
    const s = State.get();
    const newSection = document.getElementById('title-new-section');
    const contSection = document.getElementById('title-continue-section');
    const saveInfo = document.getElementById('title-save-info');

    if (hasSave && s.playerName) {
      if (newSection) newSection.style.display = 'none';
      if (contSection) contSection.style.display = 'flex';
      if (saveInfo) {
        saveInfo.textContent = `${s.playerName} · LVL ${s.player.level} · ${Player.getClassLabel(s.player.class)}`;
      }
    } else {
      if (newSection) newSection.style.display = 'flex';
      if (contSection) contSection.style.display = 'none';
    }
  },

  startNewGame() {
    const nameInput = document.getElementById('player-name-input');
    const name = nameInput ? nameInput.value.trim() : '';
    if (!name) {
      nameInput && nameInput.focus();
      nameInput && (nameInput.style.borderColor = 'var(--color-red)');
      setTimeout(() => nameInput && (nameInput.style.borderColor = ''), 800);
      return;
    }
    const s = State.get();
    s.playerName = name;
    s.flags.nameEntered = true;
    State.save();
    Screens.go('screen-world-map');
  }
};

// ── Result ─────────────────────────────────────────────────────────
const Result = {
  render(p) {
    const { stars = 0, xpEarned = 0, accuracy = 0, bestStreak = 0,
            sabrText = '', emotion = 'default', defeat = false, pendingLevelUp } = p || {};

    // Header
    const header = document.getElementById('result-header');
    if (header) {
      header.textContent = defeat ? 'BATTLE LOST' : 'BATTLE COMPLETE';
      header.style.color = defeat ? 'var(--color-red)' : 'var(--color-gold)';
    }

    // Sabrina
    const sprite = document.getElementById('result-sabrina-sprite');
    if (sprite) setEmotion(sprite, emotion);
    const text = document.getElementById('result-sabrina-text');
    if (text) text.textContent = sabrText;

    // Stars (with animation delay)
    for (let i = 1; i <= 3; i++) {
      const el = document.getElementById('star-' + i);
      if (el) {
        el.textContent = '☆';
        el.classList.remove('filled');
        if (!defeat && i <= stars) {
          setTimeout(() => {
            el.textContent = '★';
            el.classList.add('filled');
          }, i * 300);
        }
      }
    }

    // Stats
    const el = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    el('result-xp',       defeat ? '+0 XP' : `+${xpEarned} XP`);
    el('result-accuracy', accuracy + '%');
    el('result-streak',   bestStreak);

    // Show retry or continue
    const retryBtn = document.getElementById('btn-result-retry');
    const contBtn  = document.getElementById('btn-result-continue');
    if (retryBtn) retryBtn.style.display = defeat ? 'flex' : 'flex';
    if (contBtn)  contBtn.style.display  = defeat ? 'none'  : 'flex';

    // If level up pending, redirect to level-up screen after delay
    if (pendingLevelUp && !defeat) {
      setTimeout(() => {
        Screens.go('screen-level-up', pendingLevelUp);
      }, 3500);
    }
  }
};

// ── Level Up ───────────────────────────────────────────────────────
const LevelUp = {
  render(p) {
    const { newLevel = 1, newClass = null } = p || {};
    const levelEl = document.getElementById('levelup-level');
    if (levelEl) levelEl.textContent = 'LEVEL ' + newLevel;

    const classChange = document.getElementById('levelup-class-change');
    if (classChange) {
      if (newClass) {
        classChange.style.display = 'flex';
        const nameEl = document.getElementById('levelup-class-name');
        const descEl = document.getElementById('levelup-class-desc');
        if (nameEl) nameEl.textContent = Player.getClassLabel(newClass);
        if (descEl) descEl.textContent = Player.getClassDesc(newClass);
      } else {
        classChange.style.display = 'none';
      }
    }

    const sabrEl = document.getElementById('levelup-sabrina-text');
    if (sabrEl) sabrEl.textContent = getRoast('level_up');

    const sprite = document.querySelector('#screen-level-up .sabrina-sprite');
    if (sprite) setEmotion(sprite, 'reluctantly_impressed');
  }
};

// ── Settings ───────────────────────────────────────────────────────
const Settings = {
  render() {
    const s = State.get();
    const soundBtn = document.getElementById('btn-toggle-sound');
    const roastBtn = document.getElementById('btn-toggle-roast');
    if (soundBtn) {
      soundBtn.textContent = s.settings.soundEnabled ? 'ON' : 'OFF';
      soundBtn.classList.toggle('off', !s.settings.soundEnabled);
    }
    if (roastBtn) {
      const labels = { full: 'FULL CHAOS', mild: 'MILD', off: 'OFF' };
      roastBtn.textContent = labels[s.settings.sabrineRoastLevel] || 'FULL CHAOS';
    }
    const detail = document.getElementById('settings-save-detail');
    if (detail) {
      const used = JSON.stringify(s).length;
      detail.textContent = `Stored in browser localStorage (${Math.round(used/1024)}KB used)`;
    }
  }
};

// ── Confirm ────────────────────────────────────────────────────────
const Confirm = {
  _cb: null,
  show(title, text, onYes) {
    this._cb = onYes;
    const overlay = document.getElementById('confirm-overlay');
    const titleEl = document.getElementById('confirm-title');
    const textEl  = document.getElementById('confirm-text');
    if (titleEl) titleEl.textContent = title;
    if (textEl)  textEl.textContent  = text;
    if (overlay) overlay.style.display = 'flex';

    document.getElementById('btn-confirm-yes').onclick = () => {
      overlay.style.display = 'none';
      if (this._cb) this._cb();
    };
  }
};

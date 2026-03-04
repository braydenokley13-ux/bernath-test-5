/* ═══════════════════════════════════════════════════════════════════
   player.js — Player display utilities
   ═══════════════════════════════════════════════════════════════════ */

const Player = {
  getClassLabel(cls) {
    return { student: 'STUDENT', mathlete: 'MATHLETE', wizard: 'WIZARD', engineer: 'ENGINEER' }[cls] || 'STUDENT';
  },

  getClassDesc(cls) {
    return {
      student:  'No special bonus yet. Keep grinding.',
      mathlete: '+10% XP on every correct answer.',
      wizard:   '1 free hint per battle. +10% XP.',
      engineer: 'Free formula reference card. +10% XP.'
    }[cls] || '';
  },

  updateHUD() {
    const s = State.get();
    const p = s.player;
    const b = s.battle;

    const hpPct = Math.max(0, (p.hp / p.maxHp) * 100);
    const mpPct = Math.max(0, (p.mp / p.maxMp) * 100);

    const hpFill = document.getElementById('hud-hp-fill');
    const mpFill = document.getElementById('hud-mp-fill');
    if (hpFill) {
      hpFill.style.width = hpPct + '%';
      hpFill.style.background = hpPct < 25 ? 'var(--color-red)' : hpPct < 50 ? '#ff8800' : 'var(--color-green)';
    }
    if (mpFill) mpFill.style.width = mpPct + '%';

    const el = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
    el('hud-hp', p.hp);
    el('hud-maxhp', p.maxHp);
    el('hud-mp', p.mp);
    el('hud-maxmp', p.maxMp);
    el('hud-xp-earned', '+' + b.xpEarnedThisBattle);
    el('hud-streak', p.streak + (p.streak >= 3 ? ' 🔥' : ''));
    el('hud-level', p.level);
    el('hud-class', this.getClassLabel(p.class));

    // Hint button label
    const hintLabel = document.getElementById('hint-cost-label');
    if (hintLabel) {
      if (p.class === 'wizard' && b.hintsUsedThisBattle === 0) {
        hintLabel.textContent = '(FREE)';
      } else {
        hintLabel.textContent = '(20 XP)';
      }
    }
  },

  updateWorldMapHeader() {
    const s = State.get();
    const p = s.player;
    const el = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
    el('wm-player-name', s.playerName || '???');
    el('wm-level', p.level);
    el('wm-xp', p.xp);

    const badge = document.getElementById('wm-class-badge');
    if (badge) {
      badge.textContent = this.getClassLabel(p.class);
      badge.className = 'class-badge ' + p.class;
    }
  },

  showXPPopup(amount, el) {
    const popup = document.getElementById('xp-popup');
    if (!popup) return;
    document.getElementById('xp-popup-value').textContent = amount;
    const rect = el ? el.getBoundingClientRect() : { left: window.innerWidth/2, top: window.innerHeight/2 };
    popup.style.left = (rect.left + rect.width/2 - 30) + 'px';
    popup.style.top = (rect.top - 20) + 'px';
    popup.style.display = 'block';
    popup.style.animation = 'none';
    void popup.offsetWidth;
    popup.style.animation = '';
    setTimeout(() => { popup.style.display = 'none'; }, 1500);
  }
};

/* ═══════════════════════════════════════════════════════════════════
   state.js — Game state + localStorage persistence
   ═══════════════════════════════════════════════════════════════════ */

const SAVE_KEY = 'sabrina_math_dungeon_v1';

const DEFAULT_STATE = {
  version: '1.0.0',
  playerName: '',
  player: {
    class: 'student',
    level: 1,
    xp: 0,
    xpToNextLevel: 100,
    hp: 100,
    maxHp: 100,
    mp: 20,
    maxMp: 20,
    streak: 0,
    bestStreak: 0,
    totalCorrect: 0,
    totalAttempts: 0,
    hintsUsedThisBattle: 0
  },
  progress: {
    currentWorldId: 'world1',
    unlockedWorlds: ['world1'],
    worlds: {
      world1: {
        id: 'world1',
        unlocked: true,
        completed: false,
        modules: {
          w1m1: { unlocked: true,  completed: false, stars: 0, highScore: 0, attempts: 0 },
          w1m2: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w1m3: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w1m4: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w1m5: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 }
        }
      },
      world2: {
        id: 'world2',
        unlocked: false,
        completed: false,
        modules: {
          w2m1: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w2m2: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w2m3: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 }
        }
      },
      world3: {
        id: 'world3',
        unlocked: false,
        completed: false,
        modules: {
          w3m1: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w3m2: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w3m3: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w3m4: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 }
        }
      },
      world4: {
        id: 'world4',
        unlocked: false,
        completed: false,
        modules: {
          w4m1: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w4m2: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w4m3: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w4m4: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 },
          w4m5: { unlocked: false, completed: false, stars: 0, highScore: 0, attempts: 0 }
        }
      }
    }
  },
  battle: {
    active: false,
    moduleId: null,
    questionIndex: 0,
    questions: [],
    wrongAttemptsOnCurrent: 0,
    hpAtBattleStart: 100,
    xpEarnedThisBattle: 0,
    correctThisBattle: 0,
    totalThisBattle: 0,
    bestStreakThisBattle: 0,
    hintsUsedThisBattle: 0,
    revealedHintSteps: 0,
    items: { hints: 3, skips: 1 }
  },
  settings: {
    soundEnabled: true,
    sabrineRoastLevel: 'full'
  },
  flags: {
    tutorialSeen: false,
    nameEntered: false,
    firstDeathSeen: false
  }
};

let _state = null;

function deepMerge(target, source) {
  const out = Object.assign({}, target);
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      out[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      out[key] = source[key];
    }
  }
  return out;
}

const State = {
  init() {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        _state = deepMerge(DEFAULT_STATE, parsed);
      } catch (e) {
        console.warn('Save corrupted, resetting.', e);
        _state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      }
    } else {
      _state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
    return _state;
  },

  get() {
    return _state;
  },

  save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(_state));
    } catch (e) {
      console.error('Save failed:', e);
    }
  },

  reset() {
    localStorage.removeItem(SAVE_KEY);
    _state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    return _state;
  },

  hasSave() {
    return !!localStorage.getItem(SAVE_KEY);
  },

  /* Player mutations */
  awardXP(amount) {
    const p = _state.player;
    const multiplier = this.getClassXPMultiplier();
    const bonus = Math.round(amount * (multiplier - 1));
    const total = amount + bonus;
    p.xp += total;
    _state.battle.xpEarnedThisBattle += total;
    const levelUp = this.checkLevelUp();
    this.save();
    return { xpAwarded: total, bonus, levelUp };
  },

  getClassXPMultiplier() {
    switch (_state.player.class) {
      case 'mathlete': return 1.10;
      case 'wizard':   return 1.10;
      case 'engineer': return 1.10;
      default:         return 1.00;
    }
  },

  checkLevelUp() {
    const p = _state.player;
    let leveled = false;
    let newClass = null;

    while (p.xp >= p.xpToNextLevel) {
      p.xp -= p.xpToNextLevel;
      p.level += 1;
      p.xpToNextLevel = Math.floor(100 * Math.pow(1.3, p.level - 1));
      leveled = true;

      // Check class change
      const cls = this.getClassForLevel(p.level);
      if (cls !== p.class) {
        p.class = cls;
        newClass = cls;
      }
    }
    return leveled ? { leveled: true, newLevel: p.level, newClass } : null;
  },

  getClassForLevel(level) {
    if (level >= 21) return 'engineer';
    if (level >= 11) return 'wizard';
    if (level >= 6)  return 'mathlete';
    return 'student';
  },

  drainHP(amount) {
    const p = _state.player;
    p.hp = Math.max(0, p.hp - amount);
    this.save();
    return p.hp;
  },

  healMP(amount) {
    const p = _state.player;
    p.mp = Math.min(p.maxMp, p.mp + amount);
    this.save();
  },

  drainMP(amount) {
    const p = _state.player;
    p.mp = Math.max(0, p.mp - amount);
    this.save();
  },

  incrementStreak() {
    const p = _state.player;
    p.streak++;
    if (p.streak > p.bestStreak) p.bestStreak = p.streak;
    if (p.streak > _state.battle.bestStreakThisBattle) {
      _state.battle.bestStreakThisBattle = p.streak;
    }
    this.save();
    return p.streak;
  },

  resetStreak() {
    _state.player.streak = 0;
    this.save();
  },

  getStreakMultiplier() {
    const s = _state.player.streak;
    if (s >= 10) return 1.5;
    if (s >= 5)  return 1.25;
    if (s >= 3)  return 1.1;
    return 1.0;
  },

  /* Progress mutations */
  markModuleComplete(worldId, moduleId, stars, score) {
    const wm = _state.progress.worlds[worldId].modules[moduleId];
    wm.completed = true;
    wm.attempts++;
    if (stars > wm.stars) wm.stars = stars;
    if (score > wm.highScore) wm.highScore = score;

    // Unlock next module
    const world = _state.progress.worlds[worldId];
    const moduleIds = Object.keys(world.modules);
    const idx = moduleIds.indexOf(moduleId);
    if (idx >= 0 && idx + 1 < moduleIds.length) {
      world.modules[moduleIds[idx + 1]].unlocked = true;
    } else {
      // All modules done — complete world, unlock next
      this.checkWorldComplete(worldId);
    }
    this.save();
  },

  checkWorldComplete(worldId) {
    const world = _state.progress.worlds[worldId];
    const allDone = Object.values(world.modules).every(m => m.completed);
    if (allDone) {
      world.completed = true;
      const worldOrder = ['world1', 'world2', 'world3', 'world4'];
      const wi = worldOrder.indexOf(worldId);
      if (wi >= 0 && wi + 1 < worldOrder.length) {
        const nextId = worldOrder[wi + 1];
        _state.progress.worlds[nextId].unlocked = true;
        _state.progress.worlds[nextId].modules[Object.keys(_state.progress.worlds[nextId].modules)[0]].unlocked = true;
      }
    }
  },

  /* Battle mutations */
  startBattle(moduleId) {
    const p = _state.player;
    _state.battle = {
      active: true,
      moduleId,
      questionIndex: 0,
      questions: [],
      wrongAttemptsOnCurrent: 0,
      hpAtBattleStart: p.hp,
      xpEarnedThisBattle: 0,
      correctThisBattle: 0,
      totalThisBattle: 0,
      bestStreakThisBattle: p.streak,
      hintsUsedThisBattle: 0,
      revealedHintSteps: 0,
      items: { hints: 3, skips: 1 }
    };
    p.hp = p.maxHp;
    p.mp = p.maxMp;
    p.streak = 0;
    p.hintsUsedThisBattle = 0;
    this.save();
  },

  endBattle() {
    _state.battle.active = false;
    this.save();
  },

  recordAnswer(correct) {
    _state.battle.totalThisBattle++;
    if (correct) _state.battle.correctThisBattle++;
    _state.player.totalAttempts++;
    if (correct) _state.player.totalCorrect++;
    this.save();
  }
};

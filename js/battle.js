/* ═══════════════════════════════════════════════════════════════════
   battle.js — Battle engine
   ═══════════════════════════════════════════════════════════════════ */

const Battle = {
  _questions: [],
  _module: null,
  _pendingLevelUp: null,

  start(worldId, moduleId) {
    this._module = QuestionEngine.getModule(worldId, moduleId);
    if (!this._module) { console.error('Module not found:', moduleId); return; }

    State.startBattle(moduleId);
    this._questions = QuestionEngine.selectQuestions(this._module.questions);
    State.get().battle.questions = this._questions.map(q => q.id);
    this._pendingLevelUp = null;

    this._renderQuestion(0);
    Player.updateHUD();

    // Sabrina intro
    const introRoast = getRoast('module_intro');
    setSabrinaDialogue(introRoast, 'default');

    // Module name in HUD
    const nameEl = document.getElementById('battle-module-name');
    if (nameEl) nameEl.textContent = this._module.name;
  },

  _renderQuestion(idx) {
    const s = State.get();
    s.battle.questionIndex = idx;
    s.battle.wrongAttemptsOnCurrent = 0;
    s.battle.revealedHintSteps = 0;
    State.save();

    const q = this._questions[idx];
    const total = this._questions.length;

    // Counter
    const counter = document.getElementById('battle-q-counter');
    if (counter) counter.textContent = `Q ${idx + 1}/${total}`;

    // Question
    const qDisplay = document.getElementById('question-display');
    QuestionEngine.renderQuestion(q, qDisplay);

    // Answer area
    const aArea = document.getElementById('answer-area');
    QuestionEngine.renderAnswerArea(q, aArea);

    // Hints
    const hintDisplay = document.getElementById('hint-display');
    if (hintDisplay) hintDisplay.style.display = 'none';

    // Submit button enabled
    document.getElementById('btn-submit-answer').disabled = false;
  },

  submit() {
    const submitBtn = document.getElementById('btn-submit-answer');
    if (submitBtn) submitBtn.disabled = true;

    const s = State.get();
    const idx = s.battle.questionIndex;
    const q = this._questions[idx];
    const aArea = document.getElementById('answer-area');
    const rawAnswer = QuestionEngine.getStudentAnswer(q, aArea);

    if (rawAnswer === null || rawAnswer === '') {
      setSabrinaDialogue("Put an answer in first. I'm waiting.", 'disappointed', true);
      if (submitBtn) submitBtn.disabled = false;
      return;
    }

    let result;
    if (q.type === 'numeric') {
      result = QuestionEngine.checkNumericAnswer(q, rawAnswer);
    } else {
      result = QuestionEngine.checkChoiceAnswer(q, rawAnswer);
    }

    if (result.correct) {
      this._onCorrect(q);
    } else {
      this._onWrong(q, result.roastKey);
    }
  },

  _onCorrect(q) {
    const s = State.get();
    const wrongAttempts = s.battle.wrongAttemptsOnCurrent;
    State.recordAnswer(true);
    State.incrementStreak();

    // Calculate XP
    const streakMult = State.getStreakMultiplier();
    const penalty = Math.max(0.4, 1 - wrongAttempts * 0.2);
    const baseXP = Math.round(q.xpReward * penalty * streakMult);
    const { xpAwarded, levelUp } = State.awardXP(baseXP);

    // Heal MP
    State.healMP(3);

    // Visual feedback
    const qDisplay = document.getElementById('question-display');
    if (qDisplay) qDisplay.classList.add('answer-correct-flash');
    setTimeout(() => qDisplay && qDisplay.classList.remove('answer-correct-flash'), 400);

    // XP popup
    Player.showXPPopup(xpAwarded, qDisplay);

    // Sabrina dialogue
    const emotion = wrongAttempts === 0 && Math.random() < 0.3 ? 'reluctantly_impressed' : 'default';
    setSabrinaDialogue(getCorrectLine(wrongAttempts), emotion);

    // Handle MC visual feedback
    if (q.type === 'multiple-choice') {
      document.querySelectorAll('.mc-choice-btn').forEach(btn => {
        if (btn.dataset.choice === q.correctChoice) btn.classList.add('correct');
        btn.disabled = true;
      });
    }

    if (levelUp) this._pendingLevelUp = levelUp;

    Player.updateHUD();

    // Advance after delay
    setTimeout(() => this._advance(), 1200);
  },

  _onWrong(q, roastKey) {
    const s = State.get();
    s.battle.wrongAttemptsOnCurrent++;
    State.recordAnswer(false);
    State.resetStreak();

    // Drain HP
    State.drainHP(q.hpDrain || 20);

    // Visual shake
    const qDisplay = document.getElementById('question-display');
    if (qDisplay) qDisplay.classList.add('answer-wrong-flash');
    setTimeout(() => qDisplay && qDisplay.classList.remove('answer-wrong-flash'), 500);

    // Update wrong pips
    this._updateWrongPips(s.battle.wrongAttemptsOnCurrent);

    // MC visual feedback
    if (q.type === 'multiple-choice') {
      const aArea = document.getElementById('answer-area');
      const chosen = aArea ? aArea.dataset.selectedChoice : null;
      if (chosen) {
        const btn = document.querySelector(`.mc-choice-btn[data-choice="${chosen}"]`);
        if (btn) { btn.classList.add('wrong'); btn.disabled = true; }
      }
    }

    // Sabrina roast
    const emotion = emotionForRoastKey(roastKey);
    const roastText = State.get().settings.sabrineRoastLevel !== 'off'
      ? getRoast(roastKey)
      : "Incorrect. Try again.";
    setSabrinaDialogue(roastText, emotion);

    Player.updateHUD();

    // 3 wrong = force advance
    if (s.battle.wrongAttemptsOnCurrent >= 3) {
      setSabrinaDialogue("Three strikes. Moving on. Remember this humiliation.", 'laughing');
      setTimeout(() => this._advance(), 2000);
    }

    // HP = 0 = defeat
    if (State.get().player.hp <= 0) {
      setTimeout(() => this._defeat(), 1500);
    }
  },

  _updateWrongPips(count) {
    document.querySelectorAll('.wrong-pip').forEach((pip, i) => {
      if (i < count) pip.classList.add('used');
      else pip.classList.remove('used');
    });
  },

  _advance() {
    if (State.get().player.hp <= 0) {
      this._defeat();
      return;
    }

    const s = State.get();
    const nextIdx = s.battle.questionIndex + 1;

    if (nextIdx >= this._questions.length) {
      this._victory();
    } else {
      this._renderQuestion(nextIdx);
      setSabrinaDialogue("Next question.", 'default', true);
      Player.updateHUD();
    }
  },

  _victory() {
    const s = State.get();
    const b = s.battle;
    const p = s.player;

    const stars = QuestionEngine.calculateStars(
      p.hp, p.maxHp, b.hintsUsedThisBattle, b.correctThisBattle, b.totalThisBattle
    );

    // Mark module complete
    const moduleId = b.moduleId;
    const worldId = 'world' + moduleId.charAt(1);
    State.markModuleComplete(worldId, moduleId, stars, b.xpEarnedThisBattle);
    State.endBattle();

    // Sabrina line based on stars
    let sabrKey = 'battle_victory_low_stars';
    let emotion = 'disappointed';
    if (stars === 3) { sabrKey = 'battle_victory_perfect'; emotion = 'reluctantly_impressed'; }
    else if (stars >= 2) { sabrKey = 'battle_victory_good'; emotion = 'default'; }

    const accuracy = b.totalThisBattle > 0
      ? Math.round((b.correctThisBattle / b.totalThisBattle) * 100)
      : 0;

    // Go to result screen
    Screens.go('screen-battle-result', {
      stars, xpEarned: b.xpEarnedThisBattle, accuracy,
      bestStreak: b.bestStreakThisBattle,
      sabrText: getRoast(sabrKey), emotion,
      moduleId, worldId,
      pendingLevelUp: this._pendingLevelUp
    });
  },

  _defeat() {
    State.get().player.hp = 0;
    State.endBattle();
    setSabrinaDialogue(getRoast('battle_defeat'), 'laughing');

    Screens.go('screen-battle-result', {
      stars: 0, xpEarned: 0, accuracy: 0, bestStreak: 0,
      sabrText: getRoast('battle_defeat'), emotion: 'laughing',
      defeat: true,
      moduleId: State.get().battle.moduleId,
      worldId: 'world' + (State.get().battle.moduleId || 'w1m1').charAt(1)
    });
  },

  useHint() {
    const s = State.get();
    const b = s.battle;
    const p = s.player;
    const idx = b.questionIndex;
    const q = this._questions[idx];
    if (!q || !q.stepByStep || !q.stepByStep.length) {
      setSabrinaDialogue("No hints for this one. Figure it out.", 'smug', true);
      return;
    }

    const isFree = p.class === 'wizard' && b.hintsUsedThisBattle === 0;
    if (!isFree) {
      // Cost: 20 XP or 10 MP
      if (p.xp >= 20) {
        p.xp -= 20;
        b.xpEarnedThisBattle = Math.max(0, b.xpEarnedThisBattle - 20);
      } else if (p.mp >= 10) {
        State.drainMP(10);
      } else {
        setSabrinaDialogue("You can't afford a hint. Should've thought of that earlier.", 'smug', true);
        return;
      }
    }

    b.hintsUsedThisBattle++;
    const revealCount = Math.min(b.revealedHintSteps + 1, q.stepByStep.length);
    b.revealedHintSteps = revealCount;
    State.save();

    // Show hints
    const hintDisplay = document.getElementById('hint-display');
    if (hintDisplay) {
      hintDisplay.style.display = 'block';
      const stepsHtml = q.stepByStep.slice(0, revealCount).map((step, i) => `
        <div class="hint-step">
          <span class="hint-step-num">STEP ${i+1}</span>
          <span>${step}</span>
        </div>
      `).join('');
      hintDisplay.innerHTML = `<div class="hint-title">💡 HINT (${revealCount}/${q.stepByStep.length})</div>${stepsHtml}`;
      QuestionEngine.renderMath(hintDisplay);
    }

    setSabrinaDialogue("Fine. Hint. Don't make it a habit.", 'disappointed', true);
    Player.updateHUD();
  },

  useSkip() {
    const s = State.get();
    const p = s.player;
    if (p.xp < 50 && s.battle.xpEarnedThisBattle < 50) {
      setSabrinaDialogue("You can't afford to skip. Solve it.", 'smug', true);
      return;
    }
    p.xp = Math.max(0, p.xp - 50);
    s.battle.xpEarnedThisBattle = Math.max(0, s.battle.xpEarnedThisBattle - 50);
    State.save();
    setSabrinaDialogue("Skipped. That cost you. Everything costs you something.", 'disappointed', true);
    Player.updateHUD();
    setTimeout(() => this._advance(), 1000);
  },

  showFormulaCard() {
    const s = State.get();
    const p = s.player;
    const isFree = p.class === 'engineer';

    if (!isFree) {
      if (p.xp < 15) {
        setSabrinaDialogue("You can't afford the formula card. Memorize it like everyone else.", 'smug', true);
        return;
      }
      p.xp -= 15;
      State.save();
    }

    // Get current world's formula sheet
    const moduleId = s.battle.moduleId || 'w1m1';
    const worldNum = moduleId.charAt(1);
    const wd = QuestionEngine.getWorldData('world' + worldNum);

    const overlay = document.getElementById('formula-overlay');
    const content = document.getElementById('formula-content');
    if (overlay && content && wd) {
      content.innerHTML = wd.formulaReference || '<p>No formula sheet available.</p>';
      QuestionEngine.renderMath(content);
      overlay.style.display = 'flex';
    }
    Player.updateHUD();
  }
};

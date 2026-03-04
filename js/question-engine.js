/* ═══════════════════════════════════════════════════════════════════
   question-engine.js — Question loading, validation, rendering
   ═══════════════════════════════════════════════════════════════════ */

const WORLD_DATA = {
  world1: () => typeof WORLD1_DATA !== 'undefined' ? WORLD1_DATA : null,
  world2: () => typeof WORLD2_DATA !== 'undefined' ? WORLD2_DATA : null,
  world3: () => typeof WORLD3_DATA !== 'undefined' ? WORLD3_DATA : null,
  world4: () => typeof WORLD4_DATA !== 'undefined' ? WORLD4_DATA : null,
};

const QuestionEngine = {
  getWorldData(worldId) {
    return WORLD_DATA[worldId] ? WORLD_DATA[worldId]() : null;
  },

  getModule(worldId, moduleId) {
    const wd = this.getWorldData(worldId);
    if (!wd) return null;
    return wd.modules.find(m => m.id === moduleId) || null;
  },

  getModuleForCurrentBattle() {
    const s = State.get();
    const { moduleId } = s.battle;
    if (!moduleId) return null;
    // moduleId like 'w1m1' → worldId 'world1'
    const worldNum = moduleId.charAt(1);
    return this.getModule('world' + worldNum, moduleId);
  },

  selectQuestions(allQuestions) {
    // Sort by difficulty, then shuffle within groups
    const sorted = [...allQuestions].sort((a, b) => a.difficulty - b.difficulty);
    return sorted; // Show all questions in order of difficulty
  },

  parseNumeric(raw) {
    if (raw === null || raw === undefined || raw.toString().trim() === '') return null;
    const cleaned = raw.toString().trim().replace(/,/g, '.').replace(/\s/g, '');
    const val = parseFloat(cleaned);
    return isNaN(val) ? null : val;
  },

  checkNumericAnswer(question, studentValue) {
    if (studentValue === null) return { correct: false, roastKey: 'generic_wrong' };
    const diff = Math.abs(studentValue - question.answer);
    if (diff <= question.tolerance) {
      return { correct: true, roastKey: null };
    }

    // Check common mistakes
    if (question.commonMistakes) {
      for (const m of question.commonMistakes) {
        if (m.wrongAnswerRange) {
          const [lo, hi] = m.wrongAnswerRange;
          if (studentValue >= lo && studentValue <= hi) {
            return { correct: false, roastKey: m.roastKey };
          }
        }
      }
    }

    return { correct: false, roastKey: 'arithmetic_error' };
  },

  checkChoiceAnswer(question, choiceId) {
    if (choiceId === question.correctChoice) {
      return { correct: true, roastKey: null };
    }
    if (question.commonMistakes) {
      for (const m of question.commonMistakes) {
        if (m.choiceId === choiceId) {
          return { correct: false, roastKey: m.roastKey };
        }
      }
    }
    return { correct: false, roastKey: 'generic_wrong' };
  },

  renderQuestion(question, container) {
    const diffLabels = ['', 'EASY', 'MEDIUM', 'HARD', 'EXPERT', 'BRUTAL'];
    const xpLabel = question.xpReward;

    // Wrong-attempt pips
    const b = State.get().battle;
    const wrongPips = [1,2,3].map(i =>
      `<div class="wrong-pip ${i <= b.wrongAttemptsOnCurrent ? 'used' : ''}"></div>`
    ).join('');

    container.innerHTML = `
      <div class="question-difficulty-badge diff-${question.difficulty}">
        ${diffLabels[question.difficulty] || 'UNKNOWN'}
      </div>
      <div class="question-stem">${question.stem}</div>
      <div class="question-xp-reward">Reward: ${xpLabel} XP</div>
      <div class="wrong-indicator">${wrongPips}</div>
    `;

    // Render KaTeX if available
    this.renderMath(container);
  },

  renderAnswerArea(question, container) {
    if (question.type === 'numeric') {
      container.innerHTML = `
        <div class="numeric-answer-form">
          <input type="number" id="numeric-input" class="rpg-input"
            placeholder="Enter your answer..." step="any" autocomplete="off">
        </div>
      `;
      const inp = container.querySelector('#numeric-input');
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          document.getElementById('btn-submit-answer').click();
        }
      });
      setTimeout(() => inp.focus(), 100);

    } else if (question.type === 'multiple-choice') {
      const choicesHtml = question.choices.map(c => `
        <button class="mc-choice-btn" data-choice="${c.id}">
          <span class="mc-choice-label">${c.id}.</span>
          <span class="mc-choice-text">${c.text}</span>
        </button>
      `).join('');

      container.innerHTML = `<div class="mc-choices">${choicesHtml}</div>`;

      container.querySelectorAll('.mc-choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          // Visual selection
          container.querySelectorAll('.mc-choice-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          // Store selection
          container.dataset.selectedChoice = btn.dataset.choice;
        });
      });

      // Render KaTeX in choices
      this.renderMath(container);
    }
  },

  getStudentAnswer(question, answerContainer) {
    if (question.type === 'numeric') {
      const inp = document.getElementById('numeric-input');
      return inp ? this.parseNumeric(inp.value) : null;
    } else if (question.type === 'multiple-choice') {
      return answerContainer.dataset.selectedChoice || null;
    }
    return null;
  },

  renderMath(container) {
    if (window.renderMathInElement) {
      renderMathInElement(container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false
      });
    }
  },

  calculateStars(hpRemaining, maxHp, hintsUsed, correct, total) {
    const accuracy = total > 0 ? correct / total : 0;
    const hpPct = hpRemaining / maxHp;

    if (accuracy === 1 && hintsUsed === 0 && hpPct >= 0.8) return 3;
    if (accuracy >= 0.7 && hpRemaining > 0) return 2;
    if (hpRemaining > 0) return 1;
    return 1; // survived with 0 HP still gets 1 star (shouldn't happen if defeat stops battle)
  }
};

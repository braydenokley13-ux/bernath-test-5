/* ═══════════════════════════════════════════════════════════════════
   lesson.js — Lesson screen renderer
   ═══════════════════════════════════════════════════════════════════ */

const Lesson = {
  _currentWorldId: null,
  _currentModuleId: null,

  show(worldId, moduleId) {
    this._currentWorldId = worldId;
    this._currentModuleId = moduleId;

    const mod = QuestionEngine.getModule(worldId, moduleId);
    if (!mod) { console.error('No module:', moduleId); return; }

    // Title
    const titleEl = document.getElementById('lesson-title');
    if (titleEl) titleEl.textContent = mod.name;

    // Progress
    const wd = QuestionEngine.getWorldData(worldId);
    if (wd) {
      const idx = wd.modules.findIndex(m => m.id === moduleId);
      const progEl = document.getElementById('lesson-progress');
      if (progEl) progEl.textContent = `MODULE ${idx + 1} OF ${wd.modules.length}`;
    }

    // Body
    const body = document.getElementById('lesson-body');
    if (body) {
      body.innerHTML = mod.lesson.bodyHtml;
      QuestionEngine.renderMath(body);
    }

    // Sabrina speech
    const speech = document.getElementById('lesson-sabrina-speech');
    if (speech) {
      const lines = mod.lesson.sabrinaline
        ? [mod.lesson.sabrinaline]
        : ['Read every word. I will quiz you on this.'];
      speech.textContent = lines[0];
    }

    // Sprite emotion
    const sprite = document.querySelector('#screen-lesson .sabrina-mini');
    if (sprite) setEmotion(sprite, 'default');
  },

  startBattle() {
    if (!this._currentWorldId || !this._currentModuleId) return;
    State.save();
    Screens.go('screen-battle', {
      worldId: this._currentWorldId,
      moduleId: this._currentModuleId
    });
    Battle.start(this._currentWorldId, this._currentModuleId);
  }
};

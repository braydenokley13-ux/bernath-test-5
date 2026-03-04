/* ═══════════════════════════════════════════════════════════════════
   world-map.js — World map and module select rendering
   ═══════════════════════════════════════════════════════════════════ */

const WORLD_META = [
  {
    id: 'world1', num: 1,
    name: 'LAW OF SINES',
    subtitle: 'The Sine Wastes',
    icon: '📐',
    description: '5 modules',
    color: '#2a4a7f',
    pos: { left: '8%', top: '40%' }
  },
  {
    id: 'world2', num: 2,
    name: 'LAW OF COSINES',
    subtitle: 'The Cosine Catacombs',
    icon: '📏',
    description: '3 modules',
    color: '#4a2a7f',
    pos: { left: '33%', top: '40%' }
  },
  {
    id: 'world3', num: 3,
    name: 'PARAMETRIC',
    subtitle: 'The t-Dimension',
    icon: '🌀',
    description: '4 modules',
    color: '#2a7f4a',
    pos: { left: '58%', top: '40%' }
  },
  {
    id: 'world4', num: 4,
    name: 'POLAR COORDS',
    subtitle: 'The Polar Abyss',
    icon: '🌌',
    description: '5 modules',
    color: '#7f4a2a',
    pos: { left: '78%', top: '40%' }
  }
];

const WorldMap = {
  render() {
    const canvas = document.getElementById('world-map-canvas');
    if (!canvas) return;
    canvas.innerHTML = '';

    const s = State.get();
    const progress = s.progress.worlds;

    // Draw connecting paths
    for (let i = 0; i < WORLD_META.length - 1; i++) {
      const from = WORLD_META[i];
      const to   = WORLD_META[i + 1];
      const path = document.createElement('div');
      path.className = 'world-map-path';
      const fromPct = parseFloat(from.pos.left) + 7;
      const toPct   = parseFloat(to.pos.left);
      path.style.left  = fromPct + '%';
      path.style.width = (toPct - fromPct) + '%';
      canvas.appendChild(path);
    }

    WORLD_META.forEach(meta => {
      const wData = progress[meta.id];
      const locked = !wData || !wData.unlocked;
      const completed = wData && wData.completed;

      // Count stars
      let totalStars = 0, maxStars = 0;
      if (wData && wData.modules) {
        Object.values(wData.modules).forEach(m => {
          totalStars += m.stars;
          maxStars += 3;
        });
      }

      const node = document.createElement('div');
      node.className = 'world-node' +
        (locked ? ' world-node--locked' : '') +
        (completed ? ' world-node--completed' : '');
      node.style.left = meta.pos.left;
      node.style.top  = meta.pos.top;
      node.style.transform = 'translate(-50%, -50%)';

      const starStr = totalStars > 0
        ? Array.from({length: Math.floor(totalStars / Math.max(1, Object.keys(wData.modules).length))},
            (_, i) => i < Math.floor(totalStars/3) ? '★' : '☆').join('').slice(0, 3)
        : '☆☆☆';

      node.innerHTML = `
        <span class="world-icon">${meta.icon}</span>
        <div class="world-node-num">WORLD ${meta.num}</div>
        <div class="world-node-name">${meta.name}</div>
        <div class="world-node-modules">${meta.description}</div>
        <div class="world-node-stars">${locked ? '🔒' : (totalStars + '/' + maxStars + ' ★')}</div>
      `;

      if (!locked) {
        node.addEventListener('click', () => {
          const speech = document.getElementById('wm-sabrina-speech');
          if (speech) speech.textContent = meta.subtitle + ' — choose a module.';
          WorldMap.showModules(meta.id);
        });
        node.addEventListener('mouseenter', () => {
          const speech = document.getElementById('wm-sabrina-speech');
          if (speech) speech.textContent = `"${meta.subtitle}. ${meta.description}. Pick it if you dare."`;
        });
      } else {
        node.addEventListener('click', () => {
          const speech = document.getElementById('wm-sabrina-speech');
          if (speech) speech.textContent = getRoast('wm_world_locked');
        });
      }

      canvas.appendChild(node);
    });

    Player.updateWorldMapHeader();

    // Sabrina speech
    const speech = document.getElementById('wm-sabrina-speech');
    if (speech) speech.textContent = getRoast('wm_default');
  },

  showModules(worldId) {
    const meta = WORLD_META.find(m => m.id === worldId);
    const wd   = QuestionEngine.getWorldData(worldId);
    if (!meta || !wd) return;

    const s = State.get();
    const progress = s.progress.worlds[worldId];

    // Set titles
    const titleEl = document.getElementById('ms-world-title');
    const subtitleEl = document.getElementById('ms-world-subtitle');
    if (titleEl)    titleEl.textContent = `WORLD ${meta.num}: ${meta.name}`;
    if (subtitleEl) subtitleEl.textContent = meta.subtitle;

    // Render module cards
    const grid = document.getElementById('module-grid');
    if (!grid) return;
    grid.innerHTML = '';

    wd.modules.forEach((mod, i) => {
      const mProg = progress.modules[mod.id] || {};
      const locked    = !mProg.unlocked;
      const completed = mProg.completed;
      const stars     = mProg.stars || 0;

      const card = document.createElement('div');
      card.className = 'module-card' +
        (locked ? ' module-card--locked' : '') +
        (completed ? ' module-card--completed' : '');

      const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);

      card.innerHTML = `
        ${locked ? '<span class="module-lock-icon">🔒</span>' : ''}
        <div class="module-card-num">MODULE ${i + 1}</div>
        <div class="module-card-name">${mod.name}</div>
        <div class="module-card-desc">${mod.shortDesc || ''}</div>
        <div class="module-card-stats">
          <div class="module-card-stars">${starStr}</div>
          ${mProg.highScore ? `<div class="module-card-score">${mProg.highScore} XP</div>` : ''}
        </div>
      `;

      if (!locked) {
        card.addEventListener('click', () => {
          State.get().progress.currentWorldId = worldId;
          State.save();
          Screens.go('screen-lesson', { worldId, moduleId: mod.id });
          Lesson.show(worldId, mod.id);
        });
      }

      grid.appendChild(card);
    });

    // Sabrina speech
    const speech = document.getElementById('ms-sabrina-speech');
    if (speech) speech.textContent = 'Choose a module. Or don\'t. I\'ll wait.';

    Screens.go('screen-module-select');
  }
};

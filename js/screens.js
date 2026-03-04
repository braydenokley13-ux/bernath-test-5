/* ═══════════════════════════════════════════════════════════════════
   screens.js — Screen router
   ═══════════════════════════════════════════════════════════════════ */

const Screens = (() => {
  const registry = {};
  let currentId = null;

  function register(id, hooks = {}) {
    registry[id] = {
      el: document.getElementById(id),
      onEnter: hooks.onEnter || null,
      onExit:  hooks.onExit  || null
    };
  }

  function go(id, params = {}) {
    // Exit current
    if (currentId && registry[currentId]) {
      if (registry[currentId].onExit) registry[currentId].onExit();
      registry[currentId].el.classList.remove('screen--active');
    }

    // Enter new
    currentId = id;
    const screen = registry[id];
    if (!screen) { console.error('Unknown screen:', id); return; }
    screen.el.classList.add('screen--active');
    screen.el.style.display = '';
    if (screen.onEnter) screen.onEnter(params);
  }

  function current() { return currentId; }

  return { register, go, current };
})();

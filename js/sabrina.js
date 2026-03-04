/* ═══════════════════════════════════════════════════════════════════
   sabrina.js — Dialogue, roast library, emotions
   ═══════════════════════════════════════════════════════════════════ */

const ROASTS = {
  /* ── Law of Sines errors ─────────────────────────────────────── */
  used_cosine_for_sine: [
    "You used cosine. On a LAW OF SINES problem. The formula is literally in the module name.",
    "That's the cosine formula. I can tell because it's WRONG for this problem. Start over.",
    "c² = a² + b² - 2ab·cos(C). Is that what you used? Because this is a sines problem. Incredible."
  ],
  forgot_degree_mode: [
    "Radians. You computed in radians on a problem screaming 'degrees' at you. Did you look at it?",
    "The little circle after the number? That means DEGREES. Not radians. This is not ambiguous.",
    "Pro tip: 30° ≠ 30 radians. One of these is a triangle. The other is a full rotation fifteen times over."
  ],
  forgot_ambiguous_case_two: [
    "One triangle? ADORABLE. There are TWO. SSA is chaotic by design. Did you check b·sin(A)?",
    "You picked the obvious answer and ignored the ambiguous case entirely. There's another triangle sitting right there.",
    "The ambiguous case exists specifically to humiliate students who don't check both solutions. Congratulations.",
    "h = b·sin(A). Is a > h AND a < b? Then TWO triangles. We covered this. Yesterday. In the lesson you just read."
  ],
  forgot_ambiguous_case_zero: [
    "Zero triangles? You sure? Draw it out and try again.",
    "There's actually a triangle here. I know, shocking. Check your inequality: a vs b·sin(A).",
    "If a ≥ b, at least one triangle always exists when A is acute. Think harder."
  ],
  forgot_law_of_sines_setup: [
    "The setup is a/sin(A) = b/sin(B). Not the other way around. Angles go with their opposite sides.",
    "You inverted the ratio. The side goes on top. The sine of its opposite angle goes on the bottom.",
    "a/sin(A). Say it with me. a. Divided by. sin(A). Not sin(A) divided by a."
  ],
  area_formula_wrong: [
    "The area formula is ½·a·b·sin(C). Not ½·base·height. Not ½·a·b. The sine is not optional.",
    "You forgot the ½. Or the sine. Or both. I genuinely cannot tell which is worse.",
    "Area = ½·a·b·sin(C). Three components. You used at most two of them."
  ],

  /* ── Law of Cosines errors ───────────────────────────────────── */
  used_sine_for_cosines: [
    "This is SSS. You have three sides, ZERO angles. Law of Sines is useless here. Law of Cosines only.",
    "Law of Sines requires at least one angle. You have zero. So: Law of Cosines. Always.",
    "SSS means Law of Cosines. I shouldn't have to tell you this twice."
  ],
  wrong_cosine_setup: [
    "c² = a² + b² - 2ab·cos(C). The 2ab term is subtracted, not added. Signs matter.",
    "You set it up as c² = a² + b² + 2ab·cos(C). That's not a law. That's a mistake.",
    "The formula has a minus sign before 2ab. That minus sign is doing a LOT of work and you deleted it."
  ],
  forgot_inverse_cosine: [
    "You found cos(C), not C. The question asked for the ANGLE. Apply arccos() to get the angle.",
    "cos(C) = 0.5 means C = arccos(0.5) = 60°. You stopped one step early.",
    "I see a decimal where an angle should be. That's cos(C), not C. Inverse cosine exists for a reason."
  ],
  wrong_formula_heron: [
    "Heron's formula: s = (a+b+c)/2, then Area = √(s(s-a)(s-b)(s-c)). Not whatever that was.",
    "You forgot to compute s first. Or you used s wrong. Either way, the formula wasn't what you think it is.",
    "Area = √(s(s-a)(s-b)(s-c)). Four factors under a square root. Count them next time."
  ],

  /* ── Parametric errors ───────────────────────────────────────── */
  forgot_eliminate_parameter: [
    "You left t in your answer. The question asked for a Cartesian equation. t is not allowed. Remove it.",
    "Eliminating the parameter means GET RID OF t. It's in the name of the operation.",
    "Cartesian equation means y as a function of x. There should be NO t in your final answer."
  ],
  wrong_orientation: [
    "The orientation is the DIRECTION of travel as t increases. Not the shape. The direction.",
    "As t increases, which way does the curve trace? That's orientation. Not 'it's a parabola.'"
  ],
  wrong_domain_parametric: [
    "The domain of x is determined by t, not by the final Cartesian equation. Check your t range.",
    "When t has a restricted range, your Cartesian equation has a restricted domain too. You missed that."
  ],

  /* ── Polar errors ────────────────────────────────────────────── */
  wrong_polar_conversion_x: [
    "x = r·cos(θ). That's it. One formula. You have it. Use it.",
    "Converting to rectangular: x = r·cos(θ), y = r·sin(θ). You swapped them. The x gets cosine.",
    "Memorize this: x-axis = cosine (both start with 'co'). y-axis = sine. Done."
  ],
  wrong_polar_conversion_y: [
    "y = r·sin(θ). You used cosine for y. x gets cosine, y gets sine. Always.",
    "The y-coordinate is r·sin(θ), not r·cos(θ). You swapped the trig functions."
  ],
  forgot_radian_polar: [
    "Polar equations live in radians. θ = π/3 means 60°. Work in radians or convert first.",
    "You used degrees in a polar calculation. Polar coordinates default to radians. π/3 ≠ 60."
  ],
  wrong_rose_petals: [
    "For r = a·cos(nθ): if n is EVEN, you get 2n petals. If n is ODD, you get n petals. Check n.",
    "The petal count rule: even n → 2n petals, odd n → n petals. Which is n here?"
  ],
  wrong_limacon_type: [
    "Limaçon type depends on |a/b|. Less than 1: inner loop. Equal to 1: cardioid. 1 to 2: dimpled. More than 2: convex.",
    "Check the ratio |a/b|. That ratio tells you which of the four limaçon types this is."
  ],
  wrong_symmetry_test: [
    "For symmetry about the polar axis: substitute θ → -θ. For θ=π/2: substitute θ → π-θ. For the pole: r → -r.",
    "You used the wrong substitution for that symmetry test. Each axis has a specific substitution."
  ],
  wrong_polar_intersection: [
    "Polar intersections aren't just r₁ = r₂. You also need to check if both curves pass through the pole.",
    "Setting r₁ = r₂ only finds some intersections. Curves can intersect at the same point with different θ values."
  ],

  /* ── Generic ─────────────────────────────────────────────────── */
  arithmetic_error: [
    "Your setup was correct and you STILL got it wrong. The arithmetic failed you. Or you failed it.",
    "The formula was right. The numbers were not. Maybe check your calculator work.",
    "Conceptually fine. Numerically wrong. I'm almost impressed by the consistency of the error."
  ],
  wrong_quadrant: [
    "Wrong quadrant. The answer exists — you just put it in the wrong part of the coordinate plane.",
    "Check your signs. That answer would be correct in a different quadrant. We're not in that quadrant."
  ],
  generic_wrong: [
    "No.",
    "That's incorrect. Try looking at the problem before answering.",
    "Fascinating. Wrong, but fascinating.",
    "I've seen students guess randomly and do better than this. Allegedly.",
    "Not even close. Read the problem again. All of it.",
    "I'm going to need you to try that again."
  ],

  /* ── Correct responses (reluctant) ──────────────────────────── */
  correct_perfect: [
    "...Fine. That's correct.",
    "Correct. Don't get cocky.",
    "Right. One problem does not make you a mathematician.",
    "That's the answer. You're welcome for the lesson.",
    "Correct. Finally."
  ],
  correct_after_mistakes: [
    "You got there eventually. I guess.",
    "Correct. After how many tries? Right. Noted.",
    "Better late than never. I suppose.",
    "That's right. It only took you multiple attempts. Impressive perseverance, terrible first instincts."
  ],
  correct_impressed: [
    "...Hm. That was actually fast. I'm not going to make a big deal out of it.",
    "Correct, no hints, first try. I'll allow it.",
    "Okay. That was good. I won't say it again.",
    "First try. Correct. You may continue existing in my classroom."
  ],

  /* ── Battle over ─────────────────────────────────────────────── */
  battle_victory_low_stars: [
    "You passed. Barely. I've seen houseplants absorb information faster.",
    "Victory. In the loosest possible sense of the word.",
    "You finished. Not impressively, but you finished."
  ],
  battle_victory_good: [
    "Not bad. Not great. Adequate. Try harder next time.",
    "Solid performance. If you put in this effort on your actual test, you might survive.",
    "You did okay. I'd say 'good job' but I don't want to set a precedent."
  ],
  battle_victory_perfect: [
    "Three stars. Full HP. First tries. ...I have nothing to criticize. It's unsettling.",
    "Perfect run. Don't expect me to celebrate. I expect nothing less.",
    "That was actually impressive. I won't say it twice."
  ],
  battle_defeat: [
    "You ran out of HP. This is because you kept getting things wrong. The two events are related.",
    "HP: zero. Score: zero. Performance review: we'll talk. Start the module again.",
    "That went poorly. For you. I watched. Reset and try again with perhaps a shred more preparation."
  ],

  /* ── Level up ─────────────────────────────────────────────────── */
  level_up: [
    "You leveled up. Don't let it go to your head.",
    "Another level. The problems only get harder from here.",
    "Level up. Congratulations. Now stop celebrating and keep working."
  ],
  class_change_mathlete: [
    "Mathlete. +10% XP. Your numbers are growing. I'm underwhelmed but acknowledging progress.",
    "You're a Mathlete now. That's a real class. 10% bonus XP. Don't waste it."
  ],
  class_change_wizard: [
    "Wizard class unlocked. Free hint per battle. I'm not sure how a wizard relates to precalc, but here we are.",
    "Wizard. Free hint per module. Use it wisely. Or don't. You'll probably use it on something obvious."
  ],
  class_change_engineer: [
    "Engineer. You get a formula reference card for free. Real engineers need their references. Don't embarrass them.",
    "Engineer class. Formula card access at no cost. This is the closest I'll come to cutting you slack."
  ],

  /* ── Module intro ────────────────────────────────────────────── */
  module_intro: [
    "Read the lesson. Understand it. Then come back and prove it. In that order.",
    "This module covers concepts that will absolutely be on your test. Pay attention.",
    "I wrote this lesson myself. Every word matters. Don't skim it.",
    "Before you click BATTLE — actually read the lesson. Novel concept, I know."
  ],

  /* ── World map ───────────────────────────────────────────────── */
  wm_default: [
    "Pick a world. Or stand there. I have time.",
    "Four worlds. You need all of them. Pick one.",
    "The worlds unlock in order. Which means you can't skip to the end. Yes I planned that."
  ],
  wm_world_locked: [
    "That world is locked. Finish the previous one first.",
    "You haven't earned that world yet. Keep going.",
    "Complete the previous world. Then we'll talk."
  ]
};

function getRoast(key) {
  const lines = ROASTS[key] || ROASTS.generic_wrong;
  return lines[Math.floor(Math.random() * lines.length)];
}

function getCorrectLine(wrongAttempts) {
  if (wrongAttempts === 0) {
    // 30% chance of impressed, 70% bland correct
    return Math.random() < 0.3
      ? getRoast('correct_impressed')
      : getRoast('correct_perfect');
  }
  return getRoast('correct_after_mistakes');
}

const EMOTION_CLASSES = [
  'sabrina-sprite--default',
  'sabrina-sprite--smug',
  'sabrina-sprite--laughing',
  'sabrina-sprite--disappointed',
  'sabrina-sprite--reluctantly_impressed'
];

/* spriteEl: a .sabrina-sprite div */
function setEmotion(spriteEl, emotion) {
  if (!spriteEl) return;
  EMOTION_CLASSES.forEach(c => spriteEl.classList.remove(c));
  spriteEl.classList.add('sabrina-sprite--' + emotion);

  // Build sprite children if not present
  if (!spriteEl.querySelector('.sprite-body')) {
    buildSprite(spriteEl);
  }
}

function buildSprite(el) {
  el.innerHTML = `
    <div class="sprite-body"></div>
    <div class="sprite-eyes"></div>
    <div class="sprite-glasses"></div>
    <div class="sprite-mouth"></div>
    <div class="sprite-arm-l"></div>
    <div class="sprite-arm-r"></div>
    <div class="sprite-hand-l"></div>
    <div class="sprite-hand-r"></div>
  `;
}

let _typewriterTimer = null;

function typewriter(el, text, speed = 25, onDone) {
  if (_typewriterTimer) clearInterval(_typewriterTimer);
  let i = 0;
  el.textContent = '';
  _typewriterTimer = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(_typewriterTimer);
      _typewriterTimer = null;
      if (onDone) onDone();
    }
  }, speed);
}

function setSabrinaDialogue(text, emotion = 'default', immediate = false) {
  const sprite = document.getElementById('battle-sabrina-sprite');
  const dialogueEl = document.getElementById('battle-dialogue-text');
  if (!sprite || !dialogueEl) return;

  setEmotion(sprite, emotion);

  if (immediate) {
    dialogueEl.textContent = text;
  } else {
    typewriter(dialogueEl, text);
  }
}

/* Build all sprite elements on page load */
function initSprites() {
  document.querySelectorAll('.sabrina-sprite').forEach(buildSprite);
}

/* Map wrong-answer mistake keys to emotions */
function emotionForRoastKey(key) {
  if (['generic_wrong', 'arithmetic_error'].includes(key)) return 'disappointed';
  if (['forgot_ambiguous_case_two', 'forgot_ambiguous_case_zero', 'wrong_rose_petals'].includes(key)) return 'laughing';
  return 'smug';
}

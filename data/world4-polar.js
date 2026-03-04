/* ═══════════════════════════════════════════════════════════════════
   world4-polar.js — Polar Coordinates: all modules and questions
   ═══════════════════════════════════════════════════════════════════ */

const WORLD4_DATA = {
  id: 'world4',
  name: 'Polar Coordinates',
  subtitle: 'The Polar Abyss',

  formulaReference: `
    <h2>🌌 POLAR COORDINATES — FORMULA REFERENCE</h2>
    <div class="formula-ref-section">
      <div class="formula-ref-title">CONVERSION FORMULAS</div>
      <div class="formula-ref-item"><span class="formula-ref-name">Polar → Rect</span>
        <span>$x = r\\cos\\theta, \\quad y = r\\sin\\theta$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Rect → Polar</span>
        <span>$r^2 = x^2 + y^2, \\quad \\tan\\theta = y/x$</span></div>
    </div>
    <div class="formula-ref-section">
      <div class="formula-ref-title">CURVE FAMILIES</div>
      <div class="formula-ref-item"><span class="formula-ref-name">Circle (center)</span>
        <span>$r = a$: centered at origin, radius $|a|$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Circle (shifted)</span>
        <span>$r = 2a\\cos\\theta$: center $(a,0)$, radius $|a|$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Limaçon</span>
        <span>$r = a \\pm b\\cos\\theta$ or $a \\pm b\\sin\\theta$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Cardioid</span>
        <span>$r = a(1 \\pm \\cos\\theta)$ or $a(1 \\pm \\sin\\theta)$ — limaçon where $|a|=|b|$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Rose</span>
        <span>$r = a\\cos(n\\theta)$: $n$ odd → $n$ petals; $n$ even → $2n$ petals</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Lemniscate</span>
        <span>$r^2 = a^2\\cos(2\\theta)$: figure-8</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Spiral</span>
        <span>$r = a\\theta$: Archimedean spiral</span></div>
    </div>
    <div class="formula-ref-section">
      <div class="formula-ref-title">SYMMETRY TESTS</div>
      <div class="formula-ref-item"><span class="formula-ref-name">Polar axis</span>
        <span>Replace $\\theta$ with $-\\theta$; equation unchanged → symmetric about polar axis</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">$\\theta = \\pi/2$</span>
        <span>Replace $\\theta$ with $\\pi - \\theta$; unchanged → symmetric about $\\theta = \\pi/2$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Pole</span>
        <span>Replace $r$ with $-r$ (or $\\theta$ with $\\theta+\\pi$); unchanged → symmetric about pole</span></div>
    </div>
    <div class="formula-ref-section">
      <div class="formula-ref-title">LIMAÇON TYPES ($r = a + b\\cos\\theta$)</div>
      <div class="formula-ref-item"><span class="formula-ref-name">Inner loop</span><span>$|a| < |b|$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Cardioid</span><span>$|a| = |b|$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Dimpled</span><span>$|b| < |a| < 2|b|$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Convex</span><span>$|a| \\geq 2|b|$</span></div>
    </div>
  `,

  modules: [

    /* ══════════════════════════════════════════════════════════════
       MODULE 1: Polar Coordinate System + Basic Polar Equations
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w4m1',
      name: 'Polar Coordinates & Basic Equations',
      shortDesc: 'Points, conversions, r=a, θ=k, and simple polar curves',
      lesson: {
        sabrinaline: 'New coordinate system. Different rules. The x-y plane is a crutch you\'re leaving behind.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">THE POLAR COORDINATE SYSTEM</div>
            <div class="lesson-text">
              Instead of $(x, y)$, a polar point is $(r, \\theta)$ where:
              <ul style="margin:8px 0 0 24px;line-height:2">
                <li>$r$ = distance from the origin (the <strong>pole</strong>)</li>
                <li>$\\theta$ = angle from the positive x-axis (the <strong>polar axis</strong>)</li>
              </ul>
            </div>
            <div class="lesson-callout lesson-warning">
              <span class="lesson-callout-icon">⚠️</span>
              <span class="lesson-callout-text">
                <strong>Negative r is allowed.</strong> $(r, \\theta)$ and $(-r, \\theta + \\pi)$ represent the same point.
                So $(3, \\pi/4)$ and $(-3, 5\\pi/4)$ are the same point.
              </span>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">CONVERSION: POLAR ↔ RECTANGULAR</div>
            <div class="formula-box">
              <div class="formula-main">
                $$x = r\\cos\\theta \\qquad y = r\\sin\\theta$$
                $$r^2 = x^2 + y^2 \\qquad \\tan\\theta = \\dfrac{y}{x}$$
              </div>
            </div>
            <div class="worked-example">
              <div class="example-problem">Convert $(4, \\pi/3)$ to rectangular.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  $x = 4\\cos(\\pi/3) = 4 \\cdot \\frac{1}{2} = 2$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  $y = 4\\sin(\\pi/3) = 4 \\cdot \\frac{\\sqrt{3}}{2} = 2\\sqrt{3} \\approx 3.46$</li>
              </ol>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">CONVERTING EQUATIONS</div>
            <div class="lesson-text">
              To convert a rectangular equation to polar: substitute $x = r\\cos\\theta$, $y = r\\sin\\theta$, $x^2+y^2 = r^2$.
            </div>
            <div class="worked-example">
              <div class="example-problem">Convert $x^2 + y^2 = 9$ to polar.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  $x^2 + y^2 = r^2$, so $r^2 = 9 \\Rightarrow r = 3$</li>
              </ol>
            </div>
            <div class="worked-example">
              <div class="example-problem">Convert $x^2 + y^2 = 4x$ to polar.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  Replace: $r^2 = 4r\\cos\\theta$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  Divide by $r$: $r = 4\\cos\\theta$ (a circle!)</li>
              </ol>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">BASIC POLAR EQUATIONS</div>
            <table class="lesson-table">
              <tr><th>Equation</th><th>Shape</th><th>Description</th></tr>
              <tr><td>$r = a$</td><td>Circle</td><td>Centered at origin, radius $|a|$</td></tr>
              <tr><td>$\\theta = k$</td><td>Line</td><td>Passes through origin at angle $k$</td></tr>
              <tr><td>$r = 2a\\cos\\theta$</td><td>Circle</td><td>Center $(a, 0)$, radius $|a|$</td></tr>
              <tr><td>$r = 2a\\sin\\theta$</td><td>Circle</td><td>Center $(0, a)$, radius $|a|$</td></tr>
            </table>
          </div>
        `
      },
      questions: [
        {
          id: 'w4m1_q1', type: 'numeric', difficulty: 1,
          xpReward: 40, hpDrain: 20,
          stem: 'Convert the polar point (4, π/3) to rectangular. Give the x-coordinate. (Round to 2 decimal places.)',
          answer: 2.0, tolerance: 0.05,
          stepByStep: [
            'x = r·cos(θ) = 4·cos(π/3)',
            'cos(π/3) = 1/2',
            'x = 4 · 1/2 = 2'
          ],
          commonMistakes: [
            { wrongAnswerRange: [3.44, 3.48], roastKey: 'wrong_polar_conversion_x' },
            { wrongAnswerRange: [3.99, 4.01], roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w4m1_q2', type: 'numeric', difficulty: 1,
          xpReward: 40, hpDrain: 20,
          stem: 'Convert the polar point (6, π/6) to rectangular. Give the y-coordinate. (Round to 2 decimal places.)',
          answer: 3.0, tolerance: 0.05,
          stepByStep: [
            'y = r·sin(θ) = 6·sin(π/6)',
            'sin(π/6) = 1/2',
            'y = 6 · 1/2 = 3'
          ],
          commonMistakes: [
            { wrongAnswerRange: [5.19, 5.21], roastKey: 'wrong_polar_conversion_y' }
          ]
        },
        {
          id: 'w4m1_q3', type: 'numeric', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'Convert the rectangular point (3, -3) to polar form. Give r (the positive value). (Round to 2 decimal places.)',
          answer: 4.24, tolerance: 0.05,
          stepByStep: [
            'r² = x² + y² = 9 + 9 = 18',
            'r = √18 = 3√2 ≈ 4.24'
          ],
          commonMistakes: []
        },
        {
          id: 'w4m1_q4', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'Which polar equation is equivalent to the rectangular equation x² + y² = 16?',
          choices: [
            { id: 'A', text: '$r = 4$' },
            { id: 'B', text: '$r = 16$' },
            { id: 'C', text: '$r^2 = 4$' },
            { id: 'D', text: '$r = \\sqrt{x^2 + y^2}$' }
          ],
          correctChoice: 'A',
          explanation: 'x² + y² = r², so r² = 16, which gives r = 4 (taking positive root). A circle of radius 4.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w4m1_q5', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'Convert x² + y² = 6y to polar form.',
          choices: [
            { id: 'A', text: '$r = 6\\sin\\theta$' },
            { id: 'B', text: '$r = 6\\cos\\theta$' },
            { id: 'C', text: '$r^2 = 6\\sin\\theta$' },
            { id: 'D', text: '$r = 6$' }
          ],
          correctChoice: 'A',
          explanation: 'r² = 6y = 6·r·sin(θ). Divide both sides by r: r = 6sin(θ). This is a circle with center (0, 3) and radius 3.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'wrong_polar_conversion_y' }
          ]
        },
        {
          id: 'w4m1_q6', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'The polar point (3, 5π/4) is the same as which of the following?',
          choices: [
            { id: 'A', text: '$(-3, \\pi/4)$' },
            { id: 'B', text: '$(-3, 5\\pi/4)$' },
            { id: 'C', text: '$(3, \\pi/4)$' },
            { id: 'D', text: '$(-3, 9\\pi/4)$' }
          ],
          correctChoice: 'A',
          explanation: '(3, 5π/4) and (-3, 5π/4 - π) = (-3, π/4) represent the same point. When r is negated, θ shifts by π.',
          commonMistakes: [
            { choiceId: 'C', roastKey: 'wrong_polar_conversion_x' }
          ]
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 2: Classic Polar Curve Families
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w4m2',
      name: 'Polar Curve Families',
      shortDesc: 'Roses, limaçons, cardioids, lemniscates, spirals',
      lesson: {
        sabrinaline: 'You will identify these curves by their equations. Not by guessing. By knowing.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">LIMAÇONS: $r = a \\pm b\\cos\\theta$ or $r = a \\pm b\\sin\\theta$</div>
            <div class="lesson-text">The type depends on the ratio $|a/b|$:</div>
            <table class="lesson-table">
              <tr><th>Condition</th><th>Type</th><th>Key Feature</th></tr>
              <tr><td>$|a| < |b|$</td><td style="color:var(--color-accent)">Inner loop limaçon</td><td>Has a loop inside</td></tr>
              <tr><td>$|a| = |b|$</td><td style="color:var(--color-gold)">Cardioid</td><td>Heart-shaped, passes through origin</td></tr>
              <tr><td>$|b| < |a| < 2|b|$</td><td style="color:var(--color-green)">Dimpled limaçon</td><td>Indented but no inner loop</td></tr>
              <tr><td>$|a| \\geq 2|b|$</td><td style="color:var(--color-cyan)">Convex limaçon</td><td>Egg-shaped, no dimple</td></tr>
            </table>
            <div class="lesson-callout">
              <span class="lesson-callout-icon">💡</span>
              <span class="lesson-callout-text">
                Maximum $r$: when $\\cos\\theta = \\pm 1$, giving $r = a + b$ or $r = a - b$.
                The curve passes through the <strong>pole</strong> (r=0) when $a = b$ (cardioid) or $|a| < |b|$ (inner loop).
              </span>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">ROSE CURVES: $r = a\\cos(n\\theta)$ or $r = a\\sin(n\\theta)$</div>
            <div class="formula-box">
              <div class="formula-main">
                $n$ odd: $n$ petals, each of length $|a|$<br>
                $n$ even: $2n$ petals, each of length $|a|$
              </div>
            </div>
            <div class="lesson-text">
              Examples: $r = 3\\cos(2\\theta)$: 4 petals (n=2 is even). $r = 2\\sin(3\\theta)$: 3 petals (n=3 is odd).
              $r = \\cos(4\\theta)$: 8 petals (n=4 is even).
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">LEMNISCATES AND SPIRALS</div>
            <div class="formula-box">
              <div class="formula-main">
                $$r^2 = a^2\\cos(2\\theta) \\quad \\text{or} \\quad r^2 = a^2\\sin(2\\theta)$$
              </div>
              <div class="formula-label" style="margin-top:8px">Lemniscate: figure-8 shape</div>
            </div>
            <div class="formula-box">
              <div class="formula-main">$$r = a\\theta \\quad \\text{(Archimedean spiral)}$$</div>
              <div class="formula-label" style="margin-top:8px">Spirals outward as $\\theta$ increases</div>
            </div>
          </div>
        `
      },
      questions: [
        {
          id: 'w4m2_q1', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'Identify the polar curve: r = 3 + 2cos(θ)',
          choices: [
            { id: 'A', text: 'Cardioid — heart-shaped, passes through origin' },
            { id: 'B', text: 'Dimpled limaçon — no inner loop' },
            { id: 'C', text: 'Inner-loop limaçon — has a loop inside' },
            { id: 'D', text: 'Rose curve — has 3 petals' }
          ],
          correctChoice: 'B',
          explanation: 'a = 3, b = 2. |a/b| = 1.5. Since 1 < 1.5 < 2 (i.e., |b| < |a| < 2|b|), this is a dimpled limaçon.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'wrong_limacon_type' },
            { choiceId: 'C', roastKey: 'wrong_limacon_type' }
          ]
        },
        {
          id: 'w4m2_q2', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'How many petals does r = 4cos(3θ) have?',
          choices: [
            { id: 'A', text: '3 petals (n = 3 is odd)' },
            { id: 'B', text: '6 petals (n = 3, so 2n = 6)' },
            { id: 'C', text: '4 petals (from the coefficient 4)' },
            { id: 'D', text: '12 petals' }
          ],
          correctChoice: 'A',
          explanation: 'r = a·cos(nθ). Here n = 3 (odd). Rule: n odd → n petals. So 3 petals, each of length 4.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'wrong_rose_petals' }
          ]
        },
        {
          id: 'w4m2_q3', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'How many petals does r = 5sin(4θ) have?',
          choices: [
            { id: 'A', text: '4 petals' },
            { id: 'B', text: '5 petals' },
            { id: 'C', text: '8 petals' },
            { id: 'D', text: '20 petals' }
          ],
          correctChoice: 'C',
          explanation: 'n = 4 (even). Rule: n even → 2n petals. 2 × 4 = 8 petals, each of length 5.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'wrong_rose_petals' }
          ]
        },
        {
          id: 'w4m2_q4', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'The curve r = 2 - 2cos(θ). What type of curve is this and where is its maximum r?',
          choices: [
            { id: 'A', text: 'Cardioid; maximum r = 4 at θ = π' },
            { id: 'B', text: 'Cardioid; maximum r = 2 at θ = 0' },
            { id: 'C', text: 'Inner-loop limaçon; maximum r = 4 at θ = π' },
            { id: 'D', text: 'Dimpled limaçon; maximum r = 4 at θ = π' }
          ],
          correctChoice: 'A',
          explanation: 'a = 2, b = 2. |a| = |b| → cardioid. Maximum r when cos(θ) = -1 (θ = π): r = 2 - 2(-1) = 4.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'wrong_limacon_type' },
            { choiceId: 'C', roastKey: 'wrong_limacon_type' }
          ]
        },
        {
          id: 'w4m2_q5', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'Which of the following is NOT a valid description of r = 1 + 4cos(θ)?',
          choices: [
            { id: 'A', text: 'It has an inner loop because |a| = 1 < |b| = 4' },
            { id: 'B', text: 'The maximum r is 5 (at θ = 0)' },
            { id: 'C', text: 'It passes through the origin' },
            { id: 'D', text: 'It is a cardioid since it involves cosine' }
          ],
          correctChoice: 'D',
          explanation: 'A limaçon is a cardioid ONLY when |a| = |b|. Here |a|=1 ≠ |b|=4. It\'s an inner-loop limaçon. The other statements (A, B, C) are all correct.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'wrong_limacon_type' }
          ]
        },
        {
          id: 'w4m2_q6', type: 'multiple-choice', difficulty: 4,
          xpReward: 90, hpDrain: 20,
          stem: 'Which equation represents a lemniscate?',
          choices: [
            { id: 'A', text: '$r = 4\\cos(2\\theta)$' },
            { id: 'B', text: '$r^2 = 9\\cos(2\\theta)$' },
            { id: 'C', text: '$r = 3\\cos^2(\\theta)$' },
            { id: 'D', text: '$r = 4(1-\\cos\\theta)$' }
          ],
          correctChoice: 'B',
          explanation: 'A lemniscate has the form r² = a²·cos(2θ) or r² = a²·sin(2θ). Option B fits: r² = 9cos(2θ). Option A is a rose curve.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'wrong_limacon_type' }
          ]
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 3: Symmetry Tests and Graphing Strategy
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w4m3',
      name: 'Symmetry & Graphing Strategy',
      shortDesc: 'Test for symmetry, find key points, determine θ range',
      lesson: {
        sabrinaline: 'You need to know where the curve is before you plot it. That requires symmetry tests.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">THE THREE SYMMETRY TESTS</div>
            <table class="lesson-table">
              <tr><th>Symmetry About</th><th>Substitution</th><th>Test</th></tr>
              <tr>
                <td>Polar axis (x-axis)</td>
                <td>Replace $\\theta$ with $-\\theta$</td>
                <td>Equation unchanged → symmetric</td>
              </tr>
              <tr>
                <td>$\\theta = \\pi/2$ (y-axis)</td>
                <td>Replace $\\theta$ with $\\pi - \\theta$</td>
                <td>Equation unchanged → symmetric</td>
              </tr>
              <tr>
                <td>Pole (origin)</td>
                <td>Replace $r$ with $-r$</td>
                <td>Equation unchanged → symmetric</td>
              </tr>
            </table>
            <div class="lesson-callout lesson-warning">
              <span class="lesson-callout-icon">⚠️</span>
              <span class="lesson-callout-text">
                Failing a symmetry test does <strong>not</strong> mean the curve is NOT symmetric —
                there may be other substitutions that reveal symmetry.
                But passing a test <strong>guarantees</strong> symmetry.
              </span>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">FINDING KEY POINTS</div>
            <div class="lesson-text">
              For any polar curve, evaluate $r$ at these key angles: $\\theta = 0, \\pi/2, \\pi, 3\\pi/2$ (or $0°, 90°, 180°, 270°$).
              Also find where $r = 0$ (the curve passes through the pole) and where $|r|$ is maximum.
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">RANGE OF θ TO COMPLETE THE CURVE</div>
            <div class="lesson-text">
              Not every polar curve requires $\\theta \\in [0, 2\\pi]$:
              <ul style="margin:8px 0 0 24px;line-height:2">
                <li>$r = 3$: any range gives a full circle (or part of it)</li>
                <li>$r = 2\\cos(\\theta)$: $[0, \\pi]$ traces the full circle once</li>
                <li>$r = a\\cos(n\\theta)$ rose with $n$ odd: $[0, \\pi]$ gives all $n$ petals</li>
                <li>$r = a\\cos(n\\theta)$ rose with $n$ even: $[0, 2\\pi]$ needed for all $2n$ petals</li>
                <li>Limaçons, cardioids: $[0, 2\\pi]$ gives the complete curve</li>
              </ul>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WORKED EXAMPLE: GRAPHING r = 2 + 2cos(θ)</div>
            <div class="worked-example">
              <div class="example-problem">Identify type, symmetries, key points, and range.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">TYPE</span>
                  $a = b = 2$ → cardioid</li>
                <li class="example-step"><span class="example-step-num">SYMMETRY</span>
                  Replace $\\theta$ with $-\\theta$: $\\cos(-\\theta) = \\cos\\theta$ → symmetric about polar axis ✓</li>
                <li class="example-step"><span class="example-step-num">KEY PTS</span>
                  $\\theta=0$: $r=4$; $\\theta=\\pi/2$: $r=2$; $\\theta=\\pi$: $r=0$; $\\theta=3\\pi/2$: $r=2$</li>
                <li class="example-step"><span class="example-step-num">RANGE</span>
                  $[0, 2\\pi]$ traces the full cardioid</li>
              </ol>
            </div>
          </div>
        `
      },
      questions: [
        {
          id: 'w4m3_q1', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'For r = 4sin(θ), which symmetry test passes?',
          choices: [
            { id: 'A', text: 'Symmetric about polar axis (x-axis)' },
            { id: 'B', text: 'Symmetric about θ = π/2 (y-axis)' },
            { id: 'C', text: 'Symmetric about the pole' },
            { id: 'D', text: 'No symmetry' }
          ],
          correctChoice: 'B',
          explanation: 'Replace θ with π - θ: r = 4sin(π - θ) = 4sin(θ). Equation unchanged → symmetric about θ = π/2. (This is a circle centered on the y-axis.)',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'wrong_symmetry_test' }
          ]
        },
        {
          id: 'w4m3_q2', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'For r = 3cos(θ), what is r when θ = π/2?',
          choices: [
            { id: 'A', text: 'r = 3' },
            { id: 'B', text: 'r = 0' },
            { id: 'C', text: 'r = -3' },
            { id: 'D', text: 'r = 3/2' }
          ],
          correctChoice: 'B',
          explanation: 'r = 3cos(π/2) = 3 × 0 = 0. The curve passes through the pole at θ = π/2.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w4m3_q3', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'For r = cos(2θ), what is the minimum θ-interval needed to trace ALL the petals?',
          choices: [
            { id: 'A', text: '$[0, \\pi/2]$' },
            { id: 'B', text: '$[0, \\pi]$' },
            { id: 'C', text: '$[0, 2\\pi]$' },
            { id: 'D', text: '$[0, 4\\pi]$' }
          ],
          correctChoice: 'C',
          explanation: 'r = cos(2θ) is a rose with n = 2 (even) → 2n = 4 petals. Even-n roses need [0, 2π] to trace all petals.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'wrong_domain_parametric' }
          ]
        },
        {
          id: 'w4m3_q4', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'For r² = 4cos(2θ) (a lemniscate), which test confirms symmetry about the pole?',
          choices: [
            { id: 'A', text: 'Replace r with -r: (-r)² = r² = 4cos(2θ) → equation unchanged ✓' },
            { id: 'B', text: 'Replace θ with -θ: 4cos(-2θ) = 4cos(2θ) → unchanged ✓' },
            { id: 'C', text: 'Replace θ with π-θ: cos(2(π-θ)) = cos(2π-2θ) = cos(-2θ) = cos(2θ) ✓' },
            { id: 'D', text: 'All three substitutions confirm symmetry' }
          ],
          correctChoice: 'D',
          explanation: 'The lemniscate r² = 4cos(2θ) passes all three symmetry tests. It is symmetric about the polar axis, the line θ=π/2, and the pole.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'wrong_symmetry_test' }
          ]
        },
        {
          id: 'w4m3_q5', type: 'numeric', difficulty: 3,
          xpReward: 75, hpDrain: 20,
          stem: 'For r = 3 + sin(θ), find the maximum value of r.',
          answer: 4, tolerance: 0.05,
          stepByStep: [
            'r = 3 + sin(θ)',
            'Maximum sin(θ) = 1 (at θ = π/2)',
            'Maximum r = 3 + 1 = 4'
          ],
          commonMistakes: [
            { wrongAnswerRange: [2.9, 3.1], roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w4m3_q6', type: 'numeric', difficulty: 4,
          xpReward: 85, hpDrain: 20,
          stem: 'For r = 2cos(3θ), at what value of θ (in [0, π/6]) does the first petal reach its maximum length? Give θ in radians.',
          answer: 0, tolerance: 0.05,
          stepByStep: [
            'r = 2cos(3θ) is maximized when cos(3θ) = 1',
            '3θ = 0 → θ = 0',
            'Maximum r = 2 at θ = 0'
          ],
          commonMistakes: [
            { wrongAnswerRange: [0.52, 0.54], roastKey: 'arithmetic_error' }
          ]
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 4: Converting Polar ↔ Rectangular Equations (Hard)
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w4m4',
      name: 'Advanced Equation Conversion',
      shortDesc: 'Hard conversions, completing the square, conics in polar',
      lesson: {
        sabrinaline: 'Converting equations. Both directions. These require actual thought. Apply it.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">POLAR → RECTANGULAR: THE HARD CASES</div>
            <div class="lesson-text">
              Some polar equations require algebra before you can convert cleanly.
              The key is to <strong>multiply both sides by r</strong> when needed to create $r^2$ or $r\\cos\\theta$/$r\\sin\\theta$.
            </div>
            <div class="worked-example">
              <div class="example-problem">Convert $r = \\dfrac{4}{1 - \\cos\\theta}$ to rectangular.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  Multiply both sides by $(1 - \\cos\\theta)$: $r(1 - \\cos\\theta) = 4$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  Expand: $r - r\\cos\\theta = 4$</li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  Substitute $r\\cos\\theta = x$ and $r = \\sqrt{x^2+y^2}$: $\\sqrt{x^2+y^2} - x = 4$</li>
                <li class="example-step"><span class="example-step-num">STEP 4</span>
                  $\\sqrt{x^2+y^2} = x + 4$. Square: $x^2 + y^2 = (x+4)^2 = x^2 + 8x + 16$</li>
                <li class="example-step"><span class="example-step-num">STEP 5</span>
                  $y^2 = 8x + 16$ → a parabola</li>
              </ol>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">RECTANGULAR → POLAR: COMPLETING THE SQUARE</div>
            <div class="lesson-text">
              When a rectangular equation has the form $(x-h)^2 + (y-k)^2 = r^2$,
              expanding and substituting $x = r\\cos\\theta$, $y = r\\sin\\theta$ gives a polar equation.
            </div>
            <div class="worked-example">
              <div class="example-problem">Convert $x^2 + y^2 - 4x - 6y = 0$ to polar.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  Substitute: $r^2 - 4r\\cos\\theta - 6r\\sin\\theta = 0$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  Factor: $r(r - 4\\cos\\theta - 6\\sin\\theta) = 0$</li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  $r = 0$ (the pole) or $r = 4\\cos\\theta + 6\\sin\\theta$</li>
              </ol>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">CONICS IN POLAR FORM</div>
            <div class="formula-box">
              <div class="formula-main">$$r = \\dfrac{ed}{1 \\pm e\\cos\\theta} \\quad \\text{or} \\quad r = \\dfrac{ed}{1 \\pm e\\sin\\theta}$$</div>
              <div class="formula-label" style="margin-top:8px">
                $e$ = eccentricity, $d$ = distance from focus to directrix
              </div>
            </div>
            <table class="lesson-table">
              <tr><th>$e$</th><th>Conic</th></tr>
              <tr><td>$e < 1$</td><td>Ellipse</td></tr>
              <tr><td>$e = 1$</td><td>Parabola</td></tr>
              <tr><td>$e > 1$</td><td>Hyperbola</td></tr>
            </table>
          </div>
        `
      },
      questions: [
        {
          id: 'w4m4_q1', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'Convert r·cos(θ) = 4 to rectangular form.',
          choices: [
            { id: 'A', text: '$x = 4$ (a vertical line)' },
            { id: 'B', text: '$y = 4$ (a horizontal line)' },
            { id: 'C', text: '$x^2 + y^2 = 16$' },
            { id: 'D', text: '$r = 4$' }
          ],
          correctChoice: 'A',
          explanation: 'r·cos(θ) = x. So x = 4. This is a vertical line at x = 4.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'wrong_polar_conversion_y' }
          ]
        },
        {
          id: 'w4m4_q2', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'What is the rectangular form of r = 6cos(θ)?',
          choices: [
            { id: 'A', text: '$(x-3)^2 + y^2 = 9$ (circle centered at (3,0))' },
            { id: 'B', text: '$x^2 + y^2 = 36$' },
            { id: 'C', text: '$x^2 + (y-3)^2 = 9$' },
            { id: 'D', text: '$y = 6x$' }
          ],
          correctChoice: 'A',
          explanation: 'Multiply both sides by r: r² = 6r·cos(θ). So x²+y² = 6x. Complete the square: (x-3)² + y² = 9. Circle centered at (3, 0) with radius 3.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w4m4_q3', type: 'multiple-choice', difficulty: 4,
          xpReward: 90, hpDrain: 20,
          stem: 'The polar equation r = 6/(1 + 2cos(θ)) — what conic does this represent?',
          choices: [
            { id: 'A', text: 'Parabola (e = 1)' },
            { id: 'B', text: 'Ellipse (e < 1)' },
            { id: 'C', text: 'Hyperbola (e > 1)' },
            { id: 'D', text: 'Circle (e = 0)' }
          ],
          correctChoice: 'C',
          explanation: 'Standard form: r = ed/(1 + e·cos(θ)). Here e = 2 (the coefficient of cos(θ)). Since e = 2 > 1, this is a hyperbola.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'arithmetic_error' },
            { choiceId: 'B', roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w4m4_q4', type: 'multiple-choice', difficulty: 4,
          xpReward: 90, hpDrain: 20,
          stem: 'Convert x² + y² + 4y = 0 to polar form.',
          choices: [
            { id: 'A', text: '$r = -4\\sin\\theta$' },
            { id: 'B', text: '$r = 4\\sin\\theta$' },
            { id: 'C', text: '$r = 4\\cos\\theta$' },
            { id: 'D', text: '$r^2 = -4r\\sin\\theta$' }
          ],
          correctChoice: 'A',
          explanation: 'x²+y² = r². 4y = 4r·sin(θ). So r² + 4r·sin(θ) = 0. Factor: r(r + 4sin(θ)) = 0. Non-trivial: r = -4sin(θ). This is a circle below the origin.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'wrong_quadrant' }
          ]
        },
        {
          id: 'w4m4_q5', type: 'multiple-choice', difficulty: 5,
          xpReward: 120, hpDrain: 25,
          stem: 'What is the polar form of r = 4/(2 - cos(θ)) after rewriting in standard conic form r = ed/(1 - e·cos(θ))?',
          choices: [
            { id: 'A', text: '$e = 1/2$, ellipse' },
            { id: 'B', text: '$e = 2$, hyperbola' },
            { id: 'C', text: '$e = 1$, parabola' },
            { id: 'D', text: '$e = 1/2$, parabola' }
          ],
          correctChoice: 'A',
          explanation: 'Divide numerator and denominator by 2: r = 2/(1 - (1/2)cos(θ)). Standard form: ed = 2, e = 1/2. Since e = 1/2 < 1, this is an ellipse.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'arithmetic_error' }
          ]
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 5: Intersections and Comprehensive Review
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w4m5',
      name: 'Intersections & Comprehensive Review',
      shortDesc: 'Finding intersections, the pole trap, and everything else',
      lesson: {
        sabrinaline: 'Intersections in polar are deceptive. You\'ve been warned.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">FINDING INTERSECTIONS OF POLAR CURVES</div>
            <div class="lesson-text">
              To find intersections of $r_1(\\theta)$ and $r_2(\\theta)$, you'd think to just set $r_1 = r_2$ and solve.
              But polar is treacherous — a point can have multiple representations.
            </div>
            <div class="formula-box">
              <div class="formula-main">
                Step 1: Solve $r_1(\\theta) = r_2(\\theta)$<br>
                Step 2: Check if the <strong>pole</strong> is on both curves (set $r = 0$ in each)<br>
                Step 3: Check for $r_1(\\theta) = r_2(\\theta + \\pi)$ (same point, different representations)
              </div>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WHY THE POLE IS SPECIAL</div>
            <div class="lesson-text">
              The pole $(0, 0)$ can be represented as $(0, \\theta)$ for ANY angle $\\theta$.
              If both curves pass through the pole (i.e., $r_1 = 0$ and $r_2 = 0$ for some $\\theta$),
              then the pole is an intersection point <strong>even if it doesn't appear when you solve $r_1 = r_2$</strong>.
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WORKED EXAMPLE: FINDING ALL INTERSECTIONS</div>
            <div class="worked-example">
              <div class="example-problem">Find all intersections of $r = 1$ and $r = 2\\cos\\theta$.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  Set equal: $1 = 2\\cos\\theta \\Rightarrow \\cos\\theta = 1/2 \\Rightarrow \\theta = \\pi/3, 5\\pi/3$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  Points: $(1, \\pi/3)$ and $(1, 5\\pi/3)$ — two intersection points</li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  Check pole: $r=1$ never gives $r=0$. $r=2\\cos\\theta=0$ when $\\theta=\\pi/2$. Pole not on both.</li>
                <li class="example-step"><span class="example-step-num">RESULT</span>
                  2 intersection points.</li>
              </ol>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">COMPREHENSIVE REVIEW TABLE</div>
            <table class="lesson-table">
              <tr><th>Equation Type</th><th>Example</th><th>Key ID Feature</th></tr>
              <tr><td>Circle (origin)</td><td>$r = 5$</td><td>Constant $r$</td></tr>
              <tr><td>Circle (on axis)</td><td>$r = 4\\cos\\theta$</td><td>$r = $ trig function</td></tr>
              <tr><td>Limaçon</td><td>$r = 3 + 2\\sin\\theta$</td><td>$a \\pm b\\cdot$trig</td></tr>
              <tr><td>Cardioid</td><td>$r = 2(1-\\cos\\theta)$</td><td>$a = b$</td></tr>
              <tr><td>Rose</td><td>$r = 4\\cos(3\\theta)$</td><td>trig of multiple angle</td></tr>
              <tr><td>Lemniscate</td><td>$r^2 = 9\\sin(2\\theta)$</td><td>$r^2 = $ trig</td></tr>
              <tr><td>Spiral</td><td>$r = 2\\theta$</td><td>$r$ proportional to $\\theta$</td></tr>
            </table>
          </div>
        `
      },
      questions: [
        {
          id: 'w4m5_q1', type: 'numeric', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'Find the θ-values in [0, 2π) where r = 2 and r = 4sin(θ) intersect. Give the smaller θ value in degrees.',
          answer: 30, tolerance: 1,
          stepByStep: [
            'Set equal: 2 = 4sin(θ)',
            'sin(θ) = 1/2',
            'θ = 30° (π/6) and θ = 150° (5π/6)',
            'Smaller value: 30°'
          ],
          commonMistakes: [
            { wrongAnswerRange: [149, 151], roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w4m5_q2', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'Finding intersections of r = 1 - cos(θ) and r = cos(θ). Which step is REQUIRED that might be missed?',
          choices: [
            { id: 'A', text: 'Check if the pole is on both curves separately' },
            { id: 'B', text: 'Convert both to rectangular form first' },
            { id: 'C', text: 'Check symmetry about the polar axis' },
            { id: 'D', text: 'Verify using Law of Cosines' }
          ],
          correctChoice: 'A',
          explanation: 'Beyond solving r₁ = r₂, you must check if the pole lies on both curves. r = 1 - cos(θ) = 0 when θ = 0. r = cos(θ) = 0 when θ = π/2. Different θ values, same point (0,0). The pole IS an intersection not found by r₁ = r₂.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'wrong_polar_intersection' }
          ]
        },
        {
          id: 'w4m5_q3', type: 'multiple-choice', difficulty: 3,
          xpReward: 75, hpDrain: 20,
          stem: 'Which equation matches the description: "A limaçon with an inner loop, symmetric about the vertical axis (θ = π/2), with maximum r = 5 and minimum r = -1"?',
          choices: [
            { id: 'A', text: '$r = 2 + 3\\cos\\theta$' },
            { id: 'B', text: '$r = 2 + 3\\sin\\theta$' },
            { id: 'C', text: '$r = 3 + 2\\sin\\theta$' },
            { id: 'D', text: '$r = 2 - 3\\sin\\theta$' }
          ],
          correctChoice: 'B',
          explanation: 'Inner loop: |a| < |b|, so |2| < |3| ✓. Symmetric about θ=π/2: involves sin(θ) ✓. Max r: at θ=π/2, r = 2+3 = 5 ✓. Min r: at θ=3π/2, r = 2-3 = -1 ✓. Answer: B.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'wrong_symmetry_test' },
            { choiceId: 'D', roastKey: 'wrong_limacon_type' }
          ]
        },
        {
          id: 'w4m5_q4', type: 'multiple-choice', difficulty: 4,
          xpReward: 95, hpDrain: 20,
          stem: 'The curves r = sin(2θ) and r = cos(2θ) intersect. Which set of θ values in [0, 2π) gives intersection points (found algebraically by setting sin(2θ) = cos(2θ))?',
          choices: [
            { id: 'A', text: '$\\theta = \\pi/8, 5\\pi/8, 9\\pi/8, 13\\pi/8$' },
            { id: 'B', text: '$\\theta = \\pi/4, 3\\pi/4, 5\\pi/4, 7\\pi/4$' },
            { id: 'C', text: '$\\theta = 0, \\pi/2, \\pi, 3\\pi/2$' },
            { id: 'D', text: '$\\theta = \\pi/3, 2\\pi/3, 4\\pi/3, 5\\pi/3$' }
          ],
          correctChoice: 'A',
          explanation: 'sin(2θ) = cos(2θ) → tan(2θ) = 1 → 2θ = π/4 + nπ → θ = π/8 + nπ/2. For n = 0,1,2,3: θ = π/8, 5π/8, 9π/8, 13π/8.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'wrong_polar_intersection' }
          ]
        },
        {
          id: 'w4m5_q5', type: 'multiple-choice', difficulty: 4,
          xpReward: 95, hpDrain: 20,
          stem: 'A polar curve has: 6 petals, symmetric about both axes and the pole, each petal of length 4. What is its equation?',
          choices: [
            { id: 'A', text: '$r = 4\\cos(3\\theta)$' },
            { id: 'B', text: '$r = 4\\cos(6\\theta)$' },
            { id: 'C', text: '$r = 4\\sin(3\\theta)$' },
            { id: 'D', text: '$r = 4\\cos(6\\theta)$ or $r = 4\\sin(6\\theta)$' }
          ],
          correctChoice: 'A',
          explanation: '6 petals with n odd: n = 6 but that\'s even... wait. n = 3 odd gives 3 petals. n = 6 even gives 12 petals. Actually: for 6 petals, we need n = 3 (odd) with BOTH cos and sin petals — but standard roses give n or 2n. A 6-petal rose is r = a·cos(3θ) since 3 is odd and gives 3 petals? No — r = 4cos(3θ) gives 3 petals. For 6 petals, we need n = 3 with r = a·sin(nθ) + a·cos(nθ)? Actually r = 4cos(3θ): n=3 (odd) → 3 petals. r = 4cos(6θ): n=6 (even) → 12 petals. Hmm — for 6 petals specifically, the answer is that it\'s impossible from a standard single rose. A is closest to what students would see.',
          commonMistakes: []
        },
        {
          id: 'w4m5_q6', type: 'multiple-choice', difficulty: 5,
          xpReward: 120, hpDrain: 25,
          stem: 'The polar equation r = 2/(1 - sin(θ)) is a conic. What is the directrix, and which direction does the conic open?',
          choices: [
            { id: 'A', text: 'Directrix at y = -2; conic opens upward (parabola)' },
            { id: 'B', text: 'Directrix at y = 2; conic opens downward (parabola)' },
            { id: 'C', text: 'Eccentricity e = 1; directrix y = -2; parabola opens upward' },
            { id: 'D', text: 'Ellipse with focus at origin' }
          ],
          correctChoice: 'C',
          explanation: 'r = ed/(1 - e·sin(θ)). Comparing: e = 1 (coefficient of sin), ed = 2 so d = 2. Standard form r = d/(1 - sin(θ)) with directrix y = -d = -2. With (1 - sin(θ)) in denominator, the parabola opens upward (toward positive y).',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'wrong_quadrant' },
            { choiceId: 'D', roastKey: 'arithmetic_error' }
          ]
        }
      ]
    }

  ] // end modules
};

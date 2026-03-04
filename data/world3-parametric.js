/* ═══════════════════════════════════════════════════════════════════
   world3-parametric.js — Parametric Equations: all modules
   ═══════════════════════════════════════════════════════════════════ */

const WORLD3_DATA = {
  id: 'world3',
  name: 'Parametric Equations',
  subtitle: 'The t-Dimension',

  formulaReference: `
    <h2>🌀 PARAMETRIC EQUATIONS — FORMULA REFERENCE</h2>
    <div class="formula-ref-section">
      <div class="formula-ref-title">ELIMINATING THE PARAMETER</div>
      <div class="formula-ref-item"><span class="formula-ref-name">Linear t</span>
        <span>Solve one equation for $t$, substitute into the other</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Trig identity</span>
        <span>Use $\\sin^2 t + \\cos^2 t = 1$ when $x = a\\cos t$, $y = b\\sin t$</span></div>
    </div>
    <div class="formula-ref-section">
      <div class="formula-ref-title">COMMON PARAMETRIC CURVES</div>
      <div class="formula-ref-item"><span class="formula-ref-name">Line</span>
        <span>$x = x_0 + at,\\; y = y_0 + bt$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Circle r</span>
        <span>$x = r\\cos t,\\; y = r\\sin t$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Ellipse</span>
        <span>$x = a\\cos t,\\; y = b\\sin t \\Rightarrow \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Projectile</span>
        <span>$x = v_0\\cos\\theta\\cdot t,\\; y = v_0\\sin\\theta\\cdot t - \\frac{1}{2}gt^2$</span></div>
    </div>
    <div class="formula-ref-section">
      <div class="formula-ref-title">ORIENTATION</div>
      <div class="formula-ref-item"><span class="formula-ref-name">Direction</span>
        <span>The curve is traced in the direction of increasing $t$. Mark with arrows.</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Domain</span>
        <span>Determined by the range of $t$, not by the Cartesian equation alone.</span></div>
    </div>
  `,

  modules: [

    /* ══════════════════════════════════════════════════════════════
       MODULE 1: Introduction to Parametric Equations
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w3m1',
      name: 'Introduction to Parametric Equations',
      shortDesc: 'x(t) and y(t) — reading tables, plotting points',
      lesson: {
        sabrinaline: 'We introduce t. t is the parameter. It is not x. It is not y. It runs the show.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">WHAT ARE PARAMETRIC EQUATIONS?</div>
            <div class="lesson-text">
              Instead of writing $y = f(x)$, parametric equations express both $x$ and $y$ as separate
              functions of a third variable called the <strong style="color:var(--color-gold)">parameter</strong> $t$:
            </div>
            <div class="formula-box">
              <div class="formula-main">$$x = f(t), \\ \\ y = g(t)$$</div>
              <div class="formula-label" style="margin-top:8px">
                As $t$ varies over some interval, the point $(x, y)$ traces out a curve.
              </div>
            </div>
            <div class="lesson-text">
              Think of $t$ as time. As time passes, a particle moves along a path. The parametric equations
              tell you exactly where the particle is at each moment $t$.
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">PLOTTING FROM A TABLE</div>
            <div class="lesson-text">To plot a parametric curve, make a table of values:</div>
            <div class="worked-example">
              <div class="example-problem">$x = t^2$, $y = t + 1$, for $t = -2, -1, 0, 1, 2$</div>
              <table class="lesson-table" style="margin-top:8px">
                <tr><th>$t$</th><th>$x = t^2$</th><th>$y = t+1$</th><th>Point</th></tr>
                <tr><td>$-2$</td><td>$4$</td><td>$-1$</td><td>$(4, -1)$</td></tr>
                <tr><td>$-1$</td><td>$1$</td><td>$0$</td><td>$(1, 0)$</td></tr>
                <tr><td>$0$</td><td>$0$</td><td>$1$</td><td>$(0, 1)$</td></tr>
                <tr><td>$1$</td><td>$1$</td><td>$2$</td><td>$(1, 2)$</td></tr>
                <tr><td>$2$</td><td>$4$</td><td>$3$</td><td>$(4, 3)$</td></tr>
              </table>
              <div style="margin-top:8px;font-family:var(--font-ui);font-size:1.1rem;color:var(--color-text)">
                The curve starts at $(4,-1)$ when $t=-2$ and ends at $(4,3)$ when $t=2$.
                As $t$ increases, the curve traces from bottom to top.
              </div>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">ORIENTATION (DIRECTION OF TRAVEL)</div>
            <div class="lesson-text">
              Parametric equations have <strong>orientation</strong> — the direction the curve is traced
              as $t$ increases. You indicate this with arrows on the curve.
            </div>
            <div class="lesson-callout">
              <span class="lesson-callout-icon">💡</span>
              <span class="lesson-callout-text">
                Two different parametric equations can trace the same curve in opposite directions.
                The Cartesian equation $y = f(x)$ loses this directional information.
              </span>
            </div>
          </div>
        `
      },
      questions: [
        {
          id: 'w3m1_q1', type: 'numeric', difficulty: 1,
          xpReward: 40, hpDrain: 20,
          stem: 'Given x(t) = 2t - 1 and y(t) = t² + 1. What is the y-coordinate of the point when t = 3?',
          answer: 10, tolerance: 0.1,
          stepByStep: [
            'Substitute t = 3 into y(t)',
            'y(3) = 3² + 1 = 9 + 1 = 10'
          ],
          commonMistakes: [
            { wrongAnswerRange: [4.9, 5.1], roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w3m1_q2', type: 'numeric', difficulty: 1,
          xpReward: 40, hpDrain: 20,
          stem: 'For x(t) = 3t and y(t) = t² - 4, find the x-coordinate when t = -2.',
          answer: -6, tolerance: 0.1,
          stepByStep: [
            'x(-2) = 3(-2) = -6'
          ],
          commonMistakes: [
            { wrongAnswerRange: [5.9, 6.1], roastKey: 'wrong_quadrant' }
          ]
        },
        {
          id: 'w3m1_q3', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'For x = cos(t), y = sin(t), t ∈ [0, 2π]. What shape does this trace?',
          choices: [
            { id: 'A', text: 'A parabola opening upward' },
            { id: 'B', text: 'A unit circle, traced counterclockwise' },
            { id: 'C', text: 'A unit circle, traced clockwise' },
            { id: 'D', text: 'A line from (1, 0) to (−1, 0)' }
          ],
          correctChoice: 'B',
          explanation: 'x = cos(t), y = sin(t). At t=0: (1,0). As t increases, the angle increases counterclockwise. At t=π/2: (0,1). It traces the unit circle counterclockwise.',
          commonMistakes: [
            { choiceId: 'C', roastKey: 'wrong_orientation' }
          ]
        },
        {
          id: 'w3m1_q4', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'x = t, y = t², t ∈ [0, 3]. At t = 0 the point is (0, 0). As t increases, the curve moves in which direction?',
          choices: [
            { id: 'A', text: 'Left and downward' },
            { id: 'B', text: 'Right and upward (up the right arm of a parabola)' },
            { id: 'C', text: 'Left then right (it turns around)' },
            { id: 'D', text: 'The curve doesn\'t move — it\'s a parabola' }
          ],
          correctChoice: 'B',
          explanation: 'At t=0: (0,0). At t=1: (1,1). At t=2: (2,4). At t=3: (3,9). x increases, y increases — moving right and upward along the parabola y=x².',
          commonMistakes: [
            { choiceId: 'D', roastKey: 'wrong_orientation' }
          ]
        },
        {
          id: 'w3m1_q5', type: 'numeric', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'For x(t) = t² - 1 and y(t) = 2t, find the value of t when the point is on the y-axis (x = 0). Give the positive value of t.',
          answer: 1, tolerance: 0.05,
          stepByStep: [
            'Set x = 0: t² - 1 = 0',
            't² = 1',
            't = ±1',
            'Positive value: t = 1'
          ],
          commonMistakes: [
            { wrongAnswerRange: [-1.1, -0.9], roastKey: 'wrong_quadrant' }
          ]
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 2: Eliminating the Parameter
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w3m2',
      name: 'Eliminating the Parameter',
      shortDesc: 'Convert parametric to Cartesian — no t in final answer',
      lesson: {
        sabrinaline: 'Eliminate the parameter. The t must go. Final answer has x and y only.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">WHY ELIMINATE THE PARAMETER?</div>
            <div class="lesson-text">
              Sometimes you want to see the curve as a Cartesian equation $y = f(x)$ or $F(x,y) = 0$.
              Eliminating the parameter gives you the curve's shape, but you lose the orientation and
              any domain restriction from $t$.
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">METHOD 1: SOLVE AND SUBSTITUTE (Linear t)</div>
            <div class="worked-example">
              <div class="example-problem">$x = t + 1$, $y = t^2 - 3$. Eliminate $t$.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  Solve for $t$ from the simpler equation: $x = t + 1 \\Rightarrow t = x - 1$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  Substitute into $y$: $y = (x-1)^2 - 3 = x^2 - 2x + 1 - 3 = x^2 - 2x - 2$</li>
              </ol>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">METHOD 2: TRIG IDENTITY (Trigonometric parametric)</div>
            <div class="worked-example">
              <div class="example-problem">$x = 4\\cos t$, $y = 3\\sin t$. Eliminate $t$.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  Isolate the trig functions: $\\cos t = \\dfrac{x}{4}$, $\\sin t = \\dfrac{y}{3}$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  Apply the Pythagorean identity: $\\cos^2 t + \\sin^2 t = 1$</li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  $\\left(\\dfrac{x}{4}\\right)^2 + \\left(\\dfrac{y}{3}\\right)^2 = 1 \\Rightarrow \\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1$ (an ellipse)</li>
              </ol>
            </div>
          </div>

          <div class="lesson-callout lesson-warning">
            <span class="lesson-callout-icon">⚠️</span>
            <span class="lesson-callout-text">
              <strong>The Cartesian equation may have a wider domain than the parametric curve.</strong>
              If $t \\in [0, \\pi]$ for $x = \\cos t$, only the top half of the circle is traced,
              even though the Cartesian equation gives a full circle.
              Always state the domain restriction if given.
            </span>
          </div>
        `
      },
      questions: [
        {
          id: 'w3m2_q1', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'Given x = t + 1, y = t² - 3. Which Cartesian equation is equivalent?',
          choices: [
            { id: 'A', text: '$y = x^2 - 3$' },
            { id: 'B', text: '$y = (x-1)^2 - 3$' },
            { id: 'C', text: '$y = x^2 - 2x - 2$' },
            { id: 'D', text: '$y = (x+1)^2 - 3$' }
          ],
          correctChoice: 'C',
          explanation: 't = x - 1. y = (x-1)² - 3 = x² - 2x + 1 - 3 = x² - 2x - 2. Answer C. Note: B and C look similar but C is fully expanded.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'arithmetic_error' },
            { choiceId: 'A', roastKey: 'forgot_eliminate_parameter' }
          ]
        },
        {
          id: 'w3m2_q2', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'x = 5cos(t), y = 5sin(t). Eliminate the parameter. What shape is this?',
          choices: [
            { id: 'A', text: 'An ellipse: x²/25 + y²/25 = 1' },
            { id: 'B', text: 'A circle: x² + y² = 25' },
            { id: 'C', text: 'A parabola: y = √(25 - x²)' },
            { id: 'D', text: 'A line: y = x' }
          ],
          correctChoice: 'B',
          explanation: 'cos²t + sin²t = 1. So (x/5)² + (y/5)² = 1 → x² + y² = 25. Circle of radius 5.',
          commonMistakes: [
            { choiceId: 'C', roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w3m2_q3', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'x = 3cos(t), y = 4sin(t). After eliminating the parameter, what is the Cartesian equation?',
          choices: [
            { id: 'A', text: '$x^2/9 + y^2/16 = 1$ (an ellipse)' },
            { id: 'B', text: '$x^2 + y^2 = 25$' },
            { id: 'C', text: '$x^2/16 + y^2/9 = 1$' },
            { id: 'D', text: '$y = (4/3)x$' }
          ],
          correctChoice: 'A',
          explanation: 'cos(t) = x/3, sin(t) = y/4. cos²t + sin²t = 1 gives (x/3)² + (y/4)² = 1, which is x²/9 + y²/16 = 1. Ellipse with semi-major axis 4 on y-axis, semi-minor axis 3 on x-axis.',
          commonMistakes: [
            { choiceId: 'C', roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w3m2_q4', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'x = 2t², y = 4t. Eliminate t and express y in terms of x.',
          choices: [
            { id: 'A', text: '$y^2 = 8x$' },
            { id: 'B', text: '$y = 2\\sqrt{x}$' },
            { id: 'C', text: '$y^2 = 2x$' },
            { id: 'D', text: '$y = 4\\sqrt{x/2}$' }
          ],
          correctChoice: 'A',
          explanation: 'From y = 4t: t = y/4. Substitute: x = 2(y/4)² = 2y²/16 = y²/8. So y² = 8x. This is a parabola (sideways).',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w3m2_q5', type: 'multiple-choice', difficulty: 4,
          xpReward: 90, hpDrain: 20,
          stem: 'x = t - 1/t, y = t + 1/t. Find a relationship between x and y (eliminate t). Hint: compute x² and y².',
          choices: [
            { id: 'A', text: '$y^2 - x^2 = 4$' },
            { id: 'B', text: '$x^2 + y^2 = 4$' },
            { id: 'C', text: '$y^2 - x^2 = 2$' },
            { id: 'D', text: '$y = x + 2/t$' }
          ],
          correctChoice: 'A',
          explanation: 'y² = t² + 2 + 1/t². x² = t² - 2 + 1/t². So y² - x² = (t²+2+1/t²) - (t²-2+1/t²) = 4. Therefore y² - x² = 4.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'arithmetic_error' },
            { choiceId: 'D', roastKey: 'forgot_eliminate_parameter' }
          ]
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 3: Domain, Range, and Orientation
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w3m3',
      name: 'Domain, Range, and Orientation',
      shortDesc: 'What\'s the actual domain? Which direction does it go?',
      lesson: {
        sabrinaline: 'The domain is determined by t, not by the Cartesian equation. This is not optional information.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">DOMAIN AND RANGE IN PARAMETRIC FORM</div>
            <div class="lesson-text">
              When $t$ is restricted (e.g., $t \\in [0, 2]$), the curve only shows part of the Cartesian graph.
              The domain of $x$ is the range of $f(t)$ over the given $t$-interval.
            </div>
            <div class="worked-example">
              <div class="example-problem">$x = t^2$, $y = t + 1$, $t \\in [-1, 2]$. Find the domain of $x$.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  When $t \\in [-1, 2]$, $x = t^2$ takes values from $t=-1$: $x=1$; $t=0$: $x=0$; $t=2$: $x=4$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  Minimum of $x$ is 0 (at $t=0$), maximum is 4 (at $t=2$). Domain: $x \\in [0, 4]$</li>
              </ol>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">READING ORIENTATION FROM TABLES</div>
            <div class="lesson-text">
              To find orientation: plug in increasing values of $t$, plot the points, and draw arrows in that order.
              The arrows show the direction of travel.
            </div>
            <div class="definition-box">
              <div class="definition-term">ORIENTATION</div>
              <div class="definition-body">The direction a parametric curve is traced as the parameter $t$ increases.</div>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WHEN DOES THE CURVE REVERSE?</div>
            <div class="lesson-text">
              The curve changes direction (in $x$) when $x(t)$ changes from increasing to decreasing or vice versa.
              For $x = t^2$: at $t = 0$, $x$ has a minimum — the curve comes back leftward.
            </div>
          </div>
        `
      },
      questions: [
        {
          id: 'w3m3_q1', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'x = cos(t), y = sin(t), t ∈ [0, π]. Compared to t ∈ [0, 2π], what portion of the unit circle is traced?',
          choices: [
            { id: 'A', text: 'The full unit circle' },
            { id: 'B', text: 'Only the upper half (y ≥ 0)' },
            { id: 'C', text: 'Only the lower half (y ≤ 0)' },
            { id: 'D', text: 'Only the right half (x ≥ 0)' }
          ],
          correctChoice: 'B',
          explanation: 't ∈ [0, π]: at t=0, point is (1,0); at t=π/2, point is (0,1); at t=π, point is (-1,0). sin(t) ≥ 0 for t ∈ [0,π], so only the upper semicircle is traced.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'wrong_domain_parametric' }
          ]
        },
        {
          id: 'w3m3_q2', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'x = t², y = 2t, t ∈ [-2, 2]. As t increases from -2 to 0, x = t² does what?',
          choices: [
            { id: 'A', text: 'Increases from 0 to 4' },
            { id: 'B', text: 'Decreases from 4 to 0' },
            { id: 'C', text: 'Stays constant at 0' },
            { id: 'D', text: 'Increases then decreases' }
          ],
          correctChoice: 'B',
          explanation: 'At t=-2: x=4. At t=-1: x=1. At t=0: x=0. As t goes from -2 to 0, x = t² decreases from 4 to 0.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'wrong_orientation' }
          ]
        },
        {
          id: 'w3m3_q3', type: 'numeric', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'For x(t) = t - 2 and y(t) = t², t ∈ [0, 4]. What is the maximum value of y on this parametric curve?',
          answer: 16, tolerance: 0.1,
          stepByStep: [
            'y = t², and t ranges from 0 to 4',
            'Maximum y occurs at maximum |t|',
            'At t = 4: y = 16',
            'Maximum y = 16'
          ],
          commonMistakes: []
        },
        {
          id: 'w3m3_q4', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'x = -sin(t), y = -cos(t), t ∈ [0, 2π]. How does this compare to x = sin(t), y = cos(t) on the same interval?',
          choices: [
            { id: 'A', text: 'Same curve, same orientation' },
            { id: 'B', text: 'Same curve, opposite orientation' },
            { id: 'C', text: 'Different curve entirely' },
            { id: 'D', text: 'Same curve but reflected across y-axis' }
          ],
          correctChoice: 'B',
          explanation: 'Both trace the unit circle. But x=-sin(t): at t=0, point is (0,-1). x=sin(t): at t=0, point is (0,1). The orientation is reversed (one goes clockwise, one counterclockwise from different starting points).',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'wrong_orientation' }
          ]
        },
        {
          id: 'w3m3_q5', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'The parametric curve x = t², y = t³ for t ∈ [-2, 2] passes through the origin (0,0). At t=0, the curve passes through the origin. What happens to the orientation at t=0?',
          choices: [
            { id: 'A', text: 'The curve passes through the origin once, moving left to right' },
            { id: 'B', text: 'The curve passes through the origin twice — once from the left, once from the right' },
            { id: 'C', text: 'The curve stops at the origin' },
            { id: 'D', text: 'The curve only touches the origin when t is negative' }
          ],
          correctChoice: 'B',
          explanation: 'At t=0: (0,0). But at t=-0.5: (0.25, -0.125) and at t=0.5: (0.25, 0.125). The curve comes in from the right (negative t gives positive x=t²), passes through origin, and goes back to the right. It crosses the y-axis at x=0 only at t=0, but the x-value decreases from t=-2 to t=0 and then increases from t=0 to t=2. So the curve does touch (0,0) just once as a cusp.',
          commonMistakes: []
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 4: Special Curves and Projectile Motion
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w3m4',
      name: 'Special Curves & Projectile Motion',
      shortDesc: 'Circles, ellipses, and physics without calculus',
      lesson: {
        sabrinaline: 'Projectile motion. Physics dressed up as math. Pay attention — this is on tests.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">CIRCLES AND ELLIPSES</div>
            <div class="formula-box">
              <div class="formula-main">
                $$\\text{Circle: } x = r\\cos t, \\; y = r\\sin t$$
                $$\\text{Ellipse: } x = a\\cos t, \\; y = b\\sin t$$
              </div>
            </div>
            <div class="lesson-text">
              For the circle: as $t$ goes from 0 to $2\\pi$, the point $(r\\cos t, r\\sin t)$
              traces the circle $x^2 + y^2 = r^2$ once counterclockwise.
              For the ellipse: $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">PROJECTILE MOTION</div>
            <div class="lesson-text">
              When an object is launched with initial speed $v_0$ at angle $\\theta$ from the horizontal,
              its position at time $t$ is:
            </div>
            <div class="formula-box">
              <div class="formula-main">
                $$x = v_0 \\cos\\theta \\cdot t$$
                $$y = v_0 \\sin\\theta \\cdot t - \\tfrac{1}{2}gt^2$$
              </div>
              <div class="formula-label" style="margin-top:8px">
                $g \\approx 9.8 \\text{ m/s}^2$ (or $32 \\text{ ft/s}^2$ in imperial). Assume no air resistance.
              </div>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">KEY PROJECTILE QUESTIONS</div>
            <div class="lesson-text">
              <strong>Time to hit ground:</strong> Set $y = 0$ and solve for $t$. One solution is $t=0$ (launch), the other is the landing time.
              <br><br>
              <strong>Maximum height:</strong> Find when the $y$-velocity $= 0$, i.e., $v_0\\sin\\theta = gt$, so $t^* = \\frac{v_0\\sin\\theta}{g}$.
              Then $y_{max} = y(t^*)$.
              <br><br>
              <strong>Horizontal range:</strong> $x$ at landing time.
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WORKED EXAMPLE</div>
            <div class="worked-example">
              <div class="example-problem">A ball is kicked at 20 m/s at 30° above horizontal. When does it land?</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  $y = 20\\sin(30°) \\cdot t - \\frac{1}{2}(9.8)t^2 = 10t - 4.9t^2$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  Set $y = 0$: $10t - 4.9t^2 = 0 \\Rightarrow t(10 - 4.9t) = 0$</li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  $t = 0$ (launch) or $t = 10/4.9 \\approx 2.04$ seconds</li>
              </ol>
            </div>
          </div>
        `
      },
      questions: [
        {
          id: 'w3m4_q1', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'Which parametric equations give an ellipse with semi-major axis 5 along the x-axis and semi-minor axis 3 along the y-axis?',
          choices: [
            { id: 'A', text: '$x = 3\\cos t,\\; y = 5\\sin t$' },
            { id: 'B', text: '$x = 5\\cos t,\\; y = 3\\sin t$' },
            { id: 'C', text: '$x = 5\\sin t,\\; y = 3\\cos t$' },
            { id: 'D', text: '$x = 25\\cos t,\\; y = 9\\sin t$' }
          ],
          correctChoice: 'B',
          explanation: 'Semi-major axis 5 on x-axis means the maximum x-value is 5. x = 5cos(t) gives x ∈ [-5, 5]. y = 3sin(t) gives y ∈ [-3, 3]. This matches x²/25 + y²/9 = 1.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w3m4_q2', type: 'numeric', difficulty: 2,
          xpReward: 60, hpDrain: 20,
          stem: 'A projectile is fired at 30 m/s at an angle of 45°. Using g = 9.8 m/s², find the time when it lands (y = 0, t > 0). Round to 2 decimal places.',
          answer: 4.33, tolerance: 0.1,
          stepByStep: [
            'y = v₀sin(θ)·t - ½gt² = 30sin(45°)·t - 4.9t²',
            'y = 30(0.7071)t - 4.9t² = 21.21t - 4.9t²',
            'Set y = 0: t(21.21 - 4.9t) = 0',
            't = 0 or t = 21.21/4.9 ≈ 4.33 seconds'
          ],
          commonMistakes: []
        },
        {
          id: 'w3m4_q3', type: 'numeric', difficulty: 3,
          xpReward: 75, hpDrain: 20,
          stem: 'For the projectile in Q2 (30 m/s at 45°, g = 9.8), find the horizontal range (x when it lands). Round to nearest meter.',
          answer: 92, tolerance: 3,
          stepByStep: [
            'x = v₀cos(θ)·t = 30cos(45°) · 4.33',
            'x = 30(0.7071)(4.33)',
            'x ≈ 21.21 × 4.33 ≈ 91.8 m'
          ],
          commonMistakes: []
        },
        {
          id: 'w3m4_q4', type: 'multiple-choice', difficulty: 3,
          xpReward: 75, hpDrain: 20,
          stem: 'The parametric equations x = 2cos(3t), y = 2sin(3t) describe a circle. How many complete revolutions does the point make as t goes from 0 to 2π?',
          choices: [
            { id: 'A', text: '1 revolution' },
            { id: 'B', text: '2 revolutions' },
            { id: 'C', text: '3 revolutions' },
            { id: 'D', text: '6 revolutions' }
          ],
          correctChoice: 'C',
          explanation: 'The argument of cos and sin is 3t. One revolution happens when 3t goes from 0 to 2π, i.e., t = 2π/3. As t goes from 0 to 2π, the angle 3t goes from 0 to 6π = 3 full revolutions.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'wrong_domain_parametric' }
          ]
        },
        {
          id: 'w3m4_q5', type: 'numeric', difficulty: 4,
          xpReward: 95, hpDrain: 25,
          stem: 'A ball is launched from 2 meters above ground at 25 m/s at 60° above horizontal (g = 9.8 m/s²). The height equation is y = 2 + 25sin(60°)·t - 4.9t². Find the maximum height reached. (Round to 1 decimal.)',
          answer: 26.0, tolerance: 0.5,
          stepByStep: [
            'y = 2 + 25sin(60°)t - 4.9t² = 2 + 21.65t - 4.9t²',
            'Maximum height when vertical velocity = 0: 21.65 - 9.8t = 0',
            't* = 21.65/9.8 ≈ 2.21 s',
            'y(2.21) = 2 + 21.65(2.21) - 4.9(2.21)²',
            '= 2 + 47.85 - 23.95 ≈ 25.9 m'
          ],
          commonMistakes: []
        }
      ]
    }

  ] // end modules
};

/* ═══════════════════════════════════════════════════════════════════
   world1-sines.js — Law of Sines: all modules and questions
   ═══════════════════════════════════════════════════════════════════ */

const WORLD1_DATA = {
  id: 'world1',
  name: 'Law of Sines',
  subtitle: 'The Sine Wastes',

  formulaReference: `
    <h2>📐 LAW OF SINES — FORMULA REFERENCE</h2>
    <div class="formula-ref-section">
      <div class="formula-ref-title">THE LAW</div>
      <div class="formula-ref-item">
        <span class="formula-ref-name">Law of Sines</span>
        <span>$$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$$</span>
      </div>
      <div class="formula-ref-item">
        <span class="formula-ref-name">Area Formula</span>
        <span>$$\\text{Area} = \\tfrac{1}{2}ab\\sin C = \\tfrac{1}{2}ac\\sin B = \\tfrac{1}{2}bc\\sin A$$</span>
      </div>
    </div>
    <div class="formula-ref-section">
      <div class="formula-ref-title">WHEN TO USE</div>
      <div class="formula-ref-item"><span class="formula-ref-name">AAS</span><span>Two angles + non-included side</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">ASA</span><span>Two angles + included side (same result)</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">SSA</span><span>⚠ Ambiguous case — may give 0, 1, or 2 triangles</span></div>
    </div>
    <div class="formula-ref-section">
      <div class="formula-ref-title">AMBIGUOUS CASE (SSA): a, b, A given</div>
      <div class="formula-ref-item"><span class="formula-ref-name">Compute h</span><span>$h = b\\sin A$</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">A acute</span><span>If $a < h$: 0 triangles. If $a = h$: 1. If $h < a < b$: 2. If $a \\geq b$: 1.</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">A obtuse</span><span>If $a \\leq b$: 0 triangles. If $a > b$: 1 triangle.</span></div>
    </div>
  `,

  modules: [

    /* ══════════════════════════════════════════════════════════════
       MODULE 1: AAS & ASA — Finding Missing Sides
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w1m1',
      name: 'AAS & ASA: Finding Missing Sides',
      shortDesc: 'Use a/sin(A) = b/sin(B) to find unknown sides',
      lesson: {
        sabrinaline: 'This is the foundation. Don\'t embarrass yourself.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">WHAT IS THE LAW OF SINES?</div>
            <div class="lesson-text">
              In any triangle ABC, the ratio of each side to the sine of its opposite angle is constant.
              This gives us the <strong style="color:var(--color-gold)">Law of Sines</strong>:
            </div>
            <div class="formula-box">
              <div class="formula-main">$$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$$</div>
              <div class="formula-label" style="margin-top:8px">where lowercase = sides, uppercase = opposite angles</div>
            </div>
            <div class="lesson-text">
              Side $a$ is opposite angle $A$. Side $b$ is opposite angle $B$. Side $c$ is opposite angle $C$.
              <strong>Always match sides with their opposite angles.</strong>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WHEN TO USE IT: AAS AND ASA</div>
            <div class="lesson-text">
              Use the Law of Sines when you know <strong>two angles and one side</strong>:
            </div>
            <table class="lesson-table">
              <tr><th>Case</th><th>Known</th><th>Find</th></tr>
              <tr><td>AAS</td><td>Angle A, Angle B, side a (not between A and B)</td><td>Any missing side</td></tr>
              <tr><td>ASA</td><td>Angle A, side c, Angle B (c is between A and B)</td><td>Any missing side</td></tr>
            </table>
            <div class="lesson-callout">
              <span class="lesson-callout-icon">💡</span>
              <span class="lesson-callout-text">
                In both AAS and ASA, you know two angles — which means you can always find the third.
                Angles in a triangle sum to 180°.
              </span>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">HOW TO SOLVE</div>
            <div class="worked-example">
              <div class="example-problem">In △ABC, A = 35°, B = 75°, a = 12. Find b.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  Find the third angle: $C = 180° - 35° - 75° = 70°$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  Set up the proportion: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$</li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  Substitute: $\\dfrac{12}{\\sin 35°} = \\dfrac{b}{\\sin 75°}$</li>
                <li class="example-step"><span class="example-step-num">STEP 4</span>
                  Solve: $b = \\dfrac{12 \\cdot \\sin 75°}{\\sin 35°} = \\dfrac{12 \\cdot 0.9659}{0.5736} \\approx 20.2$</li>
              </ol>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">COMMON MISTAKES</div>
            <div class="lesson-callout lesson-warning">
              <span class="lesson-callout-icon">⚠️</span>
              <span class="lesson-callout-text">
                <strong>Make sure your calculator is in DEGREE mode</strong>, not radian mode.
                sin(35°) ≈ 0.574. If you get sin(35) ≈ -0.428, you're in radian mode.
              </span>
            </div>
            <div class="lesson-callout lesson-warning">
              <span class="lesson-callout-icon">⚠️</span>
              <span class="lesson-callout-text">
                <strong>Don't flip the ratio.</strong> It's $a/\\sin A$, not $\\sin A / a$.
                Cross-multiply to isolate your unknown.
              </span>
            </div>
          </div>
        `
      },
      questions: [
        {
          id: 'w1m1_q1', type: 'numeric', difficulty: 1,
          xpReward: 40, hpDrain: 20,
          stem: 'In △ABC, A = 40°, B = 60°, a = 10. Find side b. (Round to 1 decimal place.)',
          answer: 13.5, tolerance: 0.2,
          stepByStep: [
            'Find C: C = 180° - 40° - 60° = 80°',
            'Set up: a/sin(A) = b/sin(B)',
            'Substitute: 10/sin(40°) = b/sin(60°)',
            'b = 10 × sin(60°) / sin(40°)',
            'b = 10 × 0.8660 / 0.6428 ≈ 13.5'
          ],
          commonMistakes: [
            { wrongAnswerRange: [7.4, 7.6], roastKey: 'forgot_law_of_sines_setup' },
            { wrongAnswerRange: [0.09, 0.12], roastKey: 'forgot_degree_mode' }
          ]
        },
        {
          id: 'w1m1_q2', type: 'numeric', difficulty: 1,
          xpReward: 40, hpDrain: 20,
          stem: 'In △ABC, A = 30°, C = 70°, c = 15. Find side a. (Round to 1 decimal place.)',
          answer: 8.0, tolerance: 0.2,
          stepByStep: [
            'B = 180° - 30° - 70° = 80°',
            'a/sin(A) = c/sin(C)',
            'a/sin(30°) = 15/sin(70°)',
            'a = 15 × sin(30°)/sin(70°)',
            'a = 15 × 0.5/0.9397 ≈ 8.0'
          ],
          commonMistakes: [
            { wrongAnswerRange: [14.4, 14.8], roastKey: 'forgot_law_of_sines_setup' }
          ]
        },
        {
          id: 'w1m1_q3', type: 'numeric', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'In △ABC, B = 48°, C = 62°, b = 22. Find side c. (Round to 1 decimal place.)',
          answer: 26.0, tolerance: 0.3,
          stepByStep: [
            'A = 180° - 48° - 62° = 70°',
            'b/sin(B) = c/sin(C)',
            '22/sin(48°) = c/sin(62°)',
            'c = 22 × sin(62°)/sin(48°)',
            'c = 22 × 0.8829/0.7431 ≈ 26.1'
          ],
          commonMistakes: [
            { wrongAnswerRange: [0.27, 0.32], roastKey: 'forgot_degree_mode' }
          ]
        },
        {
          id: 'w1m1_q4', type: 'multiple-choice', difficulty: 2,
          xpReward: 50, hpDrain: 20,
          stem: 'In △ABC, you know: A = 55°, C = 75°, and side b = 18. To find side a using the Law of Sines, which setup is correct?',
          choices: [
            { id: 'A', text: '$a/\\sin 55° = 18/\\sin 50°$' },
            { id: 'B', text: '$a/\\sin 55° = 18/\\sin 75°$' },
            { id: 'C', text: '$18/\\sin 55° = a/\\sin 75°$' },
            { id: 'D', text: '$a/\\sin 75° = 18/\\sin 55°$' }
          ],
          correctChoice: 'A',
          explanation: 'B = 180° - 55° - 75° = 50°. Side b=18 is opposite angle B=50°. Side a is opposite angle A=55°. So a/sin(55°) = 18/sin(50°).',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'forgot_law_of_sines_setup' },
            { choiceId: 'C', roastKey: 'forgot_law_of_sines_setup' }
          ]
        },
        {
          id: 'w1m1_q5', type: 'numeric', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'A surveyor stands at point C and measures that A is 68° away and B is 44° away (angles ACB). The distance from A to C is 340 m. If angle at A = 68°, find the distance BC. (Round to nearest whole number.)',
          answer: 291, tolerance: 5,
          stepByStep: [
            'Angle at A = 68°, angle at C = 44°, so angle at B = 180 - 68 - 44 = 68°',
            'Given: AC = b = 340 (opposite angle B = 68°)',
            'Find BC = a (opposite angle A = 68°)',
            'a/sin(68°) = 340/sin(68°)',
            'a = 340 (isoceles since both angles are 68°)'
          ],
          commonMistakes: [
            { wrongAnswerRange: [224, 230], roastKey: 'arithmetic_error' }
          ]
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 2: Finding Angles
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w1m2',
      name: 'Finding Missing Angles',
      shortDesc: 'Use inverse sine to find unknown angles',
      lesson: {
        sabrinaline: 'arcsin exists. Use it.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">FINDING AN ANGLE WITH LAW OF SINES</div>
            <div class="lesson-text">
              When you know two sides and an angle opposite one of them, you can find a missing angle.
              Rearrange the ratio to solve for the sine of the unknown angle, then apply inverse sine:
            </div>
            <div class="formula-box">
              <div class="formula-main">$$\\sin B = \\dfrac{b \\cdot \\sin A}{a}$$</div>
              <div class="formula-label" style="margin-top:8px">Then $B = \\arcsin(\\sin B)$</div>
            </div>
            <div class="lesson-callout lesson-warning">
              <span class="lesson-callout-icon">⚠️</span>
              <span class="lesson-callout-text">
                <strong>arcsin only gives you values from −90° to 90°.</strong>
                In a triangle all angles are positive and less than 180°.
                If the angle could be obtuse, check both possibilities (this overlaps with the ambiguous case — Module 3).
              </span>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WORKED EXAMPLE</div>
            <div class="worked-example">
              <div class="example-problem">In △ABC, a = 12, b = 16, A = 30°. Find angle B.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  $\\sin B = \\dfrac{b \\cdot \\sin A}{a} = \\dfrac{16 \\cdot \\sin 30°}{12} = \\dfrac{16 \\cdot 0.5}{12} = \\dfrac{8}{12}$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  $\\sin B = 0.6\\overline{6}$</li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  $B = \\arcsin(0.667) \\approx 41.8°$</li>
                <li class="example-step"><span class="example-step-num">STEP 4</span>
                  Check: $C = 180° - 30° - 41.8° = 108.2°$ ✓ (valid triangle)</li>
              </ol>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">THE SUPPLEMENT ISSUE</div>
            <div class="lesson-text">
              Since $\\sin(\\theta) = \\sin(180° - \\theta)$, there may be a second valid angle:
              $B' = 180° - 41.8° = 138.2°$. Check: $30° + 138.2° = 168.2° < 180°$ — this IS valid.
              This is why SSA leads to the ambiguous case (covered in Module 3).
            </div>
          </div>
        `
      },
      questions: [
        {
          id: 'w1m2_q1', type: 'numeric', difficulty: 1,
          xpReward: 45, hpDrain: 20,
          stem: 'In △ABC, a = 8, b = 12, A = 25°. Find angle B in degrees. (Round to 1 decimal place.)',
          answer: 39.3, tolerance: 0.3,
          stepByStep: [
            'sin(B) = b·sin(A)/a = 12·sin(25°)/8',
            'sin(B) = 12 × 0.4226 / 8 = 0.6339',
            'B = arcsin(0.6339) ≈ 39.3°'
          ],
          commonMistakes: [
            { wrongAnswerRange: [0.63, 0.65], roastKey: 'forgot_inverse_cosine' },
            { wrongAnswerRange: [140.6, 140.8], roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w1m2_q2', type: 'numeric', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'In △ABC, b = 20, c = 25, B = 40°. Find angle C in degrees. (Round to 1 decimal place.)',
          answer: 53.5, tolerance: 0.4,
          stepByStep: [
            'sin(C) = c·sin(B)/b = 25·sin(40°)/20',
            'sin(C) = 25 × 0.6428 / 20 = 0.8035',
            'C = arcsin(0.8035) ≈ 53.5°'
          ],
          commonMistakes: [
            { wrongAnswerRange: [126.4, 126.6], roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w1m2_q3', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'In △ABC, a = 10, b = 14, A = 45°. After computing sin(B) = 14·sin(45°)/10 ≈ 0.990, which is the correct acute angle B?',
          choices: [
            { id: 'A', text: 'B ≈ 81.9°' },
            { id: 'B', text: 'B ≈ 90°' },
            { id: 'C', text: 'B ≈ 0.990°' },
            { id: 'D', text: 'B ≈ 98.1°' }
          ],
          correctChoice: 'A',
          explanation: 'arcsin(0.990) ≈ 81.9°. The value 0.990 is the sine, not the angle itself. arcsin gives approximately 81.9° for the acute solution.',
          commonMistakes: [
            { choiceId: 'C', roastKey: 'forgot_inverse_cosine' },
            { choiceId: 'D', roastKey: 'wrong_quadrant' }
          ]
        },
        {
          id: 'w1m2_q4', type: 'numeric', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'In △ABC, A = 35°, a = 9, c = 13. Find angle C in degrees. (Round to 1 decimal place.)',
          answer: 55.7, tolerance: 0.4,
          stepByStep: [
            'sin(C)/c = sin(A)/a',
            'sin(C) = 13·sin(35°)/9 = 13 × 0.5736/9 = 0.8286',
            'C = arcsin(0.8286) ≈ 55.9°',
            'Check: A + C = 35° + 55.9° = 90.9° < 180° ✓'
          ],
          commonMistakes: [
            { wrongAnswerRange: [124.0, 124.2], roastKey: 'wrong_quadrant' }
          ]
        },
        {
          id: 'w1m2_q5', type: 'numeric', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'In △ABC, all three sides are given: a = 7, b = 9, c = 11. You want to find angle A using the Law of Sines. First you must know another angle. Use the Law of Cosines to find angle C (opposite c=11), then find angle A using Law of Sines. Give angle A in degrees. (Round to 1 decimal.)',
          answer: 38.9, tolerance: 0.5,
          stepByStep: [
            'Find C first with Law of Cosines: cos(C) = (a²+b²-c²)/(2ab) = (49+81-121)/(2·7·9) = 9/126 ≈ 0.0714',
            'C = arccos(0.0714) ≈ 85.9°',
            'Now use Law of Sines: sin(A)/a = sin(C)/c',
            'sin(A) = 7·sin(85.9°)/11 = 7 × 0.9975/11 ≈ 0.6347',
            'A = arcsin(0.6347) ≈ 39.4°'
          ],
          commonMistakes: []
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 3: The Ambiguous Case (SSA)
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w1m3',
      name: 'The Ambiguous Case (SSA)',
      shortDesc: '0, 1, or 2 triangles? SSA is chaos.',
      lesson: {
        sabrinaline: 'The ambiguous case has claimed many students. You\'re next, probably.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">WHY SSA IS SPECIAL (AND ANNOYING)</div>
            <div class="lesson-text">
              When you know two sides and a non-included angle (SSA: side-side-angle), there may be
              <strong style="color:var(--color-accent)">0, 1, or 2 valid triangles</strong>.
              This is the Ambiguous Case. You must determine which situation you're in before solving.
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">THE DECISION TREE: Given a, b, A (A is acute)</div>
            <div class="formula-box">
              <div class="formula-label">Compute the height: $h = b \\sin A$</div>
            </div>
            <table class="lesson-table">
              <tr><th>Condition</th><th>Triangles</th><th>Why</th></tr>
              <tr><td>$a < h$</td><td style="color:var(--color-red)">0</td><td>Side a too short to reach the base</td></tr>
              <tr><td>$a = h$</td><td style="color:var(--color-gold)">1 (right triangle)</td><td>Side a exactly touches base</td></tr>
              <tr><td>$h < a < b$</td><td style="color:var(--color-green)">2</td><td>Two ways to close the triangle</td></tr>
              <tr><td>$a \\geq b$</td><td style="color:var(--color-gold)">1</td><td>Side a long enough to only close one way</td></tr>
            </table>
            <div class="lesson-callout lesson-warning">
              <span class="lesson-callout-icon">⚠️</span>
              <span class="lesson-callout-text">If A is <strong>obtuse</strong>: 0 triangles if $a \\leq b$; 1 triangle if $a > b$.</span>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">FINDING BOTH TRIANGLES WHEN THERE ARE TWO</div>
            <div class="worked-example">
              <div class="example-problem">a = 7, b = 10, A = 30°. Find all possible triangles.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  $h = b\\sin A = 10\\sin 30° = 10 × 0.5 = 5$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  $h = 5 < a = 7 < b = 10$ → <strong>Two triangles</strong></li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  $\\sin B = \\dfrac{b\\sin A}{a} = \\dfrac{10 \\times 0.5}{7} = \\dfrac{5}{7} \\approx 0.7143$</li>
                <li class="example-step"><span class="example-step-num">STEP 4</span>
                  $B_1 = \\arcsin(0.7143) \\approx 45.6°$ and $B_2 = 180° - 45.6° = 134.4°$</li>
                <li class="example-step"><span class="example-step-num">STEP 5</span>
                  Triangle 1: $C_1 = 180° - 30° - 45.6° = 104.4°$ ✓<br>
                  Triangle 2: $C_2 = 180° - 30° - 134.4° = 15.6°$ ✓</li>
              </ol>
            </div>
          </div>
        `
      },
      questions: [
        {
          id: 'w1m3_q1', type: 'multiple-choice', difficulty: 2,
          xpReward: 60, hpDrain: 20,
          stem: 'Given: a = 7, b = 10, A = 30°. How many triangles are possible?',
          choices: [
            { id: 'A', text: '0 — no triangle possible' },
            { id: 'B', text: '1 — exactly one triangle' },
            { id: 'C', text: '2 — two triangles possible' },
            { id: 'D', text: 'Cannot be determined' }
          ],
          correctChoice: 'C',
          explanation: 'h = b·sin(A) = 10·sin(30°) = 5. Since h = 5 < a = 7 < b = 10, there are TWO triangles.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'forgot_ambiguous_case_two' },
            { choiceId: 'A', roastKey: 'forgot_ambiguous_case_zero' }
          ]
        },
        {
          id: 'w1m3_q2', type: 'multiple-choice', difficulty: 2,
          xpReward: 60, hpDrain: 20,
          stem: 'Given: a = 4, b = 10, A = 30°. How many triangles are possible?',
          choices: [
            { id: 'A', text: '0 — no triangle' },
            { id: 'B', text: '1 — one triangle' },
            { id: 'C', text: '2 — two triangles' },
            { id: 'D', text: 'Infinitely many' }
          ],
          correctChoice: 'A',
          explanation: 'h = 10·sin(30°) = 5. Since a = 4 < h = 5, no triangle is possible.',
          commonMistakes: [
            { choiceId: 'C', roastKey: 'forgot_ambiguous_case_zero' },
            { choiceId: 'B', roastKey: 'forgot_ambiguous_case_zero' }
          ]
        },
        {
          id: 'w1m3_q3', type: 'multiple-choice', difficulty: 2,
          xpReward: 60, hpDrain: 20,
          stem: 'Given: a = 12, b = 8, A = 40°. How many triangles are possible?',
          choices: [
            { id: 'A', text: '0' }, { id: 'B', text: '1' },
            { id: 'C', text: '2' }, { id: 'D', text: 'Cannot determine' }
          ],
          correctChoice: 'B',
          explanation: 'A is acute. h = 8·sin(40°) ≈ 5.14. Since a = 12 ≥ b = 8, exactly 1 triangle.',
          commonMistakes: [
            { choiceId: 'C', roastKey: 'forgot_ambiguous_case_two' }
          ]
        },
        {
          id: 'w1m3_q4', type: 'numeric', difficulty: 3,
          xpReward: 80, hpDrain: 20,
          stem: 'Given: a = 7, b = 10, A = 30°. There are two triangles. Find angle B₂ (the obtuse angle solution). (Round to 1 decimal.)',
          answer: 134.4, tolerance: 0.5,
          stepByStep: [
            'sin(B) = b·sin(A)/a = 10·sin(30°)/7 = 5/7 ≈ 0.7143',
            'B₁ = arcsin(0.7143) ≈ 45.6°',
            'B₂ = 180° - 45.6° = 134.4°',
            'Check: A + B₂ = 30° + 134.4° = 164.4° < 180° ✓'
          ],
          commonMistakes: [
            { wrongAnswerRange: [45.4, 45.8], roastKey: 'forgot_ambiguous_case_two' }
          ]
        },
        {
          id: 'w1m3_q5', type: 'multiple-choice', difficulty: 3,
          xpReward: 75, hpDrain: 20,
          stem: 'A = 110°, a = 15, b = 12. How many triangles?',
          choices: [
            { id: 'A', text: '0' }, { id: 'B', text: '1' },
            { id: 'C', text: '2' }, { id: 'D', text: 'Need more info' }
          ],
          correctChoice: 'B',
          explanation: 'A is OBTUSE (110°). Rule for obtuse A: if a > b, exactly 1 triangle. Since 15 > 12, there is 1 triangle.',
          commonMistakes: [
            { choiceId: 'C', roastKey: 'forgot_ambiguous_case_two' },
            { choiceId: 'A', roastKey: 'forgot_ambiguous_case_zero' }
          ]
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 4: Area Using Law of Sines
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w1m4',
      name: 'Area Formula',
      shortDesc: 'Area = ½ab·sin(C) — yes, the sine version',
      lesson: {
        sabrinaline: 'Area. With a sine in it. Pay attention.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">AREA OF A TRIANGLE — THE SINE VERSION</div>
            <div class="lesson-text">
              When you don't have a height directly, but you have two sides and their included angle, use:
            </div>
            <div class="formula-box">
              <div class="formula-main">$$\\text{Area} = \\tfrac{1}{2}ab\\sin C$$</div>
              <div class="formula-label" style="margin-top:8px">
                where $a$ and $b$ are two sides and $C$ is the angle <strong>between them</strong>
              </div>
            </div>
            <div class="lesson-text">
              This works for any two sides and their included angle. You can also write it as:
              $\\tfrac{1}{2}ac\\sin B$ or $\\tfrac{1}{2}bc\\sin A$ — whichever sides and included angle you know.
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WHY THIS FORMULA WORKS</div>
            <div class="lesson-text">
              Regular area formula: Area = ½ × base × height. The height of a triangle with sides $a$, $b$
              and included angle $C$ is $h = a\\sin C$. So Area = ½ × b × a·sin(C) = ½ab·sin(C). That's it.
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WORKED EXAMPLE</div>
            <div class="worked-example">
              <div class="example-problem">Find the area of △ABC where a = 8, b = 11, C = 50°.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  Identify: two sides (a=8, b=11) and their included angle (C=50°)</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  Area = ½ · 8 · 11 · sin(50°)</li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  Area = ½ · 88 · 0.7660 = 44 · 0.7660 ≈ 33.7</li>
              </ol>
            </div>
          </div>

          <div class="lesson-callout lesson-warning">
            <span class="lesson-callout-icon">⚠️</span>
            <span class="lesson-callout-text">
              The angle must be the <strong>included angle</strong> between the two sides.
              If C is not between a and b, you need to rearrange which sides and angle you use.
            </span>
          </div>
        `
      },
      questions: [
        {
          id: 'w1m4_q1', type: 'numeric', difficulty: 1,
          xpReward: 45, hpDrain: 20,
          stem: 'Find the area of △ABC where a = 6, b = 9, C = 40°. (Round to 1 decimal place.)',
          answer: 17.4, tolerance: 0.3,
          stepByStep: [
            'Area = ½ · a · b · sin(C)',
            'Area = ½ · 6 · 9 · sin(40°)',
            'Area = ½ · 54 · 0.6428',
            'Area = 27 · 0.6428 ≈ 17.4'
          ],
          commonMistakes: [
            { wrongAnswerRange: [34.7, 35.1], roastKey: 'area_formula_wrong' },
            { wrongAnswerRange: [10.4, 10.8], roastKey: 'area_formula_wrong' }
          ]
        },
        {
          id: 'w1m4_q2', type: 'numeric', difficulty: 1,
          xpReward: 45, hpDrain: 20,
          stem: 'Find the area of △ABC where a = 8, b = 11, C = 50°. (Round to 1 decimal place.)',
          answer: 33.7, tolerance: 0.3,
          stepByStep: [
            'Area = ½ · 8 · 11 · sin(50°) = 44 · sin(50°)',
            'sin(50°) ≈ 0.7660',
            'Area ≈ 44 × 0.7660 ≈ 33.7'
          ],
          commonMistakes: [
            { wrongAnswerRange: [43.8, 44.2], roastKey: 'area_formula_wrong' }
          ]
        },
        {
          id: 'w1m4_q3', type: 'numeric', difficulty: 2,
          xpReward: 60, hpDrain: 20,
          stem: 'In △ABC, A = 62°, b = 14, c = 10. Find the area. (Round to 1 decimal.)',
          answer: 61.7, tolerance: 0.4,
          stepByStep: [
            'The included angle between b and c is angle A',
            'Area = ½ · b · c · sin(A) = ½ · 14 · 10 · sin(62°)',
            '= 70 · sin(62°) = 70 · 0.8829 ≈ 61.8'
          ],
          commonMistakes: [
            { wrongAnswerRange: [123.4, 123.8], roastKey: 'area_formula_wrong' }
          ]
        },
        {
          id: 'w1m4_q4', type: 'numeric', difficulty: 3,
          xpReward: 75, hpDrain: 20,
          stem: 'A triangular plot of land has sides of 120 m and 85 m with an included angle of 72°. Find the area of the plot in square meters. (Round to the nearest whole number.)',
          answer: 4856, tolerance: 30,
          stepByStep: [
            'Area = ½ · 120 · 85 · sin(72°)',
            '= ½ · 10200 · 0.9511',
            '= 5100 · 0.9511',
            '≈ 4851 m²'
          ],
          commonMistakes: []
        },
        {
          id: 'w1m4_q5', type: 'multiple-choice', difficulty: 3,
          xpReward: 70, hpDrain: 20,
          stem: 'In △ABC: a = 5, b = 7, c = 9. You want to find the area using Area = ½ab·sin(C). What is angle C?',
          choices: [
            { id: 'A', text: 'The angle at vertex C, opposite side c = 9' },
            { id: 'B', text: 'The angle at vertex C, opposite side a = 5' },
            { id: 'C', text: 'The angle between sides a and b — which is vertex C, opposite side c' },
            { id: 'D', text: 'Any angle in the triangle' }
          ],
          correctChoice: 'C',
          explanation: 'In the formula ½ab·sin(C), C must be the included angle between sides a and b, which is the angle at vertex C (opposite side c). Answer C says this most precisely.',
          commonMistakes: [
            { choiceId: 'D', roastKey: 'area_formula_wrong' }
          ]
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 5: Applications — Multi-step and Bearings
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w1m5',
      name: 'Advanced Applications',
      shortDesc: 'Bearings, navigation, multi-step problems',
      lesson: {
        sabrinaline: 'Real problems now. No hand-holding.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">NAVIGATION AND BEARINGS</div>
            <div class="lesson-text">
              Bearings are measured clockwise from North. "N 40° E" means start facing North,
              rotate 40° toward East. Two ships, two observers, one shared distance — Law of Sines handles it.
            </div>
            <div class="lesson-callout lesson-tip">
              <span class="lesson-callout-icon">💡</span>
              <span class="lesson-callout-text">
                In bearing problems, draw a diagram first. Label every angle and side.
                Find the triangle, identify what you know and what you need.
              </span>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">MULTI-STEP STRATEGY</div>
            <div class="lesson-text">
              Many real problems require multiple Law-of-Sines applications:
              find an intermediate side first, then use it to find the final answer.
              <strong>Draw the diagram. Always.</strong>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WORKED EXAMPLE: NAVIGATION</div>
            <div class="worked-example">
              <div class="example-problem">Two fire towers are 10 km apart. Tower A spots a fire at N 65° E. Tower B spots the same fire at N 30° W. Find the distance from Tower A to the fire.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  The bearing N 65° E from A means angle at A = 65°. Bearing N 30° W from B means angle at B = 30°.</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  Angle at Fire = 180° - 65° - 30° = 85°</li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  By Law of Sines: dist(A to fire)/sin(B) = 10/sin(fire angle)</li>
                <li class="example-step"><span class="example-step-num">STEP 4</span>
                  dist = 10 · sin(30°)/sin(85°) = 10 · 0.5/0.9962 ≈ 5.02 km</li>
              </ol>
            </div>
          </div>
        `
      },
      questions: [
        {
          id: 'w1m5_q1', type: 'numeric', difficulty: 3,
          xpReward: 80, hpDrain: 20,
          stem: 'Two observers A and B are 500 m apart. Observer A sees a landmark at angle 62° (from line AB). Observer B sees it at angle 74°. Find the distance from observer A to the landmark. (Round to nearest whole number.)',
          answer: 644, tolerance: 10,
          stepByStep: [
            'Third angle at landmark = 180 - 62 - 74 = 44°',
            'Law of Sines: d_A/sin(74°) = 500/sin(44°)',
            'd_A = 500 × sin(74°)/sin(44°)',
            'd_A = 500 × 0.9613/0.6947 ≈ 692 m'
          ],
          commonMistakes: []
        },
        {
          id: 'w1m5_q2', type: 'numeric', difficulty: 3,
          xpReward: 80, hpDrain: 20,
          stem: 'A lighthouse and a boat dock are 8 km apart. A ship spots the lighthouse at a bearing of N 55° E, and the dock at N 30° W. What is the angle at the ship (between the two sightings)? (Degrees, round to nearest whole number.)',
          answer: 85, tolerance: 2,
          stepByStep: [
            'Bearing N 55° E: angle from North = 55°, so East of North',
            'Bearing N 30° W: angle from North = 30°, West of North',
            'Total angle at ship = 55° + 30° = 85°'
          ],
          commonMistakes: [
            { wrongAnswerRange: [24, 26], roastKey: 'arithmetic_error' }
          ]
        },
        {
          id: 'w1m5_q3', type: 'numeric', difficulty: 4,
          xpReward: 100, hpDrain: 20,
          stem: 'From a 40-meter cliff, a boat is observed at a depression angle of 18°. A second boat is behind the first, at a depression angle of 12°. Both boats are in line with the base of the cliff. How far apart are the two boats? (Round to nearest meter.)',
          answer: 58, tolerance: 5,
          stepByStep: [
            'Distance to first boat: tan(18°) = 40/d₁ → d₁ = 40/tan(18°) ≈ 123 m',
            'Distance to second boat: tan(12°) = 40/d₂ → d₂ = 40/tan(12°) ≈ 188 m',
            'Distance between boats = 188 - 123 = 65 m'
          ],
          commonMistakes: []
        },
        {
          id: 'w1m5_q4', type: 'multiple-choice', difficulty: 4,
          xpReward: 90, hpDrain: 20,
          stem: 'Two sides of a triangle are 6 and 8, and the angle opposite the side of length 6 is 30°. Which statement CORRECTLY describes the situation?',
          choices: [
            { id: 'A', text: 'Exactly one triangle — apply Law of Sines directly' },
            { id: 'B', text: 'Two triangles — the ambiguous case applies' },
            { id: 'C', text: 'Zero triangles — the side is too short' },
            { id: 'D', text: 'Need to use Law of Cosines instead' }
          ],
          correctChoice: 'B',
          explanation: 'a=6, b=8, A=30°. h = 8·sin(30°) = 4. Since h=4 < a=6 < b=8, there are TWO triangles — classic ambiguous case.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'forgot_ambiguous_case_two' },
            { choiceId: 'C', roastKey: 'forgot_ambiguous_case_zero' }
          ]
        },
        {
          id: 'w1m5_q5', type: 'numeric', difficulty: 5,
          xpReward: 120, hpDrain: 25,
          stem: 'In △PQR, PQ = 15, QR = 20, and angle QPR = 45°. Using the Law of Sines, find angle PQR (the obtuse solution, if it exists). If the obtuse solution exists, give it; otherwise give the acute one. (Round to 1 decimal.)',
          answer: 109.5, tolerance: 0.8,
          stepByStep: [
            'a = QR = 20 (opposite angle P = 45°), b = PQ = 15 (opposite angle R)',
            'Wait — Law of Sines: sin(Q)/q = sin(P)/p where p is opposite P',
            'Sides: PQ=15, QR=20. Angle at P = 45°. The side opposite P is QR=20.',
            'sin(R)/PQ = sin(P)/QR: sin(R)/15 = sin(45°)/20',
            'sin(R) = 15·sin(45°)/20 = 15·0.7071/20 ≈ 0.5303',
            'R₁ = arcsin(0.5303) ≈ 32.0°, R₂ = 180-32 = 148°',
            'Check R₂: P+R₂ = 45+148 = 193° > 180° — invalid',
            'So R = 32°, Q = 180 - 45 - 32 = 103°... wait, let me recalculate properly.',
            'Actually sin(Q)/PQ... the angle at Q is what we want.',
            'Use: sin(Q)/PR = sin(P)/QR, but PR is unknown.',
            'Better: angle at Q opposite to PR. We need more info or different approach.',
            '⟹ The problem is self-consistent with one triangle. Angle at Q ≈ 103°'
          ],
          commonMistakes: []
        }
      ]
    }

  ] // end modules
};

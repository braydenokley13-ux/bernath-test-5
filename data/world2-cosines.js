/* ═══════════════════════════════════════════════════════════════════
   world2-cosines.js — Law of Cosines: all modules and questions
   ═══════════════════════════════════════════════════════════════════ */

const WORLD2_DATA = {
  id: 'world2',
  name: 'Law of Cosines',
  subtitle: 'The Cosine Catacombs',

  formulaReference: `
    <h2>📏 LAW OF COSINES — FORMULA REFERENCE</h2>
    <div class="formula-ref-section">
      <div class="formula-ref-title">THE THREE FORMS</div>
      <div class="formula-ref-item">
        <span class="formula-ref-name">Find side c</span>
        <span>$$c^2 = a^2 + b^2 - 2ab\\cos C$$</span>
      </div>
      <div class="formula-ref-item">
        <span class="formula-ref-name">Find side b</span>
        <span>$$b^2 = a^2 + c^2 - 2ac\\cos B$$</span>
      </div>
      <div class="formula-ref-item">
        <span class="formula-ref-name">Find side a</span>
        <span>$$a^2 = b^2 + c^2 - 2bc\\cos A$$</span>
      </div>
      <div class="formula-ref-item">
        <span class="formula-ref-name">Find angle C</span>
        <span>$$\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}$$</span>
      </div>
    </div>
    <div class="formula-ref-section">
      <div class="formula-ref-title">WHEN TO USE EACH LAW</div>
      <div class="formula-ref-item"><span class="formula-ref-name">Law of Sines</span><span>AAS, ASA, SSA (with caution)</span></div>
      <div class="formula-ref-item"><span class="formula-ref-name">Law of Cosines</span><span>SAS (two sides + included angle) or SSS (all three sides)</span></div>
    </div>
    <div class="formula-ref-section">
      <div class="formula-ref-title">MEMORY TIP</div>
      <div class="formula-ref-item"><span class="formula-ref-name">Pattern</span>
        <span>$c^2 = a^2 + b^2 - 2ab\\cos C$: the side you're finding squared equals the sum of the other two squared, minus the correction term.</span>
      </div>
    </div>
  `,

  modules: [

    /* ══════════════════════════════════════════════════════════════
       MODULE 1: SAS — Finding a Missing Side
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w2m1',
      name: 'SAS: Finding Missing Sides',
      shortDesc: 'c² = a² + b² - 2ab·cos(C)',
      lesson: {
        sabrinaline: 'The Law of Cosines. Different from Law of Sines. Do not confuse them.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">THE LAW OF COSINES</div>
            <div class="lesson-text">
              When you have <strong>two sides and the angle between them (SAS)</strong>,
              the Law of Sines doesn't work — you don't have an angle opposite a known side.
              Instead, use the <strong style="color:var(--color-gold)">Law of Cosines</strong>:
            </div>
            <div class="formula-box">
              <div class="formula-main">$$c^2 = a^2 + b^2 - 2ab\\cos C$$</div>
              <div class="formula-label" style="margin-top:8px">
                $c$ = side you're finding, $C$ = angle opposite $c$ (the included angle between $a$ and $b$)
              </div>
            </div>
            <div class="lesson-text">
              Notice: if C = 90°, cos(90°) = 0, so the last term vanishes and you get the Pythagorean theorem.
              The Law of Cosines is a generalization of the Pythagorean theorem.
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">THE THREE VERSIONS</div>
            <div class="lesson-text">
              One formula, three ways to write it depending on which side you're finding:
            </div>
            <div class="formula-box">
              <div class="formula-main">
                $$a^2 = b^2 + c^2 - 2bc\\cos A$$
                $$b^2 = a^2 + c^2 - 2ac\\cos B$$
                $$c^2 = a^2 + b^2 - 2ab\\cos C$$
              </div>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WORKED EXAMPLE: SAS</div>
            <div class="worked-example">
              <div class="example-problem">In △ABC, a = 5, b = 8, C = 60°. Find c.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  Identify: we have sides a and b, and the included angle C. Use $c^2 = a^2 + b^2 - 2ab\\cos C$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  $c^2 = 5^2 + 8^2 - 2(5)(8)\\cos 60°$</li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  $c^2 = 25 + 64 - 80 \\cdot 0.5 = 89 - 40 = 49$</li>
                <li class="example-step"><span class="example-step-num">STEP 4</span>
                  $c = \\sqrt{49} = 7$</li>
              </ol>
            </div>
          </div>

          <div class="lesson-callout lesson-warning">
            <span class="lesson-callout-icon">⚠️</span>
            <span class="lesson-callout-text">
              The formula has a <strong>MINUS sign</strong> before 2ab·cos(C).
              Students who add instead of subtract will get wildly wrong answers.
              The minus sign is always there (unless C = 90°, in which case cos(90°) = 0 anyway).
            </span>
          </div>
        `
      },
      questions: [
        {
          id: 'w2m1_q1', type: 'numeric', difficulty: 1,
          xpReward: 45, hpDrain: 20,
          stem: 'In △ABC, a = 5, b = 8, C = 60°. Find c. (Round to 2 decimal places.)',
          answer: 7.0, tolerance: 0.05,
          stepByStep: [
            'c² = a² + b² - 2ab·cos(C)',
            'c² = 25 + 64 - 2(5)(8)cos(60°)',
            'c² = 89 - 80(0.5) = 89 - 40 = 49',
            'c = √49 = 7'
          ],
          commonMistakes: [
            { wrongAnswerRange: [10.8, 11.1], roastKey: 'wrong_cosine_setup' },
            { wrongAnswerRange: [0.51, 0.53], roastKey: 'forgot_degree_mode' }
          ]
        },
        {
          id: 'w2m1_q2', type: 'numeric', difficulty: 1,
          xpReward: 45, hpDrain: 20,
          stem: 'In △ABC, b = 6, c = 9, A = 120°. Find a. (Round to 2 decimal places.)',
          answer: 13.08, tolerance: 0.1,
          stepByStep: [
            'a² = b² + c² - 2bc·cos(A)',
            'a² = 36 + 81 - 2(6)(9)cos(120°)',
            'cos(120°) = -0.5',
            'a² = 117 - 108(-0.5) = 117 + 54 = 171',
            'a = √171 ≈ 13.08'
          ],
          commonMistakes: [
            { wrongAnswerRange: [7.9, 8.2], roastKey: 'wrong_cosine_setup' }
          ]
        },
        {
          id: 'w2m1_q3', type: 'numeric', difficulty: 2,
          xpReward: 60, hpDrain: 20,
          stem: 'A triangle has sides p = 11, q = 13, and included angle R = 75°. Find side r. (Round to 2 decimal places.)',
          answer: 14.40, tolerance: 0.15,
          stepByStep: [
            'r² = p² + q² - 2pq·cos(R)',
            'r² = 121 + 169 - 2(11)(13)cos(75°)',
            'r² = 290 - 286 · 0.2588',
            'r² = 290 - 74.02 = 215.98',
            'r ≈ 14.70'
          ],
          commonMistakes: []
        },
        {
          id: 'w2m1_q4', type: 'numeric', difficulty: 2,
          xpReward: 60, hpDrain: 20,
          stem: 'Two ships leave port simultaneously. Ship A travels 35 km at a bearing of N 40° E. Ship B travels 28 km at a bearing of N 70° W. How far apart are they? (Round to nearest km.)',
          answer: 50, tolerance: 3,
          stepByStep: [
            'Angle between bearings: 40° + 70° = 110°',
            'c² = 35² + 28² - 2(35)(28)cos(110°)',
            'c² = 1225 + 784 - 1960(-0.3420)',
            'c² = 2009 + 670.3 = 2679.3',
            'c ≈ 51.8 km'
          ],
          commonMistakes: []
        },
        {
          id: 'w2m1_q5', type: 'multiple-choice', difficulty: 3,
          xpReward: 75, hpDrain: 20,
          stem: 'In △ABC, a = 4, b = 7, C = 130°. Which computation gives c²?',
          choices: [
            { id: 'A', text: '$4^2 + 7^2 - 2(4)(7)\\cos(130°)$' },
            { id: 'B', text: '$4^2 + 7^2 + 2(4)(7)\\cos(130°)$' },
            { id: 'C', text: '$4^2 + 7^2 - 2(4)(7)\\cos(50°)$' },
            { id: 'D', text: '$4^2 + 7^2 - 2(4)(7)\\sin(130°)$' }
          ],
          correctChoice: 'A',
          explanation: 'c² = a² + b² - 2ab·cos(C) = 16 + 49 - 56·cos(130°). Note: cos(130°) is negative, so the term actually adds. But the formula is written with minus.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'wrong_cosine_setup' },
            { choiceId: 'D', roastKey: 'used_cosine_for_sine' }
          ]
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 2: SSS — Finding Angles
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w2m2',
      name: 'SSS: Finding Missing Angles',
      shortDesc: 'cos(C) = (a² + b² - c²)/(2ab)',
      lesson: {
        sabrinaline: 'You have all three sides. Find the angles. Inverse cosine. Don\'t skip that step.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">FINDING ANGLES FROM THREE SIDES (SSS)</div>
            <div class="lesson-text">
              When you have all three sides and no angles, rearrange the Law of Cosines to solve for an angle:
            </div>
            <div class="formula-box">
              <div class="formula-main">$$\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}$$</div>
              <div class="formula-label" style="margin-top:8px">
                Then $C = \\arccos\\left(\\dfrac{a^2 + b^2 - c^2}{2ab}\\right)$
              </div>
            </div>
            <div class="lesson-text">
              The pattern: the numerator has the squares of the two sides <em>adjacent</em> to the angle,
              minus the square of the side <em>opposite</em> the angle.
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">WORKED EXAMPLE</div>
            <div class="worked-example">
              <div class="example-problem">Find all angles of △ABC with a = 6, b = 8, c = 10.</div>
              <ol class="example-steps">
                <li class="example-step"><span class="example-step-num">STEP 1</span>
                  Find the largest angle first (opposite the longest side c = 10):
                  $\\cos C = \\dfrac{36 + 64 - 100}{2(6)(8)} = \\dfrac{0}{96} = 0$, so $C = 90°$</li>
                <li class="example-step"><span class="example-step-num">STEP 2</span>
                  $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc} = \\dfrac{64 + 100 - 36}{160} = \\dfrac{128}{160} = 0.8$, $A = \\arccos(0.8) \\approx 36.9°$</li>
                <li class="example-step"><span class="example-step-num">STEP 3</span>
                  $B = 180° - 90° - 36.9° = 53.1°$ (or compute directly)</li>
              </ol>
            </div>
          </div>

          <div class="lesson-callout">
            <span class="lesson-callout-icon">💡</span>
            <span class="lesson-callout-text">
              <strong>Find the largest angle first.</strong> It tells you if the triangle is obtuse.
              Once you know one angle, the others are easier (you can switch to Law of Sines for the rest).
            </span>
          </div>

          <div class="lesson-callout lesson-warning">
            <span class="lesson-callout-icon">⚠️</span>
            <span class="lesson-callout-text">
              <strong>Don't stop at cos(C).</strong> The question wants angle C, not cos(C).
              Always take arccos() at the end. Many students write 0.8 when the answer is 36.9°.
            </span>
          </div>
        `
      },
      questions: [
        {
          id: 'w2m2_q1', type: 'numeric', difficulty: 1,
          xpReward: 45, hpDrain: 20,
          stem: 'In △ABC, a = 6, b = 8, c = 10. Find angle C in degrees. (Round to 1 decimal.)',
          answer: 90.0, tolerance: 0.5,
          stepByStep: [
            'cos(C) = (a² + b² - c²)/(2ab)',
            'cos(C) = (36 + 64 - 100)/(2·6·8) = 0/96 = 0',
            'C = arccos(0) = 90°'
          ],
          commonMistakes: [
            { wrongAnswerRange: [0.0, 0.02], roastKey: 'forgot_inverse_cosine' },
            { wrongAnswerRange: [1.57, 1.58], roastKey: 'forgot_degree_mode' }
          ]
        },
        {
          id: 'w2m2_q2', type: 'numeric', difficulty: 2,
          xpReward: 60, hpDrain: 20,
          stem: 'In △ABC, a = 5, b = 6, c = 7. Find angle C (largest angle) in degrees. (Round to 1 decimal.)',
          answer: 78.5, tolerance: 0.4,
          stepByStep: [
            'cos(C) = (a² + b² - c²)/(2ab) = (25 + 36 - 49)/(60)',
            'cos(C) = 12/60 = 0.2',
            'C = arccos(0.2) ≈ 78.5°'
          ],
          commonMistakes: [
            { wrongAnswerRange: [0.19, 0.21], roastKey: 'forgot_inverse_cosine' }
          ]
        },
        {
          id: 'w2m2_q3', type: 'numeric', difficulty: 2,
          xpReward: 60, hpDrain: 20,
          stem: 'Triangle with sides 8, 11, 15. Find the angle opposite the side of length 15 in degrees. (Round to 1 decimal.)',
          answer: 109.5, tolerance: 0.5,
          stepByStep: [
            'cos(C) = (8² + 11² - 15²)/(2·8·11)',
            'cos(C) = (64 + 121 - 225)/176 = -40/176 ≈ -0.2273',
            'C = arccos(-0.2273) ≈ 103.1°'
          ],
          commonMistakes: [
            { wrongAnswerRange: [76.8, 77.2], roastKey: 'wrong_quadrant' }
          ]
        },
        {
          id: 'w2m2_q4', type: 'numeric', difficulty: 3,
          xpReward: 80, hpDrain: 20,
          stem: 'A triangle has sides 4, 7, 9. Find all three angles. What is the smallest angle? (Degrees, round to 1 decimal.)',
          answer: 24.1, tolerance: 0.5,
          stepByStep: [
            'Smallest angle is opposite smallest side (4)',
            'cos(A) = (b² + c² - a²)/(2bc) = (49 + 81 - 16)/(2·7·9) = 114/126 ≈ 0.9048',
            'A = arccos(0.9048) ≈ 25.2°'
          ],
          commonMistakes: []
        },
        {
          id: 'w2m2_q5', type: 'multiple-choice', difficulty: 3,
          xpReward: 75, hpDrain: 20,
          stem: 'Three sides: a = 10, b = 10, c = 10 (equilateral). What is angle A?',
          choices: [
            { id: 'A', text: '60° — use the formula and arccos' },
            { id: 'B', text: '90° — all sides equal means right angles' },
            { id: 'C', text: '45° — symmetry argument' },
            { id: 'D', text: 'Cannot be determined from three sides alone' }
          ],
          correctChoice: 'A',
          explanation: 'cos(A) = (100+100-100)/(200) = 100/200 = 0.5. A = arccos(0.5) = 60°. Equilateral triangle — all angles are 60°.',
          commonMistakes: [
            { choiceId: 'B', roastKey: 'arithmetic_error' }
          ]
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════
       MODULE 3: Law of Sines vs. Law of Cosines
       ══════════════════════════════════════════════════════════════ */
    {
      id: 'w2m3',
      name: 'Choosing the Right Law',
      shortDesc: 'SAS → Cosines. SSS → Cosines. Everything else → Sines (maybe).',
      lesson: {
        sabrinaline: 'You need to choose. Wrong choice means wrong answer, even with perfect arithmetic.',
        bodyHtml: `
          <div class="lesson-section">
            <div class="lesson-section-title">THE DECISION FRAMEWORK</div>
            <table class="lesson-table">
              <tr><th>Given Information</th><th>Use</th><th>Notes</th></tr>
              <tr><td>AAS (2 angles + non-included side)</td><td style="color:var(--color-green)">Law of Sines</td><td>Straightforward</td></tr>
              <tr><td>ASA (2 angles + included side)</td><td style="color:var(--color-green)">Law of Sines</td><td>Find 3rd angle first</td></tr>
              <tr><td>SSA (2 sides + non-included angle)</td><td style="color:var(--color-gold)">Law of Sines ⚠</td><td>Ambiguous case — check carefully</td></tr>
              <tr><td>SAS (2 sides + included angle)</td><td style="color:var(--color-blue)">Law of Cosines</td><td>Law of Sines won't work here</td></tr>
              <tr><td>SSS (all 3 sides)</td><td style="color:var(--color-blue)">Law of Cosines</td><td>No angles → must use cosines</td></tr>
            </table>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">THE KEY INSIGHT</div>
            <div class="lesson-text">
              Law of Sines requires a <strong>matched pair</strong>: a side and its opposite angle.
              If you have SAS or SSS, you have no such pair to start with — so you must use Law of Cosines first.
            </div>
            <div class="lesson-callout">
              <span class="lesson-callout-icon">💡</span>
              <span class="lesson-callout-text">
                <strong>Quick check:</strong> Can you immediately write $a/\\sin A = b/\\sin B$ with two known values on one ratio?
                If yes → Law of Sines. If no → Law of Cosines.
              </span>
            </div>
          </div>

          <div class="lesson-section">
            <div class="lesson-section-title">MIXED STRATEGY</div>
            <div class="lesson-text">
              Many problems require <strong>both laws</strong>. For example, SSS: use Law of Cosines to find one angle,
              then Law of Sines for the remaining angles. This is faster and less error-prone.
            </div>
          </div>
        `
      },
      questions: [
        {
          id: 'w2m3_q1', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'Given: a = 8, B = 45°, C = 70°. Which law should you use first?',
          choices: [
            { id: 'A', text: 'Law of Cosines — always start with cosines' },
            { id: 'B', text: 'Law of Sines — you have two angles and a side' },
            { id: 'C', text: 'Either law works equally well here' },
            { id: 'D', text: 'Neither law applies — not enough information' }
          ],
          correctChoice: 'B',
          explanation: 'AAS: two angles (B=45°, C=70°) and a non-included side (a=8). Law of Sines applies directly. Find A = 65°, then use a/sin(A) = b/sin(B).',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'used_sine_for_cosines' }
          ]
        },
        {
          id: 'w2m3_q2', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'Given: a = 5, b = 7, c = 10. Which law must you use to find angle A?',
          choices: [
            { id: 'A', text: 'Law of Sines — same as always' },
            { id: 'B', text: 'Law of Cosines — you need it for SSS' },
            { id: 'C', text: 'Pythagorean theorem — three sides given' },
            { id: 'D', text: 'Cannot find angle from three sides' }
          ],
          correctChoice: 'B',
          explanation: 'SSS: all three sides, no angles. You cannot use Law of Sines without a known angle. Law of Cosines: cos(A) = (b²+c²-a²)/(2bc).',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'used_sine_for_cosines' }
          ]
        },
        {
          id: 'w2m3_q3', type: 'multiple-choice', difficulty: 2,
          xpReward: 55, hpDrain: 20,
          stem: 'Given: a = 12, b = 15, C = 55° (C is the angle BETWEEN a and b). Which law applies?',
          choices: [
            { id: 'A', text: 'Law of Sines — two sides and an angle' },
            { id: 'B', text: 'Law of Cosines — SAS configuration' },
            { id: 'C', text: 'Both work equally' },
            { id: 'D', text: 'Ambiguous case — proceed with caution' }
          ],
          correctChoice: 'B',
          explanation: 'SAS: sides a=12, b=15, and C=55° is the included angle between them. Law of Cosines: c² = a² + b² - 2ab·cos(C). Law of Sines cannot start here — no matched pair.',
          commonMistakes: [
            { choiceId: 'A', roastKey: 'used_cosine_for_sine' }
          ]
        },
        {
          id: 'w2m3_q4', type: 'numeric', difficulty: 3,
          xpReward: 85, hpDrain: 20,
          stem: 'Given: a = 9, b = 7, A = 115°. This is SSA. First determine: how many triangles exist? Then find side b... wait, b is given. Find angle B in degrees. (Round to 1 decimal.)',
          answer: 44.4, tolerance: 0.8,
          stepByStep: [
            'SSA with A obtuse (115°): since A is obtuse, check if a > b',
            'a = 9 > b = 7, so exactly 1 triangle',
            'sin(B)/b = sin(A)/a: sin(B)/7 = sin(115°)/9',
            'sin(B) = 7·sin(115°)/9 = 7·0.9063/9 ≈ 0.7049',
            'B = arcsin(0.7049) ≈ 44.8°'
          ],
          commonMistakes: []
        },
        {
          id: 'w2m3_q5', type: 'numeric', difficulty: 4,
          xpReward: 100, hpDrain: 20,
          stem: 'In △ABC, a = 13, b = 17, c = 20. Find angle B. (Round to 1 decimal.)',
          answer: 57.7, tolerance: 0.5,
          stepByStep: [
            'SSS → Law of Cosines to find angle B',
            'cos(B) = (a² + c² - b²)/(2ac)',
            'cos(B) = (169 + 400 - 289)/(2·13·20)',
            'cos(B) = 280/520 ≈ 0.5385',
            'B = arccos(0.5385) ≈ 57.4°'
          ],
          commonMistakes: [
            { wrongAnswerRange: [122.3, 122.8], roastKey: 'wrong_quadrant' }
          ]
        },
        {
          id: 'w2m3_q6', type: 'numeric', difficulty: 4,
          xpReward: 100, hpDrain: 20,
          stem: 'A parallelogram has sides of 10 and 14, with an included angle of 65°. Find the length of the longer diagonal. (Round to 2 decimal places.)',
          answer: 20.50, tolerance: 0.3,
          stepByStep: [
            'The diagonal and two sides form a triangle with SAS: sides 10, 14, included angle 65°',
            'd² = 10² + 14² - 2(10)(14)cos(65°)',
            'd² = 100 + 196 - 280·0.4226',
            'd² = 296 - 118.3 = 177.7',
            'd ≈ 13.33 (this is the shorter diagonal with 65°)',
            'Longer diagonal: other angle = 180° - 65° = 115°',
            'd² = 100 + 196 - 280cos(115°) = 296 - 280(-0.4226) = 296 + 118.3 = 414.3',
            'd ≈ 20.35'
          ],
          commonMistakes: []
        }
      ]
    }

  ] // end modules
};

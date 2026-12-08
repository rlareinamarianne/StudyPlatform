// StudyPlatform Data Module: p5 / sem1 / math -> window.STUDY_BANK.p5.sem1.math

(function (global) {
  'use strict';
  if (!global.StudyData) return;

  const FORMULA_NOTES = {
    zh: [
      {
        key: 'frac_dec',
        label: '分數與小數',
        html: `
          <div class="sp-formula-grid">
            <div class="sp-formula-card">
              <h4>1. 異分母分數加減</h4>
              <ul>
                <li>先找各分母的<strong>最小公倍數 (LCM)</strong> 通分。</li>
                <li>分子相加減，分母保持不變。</li>
                <li>結果必須<strong>約至最簡分數</strong>（分子分母同除以最大公因數 HCF）。</li>
                <li>帶分數減法若分數部分不夠減，先向整數借 1 化作假分數再減。</li>
              </ul>
            </div>
            <div class="sp-formula-card">
              <h4>2. 小數乘法與取近似值</h4>
              <ul>
                <li>小數乘小數：先當整數相乘，再數兩數共有幾位小數，從右向左點上小數點。</li>
                <li><strong>四捨五入</strong>：看保留位數的「下一位」，滿 5 進 1，不足 5 捨去。</li>
                <li>注意：題目要求保留兩位小數時，末尾的 <code>0</code>（如 <code>3.50</code>）<strong>不可省略</strong>！</li>
              </ul>
            </div>
          </div>`
      },
      {
        key: 'algebra',
        label: '代數與方程',
        html: `
          <div class="sp-formula-grid">
            <div class="sp-formula-card">
              <h4>1. 代數式寫法規則</h4>
              <ul>
                <li>數字寫在字母前面，乘號省略：<code>3 × y = 3y</code>。</li>
                <li><code>1 × x</code> 直接寫作 <code>x</code>。</li>
                <li>除法寫作分數形式：<code>a ÷ 4 = a/4</code>。</li>
              </ul>
            </div>
            <div class="sp-formula-card">
              <h4>2. 解簡易方程（天平原則）</h4>
              <ul>
                <li>等號兩邊同加、同減、同乘、同除（不為 0）同一數，等式仍成立。</li>
                <li>兩步方程（如 <code>2x + 5 = 17</code>）：先加減消去常數項，再乘除求 <code>x</code>。</li>
                <li>列方程解應用題：先<strong>設未知數</strong>（設……為 <code>x</code>），找等量關係再驗算。</li>
              </ul>
            </div>
          </div>`
      },
      {
        key: 'average',
        label: '平均數與應用',
        html: `
          <div class="sp-formula-grid">
            <div class="sp-formula-card">
              <h4>平均數三大核心公式</h4>
              <ul>
                <li><strong>平均數</strong> ＝ 總和 ÷ 項數</li>
                <li><strong>總和</strong> ＝ 平均數 × 項數</li>
                <li><strong>項數</strong> ＝ 總和 ÷ 平均數</li>
              </ul>
            </div>
            <div class="sp-formula-card">
              <h4>易錯提醒</h4>
              <ul>
                <li>數據中若出現 <strong>0</strong>，<strong>必須計入項數</strong>（例如 4 天賣出 5, 0, 7, 4 件，項數是 4，不是 3）。</li>
                <li>求「還需多少分才能達到目標平均分」：先算目標總分，再減去已有總分。</li>
              </ul>
            </div>
          </div>`
      },
      {
        key: 'geometry',
        label: '周界與面積',
        html: `
          <div class="sp-formula-grid">
            <div class="sp-formula-card">
              <h4>1. 周界公式</h4>
              <ul>
                <li>正方形周界 ＝ 邊長 × 4</li>
                <li>長方形周界 ＝ (長 ＋ 闊) × 2</li>
                <li>凹凸不規則圖形：可用<strong>平移法</strong>轉化為長方形計算。</li>
              </ul>
            </div>
            <div class="sp-formula-card">
              <h4>2. 平面圖形面積公式</h4>
              <ul>
                <li>正方形面積 ＝ 邊長 × 邊長</li>
                <li>長方形面積 ＝ 長 × 闊</li>
                <li><strong>平行四邊形面積</strong> ＝ 底 × 高（底與高必須互相垂直）</li>
                <li><strong>三角形面積</strong> ＝ 底 × 高 ÷ 2（別忘記 ÷ 2！）</li>
                <li><strong>梯形面積</strong> ＝ (上底 ＋ 下底) × 高 ÷ 2</li>
                <li>多邊形面積：使用<strong>分割法</strong>（相加）或<strong>填補法</strong>（大減小）。</li>
              </ul>
            </div>
          </div>`
      }
    ],
    en: [
      {
        key: 'frac_dec',
        label: 'Fractions & Decimals',
        html: `
          <div class="sp-formula-grid">
            <div class="sp-formula-card">
              <h4>1. Fractions (Different Denominators)</h4>
              <ul>
                <li>Find the <strong>LCM</strong> of denominators to make them common.</li>
                <li>Add or subtract numerators; keep the common denominator.</li>
                <li>Always reduce to <strong>simplest form</strong> (divide by HCF).</li>
                <li>For mixed-number subtraction, borrow 1 from the whole number when needed.</li>
              </ul>
            </div>
            <div class="sp-formula-card">
              <h4>2. Decimals & Rounding</h4>
              <ul>
                <li>Multiply as whole numbers, then count total decimal places from the right.</li>
                <li><strong>Rounding</strong>: Look at the next digit; 5 or above rounds up, below 5 rounds down.</li>
                <li>Keep trailing zeros when exact decimal places are required (e.g. <code>3.50</code> for 2 d.p.).</li>
              </ul>
            </div>
          </div>`
      },
      {
        key: 'algebra',
        label: 'Algebra & Equations',
        html: `
          <div class="sp-formula-grid">
            <div class="sp-formula-card">
              <h4>1. Algebraic Expressions</h4>
              <ul>
                <li>Write numbers before letters and omit ×: <code>3 × y = 3y</code>.</li>
                <li>Write <code>1 × x</code> simply as <code>x</code>.</li>
                <li>Write division as a fraction: <code>a ÷ 4 = a/4</code>.</li>
              </ul>
            </div>
            <div class="sp-formula-card">
              <h4>2. Solving Equations</h4>
              <ul>
                <li>Do the same operation to both sides to keep the equation balanced.</li>
                <li>For two-step equations (e.g. <code>2x + 5 = 17</code>), undo + / − first, then × / ÷.</li>
                <li>Word problems: define <code>x</code> clearly, write the equation, and check your answer.</li>
              </ul>
            </div>
          </div>`
      },
      {
        key: 'average',
        label: 'Averages',
        html: `
          <div class="sp-formula-grid">
            <div class="sp-formula-card">
              <h4>Core Average Formulas</h4>
              <ul>
                <li><strong>Average</strong> = Sum ÷ Number of items</li>
                <li><strong>Sum</strong> = Average × Number of items</li>
                <li><strong>Number of items</strong> = Sum ÷ Average</li>
              </ul>
            </div>
            <div class="sp-formula-card">
              <h4>Common Pitfall</h4>
              <ul>
                <li>If a data value is <strong>0</strong>, it <strong>still counts</strong> in the number of items!</li>
                <li>To reach a target average: Target Sum − Current Sum.</li>
              </ul>
            </div>
          </div>`
      },
      {
        key: 'geometry',
        label: 'Perimeter & Area',
        html: `
          <div class="sp-formula-grid">
            <div class="sp-formula-card">
              <h4>1. Perimeter</h4>
              <ul>
                <li>Square = Side × 4</li>
                <li>Rectangle = (Length + Width) × 2</li>
                <li>Irregular stepped shapes: shift edges to form a rectangle.</li>
              </ul>
            </div>
            <div class="sp-formula-card">
              <h4>2. Area Formulas</h4>
              <ul>
                <li>Square = Side × Side; Rectangle = Length × Width</li>
                <li><strong>Parallelogram</strong> = Base × Height (perpendicular)</li>
                <li><strong>Triangle</strong> = Base × Height ÷ 2 (don't forget ÷ 2!)</li>
                <li><strong>Trapezium</strong> = (Upper Base + Lower Base) × Height ÷ 2</li>
                <li>Compound polygons: use <strong>Splitting (+)</strong> or <strong>Filling (−)</strong>.</li>
              </ul>
            </div>
          </div>`
      }
    ]
  };

  global.StudyData.registerPack({
    packId: 'p5_sem1_math_formulas',
    subject: 'math',
    scope: 'term',
    grade: 'p5',
    term: 'sem1',
    stages: ['s1', 's2'],
    book: '5A',
    version: 1,
    reference: { FORMULA_NOTES: FORMULA_NOTES }
  });
})(window);

(function (global) {
  'use strict';
  if (!global.StudyData) return;

      function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
      function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
      function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { const t = a % b; a = b; b = t; } return a || 1; }
      function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
      function lcm3(a, b, c) { return lcm(lcm(a, b), c); }
      function reduceFrac(num, den) {
        if (den < 0) { num = -num; den = -den; }
        if (num === 0) return { num: 0, den: 1 };
        const g = gcd(num, den);
        return { num: num / g, den: den / g };
      }

      function renderFracHTML(num, den, asMixed = false) {
        if (den === 1) return `<span class="math-term"><span class="math-whole">${num}</span></span>`;
        if (asMixed && Math.abs(num) > den) {
          const sign = num < 0 ? '−' : '';
          const absNum = Math.abs(num);
          const whole = Math.floor(absNum / den);
          const rem = absNum % den;
          if (rem === 0) return `<span class="math-term"><span class="math-whole">${sign}${whole}</span></span>`;
          return `<span class="math-term"><span class="math-whole">${sign}${whole}</span><span class="frac"><span class="num">${rem}</span><span class="den">${den}</span></span></span>`;
        }
        return `<span class="math-term"><span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span></span>`;
      }

      function formatFracText(num, den, asMixed = false) {
        if (den === 1) return `${num}`;
        if (asMixed && Math.abs(num) > den) {
          const sign = num < 0 ? '-' : '';
          const absNum = Math.abs(num);
          const whole = Math.floor(absNum / den);
          const rem = absNum % den;
          if (rem === 0) return `${sign}${whole}`;
          return `${sign}${whole} ${rem}/${den}`;
        }
        return `${num}/${den}`;
      }

      function formatScaledDecimal(intVal, scale, keepTrailing = false) {
        if (scale === 0) return String(intVal);
        const sign = intVal < 0 ? '-' : '';
        const absStr = String(Math.abs(intVal)).padStart(scale + 1, '0');
        const intPart = absStr.slice(0, absStr.length - scale);
        let decPart = absStr.slice(absStr.length - scale);
        if (!keepTrailing) {
          decPart = decPart.replace(/0+$/, '');
          if (!decPart) return sign + intPart;
        }
        return `${sign}${intPart}.${decPart}`;
      }

      function pickCoprimeRem(den) {
        const cands = [];
        for (let i = 1; i < den; i++) { if (gcd(i, den) === 1) cands.push(i); }
        return pick(cands);
      }

      const hl = (v) => `<span class="wp-num">${v}</span>`;

      // ==========================================
      // 多樣化人名庫、生活情境池、排版與 SVG 配色輔助
      // ==========================================
      const NAME_POOL = [
        { zh: '子軒', en: 'Marcus' }, { zh: '詠琪', en: 'Chloe' },
        { zh: '嘉豪', en: 'Lucas' },  { zh: '思穎', en: 'Hannah' },
        { zh: '樂天', en: 'Leo' },    { zh: '心怡', en: 'Sophia' },
        { zh: '浩然', en: 'Ethan' },  { zh: '凱晴', en: 'Claire' },
        { zh: '宇軒', en: 'Ryan' },   { zh: '梓琳', en: 'Mia' },
        { zh: '柏熹', en: 'Noah' },   { zh: '曉嵐', en: 'Grace' },
        { zh: '駿傑', en: 'Owen' },   { zh: '芷晴', en: 'Emma' },
        { zh: '朗然', en: 'Liam' },   { zh: '可欣', en: 'Zoe' }
      ];

      const ADULT_POOL = [
        { zh: '爸爸', en: 'Dad' },    { zh: '媽媽', en: 'Mum' },
        { zh: '叔叔', en: 'Uncle' },  { zh: '姨姨', en: 'Auntie' },
        { zh: '陳老師', en: 'Mr. Chan' }, { zh: '李老師', en: 'Ms. Lee' }
      ];

      const GEO_PALETTES = [
        { fill: '#E2F2F0', stroke: '#1F6B66', accent: '#C84B4B', label: '#1F6B66' },
        { fill: '#FDF1E3', stroke: '#B8621B', accent: '#2B6CB0', label: '#8C4B0C' },
        { fill: '#E8F1FA', stroke: '#2D6A9F', accent: '#C84B4B', label: '#1F517D' },
        { fill: '#F1ECF9', stroke: '#6B4C9A', accent: '#C05621', label: '#553C7A' }
      ];

      function pickName() { return pick(NAME_POOL); }
      function pickAdult() { return pick(ADULT_POOL); }
      function pickGeoPal() { return pick(GEO_PALETTES); }

      function renderWordBox(contentHTML, ctxLabel = '') {
        const styleCls = pick(['', ' style-clean', ' style-warm']);
        const badge = ctxLabel ? `<div><span class="wp-context-tag">${ctxLabel}</span></div>` : '';
        return `<div class="word-problem${styleCls}">${badge}${contentHTML}</div>`;
      }

      function renderAvgDataHTML(valStrs, unitStr, headers, useTable) {
        if (useTable) {
          const ths = headers.map((h) => `<th>${h}</th>`).join('');
          const tds = valStrs.map((s) => `<td class="${s === '0' ? 'zero-cell' : ''}">${s} ${unitStr}</td>`).join('');
          return `<div class="data-table-wrap"><table class="data-table"><thead><tr>${ths}</tr></thead><tbody><tr>${tds}</tr></tbody></table></div>`;
        }
        const chips = valStrs.map((s) => `<span class="avg-chip ${s === '0' ? 'zero-chip' : ''}">${s} ${unitStr}</span>`).join('');
        return `<div class="avg-chips">${chips}</div>`;
      }

      // ==========================================
      // 單元 1：異分母分數加減與混合計算
      // ==========================================
      function formatFracAnsAndSteps(ans, rawNum, cd, stepsZh, stepsEn) {
        const g = gcd(rawNum, cd);
        const isMixedAns = ans.den > 1 && ans.num > ans.den;
        const mixedStr = formatFracText(ans.num, ans.den, true);
        const impStr = formatFracText(ans.num, ans.den, false);

        if (g > 1) {
          stepsZh.push(`分子與分母同除以最大公因數 ${g} 約分，得到最簡答案：${isMixedAns ? `${impStr}（或帶分數 ${mixedStr}）` : impStr}`);
          stepsEn.push(`Divide numerator and denominator by HCF ${g} to simplify: ${isMixedAns ? `${impStr} (or ${mixedStr})` : impStr}`);
        } else if (isMixedAns) {
          stepsZh.push(`已經是最簡分數：${impStr}（也可寫作帶分數 ${mixedStr}）`);
          stepsEn.push(`Already in simplest form: ${impStr} (or mixed number ${mixedStr})`);
        } else {
          stepsZh.push(`已經是最簡分數，答案為 ${impStr}`);
          stepsEn.push(`Already in simplest form: ${impStr}`);
        }

        return {
          zh: isMixedAns ? `${mixedStr} 或 ${impStr}` : impStr,
          en: isMixedAns ? `${mixedStr} or ${impStr}` : impStr
        };
      }

      function generateFractionQuestion(diff = 'standard') {
        if (Math.random() < 0.35) return genSchoolFraction(diff);
        const subMode = diff === 'basic'
          ? pick(['twoTerm', 'twoTerm', 'intMinusMixed', 'wordFrac'])
          : (diff === 'advanced'
            ? pick(['intMinusMixed', 'threeMixed', 'threeReorder', 'bracketFrac', 'bracketFrac', 'wordFrac'])
            : pick(['twoTerm', 'intMinusMixed', 'threeMixed', 'threeReorder', 'bracketFrac', 'wordFrac']));
        const tag = { zh: '異分母分數加減與混合計算', en: 'Fractions (+, − & Mixed)' };
        const hint = { zh: '請化為最簡分數（帶分數請用空格，如 1 1/2）', en: 'Simplify your answer (for mixed numbers, use Space, e.g. 1 1/2)' };
        const answerLabel = { zh: '你的答案', en: 'Your Answer' };

        if (subMode === 'bracketFrac') {
          const [d1, d2] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 6], [4, 6], [5, 6], [4, 8], [6, 8]]);
          const n1 = randInt(1, 2) * d1 + pickCoprimeRem(d1);
          const n2 = randInt(0, 1) * d2 + pickCoprimeRem(d2);
          const cd = lcm(d1, d2);
          const eq1 = n1 * (cd / d1), eq2 = n2 * (cd / d2);
          const innerSum = eq1 + eq2;
          const wholeStart = Math.ceil(innerSum / cd) + randInt(1, 3);
          const eq0 = wholeStart * cd;
          const rawNum = eq0 - innerSum;
          const ans = reduceFrac(rawNum, cd);
          const m2 = n2 > d2;
          const exprHTML = `<span class="math-term"><span class="math-whole">${wholeStart}</span></span> <span class="op">−</span> <span>(</span>${renderFracHTML(n1, d1, true)} <span class="op">+</span> ${renderFracHTML(n2, d2, m2)}<span>)</span> <span class="op">=</span> <span style="color:var(--primary)">?</span>`;
          const exprText = `${wholeStart} − (${formatFracText(n1, d1, true)} + ${formatFracText(n2, d2, m2)})`;
          const stepsZh = [
            `先算括號內的分數加法，通分母為 ${cd}：${eq1}/${cd} + ${eq2}/${cd} = ${innerSum}/${cd}`,
            `再用 ${wholeStart}（即 ${eq0}/${cd}）減去括號結果：(${eq0} − ${innerSum}) / ${cd} = ${rawNum}/${cd}`
          ];
          const stepsEn = [
            `Calculate inside the brackets first (common denominator ${cd}): ${eq1}/${cd} + ${eq2}/${cd} = ${innerSum}/${cd}`,
            `Subtract from ${wholeStart} (${eq0}/${cd}): (${eq0} − ${innerSum}) / ${cd} = ${rawNum}/${cd}`
          ];
          const displayAnswer = formatFracAnsAndSteps(ans, rawNum, cd, stepsZh, stepsEn);
          return { key: `frac:brk:${wholeStart}:${n1}/${d1}:${n2}/${d2}`, type: 'fraction', tag, hint, answerLabel, qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText }, answer: ans, displayAnswer, steps: { zh: stepsZh, en: stepsEn } };
        }

        if (subMode === 'wordFrac') {
          const person = pickName();
          const [d1, d2] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [4, 8], [3, 8]]);
          const cd = lcm(d1, d2);
          const isAdd = Math.random() < 0.5;
          if (isAdd) {
            const n1 = randInt(1, 2) * d1 + pickCoprimeRem(d1);
            const n2 = randInt(1, 2) * d2 + pickCoprimeRem(d2);
            const eq1 = n1 * (cd / d1), eq2 = n2 * (cd / d2), rawNum = eq1 + eq2;
            const ans = reduceFrac(rawNum, cd);
            const sc = pick([
              { aZh: '紅絲帶', bZh: '藍絲帶', uZh: '米', aEn: 'a red ribbon', bEn: 'a blue ribbon', uEn: 'm', ctxZh: '🎀 分數應用', ctxEn: '🎀 Fraction Story' },
              { aZh: '蘋果', bZh: '雪梨', uZh: '千克', aEn: 'apples', bEn: 'pears', uEn: 'kg', ctxZh: '🍎 水果重量', ctxEn: '🍎 Fruit Weight' }
            ]);
            const f1s = formatFracText(n1, d1, true), f2s = formatFracText(n2, d2, true);
            const stepsZh = [
              `列式計算兩者總和：${f1s} + ${f2s}`,
              `化成假分數並通分（分母 ${cd}）：${eq1}/${cd} + ${eq2}/${cd} = ${rawNum}/${cd}`
            ];
            const stepsEn = [
              `Add both quantities: ${f1s} + ${f2s}`,
              `Convert to improper fractions with common denominator ${cd}: ${eq1}/${cd} + ${eq2}/${cd} = ${rawNum}/${cd}`
            ];
            const displayAnswer = formatFracAnsAndSteps(ans, rawNum, cd, stepsZh, stepsEn);
            return {
              key: `frac:wordA:${d1}:${n1}:${d2}:${n2}`, type: 'fraction', tag, hint,
              answerLabel: { zh: `答案（${sc.uZh}）`, en: `Answer (${sc.uEn})` },
              qHTML: {
                zh: renderWordBox(`${person.zh}買了 ${renderFracHTML(n1, d1, true)} ${sc.uZh}${sc.aZh}和 ${renderFracHTML(n2, d2, true)} ${sc.uZh}${sc.bZh}，兩者共有多少${sc.uZh}？`, sc.ctxZh),
                en: renderWordBox(`${person.en} bought ${renderFracHTML(n1, d1, true)} ${sc.uEn} of ${sc.aEn} and ${renderFracHTML(n2, d2, true)} ${sc.uEn} of ${sc.bEn}. What is the total in ${sc.uEn}?`, sc.ctxEn)
              },
              qText: { zh: `${sc.aZh} ${f1s} ${sc.uZh} + ${sc.bZh} ${f2s} ${sc.uZh}`, en: `${f1s} ${sc.uEn} + ${f2s} ${sc.uEn}` },
              answer: ans, displayAnswer, steps: { zh: stepsZh, en: stepsEn }
            };
          } else {
            const n1 = randInt(0, 1) * d1 + pickCoprimeRem(d1);
            const n2 = pickCoprimeRem(d2);
            const totalW = Math.ceil(n1 / d1 + n2 / d2) + randInt(1, 2);
            const eq0 = totalW * cd, eq1 = n1 * (cd / d1), eq2 = n2 * (cd / d2), rawNum = eq0 - eq1 - eq2;
            const ans = reduceFrac(rawNum, cd);
            const f1s = formatFracText(n1, d1, n1 > d1), f2s = formatFracText(n2, d2, false);
            const stepsZh = [
              `列式計算餘量：${totalW} − ${f1s} − ${f2s}`,
              `通分母為 ${cd}：${eq0}/${cd} − ${eq1}/${cd} − ${eq2}/${cd} = ${rawNum}/${cd}`
            ];
            const stepsEn = [
              `Subtract both used amounts: ${totalW} − ${f1s} − ${f2s}`,
              `Use common denominator ${cd}: ${eq0}/${cd} − ${eq1}/${cd} − ${eq2}/${cd} = ${rawNum}/${cd}`
            ];
            const displayAnswer = formatFracAnsAndSteps(ans, rawNum, cd, stepsZh, stepsEn);
            return {
              key: `frac:wordS:${totalW}:${n1}/${d1}:${n2}/${d2}`, type: 'fraction', tag, hint,
              answerLabel: { zh: '餘下（升）', en: 'Left (L)' },
              qHTML: {
                zh: renderWordBox(`一瓶果汁有 ${hl(totalW)} 升，${person.zh}上午喝了 ${renderFracHTML(n1, d1, n1 > d1)} 升，下午又喝了 ${renderFracHTML(n2, d2, false)} 升，還餘果汁多少升？`, '🧃 分數應用'),
                en: renderWordBox(`A bottle has ${hl(totalW)} L of juice. ${person.en} drank ${renderFracHTML(n1, d1, n1 > d1)} L in the morning and ${renderFracHTML(n2, d2, false)} L in the afternoon. How many litres are left?`, '🧃 Fraction Story')
              },
              qText: { zh: `${totalW} 升果汁喝去 ${f1s} 升及 ${f2s} 升，餘下多少升`, en: `${totalW} L juice minus ${f1s} L and ${f2s} L` },
              answer: ans, displayAnswer, steps: { zh: stepsZh, en: stepsEn }
            };
          }
        }

        if (subMode === 'intMinusMixed') {
          const d1 = pick([3, 4, 5, 6]);
          const d2 = pick([2, 3, 4, 6, 8].filter((x) => x !== d1));
          const n1 = randInt(1, 3) * d1 + pickCoprimeRem(d1);
          const w2 = randInt(0, 2);
          const n2 = w2 * d2 + pickCoprimeRem(d2);
          const wholeStart = Math.ceil(n1 / d1 + n2 / d2) + randInt(1, 3);
          const cd = lcm(d1, d2);
          const eq0 = wholeStart * cd, eq1 = n1 * (cd / d1), eq2 = n2 * (cd / d2);
          const rawNum = eq0 - eq1 - eq2;
          const ans = reduceFrac(rawNum, cd);
          const exprHTML = `<span class="math-term"><span class="math-whole">${wholeStart}</span></span> <span class="op">−</span> ${renderFracHTML(n1, d1, true)} <span class="op">−</span> ${renderFracHTML(n2, d2, w2 > 0)} <span class="op">=</span> <span style="color:var(--primary)">?</span>`;
          const exprText = `${wholeStart} − ${formatFracText(n1, d1, true)} − ${formatFracText(n2, d2, w2 > 0)}`;
          const stepsZh = [
            `先把帶分數化成假分數，再統一通分母為 ${cd}：${eq0}/${cd} − ${eq1}/${cd} − ${eq2}/${cd}`,
            `分子相減：(${eq0} − ${eq1} − ${eq2}) / ${cd} = ${rawNum}/${cd}`
          ];
          const stepsEn = [
            `Convert mixed numbers to improper fractions with common denominator ${cd}: ${eq0}/${cd} − ${eq1}/${cd} − ${eq2}/${cd}`,
            `Subtract the numerators: (${eq0} − ${eq1} − ${eq2}) / ${cd} = ${rawNum}/${cd}`
          ];
          const displayAnswer = formatFracAnsAndSteps(ans, rawNum, cd, stepsZh, stepsEn);
          return { key: `frac:int:${wholeStart}:${n1}/${d1}:${n2}/${d2}`, type: 'fraction', tag, hint, answerLabel, qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText }, answer: ans, displayAnswer, steps: { zh: stepsZh, en: stepsEn } };
        }

        if (subMode === 'threeMixed' || subMode === 'threeReorder') {
          const [d1, d2, d3] = pick([[2, 3, 4], [2, 3, 6], [2, 4, 5], [2, 5, 10], [3, 4, 6], [3, 4, 12], [2, 6, 8], [4, 6, 8]]);
          const cd = lcm3(d1, d2, d3);
          let n1, n2, n3, m1, m2, m3, op1, op2;
          if (subMode === 'threeReorder') {
            op1 = '-'; op2 = '+';
            const w1 = randInt(1, 4), w2 = w1 + randInt(2, 4), w3 = (w2 - w1) + randInt(1, 3);
            n1 = w1 * d1 + pickCoprimeRem(d1); m1 = true;
            n2 = w2 * d2 + pickCoprimeRem(d2); m2 = true;
            n3 = w3 * d3 + pickCoprimeRem(d3); m3 = true;
          } else {
            op1 = pick(['+', '-']); op2 = op1 === '+' ? '-' : '+';
            const w1 = randInt(2, 5), w2 = op1 === '-' ? randInt(0, w1 - 1) : randInt(1, 3), w3 = randInt(1, 2);
            n1 = w1 * d1 + pickCoprimeRem(d1); m1 = true;
            n2 = w2 * d2 + pickCoprimeRem(d2); m2 = w2 > 0;
            n3 = w3 * d3 + pickCoprimeRem(d3); m3 = true;
            if ((n1 / d1) + (op1 === '+' ? n2 / d2 : -n2 / d2) + (op2 === '+' ? n3 / d3 : -n3 / d3) <= 0) n1 += d1 * 4;
          }
          const eq1 = n1 * (cd / d1), eq2 = n2 * (cd / d2), eq3 = n3 * (cd / d3);
          const rawNum = eq1 + (op1 === '+' ? eq2 : -eq2) + (op2 === '+' ? eq3 : -eq3);
          const ans = reduceFrac(rawNum, cd);
          const sym1 = op1 === '+' ? '+' : '−', sym2 = op2 === '+' ? '+' : '−';
          const exprHTML = `${renderFracHTML(n1, d1, m1)} <span class="op">${sym1}</span> ${renderFracHTML(n2, d2, m2)} <span class="op">${sym2}</span> ${renderFracHTML(n3, d3, m3)} <span class="op">=</span> <span style="color:var(--primary)">?</span>`;
          const exprText = `${formatFracText(n1, d1, m1)} ${sym1} ${formatFracText(n2, d2, m2)} ${sym2} ${formatFracText(n3, d3, m3)}`;
          const stepsZh = [], stepsEn = [];
          if (subMode === 'threeReorder') {
            stepsZh.push(`因為 ${formatFracText(n1, d1, m1)} 不夠減 ${formatFracText(n2, d2, m2)}，可先加後減：${formatFracText(n1, d1, m1)} + ${formatFracText(n3, d3, m3)} − ${formatFracText(n2, d2, m2)}`);
            stepsEn.push(`Since ${formatFracText(n1, d1, m1)} is smaller than ${formatFracText(n2, d2, m2)}, add first then subtract: ${formatFracText(n1, d1, m1)} + ${formatFracText(n3, d3, m3)} − ${formatFracText(n2, d2, m2)}`);
          }
          stepsZh.push(`找出分母 ${d1}、${d2} 和 ${d3} 的最小公倍數 ${cd}，化成假分數並通分：${eq1}/${cd} ${sym1} ${eq2}/${cd} ${sym2} ${eq3}/${cd}`);
          stepsEn.push(`Find the LCM of ${d1}, ${d2}, and ${d3} (which is ${cd}) and convert to improper fractions: ${eq1}/${cd} ${sym1} ${eq2}/${cd} ${sym2} ${eq3}/${cd}`);
          stepsZh.push(`分子加減運算：(${eq1} ${sym1} ${eq2} ${sym2} ${eq3}) / ${cd} = ${rawNum}/${cd}`);
          stepsEn.push(`Calculate the numerators: (${eq1} ${sym1} ${eq2} ${sym2} ${eq3}) / ${cd} = ${rawNum}/${cd}`);
          const displayAnswer = formatFracAnsAndSteps(ans, rawNum, cd, stepsZh, stepsEn);
          return { key: `frac:3:${n1}/${d1}:${op1}:${n2}/${d2}:${op2}:${n3}/${d3}`, type: 'fraction', tag, hint, answerLabel, qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText }, answer: ans, displayAnswer, steps: { zh: stepsZh, en: stepsEn } };
        }

        const pair = pick([[2, 3], [2, 5], [3, 4], [3, 5], [3, 8], [4, 5], [4, 6], [4, 9], [5, 6], [5, 8], [6, 8], [6, 9], [6, 10], [8, 12]]);
        let d1 = Math.random() < 0.5 ? pair[0] : pair[1], d2 = d1 === pair[0] ? pair[1] : pair[0];
        const op = Math.random() < 0.5 ? '+' : '-';
        const mode = pick([0, 1, 1, 2]);
        let n1, n2, m1 = false, m2 = false;
        if (mode === 0) { n1 = pickCoprimeRem(d1); n2 = pickCoprimeRem(d2); }
        else if (mode === 1) {
          n1 = randInt(1, 3) * d1 + pickCoprimeRem(d1); m1 = true;
          if (Math.random() < 0.6) { n2 = randInt(1, 2) * d2 + pickCoprimeRem(d2); m2 = true; }
          else { n2 = pickCoprimeRem(d2); }
        } else { n1 = d1 + pickCoprimeRem(d1); n2 = pickCoprimeRem(d2); }
        if (op === '-' && n1 * d2 <= n2 * d1) {
          if (n1 * d2 < n2 * d1) { [n1, d1, m1, n2, d2, m2] = [n2, d2, m2, n1, d1, m1]; }
          else { n1 += d1; m1 = mode === 1; }
        }
        const cd = lcm(d1, d2), eq1 = n1 * (cd / d1), eq2 = n2 * (cd / d2);
        const rawNum = op === '+' ? eq1 + eq2 : eq1 - eq2;
        const ans = reduceFrac(rawNum, cd);
        const opSym = op === '+' ? '+' : '−';
        const exprHTML = `${renderFracHTML(n1, d1, m1)} <span class="op">${opSym}</span> ${renderFracHTML(n2, d2, m2)} <span class="op">=</span> <span style="color:var(--primary)">?</span>`;
        const exprText = `${formatFracText(n1, d1, m1)} ${opSym} ${formatFracText(n2, d2, m2)}`;
        const stepsZh = [], stepsEn = [];
        if (m1 || m2) {
          stepsZh.push(`先將帶分數化成假分數：${exprText} = ${n1}/${d1} ${opSym} ${n2}/${d2}`);
          stepsEn.push(`Convert mixed numbers to improper fractions: ${exprText} = ${n1}/${d1} ${opSym} ${n2}/${d2}`);
        }
        stepsZh.push(`找出分母 ${d1} 和 ${d2} 的最小公倍數 ${cd} 進行通分：${eq1}/${cd} ${opSym} ${eq2}/${cd}`);
        stepsEn.push(`Find the LCM of ${d1} and ${d2} (${cd}) to get a common denominator: ${eq1}/${cd} ${opSym} ${eq2}/${cd}`);
        stepsZh.push(`分子相${op === '+' ? '加' : '減'}：(${eq1} ${opSym} ${eq2}) / ${cd} = ${rawNum}/${cd}`);
        stepsEn.push(`${op === '+' ? 'Add' : 'Subtract'} the numerators: (${eq1} ${opSym} ${eq2}) / ${cd} = ${rawNum}/${cd}`);
        const displayAnswer = formatFracAnsAndSteps(ans, rawNum, cd, stepsZh, stepsEn);
        return { key: `frac:2:${n1}/${d1}:${op}:${n2}/${d2}`, type: 'fraction', tag, hint, answerLabel, qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText }, answer: ans, displayAnswer, steps: { zh: stepsZh, en: stepsEn } };
      }

      // ==========================================
      // 單元 2：小數乘除法
      // ==========================================
      function generateDecimalQuestion(diff = 'standard') {
        if (Math.random() < 0.42) return genSchoolDecimal(diff);
        const mode = diff === 'basic'
          ? pick(['pow10', 'mul', 'div', 'word'])
          : (diff === 'advanced'
            ? pick(['mul', 'div', 'mixTwoStep', 'mixTwoStep', 'word', 'wordChange'])
            : pick(['pow10', 'mul', 'div', 'mixTwoStep', 'word', 'wordChange']));
        const tag = { zh: '小數乘除法', en: 'Decimal Multiplication & Division' };
        const answerLabel = { zh: '你的答案', en: 'Your Answer' };

        if (mode === 'mixTwoStep') {
          const isSub = Math.random() < 0.5;
          const aInt = randInt(12, 48), b = randInt(2, 6), prodInt = aInt * b;
          const aStr = formatScaledDecimal(aInt, 1), prodStr = formatScaledDecimal(prodInt, 1);
          if (isSub) {
            const startInt = prodInt + randInt(15, 95);
            const ansInt = startInt - prodInt;
            const startStr = formatScaledDecimal(startInt, 1), ansStr = formatScaledDecimal(ansInt, 1);
            const exprHTML = `<span>${startStr}</span> <span class="op">−</span> <span>${aStr}</span> <span class="op">×</span> <span>${b}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span>`;
            const exprText = `${startStr} − ${aStr} × ${b}`;
            return {
              key: `dec:mixS:${startStr}:${aStr}:${b}`, type: 'decimal', tag, answerLabel,
              hint: { zh: '記得「先乘除，後加減」喔！', en: 'Remember: multiply before subtracting!' },
              qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
              answerInt: ansInt, answerScale: 1, displayAnswer: { zh: ansStr, en: ansStr },
              steps: {
                zh: [`先計算乘法：${aStr} × ${b} = ${prodStr}`, `再相減：${startStr} − ${prodStr} = ${ansStr}`],
                en: [`Multiply first: ${aStr} × ${b} = ${prodStr}`, `Then subtract: ${startStr} − ${prodStr} = ${ansStr}`]
              }
            };
          } else {
            const cInt = randInt(15, 85), ansInt = prodInt + cInt;
            const cStr = formatScaledDecimal(cInt, 1), ansStr = formatScaledDecimal(ansInt, 1);
            const exprHTML = `<span>${aStr}</span> <span class="op">×</span> <span>${b}</span> <span class="op">+</span> <span>${cStr}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span>`;
            const exprText = `${aStr} × ${b} + ${cStr}`;
            return {
              key: `dec:mixA:${aStr}:${b}:${cStr}`, type: 'decimal', tag, answerLabel,
              hint: { zh: '記得「先乘除，後加減」喔！', en: 'Remember: multiply before adding!' },
              qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
              answerInt: ansInt, answerScale: 1, displayAnswer: { zh: ansStr, en: ansStr },
              steps: {
                zh: [`先計算乘法：${aStr} × ${b} = ${prodStr}`, `再相加：${prodStr} + ${cStr} = ${ansStr}`],
                en: [`Multiply first: ${aStr} × ${b} = ${prodStr}`, `Then add: ${prodStr} + ${cStr} = ${ansStr}`]
              }
            };
          }
        }

        if (mode === 'wordChange') {
          const buyer = pickName();
          const item = pick([
            { zh: '朱古力', m: '排', en: 'chocolate bar', pl: 'chocolate bars' },
            { zh: '果汁軟糖', m: '包', en: 'pack of gummies', pl: 'packs of gummies' },
            { zh: '螢光筆', m: '枝', en: 'highlighter', pl: 'highlighters' }
          ]);
          const qty = randInt(3, 6), priceInt = randInt(65, 185); // 6.5 to 18.5
          const costInt = priceInt * qty;
          const paidWhole = Math.ceil((costInt / 10 + 10) / 50) * 50;
          const changeInt = paidWhole * 10 - costInt;
          const priceStr = formatScaledDecimal(priceInt, 1), costStr = formatScaledDecimal(costInt, 1), changeStr = formatScaledDecimal(changeInt, 1);
          return {
            key: `dec:wchg:${item.en}:${qty}:${priceStr}:${paidWhole}`, type: 'decimal', tag,
            hint: { zh: '先算總價，再用付出的金額減去總價（單位：元）', en: 'Find total cost first, then subtract from amount paid ($)' },
            answerLabel: { zh: '找回（元）', en: 'Change ($)' },
            qHTML: {
              zh: renderWordBox(`${item.zh}每${item.m}售 ${hl(priceStr)} 元，${buyer.zh}買了 ${hl(qty)} ${item.m}，付了 ${hl(paidWhole)} 元，應找回多少元？`, '💵 購物找續'),
              en: renderWordBox(`Each ${item.en} costs $${hl(priceStr)}. ${buyer.en} buys ${hl(qty)} ${item.pl} and pays $${hl(paidWhole)}. How much change is received?`, '💵 Change')
            },
            qText: { zh: `買 ${qty} ${item.m} ${priceStr} 元${item.zh}，付 ${paidWhole} 元找回多少元`, en: `Buy ${qty} ${item.pl} at $${priceStr}, pay $${paidWhole}, find change` },
            answerInt: changeInt, answerScale: 1, displayAnswer: { zh: changeStr, en: changeStr },
            steps: {
              zh: [`先求 ${qty} ${item.m}${item.zh}的總價：${priceStr} × ${qty} = ${costStr}（元）`, `找回金額：${paidWhole} − ${costStr} = ${changeStr}（元）`],
              en: [`Total cost of ${qty} ${item.pl}: $${priceStr} × ${qty} = $${costStr}`, `Change: $${paidWhole} − $${costStr} = $${changeStr}`]
            }
          };
        }

        if (mode === 'pow10') {
          const isMul = Math.random() < 0.55;
          const pow = pick([1, 2, 3]), factor = Math.pow(10, pow);
          if (isMul) {
            const scale = pick([1, 2]);
            const baseInt = scale === 1 ? randInt(12, 95) : randInt(2, 245);
            const baseStr = formatScaledDecimal(baseInt, scale);
            const ansScale = Math.max(0, scale - pow);
            const ansInt = scale >= pow ? baseInt : baseInt * Math.pow(10, pow - scale);
            const ansStr = formatScaledDecimal(ansInt, ansScale);
            const exprHTML = `<span>${baseStr}</span> <span class="op">×</span> <span>${factor}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span>`;
            const exprText = `${baseStr} × ${factor}`;
            return {
              key: `dec:p10m:${baseStr}:${factor}`, type: 'decimal', tag, answerLabel,
              hint: { zh: '請輸入正確小數或整數', en: 'Enter the exact decimal or whole number' },
              qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
              answerInt: ansInt, answerScale: ansScale, displayAnswer: { zh: ansStr, en: ansStr },
              steps: {
                zh: [`乘以 ${factor} 時，將小數點向右移動 ${pow} 位（不足補 0）：${baseStr} × ${factor} = ${ansStr}`],
                en: [`When multiplying by ${factor}, shift the decimal point ${pow} place(s) to the right: ${baseStr} × ${factor} = ${ansStr}`]
              }
            };
          } else {
            const baseScale = pick([0, 1]);
            const baseInt = baseScale === 0 ? randInt(12, 380) : randInt(15, 295);
            const baseStr = formatScaledDecimal(baseInt, baseScale);
            const ansScale = baseScale + pow;
            const ansStr = formatScaledDecimal(baseInt, ansScale);
            const exprHTML = `<span>${baseStr}</span> <span class="op">÷</span> <span>${factor}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span>`;
            const exprText = `${baseStr} ÷ ${factor}`;
            return {
              key: `dec:p10d:${baseStr}:${factor}`, type: 'decimal', tag, answerLabel,
              hint: { zh: '請輸入正確小數', en: 'Enter the exact decimal' },
              qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
              answerInt: baseInt, answerScale: ansScale, displayAnswer: { zh: ansStr, en: ansStr },
              steps: {
                zh: [`除以 ${factor} 時，將小數點向左移動 ${pow} 位（不足補 0）：${baseStr} ÷ ${factor} = ${ansStr}`],
                en: [`When dividing by ${factor}, shift the decimal point ${pow} place(s) to the left: ${baseStr} ÷ ${factor} = ${ansStr}`]
              }
            };
          }
        }

        if (mode === 'word') {
          const wType = pick(['dozen', 'rectArea', 'shop']);
          if (wType === 'dozen') {
            const buyer = pickAdult();
            const goods = pick([
              { zh: '雞蛋', m: '隻', en: 'egg', pl: 'eggs' },
              { zh: '蛋撻', m: '件', en: 'egg tart', pl: 'egg tarts' },
              { zh: '蘋果', m: '個', en: 'apple', pl: 'apples' },
              { zh: '朱古力冬甩', m: '個', en: 'donut', pl: 'donuts' }
            ]);
            const isHalf = Math.random() < 0.45, qty = isHalf ? 6 : 12;
            const priceInt = randInt(14, 68), priceStr = formatScaledDecimal(priceInt, 1);
            const totalInt = priceInt * qty, totalStr = formatScaledDecimal(totalInt, 1);
            return {
              key: `dec:w:dozen:${goods.en}:${qty}:${priceStr}`, type: 'decimal', tag,
              hint: { zh: '請輸入答案數字（單位：元）', en: 'Enter the amount in dollars ($)' },
              answerLabel: { zh: '答案（元）', en: 'Answer ($)' },
              qHTML: {
                zh: renderWordBox(`${goods.zh}每${goods.m}售 ${hl(priceStr)} 元，${buyer.zh}買了${isHalf ? '半打' : '一打'}${goods.zh}，共需付多少元？`, '🛒 購物小算盤'),
                en: renderWordBox(`Each ${goods.en} costs $${hl(priceStr)}. ${buyer.en} buys ${isHalf ? 'half a dozen' : 'a dozen'} ${goods.pl}. How much is the total cost?`, '🛒 Shopping')
              },
              qText: {
                zh: `${goods.zh}每${goods.m} ${priceStr} 元，買${isHalf ? '半打' : '一打'}共需付多少元？`,
                en: `${goods.pl} cost $${priceStr} each. Total cost for ${isHalf ? 'half a dozen' : 'a dozen'}?`
              },
              answerInt: totalInt, answerScale: 1, displayAnswer: { zh: totalStr, en: totalStr },
              steps: {
                zh: [`${isHalf ? '半打' : '一打'}等於 ${qty} ${goods.m}。`, `列式計算：${priceStr} × ${qty} = ${totalStr}（元）。`],
                en: [`${isHalf ? 'Half a dozen' : 'A dozen'} equals ${qty} ${goods.pl}.`, `Multiply: ${priceStr} × ${qty} = $${totalStr}.`]
              }
            };
          } else if (wType === 'rectArea') {
            const place = pick([
              { zh: '長方形草地', en: 'rectangular lawn' },
              { zh: '長方形花圃', en: 'rectangular flowerbed' },
              { zh: '長方形地毯', en: 'rectangular carpet' },
              { zh: '長方形菜園', en: 'rectangular vegetable patch' }
            ]);
            const lenInt = randInt(24, 96), widInt = randInt(12, 45);
            const lenStr = formatScaledDecimal(lenInt, 1), widStr = formatScaledDecimal(widInt, 1);
            const areaInt = lenInt * widInt, areaStr = formatScaledDecimal(areaInt, 2);
            return {
              key: `dec:w:area:${place.en}:${lenStr}:${widStr}`, type: 'decimal', tag,
              hint: { zh: '請輸入面積數值（單位：平方米）', en: 'Enter the area in m²' },
              answerLabel: { zh: '面積（m²）', en: 'Area (m²)' },
              qHTML: {
                zh: renderWordBox(`一塊${place.zh}長 ${hl(lenStr)} 米，闊 ${hl(widStr)} 米，這塊${place.zh}的面積是多少平方米？`, '📐 測量面積'),
                en: renderWordBox(`A ${place.en} is ${hl(lenStr)} m long and ${hl(widStr)} m wide. What is its area in m²?`, '📐 Measurement')
              },
              qText: {
                zh: `${place.zh}長 ${lenStr} 米，闊 ${widStr} 米，求面積`,
                en: `${place.en} ${lenStr} m × ${widStr} m, find area`
              },
              answerInt: areaInt, answerScale: 2, displayAnswer: { zh: areaStr, en: areaStr },
              steps: {
                zh: [`長方形面積 = 長 × 闊`, `列式計算：${lenStr} × ${widStr} = ${areaStr}（平方米）。`],
                en: [`Area of rectangle = length × width`, `Calculate: ${lenStr} × ${widStr} = ${areaStr} m².`]
              }
            };
          } else {
            const drink = pick([
              { zh: '果汁', en: 'juice' },
              { zh: '鮮奶', en: 'fresh milk' },
              { zh: '檸檬茶', en: 'lemon tea' },
              { zh: '豆漿', en: 'soy milk' }
            ]);
            const bottles = pick([4, 5, 6, 8, 12]), perInt = randInt(12, 35);
            const totalInt = perInt * bottles, totalStr = formatScaledDecimal(totalInt, 1), perStr = formatScaledDecimal(perInt, 1);
            return {
              key: `dec:w:div:${drink.en}:${totalStr}:${bottles}`, type: 'decimal', tag,
              hint: { zh: '請輸入每瓶容量（單位：升）', en: 'Enter the volume per bottle in L' },
              answerLabel: { zh: '答案（升）', en: 'Answer (L)' },
              qHTML: {
                zh: renderWordBox(`把 ${hl(totalStr)} 升${drink.zh}平均分成 ${hl(bottles)} 瓶，每瓶有${drink.zh}多少升？`, '🧃 平均分裝'),
                en: renderWordBox(`${hl(totalStr)} L of ${drink.en} is poured equally into ${hl(bottles)} bottles. How many litres are in each bottle?`, '🧃 Equal Sharing')
              },
              qText: {
                zh: `${totalStr} 升${drink.zh}平分成 ${bottles} 瓶，求每瓶升數`,
                en: `${totalStr} L ${drink.en} shared equally into ${bottles} bottles`
              },
              answerInt: perInt, answerScale: 1, displayAnswer: { zh: perStr, en: perStr },
              steps: {
                zh: [`平均分用除法計算：${totalStr} ÷ ${bottles} = ${perStr}（升）。`],
                en: [`Divide equally: ${totalStr} ÷ ${bottles} = ${perStr} L.`]
              }
            };
          }
        }

        if (mode === 'mul') {
          const p = pick([{ s1: 1, s2: 1 }, { s1: 2, s2: 1 }, { s1: 1, s2: 0 }, { s1: 2, s2: 0 }]);
          let aInt, bInt;
          if (p.s1 === 1 && p.s2 === 1) { aInt = randInt(12, 89); if (aInt % 10 === 0) aInt += 3; bInt = randInt(2, 49); if (bInt % 10 === 0) bInt += 2; }
          else if (p.s1 === 2 && p.s2 === 1) { aInt = randInt(105, 495); if (aInt % 10 === 0) aInt += 5; bInt = randInt(2, 18); if (bInt % 10 === 0) bInt += 2; }
          else if (p.s1 === 1 && p.s2 === 0) { aInt = randInt(12, 95); if (aInt % 10 === 0) aInt += 4; bInt = randInt(3, 19); }
          else { aInt = randInt(105, 625); if (aInt % 10 === 0) aInt += 4; bInt = randInt(2, 15); }
          const prodInt = aInt * bInt, totalScale = p.s1 + p.s2;
          const aStr = formatScaledDecimal(aInt, p.s1), bStr = formatScaledDecimal(bInt, p.s2), ansStr = formatScaledDecimal(prodInt, totalScale);
          const exprHTML = `<span>${aStr}</span> <span class="op">×</span> <span>${bStr}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span>`;
          const exprText = `${aStr} × ${bStr}`;
          return {
            key: `dec:mul:${aStr}:${bStr}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '請輸入正確小數（尾數多餘的 0 可省略）', en: 'Enter the exact decimal (trailing zeros can be omitted)' },
            qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
            answerInt: prodInt, answerScale: totalScale, displayAnswer: { zh: ansStr, en: ansStr },
            steps: {
              zh: [
                `先把小數點拿掉當整數相乘：${aInt} × ${bInt} = ${prodInt}`,
                `乘數與被乘數共有 ${p.s1} + ${p.s2} = ${totalScale} 位小數`,
                `從積的右邊向左數 ${totalScale} 位點上小數點並去掉尾數 0，得到 ${ansStr}`
              ],
              en: [
                `Ignore decimal points and multiply as whole numbers: ${aInt} × ${bInt} = ${prodInt}`,
                `Total decimal places: ${p.s1} + ${p.s2} = ${totalScale}`,
                `Place the decimal point ${totalScale} places from the right and drop trailing zeros: ${ansStr}`
              ]
            }
          };
        } else {
          const divMode = pick(['decByInt', 'decByDec1', 'intByDec']);
          let dInt, dScale, qInt, qScale;
          if (divMode === 'decByInt') {
            dInt = pick([2, 3, 4, 5, 6, 8, 9, 12]); dScale = 0; qScale = pick([1, 2]);
            qInt = qScale === 1 ? randInt(12, 85) : randInt(15, 245); if (qInt % 10 === 0) qInt += 5;
          } else if (divMode === 'decByDec1') {
            dInt = pick([2, 3, 4, 5, 6, 8, 12, 15, 25]); dScale = 1; qScale = pick([0, 1]);
            qInt = qScale === 0 ? randInt(3, 24) : randInt(12, 65); if (qScale === 1 && qInt % 10 === 0) qInt += 4;
          } else {
            dInt = pick([4, 5, 8, 12, 15, 25]); dScale = 1; qInt = randInt(4, 30); qScale = 0;
          }
          const divdInt = qInt * dInt, divdScale = qScale + dScale;
          const divdStr = formatScaledDecimal(divdInt, divdScale), dStr = formatScaledDecimal(dInt, dScale), ansStr = formatScaledDecimal(qInt, qScale);
          const exprHTML = `<span>${divdStr}</span> <span class="op">÷</span> <span>${dStr}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span>`;
          const exprText = `${divdStr} ÷ ${dStr}`;
          const stepsZh = [], stepsEn = [];
          if (dScale > 0) {
            const fac = Math.pow(10, dScale);
            const shifted = formatScaledDecimal(divdInt, Math.max(0, divdScale - dScale));
            stepsZh.push(`除數 ${dStr} 是小數，將被除數與除數同乘以 ${fac}，改寫為：${shifted} ÷ ${dInt}`);
            stepsEn.push(`Multiply both numbers by ${fac} to make the divisor a whole number: ${shifted} ÷ ${dInt}`);
            stepsZh.push(`計算除法：${shifted} ÷ ${dInt} = ${ansStr}`);
            stepsEn.push(`Divide: ${shifted} ÷ ${dInt} = ${ansStr}`);
          } else {
            stepsZh.push(`直式除法，商的小數點與被除數對齊：${divdStr} ÷ ${dStr} = ${ansStr}`);
            stepsEn.push(`Use long division and align the decimal point: ${divdStr} ÷ ${dStr} = ${ansStr}`);
          }
          stepsZh.push(`驗算：${ansStr} × ${dStr} = ${divdStr}`);
          stepsEn.push(`Check: ${ansStr} × ${dStr} = ${divdStr}`);
          return {
            key: `dec:div:${divdStr}:${dStr}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '本題可以整除，請輸入準確結果', en: 'This divides evenly; enter the exact quotient' },
            qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
            answerInt: qInt, answerScale: qScale, displayAnswer: { zh: ansStr, en: ansStr },
            steps: { zh: stepsZh, en: stepsEn }
          };
        }
      }

      // ==========================================
      // 單元 3：積和商的近似值
      // ==========================================
      function generateApproxQuestion(diff = 'standard') {
        if (Math.random() < 0.32) return genSchoolApprox(diff);
        const approxMode = diff === 'basic'
          ? pick(['mul', 'div', 'wordMul'])
          : (diff === 'advanced'
            ? pick(['mul', 'div', 'wordMul', 'wordDiv', 'wordDiv'])
            : pick(['mul', 'div', 'wordMul', 'wordDiv']));
        const targetPlaces = diff === 'basic' ? pick([0, 1]) : (diff === 'advanced' ? pick([1, 2, 2]) : pick([0, 1, 2]));
        const targetLabel = targetPlaces === 0
          ? { zh: '取至整數', en: 'round to the nearest whole number' }
          : (targetPlaces === 1
            ? { zh: '取至十分位（小數點後一個位）', en: 'round to 1 decimal place (tenths)' }
            : { zh: '取至百分位（小數點後兩個位）', en: 'round to 2 decimal places (hundredths)' });
        const tag = { zh: '積和商的近似值', en: 'Approximations (Products & Quotients)' };
        const answerLabel = { zh: '近似值', en: 'Approx. Value' };

        if (approxMode === 'wordMul') {
          const buyer = pickAdult();
          const fruit = pick([
            { zh: '提子', en: 'grapes' }, { zh: '車厘子', en: 'cherries' },
            { zh: '士多啤梨', en: 'strawberries' }, { zh: '奇異果', en: 'kiwis' }
          ]);
          const tp = pick([0, 1]);
          const tpLabel = tp === 0 ? { zh: '取至整數', en: 'nearest whole dollar' } : { zh: '取至十分位', en: '1 decimal place' };
          const wInt = randInt(13, 39), pInt = randInt(245, 585); // w: 1 d.p., p: 2 d.p. -> prod 3 d.p.
          const prodInt = wInt * pInt, totalScale = 3;
          const wStr = formatScaledDecimal(wInt, 1), pStr = formatScaledDecimal(pInt, 2);
          const exactStr = formatScaledDecimal(prodInt, totalScale, true);
          const divPow = Math.pow(10, totalScale - tp);
          const rem = prodInt % divPow;
          const roundedInt = Math.floor(prodInt / divPow) + (rem >= divPow / 2 ? 1 : 0);
          const nextDigit = Math.floor((prodInt % divPow) / (divPow / 10));
          const ansDisplay = formatScaledDecimal(roundedInt, tp, true);
          return {
            key: `approx:wmul:${fruit.en}:${wStr}:${pStr}:${tp}`, type: 'decimal', tag, exactPlaces: tp,
            answerLabel: { zh: '約需付（元）', en: 'Approx. ($)' },
            hint: { zh: `請依指示「${tpLabel.zh}」輸入近似值`, en: `Round to ${tpLabel.en}` },
            qHTML: {
              zh: renderWordBox(`${fruit.zh}每千克售 ${hl(pStr)} 元，${buyer.zh}買了 ${hl(wStr)} 千克，共約需付多少元？（答案${tpLabel.zh}）`, '🍇 估算價錢'),
              en: renderWordBox(`${fruit.en.charAt(0).toUpperCase() + fruit.en.slice(1)} cost $${hl(pStr)} per kg. ${buyer.en} buys ${hl(wStr)} kg. About how much does it cost? (Round to ${tpLabel.en})`, '🍇 Estimation')
            },
            qText: { zh: `${fruit.zh}每千克 ${pStr} 元，買 ${wStr} 千克約需付多少元（${tpLabel.zh}）`, en: `${wStr} kg ${fruit.en} at $${pStr}/kg (${tpLabel.en})` },
            answerInt: roundedInt, answerScale: tp, displayAnswer: { zh: ansDisplay, en: ansDisplay },
            steps: {
              zh: [
                `先算準確金額：${pStr} × ${wStr} = ${exactStr}（元）`,
                `依「${tpLabel.zh}」看下一位數字 ${nextDigit}（${nextDigit >= 5 ? '進位' : '捨去'}），得到約 ${ansDisplay} 元`
              ],
              en: [
                `Exact cost: $${pStr} × ${wStr} = $${exactStr}`,
                `Round to ${tpLabel.en} (next digit ${nextDigit}, ${nextDigit >= 5 ? 'round up' : 'round down'}): $${ansDisplay}`
              ]
            }
          };
        }

        if (approxMode === 'wordDiv') {
          const item = pick([
            { zh: '餅乾', uZh: '千克', en: 'biscuits', uEn: 'kg' },
            { zh: '米', uZh: '千克', en: 'rice', uEn: 'kg' },
            { zh: '絲帶', uZh: '米', en: 'ribbon', uEn: 'm' }
          ]);
          const tp = pick([1, 2]);
          const tpLabel = tp === 1 ? { zh: '取至十分位', en: '1 decimal place' } : { zh: '取至百分位', en: '2 decimal places' };
          const divisor = pick([3, 6, 7, 9]);
          let totalInt = randInt(11, 45);
          if (totalInt % divisor === 0) totalInt += 1;
          const extraScale = tp + 1;
          const scaledExtra = Math.floor((totalInt * Math.pow(10, extraScale)) / divisor);
          const nextDigit = scaledExtra % 10;
          const roundedInt = Math.floor(scaledExtra / 10) + (nextDigit >= 5 ? 1 : 0);
          const extraStr = formatScaledDecimal(scaledExtra, extraScale, true);
          const ansDisplay = formatScaledDecimal(roundedInt, tp, true);
          return {
            key: `approx:wdiv:${item.en}:${totalInt}:${divisor}:${tp}`, type: 'decimal', tag, exactPlaces: tp,
            answerLabel: { zh: `每份約（${item.uZh}）`, en: `Each (${item.uEn})` },
            hint: { zh: `請依指示「${tpLabel.zh}」輸入近似值（末尾 0 需保留）`, en: `Round to ${tpLabel.en} (keep trailing zeros)` },
            qHTML: {
              zh: renderWordBox(`把 ${hl(totalInt)} ${item.uZh}${item.zh}平均分成 ${hl(divisor)} 份，每份約有多少${item.uZh}？（答案${tpLabel.zh}）`, '⚖️ 平均估算'),
              en: renderWordBox(`${hl(totalInt)} ${item.uEn} of ${item.en} is shared equally into ${hl(divisor)} parts. About how much is in each part? (Round to ${tpLabel.en})`, '⚖️ Equal Share')
            },
            qText: { zh: `${totalInt} ${item.uZh}${item.zh}平分 ${divisor} 份（${tpLabel.zh}）`, en: `${totalInt} ${item.uEn} ${item.en} ÷ ${divisor} (${tpLabel.en})` },
            answerInt: roundedInt, answerScale: tp, displayAnswer: { zh: ansDisplay, en: ansDisplay },
            steps: {
              zh: [
                `除到小數點後第 ${extraScale} 位：${totalInt} ÷ ${divisor} = ${extraStr}...`,
                `依「${tpLabel.zh}」看下一位數字 ${nextDigit}（${nextDigit >= 5 ? '進位' : '捨去'}），得到約 ${ansDisplay} ${item.uZh}`
              ],
              en: [
                `Divide to ${extraScale} decimal places: ${totalInt} ÷ ${divisor} = ${extraStr}...`,
                `Round to ${tpLabel.en} (next digit ${nextDigit}, ${nextDigit >= 5 ? 'round up' : 'round down'}): ${ansDisplay} ${item.uEn}`
              ]
            }
          };
        }

        if (approxMode === 'mul') {
          const s1 = 2, s2 = targetPlaces === 2 ? pick([1, 2]) : 1;
          const aInt = randInt(113, 947), bInt = s2 === 1 ? randInt(13, 89) : randInt(23, 87);
          const prodInt = aInt * bInt, totalScale = s1 + s2;
          const aStr = formatScaledDecimal(aInt, s1), bStr = formatScaledDecimal(bInt, s2);
          const exactStr = formatScaledDecimal(prodInt, totalScale, true);
          const divPow = Math.pow(10, totalScale - targetPlaces);
          const rem = prodInt % divPow;
          const roundedInt = Math.floor(prodInt / divPow) + (rem >= divPow / 2 ? 1 : 0);
          const nextDigit = Math.floor((prodInt % divPow) / (divPow / 10));
          const ansDisplay = formatScaledDecimal(roundedInt, targetPlaces, true);

          return {
            key: `approx:mul:${aStr}:${bStr}:${targetPlaces}`, type: 'decimal', tag, answerLabel, exactPlaces: targetPlaces,
            hint: {
              zh: targetPlaces > 0 ? `請依指示「${targetLabel.zh}」輸入近似值（末尾的 0 需保留）` : `請依指示「${targetLabel.zh}」輸入近似值`,
              en: targetPlaces > 0 ? `Follow the instruction: ${targetLabel.en} (keep trailing zeros)` : `Follow the instruction: ${targetLabel.en}`
            },
            qHTML: {
              zh: `<div class="q-stack"><div class="q-expr-line"><span>${aStr}</span> <span class="op">×</span> <span>${bStr}</span> <span class="op">≈</span> <span style="color:var(--primary)">?</span></div><div class="approx-badge">（${targetLabel.zh}）</div></div>`,
              en: `<div class="q-stack"><div class="q-expr-line"><span>${aStr}</span> <span class="op">×</span> <span>${bStr}</span> <span class="op">≈</span> <span style="color:var(--primary)">?</span></div><div class="approx-badge">(${targetLabel.en})</div></div>`
            },
            qText: { zh: `${aStr} × ${bStr} ≈ ?（${targetLabel.zh}）`, en: `${aStr} × ${bStr} ≈ ? (${targetLabel.en})` },
            answerInt: roundedInt, answerScale: targetPlaces, displayAnswer: { zh: ansDisplay, en: ansDisplay },
            steps: {
              zh: [
                `先算出準確的積：${aStr} × ${bStr} = ${exactStr}`,
                `題目要求「${targetLabel.zh}」，看下一位數字是 ${nextDigit}（${nextDigit >= 5 ? '大於或等於 5，進位' : '小於 5，捨去'}）`,
                `四捨五入得到近似值：${ansDisplay}`
              ],
              en: [
                `Find the exact product: ${aStr} × ${bStr} = ${exactStr}`,
                `To ${targetLabel.en}, look at the next digit: ${nextDigit} (${nextDigit >= 5 ? '5 or more, round up' : 'less than 5, round down'})`,
                `Rounded approximate value: ${ansDisplay}`
              ]
            }
          };
        } else {
          const divisor = pick([3, 6, 7, 9, 11, 13, 14]);
          const dividendScale = pick([0, 1]);
          let dividendInt = dividendScale === 0 ? randInt(15, 85) : randInt(125, 785);
          if (dividendInt % divisor === 0) dividendInt += 1;
          const dividendStr = formatScaledDecimal(dividendInt, dividendScale);
          const extraScale = targetPlaces + 1;
          const multPow = Math.pow(10, Math.max(0, extraScale - dividendScale));
          const denPow = Math.pow(10, Math.max(0, dividendScale - extraScale));
          const scaledExtra = Math.floor((dividendInt * multPow) / (divisor * denPow));
          const nextDigit = scaledExtra % 10;
          const roundedInt = Math.floor(scaledExtra / 10) + (nextDigit >= 5 ? 1 : 0);
          const extraStr = formatScaledDecimal(scaledExtra, extraScale, true);
          const ansDisplay = formatScaledDecimal(roundedInt, targetPlaces, true);

          return {
            key: `approx:div:${dividendStr}:${divisor}:${targetPlaces}`, type: 'decimal', tag, answerLabel, exactPlaces: targetPlaces,
            hint: {
              zh: targetPlaces > 0 ? `請依指示「${targetLabel.zh}」輸入近似值（末尾的 0 需保留）` : `請依指示「${targetLabel.zh}」輸入近似值`,
              en: targetPlaces > 0 ? `Follow the instruction: ${targetLabel.en} (keep trailing zeros)` : `Follow the instruction: ${targetLabel.en}`
            },
            qHTML: {
              zh: `<div class="q-stack"><div class="q-expr-line"><span>${dividendStr}</span> <span class="op">÷</span> <span>${divisor}</span> <span class="op">≈</span> <span style="color:var(--primary)">?</span></div><div class="approx-badge">（${targetLabel.zh}）</div></div>`,
              en: `<div class="q-stack"><div class="q-expr-line"><span>${dividendStr}</span> <span class="op">÷</span> <span>${divisor}</span> <span class="op">≈</span> <span style="color:var(--primary)">?</span></div><div class="approx-badge">(${targetLabel.en})</div></div>`
            },
            qText: { zh: `${dividendStr} ÷ ${divisor} ≈ ?（${targetLabel.zh}）`, en: `${dividendStr} ÷ ${divisor} ≈ ? (${targetLabel.en})` },
            answerInt: roundedInt, answerScale: targetPlaces, displayAnswer: { zh: ansDisplay, en: ansDisplay },
            steps: {
              zh: [
                `除到比要求多一位（小數點後第 ${extraScale} 位）：${dividendStr} ÷ ${divisor} = ${extraStr}...`,
                `題目要求「${targetLabel.zh}」，看下一位數字是 ${nextDigit}（${nextDigit >= 5 ? '大於或等於 5，進位' : '小於 5，捨去'}）`,
                `四捨五入得到近似值：${ansDisplay}`
              ],
              en: [
                `Divide to ${extraScale} decimal place(s): ${dividendStr} ÷ ${divisor} = ${extraStr}...`,
                `To ${targetLabel.en}, check the next digit: ${nextDigit} (${nextDigit >= 5 ? '5 or more, round up' : 'less than 5, round down'})`,
                `Rounded approximate value: ${ansDisplay}`
              ]
            }
          };
        }
      }

      // ==========================================
      // 單元 4：代數式求值
      // ==========================================
      function generateAlgebraQuestion(diff = 'standard') {
        if (Math.random() < 0.48) return genSchoolAlgebra(diff);
        const subType = diff === 'basic'
          ? pick(['single', 'bracketAlg', 'word'])
          : (diff === 'advanced'
            ? pick(['twoVar', 'simplify', 'bracketAlg', 'geoAlg', 'word'])
            : pick(['single', 'twoVar', 'simplify', 'bracketAlg', 'geoAlg', 'word']));
        const vHTML = (ch) => `<span class="math-var">${ch}</span>`;
        const tag = { zh: '代數式求值', en: 'Evaluating Algebraic Expressions' };
        const answerLabel = { zh: '你的答案', en: 'Your Answer' };

        if (subType === 'bracketAlg') {
          const ch = pick(['n', 'p', 'w', 'm']);
          const k = randInt(2, 7), b = randInt(3, 12), isAdd = Math.random() < 0.55;
          const val = isAdd ? randInt(4, 15) : b + randInt(3, 12);
          const inner = isAdd ? val + b : val - b, ans = k * inner;
          const sym = isAdd ? '+' : '−';
          return {
            key: `alg:brk:${k}:${sym}:${b}:${val}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '先算括號內的值，再乘以括號外的數！', en: 'Evaluate inside the brackets first, then multiply!' },
            qHTML: {
              zh: `<div class="q-stack"><div class="avg-prompt">當 ${vHTML(ch)} = ${val}，求以下含括號代數式的值：</div><div class="q-expr-line"><span>${k}(${vHTML(ch)} <span class="op">${sym}</span> ${b})</span></div></div>`,
              en: `<div class="q-stack"><div class="avg-prompt">When ${vHTML(ch)} = ${val}, evaluate:</div><div class="q-expr-line"><span>${k}(${vHTML(ch)} <span class="op">${sym}</span> ${b})</span></div></div>`
            },
            qText: { zh: `當 ${ch} = ${val}，求 ${k}(${ch} ${sym} ${b})`, en: `When ${ch} = ${val}, find ${k}(${ch} ${sym} ${b})` },
            answerInt: ans, answerScale: 0, displayAnswer: { zh: String(ans), en: String(ans) },
            steps: {
              zh: [`把 ${ch} = ${val} 代入括號內：${val} ${sym} ${b} = ${inner}`, `再乘以 ${k}：${k} × ${inner} = ${ans}`],
              en: [`Substitute ${ch} = ${val} inside brackets: ${val} ${sym} ${b} = ${inner}`, `Multiply by ${k}: ${k} × ${inner} = ${ans}`]
            }
          };
        }

        if (subType === 'geoAlg') {
          const isPeri = Math.random() < 0.5;
          if (isPeri) {
            const w = randInt(5, 14), l = w + randInt(4, 10), ans = 2 * (l + w);
            return {
              key: `alg:geoP:${l}:${w}`, type: 'decimal', tag,
              hint: { zh: '把長和闊代入周長公式 2(a + b)（單位：cm）', en: 'Substitute length and width into 2(a + b) (in cm)' },
              answerLabel: { zh: '周長（cm）', en: 'Perimeter (cm)' },
              qHTML: {
                zh: renderWordBox(`長方形的長是 ${vHTML('a')} cm，闊是 ${vHTML('b')} cm，周長可寫作 2(${vHTML('a')} + ${vHTML('b')}) cm。當 ${vHTML('a')} = ${hl(l)}，${vHTML('b')} = ${hl(w)} 時，周長是多少 cm？`, '📐 代數與圖形'),
                en: renderWordBox(`A rectangle has length ${vHTML('a')} cm and width ${vHTML('b')} cm, with perimeter 2(${vHTML('a')} + ${vHTML('b')}) cm. Find the perimeter when ${vHTML('a')} = ${hl(l)} and ${vHTML('b')} = ${hl(w)}.`, '📐 Algebra & Geometry')
              },
              qText: { zh: `a = ${l}, b = ${w}，求 2(a + b)`, en: `a = ${l}, b = ${w}, find 2(a + b)` },
              answerInt: ans, answerScale: 0, displayAnswer: { zh: String(ans), en: String(ans) },
              steps: {
                zh: [`把 a = ${l}，b = ${w} 代入 2(a + b)：`, `2 × (${l} + ${w}) = 2 × ${l + w} = ${ans}（cm）`],
                en: [`Substitute a = ${l} and b = ${w} into 2(a + b):`, `2 × (${l} + ${w}) = 2 × ${l + w} = ${ans} cm`]
              }
            };
          } else {
            const b = randInt(4, 12) * 2, h = randInt(5, 13), ans = (b * h) / 2;
            const fracExpr = `<span class="math-term"><span class="frac"><span class="num">${vHTML('b')}${vHTML('h')}</span><span class="den">2</span></span></span>`;
            return {
              key: `alg:geoA:${b}:${h}`, type: 'decimal', tag,
              hint: { zh: '把底和高代入三角形面積公式（單位：cm²）', en: 'Substitute base and height into triangle area formula (in cm²)' },
              answerLabel: { zh: '面積（cm²）', en: 'Area (cm²)' },
              qHTML: {
                zh: renderWordBox(`三角形面積公式是 ${fracExpr} cm²。當底 ${vHTML('b')} = ${hl(b)} cm，高 ${vHTML('h')} = ${hl(h)} cm 時，面積是多少 cm²？`, '📐 代數與圖形'),
                en: renderWordBox(`The area of a triangle is ${fracExpr} cm². Find the area when ${vHTML('b')} = ${hl(b)} cm and ${vHTML('h')} = ${hl(h)} cm.`, '📐 Algebra & Geometry')
              },
              qText: { zh: `b = ${b}, h = ${h}，求 bh/2`, en: `b = ${b}, h = ${h}, find bh/2` },
              answerInt: ans, answerScale: 0, displayAnswer: { zh: String(ans), en: String(ans) },
              steps: {
                zh: [`把 b = ${b}，h = ${h} 代入 bh ÷ 2：`, `${b} × ${h} ÷ 2 = ${b * h} ÷ 2 = ${ans}（cm²）`],
                en: [`Substitute b = ${b} and h = ${h} into bh ÷ 2:`, `${b} × ${h} ÷ 2 = ${b * h} ÷ 2 = ${ans} cm²`]
              }
            };
          }
        }

        if (subType === 'single') {
          const ch = pick(['a', 't', 'm', 'y']);
          if (Math.random() < 0.5) {
            const k = randInt(3, 9), val = randInt(4, 18), b = randInt(5, 25), ans = k * val + b;
            return {
              key: `alg:s1:${k}:${val}:${b}`, type: 'decimal', tag, answerLabel,
              hint: { zh: '請把未知數的數值代入計算', en: 'Substitute the given value into the expression' },
              qHTML: {
                zh: `<div class="q-stack"><div class="avg-prompt">當 ${vHTML(ch)} = ${val}，求以下代數式的值：</div><div class="q-expr-line"><span>${k}${vHTML(ch)}</span> <span class="op">+</span> <span>${b}</span></div></div>`,
                en: `<div class="q-stack"><div class="avg-prompt">When ${vHTML(ch)} = ${val}, find the value of:</div><div class="q-expr-line"><span>${k}${vHTML(ch)}</span> <span class="op">+</span> <span>${b}</span></div></div>`
              },
              qText: { zh: `當 ${ch} = ${val}，求 ${k}${ch} + ${b}`, en: `When ${ch} = ${val}, find ${k}${ch} + ${b}` },
              answerInt: ans, answerScale: 0, displayAnswer: { zh: String(ans), en: String(ans) },
              steps: {
                zh: [`把 ${ch} = ${val} 代入 ${k}${ch} + ${b}：`, `${k} × ${val} + ${b} = ${k * val} + ${b} = ${ans}`],
                en: [`Substitute ${ch} = ${val} into ${k}${ch} + ${b}:`, `${k} × ${val} + ${b} = ${k * val} + ${b} = ${ans}`]
              }
            };
          } else {
            const k = randInt(3, 12), val = randInt(3, 8), b = k * val + randInt(6, 30), ans = b - k * val;
            return {
              key: `alg:s2:${b}:${k}:${val}`, type: 'decimal', tag, answerLabel,
              hint: { zh: '請把未知數的數值代入計算', en: 'Substitute the given value into the expression' },
              qHTML: {
                zh: `<div class="q-stack"><div class="avg-prompt">當 ${vHTML(ch)} = ${val}，求以下代數式的值：</div><div class="q-expr-line"><span>${b}</span> <span class="op">−</span> <span>${k}${vHTML(ch)}</span></div></div>`,
                en: `<div class="q-stack"><div class="avg-prompt">When ${vHTML(ch)} = ${val}, find the value of:</div><div class="q-expr-line"><span>${b}</span> <span class="op">−</span> <span>${k}${vHTML(ch)}</span></div></div>`
              },
              qText: { zh: `當 ${ch} = ${val}，求 ${b} − ${k}${ch}`, en: `When ${ch} = ${val}, find ${b} − ${k}${ch}` },
              answerInt: ans, answerScale: 0, displayAnswer: { zh: String(ans), en: String(ans) },
              steps: {
                zh: [`把 ${ch} = ${val} 代入 ${b} − ${k}${ch}：`, `${b} − ${k} × ${val} = ${b} − ${k * val} = ${ans}`],
                en: [`Substitute ${ch} = ${val} into ${b} − ${k}${ch}:`, `${b} − ${k} × ${val} = ${b} − ${k * val} = ${ans}`]
              }
            };
          }
        } else if (subType === 'twoVar') {
          const k = randInt(2, 6), dInt = randInt(15, 85), dStr = formatScaledDecimal(dInt, 1);
          const div = pick([2, 3, 4, 5, 6, 11]), q = randInt(2, 8), cVal = div * q;
          const ansInt = k * dInt + q * 10, ansStr = formatScaledDecimal(ansInt, 1);
          const fracC = `<span class="math-term"><span class="frac"><span class="num">${vHTML('c')}</span><span class="den">${div}</span></span></span>`;
          return {
            key: `alg:two:${k}:${dStr}:${cVal}:${div}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '請把兩個未知數分別代入計算', en: 'Substitute both variables carefully' },
            qHTML: {
              zh: `<div class="q-stack"><div class="avg-prompt">當 ${vHTML('c')} = ${cVal} 和 ${vHTML('d')} = ${dStr}，求以下代數式的值：</div><div class="q-expr-line"><span>${k}${vHTML('d')}</span> <span class="op">+</span> ${fracC}</div></div>`,
              en: `<div class="q-stack"><div class="avg-prompt">When ${vHTML('c')} = ${cVal} and ${vHTML('d')} = ${dStr}, find the value of:</div><div class="q-expr-line"><span>${k}${vHTML('d')}</span> <span class="op">+</span> ${fracC}</div></div>`
            },
            qText: { zh: `當 c = ${cVal}, d = ${dStr}，求 ${k}d + c/${div}`, en: `When c = ${cVal}, d = ${dStr}, find ${k}d + c/${div}` },
            answerInt: ansInt, answerScale: 1, displayAnswer: { zh: ansStr, en: ansStr },
            steps: {
              zh: [`把 c = ${cVal} 和 d = ${dStr} 代入：${k} × ${dStr} + ${cVal} ÷ ${div}`, `先乘除後加減：${formatScaledDecimal(k * dInt, 1)} + ${q} = ${ansStr}`],
              en: [`Substitute c = ${cVal} and d = ${dStr}: ${k} × ${dStr} + ${cVal} ÷ ${div}`, `Multiply and divide first: ${formatScaledDecimal(k * dInt, 1)} + ${q} = ${ansStr}`]
            }
          };
        } else if (subType === 'simplify') {
          const ch = pick(['e', 'd', 'a', 'k']);
          const k1 = randInt(14, 34), k2 = randInt(4, k1 - 4), diffK = k1 - k2, b = randInt(4, 20);
          const isDec = Math.random() < 0.4;
          const valInt = isDec ? randInt(1, 5) * 10 + 5 : randInt(3, 12), valScale = isDec ? 1 : 0;
          const valStr = formatScaledDecimal(valInt, valScale);
          const ansInt = diffK * valInt + b * (isDec ? 10 : 1), ansStr = formatScaledDecimal(ansInt, valScale);
          return {
            key: `alg:simp:${k1}:${k2}:${b}:${valStr}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '先化簡同類項，再代入計算會更快！', en: 'Combine like terms first, then substitute!' },
            qHTML: {
              zh: `<div class="q-stack"><div class="avg-prompt">先化簡再求值：當 ${vHTML(ch)} = ${valStr}，求</div><div class="q-expr-line"><span>${k1}${vHTML(ch)}</span> <span class="op">+</span> <span>${b}</span> <span class="op">−</span> <span>${k2}${vHTML(ch)}</span></div></div>`,
              en: `<div class="q-stack"><div class="avg-prompt">Simplify first, then evaluate when ${vHTML(ch)} = ${valStr}:</div><div class="q-expr-line"><span>${k1}${vHTML(ch)}</span> <span class="op">+</span> <span>${b}</span> <span class="op">−</span> <span>${k2}${vHTML(ch)}</span></div></div>`
            },
            qText: { zh: `當 ${ch} = ${valStr}，求 ${k1}${ch} + ${b} − ${k2}${ch}`, en: `When ${ch} = ${valStr}, find ${k1}${ch} + ${b} − ${k2}${ch}` },
            answerInt: ansInt, answerScale: valScale, displayAnswer: { zh: ansStr, en: ansStr },
            steps: {
              zh: [`先合併同類項：(${k1} − ${k2})${ch} + ${b} = ${diffK}${ch} + ${b}`, `把 ${ch} = ${valStr} 代入：${diffK} × ${valStr} + ${b} = ${ansStr}`],
              en: [`Combine like terms: (${k1} − ${k2})${ch} + ${b} = ${diffK}${ch} + ${b}`, `Substitute ${ch} = ${valStr}: ${diffK} × ${valStr} + ${b} = ${ansStr}`]
            }
          };
        } else {
          const buyer = pickName();
          const item = pick([
            { zh: '襯衣', m: '件', en: 'shirt', pl: 'shirts' },
            { zh: '故事書', m: '本', en: 'storybook', pl: 'storybooks' },
            { zh: '運動水壺', m: '個', en: 'water bottle', pl: 'water bottles' },
            { zh: '拼圖', m: '盒', en: 'puzzle box', pl: 'puzzle boxes' }
          ]);
          const price = randInt(45, 130), qty = randInt(2, 4);
          const paid = Math.ceil((price * qty + 30) / 100) * 100, change = paid - price * qty;
          return {
            key: `alg:w:${item.en}:${paid}:${qty}:${price}`, type: 'decimal', tag,
            hint: { zh: '請輸入找回的金額（單位：元）', en: 'Enter the change in dollars ($)' },
            answerLabel: { zh: '答案（元）', en: 'Answer ($)' },
            qHTML: {
              zh: renderWordBox(`${item.zh}每${item.m}售 ${vHTML('t')} 元，${buyer.zh}買了 ${hl(qty)} ${item.m}，付了 ${hl(paid)} 元，可找回 (${paid} − ${qty}${vHTML('t')}) 元。當 ${vHTML('t')} = ${hl(price)} 時，可找回多少元？`, '🏷️ 生活代數'),
              en: renderWordBox(`Each ${item.en} costs $${vHTML('t')}. ${buyer.en} buys ${hl(qty)} ${item.pl} and pays $${hl(paid)}, getting $(${paid} − ${qty}${vHTML('t')}) in change. When ${vHTML('t')} = ${hl(price)}, how much change is left?`, '🏷️ Real-Life Algebra')
            },
            qText: { zh: `買 ${qty} ${item.m} t 元${item.zh}付 ${paid} 元，t = ${price} 時找回多少元`, en: `Change from $${paid} for ${qty} ${item.pl} at $${price} each` },
            answerInt: change, answerScale: 0, displayAnswer: { zh: String(change), en: String(change) },
            steps: {
              zh: [`把 t = ${price} 代入代數式 ${paid} − ${qty}t：`, `${paid} − ${qty} × ${price} = ${paid} − ${qty * price} = ${change}（元）`],
              en: [`Substitute t = ${price} into ${paid} − ${qty}t:`, `${paid} − ${qty} × ${price} = ${paid} − ${qty * price} = $${change}`]
            }
          };
        }
      }

      // ==========================================
      // 單元 5：解方程
      // ==========================================
      function generateEquationQuestion(diff = 'standard') {
        if (Math.random() < 0.28) return genSchoolStage2(diff, ['eqIdentify', 'eqConcept', 'eqCompare']);
        const form = diff === 'basic'
          ? pick(['axPlusB', 'paren', 'combineSame', 'fracAddEq'])
          : (diff === 'advanced'
            ? pick(['paren', 'fracNum', 'combineBoth', 'fracAddEq', 'decEq', 'decEq'])
            : pick(['axPlusB', 'paren', 'fracNum', 'combineSame', 'combineBoth', 'fracAddEq', 'decEq']));
        const varHTML = '<span class="math-var">x</span>';
        const tag = { zh: '解方程', en: 'Solving Equations' };
        const answerLabel = { zh: 'x =', en: 'x =' };

        if (form === 'fracAddEq') {
          const sign = pick(['+', '-']), a = pick([2, 3, 4, 5, 6]), q = randInt(4, 14), x = a * q;
          const b = sign === '+' ? randInt(3, 18) : randInt(2, q - 1);
          const c = sign === '+' ? q + b : q - b;
          const opSym = sign === '+' ? '+' : '−', invSym = sign === '+' ? '−' : '+';
          const exprHTML = `<span class="math-term"><span class="frac"><span class="num">${varHTML}</span><span class="den">${a}</span></span></span> <span class="op">${opSym}</span> <span>${b}</span> <span class="op">=</span> <span>${c}</span>`;
          const exprText = `x/${a} ${opSym} ${b} = ${c}`;
          return {
            key: `eq:fadd:${a}:${sign}:${b}:${c}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '先移走常數項，再兩邊同乘以分母！', en: 'Transpose the constant first, then multiply by the denominator!' },
            qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
            answerInt: x, answerScale: 0, displayAnswer: { zh: String(x), en: String(x) },
            steps: {
              zh: [`先把 ${opSym} ${b} 移到等號右邊：x/${a} = ${c} ${invSym} ${b} = ${q}`, `兩邊同乘以 ${a}：x = ${q} × ${a} = ${x}`],
              en: [`Transpose ${opSym} ${b}: x/${a} = ${c} ${invSym} ${b} = ${q}`, `Multiply both sides by ${a}: x = ${q} × ${a} = ${x}`]
            }
          };
        }

        if (form === 'decEq') {
          const sign = pick(['+', '-']), a = pick([2, 3, 4, 5]), x = randInt(3, 12);
          const bInt = randInt(12, 48); // 1.2 to 4.8
          const axInt = a * x * 10;
          const cInt = sign === '+' ? axInt + bInt : axInt - bInt;
          const bStr = formatScaledDecimal(bInt, 1), cStr = formatScaledDecimal(cInt, 1), axStr = formatScaledDecimal(axInt, 1);
          const opSym = sign === '+' ? '+' : '−', invSym = sign === '+' ? '−' : '+';
          const exprHTML = `<span>${a}${varHTML}</span> <span class="op">${opSym}</span> <span>${bStr}</span> <span class="op">=</span> <span>${cStr}</span>`;
          const exprText = `${a}x ${opSym} ${bStr} = ${cStr}`;
          return {
            key: `eq:dec:${a}:${sign}:${bStr}:${cStr}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '含有小數的方程，同樣先移項再除以係數！', en: 'Transpose the decimal term first, then divide!' },
            qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
            answerInt: x, answerScale: 0, displayAnswer: { zh: String(x), en: String(x) },
            steps: {
              zh: [`移項計算小數：${a}x = ${cStr} ${invSym} ${bStr} = ${axStr}`, `兩邊同除以 ${a}：x = ${axStr} ÷ ${a} = ${x}`],
              en: [`Transpose: ${a}x = ${cStr} ${invSym} ${bStr} = ${axStr}`, `Divide both sides by ${a}: x = ${axStr} ÷ ${a} = ${x}`]
            }
          };
        }

        if (form === 'axPlusB') {
          const sign = pick(['+', '-']), a = pick([2, 3, 4, 5, 6, 7, 8, 9]), x = randInt(2, 15), ax = a * x;
          const b = sign === '+' ? randInt(3, 24) : randInt(3, Math.min(20, ax - 2));
          const c = sign === '+' ? ax + b : ax - b;
          const opSym = sign === '+' ? '+' : '−', invSym = sign === '+' ? '−' : '+';
          const exprHTML = `<span>${a}${varHTML}</span> <span class="op">${opSym}</span> <span>${b}</span> <span class="op">=</span> <span>${c}</span>`;
          const exprText = `${a}x ${opSym} ${b} = ${c}`;
          return {
            key: `eq:axb:${a}:${sign}:${b}:${c}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '請算出未知數 x 的值', en: 'Find the value of x' },
            qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
            answerInt: x, answerScale: 0, displayAnswer: { zh: String(x), en: String(x) },
            steps: {
              zh: [`移項：${a}x = ${c} ${invSym} ${b} = ${ax}`, `兩邊同除以 ${a}：x = ${ax} ÷ ${a} = ${x}`],
              en: [`Transpose ${opSym} ${b}: ${a}x = ${c} ${invSym} ${b} = ${ax}`, `Divide both sides by ${a}: x = ${ax} ÷ ${a} = ${x}`]
            }
          };
        } else if (form === 'paren') {
          const sign = pick(['+', '-']), a = pick([2, 3, 4, 5, 6]), b = randInt(2, 12), inner = randInt(4, 16);
          const x = sign === '+' ? inner - b : inner + b;
          const safeX = x > 0 ? x : inner + b, safeSign = x > 0 ? sign : '-';
          const finalInner = safeSign === '+' ? safeX + b : safeX - b, c = a * finalInner;
          const opSym = safeSign === '+' ? '+' : '−', invSym = safeSign === '+' ? '−' : '+';
          const exprHTML = `<span>${a}(${varHTML} <span class="op">${opSym}</span> ${b})</span> <span class="op">=</span> <span>${c}</span>`;
          const exprText = `${a}(x ${opSym} ${b}) = ${c}`;
          return {
            key: `eq:par:${a}:${safeSign}:${b}:${c}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '請算出未知數 x 的值', en: 'Find the value of x' },
            qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
            answerInt: safeX, answerScale: 0, displayAnswer: { zh: String(safeX), en: String(safeX) },
            steps: {
              zh: [`先把等號兩邊同除以 ${a}：x ${opSym} ${b} = ${c} ÷ ${a} = ${finalInner}`, `移項求未知數：x = ${finalInner} ${invSym} ${b} = ${safeX}`],
              en: [`Divide both sides by ${a} first: x ${opSym} ${b} = ${c} ÷ ${a} = ${finalInner}`, `Transpose to solve for x: x = ${finalInner} ${invSym} ${b} = ${safeX}`]
            }
          };
        } else if (form === 'fracNum') {
          const sign = pick(['+', '-']), a = pick([2, 3, 4, 5, 6]), c = randInt(4, 15), numVal = a * c;
          const b = randInt(3, Math.min(18, numVal - 2)), x = sign === '+' ? numVal - b : numVal + b;
          const opSym = sign === '+' ? '+' : '−', invSym = sign === '+' ? '−' : '+';
          const exprHTML = `<span class="math-term"><span class="frac"><span class="num">${varHTML} ${opSym} ${b}</span><span class="den">${a}</span></span></span> <span class="op">=</span> <span>${c}</span>`;
          const exprText = `(x ${opSym} ${b})/${a} = ${c}`;
          return {
            key: `eq:fnum:${a}:${sign}:${b}:${c}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '請算出未知數 x 的值', en: 'Find the value of x' },
            qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
            answerInt: x, answerScale: 0, displayAnswer: { zh: String(x), en: String(x) },
            steps: {
              zh: [`先把等號兩邊同乘以 ${a}：x ${opSym} ${b} = ${c} × ${a} = ${numVal}`, `移項求未知數：x = ${numVal} ${invSym} ${b} = ${x}`],
              en: [`Multiply both sides by ${a} first: x ${opSym} ${b} = ${c} × ${a} = ${numVal}`, `Transpose to solve for x: x = ${numVal} ${invSym} ${b} = ${x}`]
            }
          };
        } else if (form === 'combineSame') {
          const k1 = randInt(10, 22), k2 = randInt(2, k1 - 3), diff = k1 - k2, x = randInt(3, 18), c = diff * x;
          const exprHTML = `<span>${k1}${varHTML}</span> <span class="op">−</span> <span>${k2}${varHTML}</span> <span class="op">=</span> <span>${c}</span>`;
          const exprText = `${k1}x − ${k2}x = ${c}`;
          return {
            key: `eq:cs:${k1}:${k2}:${c}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '先合併同類項，再求 x 的值', en: 'Combine like terms first, then solve for x' },
            qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
            answerInt: x, answerScale: 0, displayAnswer: { zh: String(x), en: String(x) },
            steps: {
              zh: [`先合併同類項：(${k1} − ${k2})x = ${diff}x`, `原方程變成 ${diff}x = ${c}`, `兩邊同除以 ${diff}：x = ${c} ÷ ${diff} = ${x}`],
              en: [`Combine like terms: (${k1} − ${k2})x = ${diff}x`, `The equation becomes ${diff}x = ${c}`, `Divide both sides by ${diff}: x = ${c} ÷ ${diff} = ${x}`]
            }
          };
        } else {
          const k1 = randInt(6, 16), k2 = randInt(2, 7), sumK = k1 + k2, x = randInt(3, 12), c = sumK * x;
          const exprHTML = `<span>${k1}${varHTML}</span> <span class="op">=</span> <span>${c}</span> <span class="op">−</span> <span>${k2}${varHTML}</span>`;
          const exprText = `${k1}x = ${c} − ${k2}x`;
          return {
            key: `eq:cb:${k1}:${k2}:${c}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '把含 x 的項移到同一邊再合併！', en: 'Move all x-terms to one side first!' },
            qHTML: { zh: exprHTML, en: exprHTML }, qText: { zh: exprText, en: exprText },
            answerInt: x, answerScale: 0, displayAnswer: { zh: String(x), en: String(x) },
            steps: {
              zh: [`把 − ${k2}x 移到左邊變成 + ${k2}x：${k1}x + ${k2}x = ${c}`, `合併同類項：${sumK}x = ${c}`, `兩邊同除以 ${sumK}：x = ${c} ÷ ${sumK} = ${x}`],
              en: [`Move − ${k2}x to the left as + ${k2}x: ${k1}x + ${k2}x = ${c}`, `Combine like terms: ${sumK}x = ${c}`, `Divide both sides by ${sumK}: x = ${c} ÷ ${sumK} = ${x}`]
            }
          };
        }
      }

      // ==========================================
      // 單元 6：用方程解決問題
      // ==========================================
      function generateEqWordQuestion(diff = 'standard') {
        if (Math.random() < 0.25) return genSchoolStage2(diff, ['eqWriteOnly']);
        const subType = diff === 'basic'
          ? pick(['stationery', 'age', 'perimeter', 'readingPlan'])
          : (diff === 'advanced'
            ? pick(['ribbonDec', 'sumMultiple', 'diffMultiple', 'shareRem', 'readingPlan'])
            : pick(['stationery', 'age', 'perimeter', 'ribbonDec', 'sumMultiple', 'diffMultiple', 'shareRem', 'readingPlan']));
        const tag = { zh: '用方程解決問題', en: 'Word Problems with Equations' };

        if (subType === 'shareRem') {
          const host = pickAdult();
          const kids = randInt(5, 9), each = randInt(4, 11), rem = randInt(2, kids - 1);
          const total = kids * each + rem;
          const treat = pick([
            { zh: '水果糖', m: '粒', en: 'sweets' },
            { zh: '貼紙', m: '張', en: 'stickers' },
            { zh: '手工紙', m: '張', en: 'origami sheets' }
          ]);
          return {
            key: `eqw:share:${treat.en}:${kids}:${each}:${rem}`, type: 'decimal', tag,
            hint: { zh: `請輸入每人分得的數量（單位：${treat.m}）`, en: `Enter the number of ${treat.en} per student` },
            answerLabel: { zh: `每人（${treat.m}）`, en: 'Each' },
            qHTML: {
              zh: renderWordBox(`${host.zh}有 ${hl(total)} ${treat.m}${treat.zh}，平均分給 ${hl(kids)} 位小朋友後，還餘下 ${hl(rem)} ${treat.m}。每位小朋友分得${treat.zh}多少${treat.m}？`, '🍬 平分餘數'),
              en: renderWordBox(`${host.en} had ${hl(total)} ${treat.en}. After sharing them equally among ${hl(kids)} children, ${hl(rem)} were left over. How many ${treat.en} did each child get?`, '🍬 Equal Sharing')
            },
            qText: { zh: `${total} ${treat.m}${treat.zh}分給 ${kids} 人餘 ${rem} ${treat.m}，求每人份數`, en: `${total} ${treat.en} shared by ${kids} kids, ${rem} left` },
            answerInt: each, answerScale: 0, displayAnswer: { zh: String(each), en: String(each) },
            steps: {
              zh: [
                `【設未知數】設每位小朋友分得 x ${treat.m}。`,
                `【列出方程】${kids}x + ${rem} = ${total}`,
                `【解方程】${kids}x = ${total} − ${rem} = ${kids * each}，x = ${kids * each} ÷ ${kids} = ${each}`,
                `【答案】每位小朋友分得 ${each} ${treat.m}。`
              ],
              en: [
                `[Let x] Let x be the number each child gets.`,
                `[Equation] ${kids}x + ${rem} = ${total}`,
                `[Solve] ${kids}x = ${total} − ${rem} = ${kids * each}, so x = ${each}`,
                `[Answer] Each child gets ${each} ${treat.en}.`
              ]
            }
          };
        }

        if (subType === 'readingPlan') {
          const reader = pickName();
          const days = randInt(4, 7), perDay = randInt(12, 26), rem = randInt(15, 45);
          const total = days * perDay + rem;
          return {
            key: `eqw:read:${days}:${perDay}:${rem}`, type: 'decimal', tag,
            hint: { zh: '請輸入每天閱讀的頁數（單位：頁）', en: 'Enter the number of pages read per day' },
            answerLabel: { zh: '每天（頁）', en: 'Pages/day' },
            qHTML: {
              zh: renderWordBox(`一本故事書共有 ${hl(total)} 頁，${reader.zh}連續 ${hl(days)} 天每天看相同頁數後，還有 ${hl(rem)} 頁未看。${reader.zh}平均每天看多少頁？`, '📖 閱讀進度'),
              en: renderWordBox(`A storybook has ${hl(total)} pages. After reading the same number of pages each day for ${hl(days)} days, ${reader.en} has ${hl(rem)} pages left. How many pages did ${reader.en} read per day?`, '📖 Reading Plan')
            },
            qText: { zh: `書共 ${total} 頁，看 ${days} 天餘 ${rem} 頁，求每天頁數`, en: `${total}-page book, ${days} days read, ${rem} left. Pages/day?` },
            answerInt: perDay, answerScale: 0, displayAnswer: { zh: String(perDay), en: String(perDay) },
            steps: {
              zh: [
                `【設未知數】設每天看 x 頁。`,
                `【列出方程】${days}x + ${rem} = ${total}`,
                `【解方程】${days}x = ${total} − ${rem} = ${days * perDay}，x = ${days * perDay} ÷ ${days} = ${perDay}`,
                `【答案】平均每天看 ${perDay} 頁。`
              ],
              en: [
                `[Let x] Let x be the pages read per day.`,
                `[Equation] ${days}x + ${rem} = ${total}`,
                `[Solve] ${days}x = ${total} − ${rem} = ${days * perDay}, so x = ${perDay}`,
                `[Answer] ${reader.en} read ${perDay} pages per day.`
              ]
            }
          };
        }

        if (subType === 'stationery') {
          const buyer = pickAdult();
          const item = pick([
            { zh: '原子筆', m: '枝', en: 'pen', pl: 'pens' },
            { zh: '筆記簿', m: '本', en: 'notebook', pl: 'notebooks' },
            { zh: '曲奇', m: '盒', en: 'box of cookies', pl: 'boxes of cookies' },
            { zh: '彩色筆', m: '盒', en: 'box of crayons', pl: 'boxes of crayons' },
            { zh: '果汁', m: '瓶', en: 'bottle of juice', pl: 'bottles of juice' }
          ]);
          const qty = randInt(3, 6), price = randInt(12, 38), cost = qty * price;
          const paid = Math.ceil((cost + 15) / 50) * 50, change = paid - cost;
          return {
            key: `eqw:stat:${item.en}:${qty}:${price}:${paid}`, type: 'decimal', tag,
            hint: { zh: '請輸入最終答案數字（單位：元）', en: 'Enter the unit price in dollars ($)' },
            answerLabel: { zh: '答案（元）', en: 'Answer ($)' },
            qHTML: {
              zh: renderWordBox(`${buyer.zh}帶了 ${hl(paid)} 元，買了 ${hl(qty)} ${item.m}價錢相同的${item.zh}後，找回 ${hl(change)} 元。每${item.m}${item.zh}售多少元？`, '🛒 購物找續'),
              en: renderWordBox(`${buyer.en} had $${hl(paid)}. After buying ${hl(qty)} identical ${item.pl}, $${hl(change)} was returned in change. How much does each ${item.en} cost?`, '🛒 Shopping')
            },
            qText: { zh: `帶 ${paid} 元買 ${qty} ${item.m}${item.zh}找回 ${change} 元，求單價`, en: `Paid $${paid} for ${qty} ${item.pl}, change $${change}. Find unit price.` },
            answerInt: price, answerScale: 0, displayAnswer: { zh: String(price), en: String(price) },
            steps: {
              zh: [
                `【設未知數】設每${item.m}${item.zh}售 x 元。`,
                `【列出方程】${qty}x + ${change} = ${paid}`,
                `【解方程】${qty}x = ${paid} − ${change} = ${cost}，x = ${cost} ÷ ${qty} = ${price}`,
                `【答案】每${item.m}${item.zh}售 ${price} 元。`
              ],
              en: [
                `[Let x] Let $x be the price of each ${item.en}.`,
                `[Equation] ${qty}x + ${change} = ${paid}`,
                `[Solve] ${qty}x = ${paid} − ${change} = ${cost}, so x = ${cost} ÷ ${qty} = ${price}`,
                `[Answer] Each ${item.en} costs $${price}.`
              ]
            }
          };
        } else if (subType === 'age') {
          const child = pickName();
          const elder = pick([
            { zh: '爸爸', en: 'Dad' }, { zh: '媽媽', en: 'Mum' },
            { zh: '叔叔', en: 'Uncle' }, { zh: '姑媽', en: 'Aunt' }
          ]);
          const k = pick([3, 4]), childAge = randInt(9, 13), diff = randInt(2, 7), parentAge = k * childAge + diff;
          return {
            key: `eqw:age:${k}:${childAge}:${diff}`, type: 'decimal', tag,
            hint: { zh: '請輸入最終答案數字（單位：歲）', en: 'Enter the age (years)' },
            answerLabel: { zh: '答案（歲）', en: 'Answer (yrs)' },
            qHTML: {
              zh: renderWordBox(`${elder.zh}今年的年齡是${child.zh}的 ${hl(k)} 倍多 ${hl(diff)} 歲。已知${elder.zh}今年 ${hl(parentAge)} 歲，${child.zh}今年多少歲？`, '🎂 年齡謎題'),
              en: renderWordBox(`${elder.en}'s age is ${hl(diff)} years more than ${hl(k)} times ${child.en}'s age. ${elder.en} is ${hl(parentAge)} years old this year. How old is ${child.en}?`, '🎂 Age Puzzle')
            },
            qText: { zh: `${elder.zh} ${parentAge} 歲，是${child.zh}的 ${k} 倍多 ${diff} 歲，求年齡`, en: `${elder.en} is ${parentAge}, which is ${k}x + ${diff} of ${child.en}'s age.` },
            answerInt: childAge, answerScale: 0, displayAnswer: { zh: String(childAge), en: String(childAge) },
            steps: {
              zh: [
                `【設未知數】設${child.zh}今年 x 歲。`,
                `【列出方程】${k}x + ${diff} = ${parentAge}`,
                `【解方程】${k}x = ${parentAge} − ${diff} = ${k * childAge}，x = ${childAge}`,
                `【答案】${child.zh}今年 ${childAge} 歲。`
              ],
              en: [
                `[Let x] Let x be ${child.en}'s age.`,
                `[Equation] ${k}x + ${diff} = ${parentAge}`,
                `[Solve] ${k}x = ${parentAge} − ${diff} = ${k * childAge}, so x = ${childAge}`,
                `[Answer] ${child.en} is ${childAge} years old.`
              ]
            }
          };
        } else if (subType === 'perimeter') {
          const obj = pick([
            { zh: '長方形畫框', en: 'rectangular photo frame' },
            { zh: '長方形書桌桌面', en: 'rectangular desktop' },
            { zh: '長方形海報', en: 'rectangular poster' },
            { zh: '長方形白板', en: 'rectangular whiteboard' }
          ]);
          const wid = randInt(6, 15), len = wid + randInt(4, 12), peri = (len + wid) * 2;
          return {
            key: `eqw:peri:${obj.en}:${len}:${wid}`, type: 'decimal', tag,
            hint: { zh: '請輸入長方形的長（單位：厘米）', en: 'Enter the length in cm' },
            answerLabel: { zh: '長（厘米）', en: 'Length (cm)' },
            qHTML: {
              zh: renderWordBox(`一個${obj.zh}的周長是 ${hl(peri)} 厘米，闊是 ${hl(wid)} 厘米，它的長是多少厘米？`, '📏 圖形周長'),
              en: renderWordBox(`The perimeter of a ${obj.en} is ${hl(peri)} cm and its width is ${hl(wid)} cm. What is its length in cm?`, '📏 Perimeter')
            },
            qText: { zh: `${obj.zh}周長 ${peri} 厘米，闊 ${wid} 厘米，求長`, en: `${obj.en} perimeter ${peri} cm, width ${wid} cm. Find length.` },
            answerInt: len, answerScale: 0, displayAnswer: { zh: String(len), en: String(len) },
            steps: {
              zh: [
                `【設未知數】設${obj.zh}的長是 x 厘米。`,
                `【列出方程】2(x + ${wid}) = ${peri}`,
                `【解方程】x + ${wid} = ${peri / 2}，x = ${peri / 2} − ${wid} = ${len}`,
                `【答案】長是 ${len} 厘米。`
              ],
              en: [
                `[Let x] Let x cm be the length.`,
                `[Equation] 2(x + ${wid}) = ${peri}`,
                `[Solve] x + ${wid} = ${peri / 2}, so x = ${peri / 2} − ${wid} = ${len}`,
                `[Answer] The length is ${len} cm.`
              ]
            }
          };
        } else if (subType === 'ribbonDec') {
          const maker = pickName();
          const mat = pick([
            { zh: '絲帶', itemZh: '份禮物', en: 'ribbon', itemEn: 'gift', itemPl: 'gifts' },
            { zh: '彩繩', itemZh: '個蝴蝶結', en: 'craft cord', itemEn: 'bow', itemPl: 'bows' },
            { zh: '花布', itemZh: '個筆袋', en: 'fabric strip', itemEn: 'pouch', itemPl: 'pouches' }
          ]);
          const qty = randInt(4, 8), eachInt = randInt(4, 12), remInt = randInt(2, 9);
          const totalInt = qty * eachInt + remInt;
          const totalStr = formatScaledDecimal(totalInt, 1), remStr = formatScaledDecimal(remInt, 1), eachStr = formatScaledDecimal(eachInt, 1), usedStr = formatScaledDecimal(qty * eachInt, 1);
          return {
            key: `eqw:rib:${mat.en}:${qty}:${eachStr}:${remStr}`, type: 'decimal', tag,
            hint: { zh: '請輸入答案（單位：米）', en: 'Enter the length in m' },
            answerLabel: { zh: '答案（米）', en: 'Answer (m)' },
            qHTML: {
              zh: renderWordBox(`一條${mat.zh}長 ${hl(totalStr)} 米。${maker.zh}用它製作了 ${hl(qty)} ${mat.itemZh}後，還餘 ${hl(remStr)} 米。平均每${mat.itemZh}用去${mat.zh}多少米？`, '🎨 手作測量'),
              en: renderWordBox(`A ${mat.en} is ${hl(totalStr)} m long. After ${maker.en} makes ${hl(qty)} identical ${mat.itemPl}, ${hl(remStr)} m is left. How many metres are used for each ${mat.itemEn}?`, '🎨 Crafts')
            },
            qText: { zh: `${mat.zh}長 ${totalStr} 米，做 ${qty} ${mat.itemZh}餘 ${remStr} 米，求每份長度`, en: `${totalStr} m ${mat.en} for ${qty} ${mat.itemPl} with ${remStr} m left.` },
            answerInt: eachInt, answerScale: 1, displayAnswer: { zh: eachStr, en: eachStr },
            steps: {
              zh: [
                `【設未知數】設每${mat.itemZh}需用${mat.zh} x 米。`,
                `【列出方程】${qty}x + ${remStr} = ${totalStr}`,
                `【解方程】${qty}x = ${totalStr} − ${remStr} = ${usedStr}，x = ${usedStr} ÷ ${qty} = ${eachStr}`,
                `【答案】每${mat.itemZh}需用${mat.zh} ${eachStr} 米。`
              ],
              en: [
                `[Let x] Let x m be the ${mat.en} used per ${mat.itemEn}.`,
                `[Equation] ${qty}x + ${remStr} = ${totalStr}`,
                `[Solve] ${qty}x = ${totalStr} − ${remStr} = ${usedStr}, so x = ${usedStr} ÷ ${qty} = ${eachStr}`,
                `[Answer] Each ${mat.itemEn} needs ${eachStr} m.`
              ]
            }
          };
        } else if (subType === 'sumMultiple') {
          const sc = pick([
            { zhA: '上層座位', zhB: '下層座位', placeZh: '某劇院', m: '個', enA: 'upper-deck seats', enB: 'lower-deck seats', placeEn: 'A theatre' },
            { zhA: '中文書', zhB: '英文書', placeZh: '課室圖書角', m: '本', enA: 'Chinese books', enB: 'English books', placeEn: 'A class library' },
            { zhA: '蘋果樹', zhB: '橙樹', placeZh: '一個果園', m: '棵', enA: 'apple trees', enB: 'orange trees', placeEn: 'An orchard' }
          ]);
          const k = pick([2, 3, 4]), lower = randInt(18, 42), total = (k + 1) * lower;
          return {
            key: `eqw:sumM:${sc.enB}:${k}:${lower}`, type: 'decimal', tag,
            hint: { zh: `請輸入${sc.zhB}的數量（單位：${sc.m}）`, en: `Enter the number of ${sc.enB}` },
            answerLabel: { zh: `答案（${sc.m}）`, en: 'Answer' },
            qHTML: {
              zh: renderWordBox(`${sc.placeZh}的${sc.zhA}是${sc.zhB}的 ${hl(k)} 倍。若兩者共有 ${hl(total)} ${sc.m}，${sc.zhB}有多少${sc.m}？`, '⚖️ 和倍問題'),
              en: renderWordBox(`${sc.placeEn} has ${hl(k)} times as many ${sc.enA} as ${sc.enB}. If there are ${hl(total)} in total, how many ${sc.enB} are there?`, '⚖️ Sum & Multiple')
            },
            qText: { zh: `${sc.zhA}是${sc.zhB}的 ${k} 倍，共有 ${total} ${sc.m}，求${sc.zhB}`, en: `${sc.enA} = ${k} × ${sc.enB}, total ${total}. Find ${sc.enB}.` },
            answerInt: lower, answerScale: 0, displayAnswer: { zh: String(lower), en: String(lower) },
            steps: {
              zh: [
                `【設未知數】設${sc.zhB}有 x ${sc.m}，則${sc.zhA}有 ${k}x ${sc.m}。`,
                `【列出方程】x + ${k}x = ${total}`,
                `【解方程】${k + 1}x = ${total}，x = ${total} ÷ ${k + 1} = ${lower}`,
                `【答案】${sc.zhB}有 ${lower} ${sc.m}。`
              ],
              en: [
                `[Let x] Let x be the number of ${sc.enB}. Then ${sc.enA} = ${k}x.`,
                `[Equation] x + ${k}x = ${total}`,
                `[Solve] ${k + 1}x = ${total}, so x = ${total} ÷ ${k + 1} = ${lower}`,
                `[Answer] There are ${lower} ${sc.enB}.`
              ]
            }
          };
        } else {
          const sc = pick([
            { zhAll: '全班共有學生', zhLess: '女生', zhMore: '男生', m: '人', enAll: 'students in a class', enLess: 'girls', enMore: 'boys' },
            { zhAll: '體育室共有球類', zhLess: '籃球', zhMore: '足球', m: '個', enAll: 'balls in the gym', enLess: 'basketballs', enMore: 'footballs' },
            { zhAll: '盒子裏共有彈珠', zhLess: '藍彈珠', zhMore: '紅彈珠', m: '粒', enAll: 'marbles in a box', enLess: 'blue marbles', enMore: 'red marbles' }
          ]);
          const girls = randInt(14, 22), diff = pick([4, 6, 8]), boys = girls + diff, total = girls + boys;
          return {
            key: `eqw:diffM:${sc.enLess}:${girls}:${diff}`, type: 'decimal', tag,
            hint: { zh: `請輸入${sc.zhLess}數量（單位：${sc.m}）`, en: `Enter the number of ${sc.enLess}` },
            answerLabel: { zh: `${sc.zhLess}（${sc.m}）`, en: sc.enLess },
            qHTML: {
              zh: renderWordBox(`${sc.zhAll} ${hl(total)} ${sc.m}，${sc.zhLess}比${sc.zhMore}少 ${hl(diff)} ${sc.m}，${sc.zhLess}有多少${sc.m}？`, '⚖️ 和差問題'),
              en: renderWordBox(`There are ${hl(total)} ${sc.enAll}. There are ${hl(diff)} fewer ${sc.enLess} than ${sc.enMore}. How many ${sc.enLess} are there?`, '⚖️ Sum & Difference')
            },
            qText: { zh: `共有 ${total} ${sc.m}，${sc.zhLess}比${sc.zhMore}少 ${diff} ${sc.m}，求${sc.zhLess}`, en: `${total} total, ${diff} fewer ${sc.enLess} than ${sc.enMore}. Find ${sc.enLess}.` },
            answerInt: girls, answerScale: 0, displayAnswer: { zh: String(girls), en: String(girls) },
            steps: {
              zh: [
                `【設未知數】設${sc.zhLess}有 x ${sc.m}，則${sc.zhMore}有 (x + ${diff}) ${sc.m}。`,
                `【列出方程】x + (x + ${diff}) = ${total}`,
                `【解方程】2x + ${diff} = ${total}，2x = ${total - diff}，x = ${girls}`,
                `【答案】${sc.zhLess}有 ${girls} ${sc.m}。`
              ],
              en: [
                `[Let x] Let x be the number of ${sc.enLess}. Then ${sc.enMore} = x + ${diff}.`,
                `[Equation] x + (x + ${diff}) = ${total}`,
                `[Solve] 2x + ${diff} = ${total}, 2x = ${total - diff}, so x = ${girls}`,
                `[Answer] There are ${girls} ${sc.enLess}.`
              ]
            }
          };
        }
      }

      // ==========================================
      // 單元 7：認識平均數
      // ==========================================
      function generateAverageQuestion(diff = 'standard') {
        if (Math.random() < 0.30) return genSchoolStage3(diff, ['avgConcept', 'avgCompare']);
        const hasZero = diff === 'basic' ? false : (diff === 'advanced' ? (Math.random() < 0.5) : (Math.random() < 0.35));
        const count = diff === 'basic' ? pick([3, 4]) : (diff === 'advanced' ? pick([4, 5]) : (hasZero ? pick([4, 5]) : pick([3, 4, 5])));
        const isDecimal = !hasZero && (diff === 'basic' ? (Math.random() < 0.2) : (diff === 'advanced' ? (Math.random() < 0.7) : (Math.random() < 0.45)));
        const scale = isDecimal ? 1 : 0;
        const tag = { zh: '認識平均數', en: 'Understanding Averages' };

        const student = pickName();
        const useTable = Math.random() < 0.5;
        let vals = [], avgInt = 0, promptZh = '', promptEn = '', unitZh = '', unitEn = '';
        let headersZh = [], headersEn = [];

        let avgKind = 'intScore';
        if (hasZero) {
          avgKind = 'zeroTrap';
          const avg = randInt(4, 14), total = avg * count, zeros = pick([1, 2]), nonZeroCount = count - zeros;
          const base = Math.floor(total / nonZeroCount), rem = total - base * nonZeroCount;
          for (let i = 0; i < zeros; i++) vals.push(0);
          for (let i = 0; i < nonZeroCount; i++) vals.push(base + (i === 0 ? rem : 0));
          if (nonZeroCount >= 2 && vals[zeros + 1] > 2) { vals[zeros] += 2; vals[zeros + 1] -= 2; }
          avgInt = avg;
          const act = pick([
            { uZh: '本', uEn: 'books', pZh: `${student.zh}連續 ${count} 天借閱圖書的數量如下（含 0 本的日子），平均每天借閱多少本？`, pEn: `${student.en} borrowed books over ${count} days (including 0-book days). What is the daily average?` },
            { uZh: '題', uEn: 'Qs', pZh: `${student.zh}連續 ${count} 天完成的數學習題數如下（含 0 題的日子），平均每天完成多少題？`, pEn: `${student.en} completed math questions over ${count} days (including 0-question days). Find the daily average.` }
          ]);
          unitZh = act.uZh; unitEn = act.uEn; promptZh = act.pZh; promptEn = act.pEn;
          const daysZh = ['星期一', '星期二', '星期三', '星期四', '星期五'];
          const daysEn = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
          headersZh = daysZh.slice(0, count); headersEn = daysEn.slice(0, count);
        } else if (isDecimal) {
          const isTemp = Math.random() < 0.45;
          if (isTemp) {
            avgKind = 'tempDec';
            avgInt = randInt(212, 298); if (avgInt % 10 === 0) avgInt += 3;
            const offs = count === 3 ? [-5, 1, 4] : count === 4 ? [-6, -2, 3, 5] : [-8, -2, 0, 4, 6];
            vals = offs.map((o) => avgInt + o);
            unitZh = '°C'; unitEn = '°C';
            promptZh = `連續 ${count} 天中午的氣溫紀錄如下，這 ${count} 天的平均氣溫是多少 °C？`;
            promptEn = `Noon temperatures over ${count} days are shown below. What is the average temperature in °C?`;
            const daysZh = ['星期一', '星期二', '星期三', '星期四', '星期五'];
            const daysEn = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
            headersZh = daysZh.slice(0, count); headersEn = daysEn.slice(0, count);
          } else {
            avgKind = 'weightDec';
            avgInt = randInt(24, 58); if (avgInt % 10 === 0) avgInt += 4;
            const offs = count === 3 ? [-6, 2, 4] : count === 4 ? [-8, -2, 4, 6] : [-6, -4, 0, 4, 6];
            vals = offs.map((o) => avgInt + o);
            const item = pick([
              { zh: '袋水果', en: 'bags of fruit', hZh: '第', hEn: 'Bag ' },
              { zh: '個包裹', en: 'parcels', hZh: '包裹 ', hEn: 'Box ' },
              { zh: '袋大米', en: 'bags of rice', hZh: '第', hEn: 'Bag ' }
            ]);
            unitZh = '千克'; unitEn = 'kg';
            promptZh = `${count} ${item.zh}的重量如下，平均每個重多少千克？`;
            promptEn = `The weights of ${count} ${item.en} are shown below. What is the average weight in kg?`;
            headersZh = Array.from({ length: count }, (_, i) => item.hZh === '第' ? `第 ${i + 1} 袋` : `${item.hZh}${i + 1}`);
            headersEn = Array.from({ length: count }, (_, i) => `${item.hEn}${i + 1}`);
          }
        } else {
          const sc = pick([
            { kind: 'intScore', min: 68, max: 92, uZh: '分', uEn: 'pts', pZh: `${student.zh} ${count} 次數學測驗的分數如下，平均得分是多少分？`, pEn: `${student.en}'s scores in ${count} math quizzes are shown below. What is the average score?`, hZh: '次', hEn: 'Quiz ' },
            { kind: 'jumpRope', min: 75, max: 115, uZh: '下', uEn: 'jumps', pZh: `${student.zh}進行了 ${count} 次一分鐘跳繩練習，成績如下，平均每次跳多少下？`, pEn: `${student.en} did ${count} jump-rope rounds as shown below. What is the average per round?`, hZh: '次', hEn: 'Round ' },
            { kind: 'savings', min: 25, max: 65, uZh: '元', uEn: '$', pZh: `${student.zh}連續 ${count} 星期儲蓄的零用錢如下，平均每星期儲蓄多少元？`, pEn: `${student.en}'s weekly savings over ${count} weeks are shown below. What is the average per week?`, hZh: '週', hEn: 'Week ' }
          ]);
          avgKind = sc.kind;
          avgInt = randInt(sc.min, sc.max);
          const offs = count === 3 ? [-7, 2, 5] : count === 4 ? [-9, -3, 4, 8] : [-8, -4, 1, 5, 6];
          vals = offs.map((o) => avgInt + o);
          unitZh = sc.uZh; unitEn = sc.uEn; promptZh = sc.pZh; promptEn = sc.pEn;
          headersZh = Array.from({ length: count }, (_, i) => `第 ${i + 1} ${sc.hZh}`);
          headersEn = Array.from({ length: count }, (_, i) => `${sc.hEn}${i + 1}`);
        }

        for (let i = vals.length - 1; i > 0; i--) { const j = randInt(0, i); [vals[i], vals[j]] = [vals[j], vals[i]]; }
        const sumInt = vals.reduce((a, b) => a + b, 0);
        const valStrs = vals.map((v) => formatScaledDecimal(v, scale));
        const sumStr = formatScaledDecimal(sumInt, scale), avgStr = formatScaledDecimal(avgInt, scale);

        const dataHTMLZh = renderAvgDataHTML(valStrs, unitZh, headersZh, useTable);
        const dataHTMLEn = renderAvgDataHTML(valStrs, unitEn, headersEn, useTable);

        return {
          key: `avg:${avgKind}:${valStrs.join(',')}`, type: 'decimal', tag,
          hint: { zh: `請輸入平均數（單位：${unitZh}，不需輸入單位）`, en: `Enter the average (${unitEn}, number only)` },
          answerLabel: { zh: `平均（${unitZh}）`, en: `Avg (${unitEn})` },
          qHTML: {
            zh: `<div class="avg-wrap"><div class="avg-prompt">${promptZh}</div>${dataHTMLZh}</div>`,
            en: `<div class="avg-wrap"><div class="avg-prompt">${promptEn}</div>${dataHTMLEn}</div>`
          },
          qText: { zh: `求平均數：[${valStrs.join('、')}]（${unitZh}）`, en: `Find average: [${valStrs.join(', ')}] (${unitEn})` },
          answerInt: avgInt, answerScale: scale, displayAnswer: { zh: avgStr, en: avgStr },
          steps: {
            zh: [
              `先把所有數據加起來求總和：${valStrs.join(' + ')} = ${sumStr}`,
              hasZero ? `注意：數據中的 0 也要計入總個數，共有 ${count} 個數據！` : `數一數共有 ${count} 個數據`,
              `平均數 = 總和 ÷ 個數 = ${sumStr} ÷ ${count} = ${avgStr}（${unitZh}）`
            ],
            en: [
              `Add all values to find the sum: ${valStrs.join(' + ')} = ${sumStr}`,
              hasZero ? `Note: 0 counts as a data item, so there are ${count} items in total!` : `Count the number of items: ${count}`,
              `Average = Sum ÷ Count = ${sumStr} ÷ ${count} = ${avgStr} ${unitEn}`
            ]
          }
        };
      }

      // ==========================================
      // 單元 8：平均數的應用
      // ==========================================
      function generateAvgAppQuestion(diff = 'standard') {
        const subType = diff === 'basic'
          ? pick(['targetScore', 'missingValue', 'leaveMember'])
          : (diff === 'advanced'
            ? pick(['newMember', 'weightedAvg', 'leaveMember', 'remTwoAvg', 'remTwoAvg'])
            : pick(['targetScore', 'missingValue', 'newMember', 'weightedAvg', 'leaveMember', 'remTwoAvg']));
        const tag = { zh: '平均數的應用', en: 'Applications of Averages' };

        const student = pickName();
        if (subType === 'leaveMember') {
          const totalN = 5, remN = 4, remAvg = randInt(74, 86), delta = pick([1, 2, 3]);
          const origAvg = remAvg + delta, origSum = origAvg * totalN, remSum = remAvg * remN, leftVal = origSum - remSum;
          return {
            key: `avgApp:leave:${origAvg}:${remAvg}`, type: 'decimal', tag,
            hint: { zh: '先算原本 5 人總分，再減去餘下 4 人總分（單位：分）', en: 'Subtract the remaining 4-person total from the 5-person total' },
            answerLabel: { zh: '分數（分）', en: 'Score' },
            qHTML: {
              zh: renderWordBox(`小組 ${hl(totalN)} 位同學測驗的平均分是 ${hl(origAvg)} 分。扣除${student.zh}的分數後，餘下 ${hl(remN)} 人的平均分變成 ${hl(remAvg)} 分。${student.zh}考了多少分？`, '➖ 扣除成員'),
              en: renderWordBox(`The average score of ${hl(totalN)} students is ${hl(origAvg)}. Excluding ${student.en}, the average of the other ${hl(remN)} students is ${hl(remAvg)}. What was ${student.en}'s score?`, '➖ Excluding One')
            },
            qText: { zh: `5 人平均 ${origAvg} 分，扣除 1 人後 4 人平均 ${remAvg} 分`, en: `5 students avg ${origAvg}, without 1 student avg is ${remAvg}` },
            answerInt: leftVal, answerScale: 0, displayAnswer: { zh: String(leftVal), en: String(leftVal) },
            steps: {
              zh: [
                `原本 ${totalN} 人的總分：${origAvg} × ${totalN} = ${origSum}（分）`,
                `餘下 ${remN} 人的總分：${remAvg} × ${remN} = ${remSum}（分）`,
                `${student.zh}的分數 = ${origSum} − ${remSum} = ${leftVal}（分）`
              ],
              en: [
                `Total score of ${totalN} students: ${origAvg} × ${totalN} = ${origSum}`,
                `Total score of ${remN} students: ${remAvg} × ${remN} = ${remSum}`,
                `${student.en}'s score = ${origSum} − ${remSum} = ${leftVal}`
              ]
            }
          };
        }

        if (subType === 'remTwoAvg') {
          const overallAvg = randInt(24, 48), totalSum = overallAvg * 5;
          const remAvg = overallAvg + pick([-4, -2, 2, 4, 6]), remSum = remAvg * 2;
          const knownSum = totalSum - remSum;
          const a1 = Math.floor(knownSum / 3) - randInt(2, 6);
          const a2 = Math.floor(knownSum / 3) + randInt(1, 5);
          const a3 = knownSum - a1 - a2;
          return {
            key: `avgApp:rem2:${overallAvg}:${a1}:${a2}:${a3}`, type: 'decimal', tag,
            hint: { zh: '先求 5 個數總和，減去已知 3 個數，再除以 2！', en: 'Find total of 5, subtract the 3 known numbers, then divide by 2!' },
            answerLabel: { zh: '餘下 2 數平均', en: 'Avg of 2' },
            qHTML: {
              zh: renderWordBox(`有 ${hl(5)} 個數，它們的平均數是 ${hl(overallAvg)}。已知其中三個數是 ${hl(a1)}、${hl(a2)} 和 ${hl(a3)}，餘下兩個數的平均數是多少？`, '🧩 進階反推'),
              en: renderWordBox(`The average of ${hl(5)} numbers is ${hl(overallAvg)}. Three of them are ${hl(a1)}, ${hl(a2)}, and ${hl(a3)}. What is the average of the remaining 2 numbers?`, '🧩 Reverse Average')
            },
            qText: { zh: `5 數平均 ${overallAvg}，已知 [${a1}、${a2}、${a3}]，求餘下 2 數平均`, en: `Avg of 5 is ${overallAvg}, known [${a1}, ${a2}, ${a3}]. Find avg of other 2.` },
            answerInt: remAvg, answerScale: 0, displayAnswer: { zh: String(remAvg), en: String(remAvg) },
            steps: {
              zh: [
                `5 個數的總和：${overallAvg} × 5 = ${totalSum}`,
                `已知 3 個數的和：${a1} + ${a2} + ${a3} = ${knownSum}`,
                `餘下 2 個數的和：${totalSum} − ${knownSum} = ${remSum}`,
                `餘下 2 個數的平均數：${remSum} ÷ 2 = ${remAvg}`
              ],
              en: [
                `Total sum of all 5 numbers: ${overallAvg} × 5 = ${totalSum}`,
                `Sum of the 3 known numbers: ${a1} + ${a2} + ${a3} = ${knownSum}`,
                `Sum of the remaining 2 numbers: ${totalSum} − ${knownSum} = ${remSum}`,
                `Average of remaining 2 numbers: ${remSum} ÷ 2 = ${remAvg}`
              ]
            }
          };
        }

        if (subType === 'targetScore') {
          const prevN = pick([3, 4]), totalN = prevN + 1, bump = pick([1, 2, 3]);
          const prevAvg = randInt(74, Math.min(88, 100 - bump * totalN)), targetAvg = prevAvg + bump;
          const prevSum = prevAvg * prevN, targetSum = targetAvg * totalN, needed = targetSum - prevSum;
          return {
            key: `avgApp:t:${prevN}:${prevAvg}:${targetAvg}`, type: 'decimal', tag,
            hint: { zh: `請輸入第 ${totalN} 次測驗需要的分數（單位：分）`, en: `Enter the score needed for Test ${totalN}` },
            answerLabel: { zh: '需要分數（分）', en: 'Score Needed' },
            qHTML: {
              zh: renderWordBox(`${student.zh}前 ${hl(prevN)} 次測驗的平均分是 ${hl(prevAvg)} 分。如果希望 ${hl(totalN)} 次測驗的平均分達到 ${hl(targetAvg)} 分，第 ${hl(totalN)} 次測驗需要考多少分？`, '🎯 目標平均'),
              en: renderWordBox(`${student.en}'s average score in the first ${hl(prevN)} tests is ${hl(prevAvg)}. What score is needed in Test ${hl(totalN)} to reach an overall average of ${hl(targetAvg)}?`, '🎯 Target Average')
            },
            qText: { zh: `前 ${prevN} 次平均 ${prevAvg} 分，想 ${totalN} 次平均達 ${targetAvg} 分`, en: `First ${prevN} tests avg ${prevAvg}, target avg ${targetAvg} for ${totalN} tests` },
            answerInt: needed, answerScale: 0, displayAnswer: { zh: String(needed), en: String(needed) },
            steps: {
              zh: [
                `先求 ${totalN} 次的目標總分：${targetAvg} × ${totalN} = ${targetSum}（分）`,
                `再求前 ${prevN} 次的總分：${prevAvg} × ${prevN} = ${prevSum}（分）`,
                `第 ${totalN} 次需要：${targetSum} − ${prevSum} = ${needed}（分）`
              ],
              en: [
                `Target total for ${totalN} tests: ${targetAvg} × ${totalN} = ${targetSum}`,
                `Current total for ${prevN} tests: ${prevAvg} × ${prevN} = ${prevSum}`,
                `Score needed: ${targetSum} − ${prevSum} = ${needed}`
              ]
            }
          };
        } else if (subType === 'missingValue') {
          const avg = randInt(72, 88), total = avg * 4;
          const v1 = avg - randInt(4, 10), v2 = avg + randInt(3, 9), v3 = avg + randInt(-3, 5);
          const knownSum = v1 + v2 + v3, missing = total - knownSum;
          return {
            key: `avgApp:m:${avg}:${v1}:${v2}:${v3}`, type: 'decimal', tag,
            hint: { zh: '請輸入欠缺的那個數', en: 'Enter the missing number' },
            answerLabel: { zh: '欠缺的數', en: 'Missing Value' },
            qHTML: {
              zh: `<div class="word-problem">有 ${hl(4)} 個數，它們的平均數是 ${hl(avg)}。已知其中三個數分別是 ${hl(v1)}、${hl(v2)} 和 ${hl(v3)}，請問欠缺的那個數是多少？</div>`,
              en: `<div class="word-problem">The average of ${hl(4)} numbers is ${hl(avg)}. Three of the numbers are ${hl(v1)}, ${hl(v2)}, and ${hl(v3)}. What is the missing number?</div>`
            },
            qText: { zh: `4 個數平均 ${avg}，已知 [${v1}、${v2}、${v3}]，求欠缺的數`, en: `Avg of 4 numbers is ${avg}, known [${v1}, ${v2}, ${v3}]. Find missing.` },
            answerInt: missing, answerScale: 0, displayAnswer: { zh: String(missing), en: String(missing) },
            steps: {
              zh: [
                `先求 4 個數的總和：${avg} × 4 = ${total}`,
                `把已知的三個數相加：${v1} + ${v2} + ${v3} = ${knownSum}`,
                `欠缺的數 = ${total} − ${knownSum} = ${missing}`
              ],
              en: [
                `Total sum of all 4 numbers: ${avg} × 4 = ${total}`,
                `Sum of the 3 known numbers: ${v1} + ${v2} + ${v3} = ${knownSum}`,
                `Missing number = ${total} − ${knownSum} = ${missing}`
              ]
            }
          };
        } else if (subType === 'newMember') {
          const prevN = pick([3, 4]), totalN = prevN + 1, prevAvg = randInt(36, 44), delta = pick([-1, 1, 2]), newAvg = prevAvg + delta;
          const prevSum = prevAvg * prevN, totalSum = newAvg * totalN, memberVal = totalSum - prevSum;
          return {
            key: `avgApp:mem:${prevN}:${prevAvg}:${newAvg}`, type: 'decimal', tag,
            hint: { zh: '請輸入新成員的體重（單位：千克）', en: 'Enter the new member\'s weight in kg' },
            answerLabel: { zh: '體重（千克）', en: 'Weight (kg)' },
            qHTML: {
              zh: renderWordBox(`原本 ${hl(prevN)} 位同學的平均體重是 ${hl(prevAvg)} 千克，加入${student.zh}後，${hl(totalN)} 人的平均體重變成 ${hl(newAvg)} 千克。${student.zh}的體重是多少千克？`, '👥 新成員加入'),
              en: renderWordBox(`The average weight of ${hl(prevN)} students is ${hl(prevAvg)} kg. After ${student.en} joins, the average weight of all ${hl(totalN)} students becomes ${hl(newAvg)} kg. What is ${student.en}'s weight in kg?`, '👥 New Member')
            },
            qText: { zh: `原 ${prevN} 人平均 ${prevAvg} 千克，加 1 人變 ${newAvg} 千克`, en: `${prevN} students avg ${prevAvg} kg, with Leo (${totalN}) avg is ${newAvg} kg` },
            answerInt: memberVal, answerScale: 0, displayAnswer: { zh: String(memberVal), en: String(memberVal) },
            steps: {
              zh: [
                `加入${student.zh}後 ${totalN} 人的總體重：${newAvg} × ${totalN} = ${totalSum}（千克）`,
                `原本 ${prevN} 人的總體重：${prevAvg} × ${prevN} = ${prevSum}（千克）`,
                `${student.zh}的體重 = ${totalSum} − ${prevSum} = ${memberVal}（千克）`
              ],
              en: [
                `Total weight of ${totalN} students: ${newAvg} × ${totalN} = ${totalSum} kg`,
                `Original total weight of ${prevN} students: ${prevAvg} × ${prevN} = ${prevSum} kg`,
                `${student.en}'s weight = ${totalSum} − ${prevSum} = ${memberVal} kg`
              ]
            }
          };
        } else {
          const n1 = pick([2, 3]), n2 = 5 - n1, avg2 = randInt(60, 80), avg1 = avg2 + pick([5, 10, 15]);
          const sum1 = n1 * avg1, sum2 = n2 * avg2, totalSum = sum1 + sum2, overallAvg = totalSum / 5;
          return {
            key: `avgApp:w:${n1}:${avg1}:${n2}:${avg2}`, type: 'decimal', tag,
            hint: { zh: '請輸入 5 人的總平均郵票數（單位：枚）', en: 'Enter the overall average for all 5 people' },
            answerLabel: { zh: '平均（枚）', en: 'Avg Stamps' },
            qHTML: {
              zh: renderWordBox(`${student.zh}這一組 ${hl(n1)} 人平均每人有郵票 ${hl(avg1)} 枚，另一組 ${hl(n2)} 位朋友平均每人有郵票 ${hl(avg2)} 枚。這 ${hl(5)} 人平均每人有郵票多少枚？`, '📊 兩組合併'),
              en: renderWordBox(`${student.en}'s group (${hl(n1)} students) averages ${hl(avg1)} stamps each, and Group B (${hl(n2)} students) averages ${hl(avg2)} stamps each. What is the overall average for all ${hl(5)} students?`, '📊 Combined Average')
            },
            qText: { zh: `${n1} 人平均 ${avg1} 枚，另 ${n2} 人平均 ${avg2} 枚，求 5 人總平均`, en: `${n1} avg ${avg1}, ${n2} avg ${avg2}. Find overall avg of 5.` },
            answerInt: overallAvg, answerScale: 0, displayAnswer: { zh: String(overallAvg), en: String(overallAvg) },
            steps: {
              zh: [
                `先求兩組各自的總數：${avg1} × ${n1} = ${sum1}（枚），${avg2} × ${n2} = ${sum2}（枚）`,
                `求出 5 人的郵票總和：${sum1} + ${sum2} = ${totalSum}（枚）`,
                `總平均 = ${totalSum} ÷ 5 = ${overallAvg}（枚）`
              ],
              en: [
                `Find each group's total: ${avg1} × ${n1} = ${sum1}, and ${avg2} × ${n2} = ${sum2}`,
                `Combined total for 5 students: ${sum1} + ${sum2} = ${totalSum}`,
                `Overall average = ${totalSum} ÷ 5 = ${overallAvg}`
              ]
            }
          };
        }
      }

      // ==========================================
      // 單元 9：多邊形的周長（SVG 雙語標註）
      // ==========================================
      function generatePerimeterQuestion(diff = 'standard') {
        const pal = pickGeoPal();
        const shape = diff === 'basic'
          ? pick(['eqTri', 'para', 'trap', 'regPoly'])
          : (diff === 'advanced'
            ? pick(['combineRhombus', 'lShapePeri', 'lShapePeri', 'reverseIsoTri', 'reverseIsoTri'])
            : pick(['eqTri', 'para', 'trap', 'combineRhombus', 'regPoly', 'lShapePeri', 'reverseIsoTri']));
        const tag = { zh: '多邊形的周長', en: 'Perimeter of Polygons' };
        const answerLabel = { zh: '周長（cm）', en: 'Perimeter (cm)' };

        if (shape === 'regPoly') {
          const isHex = Math.random() < 0.5;
          const sides = isHex ? 6 : 5, s = randInt(5, 16), peri = s * sides;
          const pts = isHex ? '115,32 205,32 250,98 205,164 115,164 70,98' : '160,24 242,84 210,164 110,164 78,84';
          const nameZh = isHex ? '正六邊形' : '正五邊形', nameEn = isHex ? 'regular hexagon' : 'regular pentagon';
          const makeSvg = (lbl) => `<svg viewBox="0 0 320 195" aria-label="${lbl}"><polygon points="${pts}" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><text x="160" y="186" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${s} cm</text><text x="160" y="105" text-anchor="middle" font-size="15" font-weight="800" fill="${pal.label}">${lbl}</text></svg>`;
          return {
            key: `peri:reg:${sides}:${s}`, type: 'decimal', tag, answerLabel,
            hint: { zh: `正多邊形每條邊都相等（共 ${sides} 條邊）`, en: `All ${sides} sides of a ${nameEn} are equal` },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖${nameZh}的周長：</div><div class="geo-svg-box">${makeSvg(nameZh)}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the perimeter of the ${nameEn} below:</div><div class="geo-svg-box">${makeSvg(isHex ? 'Regular Hexagon' : 'Regular Pentagon')}</div></div>`
            },
            qText: { zh: `${nameZh}邊長 ${s} cm，求周長`, en: `${nameEn} side ${s} cm, find perimeter` },
            answerInt: peri, answerScale: 0, displayAnswer: { zh: String(peri), en: String(peri) },
            steps: {
              zh: [`${nameZh}共有 ${sides} 條長度相等的邊，每邊長 ${s} cm。`, `周長 = ${s} × ${sides} = ${peri}（cm）`],
              en: [`A ${nameEn} has ${sides} equal sides of ${s} cm each.`, `Perimeter = ${s} × ${sides} = ${peri} cm`]
            }
          };
        }

        if (shape === 'lShapePeri') {
          const totalW = randInt(12, 22), totalH = randInt(10, 18), peri = (totalW + totalH) * 2;
          const svg = `<svg viewBox="0 0 340 195" aria-label="L-shape perimeter"><polygon points="75,26 165,26 165,92 265,92 265,162 75,162" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="165" y1="26" x2="265" y2="26" stroke="${pal.accent}" stroke-width="2" stroke-dasharray="5,4"/><line x1="265" y1="26" x2="265" y2="92" stroke="${pal.accent}" stroke-width="2" stroke-dasharray="5,4"/><text x="170" y="185" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${totalW} cm</text><text x="64" y="100" text-anchor="end" font-size="18" font-weight="800" fill="#2A3535">${totalH} cm</text></svg>`;
          return {
            key: `peri:lshape:${totalW}:${totalH}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '可用「平移法」把凹進去的邊向外平移成一個大長方形！', en: 'Use the shifting method: it has the same perimeter as a full rectangle!' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">下圖所有轉角都是直角，計算這個 L 形圖形的周長：</div><div class="geo-svg-box">${svg}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">All corners are right angles. Find the perimeter of this L-shape:</div><div class="geo-svg-box">${svg}</div></div>`
            },
            qText: { zh: `L形總寬 ${totalW} cm、總高 ${totalH} cm，求周長`, en: `L-shape width ${totalW} cm, height ${totalH} cm, find perimeter` },
            answerInt: peri, answerScale: 0, displayAnswer: { zh: String(peri), en: String(peri) },
            steps: {
              zh: [`【平移法】將凹入的兩條邊向外平移（如虛線所示），周長剛好等於長 ${totalW} cm、闊 ${totalH} cm 的大長方形周長。`, `周長 = (${totalW} + ${totalH}) × 2 = ${totalW + totalH} × 2 = ${peri}（cm）`],
              en: [`[Shifting Method] Shifting the recessed edges outward forms a ${totalW} cm × ${totalH} cm rectangle.`, `Perimeter = (${totalW} + ${totalH}) × 2 = ${totalW + totalH} × 2 = ${peri} cm`]
            }
          };
        }

        if (shape === 'reverseIsoTri') {
          const base = randInt(6, 16), leg = randInt(Math.floor(base / 2) + 3, 18), peri = base + leg * 2;
          const makeSvg = (lbl) => `<svg viewBox="0 0 320 190" aria-label="Isosceles triangle"><polygon points="160,24 85,156 235,156" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><text x="160" y="180" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${base} cm</text><text x="215" y="92" text-anchor="start" font-size="17" font-weight="800" fill="${pal.accent}">${lbl}</text><text x="105" y="92" text-anchor="end" font-size="17" font-weight="800" fill="${pal.accent}">${lbl}</text></svg>`;
          return {
            key: `peri:iso:${base}:${leg}`, type: 'decimal', tag,
            answerLabel: { zh: '腰長（cm）', en: 'Equal side (cm)' },
            hint: { zh: '先用周長減去底邊，再除以 2！', en: 'Subtract the base from the perimeter, then divide by 2!' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">下圖等腰三角形的周長是 ${hl(peri)} cm，底邊長 ${hl(base)} cm，求每條腰的長度：</div><div class="geo-svg-box">${makeSvg('? cm')}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">The perimeter of this isosceles triangle is ${hl(peri)} cm and its base is ${hl(base)} cm. Find the length of each equal side:</div><div class="geo-svg-box">${makeSvg('? cm')}</div></div>`
            },
            qText: { zh: `等腰三角形周長 ${peri} cm、底 ${base} cm，求腰長`, en: `Isosceles triangle perimeter ${peri} cm, base ${base} cm, find equal side` },
            answerInt: leg, answerScale: 0, displayAnswer: { zh: String(leg), en: String(leg) },
            steps: {
              zh: [`兩條腰的總長 = 周長 − 底邊 = ${peri} − ${base} = ${leg * 2}（cm）`, `每條腰長 = ${leg * 2} ÷ 2 = ${leg}（cm）`],
              en: [`Sum of the 2 equal sides = ${peri} − ${base} = ${leg * 2} cm`, `Each equal side = ${leg * 2} ÷ 2 = ${leg} cm`]
            }
          };
        }

        if (shape === 'eqTri') {
          const s = randInt(5, 18), peri = s * 3;
          const makeSvg = (lbl) => `<svg viewBox="0 0 320 190" aria-label="${lbl}"><polygon points="160,24 72,158 248,158" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><text x="160" y="180" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${s} cm</text><text x="160" y="115" text-anchor="middle" font-size="15" font-weight="800" fill="${pal.label}">${lbl}</text></svg>`;
          return {
            key: `peri:tri:${s}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '請輸入周長數值（單位：cm）', en: 'Enter the perimeter in cm' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖等邊三角形的周長：</div><div class="geo-svg-box">${makeSvg('等邊三角形')}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the perimeter of the equilateral triangle below:</div><div class="geo-svg-box">${makeSvg('Equilateral')}</div></div>`
            },
            qText: { zh: `等邊三角形邊長 ${s} cm，求周長`, en: `Equilateral triangle side ${s} cm, find perimeter` },
            answerInt: peri, answerScale: 0, displayAnswer: { zh: String(peri), en: String(peri) },
            steps: {
              zh: [`等邊三角形的三條邊長度相等，每條邊都是 ${s} cm。`, `周長 = ${s} × 3 = ${peri}（cm）`],
              en: [`All 3 sides of an equilateral triangle are equal (${s} cm each).`, `Perimeter = ${s} × 3 = ${peri} cm`]
            }
          };
        } else if (shape === 'para') {
          const a = randInt(8, 20), b = randInt(5, 14), peri = (a + b) * 2;
          const makeSvg = (lbl) => `<svg viewBox="0 0 340 190" aria-label="${lbl}"><polygon points="95,38 275,38 235,148 55,148" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><text x="185" y="28" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${a} cm</text><text x="278" y="102" text-anchor="start" font-size="18" font-weight="800" fill="#2A3535">${b} cm</text><text x="165" y="100" text-anchor="middle" font-size="15" font-weight="800" fill="${pal.label}">${lbl}</text></svg>`;
          return {
            key: `peri:para:${a}:${b}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '請輸入周長數值（單位：cm）', en: 'Enter the perimeter in cm' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖平行四邊形的周長：</div><div class="geo-svg-box">${makeSvg('平行四邊形')}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the perimeter of the parallelogram below:</div><div class="geo-svg-box">${makeSvg('Parallelogram')}</div></div>`
            },
            qText: { zh: `平行四邊形鄰邊 ${a} cm 和 ${b} cm，求周長`, en: `Parallelogram sides ${a} cm and ${b} cm, find perimeter` },
            answerInt: peri, answerScale: 0, displayAnswer: { zh: String(peri), en: String(peri) },
            steps: {
              zh: [`平行四邊形的對邊相等，兩組對邊分別是 ${a} cm 和 ${b} cm。`, `周長 = (${a} + ${b}) × 2 = ${a + b} × 2 = ${peri}（cm）`],
              en: [`Opposite sides of a parallelogram are equal (${a} cm and ${b} cm).`, `Perimeter = (${a} + ${b}) × 2 = ${a + b} × 2 = ${peri} cm`]
            }
          };
        } else if (shape === 'trap') {
          const top = randInt(4, 10), bot = top + randInt(4, 10), s1 = randInt(5, 11), s2 = randInt(5, 11), peri = top + bot + s1 + s2;
          const svg = `<svg viewBox="0 0 340 190" aria-label="Trapezium"><polygon points="115,38 225,38 275,148 65,148" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><text x="170" y="28" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${top} cm</text><text x="170" y="174" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${bot} cm</text><text x="72" y="96" text-anchor="end" font-size="18" font-weight="800" fill="#2A3535">${s1} cm</text><text x="268" y="96" text-anchor="start" font-size="18" font-weight="800" fill="#2A3535">${s2} cm</text></svg>`;
          return {
            key: `peri:trap:${top}:${bot}:${s1}:${s2}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '請輸入周長數值（單位：cm）', en: 'Enter the perimeter in cm' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖梯形的周長：</div><div class="geo-svg-box">${svg}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the perimeter of the trapezium below:</div><div class="geo-svg-box">${svg}</div></div>`
            },
            qText: { zh: `梯形四邊 ${top}、${bot}、${s1}、${s2} cm，求周長`, en: `Trapezium sides ${top}, ${bot}, ${s1}, ${s2} cm, find perimeter` },
            answerInt: peri, answerScale: 0, displayAnswer: { zh: String(peri), en: String(peri) },
            steps: {
              zh: [`把梯形的四條邊全部加起來：`, `周長 = ${top} + ${bot} + ${s1} + ${s2} = ${peri}（cm）`],
              en: [`Add all four sides of the trapezium:`, `Perimeter = ${top} + ${bot} + ${s1} + ${s2} = ${peri} cm`]
            }
          };
        } else {
          const s = randInt(6, 15), peri = s * 4;
          const makeSvg = (lbl) => `<svg viewBox="0 0 340 185" aria-label="Rhombus"><polygon points="170,22 258,92 170,162 82,92" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="82" y1="92" x2="258" y2="92" stroke="#1F6B66" stroke-width="2.5" stroke-dasharray="6,5"/><text x="230" y="52" text-anchor="start" font-size="18" font-weight="800" fill="#2A3535">${s} cm</text><text x="170" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#5F6F6E">${lbl}</text><text x="170" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#5F6F6E">${lbl}</text></svg>`;
          return {
            key: `peri:rhom:${s}`, type: 'decimal', tag, answerLabel,
            hint: { zh: '注意：拼砌在中間的虛線不算在周長內！', en: 'Note: the inner dashed line is NOT part of the perimeter!' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">把兩個邊長都是 ${hl(s)} cm 的等邊三角形拼成一個菱形，求菱形的周長：</div><div class="geo-svg-box">${makeSvg('等邊三角形')}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Two equilateral triangles of side ${hl(s)} cm are joined to form a rhombus. Find its perimeter:</div><div class="geo-svg-box">${makeSvg('Equilateral')}</div></div>`
            },
            qText: { zh: `兩個邊長 ${s} cm 的等邊三角形拼成菱形，求周長`, en: `Two ${s} cm equilateral triangles form a rhombus, find perimeter` },
            answerInt: peri, answerScale: 0, displayAnswer: { zh: String(peri), en: String(peri) },
            steps: {
              zh: [`拼砌後中間重疊的邊不計入周長，外圍共有 4 條長度為 ${s} cm 的邊。`, `菱形周長 = ${s} × 4 = ${peri}（cm）`],
              en: [`The inner shared edge is excluded; there are 4 outer edges of ${s} cm each.`, `Perimeter = ${s} × 4 = ${peri} cm`]
            }
          };
        }
      }

      // ==========================================
      // 單元 10：平行四邊形、三角形與梯形的面積
      // ==========================================
      function generateAreaBasicQuestion(diff = 'standard') {
        if (Math.random() < 0.30) return genSchoolStage3(diff, ['geoConcept', 'geoExprOnly', 'geoCompare']);
        const pal = pickGeoPal();
        const subType = diff === 'basic'
          ? pick(['paraArea', 'triArea', 'trapArea', 'rightTri'])
          : (diff === 'advanced'
            ? pick(['trapArea', 'reversePara', 'reverseTri', 'reverseTrap', 'reverseTrap', 'rightTri'])
            : pick(['paraArea', 'triArea', 'trapArea', 'rightTri', 'reversePara', 'reverseTri', 'reverseTrap']));
        const tag = { zh: '平行四邊形、三角形與梯形的面積', en: 'Area of Parallelograms, Triangles & Trapeziums' };

        if (subType === 'rightTri') {
          const [a, b, c] = pick([[6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20], [5, 12, 13], [10, 24, 26]]);
          const area = (a * b) / 2;
          const svg = `<svg viewBox="0 0 340 190" aria-label="Right triangle"><polygon points="85,32 85,152 255,152" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><polyline points="85,136 101,136 101,152" fill="none" stroke="${pal.accent}" stroke-width="2.5"/><text x="74" y="98" text-anchor="end" font-size="18" font-weight="800" fill="${pal.accent}">${a} cm</text><text x="170" y="178" text-anchor="middle" font-size="18" font-weight="800" fill="${pal.accent}">${b} cm</text><text x="184" y="84" text-anchor="start" font-size="16" font-weight="700" fill="#5F6F6E">${c} cm</text></svg>`;
          return {
            key: `area:rtriangle:${a}:${b}:${c}`, type: 'decimal', tag,
            hint: { zh: '找直角符號旁的兩條直角邊作為底和高！（單位：cm²）', en: 'Use the two perpendicular legs next to the right angle! (in cm²)' },
            answerLabel: { zh: '面積（cm²）', en: 'Area (cm²)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖直角三角形的面積：</div><div class="geo-svg-box">${svg}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the area of the right-angled triangle below:</div><div class="geo-svg-box">${svg}</div></div>`
            },
            qText: { zh: `直角三角形兩直角邊 ${a} cm、${b} cm（斜邊 ${c} cm），求面積`, en: `Right triangle legs ${a} cm & ${b} cm (hypotenuse ${c} cm), find area` },
            answerInt: area, answerScale: 0, displayAnswer: { zh: String(area), en: String(area) },
            steps: {
              zh: [`直角三角形互相垂直的兩條邊是 ${a} cm 和 ${b} cm（${c} cm 是斜邊，不需用來乘）。`, `面積 = ${b} × ${a} ÷ 2 = ${area}（cm²）`],
              en: [`The perpendicular base and height are ${b} cm and ${a} cm (${c} cm is the hypotenuse).`, `Area = ${b} × ${a} ÷ 2 = ${area} cm²`]
            }
          };
        }

        if (subType === 'reverseTrap') {
          const top = randInt(5, 11), bot = top + randInt(3, 9), sumB = top + bot;
          const h = sumB % 2 === 0 ? randInt(4, 12) : randInt(2, 6) * 2;
          const area = (sumB * h) / 2;
          const makeSvg = (hLbl) => `<svg viewBox="0 0 350 195" aria-label="Trapezium reverse height"><polygon points="105,34 225,34 285,150 55,150" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="105" y1="34" x2="105" y2="150" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="6,4"/><polyline points="105,136 119,136 119,150" fill="none" stroke="${pal.accent}" stroke-width="2.2"/><text x="165" y="25" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${top} cm</text><text x="170" y="178" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${bot} cm</text><text x="117" y="98" text-anchor="start" font-size="17" font-weight="800" fill="${pal.accent}">${hLbl}</text></svg>`;
          return {
            key: `area:rtrap:${top}:${bot}:${h}`, type: 'decimal', tag,
            hint: { zh: '已知梯形面積反求高：高 = 面積 × 2 ÷ (上底 + 下底)', en: 'Height = Area × 2 ÷ (upper base + lower base)' },
            answerLabel: { zh: '高（cm）', en: 'Height (cm)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">下圖梯形的面積是 ${hl(area)} cm²，求它的高：</div><div class="geo-svg-box">${makeSvg('高 = ? cm')}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">The area of the trapezium is ${hl(area)} cm². Find its height:</div><div class="geo-svg-box">${makeSvg('h = ? cm')}</div></div>`
            },
            qText: { zh: `梯形面積 ${area} cm²、上底 ${top} cm、下底 ${bot} cm，求高`, en: `Trapezium area ${area} cm², bases ${top} & ${bot} cm, find height` },
            answerInt: h, answerScale: 0, displayAnswer: { zh: String(h), en: String(h) },
            steps: {
              zh: [`梯形的高 = 面積 × 2 ÷ (上底 + 下底)`, `${area} × 2 ÷ (${top} + ${bot}) = ${area * 2} ÷ ${sumB} = ${h}（cm）`],
              en: [`Height = Area × 2 ÷ (upper base + lower base)`, `${area} × 2 ÷ (${top} + ${bot}) = ${area * 2} ÷ ${sumB} = ${h} cm`]
            }
          };
        }

        if (subType === 'paraArea') {
          const base = randInt(8, 20), height = randInt(5, 14), slant = height + randInt(2, 5), area = base * height;
          const makeSvg = (bLbl) => `<svg viewBox="0 0 350 195" aria-label="Parallelogram"><polygon points="90,34 275,34 235,148 50,148" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="90" y1="34" x2="90" y2="148" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="6,4"/><polyline points="90,134 104,134 104,148" fill="none" stroke="${pal.accent}" stroke-width="2.2"/><text x="142" y="176" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${bLbl} ${base} cm</text><text x="102" y="96" text-anchor="start" font-size="17" font-weight="800" fill="${pal.accent}">${height} cm</text><text x="272" y="96" text-anchor="start" font-size="16" font-weight="700" fill="#5F6F6E">${slant} cm</text></svg>`;
          return {
            key: `area:para:${base}:${height}:${slant}`, type: 'decimal', tag,
            hint: { zh: '請先找出互相垂直的底和高（單位：cm²）', en: 'Match the perpendicular base and height (in cm²)' },
            answerLabel: { zh: '面積（cm²）', en: 'Area (cm²)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖平行四邊形的面積：</div><div class="geo-svg-box">${makeSvg('底')}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the area of the parallelogram below:</div><div class="geo-svg-box">${makeSvg('Base')}</div></div>`
            },
            qText: { zh: `平行四邊形底 ${base} cm、高 ${height} cm（斜邊 ${slant} cm），求面積`, en: `Parallelogram base ${base} cm, height ${height} cm (slant ${slant} cm), find area` },
            answerInt: area, answerScale: 0, displayAnswer: { zh: String(area), en: String(area) },
            steps: {
              zh: [`找出互相垂直的底和高：底 = ${base} cm，相應的高 = ${height} cm（${slant} cm 是斜邊，不是高）。`, `平行四邊形面積 = 底 × 高 = ${base} × ${height} = ${area}（cm²）`],
              en: [`Identify perpendicular base and height: base = ${base} cm, height = ${height} cm (${slant} cm is the slant side).`, `Area = base × height = ${base} × ${height} = ${area} cm²`]
            }
          };
        } else if (subType === 'triArea') {
          const base = randInt(4, 11) * 2, height = randInt(5, 15), slant = height + randInt(2, 5), area = (base * height) / 2;
          const svg = `<svg viewBox="0 0 350 195" aria-label="Triangle"><polygon points="135,28 55,150 285,150" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="135" y1="28" x2="135" y2="150" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="6,4"/><polyline points="135,136 149,136 149,150" fill="none" stroke="${pal.accent}" stroke-width="2.2"/><text x="170" y="178" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${base} cm</text><text x="147" y="102" text-anchor="start" font-size="17" font-weight="800" fill="${pal.accent}">${height} cm</text><text x="235" y="84" text-anchor="start" font-size="16" font-weight="700" fill="#5F6F6E">${slant} cm</text></svg>`;
          return {
            key: `area:tri:${base}:${height}:${slant}`, type: 'decimal', tag,
            hint: { zh: '三角形面積記得要除以 2（單位：cm²）', en: 'Remember to divide by 2 for a triangle (in cm²)' },
            answerLabel: { zh: '面積（cm²）', en: 'Area (cm²)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖三角形的面積：</div><div class="geo-svg-box">${svg}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the area of the triangle below:</div><div class="geo-svg-box">${svg}</div></div>`
            },
            qText: { zh: `三角形底 ${base} cm、高 ${height} cm，求面積`, en: `Triangle base ${base} cm, height ${height} cm, find area` },
            answerInt: area, answerScale: 0, displayAnswer: { zh: String(area), en: String(area) },
            steps: {
              zh: [`底 = ${base} cm，相應的高 = ${height} cm。`, `三角形面積 = 底 × 高 ÷ 2 = ${base} × ${height} ÷ 2 = ${area}（cm²）`],
              en: [`Base = ${base} cm, corresponding height = ${height} cm.`, `Area = base × height ÷ 2 = ${base} × ${height} ÷ 2 = ${area} cm²`]
            }
          };
        } else if (subType === 'trapArea') {
          const top = randInt(5, 12), bot = top + randInt(4, 12), height = randInt(3, 8) * 2, area = ((top + bot) * height) / 2;
          const svg = `<svg viewBox="0 0 350 195" aria-label="Trapezium"><polygon points="105,34 225,34 285,150 55,150" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="105" y1="34" x2="105" y2="150" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="6,4"/><polyline points="105,136 119,136 119,150" fill="none" stroke="${pal.accent}" stroke-width="2.2"/><text x="165" y="25" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${top} cm</text><text x="170" y="178" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${bot} cm</text><text x="117" y="98" text-anchor="start" font-size="17" font-weight="800" fill="${pal.accent}">${height} cm</text></svg>`;
          return {
            key: `area:trap:${top}:${bot}:${height}`, type: 'decimal', tag,
            hint: { zh: '梯形面積 = (上底 + 下底) × 高 ÷ 2（單位：cm²）', en: 'Area = (upper base + lower base) × height ÷ 2 (in cm²)' },
            answerLabel: { zh: '面積（cm²）', en: 'Area (cm²)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖梯形的面積：</div><div class="geo-svg-box">${svg}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the area of the trapezium below:</div><div class="geo-svg-box">${svg}</div></div>`
            },
            qText: { zh: `梯形上底 ${top} cm、下底 ${bot} cm、高 ${height} cm，求面積`, en: `Trapezium bases ${top} & ${bot} cm, height ${height} cm, find area` },
            answerInt: area, answerScale: 0, displayAnswer: { zh: String(area), en: String(area) },
            steps: {
              zh: [`梯形面積 = (上底 + 下底) × 高 ÷ 2`, `(${top} + ${bot}) × ${height} ÷ 2 = ${top + bot} × ${height} ÷ 2 = ${area}（cm²）`],
              en: [`Area of trapezium = (upper base + lower base) × height ÷ 2`, `(${top} + ${bot}) × ${height} ÷ 2 = ${top + bot} × ${height} ÷ 2 = ${area} cm²`]
            }
          };
        } else if (subType === 'reversePara') {
          const base = randInt(6, 16), height = randInt(4, 12), area = base * height;
          const makeSvg = (hLbl) => `<svg viewBox="0 0 340 190" aria-label="Parallelogram"><polygon points="90,34 270,34 230,146 50,146" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="90" y1="34" x2="90" y2="146" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="6,4"/><polyline points="90,132 104,132 104,146" fill="none" stroke="${pal.accent}" stroke-width="2.2"/><text x="140" y="174" text-anchor="middle" font-size="18" font-weight="800" fill="#2A3535">${base} cm</text><text x="102" y="96" text-anchor="start" font-size="17" font-weight="800" fill="${pal.accent}">${hLbl}</text></svg>`;
          return {
            key: `area:rpara:${base}:${height}`, type: 'decimal', tag,
            hint: { zh: '已知面積和底，反求相應的高（單位：cm）', en: 'Given area and base, find the height in cm' },
            answerLabel: { zh: '高（cm）', en: 'Height (cm)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">下圖平行四邊形的面積是 ${hl(area)} cm²，求相應的高：</div><div class="geo-svg-box">${makeSvg('高 = ? cm')}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">The area of the parallelogram is ${hl(area)} cm². Find its height:</div><div class="geo-svg-box">${makeSvg('h = ? cm')}</div></div>`
            },
            qText: { zh: `平行四邊形面積 ${area} cm²、底 ${base} cm，求高`, en: `Parallelogram area ${area} cm², base ${base} cm, find height` },
            answerInt: height, answerScale: 0, displayAnswer: { zh: String(height), en: String(height) },
            steps: {
              zh: [`因為 平行四邊形面積 = 底 × 高，所以 高 = 面積 ÷ 底。`, `高 = ${area} ÷ ${base} = ${height}（cm）`],
              en: [`Since Area = base × height, Height = Area ÷ base.`, `Height = ${area} ÷ ${base} = ${height} cm`]
            }
          };
        } else {
          const base = randInt(6, 18), height = randInt(2, 7) * 2, area = (base * height) / 2;
          const makeSvg = (bLbl) => `<svg viewBox="0 0 340 190" aria-label="Triangle"><polygon points="150,28 55,148 285,148" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="150" y1="28" x2="150" y2="148" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="6,4"/><polyline points="150,134 164,134 164,148" fill="none" stroke="${pal.accent}" stroke-width="2.2"/><text x="170" y="176" text-anchor="middle" font-size="18" font-weight="800" fill="${pal.accent}">${bLbl}</text><text x="162" y="100" text-anchor="start" font-size="17" font-weight="800" fill="#2A3535">${height} cm</text></svg>`;
          return {
            key: `area:rtri:${base}:${height}`, type: 'decimal', tag,
            hint: { zh: '已知三角形面積和高，記得先把面積乘以 2 再除以高！', en: 'Remember to multiply area by 2, then divide by height!' },
            answerLabel: { zh: '底（cm）', en: 'Base (cm)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">下圖三角形的面積是 ${hl(area)} cm²，求它的底：</div><div class="geo-svg-box">${makeSvg('底 = ? cm')}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">The area of the triangle is ${hl(area)} cm². Find its base:</div><div class="geo-svg-box">${makeSvg('base = ? cm')}</div></div>`
            },
            qText: { zh: `三角形面積 ${area} cm²、高 ${height} cm，求底`, en: `Triangle area ${area} cm², height ${height} cm, find base` },
            answerInt: base, answerScale: 0, displayAnswer: { zh: String(base), en: String(base) },
            steps: {
              zh: [`因為 三角形面積 = 底 × 高 ÷ 2，所以 底 = 面積 × 2 ÷ 高。`, `底 = ${area} × 2 ÷ ${height} = ${area * 2} ÷ ${height} = ${base}（cm）`],
              en: [`Since Area = base × height ÷ 2, Base = Area × 2 ÷ height.`, `Base = ${area} × 2 ÷ ${height} = ${area * 2} ÷ ${height} = ${base} cm`]
            }
          };
        }
      }

      // ==========================================
      // 單元 11：多邊形的面積（組合圖形 SVG）
      // ==========================================
      function generateAreaPolyQuestion(diff = 'standard') {
        const pal = pickGeoPal();
        const subType = diff === 'basic'
          ? pick(['lShape', 'houseShape', 'diamond'])
          : (diff === 'advanced'
            ? pick(['diamond', 'rectCutTri', 'trapMinusPath', 'rectMinusRect', 'paraPlusTri'])
            : pick(['diamond', 'lShape', 'houseShape', 'rectCutTri', 'trapMinusPath', 'rectMinusRect', 'paraPlusTri']));
        const tag = { zh: '多邊形的面積', en: 'Area of Composite Polygons' };

        if (subType === 'houseShape') {
          const w = randInt(5, 10) * 2, hRect = randInt(6, 12), hTri = randInt(4, 10);
          const rectA = w * hRect, triA = (w * hTri) / 2, total = rectA + triA;
          const makeSvg = (thLbl) => `<svg viewBox="0 0 360 210" aria-label="House shape"><polygon points="180,22 275,88 275,176 85,176 85,88" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="85" y1="88" x2="275" y2="88" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="6,4"/><line x1="180" y1="22" x2="180" y2="88" stroke="${pal.accent}" stroke-width="2" stroke-dasharray="4,4"/><text x="180" y="198" text-anchor="middle" font-size="17" font-weight="800" fill="#2A3535">${w} cm</text><text x="285" y="138" text-anchor="start" font-size="17" font-weight="800" fill="#2A3535">${hRect} cm</text><text x="190" y="62" text-anchor="start" font-size="15" font-weight="800" fill="${pal.accent}">${thLbl} ${hTri} cm</text></svg>`;
          return {
            key: `poly:house:${w}:${hRect}:${hTri}`, type: 'decimal', tag,
            hint: { zh: '分割法：上方三角形面積 + 下方長方形面積（單位：cm²）', en: 'Split method: top triangle + bottom rectangle (in cm²)' },
            answerLabel: { zh: '面積（cm²）', en: 'Area (cm²)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖屋形標誌牌的面積：</div><div class="geo-svg-box">${makeSvg('屋頂高')}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the area of the house-shaped sign below:</div><div class="geo-svg-box">${makeSvg('h =')}</div></div>`
            },
            qText: { zh: `屋形（長方形 ${w}×${hRect} + 屋頂三角形高 ${hTri}）求面積`, en: `House shape (rect ${w}×${hRect} + triangle h=${hTri}), find area` },
            answerInt: total, answerScale: 0, displayAnswer: { zh: String(total), en: String(total) },
            steps: {
              zh: [
                `【分割法】沿虛線分成上方三角形和下方長方形。`,
                `上方三角形面積 = ${w} × ${hTri} ÷ 2 = ${triA}（cm²）`,
                `下方長方形面積 = ${w} × ${hRect} = ${rectA}（cm²）`,
                `總面積 = ${triA} + ${rectA} = ${total}（cm²）`
              ],
              en: [
                `[Split Method] Split into a top triangle and a bottom rectangle.`,
                `Triangle area = ${w} × ${hTri} ÷ 2 = ${triA} cm²`,
                `Rectangle area = ${w} × ${hRect} = ${rectA} cm²`,
                `Total area = ${triA} + ${rectA} = ${total} cm²`
              ]
            }
          };
        }

        if (subType === 'rectMinusRect') {
          const outW = randInt(14, 24), outH = randInt(10, 16);
          const inW = outW - randInt(4, 8), inH = outH - randInt(4, 6);
          const outA = outW * outH, inA = inW * inH, rem = outA - inA;
          const svg = `<svg viewBox="0 0 360 195" aria-label="Frame area"><rect x="65" y="26" width="210" height="132" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><rect x="115" y="56" width="110" height="72" fill="#FFFDF8" stroke="${pal.accent}" stroke-width="2.5"/><text x="170" y="182" text-anchor="middle" font-size="17" font-weight="800" fill="#2A3535">${outW} cm</text><text x="284" y="98" text-anchor="start" font-size="17" font-weight="800" fill="#2A3535">${outH} cm</text><text x="170" y="97" text-anchor="middle" font-size="15" font-weight="800" fill="${pal.accent}">${inW} × ${inH} cm</text></svg>`;
          return {
            key: `poly:frame:${outW}:${outH}:${inW}:${inH}`, type: 'decimal', tag,
            hint: { zh: '填補／挖空法：大長方形面積 − 中間空白長方形面積（單位：cm²）', en: 'Subtraction method: outer rectangle − inner rectangle (in cm²)' },
            answerLabel: { zh: '着色面積（cm²）', en: 'Shaded (cm²)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖相框着色部分的面積：</div><div class="geo-svg-box">${svg}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the shaded area of the picture frame below:</div><div class="geo-svg-box">${svg}</div></div>`
            },
            qText: { zh: `大長方形 ${outW}×${outH} 減去中間 ${inW}×${inH} 空白`, en: `Outer rect ${outW}×${outH} minus inner ${inW}×${inH}` },
            answerInt: rem, answerScale: 0, displayAnswer: { zh: String(rem), en: String(rem) },
            steps: {
              zh: [
                `大長方形面積 = ${outW} × ${outH} = ${outA}（cm²）`,
                `中間空白長方形面積 = ${inW} × ${inH} = ${inA}（cm²）`,
                `着色部分面積 = ${outA} − ${inA} = ${rem}（cm²）`
              ],
              en: [
                `Outer rectangle area = ${outW} × ${outH} = ${outA} cm²`,
                `Inner blank rectangle area = ${inW} × ${inH} = ${inA} cm²`,
                `Shaded area = ${outA} − ${inA} = ${rem} cm²`
              ]
            }
          };
        }

        if (subType === 'paraPlusTri') {
          const base = randInt(8, 16), hPara = randInt(5, 10), hTri = randInt(2, 5) * 2;
          const paraA = base * hPara, triA = (base * hTri) / 2, total = paraA + triA;
          const makeSvg = (h1Lbl, h2Lbl) => `<svg viewBox="0 0 370 205" aria-label="Parallelogram plus triangle"><polygon points="105,84 255,84 220,168 70,168" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><polygon points="105,84 255,84 180,24" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="105" y1="84" x2="255" y2="84" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="6,4"/><line x1="180" y1="24" x2="180" y2="84" stroke="${pal.accent}" stroke-width="2" stroke-dasharray="4,4"/><line x1="105" y1="84" x2="105" y2="168" stroke="${pal.accent}" stroke-width="2" stroke-dasharray="4,4"/><text x="145" y="190" text-anchor="middle" font-size="17" font-weight="800" fill="#2A3535">${base} m</text><text x="190" y="60" text-anchor="start" font-size="15" font-weight="800" fill="${pal.accent}">${h1Lbl} ${hTri} m</text><text x="115" y="132" text-anchor="start" font-size="15" font-weight="800" fill="${pal.accent}">${h2Lbl} ${hPara} m</text></svg>`;
          return {
            key: `poly:ptri:${base}:${hPara}:${hTri}`, type: 'decimal', tag,
            hint: { zh: '分割法：上方三角形面積 + 下方平行四邊形面積（單位：m²）', en: 'Split method: top triangle + bottom parallelogram (in m²)' },
            answerLabel: { zh: '面積（m²）', en: 'Area (m²)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">下圖由一個三角形和一個平行四邊形拼成，求總面積：</div><div class="geo-svg-box">${makeSvg('上高', '下高')}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">The figure is made of a triangle and a parallelogram. Find its total area:</div><div class="geo-svg-box">${makeSvg('h₁=', 'h₂=')}</div></div>`
            },
            qText: { zh: `三角形(底${base},高${hTri}) + 平行四邊形(底${base},高${hPara})`, en: `Triangle (b=${base}, h=${hTri}) + Parallelogram (b=${base}, h=${hPara})` },
            answerInt: total, answerScale: 0, displayAnswer: { zh: String(total), en: String(total) },
            steps: {
              zh: [
                `【分割法】上方三角形的底與平行四邊形的底相等，都是 ${base} m。`,
                `上方三角形面積 = ${base} × ${hTri} ÷ 2 = ${triA}（m²）`,
                `下方平行四邊形面積 = ${base} × ${hPara} = ${paraA}（m²）`,
                `總面積 = ${triA} + ${paraA} = ${total}（m²）`
              ],
              en: [
                `[Split Method] Both shapes share a base of ${base} m.`,
                `Triangle area = ${base} × ${hTri} ÷ 2 = ${triA} m²`,
                `Parallelogram area = ${base} × ${hPara} = ${paraA} m²`,
                `Total area = ${triA} + ${paraA} = ${total} m²`
              ]
            }
          };
        }

        if (subType === 'diamond') {
          const top = randInt(6, 12), mid = top + randInt(4, 10), h1 = randInt(2, 5) * 2, h2 = randInt(3, 6) * 2;
          const trapA = ((top + mid) * h1) / 2, triA = (mid * h2) / 2, total = trapA + triA;
          const makeSvg = (uLbl, lLbl) => `<svg viewBox="0 0 370 210" aria-label="Diamond"><polygon points="105,32 215,32 270,86 160,186 50,86" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="50" y1="86" x2="270" y2="86" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="6,4"/><line x1="270" y1="32" x2="270" y2="186" stroke="#5F6F6E" stroke-width="1.8" stroke-dasharray="4,4"/><text x="160" y="24" text-anchor="middle" font-size="17" font-weight="800" fill="#2A3535">${top} m</text><text x="160" y="106" text-anchor="middle" font-size="17" font-weight="800" fill="${pal.accent}">${mid} m</text><text x="278" y="64" text-anchor="start" font-size="15" font-weight="800" fill="#2A3535">${uLbl} ${h1} m</text><text x="278" y="142" text-anchor="start" font-size="15" font-weight="800" fill="#2A3535">${lLbl} ${h2} m</text></svg>`;
          return {
            key: `poly:dia:${top}:${mid}:${h1}:${h2}`, type: 'decimal', tag,
            hint: { zh: '可用分割法：上方梯形面積 + 下方三角形面積（單位：m²）', en: 'Split method: upper trapezium + lower triangle (in m²)' },
            answerLabel: { zh: '面積（m²）', en: 'Area (m²)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖鑽石形草地的面積：</div><div class="geo-svg-box">${makeSvg('上高', '下高')}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the area of the diamond-shaped lawn below:</div><div class="geo-svg-box">${makeSvg('h₁', 'h₂')}</div></div>`
            },
            qText: { zh: `鑽石形（上梯形 ${top},${mid},高${h1}；下三角形高${h2}）求面積`, en: `Diamond (trapezium ${top},${mid},h=${h1} + triangle h=${h2}), find area` },
            answerInt: total, answerScale: 0, displayAnswer: { zh: String(total), en: String(total) },
            steps: {
              zh: [
                `【分割法】沿虛線分成上方梯形和下方三角形。`,
                `上方梯形面積 = (${top} + ${mid}) × ${h1} ÷ 2 = ${trapA}（m²）`,
                `下方三角形面積 = ${mid} × ${h2} ÷ 2 = ${triA}（m²）`,
                `總面積 = ${trapA} + ${triA} = ${total}（m²）`
              ],
              en: [
                `[Split Method] Split along the dashed line into a trapezium and a triangle.`,
                `Upper trapezium area = (${top} + ${mid}) × ${h1} ÷ 2 = ${trapA} m²`,
                `Lower triangle area = ${mid} × ${h2} ÷ 2 = ${triA} m²`,
                `Total area = ${trapA} + ${triA} = ${total} m²`
              ]
            }
          };
        } else if (subType === 'lShape') {
          const w1 = randInt(6, 12), h1 = randInt(10, 16), w2 = randInt(5, 10), h2 = randInt(4, h1 - 4);
          const a1 = w1 * h1, a2 = w2 * h2, total = a1 + a2;
          const svg = `<svg viewBox="0 0 360 205" aria-label="L-shape"><polygon points="65,28 175,28 175,100 285,100 285,172 65,172" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="175" y1="100" x2="175" y2="172" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="6,4"/><text x="120" y="22" text-anchor="middle" font-size="17" font-weight="800" fill="#2A3535">${w1} cm</text><text x="55" y="106" text-anchor="end" font-size="17" font-weight="800" fill="#2A3535">${h1} cm</text><text x="230" y="92" text-anchor="middle" font-size="17" font-weight="800" fill="#2A3535">${w2} cm</text><text x="295" y="142" text-anchor="start" font-size="17" font-weight="800" fill="#2A3535">${h2} cm</text></svg>`;
          return {
            key: `poly:L:${w1}:${h1}:${w2}:${h2}`, type: 'decimal', tag,
            hint: { zh: '沿虛線分成左、右兩個長方形計算（單位：cm²）', en: 'Split along the dashed line into two rectangles (in cm²)' },
            answerLabel: { zh: '面積（cm²）', en: 'Area (cm²)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">計算下圖多邊形的面積：</div><div class="geo-svg-box">${svg}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">Find the area of the composite polygon below:</div><div class="geo-svg-box">${svg}</div></div>`
            },
            qText: { zh: `L形（左 ${w1}×${h1}，右 ${w2}×${h2}）求面積`, en: `L-shape (left ${w1}×${h1}, right ${w2}×${h2}), find area` },
            answerInt: total, answerScale: 0, displayAnswer: { zh: String(total), en: String(total) },
            steps: {
              zh: [
                `【分割法】沿虛線分成左、右兩個長方形。`,
                `左方長方形面積 = ${w1} × ${h1} = ${a1}（cm²）`,
                `右方長方形面積 = ${w2} × ${h2} = ${a2}（cm²）`,
                `總面積 = ${a1} + ${a2} = ${total}（cm²）`
              ],
              en: [
                `[Split Method] Split along the dashed line into left and right rectangles.`,
                `Left rectangle area = ${w1} × ${h1} = ${a1} cm²`,
                `Right rectangle area = ${w2} × ${h2} = ${a2} cm²`,
                `Total area = ${a1} + ${a2} = ${total} cm²`
              ]
            }
          };
        } else if (subType === 'rectCutTri') {
          const side = randInt(12, 20), t1 = randInt(2, 4) * 2, t2 = randInt(3, 6);
          const sqArea = side * side, triArea = (t1 * t2) / 2, rem = sqArea - triArea;
          const makeSvg = (sLbl, cLbl, dLbl) => `<svg viewBox="0 0 360 200" aria-label="Square minus triangle"><polygon points="65,24 225,24 225,74 182,104 225,134 225,172 65,172" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><line x1="225" y1="74" x2="225" y2="134" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="5,4"/><text x="145" y="192" text-anchor="middle" font-size="16" font-weight="800" fill="#2A3535">${sLbl}</text><text x="236" y="100" text-anchor="start" font-size="15" font-weight="800" fill="${pal.accent}">${cLbl}</text><text x="236" y="122" text-anchor="start" font-size="14" font-weight="700" fill="${pal.accent}">${dLbl}</text></svg>`;
          return {
            key: `poly:cut:${side}:${t1}:${t2}`, type: 'decimal', tag,
            hint: { zh: '可用填補法：正方形面積 − 剪去的三角形面積（單位：cm²）', en: 'Subtraction method: square area − cut-out triangle area (in cm²)' },
            answerLabel: { zh: '面積（cm²）', en: 'Area (cm²)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">從邊長 ${hl(side)} cm 的正方形中剪去一個底 ${hl(t1)} cm、高 ${hl(t2)} cm 的直角三角形，求餘下圖形的面積：</div><div class="geo-svg-box">${makeSvg(`正方形邊長 ${side} cm`, '剪去三角形', `底 ${t1} cm、高 ${t2} cm`)}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">A right triangle (base ${hl(t1)} cm, height ${hl(t2)} cm) is cut out from a square of side ${hl(side)} cm. Find the remaining area:</div><div class="geo-svg-box">${makeSvg(`Square side ${side} cm`, 'Cut-out triangle', `b=${t1} cm, h=${t2} cm`)}</div></div>`
            },
            qText: { zh: `邊長 ${side} cm 正方形剪去底 ${t1} 高 ${t2} 三角形`, en: `Square (${side} cm) minus triangle (b=${t1}, h=${t2})` },
            answerInt: rem, answerScale: 0, displayAnswer: { zh: String(rem), en: String(rem) },
            steps: {
              zh: [
                `【填補法】先求原本正方形的面積：${side} × ${side} = ${sqArea}（cm²）`,
                `再求剪去的三角形面積：${t1} × ${t2} ÷ 2 = ${triArea}（cm²）`,
                `餘下圖形面積 = ${sqArea} − ${triArea} = ${rem}（cm²）`
              ],
              en: [
                `[Subtraction Method] Original square area = ${side} × ${side} = ${sqArea} cm²`,
                `Cut-out triangle area = ${t1} × ${t2} ÷ 2 = ${triArea} cm²`,
                `Remaining area = ${sqArea} − ${triArea} = ${rem} cm²`
              ]
            }
          };
        } else {
          const top = randInt(12, 20), bot = top - randInt(4, 8), h = randInt(4, 7) * 2, pathW = pick([2, 3]);
          const trapA = ((top + bot) * h) / 2, pathA = pathW * h, rem = trapA - pathA;
          const makeSvg = (tLbl, bLbl, hLbl) => `<svg viewBox="0 0 370 195" aria-label="Trapezium minus path"><polygon points="45,34 285,34 250,152 100,152" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="3.5"/><polygon points="163,34 191,34 173,152 145,152" fill="#FFFDF8" stroke="${pal.accent}" stroke-width="2.5"/><line x1="285" y1="34" x2="285" y2="152" stroke="#5F6F6E" stroke-width="2" stroke-dasharray="5,4"/><text x="165" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#2A3535">${tLbl}</text><text x="175" y="178" text-anchor="middle" font-size="16" font-weight="800" fill="#2A3535">${bLbl}</text><text x="293" y="98" text-anchor="start" font-size="16" font-weight="800" fill="#2A3535">${hLbl}</text></svg>`;
          return {
            key: `poly:path:${top}:${bot}:${h}:${pathW}`, type: 'decimal', tag,
            hint: { zh: '可用填補法：梯形面積 − 中間通道面積（單位：m²）', en: 'Subtraction method: trapezium area − path area (in m²)' },
            answerLabel: { zh: '面積（m²）', en: 'Area (m²)' },
            qHTML: {
              zh: `<div class="geo-wrap"><div class="geo-prompt">梯形場地中間有一條闊 ${hl(pathW)} m 的平行四邊形通道，求着色場地的面積：</div><div class="geo-svg-box">${makeSvg(`上底 ${top} m（通道闊 ${pathW} m）`, `下底 ${bot} m`, `高 ${h} m`)}</div></div>`,
              en: `<div class="geo-wrap"><div class="geo-prompt">A trapezium hall has a parallelogram walkway of width ${hl(pathW)} m. Find the shaded area:</div><div class="geo-svg-box">${makeSvg(`Top ${top} m (path ${pathW} m)`, `Bottom ${bot} m`, `h = ${h} m`)}</div></div>`
            },
            qText: { zh: `梯形(${top},${bot},高${h})減去闊 ${pathW} m 通道`, en: `Trapezium (${top},${bot},h=${h}) minus ${pathW} m path` },
            answerInt: rem, answerScale: 0, displayAnswer: { zh: String(rem), en: String(rem) },
            steps: {
              zh: [
                `整個梯形面積 = (${top} + ${bot}) × ${h} ÷ 2 = ${trapA}（m²）`,
                `中間平行四邊形通道面積 = ${pathW} × ${h} = ${pathA}（m²）`,
                `着色場地面積 = ${trapA} − ${pathA} = ${rem}（m²）`
              ],
              en: [
                `Whole trapezium area = (${top} + ${bot}) × ${h} ÷ 2 = ${trapA} m²`,
                `Walkway area = ${pathW} × ${h} = ${pathA} m²`,
                `Shaded area = ${trapA} − ${pathA} = ${rem} m²`
              ]
            }
          };
        }
      }

      // ==========================================
      // v2 新增：校本真題題型生成器（參考聖瑪大肋納學校第一段測驗一 & 二）
      // ==========================================
      function makeShuffledChoice(rawOptions, correctIdx) {
        const tagged = rawOptions.map((opt, idx) => ({ ...opt, _isCorrect: idx === correctIdx }));
        for (let i = tagged.length - 1; i > 0; i--) {
          const j = randInt(0, i);
          [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
        }
        const letters = ['A', 'B', 'C', 'D'];
        let answerChoice = 'A';
        let correctText = { zh: '', en: '' };
        const options = tagged.map((item, idx) => {
          const id = letters[idx];
          if (item._isCorrect) {
            answerChoice = id;
            correctText = { zh: `${id}. ${item.text.zh}`, en: `${id}. ${item.text.en}` };
          }
          return { id, html: item.html, text: item.text };
        });
        return { options, answerChoice, displayAnswer: correctText };
      }

      // 1) 校本分數題型：擴分填空、最小公分母通分、概念選擇、只列橫式
      function genSchoolFraction(diff = 'standard') {
        const mode = pick(['fracExpand', 'fracLcm', 'fracConcept', 'fracExprOnly']);
        const tag = { zh: '分數（校本真題題型）', en: 'Fractions (School Quiz)' };

        if (mode === 'fracExpand') {
          const [n, d] = pick([[2, 5], [3, 8], [4, 7], [5, 9], [3, 7], [5, 6], [2, 9], [7, 8]]);
          const k = randInt(3, 13);
          const askNum = Math.random() < 0.55;
          const bigN = n * k, bigD = d * k;
          if (askNum) {
            return {
              key: `sch:fracExpN:${n}/${d}:${k}`, type: 'decimal', tag,
              hint: { zh: '分子和分母要同乘以相同的數！', en: 'Multiply numerator and denominator by the same number!' },
              answerLabel: { zh: '空格應填', en: 'Missing Number' },
              qHTML: {
                zh: `<div class="q-stack"><div class="avg-prompt">把分數擴分，求空格內應填的數字：</div><div class="q-expr-line">${renderFracHTML(n, d)} <span class="op">=</span> <span class="math-term"><span class="frac"><span class="num"><span class="blank-box">?</span></span><span class="den">${bigD}</span></span></span></div></div>`,
                en: `<div class="q-stack"><div class="avg-prompt">Expand the fraction and find the missing number:</div><div class="q-expr-line">${renderFracHTML(n, d)} <span class="op">=</span> <span class="math-term"><span class="frac"><span class="num"><span class="blank-box">?</span></span><span class="den">${bigD}</span></span></span></div></div>`
              },
              qText: { zh: `擴分填空：${n}/${d} = ( ? )/${bigD}`, en: `Expand fraction: ${n}/${d} = ( ? )/${bigD}` },
              answerInt: bigN, answerScale: 0, displayAnswer: { zh: String(bigN), en: String(bigN) },
              steps: {
                zh: [`分母由 ${d} 變成 ${bigD}，乘以了 ${bigD} ÷ ${d} = ${k}`, `根據分數擴分性質，分子也要乘以 ${k}：${n} × ${k} = ${bigN}`],
                en: [`Denominator changed from ${d} to ${bigD} (× ${k})`, `Multiply the numerator by ${k}: ${n} × ${k} = ${bigN}`]
              }
            };
          } else {
            return {
              key: `sch:fracExpD:${n}/${d}:${k}`, type: 'decimal', tag,
              hint: { zh: '先看分子乘了幾倍，分母也要乘以相同的倍數！', en: 'Find the multiplier from the numerator, then apply it to the denominator!' },
              answerLabel: { zh: '空格應填', en: 'Missing Number' },
              qHTML: {
                zh: `<div class="q-stack"><div class="avg-prompt">把分數擴分，求空格內應填的數字：</div><div class="q-expr-line">${renderFracHTML(n, d)} <span class="op">=</span> <span class="math-term"><span class="frac"><span class="num">${bigN}</span><span class="den"><span class="blank-box">?</span></span></span></span></div></div>`,
                en: `<div class="q-stack"><div class="avg-prompt">Expand the fraction and find the missing number:</div><div class="q-expr-line">${renderFracHTML(n, d)} <span class="op">=</span> <span class="math-term"><span class="frac"><span class="num">${bigN}</span><span class="den"><span class="blank-box">?</span></span></span></span></div></div>`
              },
              qText: { zh: `擴分填空：${n}/${d} = ${bigN}/( ? )`, en: `Expand fraction: ${n}/${d} = ${bigN}/( ? )` },
              answerInt: bigD, answerScale: 0, displayAnswer: { zh: String(bigD), en: String(bigD) },
              steps: {
                zh: [`分子由 ${n} 變成 ${bigN}，乘以了 ${bigN} ÷ ${n} = ${k}`, `分母也要同乘以 ${k}：${d} × ${k} = ${bigD}`],
                en: [`Numerator changed from ${n} to ${bigN} (× ${k})`, `Multiply the denominator by ${k}: ${d} × ${k} = ${bigD}`]
              }
            };
          }
        }

        if (mode === 'fracLcm') {
          const [d1, d2] = pick([[6, 10], [7, 9], [4, 6], [6, 8], [8, 12], [9, 12], [6, 15], [10, 15], [5, 12]]);
          const n1 = pickCoprimeRem(d1), n2 = pickCoprimeRem(d2);
          const cd = lcm(d1, d2);
          const askLcm = Math.random() < 0.5;
          if (askLcm) {
            return {
              key: `sch:fracLcm:${d1}:${d2}`, type: 'decimal', tag,
              hint: { zh: '最小公分母就是兩個分母的最小公倍數（L.C.M.）', en: 'The least common denominator is the LCM of the two denominators.' },
              answerLabel: { zh: '最小公分母', en: 'Least Common Den.' },
              qHTML: {
                zh: `<div class="q-stack"><div class="avg-prompt">找出以下兩個分數的<strong>最小公分母</strong>：</div><div class="q-expr-line">${renderFracHTML(n1, d1)} <span style="font-size:0.75em;color:var(--text-muted)">和</span> ${renderFracHTML(n2, d2)}</div></div>`,
                en: `<div class="q-stack"><div class="avg-prompt">Find the <strong>least common denominator</strong> of:</div><div class="q-expr-line">${renderFracHTML(n1, d1)} <span style="font-size:0.75em;color:var(--text-muted)">and</span> ${renderFracHTML(n2, d2)}</div></div>`
              },
              qText: { zh: `求 ${n1}/${d1} 和 ${n2}/${d2} 的最小公分母`, en: `Find the LCD of ${n1}/${d1} and ${n2}/${d2}` },
              answerInt: cd, answerScale: 0, displayAnswer: { zh: String(cd), en: String(cd) },
              steps: {
                zh: [`用短除法或列舉倍數找出 ${d1} 和 ${d2} 的最小公倍數（L.C.M.）`, `${d1} 和 ${d2} 的最小公倍數 = ${cd}，所以最小公分母是 ${cd}`],
                en: [`Find the LCM of ${d1} and ${d2}`, `LCM(${d1}, ${d2}) = ${cd}, so the least common denominator is ${cd}`]
              }
            };
          } else {
            const newN1 = n1 * (cd / d1);
            return {
              key: `sch:fracComNum:${n1}/${d1}:${d2}`, type: 'decimal', tag,
              hint: { zh: `先把 ${d1} 和 ${d2} 通分至最小公分母 ${cd}，再看分子變成多少`, en: `Convert to common denominator ${cd}, then find the new numerator` },
              answerLabel: { zh: '通分後的分子', en: 'New Numerator' },
              qHTML: {
                zh: `<div class="q-stack"><div class="avg-prompt">把 ${renderFracHTML(n1, d1)} 和 ${renderFracHTML(n2, d2)} 通分（取最小公分母 ${cd}），則 ${renderFracHTML(n1, d1)} 化為：</div><div class="q-expr-line"><span class="math-term"><span class="frac"><span class="num"><span class="blank-box">?</span></span><span class="den">${cd}</span></span></span></div></div>`,
                en: `<div class="q-stack"><div class="avg-prompt">Using the LCD ${cd} for ${renderFracHTML(n1, d1)} and ${renderFracHTML(n2, d2)}, ${renderFracHTML(n1, d1)} becomes:</div><div class="q-expr-line"><span class="math-term"><span class="frac"><span class="num"><span class="blank-box">?</span></span><span class="den">${cd}</span></span></span></div></div>`
              },
              qText: { zh: `${n1}/${d1} 通分為分母 ${cd} 後的分子是？`, en: `Numerator of ${n1}/${d1} with denominator ${cd}` },
              answerInt: newN1, answerScale: 0, displayAnswer: { zh: String(newN1), en: String(newN1) },
              steps: {
                zh: [`分母由 ${d1} 擴分為 ${cd}，乘以了 ${cd / d1}`, `分子同乘以 ${cd / d1}：${n1} × ${cd / d1} = ${newN1}，化為 ${newN1}/${cd}`],
                en: [`Denominator ${d1} × ${cd / d1} = ${cd}`, `Multiply numerator by ${cd / d1}: ${n1} × ${cd / d1} = ${newN1}`]
              }
            };
          }
        }

        if (mode === 'fracConcept') {
          const item = pick([
            {
              id: 'commonDenName',
              qZh: '計算異分母分數加法時，先找出分母的 L.C.M.，經通分後的分母稱為甚麼？',
              qEn: 'When adding unlike fractions, we find the LCM of the denominators. What is the new shared denominator called?',
              opts: [
                { html: { zh: '公分母', en: 'Common denominator' }, text: { zh: '公分母', en: 'Common denominator' } },
                { html: { zh: '通分', en: 'Reduction to common den.' }, text: { zh: '通分', en: 'Reduction to common den.' } },
                { html: { zh: '約分母', en: 'Simplified denominator' }, text: { zh: '約分母', en: 'Simplified denominator' } },
                { html: { zh: '擴分母', en: 'Expanded denominator' }, text: { zh: '擴分母', en: 'Expanded denominator' } }
              ],
              stepsZh: ['把異分母分數化成相同分母的過程叫「通分」', '通分後那個相同的分母稱為「公分母」'],
              stepsEn: ['Converting fractions to the same denominator is finding a common denominator.', 'The shared denominator is called the "common denominator".']
            },
            {
              id: 'chocLeft',
              qZh: '姐姐有一排朱古力，吃了一半後，給了弟弟 1/4 排。還餘朱古力多少排？',
              qEn: 'Sister has 1 chocolate bar. She eats half of it and gives 1/4 bar to her brother. How much is left?',
              opts: [
                { html: { zh: `${renderFracHTML(1, 4)} 排`, en: `${renderFracHTML(1, 4)} bar` }, text: { zh: '1/4 排', en: '1/4 bar' } },
                { html: { zh: `${renderFracHTML(1, 2)} 排`, en: `${renderFracHTML(1, 2)} bar` }, text: { zh: '1/2 排', en: '1/2 bar' } },
                { html: { zh: '1 排', en: '1 bar' }, text: { zh: '1 排', en: '1 bar' } },
                { html: { zh: `${renderFracHTML(3, 4)} 排`, en: `${renderFracHTML(3, 4)} bar` }, text: { zh: '3/4 排', en: '3/4 bar' } }
              ],
              stepsZh: ['原本有 1 排，吃了一半（1/2 排）後還剩 1 − 1/2 = 1/2 排', '再給弟弟 1/4 排：1/2 − 1/4 = 2/4 − 1/4 = 1/4 排'],
              stepsEn: ['After eating half: 1 − 1/2 = 1/2 bar left.', 'Give 1/4 bar away: 1/2 − 1/4 = 2/4 − 1/4 = 1/4 bar.']
            }
          ]);
          const built = makeShuffledChoice(item.opts, 0);
          return {
            key: `sch:fracC:${item.id}`, type: 'choice', tag,
            hint: { zh: '選出最正確的答案！', en: 'Choose the best answer!' },
            answerLabel: { zh: '你的選擇', en: 'Your Choice' },
            qHTML: { zh: renderWordBox(item.qZh, '📘 概念選擇題'), en: renderWordBox(item.qEn, '📘 Concept MCQ') },
            qText: { zh: item.qZh, en: item.qEn },
            options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
            steps: { zh: item.stepsZh, en: item.stepsEn }
          };
        }

        // fracExprOnly: 只列橫式，不須計算結果
        const exprPool = [
          {
            id: 'juiceSum',
            qZh: '哥哥喝了果汁 1/5 升，妹妹喝了果汁 3/8 升。哥哥和妹妹共喝了果汁多少升？（只選正確橫式）',
            qEn: 'Brother drank 1/5 L of juice and sister drank 3/8 L. Which expression finds the total juice drunk?',
            opts: [
              { html: { zh: `${renderFracHTML(1, 5)} + ${renderFracHTML(3, 8)}`, en: `${renderFracHTML(1, 5)} + ${renderFracHTML(3, 8)}` }, text: { zh: '1/5 + 3/8', en: '1/5 + 3/8' } },
              { html: { zh: `${renderFracHTML(3, 8)} − ${renderFracHTML(1, 5)}`, en: `${renderFracHTML(3, 8)} − ${renderFracHTML(1, 5)}` }, text: { zh: '3/8 − 1/5', en: '3/8 − 1/5' } },
              { html: { zh: `${renderFracHTML(1, 5)} − ${renderFracHTML(3, 8)}`, en: `${renderFracHTML(1, 5)} − ${renderFracHTML(3, 8)}` }, text: { zh: '1/5 − 3/8', en: '1/5 − 3/8' } },
              { html: { zh: `1 − ${renderFracHTML(1, 5)} − ${renderFracHTML(3, 8)}`, en: `1 − ${renderFracHTML(1, 5)} − ${renderFracHTML(3, 8)}` }, text: { zh: '1 − 1/5 − 3/8', en: '1 − 1/5 − 3/8' } }
            ],
            stepsZh: ['求兩人「共喝了多少升」，要用加法把兩人的果汁量相加', '橫式為：1/5 + 3/8（注意不要看錯成減法！）'],
            stepsEn: ['"Total" means addition: add both amounts.', 'Expression: 1/5 + 3/8.']
          },
          {
            id: 'giftShare',
            qZh: '薈薈和哥哥合資買父親節禮物，薈薈付了 52 7/10 元，哥哥付的款項比薈薈少 5 1/5 元。兩人共付了多少元？（只選正確橫式）',
            qEn: 'Hui paid $52 7/10 for a gift. Her brother paid $5 1/5 less than her. Which expression finds the total paid?',
            opts: [
              { html: { zh: `${renderFracHTML(527, 10, true)} + ${renderFracHTML(527, 10, true)} − ${renderFracHTML(26, 5, true)}`, en: `${renderFracHTML(527, 10, true)} + ${renderFracHTML(527, 10, true)} − ${renderFracHTML(26, 5, true)}` }, text: { zh: '52 7/10 + 52 7/10 − 5 1/5', en: '52 7/10 + 52 7/10 − 5 1/5' } },
              { html: { zh: `${renderFracHTML(527, 10, true)} − ${renderFracHTML(26, 5, true)}`, en: `${renderFracHTML(527, 10, true)} − ${renderFracHTML(26, 5, true)}` }, text: { zh: '52 7/10 − 5 1/5', en: '52 7/10 − 5 1/5' } },
              { html: { zh: `${renderFracHTML(527, 10, true)} + ${renderFracHTML(26, 5, true)}`, en: `${renderFracHTML(527, 10, true)} + ${renderFracHTML(26, 5, true)}` }, text: { zh: '52 7/10 + 5 1/5', en: '52 7/10 + 5 1/5' } },
              { html: { zh: `${renderFracHTML(527, 10, true)} + ${renderFracHTML(527, 10, true)} + ${renderFracHTML(26, 5, true)}`, en: `${renderFracHTML(527, 10, true)} + ${renderFracHTML(527, 10, true)} + ${renderFracHTML(26, 5, true)}` }, text: { zh: '52 7/10 + 52 7/10 + 5 1/5', en: '52 7/10 + 52 7/10 + 5 1/5' } }
            ],
            stepsZh: ['哥哥付了：52 7/10 − 5 1/5（元）', '兩人共付 = 薈薈 + 哥哥 = 52 7/10 + (52 7/10 − 5 1/5) = 52 7/10 + 52 7/10 − 5 1/5'],
            stepsEn: ['Brother paid: 52 7/10 − 5 1/5.', 'Total = Hui + Brother = 52 7/10 + 52 7/10 − 5 1/5.']
          },
          {
            id: 'beansMore',
            qZh: '雜貨店有 9 3/5 千克綠豆，比紅豆多 2 7/12 千克。雜貨店共有豆多少千克？（只選正確橫式）',
            qEn: 'A shop has 9 3/5 kg of green beans, which is 2 7/12 kg MORE than red beans. Which expression finds the total beans?',
            opts: [
              { html: { zh: `${renderFracHTML(48, 5, true)} − ${renderFracHTML(31, 12, true)} + ${renderFracHTML(48, 5, true)}`, en: `${renderFracHTML(48, 5, true)} − ${renderFracHTML(31, 12, true)} + ${renderFracHTML(48, 5, true)}` }, text: { zh: '9 3/5 − 2 7/12 + 9 3/5', en: '9 3/5 − 2 7/12 + 9 3/5' } },
              { html: { zh: `${renderFracHTML(48, 5, true)} + ${renderFracHTML(31, 12, true)} + ${renderFracHTML(48, 5, true)}`, en: `${renderFracHTML(48, 5, true)} + ${renderFracHTML(31, 12, true)} + ${renderFracHTML(48, 5, true)}` }, text: { zh: '9 3/5 + 2 7/12 + 9 3/5', en: '9 3/5 + 2 7/12 + 9 3/5' } },
              { html: { zh: `${renderFracHTML(48, 5, true)} − ${renderFracHTML(31, 12, true)}`, en: `${renderFracHTML(48, 5, true)} − ${renderFracHTML(31, 12, true)}` }, text: { zh: '9 3/5 − 2 7/12', en: '9 3/5 − 2 7/12' } },
              { html: { zh: `${renderFracHTML(48, 5, true)} + ${renderFracHTML(31, 12, true)}`, en: `${renderFracHTML(48, 5, true)} + ${renderFracHTML(31, 12, true)}` }, text: { zh: '9 3/5 + 2 7/12', en: '9 3/5 + 2 7/12' } }
            ],
            stepsZh: ['關鍵字：「綠豆比紅豆多」代表紅豆比較少！所以紅豆 = 9 3/5 − 2 7/12', '兩種豆共有 = 紅豆 + 綠豆 = 9 3/5 − 2 7/12 + 9 3/5'],
            stepsEn: ['Green beans are MORE than red beans, so red beans = 9 3/5 − 2 7/12.', 'Total = 9 3/5 − 2 7/12 + 9 3/5.']
          }
        ];
        const chosen = pick(exprPool);
        const built = makeShuffledChoice(chosen.opts, 0);
        return {
          key: `sch:fracExpr:${chosen.id}`, type: 'choice', tag, gridCols: 1,
          hint: { zh: '只選正確的橫式，不須計算結果！小心「比…多／少」的加減關係。', en: 'Choose the correct expression only — watch out for "more/less than"!' },
          answerLabel: { zh: '正確橫式', en: 'Correct Expression' },
          qHTML: { zh: renderWordBox(chosen.qZh, '✍️ 只列橫式（不須計算）'), en: renderWordBox(chosen.qEn, '✍️ Expression Only') },
          qText: { zh: chosen.qZh, en: chosen.qEn },
          options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
          steps: { zh: chosen.stepsZh, en: chosen.stepsEn }
        };
      }

      // 2) 校本小數題型：乘除比大小、已知積推算、三位小數乘法、求商與餘數、分配律速算、概念選擇、只列橫式
      function genSchoolDecimal(diff = 'standard', subset = null) {
        const allModes = ['decMulCompare', 'decDivCompare', 'decKnownProd', 'decMul3dp', 'decDivRem', 'decQuickDist', 'decConcept', 'decExprOnly'];
        const mode = subset ? pick(subset) : pick(allModes);
        const tag = { zh: '小數乘除（校本真題題型）', en: 'Decimals (School Quiz)' };

        if (mode === 'decMulCompare') {
          const variant = pick(['lt1', 'gt1', 'shiftEq', 'scaleGt']);
          let left, right, ans, sZh, sEn;
          if (variant === 'lt1') {
            const a = formatScaledDecimal(randInt(125, 685), 1);
            const m = formatScaledDecimal(randInt(2, 9), 1);
            left = `${a} × ${m}`; right = a; ans = '<';
            sZh = [`一個正數乘以小於 1 的數（${m} < 1），積會比原數小`, `所以 ${left} < ${right}`];
            sEn = [`Multiplying a positive number by a number less than 1 (${m} < 1) makes it smaller.`, `So ${left} < ${right}.`];
          } else if (variant === 'gt1') {
            const a = formatScaledDecimal(randInt(1245, 5895), 2);
            const m = formatScaledDecimal(randInt(12, 34), 1);
            left = `${a} × ${m}`; right = a; ans = '>';
            sZh = [`一個正數乘以大於 1 的數（${m} > 1），積會比原數大`, `所以 ${left} > ${right}`];
            sEn = [`Multiplying a positive number by a number greater than 1 (${m} > 1) makes it larger.`, `So ${left} > ${right}.`];
          } else if (variant === 'shiftEq') {
            const aInt = randInt(1234, 8976), bInt = randInt(23, 87);
            left = `${formatScaledDecimal(aInt, 2)} × ${formatScaledDecimal(bInt, 2)}`;
            right = `${formatScaledDecimal(aInt, 3)} × ${formatScaledDecimal(bInt, 1)}`;
            ans = '=';
            sZh = ['左邊兩個因數共有 2 + 2 = 4 位小數；右邊共有 3 + 1 = 4 位小數', '數字完全相同，且總小數位數相等（一數縮小 10 倍、另一數擴大 10 倍，積不變），所以填「=」'];
            sEn = ['Both sides have the exact same digits and 4 decimal places in total (2+2 = 3+1).', 'One factor ÷10 and the other ×10 keeps the product equal: ='];
          } else {
            const aInt = randInt(124, 658), bInt = randInt(14, 48);
            left = `${formatScaledDecimal(aInt, 1)} × ${formatScaledDecimal(bInt, 1)}`;
            right = `${formatScaledDecimal(aInt, 3)} × ${formatScaledDecimal(bInt, 2)}`;
            ans = '>';
            sZh = ['兩邊數字相同，但左邊只有 2 位小數，右邊有 5 位小數', '左邊明顯大於右邊，所以填「>」'];
            sEn = ['Same digits, but left has 2 decimal places while right has 5 decimal places.', 'Left is much larger: >'];
          }
          return {
            key: `sch:mulCmp:${left}:${right}`, type: 'compare', tag,
            hint: { zh: '不用死算！善用「乘以大於／小於 1」與「總小數位數」快速比較。', en: 'Compare smartly using ×(>1 or <1) and total decimal places!' },
            answerLabel: { zh: '比大小', en: 'Compare' },
            qHTML: {
              zh: `<div class="q-stack"><div class="avg-prompt">在 ○ 裡填上「>」、「<」或「=」：</div><div class="q-expr-line"><span>${left}</span><span class="cmp-circle">○</span><span>${right}</span></div></div>`,
              en: `<div class="q-stack"><div class="avg-prompt">Fill in ">", "<", or "=" in the circle:</div><div class="q-expr-line"><span>${left}</span><span class="cmp-circle">○</span><span>${right}</span></div></div>`
            },
            qText: { zh: `比較大小：${left} ○ ${right}`, en: `Compare: ${left} ○ ${right}` },
            answerCompare: ans, displayAnswer: { zh: ans, en: ans },
            steps: { zh: sZh, en: sEn }
          };
        }

        if (mode === 'decDivCompare') {
          const item = pick([
            {
              left: '0.452 ÷ 452', right: '1', ans: '<',
              sZh: ['被除數 0.452 小於除數 452，所以商一定小於 1（0.452 ÷ 452 = 0.001）', '因此填「<」'],
              sEn: ['Dividend 0.452 is smaller than divisor 452, so the quotient is less than 1 (0.001).', 'Answer: <']
            },
            {
              left: '7.28 ÷ 0.1', right: '7.28', ans: '>',
              sZh: ['除以 0.1 相當於乘以 10（除數小於 1，商比被除數大）：7.28 ÷ 0.1 = 72.8', '72.8 > 7.28，所以填「>」'],
              sEn: ['Dividing by 0.1 is the same as multiplying by 10: 7.28 ÷ 0.1 = 72.8.', '72.8 > 7.28, so answer: >']
            },
            {
              left: '4.7 × 1', right: '4.7 ÷ 1', ans: '=',
              sZh: ['任何數乘以 1 或除以 1 都等於原本的數（4.7）', '所以兩邊相等，填「=」'],
              sEn: ['Any number × 1 or ÷ 1 stays unchanged (4.7).', 'Answer: =']
            },
            {
              left: '2.91 ÷ 100', right: '0.291', ans: '<',
              sZh: ['除以 100 小數點向左移兩位：2.91 ÷ 100 = 0.0291', '0.0291 < 0.291，所以填「<」'],
              sEn: ['Dividing by 100 moves the decimal point 2 places left: 0.0291.', '0.0291 < 0.291, so answer: <']
            },
            {
              left: '12.30', right: '12.3', ans: '=',
              sZh: ['根據小數的性質，小數末尾添上 0 或去掉 0，小數的大小不變', '所以 12.30 = 12.3'],
              sEn: ['Trailing zeros after a decimal point do not change the value.', 'So 12.30 = 12.3.']
            },
            {
              left: '1 ÷ 4', right: '0.4', ans: '<',
              sZh: ['1 ÷ 4 = 0.25', '0.25 < 0.4，所以填「<」'],
              sEn: ['1 ÷ 4 = 0.25.', '0.25 < 0.4, so answer: <']
            }
          ]);
          return {
            key: `sch:divCmp:${item.left}:${item.right}`, type: 'compare', tag,
            hint: { zh: '注意：除以小於 1 的數商會變大；被除數小於除數時商小於 1！', en: 'Tip: dividing by <1 makes the quotient larger; dividend < divisor means quotient < 1!' },
            answerLabel: { zh: '比大小', en: 'Compare' },
            qHTML: {
              zh: `<div class="q-stack"><div class="avg-prompt">在 ○ 裡填上「>」、「<」或「=」：</div><div class="q-expr-line"><span>${item.left}</span><span class="cmp-circle">○</span><span>${item.right}</span></div></div>`,
              en: `<div class="q-stack"><div class="avg-prompt">Fill in ">", "<", or "=" in the circle:</div><div class="q-expr-line"><span>${item.left}</span><span class="cmp-circle">○</span><span>${item.right}</span></div></div>`
            },
            qText: { zh: `比較大小：${item.left} ○ ${item.right}`, en: `Compare: ${item.left} ○ ${item.right}` },
            answerCompare: item.ans, displayAnswer: { zh: item.ans, en: item.ans },
            steps: { zh: item.sZh, en: item.sEn }
          };
        }

        if (mode === 'decKnownProd') {
          const [A, B] = pick([[205, 36], [125, 24], [315, 18], [245, 32], [185, 42], [405, 28]]);
          const P = A * B;
          const [sA, sB] = pick([[1, 0], [2, 1], [0, 3], [1, 1], [2, 2]]);
          const totalS = sA + sB;
          const aStr = formatScaledDecimal(A, sA), bStr = formatScaledDecimal(B, sB);
          const ansStr = formatScaledDecimal(P, totalS);
          return {
            key: `sch:knownP:${A}:${B}:${sA}:${sB}`, type: 'decimal', tag,
            hint: { zh: '根據已知整數積，數一數兩個因數共有幾位小數即可！', en: 'Count the total decimal places in both factors and shift the decimal point!' },
            answerLabel: { zh: '你的答案', en: 'Your Answer' },
            qHTML: {
              zh: `<div class="q-stack"><div class="given-box">已知 ${A} × ${B} = ${P}</div><div class="q-expr-line"><span>${aStr}</span> <span class="op">×</span> <span>${bStr}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span></div></div>`,
              en: `<div class="q-stack"><div class="given-box">Given ${A} × ${B} = ${P}</div><div class="q-expr-line"><span>${aStr}</span> <span class="op">×</span> <span>${bStr}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span></div></div>`
            },
            qText: { zh: `已知 ${A} × ${B} = ${P}，求 ${aStr} × ${bStr}`, en: `Given ${A} × ${B} = ${P}, find ${aStr} × ${bStr}` },
            answerInt: P, answerScale: totalS, displayAnswer: { zh: ansStr, en: ansStr },
            steps: {
              zh: [`兩個因數共有 ${sA} + ${sB} = ${totalS} 位小數`, `把 ${P} 的小數點向左移 ${totalS} 位，得到 ${ansStr}`],
              en: [`Total decimal places: ${sA} + ${sB} = ${totalS}`, `Shift decimal point of ${P} left by ${totalS} place(s): ${ansStr}`]
            }
          };
        }

        if (mode === 'decMul3dp') {
          const [aInt, aS, bInt, bS] = pick([
            [86, 1, 57, 3], [4, 1, 25, 3], [6, 1, 15, 3], [45, 1, 32, 3],
            [8, 1, 125, 3], [74, 1, 35, 3], [32, 1, 45, 3], [65, 1, 24, 3]
          ]);
          const prod = aInt * bInt, totS = aS + bS;
          const aStr = formatScaledDecimal(aInt, aS), bStr = formatScaledDecimal(bInt, bS);
          const ansStr = formatScaledDecimal(prod, totS);
          return {
            key: `sch:mul3dp:${aStr}:${bStr}`, type: 'decimal', tag,
            hint: { zh: `先按整數相乘，再從右邊數出 ${totS} 位點上小數點（位數不夠要補 0！）`, en: `Multiply as whole numbers, then count ${totS} decimal places from the right (pad with zeros if needed)!` },
            answerLabel: { zh: '你的答案', en: 'Your Answer' },
            qHTML: {
              zh: `<div class="q-stack"><div class="avg-prompt">計算以下小數乘法（小心小數點定位與補 0）：</div><div class="q-expr-line"><span>${aStr}</span> <span class="op">×</span> <span>${bStr}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span></div></div>`,
              en: `<div class="q-stack"><div class="avg-prompt">Calculate (watch decimal places & leading zeros):</div><div class="q-expr-line"><span>${aStr}</span> <span class="op">×</span> <span>${bStr}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span></div></div>`
            },
            qText: { zh: `${aStr} × ${bStr} = ?`, en: `${aStr} × ${bStr} = ?` },
            answerInt: prod, answerScale: totS, displayAnswer: { zh: ansStr, en: ansStr },
            steps: {
              zh: [`先當作整數相乘：${aInt} × ${bInt} = ${prod}`, `兩個因數共有 ${aS} + ${bS} = ${totS} 位小數`, `從右邊數出 ${totS} 位點上小數點（去掉末尾多餘的 0），得 ${ansStr}`],
              en: [`Multiply as integers: ${aInt} × ${bInt} = ${prod}`, `Total decimal places: ${aS} + ${bS} = ${totS}`, `Place the decimal point ${totS} digits from the right: ${ansStr}`]
            }
          };
        }

        if (mode === 'decDivRem') {
          const variant = pick(['findRem', 'findQuot', 'wordRemChoice']);
          if (variant === 'findRem') {
            const [divd, dInt, quot, remInt] = pick([
              [319, 65, 49, 5], [222, 54, 41, 6], [145, 32, 45, 10], [85, 24, 35, 10], [176, 45, 39, 5]
            ]);
            const dStr = formatScaledDecimal(dInt, 1);
            const remStr = formatScaledDecimal(remInt, 1);
            return {
              key: `sch:divRem:${divd}:${dStr}`, type: 'decimal', tag,
              hint: { zh: '餘數的小數點必須對齊「原本被除數」的小數點！可用「被除數 − 除數 × 商」驗算。', en: 'Align the remainder decimal point with the ORIGINAL dividend! Check: dividend − divisor × quotient.' },
              answerLabel: { zh: '餘數是', en: 'Remainder' },
              qHTML: {
                zh: `<div class="q-stack"><div class="avg-prompt">填出以下小數除法的<strong>餘數</strong>：</div><div class="q-expr-line"><span>${divd}</span> <span class="op">÷</span> <span>${dStr}</span> <span class="op">=</span> <span>${quot}</span> <span class="op">…</span> <span class="blank-box">?</span></div></div>`,
                en: `<div class="q-stack"><div class="avg-prompt">Find the <strong>remainder</strong> of this decimal division:</div><div class="q-expr-line"><span>${divd}</span> <span class="op">÷</span> <span>${dStr}</span> <span class="op">=</span> <span>${quot}</span> <span class="op">…</span> <span class="blank-box">?</span></div></div>`
              },
              qText: { zh: `${divd} ÷ ${dStr} = ${quot} … ( ? )`, en: `${divd} ÷ ${dStr} = ${quot} … ( ? )` },
              answerInt: remInt, answerScale: 1, displayAnswer: { zh: remStr, en: remStr },
              steps: {
                zh: [`用乘法驗算已分掉的數量：${dStr} × ${quot} = ${formatScaledDecimal(dInt * quot, 1)}`, `餘數 = 原被除數 − 已分掉的數 = ${divd} − ${formatScaledDecimal(dInt * quot, 1)} = ${remStr}（注意不是 ${remInt}！）`],
                en: [`Multiply divisor by quotient: ${dStr} × ${quot} = ${formatScaledDecimal(dInt * quot, 1)}`, `Remainder = ${divd} − ${formatScaledDecimal(dInt * quot, 1)} = ${remStr}`]
              }
            };
          } else if (variant === 'findQuot') {
            const [divd, dInt, quot, remInt] = pick([
              [222, 54, 41, 6], [319, 65, 49, 5], [150, 46, 32, 28], [200, 126, 15, 110]
            ]);
            const dStr = formatScaledDecimal(dInt, 1);
            const remStr = formatScaledDecimal(remInt, 1);
            return {
              key: `sch:divQuot:${divd}:${dStr}`, type: 'decimal', tag,
              hint: { zh: '把被除數和除數同乘以 10 化成整數除法，求整數商！', en: 'Multiply both by 10 to get whole numbers, then find the whole-number quotient!' },
              answerLabel: { zh: '商是', en: 'Quotient' },
              qHTML: {
                zh: `<div class="q-stack"><div class="avg-prompt">填出以下小數除法的<strong>整數商</strong>：</div><div class="q-expr-line"><span>${divd}</span> <span class="op">÷</span> <span>${dStr}</span> <span class="op">=</span> <span class="blank-box">?</span> <span class="op">…</span> <span>${remStr}</span></div></div>`,
                en: `<div class="q-stack"><div class="avg-prompt">Find the <strong>whole-number quotient</strong>:</div><div class="q-expr-line"><span>${divd}</span> <span class="op">÷</span> <span>${dStr}</span> <span class="op">=</span> <span class="blank-box">?</span> <span class="op">…</span> <span>${remStr}</span></div></div>`
              },
              qText: { zh: `${divd} ÷ ${dStr} = ( ? ) … ${remStr}`, en: `${divd} ÷ ${dStr} = ( ? ) … ${remStr}` },
              answerInt: quot, answerScale: 0, displayAnswer: { zh: String(quot), en: String(quot) },
              steps: {
                zh: [`同乘以 10 化為整數除法：${divd * 10} ÷ ${dInt}`, `${divd * 10} ÷ ${dInt} = ${quot} … ${remInt}（還原餘數為 ${remStr}），所以商是 ${quot}`],
                en: [`Multiply both by 10: ${divd * 10} ÷ ${dInt}`, `${divd * 10} ÷ ${dInt} = ${quot} R ${remInt} (original remainder ${remStr}), so quotient = ${quot}`]
              }
            };
          } else {
            const sc = pick([
              { itemZh: '故事書', unitZh: '本', itemEn: 'storybooks', priceStr: '12.6', budget: 200, q: 15, rem: '11', trap1: '1.1', trap2: '110' },
              { itemZh: '水彩筆', unitZh: '盒', itemEn: 'paint sets', priceStr: '18.5', budget: 150, q: 8, rem: '2', trap1: '0.2', trap2: '20' },
              { itemZh: '手工紙', unitZh: '包', itemEn: 'craft packs', priceStr: '14.5', budget: 120, q: 8, rem: '4', trap1: '0.4', trap2: '40' }
            ]);
            const built = makeShuffledChoice([
              { html: { zh: `最多 ${sc.q} ${sc.unitZh}，還餘 ${sc.rem} 元`, en: `${sc.q} ${sc.itemEn}, $${sc.rem} left` }, text: { zh: `${sc.q} ${sc.unitZh}，餘 ${sc.rem} 元`, en: `${sc.q}, $${sc.rem} left` } },
              { html: { zh: `最多 ${sc.q} ${sc.unitZh}，還餘 ${sc.trap2} 元`, en: `${sc.q} ${sc.itemEn}, $${sc.trap2} left` }, text: { zh: `${sc.q} ${sc.unitZh}，餘 ${sc.trap2} 元`, en: `${sc.q}, $${sc.trap2} left` } },
              { html: { zh: `最多 ${sc.q} ${sc.unitZh}，還餘 ${sc.trap1} 元`, en: `${sc.q} ${sc.itemEn}, $${sc.trap1} left` }, text: { zh: `${sc.q} ${sc.unitZh}，餘 ${sc.trap1} 元`, en: `${sc.q}, $${sc.trap1} left` } },
              { html: { zh: `最多 ${sc.q + 1} ${sc.unitZh}，還餘 ${sc.rem} 元`, en: `${sc.q + 1} ${sc.itemEn}, $${sc.rem} left` }, text: { zh: `${sc.q + 1} ${sc.unitZh}，餘 ${sc.rem} 元`, en: `${sc.q + 1}, $${sc.rem} left` } }
            ], 0);
            return {
              key: `sch:wordRem:${sc.budget}:${sc.priceStr}`, type: 'choice', tag,
              hint: { zh: '把除數化整算完後，餘數一定要縮小 10 倍還原（或用 總錢 − 單價×本數 驗算）！', en: 'Remember to divide the scaled remainder back by 10 (or check: total − price × count)!' },
              answerLabel: { zh: '你的選擇', en: 'Your Choice' },
              qHTML: {
                zh: renderWordBox(`${sc.itemZh}每${sc.unitZh}售 ${hl(sc.priceStr)} 元，恩希有 ${hl(sc.budget)} 元，最多可買${sc.itemZh}多少${sc.unitZh}？還餘多少元？`, '📚 購物餘數應用題'),
                en: renderWordBox(`Each ${sc.itemEn.slice(0, -1)} costs $${hl(sc.priceStr)}. With $${hl(sc.budget)}, how many can be bought at most, and how much money is left?`, '📚 Remainder Word Problem')
              },
              qText: { zh: `${sc.budget} ÷ ${sc.priceStr} 最多可買幾${sc.unitZh}、餘幾元？`, en: `$${sc.budget} ÷ $${sc.priceStr}: max count & remainder` },
              options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
              steps: {
                zh: [`${sc.budget} ÷ ${sc.priceStr} = ${sc.budget * 10} ÷ ${Math.round(parseFloat(sc.priceStr) * 10)} = ${sc.q} … ${sc.trap2}`, `餘數要對齊原被除數小數點，除以 10 還原為 ${sc.rem} 元`, `驗算：${sc.priceStr} × ${sc.q} + ${sc.rem} = ${sc.budget} 元，正確！`],
                en: [`${sc.budget} ÷ ${sc.priceStr} = ${sc.budget * 10} ÷ ${Math.round(parseFloat(sc.priceStr) * 10)} = ${sc.q} R ${sc.trap2}`, `Scale remainder back ÷10 → $${sc.rem}`, `Check: $${sc.priceStr} × ${sc.q} + $${sc.rem} = $${sc.budget}`]
              }
            };
          }
        }

        if (mode === 'decQuickDist') {
          const item = pick([
            { expr: '4.35 × 0.25 − 0.35 × 0.25', ansInt: 1, ansScale: 0, ansStr: '1', sZh: ['提出公因數 0.25：(4.35 − 0.35) × 0.25', '= 4 × 0.25 = 1'], sEn: ['Factor out 0.25: (4.35 − 0.35) × 0.25', '= 4 × 0.25 = 1'] },
            { expr: '4.56 × 0.25 + 5.44 × 0.25', ansInt: 25, ansScale: 1, ansStr: '2.5', sZh: ['提出公因數 0.25：(4.56 + 5.44) × 0.25', '= 10 × 0.25 = 2.5'], sEn: ['Factor out 0.25: (4.56 + 5.44) × 0.25', '= 10 × 0.25 = 2.5'] },
            { expr: '6.8 × 0.5 + 3.2 × 0.5', ansInt: 5, ansScale: 0, ansStr: '5', sZh: ['提出公因數 0.5：(6.8 + 3.2) × 0.5', '= 10 × 0.5 = 5'], sEn: ['Factor out 0.5: (6.8 + 3.2) × 0.5', '= 10 × 0.5 = 5'] },
            { expr: '12.5 × 0.8 + 7.5 × 0.8', ansInt: 16, ansScale: 0, ansStr: '16', sZh: ['提出公因數 0.8：(12.5 + 7.5) × 0.8', '= 20 × 0.8 = 16'], sEn: ['Factor out 0.8: (12.5 + 7.5) × 0.8', '= 20 × 0.8 = 16'] },
            { expr: '8.72 × 1.25 − 0.72 × 1.25', ansInt: 10, ansScale: 0, ansStr: '10', sZh: ['提出公因數 1.25：(8.72 − 0.72) × 1.25', '= 8 × 1.25 = 10'], sEn: ['Factor out 1.25: (8.72 − 0.72) × 1.25', '= 8 × 1.25 = 10'] }
          ]);
          return {
            key: `sch:quick:${item.expr}`, type: 'decimal', tag,
            hint: { zh: '加分速算題！先找出相同的因數，利用乘法分配律湊整數！', en: 'Bonus speed calc! Factor out the common number to make a neat whole number!' },
            answerLabel: { zh: '速算結果', en: 'Result' },
            qHTML: {
              zh: `<div class="q-stack"><div class="avg-prompt">🌟 速算題（善用乘法分配律）：</div><div class="q-expr-line"><span>${item.expr}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span></div></div>`,
              en: `<div class="q-stack"><div class="avg-prompt">🌟 Quick Calculation (Distributive Law):</div><div class="q-expr-line"><span>${item.expr}</span> <span class="op">=</span> <span style="color:var(--primary)">?</span></div></div>`
            },
            qText: { zh: `速算：${item.expr}`, en: `Quick calc: ${item.expr}` },
            answerInt: item.ansInt, answerScale: item.ansScale, displayAnswer: { zh: item.ansStr, en: item.ansStr },
            steps: { zh: item.sZh, en: item.sEn }
          };
        }

        if (mode === 'decConcept') {
          const item = pick([
            {
              id: 'mulSmaller',
              qZh: '一個正數乘以下列哪個數，數值會變小？',
              qEn: 'Multiplying a positive number by which of the following makes it SMALLER?',
              opts: [
                { html: { zh: '0.1', en: '0.1' }, text: { zh: '0.1', en: '0.1' } },
                { html: { zh: '1', en: '1' }, text: { zh: '1', en: '1' } },
                { html: { zh: '1.01', en: '1.01' }, text: { zh: '1.01', en: '1.01' } },
                { html: { zh: '10.01', en: '10.01' }, text: { zh: '10.01', en: '10.01' } }
              ],
              sZh: ['一個正數乘以小於 1 的數，積會比原數小', '四個選項中只有 0.1 < 1，所以選 0.1'],
              sEn: ['Multiplying by a number less than 1 makes the product smaller.', 'Only 0.1 < 1, so the answer is 0.1.']
            },
            {
              id: 'divShift10',
              qZh: '整數除以 10，把整數的小數點怎樣移動，會是所求的商？',
              qEn: 'When dividing a whole number by 10, how does the decimal point move?',
              opts: [
                { html: { zh: '左移一個位', en: 'Left 1 place' }, text: { zh: '左移一個位', en: 'Left 1 place' } },
                { html: { zh: '左移兩個位', en: 'Left 2 places' }, text: { zh: '左移兩個位', en: 'Left 2 places' } },
                { html: { zh: '右移兩個位', en: 'Right 2 places' }, text: { zh: '右移兩個位', en: 'Right 2 places' } },
                { html: { zh: '右移三個位', en: 'Right 3 places' }, text: { zh: '右移三個位', en: 'Right 3 places' } }
              ],
              sZh: ['除以 10 數值縮小 10 倍，小數點向左移 1 個位'],
              sEn: ['Dividing by 10 shifts the decimal point 1 place to the left.']
            },
            {
              id: 'divMakeWhole',
              qZh: '計算 3.6 ÷ 0.12，若把除數轉成整數，除數和被除數要同時乘以多少？',
              qEn: 'To turn the divisor into a whole number in 3.6 ÷ 0.12, multiply both numbers by:',
              opts: [
                { html: { zh: '100', en: '100' }, text: { zh: '100', en: '100' } },
                { html: { zh: '10', en: '10' }, text: { zh: '10', en: '10' } },
                { html: { zh: '1000', en: '1000' }, text: { zh: '1000', en: '1000' } },
                { html: { zh: '2', en: '2' }, text: { zh: '2', en: '2' } }
              ],
              sZh: ['除數 0.12 有兩位小數，要化成整數 12 須乘以 100', '商不變性質：被除數和除數要同時乘以 100（變成 360 ÷ 12）'],
              sEn: ['The divisor 0.12 has 2 decimal places, so multiply both by 100 (360 ÷ 12).']
            },
            {
              id: 'trailingZeroProp',
              qZh: '7.80 這個小數，根據小數的性質，以下說法正確的是哪項？',
              qEn: 'According to the properties of decimals, which statement about 7.80 is true?',
              opts: [
                { html: { zh: '和 7.8 大小相等', en: 'Equal to 7.8' }, text: { zh: '和 7.8 大小相等', en: 'Equal to 7.8' } },
                { html: { zh: '比 7.8 大', en: 'Greater than 7.8' }, text: { zh: '比 7.8 大', en: 'Greater than 7.8' } },
                { html: { zh: '比 7.8 小', en: 'Less than 7.8' }, text: { zh: '比 7.8 小', en: 'Less than 7.8' } },
                { html: { zh: '比 7.8 擴大 10 倍', en: '10 times larger than 7.8' }, text: { zh: '比 7.8 擴大 10 倍', en: '10 times larger than 7.8' } }
              ],
              sZh: ['小數末尾添上 0 或去掉 0，小數的大小不變，所以 7.80 = 7.8'],
              sEn: ['Adding or removing trailing zeros after the decimal point does not change the value: 7.80 = 7.8.']
            },
            {
              id: 'mul640',
              qZh: '6.4 乘以哪個數，等於 640？',
              qEn: '6.4 multiplied by which number equals 640?',
              opts: [
                { html: { zh: '100', en: '100' }, text: { zh: '100', en: '100' } },
                { html: { zh: '10', en: '10' }, text: { zh: '10', en: '10' } },
                { html: { zh: '1000', en: '1000' }, text: { zh: '1000', en: '1000' } },
                { html: { zh: '0.1', en: '0.1' }, text: { zh: '0.1', en: '0.1' } }
              ],
              sZh: ['6.4 變成 640，小數點向右移了兩位，即乘以 100'],
              sEn: ['Moving the decimal point 2 places right (6.4 → 640) means multiplying by 100.']
            }
          ]);
          const built = makeShuffledChoice(item.opts, 0);
          return {
            key: `sch:decC:${item.id}`, type: 'choice', tag,
            hint: { zh: '細心讀題，選出正確答案！', en: 'Read carefully and pick the right answer!' },
            answerLabel: { zh: '你的選擇', en: 'Your Choice' },
            qHTML: { zh: renderWordBox(item.qZh, '📘 小數概念選擇題'), en: renderWordBox(item.qEn, '📘 Decimal Concept MCQ') },
            qText: { zh: item.qZh, en: item.qEn },
            options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
            steps: { zh: item.sZh, en: item.sEn }
          };
        }

        // decExprOnly: 只列橫式（不須計算）
        const chosen = pick([
          {
            id: 'speed5h',
            qZh: '汽車 3 小時行駛 187.5 千米，照這樣計算，5 小時行駛多少千米？（只選正確橫式）',
            qEn: 'A car travels 187.5 km in 3 hours. Which expression finds the distance in 5 hours?',
            opts: [
              { html: { zh: '187.5 ÷ 3 × 5', en: '187.5 ÷ 3 × 5' }, text: { zh: '187.5 ÷ 3 × 5', en: '187.5 ÷ 3 × 5' } },
              { html: { zh: '187.5 × 5', en: '187.5 × 5' }, text: { zh: '187.5 × 5', en: '187.5 × 5' } },
              { html: { zh: '187.5 ÷ 5 × 3', en: '187.5 ÷ 5 × 3' }, text: { zh: '187.5 ÷ 5 × 3', en: '187.5 ÷ 5 × 3' } },
              { html: { zh: '187.5 × 3 × 5', en: '187.5 × 3 × 5' }, text: { zh: '187.5 × 3 × 5', en: '187.5 × 3 × 5' } }
            ],
            sZh: ['先求出 1 小時行駛的距離（歸一法）：187.5 ÷ 3', '再乘以 5 小時：187.5 ÷ 3 × 5'],
            sEn: ['First find the distance in 1 hour: 187.5 ÷ 3.', 'Then multiply by 5 hours: 187.5 ÷ 3 × 5.']
          },
          {
            id: 'crayonChange',
            qZh: '譚老師付出 600 元，買 10 盒彩色筆，每盒售 52.5 元，應找回多少元？（只選正確橫式）',
            qEn: 'Mr. Tam pays $600 for 10 boxes of crayons at $52.5 each. Which expression finds the change?',
            opts: [
              { html: { zh: '600 − 52.5 × 10', en: '600 − 52.5 × 10' }, text: { zh: '600 − 52.5 × 10', en: '600 − 52.5 × 10' } },
              { html: { zh: '52.5 × 10 − 600', en: '52.5 × 10 − 600' }, text: { zh: '52.5 × 10 − 600', en: '52.5 × 10 − 600' } },
              { html: { zh: '(600 − 52.5) × 10', en: '(600 − 52.5) × 10' }, text: { zh: '(600 − 52.5) × 10', en: '(600 − 52.5) × 10' } },
              { html: { zh: '600 ÷ 10 − 52.5', en: '600 ÷ 10 − 52.5' }, text: { zh: '600 ÷ 10 − 52.5', en: '600 ÷ 10 − 52.5' } }
            ],
            sZh: ['10 盒彩色筆共需 52.5 × 10 元', '找回款項 = 付出金額 − 總價錢 = 600 − 52.5 × 10'],
            sEn: ['Cost of 10 boxes: 52.5 × 10.', 'Change = 600 − 52.5 × 10.']
          },
          {
            id: 'riceSalt',
            qZh: '珍珠米每千克 7.8 元，買 3.5 千克，再加一包鹽 4 元，總共付款多少元？（只選正確橫式）',
            qEn: 'Rice costs $7.8/kg. Buying 3.5 kg plus a $4 pack of salt — which expression gives the total cost?',
            opts: [
              { html: { zh: '7.8 × 3.5 + 4', en: '7.8 × 3.5 + 4' }, text: { zh: '7.8 × 3.5 + 4', en: '7.8 × 3.5 + 4' } },
              { html: { zh: '(7.8 + 4) × 3.5', en: '(7.8 + 4) × 3.5' }, text: { zh: '(7.8 + 4) × 3.5', en: '(7.8 + 4) × 3.5' } },
              { html: { zh: '7.8 + 3.5 × 4', en: '7.8 + 3.5 × 4' }, text: { zh: '7.8 + 3.5 × 4', en: '7.8 + 3.5 × 4' } },
              { html: { zh: '7.8 × (3.5 + 4)', en: '7.8 × (3.5 + 4)' }, text: { zh: '7.8 × (3.5 + 4)', en: '7.8 × (3.5 + 4)' } }
            ],
            sZh: ['3.5 千克珍珠米需 7.8 × 3.5 元，再加上 1 包鹽 4 元', '橫式為：7.8 × 3.5 + 4'],
            sEn: ['3.5 kg rice costs 7.8 × 3.5, then add $4 for salt: 7.8 × 3.5 + 4.']
          }
        ]);
        const built = makeShuffledChoice(chosen.opts, 0);
        return {
          key: `sch:decExpr:${chosen.id}`, type: 'choice', tag,
          hint: { zh: '只選正確橫式，不用算出最後結果！', en: 'Select the right expression only (no need to compute)!' },
          answerLabel: { zh: '正確橫式', en: 'Correct Expression' },
          qHTML: { zh: renderWordBox(chosen.qZh, '✍️ 只列橫式（不須計算）'), en: renderWordBox(chosen.qEn, '✍️ Expression Only') },
          qText: { zh: chosen.qZh, en: chosen.qEn },
          options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
          steps: { zh: chosen.sZh, en: chosen.sEn }
        };
      }

      // 3) 校本近似值題型：進位補 0 專練 + 近似值概念選擇
      function genSchoolApprox(diff = 'standard') {
        const tag = { zh: '近似值（校本真題題型）', en: 'Approximations (School Quiz)' };
        if (Math.random() < 0.45) {
          const item = pick([
            {
              id: 'hundredths',
              qZh: '以下哪個說法與「取至百分位」的結果一致？',
              qEn: 'Which phrase means the exact same thing as "round to the nearest hundredth"?',
              opts: [
                { html: { zh: '取至小數點後兩個位', en: 'Correct to 2 decimal places' }, text: { zh: '取至小數點後兩個位', en: 'Correct to 2 decimal places' } },
                { html: { zh: '取至整數', en: 'Nearest whole number' }, text: { zh: '取至整數', en: 'Nearest whole number' } },
                { html: { zh: '取至小數點後一個位', en: 'Correct to 1 decimal place' }, text: { zh: '取至小數點後一個位', en: 'Correct to 1 decimal place' } },
                { html: { zh: '取至百位', en: 'Nearest hundred' }, text: { zh: '取至百位', en: 'Nearest hundred' } }
              ],
              sZh: ['小數點後第 1 位是十分位，第 2 位是百分位', '所以「取至百分位」就是「取至小數點後兩個位」（小心不要和「百位」混淆！）'],
              sEn: ['The 2nd digit after the decimal point is the hundredths place.', 'So "nearest hundredth" = "2 decimal places".']
            },
            {
              id: 'tenths',
              qZh: '以下哪個說法與「取至十分位」的結果一致？',
              qEn: 'Which phrase means the same as "round to the nearest tenth"?',
              opts: [
                { html: { zh: '取至小數點後一個位', en: 'Correct to 1 decimal place' }, text: { zh: '取至小數點後一個位', en: 'Correct to 1 decimal place' } },
                { html: { zh: '取至十位', en: 'Nearest ten' }, text: { zh: '取至十位', en: 'Nearest ten' } },
                { html: { zh: '取至小數點後兩個位', en: 'Correct to 2 decimal places' }, text: { zh: '取至小數點後兩個位', en: 'Correct to 2 decimal places' } },
                { html: { zh: '取至整數', en: 'Nearest whole number' }, text: { zh: '取至整數', en: 'Nearest whole number' } }
              ],
              sZh: ['小數點後第 1 位是十分位，所以「取至十分位」＝「取至小數點後一個位」'],
              sEn: ['The 1st digit after the decimal point is the tenths place (1 decimal place).']
            }
          ]);
          const built = makeShuffledChoice(item.opts, 0);
          return {
            key: `sch:approxC:${item.id}`, type: 'choice', tag,
            hint: { zh: '分清「百分位」與「百位」、「十分位」與「十位」！', en: 'Distinguish tenths/hundredths from tens/hundreds!' },
            answerLabel: { zh: '你的選擇', en: 'Your Choice' },
            qHTML: { zh: renderWordBox(item.qZh, '📘 近似值概念題'), en: renderWordBox(item.qEn, '📘 Rounding Concept MCQ') },
            qText: { zh: item.qZh, en: item.qEn },
            options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
            steps: { zh: item.sZh, en: item.sEn }
          };
        }

        // 進位補 0 專練（如 12.998 × 2 取至一位／兩位小數 → 26.0 / 26.00）
        const caseItem = pick([
          { expr: '12.998 × 2', exact: '25.996', places: 1, ansInt: 260, ansStr: '26.0', nextD: 9 },
          { expr: '12.998 × 2', exact: '25.996', places: 2, ansInt: 2600, ansStr: '26.00', nextD: 6 },
          { expr: '3.996', exact: '3.996', places: 2, ansInt: 400, ansStr: '4.00', nextD: 6 },
          { expr: '7.98 × 1', exact: '7.98', places: 1, ansInt: 80, ansStr: '8.0', nextD: 8 },
          { expr: '0.58 × 0.6', exact: '0.348', places: 2, ansInt: 35, ansStr: '0.35', nextD: 8 },
          { expr: '4.997 × 2', exact: '9.994', places: 1, ansInt: 100, ansStr: '10.0', nextD: 9 }
        ]);
        const tpLabel = caseItem.places === 1
          ? { zh: '取至小數點後一個位（十分位）', en: 'round to 1 decimal place (tenths)' }
          : { zh: '取至小數點後兩個位（百分位）', en: 'round to 2 decimal places (hundredths)' };
        return {
          key: `sch:approx0:${caseItem.expr}:${caseItem.places}`, type: 'decimal', tag, exactPlaces: caseItem.places,
          hint: { zh: '⚠️ 近似值末尾的 0 不能省略！請依題目要求保留正確小數位數。', en: '⚠️ Do NOT drop trailing zeros in rounded approximations!' },
          answerLabel: { zh: '近似值', en: 'Approx. Value' },
          qHTML: {
            zh: `<div class="q-stack"><div class="q-expr-line"><span>${caseItem.expr}</span> <span class="op">≈</span> <span style="color:var(--primary)">?</span></div><div class="approx-badge">（${tpLabel.zh}）</div></div>`,
            en: `<div class="q-stack"><div class="q-expr-line"><span>${caseItem.expr}</span> <span class="op">≈</span> <span style="color:var(--primary)">?</span></div><div class="approx-badge">(${tpLabel.en})</div></div>`
          },
          qText: { zh: `${caseItem.expr} ≈ ?（${tpLabel.zh}）`, en: `${caseItem.expr} ≈ ? (${tpLabel.en})` },
          answerInt: caseItem.ansInt, answerScale: caseItem.places, displayAnswer: { zh: caseItem.ansStr, en: caseItem.ansStr },
          steps: {
            zh: [`準確值為 ${caseItem.exact}`, `依「${tpLabel.zh}」看下一位數字 ${caseItem.nextD}（≥ 5 進位），得到 ${caseItem.ansStr}`, `記住：近似值末尾的 0 代表精確度，必須保留寫成 ${caseItem.ansStr}`],
            en: [`Exact value: ${caseItem.exact}`, `Next digit is ${caseItem.nextD} (≥ 5, round up) → ${caseItem.ansStr}`, `Keep trailing zeros to show precision: ${caseItem.ansStr}`]
          }
        };
      }

      // 4) 校本代數式題型：代數式辨識（多選）、依題意／圖意／找續列代數式、化簡代數式
      function genSchoolAlgebra(diff = 'standard') {
        const mode = pick(['algIdentify', 'algWrite', 'algSimplify', 'algSimplify']);
        const tag = { zh: '代數式（校本真題題型）', en: 'Algebraic Expressions (School Quiz)' };
        const vHTML = (ch) => `<span class="math-var">${ch}</span>`;

        if (mode === 'algIdentify') {
          const set = pick([
            {
              id: 'set1',
              items: [
                { id: 'A', html: { zh: `${vHTML('a')}${vHTML('b')}`, en: `${vHTML('a')}${vHTML('b')}` }, text: { zh: 'ab', en: 'ab' }, ok: true },
                { id: 'B', html: { zh: `0.8${vHTML('s')}`, en: `0.8${vHTML('s')}` }, text: { zh: '0.8s', en: '0.8s' }, ok: true },
                { id: 'C', html: { zh: `<span class="math-term"><span class="frac"><span class="num">18 + ${vHTML('t')}</span><span class="den">6</span></span></span>`, en: `<span class="math-term"><span class="frac"><span class="num">18 + ${vHTML('t')}</span><span class="den">6</span></span></span>` }, text: { zh: '(18+t)/6', en: '(18+t)/6' }, ok: true },
                { id: 'D', html: { zh: '5', en: '5' }, text: { zh: '5', en: '5' }, ok: false },
                { id: 'E', html: { zh: '9 × 12', en: '9 × 12' }, text: { zh: '9 × 12', en: '9 × 12' }, ok: false },
                { id: 'F', html: { zh: `7${vHTML('p')} − 3`, en: `7${vHTML('p')} − 3` }, text: { zh: '7p − 3', en: '7p − 3' }, ok: true },
                { id: 'G', html: { zh: '10', en: '10' }, text: { zh: '10', en: '10' }, ok: false },
                { id: 'H', html: { zh: `<span class="math-term"><span class="frac"><span class="num">2</span><span class="den">${vHTML('m')}</span></span></span>`, en: `<span class="math-term"><span class="frac"><span class="num">2</span><span class="den">${vHTML('m')}</span></span></span>` }, text: { zh: '2/m', en: '2/m' }, ok: true }
              ]
            },
            {
              id: 'set2',
              items: [
                { id: 'A', html: { zh: '24 ÷ 6', en: '24 ÷ 6' }, text: { zh: '24 ÷ 6', en: '24 ÷ 6' }, ok: false },
                { id: 'B', html: { zh: `3${vHTML('x')} + 5`, en: `3${vHTML('x')} + 5` }, text: { zh: '3x + 5', en: '3x + 5' }, ok: true },
                { id: 'C', html: { zh: `${vHTML('y')}`, en: `${vHTML('y')}` }, text: { zh: 'y', en: 'y' }, ok: true },
                { id: 'D', html: { zh: '100 − 18', en: '100 − 18' }, text: { zh: '100 − 18', en: '100 − 18' }, ok: false },
                { id: 'E', html: { zh: `<span class="math-term"><span class="frac"><span class="num">${vHTML('k')}</span><span class="den">4</span></span></span>`, en: `<span class="math-term"><span class="frac"><span class="num">${vHTML('k')}</span><span class="den">4</span></span></span>` }, text: { zh: 'k/4', en: 'k/4' }, ok: true },
                { id: 'F', html: { zh: `2(${vHTML('a')} + 1)`, en: `2(${vHTML('a')} + 1)` }, text: { zh: '2(a+1)', en: '2(a+1)' }, ok: true }
              ]
            }
          ]);
          const ansList = set.items.filter((i) => i.ok).map((i) => i.id);
          const ansStr = ansList.join(', ');
          return {
            key: `sch:algId:${set.id}`, type: 'multi', tag, gridCols: 4,
            hint: { zh: '含有未知數（字母）且沒有等號的式子就是代數式！請選出全部項目。', en: 'Algebraic expressions contain variables (letters) and no equals sign. Select ALL!' },
            answerLabel: { zh: '所有代數式', en: 'All Expressions' },
            qHTML: {
              zh: renderWordBox('以下哪些是<strong>代數式</strong>？請點選出<strong>全部</strong>正確的項目：', '🔎 多選辨識題'),
              en: renderWordBox('Which of the following are <strong>algebraic expressions</strong>? Select <strong>ALL</strong>:', '🔎 Multi-Select')
            },
            qText: { zh: '選出全部代數式', en: 'Select all algebraic expressions' },
            options: set.items.map(({ id, html, text }) => ({ id, html, text })),
            answerMulti: ansList, displayAnswer: { zh: ansStr, en: ansStr },
            steps: {
              zh: ['含有字母（未知數）表示數量的式子稱為「代數式」', `純數字或只有數字的算式不是代數式，因此答案是：${ansStr}`],
              en: ['An algebraic expression uses letters (variables) to represent numbers.', `Pure numbers/arithmetic are not algebraic expressions. Answer: ${ansStr}`]
            }
          };
        }

        if (mode === 'algWrite') {
          const item = pick([
            {
              id: 'subMulOrder',
              qZh: '依題意寫出最簡代數式：「10 減去 a 乘以 2 的差」',
              qEn: 'Write the simplest algebraic expression: "10 minus the product of a and 2"',
              opts: [
                { html: { zh: `10 − 2${vHTML('a')}`, en: `10 − 2${vHTML('a')}` }, text: { zh: '10 − 2a', en: '10 − 2a' } },
                { html: { zh: `2(10 − ${vHTML('a')})`, en: `2(10 − ${vHTML('a')})` }, text: { zh: '2(10 − a)', en: '2(10 − a)' } },
                { html: { zh: `2${vHTML('a')} − 10`, en: `2${vHTML('a')} − 10` }, text: { zh: '2a − 10', en: '2a − 10' } },
                { html: { zh: `10 − ${vHTML('a')} + 2`, en: `10 − ${vHTML('a')} + 2` }, text: { zh: '10 − a + 2', en: '10 − a + 2' } }
              ],
              sZh: ['「a 乘以 2」寫作 2a', '「10 減去 2a 的差」即 10 − 2a（被減數是 10，不要寫成 2a − 10 或 2(10 − a)！）'],
              sEn: ['"a times 2" is 2a.', '"10 minus 2a" is 10 − 2a (not 2a − 10 or 2(10 − a)).']
            },
            {
              id: 'sumDiv',
              qZh: '依題意寫出最簡代數式：「k 和 9 的和除以 3」',
              qEn: 'Write the simplest algebraic expression: "the sum of k and 9, divided by 3"',
              opts: [
                { html: { zh: `<span class="math-term"><span class="frac"><span class="num">${vHTML('k')} + 9</span><span class="den">3</span></span></span>`, en: `<span class="math-term"><span class="frac"><span class="num">${vHTML('k')} + 9</span><span class="den">3</span></span></span>` }, text: { zh: '(k + 9)/3', en: '(k + 9)/3' } },
                { html: { zh: `${vHTML('k')} + 3`, en: `${vHTML('k')} + 3` }, text: { zh: 'k + 3', en: 'k + 3' } },
                { html: { zh: `3(${vHTML('k')} + 9)`, en: `3(${vHTML('k')} + 9)` }, text: { zh: '3(k + 9)', en: '3(k + 9)' } },
                { html: { zh: `<span class="math-term"><span class="frac"><span class="num">3</span><span class="den">${vHTML('k')} + 9</span></span></span>`, en: `<span class="math-term"><span class="frac"><span class="num">3</span><span class="den">${vHTML('k')} + 9</span></span></span>` }, text: { zh: '3/(k + 9)', en: '3/(k + 9)' } }
              ],
              sZh: ['「k 和 9 的和」是 k + 9', '再除以 3 用分數線表示：(k + 9) / 3'],
              sEn: ['Sum of k and 9 is k + 9; divided by 3 is (k + 9)/3.']
            },
            {
              id: 'sqPeri',
              qZh: '一個正方形的邊長是 y 厘米，它的周長是多少厘米？（用最簡代數式表示）',
              qEn: 'A square has side length y cm. Write its perimeter in simplest algebraic form:',
              opts: [
                { html: { zh: `4${vHTML('y')}`, en: `4${vHTML('y')}` }, text: { zh: '4y', en: '4y' } },
                { html: { zh: `${vHTML('y')}${vHTML('y')}`, en: `${vHTML('y')}${vHTML('y')}` }, text: { zh: 'yy', en: 'yy' } },
                { html: { zh: `2${vHTML('y')}`, en: `2${vHTML('y')}` }, text: { zh: '2y', en: '2y' } },
                { html: { zh: `${vHTML('y')} + 4`, en: `${vHTML('y')} + 4` }, text: { zh: 'y + 4', en: 'y + 4' } }
              ],
              sZh: ['正方形有 4 條相等的邊，周長 = 邊長 × 4', 'y × 4 簡寫為 4y（注意：y × y 是面積，不是周長！）'],
              sEn: ['A square has 4 equal sides: perimeter = 4 × y = 4y.']
            },
            {
              id: 'sisterSave',
              qZh: '靖喬今週儲蓄了 d 元，比妹妹少儲了 5 元，妹妹儲了多少元？（用最簡代數式表示）',
              qEn: 'Jo saved $d this week, which is $5 LESS than her sister. How much did her sister save?',
              opts: [
                { html: { zh: `${vHTML('d')} + 5`, en: `${vHTML('d')} + 5` }, text: { zh: 'd + 5', en: 'd + 5' } },
                { html: { zh: `${vHTML('d')} − 5`, en: `${vHTML('d')} − 5` }, text: { zh: 'd − 5', en: 'd − 5' } },
                { html: { zh: `5${vHTML('d')}`, en: `5${vHTML('d')}` }, text: { zh: '5d', en: '5d' } },
                { html: { zh: `5 − ${vHTML('d')}`, en: `5 − ${vHTML('d')}` }, text: { zh: '5 − d', en: '5 − d' } }
              ],
              sZh: ['靖喬「比妹妹少儲 5 元」，代表妹妹儲得比靖喬多 5 元！', '所以妹妹儲了 d + 5 元'],
              sEn: ['Jo saved $5 LESS than her sister, so her sister saved $5 MORE: d + 5.']
            },
            {
              id: 'chipsBox',
              qZh: '貨架上有薯片 k 包，店員多放了 4 包，每包薯片售 9 元，全部售出共得多少元？',
              qEn: 'There are k packs of chips. A clerk adds 4 more packs. Each sells for $9. Total revenue?',
              opts: [
                { html: { zh: `9(${vHTML('k')} + 4)`, en: `9(${vHTML('k')} + 4)` }, text: { zh: '9(k + 4)', en: '9(k + 4)' } },
                { html: { zh: `9${vHTML('k')} + 4`, en: `9${vHTML('k')} + 4` }, text: { zh: '9k + 4', en: '9k + 4' } },
                { html: { zh: `4${vHTML('k')} + 9`, en: `4${vHTML('k')} + 9` }, text: { zh: '4k + 9', en: '4k + 9' } },
                { html: { zh: `9(${vHTML('k')} − 4)`, en: `9(${vHTML('k')} − 4)` }, text: { zh: '9(k − 4)', en: '9(k − 4)' } }
              ],
              sZh: ['貨架上共有薯片 (k + 4) 包', '每包 9 元，共得 9 × (k + 4) = 9(k + 4) 元'],
              sEn: ['Total packs: (k + 4). At $9 each: 9(k + 4).']
            },
            {
              id: 'changeCoins',
              qZh: '每瓶牛奶售 v 元，小明用 2 個 5 元硬幣買一瓶牛奶，應找回多少元？',
              qEn: 'A bottle of milk costs $v. Ming pays with two $5 coins. Which expression shows the change?',
              opts: [
                { html: { zh: `10 − ${vHTML('v')}`, en: `10 − ${vHTML('v')}` }, text: { zh: '10 − v', en: '10 − v' } },
                { html: { zh: `5 − ${vHTML('v')}`, en: `5 − ${vHTML('v')}` }, text: { zh: '5 − v', en: '5 − v' } },
                { html: { zh: `${vHTML('v')} − 10`, en: `${vHTML('v')} − 10` }, text: { zh: 'v − 10', en: 'v − 10' } },
                { html: { zh: `10 − 2${vHTML('v')}`, en: `10 − 2${vHTML('v')}` }, text: { zh: '10 − 2v', en: '10 − 2v' } }
              ],
              sZh: ['2 個 5 元硬幣合共 5 × 2 = 10 元', '買一瓶 v 元牛奶後，應找回 10 − v 元'],
              sEn: ['Two $5 coins = $10. Change after buying $v milk = 10 − v.']
            },
            {
              id: 'change100',
              qZh: '每盒橙汁售 s 元，用一張 100 元紙幣買兩盒橙汁，應找回多少元？',
              qEn: 'Orange juice costs $s per carton. Pay with a $100 note for 2 cartons. What is the change?',
              opts: [
                { html: { zh: `100 − 2${vHTML('s')}`, en: `100 − 2${vHTML('s')}` }, text: { zh: '100 − 2s', en: '100 − 2s' } },
                { html: { zh: `100 − ${vHTML('s')}`, en: `100 − ${vHTML('s')}` }, text: { zh: '100 − s', en: '100 − s' } },
                { html: { zh: `2(100 − ${vHTML('s')})`, en: `2(100 − ${vHTML('s')})` }, text: { zh: '2(100 − s)', en: '2(100 − s)' } },
                { html: { zh: `2${vHTML('s')} − 100`, en: `2${vHTML('s')} − 100` }, text: { zh: '2s − 100', en: '2s − 100' } }
              ],
              sZh: ['兩盒橙汁共售 2s 元', '用 100 元付款，應找回 100 − 2s 元'],
              sEn: ['2 cartons cost 2s. Change from $100 = 100 − 2s.']
            }
          ]);
          const built = makeShuffledChoice(item.opts, 0);
          return {
            key: `sch:algW:${item.id}`, type: 'choice', tag,
            hint: { zh: '注意數字寫在字母前面、乘號省略，並看清加減次序！', en: 'Put numbers before letters, omit ×, and check the operation order!' },
            answerLabel: { zh: '最簡代數式', en: 'Simplest Expression' },
            qHTML: { zh: renderWordBox(item.qZh, '✍️ 依題意列代數式'), en: renderWordBox(item.qEn, '✍️ Write Expression') },
            qText: { zh: item.qZh, en: item.qEn },
            options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
            steps: { zh: item.sZh, en: item.sEn }
          };
        }

        // algSimplify: 化簡代數式（專抓係數 1 省略 & 先乘後加！）
        const simpItem = pick([
          {
            id: 'omit1a',
            exprHTML: `21${vHTML('e')} − 7${vHTML('e')} − 13${vHTML('e')}`,
            exprTxt: '21e − 7e − 13e',
            opts: [
              { html: { zh: `${vHTML('e')}`, en: `${vHTML('e')}` }, text: { zh: 'e', en: 'e' } },
              { html: { zh: `1${vHTML('e')}`, en: `1${vHTML('e')}` }, text: { zh: '1e', en: '1e' } },
              { html: { zh: `2${vHTML('e')}`, en: `2${vHTML('e')}` }, text: { zh: '2e', en: '2e' } },
              { html: { zh: '1', en: '1' }, text: { zh: '1', en: '1' } }
            ],
            sZh: ['合併同類項：(21 − 7 − 13)e = 1e', '代數式書寫規範：係數為 1 時必須省略「1」，最簡寫作 e！'],
            sEn: ['Combine like terms: (21 − 7 − 13)e = 1e.', 'Always omit coefficient 1: write simply e!']
          },
          {
            id: 'omit1b',
            exprHTML: `65 + 3${vHTML('m')} − 2${vHTML('m')}`,
            exprTxt: '65 + 3m − 2m',
            opts: [
              { html: { zh: `65 + ${vHTML('m')}`, en: `65 + ${vHTML('m')}` }, text: { zh: '65 + m', en: '65 + m' } },
              { html: { zh: `65 + 1${vHTML('m')}`, en: `65 + 1${vHTML('m')}` }, text: { zh: '65 + 1m', en: '65 + 1m' } },
              { html: { zh: `66${vHTML('m')}`, en: `66${vHTML('m')}` }, text: { zh: '66m', en: '66m' } },
              { html: { zh: `65 + 5${vHTML('m')}`, en: `65 + 5${vHTML('m')}` }, text: { zh: '65 + 5m', en: '65 + 5m' } }
            ],
            sZh: ['先把含 m 的同類項合併：3m − 2m = 1m = m', '常數 65 不能和 m 合併，答案是 65 + m（記得省略 1！）'],
            sEn: ['Combine like terms: 3m − 2m = m (omit 1).', 'Final answer: 65 + m.']
          },
          {
            id: 'mulBeforeAdd',
            exprHTML: `4${vHTML('r')} + ${vHTML('r')} × 2`,
            exprTxt: '4r + r × 2',
            opts: [
              { html: { zh: `6${vHTML('r')}`, en: `6${vHTML('r')}` }, text: { zh: '6r', en: '6r' } },
              { html: { zh: `5${vHTML('r')} × 2`, en: `5${vHTML('r')} × 2` }, text: { zh: '5r × 2', en: '5r × 2' } },
              { html: { zh: `10${vHTML('r')}`, en: `10${vHTML('r')}` }, text: { zh: '10r', en: '10r' } },
              { html: { zh: `8${vHTML('r')}`, en: `8${vHTML('r')}` }, text: { zh: '8r', en: '8r' } }
            ],
            sZh: ['記得「先乘除，後加減」！先化簡 r × 2 = 2r', '再與 4r 相加：4r + 2r = 6r（千萬別先算 4r + r = 5r！）'],
            sEn: ['Multiply before adding! r × 2 = 2r.', 'Then 4r + 2r = 6r.']
          },
          {
            id: 'twoVars',
            exprHTML: `4${vHTML('c')} + 4${vHTML('d')} + 2${vHTML('c')} + 2${vHTML('d')}`,
            exprTxt: '4c + 4d + 2c + 2d',
            opts: [
              { html: { zh: `6${vHTML('c')} + 6${vHTML('d')}`, en: `6${vHTML('c')} + 6${vHTML('d')}` }, text: { zh: '6c + 6d', en: '6c + 6d' } },
              { html: { zh: `12${vHTML('c')}${vHTML('d')}`, en: `12${vHTML('c')}${vHTML('d')}` }, text: { zh: '12cd', en: '12cd' } },
              { html: { zh: `8${vHTML('c')} + 4${vHTML('d')}`, en: `8${vHTML('c')} + 4${vHTML('d')}` }, text: { zh: '8c + 4d', en: '8c + 4d' } },
              { html: { zh: `6${vHTML('c')} + 8${vHTML('d')}`, en: `6${vHTML('c')} + 8${vHTML('d')}` }, text: { zh: '6c + 8d', en: '6c + 8d' } }
            ],
            sZh: ['把相同字母的項分開合併：4c + 2c = 6c，4d + 2d = 6d', '不同字母不能再相加，結果為 6c + 6d'],
            sEn: ['Group like terms: 4c + 2c = 6c and 4d + 2d = 6d.', 'Answer: 6c + 6d.']
          },
          {
            id: 'divFrac',
            exprHTML: `(10${vHTML('x')} − 5${vHTML('x')}) ÷ 4`,
            exprTxt: '(10x − 5x) ÷ 4',
            opts: [
              { html: { zh: `<span class="math-term"><span class="frac"><span class="num">5${vHTML('x')}</span><span class="den">4</span></span></span>`, en: `<span class="math-term"><span class="frac"><span class="num">5${vHTML('x')}</span><span class="den">4</span></span></span>` }, text: { zh: '5x/4', en: '5x/4' } },
              { html: { zh: `<span class="math-term"><span class="frac"><span class="num">4</span><span class="den">5${vHTML('x')}</span></span></span>`, en: `<span class="math-term"><span class="frac"><span class="num">4</span><span class="den">5${vHTML('x')}</span></span></span>` }, text: { zh: '4/(5x)', en: '4/(5x)' } },
              { html: { zh: `5${vHTML('x')} − 4`, en: `5${vHTML('x')} − 4` }, text: { zh: '5x − 4', en: '5x − 4' } },
              { html: { zh: `20${vHTML('x')}`, en: `20${vHTML('x')}` }, text: { zh: '20x', en: '20x' } }
            ],
            sZh: ['先算括號內：10x − 5x = 5x', '再除以 4，用分數形式寫作 5x/4'],
            sEn: ['Brackets first: 10x − 5x = 5x.', 'Divide by 4 as a fraction: 5x/4.']
          }
        ]);
        const built = makeShuffledChoice(simpItem.opts, 0);
        return {
          key: `sch:algS:${simpItem.id}`, type: 'choice', tag,
          hint: { zh: '化簡至最簡代數式！注意「先乘除後加減」以及「係數 1 要省略」。', en: 'Simplify fully! Multiply before adding, and omit coefficient 1.' },
          answerLabel: { zh: '化簡結果', en: 'Simplified Form' },
          qHTML: {
            zh: `<div class="q-stack"><div class="avg-prompt">化簡以下代數式：</div><div class="q-expr-line"><span>${simpItem.exprHTML}</span></div></div>`,
            en: `<div class="q-stack"><div class="avg-prompt">Simplify the algebraic expression:</div><div class="q-expr-line"><span>${simpItem.exprHTML}</span></div></div>`
          },
          qText: { zh: `化簡代數式：${simpItem.exprTxt}`, en: `Simplify: ${simpItem.exprTxt}` },
          options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
          steps: { zh: simpItem.sZh, en: simpItem.sEn }
        };
      }

      // 5) 第二階段校本題型：方程多選辨識、解方程概念／驗算、只列方程、解未知數比大小
      function genSchoolStage2(diff = 'standard', subset = null) {
        const mode = subset ? pick(subset) : pick(['eqIdentify', 'eqConcept', 'eqWriteOnly', 'eqWriteOnly', 'eqCompare']);
        const tag = { zh: '方程（第二段校本題型）', en: 'Equations (Stage 2 Quiz)' };
        const vHTML = (ch) => `<span class="math-var">${ch}</span>`;

        if (mode === 'eqIdentify') {
          const set = pick([
            {
              id: 'eqSet1',
              items: [
                { id: 'A', html: { zh: `3${vHTML('x')} + 5 = 20`, en: `3${vHTML('x')} + 5 = 20` }, text: { zh: '3x + 5 = 20', en: '3x + 5 = 20' }, ok: true },
                { id: 'B', html: { zh: `4${vHTML('p')} − 3`, en: `4${vHTML('p')} − 3` }, text: { zh: '4p − 3', en: '4p − 3' }, ok: false },
                { id: 'C', html: { zh: '12 + 8 = 20', en: '12 + 8 = 20' }, text: { zh: '12 + 8 = 20', en: '12 + 8 = 20' }, ok: false },
                { id: 'D', html: { zh: `${vHTML('y')} ÷ 4 = 6`, en: `${vHTML('y')} ÷ 4 = 6` }, text: { zh: 'y ÷ 4 = 6', en: 'y ÷ 4 = 6' }, ok: true },
                { id: 'E', html: { zh: `${vHTML('x')} + 3 > 10`, en: `${vHTML('x')} + 3 > 10` }, text: { zh: 'x + 3 > 10', en: 'x + 3 > 10' }, ok: false },
                { id: 'F', html: { zh: `2(${vHTML('a')} − 1) = 10`, en: `2(${vHTML('a')} − 1) = 10` }, text: { zh: '2(a − 1) = 10', en: '2(a − 1) = 10' }, ok: true }
              ]
            },
            {
              id: 'eqSet2',
              items: [
                { id: 'A', html: { zh: `5${vHTML('m')} = 35`, en: `5${vHTML('m')} = 35` }, text: { zh: '5m = 35', en: '5m = 35' }, ok: true },
                { id: 'B', html: { zh: '7 × 6 = 42', en: '7 × 6 = 42' }, text: { zh: '7 × 6 = 42', en: '7 × 6 = 42' }, ok: false },
                { id: 'C', html: { zh: `9${vHTML('k')} + 2`, en: `9${vHTML('k')} + 2` }, text: { zh: '9k + 2', en: '9k + 2' }, ok: false },
                { id: 'D', html: { zh: `18 − ${vHTML('n')} = 9`, en: `18 − ${vHTML('n')} = 9` }, text: { zh: '18 − n = 9', en: '18 − n = 9' }, ok: true },
                { id: 'E', html: { zh: `2${vHTML('b')} < 14`, en: `2${vHTML('b')} < 14` }, text: { zh: '2b < 14', en: '2b < 14' }, ok: false },
                { id: 'F', html: { zh: `<span class="math-term"><span class="frac"><span class="num">${vHTML('t')} + 2</span><span class="den">3</span></span></span> = 5`, en: `<span class="math-term"><span class="frac"><span class="num">${vHTML('t')} + 2</span><span class="den">3</span></span></span> = 5` }, text: { zh: '(t+2)/3 = 5', en: '(t+2)/3 = 5' }, ok: true }
              ]
            }
          ]);
          const ansList = set.items.filter((i) => i.ok).map((i) => i.id);
          const ansStr = ansList.join(', ');
          return {
            key: `sch:eqId:${set.id}`, type: 'multi', tag, gridCols: 2,
            hint: { zh: '方程必須同時滿足兩個條件：① 含有未知數（字母）② 含有等號「=」！', en: 'An equation must have BOTH a variable (letter) AND an equals sign "="!' },
            answerLabel: { zh: '所有方程', en: 'All Equations' },
            qHTML: {
              zh: renderWordBox('以下哪些是<strong>方程</strong>？請點選出<strong>全部</strong>正確的項目：', '🔎 方程多選辨識'),
              en: renderWordBox('Which of the following are <strong>equations</strong>? Select <strong>ALL</strong>:', '🔎 Identify Equations')
            },
            qText: { zh: '選出全部方程', en: 'Select all equations' },
            options: set.items.map(({ id, html, text }) => ({ id, html, text })),
            answerMulti: ansList, displayAnswer: { zh: ansStr, en: ansStr },
            steps: {
              zh: ['方程的定義：「含有未知數的等式」', `沒有等號的是代數式，沒有字母的是純數等式，含 > 或 < 的是不等式；因此方程為：${ansStr}`],
              en: ['An equation is a mathematical statement with an equals sign (=) and a variable.', `Expressions (no =), numeric equalities (no variable), and inequalities (> / <) are not equations. Answer: ${ansStr}`]
            }
          };
        }

        if (mode === 'eqConcept') {
          const item = pick([
            {
              id: 'checkRoot',
              qZh: `把 ${vHTML('x')} = 6 代入以下哪條方程，左右兩邊會相等？`,
              qEn: `Which equation is balanced (true) when ${vHTML('x')} = 6?`,
              opts: [
                { html: { zh: `3${vHTML('x')} − 4 = 14`, en: `3${vHTML('x')} − 4 = 14` }, text: { zh: '3x − 4 = 14', en: '3x − 4 = 14' } },
                { html: { zh: `2${vHTML('x')} + 5 = 15`, en: `2${vHTML('x')} + 5 = 15` }, text: { zh: '2x + 5 = 15', en: '2x + 5 = 15' } },
                { html: { zh: `${vHTML('x')} ÷ 2 = 4`, en: `${vHTML('x')} ÷ 2 = 4` }, text: { zh: 'x ÷ 2 = 4', en: 'x ÷ 2 = 4' } },
                { html: { zh: `20 − 2${vHTML('x')} = 10`, en: `20 − 2${vHTML('x')} = 10` }, text: { zh: '20 − 2x = 10', en: '20 − 2x = 10' } }
              ],
              sZh: ['把 x = 6 逐一代入左式檢驗：', '3 × 6 − 4 = 18 − 4 = 14，與右式相等！'],
              sEn: ['Substitute x = 6 into each equation:', '3 × 6 − 4 = 18 − 4 = 14 (matches RHS)!']
            },
            {
              id: 'firstStep',
              qZh: `解方程 3${vHTML('x')} − 7 = 14 時，第一步應在等號兩邊同時怎樣做？`,
              qEn: `To solve 3${vHTML('x')} − 7 = 14, what should you do to both sides FIRST?`,
              opts: [
                { html: { zh: '同時加 7', en: 'Add 7 to both sides' }, text: { zh: '同時加 7', en: 'Add 7 to both sides' } },
                { html: { zh: '同時減 7', en: 'Subtract 7 from both sides' }, text: { zh: '同時減 7', en: 'Subtract 7 from both sides' } },
                { html: { zh: '同時除以 3', en: 'Divide both sides by 3' }, text: { zh: '同時除以 3', en: 'Divide both sides by 3' } },
                { html: { zh: '同時乘以 3', en: 'Multiply both sides by 3' }, text: { zh: '同時乘以 3', en: 'Multiply both sides by 3' } }
              ],
              sZh: ['解兩步方程要先消去常數項「− 7」', '等號兩邊同時加 7，得到 3x = 21，再同除以 3 得 x = 7'],
              sEn: ['First undo "− 7" by adding 7 to both sides → 3x = 21, then divide by 3.']
            },
            {
              id: 'twoStepVal',
              qZh: `如果 4${vHTML('y')} = 32，那麼 ${vHTML('y')} + 5 的值是多少？`,
              qEn: `If 4${vHTML('y')} = 32, what is the value of ${vHTML('y')} + 5?`,
              opts: [
                { html: { zh: '13', en: '13' }, text: { zh: '13', en: '13' } },
                { html: { zh: '8', en: '8' }, text: { zh: '8', en: '8' } },
                { html: { zh: '37', en: '37' }, text: { zh: '37', en: '37' } },
                { html: { zh: '17', en: '17' }, text: { zh: '17', en: '17' } }
              ],
              sZh: ['先解方程 4y = 32，得 y = 32 ÷ 4 = 8', '再求 y + 5 = 8 + 5 = 13（小心不要只答 y = 8！）'],
              sEn: ['First solve 4y = 32 → y = 8.', 'Then compute y + 5 = 8 + 5 = 13!']
            }
          ]);
          const built = makeShuffledChoice(item.opts, 0);
          return {
            key: `sch:eqC:${item.id}`, type: 'choice', tag,
            hint: { zh: '看清題目要求，可把答案代回原方程驗算！', en: 'Read carefully and plug values back in to check!' },
            answerLabel: { zh: '你的選擇', en: 'Your Choice' },
            qHTML: { zh: renderWordBox(item.qZh, '📗 方程概念選擇題'), en: renderWordBox(item.qEn, '📗 Equation Concept MCQ') },
            qText: { zh: item.qZh.replace(/<[^>]+>/g, ''), en: item.qEn.replace(/<[^>]+>/g, '') },
            options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
            steps: { zh: item.sZh, en: item.sEn }
          };
        }

        if (mode === 'eqCompare') {
          const item = pick([
            { eq: `2${vHTML('x')} + 4 = 18`, eqT: '2x + 4 = 18', left: vHTML('x'), right: '8', leftT: 'x', rightT: '8', ans: '<', sZh: ['解方程 2x + 4 = 18 → 2x = 14 → x = 7', '7 < 8，所以填「<」'], sEn: ['Solve 2x + 4 = 18 → 2x = 14 → x = 7.', '7 < 8, so answer: <'] },
            { eq: `3${vHTML('y')} − 5 = 16`, eqT: '3y − 5 = 16', left: vHTML('y'), right: '7', leftT: 'y', rightT: '7', ans: '=', sZh: ['解方程 3y − 5 = 16 → 3y = 21 → y = 7', '7 = 7，所以填「=」'], sEn: ['Solve 3y − 5 = 16 → 3y = 21 → y = 7.', '7 = 7, so answer: ='] },
            { eq: `${vHTML('a')} ÷ 4 = 3.5`, eqT: 'a ÷ 4 = 3.5', left: vHTML('a'), right: '12', leftT: 'a', rightT: '12', ans: '>', sZh: ['解方程 a ÷ 4 = 3.5 → a = 3.5 × 4 = 14', '14 > 12，所以填「>」'], sEn: ['Solve a ÷ 4 = 3.5 → a = 14.', '14 > 12, so answer: >'] },
            { eq: `5${vHTML('m')} = 20 且 4${vHTML('n')} = 20`, eqT: '5m = 20, 4n = 20', left: vHTML('m'), right: vHTML('n'), leftT: 'm', rightT: 'n', ans: '<', sZh: ['由 5m = 20 得 m = 4；由 4n = 20 得 n = 5', '4 < 5，所以 m < n'], sEn: ['5m = 20 → m = 4; 4n = 20 → n = 5.', '4 < 5, so m < n.'] }
          ]);
          return {
            key: `sch:eqCmp:${item.eqT}`, type: 'compare', tag,
            hint: { zh: '先解出未知數的值，再比較大小！', en: 'Solve for the unknown first, then compare!' },
            answerLabel: { zh: '比大小', en: 'Compare' },
            qHTML: {
              zh: `<div class="q-stack"><div class="given-box">已知 ${item.eq}</div><div class="q-expr-line"><span>${item.left}</span><span class="cmp-circle">○</span><span>${item.right}</span></div></div>`,
              en: `<div class="q-stack"><div class="given-box">Given ${item.eq.replace('且', 'and')}</div><div class="q-expr-line"><span>${item.left}</span><span class="cmp-circle">○</span><span>${item.right}</span></div></div>`
            },
            qText: { zh: `已知 ${item.eqT}，比較 ${item.leftT} ○ ${item.rightT}`, en: `Given ${item.eqT}, compare ${item.leftT} ○ ${item.rightT}` },
            answerCompare: item.ans, displayAnswer: { zh: item.ans, en: item.ans },
            steps: { zh: item.sZh, en: item.sEn }
          };
        }

        // eqWriteOnly: 只列方程，不須解方程
        const item = pick([
          {
            id: 'rectPeriEq',
            qZh: `一個長方形的長是 12 厘米，闊是 ${vHTML('w')} 厘米，周長是 38 厘米。以下哪條方程符合題意？（只列方程）`,
            qEn: `A rectangle has length 12 cm, width ${vHTML('w')} cm, and perimeter 38 cm. Which equation matches?`,
            opts: [
              { html: { zh: `2(12 + ${vHTML('w')}) = 38`, en: `2(12 + ${vHTML('w')}) = 38` }, text: { zh: '2(12 + w) = 38', en: '2(12 + w) = 38' } },
              { html: { zh: `12 + ${vHTML('w')} = 38`, en: `12 + ${vHTML('w')} = 38` }, text: { zh: '12 + w = 38', en: '12 + w = 38' } },
              { html: { zh: `12${vHTML('w')} = 38`, en: `12${vHTML('w')} = 38` }, text: { zh: '12w = 38', en: '12w = 38' } },
              { html: { zh: `12 + 2${vHTML('w')} = 38`, en: `12 + 2${vHTML('w')} = 38` }, text: { zh: '12 + 2w = 38', en: '12 + 2w = 38' } }
            ],
            sZh: ['長方形周長 = 2 × (長 + 闊)', '代入長 = 12、闊 = w、周長 = 38，得 2(12 + w) = 38（別忘記乘以 2！）'],
            sEn: ['Perimeter of rectangle = 2 × (length + width) → 2(12 + w) = 38.']
          },
          {
            id: 'ageEq',
            qZh: `媽媽今年 41 歲，比美美年齡（${vHTML('a')} 歲）的 3 倍多 5 歲。以下哪條方程符合題意？`,
            qEn: `Mom is 41 years old, which is 5 more than 3 times Mei's age (${vHTML('a')}). Which equation matches?`,
            opts: [
              { html: { zh: `3${vHTML('a')} + 5 = 41`, en: `3${vHTML('a')} + 5 = 41` }, text: { zh: '3a + 5 = 41', en: '3a + 5 = 41' } },
              { html: { zh: `3${vHTML('a')} − 5 = 41`, en: `3${vHTML('a')} − 5 = 41` }, text: { zh: '3a − 5 = 41', en: '3a − 5 = 41' } },
              { html: { zh: `3(${vHTML('a')} + 5) = 41`, en: `3(${vHTML('a')} + 5) = 41` }, text: { zh: '3(a + 5) = 41', en: '3(a + 5) = 41' } },
              { html: { zh: `${vHTML('a')} + 3 + 5 = 41`, en: `${vHTML('a')} + 3 + 5 = 41` }, text: { zh: 'a + 3 + 5 = 41', en: 'a + 3 + 5 = 41' } }
            ],
            sZh: ['美美年齡的 3 倍是 3a，再多 5 歲是 3a + 5', '等於媽媽今年的 41 歲：3a + 5 = 41'],
            sEn: ['3 times Mei\'s age plus 5 equals 41: 3a + 5 = 41.']
          },
          {
            id: 'sumMulEq',
            qZh: `體育室有籃球和排球共 48 個，籃球數量是排球（${vHTML('n')} 個）的 3 倍。以下哪條方程符合題意？`,
            qEn: `There are 48 basketballs and volleyballs in total. Basketballs are 3 times volleyballs (${vHTML('n')}). Which equation matches?`,
            opts: [
              { html: { zh: `${vHTML('n')} + 3${vHTML('n')} = 48`, en: `${vHTML('n')} + 3${vHTML('n')} = 48` }, text: { zh: 'n + 3n = 48', en: 'n + 3n = 48' } },
              { html: { zh: `3${vHTML('n')} = 48`, en: `3${vHTML('n')} = 48` }, text: { zh: '3n = 48', en: '3n = 48' } },
              { html: { zh: `3${vHTML('n')} − ${vHTML('n')} = 48`, en: `3${vHTML('n')} − ${vHTML('n')} = 48` }, text: { zh: '3n − n = 48', en: '3n − n = 48' } },
              { html: { zh: `${vHTML('n')} + 3 = 48`, en: `${vHTML('n')} + 3 = 48` }, text: { zh: 'n + 3 = 48', en: 'n + 3 = 48' } }
            ],
            sZh: ['排球有 n 個，籃球有 3n 個', '兩種球合計 48 個，所以是 n + 3n = 48（別漏加排球自己的 n！）'],
            sEn: ['Volleyballs = n, basketballs = 3n. Total = n + 3n = 48.']
          },
          {
            id: 'shopChangeEq',
            qZh: `小明原有 ${vHTML('x')} 元，買了 3 枝每枝 8.5 元的原子筆後，還餘 14.5 元。以下哪條方程符合題意？`,
            qEn: `Ming had $${vHTML('x')}. After buying 3 pens at $8.5 each, he has $14.5 left. Which equation matches?`,
            opts: [
              { html: { zh: `${vHTML('x')} − 8.5 × 3 = 14.5`, en: `${vHTML('x')} − 8.5 × 3 = 14.5` }, text: { zh: 'x − 8.5 × 3 = 14.5', en: 'x − 8.5 × 3 = 14.5' } },
              { html: { zh: `${vHTML('x')} + 8.5 × 3 = 14.5`, en: `${vHTML('x')} + 8.5 × 3 = 14.5` }, text: { zh: 'x + 8.5 × 3 = 14.5', en: 'x + 8.5 × 3 = 14.5' } },
              { html: { zh: `8.5 × 3 − ${vHTML('x')} = 14.5`, en: `8.5 × 3 − ${vHTML('x')} = 14.5` }, text: { zh: '8.5 × 3 − x = 14.5', en: '8.5 × 3 − x = 14.5' } },
              { html: { zh: `(${vHTML('x')} − 8.5) × 3 = 14.5`, en: `(${vHTML('x')} − 8.5) × 3 = 14.5` }, text: { zh: '(x − 8.5) × 3 = 14.5', en: '(x − 8.5) × 3 = 14.5' } }
            ],
            sZh: ['原本的錢（x 元）減去 3 枝筆的價錢（8.5 × 3 元）等於餘下的 14.5 元', '方程為：x − 8.5 × 3 = 14.5'],
            sEn: ['Original money minus cost of 3 pens equals money left: x − 8.5 × 3 = 14.5.']
          }
        ]);
        const built = makeShuffledChoice(item.opts, 0);
        return {
          key: `sch:eqW:${item.id}`, type: 'choice', tag,
          hint: { zh: '只選正確的方程，不用算出未知數的值！找出等量關係最關鍵。', en: 'Choose the equation only — focus on the equality relationship!' },
          answerLabel: { zh: '正確方程', en: 'Correct Equation' },
          qHTML: { zh: renderWordBox(item.qZh, '✍️ 只列方程（不須計算）'), en: renderWordBox(item.qEn, '✍️ Formulate Equation Only') },
          qText: { zh: item.qZh.replace(/<[^>]+>/g, ''), en: item.qEn.replace(/<[^>]+>/g, '') },
          options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
          steps: { zh: item.sZh, en: item.sEn }
        };
      }

      // 6) 第三階段校本題型：平均數概念與含 0 陷阱、平均數比大小、多邊形概念（拉框／等底等高／倍數）、多餘條件面積列式、面積周長比大小
      function genSchoolStage3(diff = 'standard', subset = null) {
        const mode = subset ? pick(subset) : pick(['avgConcept', 'avgCompare', 'geoConcept', 'geoConcept', 'geoExprOnly', 'geoCompare']);
        const tag = { zh: '平均數與多邊形（第三段校本題型）', en: 'Averages & Polygons (Stage 3 Quiz)' };

        if (mode === 'avgConcept') {
          const item = pick([
            {
              id: 'zeroCount',
              qZh: '麵包店 4 天賣出忌廉蛋糕的數量分別是 12、0、15、9 個。求平均每天賣出多少個時，總數應除以多少？',
              qEn: 'A bakery sold 12, 0, 15, and 9 cakes over 4 days. To find the daily average, divide the total by:',
              opts: [
                { html: { zh: '4', en: '4' }, text: { zh: '4', en: '4' } },
                { html: { zh: '3', en: '3' }, text: { zh: '3', en: '3' } },
                { html: { zh: '0', en: '0' }, text: { zh: '0', en: '0' } },
                { html: { zh: '36', en: '36' }, text: { zh: '36', en: '36' } }
              ],
              sZh: ['「0」也是其中一天的真實數據，計算項數時必須計算在內！', '共有 4 天，所以應除以 4：(12 + 0 + 15 + 9) ÷ 4 = 9（個）'],
              sEn: ['0 still counts as one of the 4 days!', 'Divide by 4: (12 + 0 + 15 + 9) ÷ 4 = 9 cakes/day.']
            },
            {
              id: 'avgMeaning',
              qZh: '五位同學的數學平均分是 84 分，以下哪項說法一定正確？',
              qEn: 'The average math score of 5 students is 84. Which statement MUST be true?',
              opts: [
                { html: { zh: '五位同學的總分一定是 420 分', en: 'Their total score must be 420' }, text: { zh: '五位同學的總分一定是 420 分', en: 'Their total score must be 420' } },
                { html: { zh: '每位同學都剛好考了 84 分', en: 'Every student scored exactly 84' }, text: { zh: '每位同學都剛好考了 84 分', en: 'Every student scored exactly 84' } },
                { html: { zh: '最高分一定是 84 分', en: 'The highest score is 84' }, text: { zh: '最高分一定是 84 分', en: 'The highest score is 84' } },
                { html: { zh: '沒有人的分數低於 84 分', en: 'No one scored below 84' }, text: { zh: '沒有人的分數低於 84 分', en: 'No one scored below 84' } }
              ],
              sZh: ['總和 = 平均數 × 項數 = 84 × 5 = 420（分）', '平均數只代表整體平均水準，個別同學可以高於或低於 84 分'],
              sEn: ['Total = Average × Count = 84 × 5 = 420.', 'Individual scores can be above or below 84.']
            },
            {
              id: 'avgAdd5',
              qZh: '有 4 個數的平均數是 20。如果把這 4 個數每個都加上 5，新的平均數是多少？',
              qEn: 'The average of 4 numbers is 20. If we add 5 to EACH of the 4 numbers, what is the new average?',
              opts: [
                { html: { zh: '25', en: '25' }, text: { zh: '25', en: '25' } },
                { html: { zh: '20', en: '20' }, text: { zh: '20', en: '20' } },
                { html: { zh: '40', en: '40' }, text: { zh: '40', en: '40' } },
                { html: { zh: '100', en: '100' }, text: { zh: '100', en: '100' } }
              ],
              sZh: ['每個數都加上 5，平均數也會剛好增加 5', '20 + 5 = 25（驗算：原總和 80 + 20 = 100，100 ÷ 4 = 25）'],
              sEn: ['Adding 5 to every number raises the average by 5: 20 + 5 = 25.']
            }
          ]);
          const built = makeShuffledChoice(item.opts, 0);
          return {
            key: `sch:avgC:${item.id}`, type: 'choice', tag,
            hint: { zh: '牢記平均數性質：含 0 要算項數，總和 = 平均數 × 項數！', en: 'Remember: 0 counts as a data item, and Total = Average × Count!' },
            answerLabel: { zh: '你的選擇', en: 'Your Choice' },
            qHTML: { zh: renderWordBox(item.qZh, '📙 平均數概念選擇題'), en: renderWordBox(item.qEn, '📙 Average Concept MCQ') },
            qText: { zh: item.qZh, en: item.qEn },
            options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
            steps: { zh: item.sZh, en: item.sEn }
          };
        }

        if (mode === 'avgCompare') {
          const item = pick([
            {
              id: 'zeroTrap',
              leftZh: '數據（10, 0, 20）的平均數', rightZh: '數據（10, 20）的平均數',
              leftEn: 'Avg of (10, 0, 20)', rightEn: 'Avg of (10, 20)', ans: '<',
              sZh: ['左邊含 0 共 3 個數：(10 + 0 + 20) ÷ 3 = 10', '右邊共 2 個數：(10 + 20) ÷ 2 = 15；10 < 15，填「<」'],
              sEn: ['Left has 3 items: (10+0+20) ÷ 3 = 10.', 'Right has 2 items: (10+20) ÷ 2 = 15. So 10 < 15.']
            },
            {
              id: 'twoGroups',
              leftZh: '（12, 18, 24）的平均數', rightZh: '（10, 20, 22, 20）的平均數',
              leftEn: 'Avg of (12, 18, 24)', rightEn: 'Avg of (10, 20, 22, 20)', ans: '=',
              sZh: ['左邊：(12 + 18 + 24) ÷ 3 = 54 ÷ 3 = 18', '右邊：(10 + 20 + 22 + 20) ÷ 4 = 72 ÷ 4 = 18；兩邊相等，填「=」'],
              sEn: ['Left: 54 ÷ 3 = 18; Right: 72 ÷ 4 = 18. Equal (=)!']
            },
            {
              id: 'totalCmp',
              leftZh: '4 次測驗平均 85 分的總分', rightZh: '5 次測驗平均 70 分的總分',
              leftEn: 'Total of 4 tests (avg 85)', rightEn: 'Total of 5 tests (avg 70)', ans: '<',
              sZh: ['左邊總分 = 85 × 4 = 340（分）', '右邊總分 = 70 × 5 = 350（分）；340 < 350，填「<」'],
              sEn: ['Left total: 85 × 4 = 340; Right total: 70 × 5 = 350. So 340 < 350.']
            }
          ]);
          return {
            key: `sch:avgCmp:${item.id}`, type: 'compare', tag,
            hint: { zh: '分別算出左右兩邊的值再比較大小！', en: 'Compute both sides carefully before comparing!' },
            answerLabel: { zh: '比大小', en: 'Compare' },
            qHTML: {
              zh: `<div class="q-stack"><div class="avg-prompt">在 ○ 裡填上「>」、「<」或「=」：</div><div class="q-expr-line" style="font-size:0.76em"><span>${item.leftZh}</span><span class="cmp-circle">○</span><span>${item.rightZh}</span></div></div>`,
              en: `<div class="q-stack"><div class="avg-prompt">Fill in ">", "<", or "=" in the circle:</div><div class="q-expr-line" style="font-size:0.76em"><span>${item.leftEn}</span><span class="cmp-circle">○</span><span>${item.rightEn}</span></div></div>`
            },
            qText: { zh: `比較：${item.leftZh} ○ ${item.rightZh}`, en: `Compare: ${item.leftEn} ○ ${item.rightEn}` },
            answerCompare: item.ans, displayAnswer: { zh: item.ans, en: item.ans },
            steps: { zh: item.sZh, en: item.sEn }
          };
        }

        if (mode === 'geoConcept') {
          const item = pick([
            {
              id: 'stretchFrame',
              qZh: '把一個長方形活動木框拉成一個平行四邊形，它的周長和面積有甚麼變化？',
              qEn: 'A rectangular frame is pulled into a parallelogram. What happens to its perimeter and area?',
              opts: [
                { html: { zh: '周長不變，面積變小', en: 'Perimeter unchanged, area decreases' }, text: { zh: '周長不變，面積變小', en: 'Perimeter unchanged, area decreases' } },
                { html: { zh: '周長不變，面積不變', en: 'Both unchanged' }, text: { zh: '周長不變，面積不變', en: 'Both unchanged' } },
                { html: { zh: '周長變大，面積變小', en: 'Perimeter increases, area decreases' }, text: { zh: '周長變大，面積變小', en: 'Perimeter increases, area decreases' } },
                { html: { zh: '周長不變，面積變大', en: 'Perimeter unchanged, area increases' }, text: { zh: '周長不變，面積變大', en: 'Perimeter unchanged, area increases' } }
              ],
              sZh: ['四條木條的長度沒有改變，所以「周長不變」', '拉斜之後，底不變但「高」變矮了，所以面積 = 底 × 高會「變小」！'],
              sEn: ['The 4 sides stay the same length → perimeter is unchanged.', 'Tilting makes the height shorter while base stays the same → area decreases!']
            },
            {
              id: 'sameBaseH',
              qZh: '一個三角形和一個平行四邊形「等底等高」。已知平行四邊形面積是 36 cm²，三角形的面積是多少？',
              qEn: 'A triangle and a parallelogram have the SAME base and height. If the parallelogram has area 36 cm², what is the triangle\'s area?',
              opts: [
                { html: { zh: '18 cm²', en: '18 cm²' }, text: { zh: '18 cm²', en: '18 cm²' } },
                { html: { zh: '36 cm²', en: '36 cm²' }, text: { zh: '36 cm²', en: '36 cm²' } },
                { html: { zh: '72 cm²', en: '72 cm²' }, text: { zh: '72 cm²', en: '72 cm²' } },
                { html: { zh: '9 cm²', en: '9 cm²' }, text: { zh: '9 cm²', en: '9 cm²' } }
              ],
              sZh: ['等底等高的三角形面積是平行四邊形面積的一半', '36 ÷ 2 = 18（cm²）'],
              sEn: ['A triangle with the same base and height has half the area: 36 ÷ 2 = 18 cm².']
            },
            {
              id: 'doubleBoth',
              qZh: '如果把平行四邊形的底和高同時擴大為原來的 2 倍，它的面積會擴大為原來的幾倍？',
              qEn: 'If BOTH the base and height of a parallelogram are doubled, its area becomes how many times larger?',
              opts: [
                { html: { zh: '4 倍', en: '4 times' }, text: { zh: '4 倍', en: '4 times' } },
                { html: { zh: '2 倍', en: '2 times' }, text: { zh: '2 倍', en: '2 times' } },
                { html: { zh: '6 倍', en: '6 times' }, text: { zh: '6 倍', en: '6 times' } },
                { html: { zh: '8 倍', en: '8 times' }, text: { zh: '8 倍', en: '8 times' } }
              ],
              sZh: ['面積 = 底 × 高', '新面積 = (底 × 2) × (高 × 2) = 原面積 × (2 × 2) = 原面積 × 4，擴大為 4 倍！'],
              sEn: ['New area = (2 × base) × (2 × height) = 4 × original area.']
            },
            {
              id: 'perpRule',
              qZh: '計算平行四邊形或三角形的面積時，所選用的「底」和「高」必須符合甚麼關係？',
              qEn: 'When finding the area of a parallelogram or triangle, the base and height MUST be:',
              opts: [
                { html: { zh: '互相垂直（成 90°）', en: 'Perpendicular (at 90°)' }, text: { zh: '互相垂直（成 90°）', en: 'Perpendicular (at 90°)' } },
                { html: { zh: '互相平行', en: 'Parallel' }, text: { zh: '互相平行', en: 'Parallel' } },
                { html: { zh: '長度必須相等', en: 'Equal in length' }, text: { zh: '長度必須相等', en: 'Equal in length' } },
                { html: { zh: '任意兩條相鄰邊即可', en: 'Any two adjacent sides' }, text: { zh: '任意兩條相鄰邊即可', en: 'Any two adjacent sides' } }
              ],
              sZh: ['底與其對應的高必須「互相垂直」（形成直角），不能把斜邊直接當作高！'],
              sEn: ['Base and height must be perpendicular (90°) to each other!']
            }
          ]);
          const built = makeShuffledChoice(item.opts, 0);
          return {
            key: `sch:geoC:${item.id}`, type: 'choice', tag,
            hint: { zh: '這類幾何概念題是校內大測常客，想清楚「底與高」的關係！', en: 'Classic geometry concept question — think carefully about base & height!' },
            answerLabel: { zh: '你的選擇', en: 'Your Choice' },
            qHTML: { zh: renderWordBox(item.qZh, '📐 幾何概念選擇題'), en: renderWordBox(item.qEn, '📐 Geometry Concept MCQ') },
            qText: { zh: item.qZh, en: item.qEn },
            options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
            steps: { zh: item.sZh, en: item.sEn }
          };
        }

        if (mode === 'geoExprOnly') {
          const item = pick([
            {
              id: 'paraExtra',
              qZh: '一個平行四邊形的相鄰兩邊分別是 10 cm 和 8 cm，以 10 cm 為底所對應的高是 6 cm。求面積的正確橫式是？（不須計算）',
              qEn: 'A parallelogram has adjacent sides 10 cm and 8 cm. The height to the 10 cm base is 6 cm. Which expression finds its area?',
              opts: [
                { html: { zh: '10 × 6', en: '10 × 6' }, text: { zh: '10 × 6', en: '10 × 6' } },
                { html: { zh: '10 × 8', en: '10 × 8' }, text: { zh: '10 × 8', en: '10 × 8' } },
                { html: { zh: '8 × 6', en: '8 × 6' }, text: { zh: '8 × 6', en: '8 × 6' } },
                { html: { zh: '10 × 6 ÷ 2', en: '10 × 6 ÷ 2' }, text: { zh: '10 × 6 ÷ 2', en: '10 × 6 ÷ 2' } }
              ],
              sZh: ['平行四邊形面積 = 底 × 相對應的高（不用除以 2）', '高 6 cm 對應的底是 10 cm（8 cm 是多餘斜邊），所以列式：10 × 6'],
              sEn: ['Area = base × corresponding height = 10 × 6 (8 cm is extra slant side).']
            },
            {
              id: 'rightTriExtra',
              qZh: '一個直角三角形的兩條直角邊分別是 6 cm 和 8 cm，斜邊是 10 cm。求面積的正確橫式是？（不須計算）',
              qEn: 'A right triangle has legs 6 cm and 8 cm, and hypotenuse 10 cm. Which expression finds its area?',
              opts: [
                { html: { zh: '6 × 8 ÷ 2', en: '6 × 8 ÷ 2' }, text: { zh: '6 × 8 ÷ 2', en: '6 × 8 ÷ 2' } },
                { html: { zh: '6 × 8', en: '6 × 8' }, text: { zh: '6 × 8', en: '6 × 8' } },
                { html: { zh: '8 × 10 ÷ 2', en: '8 × 10 ÷ 2' }, text: { zh: '8 × 10 ÷ 2', en: '8 × 10 ÷ 2' } },
                { html: { zh: '6 + 8 + 10', en: '6 + 8 + 10' }, text: { zh: '6 + 8 + 10', en: '6 + 8 + 10' } }
              ],
              sZh: ['直角三角形的兩條直角邊互相垂直，正好是一組對應的底和高', '三角形面積記得要除以 2：6 × 8 ÷ 2'],
              sEn: ['The two perpendicular legs (6 and 8) are base and height: 6 × 8 ÷ 2.']
            },
            {
              id: 'trapExtra',
              qZh: '一個梯形的上底是 5 cm、下底是 9 cm、高是 4 cm、兩條斜腰各長 5 cm。求面積的正確橫式是？',
              qEn: 'A trapezium has top 5 cm, bottom 9 cm, height 4 cm, and slant sides 5 cm. Which expression finds its area?',
              opts: [
                { html: { zh: '(5 + 9) × 4 ÷ 2', en: '(5 + 9) × 4 ÷ 2' }, text: { zh: '(5 + 9) × 4 ÷ 2', en: '(5 + 9) × 4 ÷ 2' } },
                { html: { zh: '(5 + 9) × 5 ÷ 2', en: '(5 + 9) × 5 ÷ 2' }, text: { zh: '(5 + 9) × 5 ÷ 2', en: '(5 + 9) × 5 ÷ 2' } },
                { html: { zh: '5 + 9 × 4 ÷ 2', en: '5 + 9 × 4 ÷ 2' }, text: { zh: '5 + 9 × 4 ÷ 2', en: '5 + 9 × 4 ÷ 2' } },
                { html: { zh: '(5 + 9) × 4', en: '(5 + 9) × 4' }, text: { zh: '(5 + 9) × 4', en: '(5 + 9) × 4' } }
              ],
              sZh: ['梯形面積 = (上底 + 下底) × 高 ÷ 2（必須加括號，且用高 4 cm 而非斜腰 5 cm）', '正確橫式：(5 + 9) × 4 ÷ 2'],
              sEn: ['Trapezium area = (top + bottom) × height ÷ 2 = (5 + 9) × 4 ÷ 2.']
            }
          ]);
          const built = makeShuffledChoice(item.opts, 0);
          return {
            key: `sch:geoExpr:${item.id}`, type: 'choice', tag,
            hint: { zh: '找出互相垂直的底與高，排除多餘斜邊條件，並留意是否要「÷ 2」！', en: 'Pick perpendicular base & height, ignore slant sides, and check whether to ÷ 2!' },
            answerLabel: { zh: '正確橫式', en: 'Correct Expression' },
            qHTML: { zh: renderWordBox(item.qZh, '✍️ 只列面積橫式（防多餘條件）'), en: renderWordBox(item.qEn, '✍️ Area Expression Only') },
            qText: { zh: item.qZh, en: item.qEn },
            options: built.options, answerChoice: built.answerChoice, displayAnswer: built.displayAnswer,
            steps: { zh: item.sZh, en: item.sEn }
          };
        }

        // geoCompare: 面積與周長比大小
        const cmpItem = pick([
          {
            id: 'triVsPara',
            leftZh: '底 8 cm、高 6 cm 的三角形面積', rightZh: '底 6 cm、高 4 cm 的平行四邊形面積',
            leftEn: 'Triangle area (b=8, h=6)', rightEn: 'Parallelogram area (b=6, h=4)', ans: '=',
            sZh: ['三角形面積 = 8 × 6 ÷ 2 = 24（cm²）', '平行四邊形面積 = 6 × 4 = 24（cm²）；兩者相等，填「=」'],
            sEn: ['Triangle = 8 × 6 ÷ 2 = 24 cm²; Parallelogram = 6 × 4 = 24 cm². Equal (=)!']
          },
          {
            id: 'sqVsRectP',
            leftZh: '邊長 6 cm 的正方形周長', rightZh: '長 8 cm、闊 5 cm 的長方形周長',
            leftEn: 'Square perimeter (side 6 cm)', rightEn: 'Rectangle perimeter (8×5 cm)', ans: '<',
            sZh: ['正方形周長 = 6 × 4 = 24（cm）', '長方形周長 = (8 + 5) × 2 = 26（cm）；24 < 26，填「<」'],
            sEn: ['Square P = 24 cm; Rectangle P = 26 cm. So 24 < 26.']
          },
          {
            id: 'trapVsSq',
            leftZh: '上底 4、下底 8、高 5 cm 的梯形面積', rightZh: '邊長 5 cm 的正方形面積',
            leftEn: 'Trapezium area (4, 8, h=5)', rightEn: 'Square area (side 5 cm)', ans: '>',
            sZh: ['梯形面積 = (4 + 8) × 5 ÷ 2 = 30（cm²）', '正方形面積 = 5 × 5 = 25（cm²）；30 > 25，填「>」'],
            sEn: ['Trapezium = (4+8)×5÷2 = 30 cm²; Square = 25 cm². So 30 > 25.']
          }
        ]);
        return {
          key: `sch:geoCmp:${cmpItem.id}`, type: 'compare', tag,
          hint: { zh: '分別套用面積或周長公式算出兩邊數值，再比較大小！', en: 'Calculate both areas/perimeters with the right formulas, then compare!' },
          answerLabel: { zh: '比大小', en: 'Compare' },
          qHTML: {
            zh: `<div class="q-stack"><div class="avg-prompt">在 ○ 裡填上「>」、「<」或「=」：</div><div class="q-expr-line" style="font-size:0.75em"><span>${cmpItem.leftZh}</span><span class="cmp-circle">○</span><span>${cmpItem.rightZh}</span></div></div>`,
            en: `<div class="q-stack"><div class="avg-prompt">Fill in ">", "<", or "=" in the circle:</div><div class="q-expr-line" style="font-size:0.75em"><span>${cmpItem.leftEn}</span><span class="cmp-circle">○</span><span>${cmpItem.rightEn}</span></div></div>`
          },
          qText: { zh: `比較：${cmpItem.leftZh} ○ ${cmpItem.rightZh}`, en: `Compare: ${cmpItem.leftEn} ○ ${cmpItem.rightEn}` },
          answerCompare: cmpItem.ans, displayAnswer: { zh: cmpItem.ans, en: cmpItem.ans },
          steps: { zh: cmpItem.sZh, en: cmpItem.sEn }
        };
      }

      // 7) 校本第一、二、三階段專攻生成器
      function generateSchoolTest1Question(diff = 'standard') {
        const bucket = pick(['fracSch', 'fracSch', 'decMulCmp', 'knownProd', 'mul3dp', 'quickDist', 'decConcept', 'fracCalc']);
        if (bucket === 'fracSch') return genSchoolFraction(diff);
        if (bucket === 'decMulCmp') return genSchoolDecimal(diff, ['decMulCompare']);
        if (bucket === 'knownProd') return genSchoolDecimal(diff, ['decKnownProd']);
        if (bucket === 'mul3dp') return genSchoolDecimal(diff, ['decMul3dp']);
        if (bucket === 'quickDist') return genSchoolDecimal(diff, ['decQuickDist']);
        if (bucket === 'decConcept') return genSchoolDecimal(diff, ['decConcept']);
        return generateFractionQuestion(diff);
      }

      function generateSchoolTest2Question(diff = 'standard') {
        const bucket = pick(['algSch', 'algSch', 'algSch', 'divRem', 'divCmp', 'approxSch', 'decExpr', 'decConcept', 'algEval']);
        if (bucket === 'algSch') return genSchoolAlgebra(diff);
        if (bucket === 'divRem') return genSchoolDecimal(diff, ['decDivRem']);
        if (bucket === 'divCmp') return genSchoolDecimal(diff, ['decDivCompare']);
        if (bucket === 'approxSch') return genSchoolApprox(diff);
        if (bucket === 'decExpr') return genSchoolDecimal(diff, ['decExprOnly']);
        if (bucket === 'decConcept') return genSchoolDecimal(diff, ['decConcept']);
        return generateAlgebraQuestion(diff);
      }

      function generateSchoolTest3Question(diff = 'standard') {
        const bucket = pick(['eqId', 'eqC', 'eqW', 'eqW', 'eqCmp', 'eqSolve', 'eqWord']);
        if (bucket === 'eqId') return genSchoolStage2(diff, ['eqIdentify']);
        if (bucket === 'eqC') return genSchoolStage2(diff, ['eqConcept']);
        if (bucket === 'eqW') return genSchoolStage2(diff, ['eqWriteOnly']);
        if (bucket === 'eqCmp') return genSchoolStage2(diff, ['eqCompare']);
        if (bucket === 'eqSolve') return generateEquationQuestion(diff);
        return generateEqWordQuestion(diff);
      }

      function generateSchoolTest4Question(diff = 'standard') {
        const bucket = pick(['avgC', 'avgCmp', 'geoC', 'geoExpr', 'geoCmp', 'avgApp', 'areaSvg', 'polySvg']);
        if (bucket === 'avgC') return genSchoolStage3(diff, ['avgConcept']);
        if (bucket === 'avgCmp') return genSchoolStage3(diff, ['avgCompare']);
        if (bucket === 'geoC') return genSchoolStage3(diff, ['geoConcept']);
        if (bucket === 'geoExpr') return genSchoolStage3(diff, ['geoExprOnly']);
        if (bucket === 'geoCmp') return genSchoolStage3(diff, ['geoCompare']);
        if (bucket === 'avgApp') return generateAvgAppQuestion(diff);
        if (bucket === 'areaSvg') return generateAreaBasicQuestion(diff);
        return generateAreaPolyQuestion(diff);
      }

      // ==========================================
      // 測驗題目組裝器（校本專攻 + 11 單元 + 3 階段複習 + 總複習 1）
      // ==========================================
      const generatorMap = {
        schoolTest1: generateSchoolTest1Question,
        schoolTest2: generateSchoolTest2Question,
        schoolTest3: generateSchoolTest3Question,
        schoolTest4: generateSchoolTest4Question,
        fraction: generateFractionQuestion,
        decimal: generateDecimalQuestion,
        approx: generateApproxQuestion,
        algebra: generateAlgebraQuestion,
        equation: generateEquationQuestion,
        eqWord: generateEqWordQuestion,
        average: generateAverageQuestion,
        avgApp: generateAvgAppQuestion,
        perimeter: generatePerimeterQuestion,
        areaBasic: generateAreaBasicQuestion,
        areaPoly: generateAreaPolyQuestion
      };

      const reviewPools = {
        schoolMix: ['schoolTest1', 'schoolTest2', 'schoolTest3', 'schoolTest4'],
        review1: ['fraction', 'decimal', 'approx'],
        review2: ['algebra', 'equation', 'eqWord'],
        review3: ['average', 'avgApp', 'perimeter', 'areaBasic', 'areaPoly'],
        totalReview: ['fraction', 'decimal', 'approx', 'algebra', 'equation', 'eqWord', 'average', 'avgApp', 'perimeter', 'areaBasic', 'areaPoly']
      };

  // ==========================================
  // 雙重動態模板庫（數字＋句型問法變體，嚴格單一數值目標，對齊 13 項標準欄位）
  // ==========================================
  function hlNum(v) { return `<span class="wp-num">${v}</span>`; }

  const MATH_TEMPLATES = [
    // 1. 分數加減：剩餘反推原量 / 兩段比較情境切換
    {
      id: 'p5:sem1:math:tpl:frac_reverse',
      grade: 'p5', term: 'sem1', stage: 's1', book: '5A', bookLabel: '小五上 (5A)',
      subject: 'math', unit: 'fraction', lesson: 'fraction', topic: '異分母分數應用（動態句型）',
      type: 'template', diff: 'standard', tags: ['dynamic', 's1', 'fraction'],
      params: { variants: ['leftover_reverse', 'compare_sum'] },
      generate: function (diff) {
        const variant = pick(['leftover_reverse', 'compare_sum']);
        const student = pickName();
        const denPairs = diff === 'basic'
          ? [[2, 4], [3, 6], [2, 6], [4, 8], [5, 10]]
          : [[3, 4], [4, 6], [3, 5], [4, 5], [6, 8], [5, 8]];
        const [d1, d2] = pick(denPairs);
        const n1 = pickCoprimeRem(d1);
        const n2 = pickCoprimeRem(d2);
        const w1 = randInt(1, diff === 'advanced' ? 4 : 2);
        const w2 = randInt(1, diff === 'advanced' ? 3 : 2);
        const cd = lcm(d1, d2);
        const rawNum = (w1 * d1 + n1) * (cd / d1) + (w2 * d2 + n2) * (cd / d2);
        const ans = reduceFrac(rawNum, cd);
        const f1Html = renderFracHTML(w1 * d1 + n1, d1, true);
        const f2Html = renderFracHTML(w2 * d2 + n2, d2, true);
        const f1Txt = formatFracText(w1 * d1 + n1, d1, true);
        const f2Txt = formatFracText(w2 * d2 + n2, d2, true);
        const stepsZh = [];
        const stepsEn = [];
        let qHTML, qText, hint;

        if (variant === 'leftover_reverse') {
          const ctx = pick([
            { itemZh: '絲帶', itemEn: 'ribbon', unitZh: '米', unitEn: 'm', actZh: '包禮物用去', actEn: 'used for wrapping' },
            { itemZh: '果汁', itemEn: 'juice', unitZh: '升', unitEn: 'L', actZh: '喝去', actEn: 'drank' },
            { itemZh: '麵粉', itemEn: 'flour', unitZh: '公斤', unitEn: 'kg', actZh: '做蛋糕用去', actEn: 'used for baking' }
          ]);
          qHTML = {
            zh: renderWordBox(`${student.zh}${ctx.actZh} ${f1Html} ${ctx.unitZh}${ctx.itemZh}後，還剩下 ${f2Html} ${ctx.unitZh}。這份${ctx.itemZh}<strong>原有</strong>多少${ctx.unitZh}？（以最簡分數作答）`),
            en: renderWordBox(`After ${student.en} ${ctx.actEn} ${f1Html} ${ctx.unitEn} of ${ctx.itemEn}, ${f2Html} ${ctx.unitEn} was left. How much ${ctx.itemEn} was there <strong>originally</strong>? (Simplest form)`)
          };
          qText = {
            zh: `${student.zh}${ctx.actZh} ${f1Txt} ${ctx.unitZh}${ctx.itemZh}後還剩 ${f2Txt} ${ctx.unitZh}，原有幾${ctx.unitZh}？`,
            en: `After using ${f1Txt} ${ctx.unitEn} of ${ctx.itemEn}, ${f2Txt} ${ctx.unitEn} was left. Original amount?`
          };
          hint = {
            zh: '求「原有量」＝ 用去的量 ＋ 剩下的量，記得先找最小公分母通分！',
            en: 'Original amount = Amount used + Amount left. Find the LCM of denominators first!'
          };
          stepsZh.push(`求原有量要用加法：${f1Txt} ＋ ${f2Txt}。`);
          stepsEn.push(`Add the amount used and the amount left: ${f1Txt} + ${f2Txt}.`);
        } else {
          const s2 = pick(NAME_POOL.filter((x) => x.en !== student.en));
          qHTML = {
            zh: renderWordBox(`${student.zh}走了 ${f1Html} 公里，${s2.zh}比${student.zh}多走了 ${f2Html} 公里。${s2.zh}一共走了多少公里？（以最簡分數作答）`),
            en: renderWordBox(`${student.en} walked ${f1Html} km. ${s2.en} walked ${f2Html} km more than ${student.en}. How far did ${s2.en} walk? (Simplest form)`)
          };
          qText = {
            zh: `${student.zh}走了 ${f1Txt} 公里，${s2.zh}比${student.zh}多走 ${f2Txt} 公里，${s2.zh}走了多少公里？`,
            en: `${student.en} walked ${f1Txt} km. ${s2.en} walked ${f2Txt} km more. How far did ${s2.en} walk?`
          };
          hint = {
            zh: '「比他多走」代表要用加法，將兩段距離通分後相加。',
            en: '"Walked more than" means addition. Use a common denominator and add.'
          };
          stepsZh.push(`列式相加：${f1Txt} ＋ ${f2Txt}。`);
          stepsEn.push(`Add the two distances: ${f1Txt} + ${f2Txt}.`);
        }
        stepsZh.push(`最小公分母為 ${cd}，通分後相加得分子 ${rawNum}，分母 ${cd}。`);
        stepsEn.push(`Common denominator is ${cd}; combined numerator is ${rawNum} over ${cd}.`);
        const displayAnswer = formatFracAnsAndSteps(ans, rawNum, cd, stepsZh, stepsEn);

        return {
          key: `tpl:frac:${variant}:${w1}_${n1}_${d1}:${w2}_${n2}_${d2}`,
          templateId: 'p5:sem1:math:tpl:frac_reverse',
          type: 'fraction',
          diff: diff,
          tag: { zh: '異分母分數（動態情境）', en: 'Fractions (Dynamic)' },
          hint: hint,
          answerLabel: { zh: '答案（最簡分數）', en: 'Answer (simplest form)' },
          qHTML: qHTML,
          qText: qText,
          answer: ans,
          displayAnswer: displayAnswer,
          steps: { zh: stepsZh, en: stepsEn }
        };
      }
    },

    // 2. 小數購物與兩店比價（單一數值目標）
    {
      id: 'p5:sem1:math:tpl:dec_shop_compare',
      grade: 'p5', term: 'sem1', stage: 's1', book: '5A', bookLabel: '小五上 (5A)',
      subject: 'math', unit: 'decimal', lesson: 'decimal', topic: '小數乘法應用（動態情境）',
      type: 'template', diff: 'standard', tags: ['dynamic', 's1', 'decimal'],
      params: { variants: ['change_extra', 'shop_compare'] },
      generate: function (diff) {
        const variant = pick(['change_extra', 'shop_compare']);
        const buyer = pickName();
        const qty = randInt(2, diff === 'advanced' ? 6 : 4);
        const item = pick([
          { zh: '原子筆', en: 'pen', pl: 'pens', m: '枝' },
          { zh: '筆記本', en: 'notebook', pl: 'notebooks', m: '本' },
          { zh: '故事書', en: 'storybook', pl: 'storybooks', m: '本' },
          { zh: '朱古力', en: 'chocolate bar', pl: 'chocolate bars', m: '條' }
        ]);

        if (variant === 'change_extra') {
          const priceCents = randInt(4, 18) * 50 + pick([0, 20, 50, 80]); // e.g. 2.50 - 9.80
          const extraCents = randInt(3, 12) * 100;
          const totalCents = priceCents * qty + extraCents;
          const paidDollars = Math.ceil((totalCents + 200) / 1000) * 10;
          const changeCents = paidDollars * 100 - totalCents;
          const pStr = formatScaledDecimal(priceCents, 2);
          const eStr = formatScaledDecimal(extraCents, 2);
          const totStr = formatScaledDecimal(totalCents, 2);
          const chgStr = formatScaledDecimal(changeCents, 2);
          return {
            key: `tpl:dec:chg:${qty}:${priceCents}:${extraCents}:${paidDollars}`,
            templateId: 'p5:sem1:math:tpl:dec_shop_compare',
            type: 'decimal',
            diff: diff,
            tag: { zh: '小數應用（購物找零）', en: 'Decimals (Shopping Change)' },
            hint: { zh: '先算總共花了多少元，再用付出的金額減去總價。', en: 'Find the total cost first, then subtract from the amount paid.' },
            answerLabel: { zh: '找回（元）', en: 'Change ($)' },
            qHTML: {
              zh: renderWordBox(`每${item.m}${item.zh}售 ${hlNum(pStr)} 元。${buyer.zh}買了 ${hlNum(qty)} ${item.m}${item.zh}和一個 ${hlNum(eStr)} 元的筆袋，付了 ${hlNum(paidDollars)} 元，應找回多少元？`),
              en: renderWordBox(`Each ${item.en} costs $${hlNum(pStr)}. ${buyer.en} bought ${hlNum(qty)} ${item.pl} and a $${hlNum(eStr)} pencil case. If ${buyer.en} paid $${hlNum(paidDollars)}, how much change should be received?`)
            },
            qText: {
              zh: `每${item.m}${item.zh} ${pStr} 元，買 ${qty} ${item.m}再加 ${eStr} 元筆袋，付 ${paidDollars} 元找回多少元？`,
              en: `${qty} ${item.pl} at $${pStr} each plus a $${eStr} case, paid $${paidDollars}. Change?`
            },
            answerInt: changeCents,
            answerScale: 2,
            displayAnswer: { zh: chgStr, en: chgStr },
            steps: {
              zh: [
                `${qty} ${item.m}${item.zh}的價錢：${pStr} × ${qty} = ${formatScaledDecimal(priceCents * qty, 2)} 元`,
                `總價：${formatScaledDecimal(priceCents * qty, 2)} ＋ ${eStr} = ${totStr} 元`,
                `應找回：${paidDollars} − ${totStr} = ${chgStr} 元`
              ],
              en: [
                `Cost of ${qty} ${item.pl}: $${pStr} × ${qty} = $${formatScaledDecimal(priceCents * qty, 2)}`,
                `Total cost: $${formatScaledDecimal(priceCents * qty, 2)} + $${eStr} = $${totStr}`,
                `Change: $${paidDollars} − $${totStr} = $${chgStr}`
              ]
            }
          };
        }

        // shop_compare
        const pBCents = randInt(5, 16) * 50 + pick([0, 20, 40]);
        const diffUnitCents = pick([30, 50, 80, 120, 150]);
        const pACents = pBCents + diffUnitCents;
        const totalDiffCents = diffUnitCents * qty;
        const pAStr = formatScaledDecimal(pACents, 2);
        const pBStr = formatScaledDecimal(pBCents, 2);
        const ansStr = formatScaledDecimal(totalDiffCents, 2);
        return {
          key: `tpl:dec:cmp:${qty}:${pACents}:${pBCents}`,
          templateId: 'p5:sem1:math:tpl:dec_shop_compare',
          type: 'decimal',
          diff: diff,
          tag: { zh: '小數應用（兩店比價）', en: 'Decimals (Price Comparison)' },
          hint: { zh: '可以先算每件相差多少元，再乘以購買的數量！', en: 'Find the price difference per item first, then multiply by the quantity!' },
          answerLabel: { zh: '便宜了（元）', en: 'Savings ($)' },
          qHTML: {
            zh: renderWordBox(`甲店每${item.m}${item.zh}售 ${hlNum(pAStr)} 元，乙店每${item.m}售 ${hlNum(pBStr)} 元。${buyer.zh}在乙店買 ${hlNum(qty)} ${item.m}，比在甲店買<strong>便宜</strong>多少元？`),
            en: renderWordBox(`Shop A sells each ${item.en} for $${hlNum(pAStr)}, while Shop B sells it for $${hlNum(pBStr)}. How much does ${buyer.en} <strong>save</strong> by buying ${hlNum(qty)} ${item.pl} at Shop B?`)
          },
          qText: {
            zh: `甲店每${item.m} ${pAStr} 元，乙店 ${pBStr} 元，買 ${qty} ${item.m}便宜多少元？`,
            en: `Shop A $${pAStr} vs Shop B $${pBStr} each. How much saved on ${qty} ${item.pl}?`
          },
          answerInt: totalDiffCents,
          answerScale: 2,
          displayAnswer: { zh: ansStr, en: ansStr },
          steps: {
            zh: [
              `每${item.m}價差：${pAStr} − ${pBStr} = ${formatScaledDecimal(diffUnitCents, 2)} 元`,
              `買 ${qty} ${item.m}共便宜：${formatScaledDecimal(diffUnitCents, 2)} × ${qty} = ${ansStr} 元`
            ],
            en: [
              `Difference per item: $${pAStr} − $${pBStr} = $${formatScaledDecimal(diffUnitCents, 2)}`,
              `Total savings for ${qty} ${item.pl}: $${formatScaledDecimal(diffUnitCents, 2)} × ${qty} = $${ansStr}`
            ]
          }
        };
      }
    },

    // 3. 簡易方程應用題（購物反推單價 vs. 分裝反推原數量，單一未知數 x）
    {
      id: 'p5:sem1:math:tpl:eq_multi_frame',
      grade: 'p5', term: 'sem1', stage: 's2', book: '5A', bookLabel: '小五上 (5A)',
      subject: 'math', unit: 'eqWord', lesson: 'eqWord', topic: '列方程解應用題（動態句型）',
      type: 'template', diff: 'standard', tags: ['dynamic', 's2', 'equation'],
      params: { variants: ['buy_unit_price', 'share_original'] },
      generate: function (diff) {
        const variant = pick(['buy_unit_price', 'share_original']);
        const student = pickName();

        if (variant === 'buy_unit_price') {
          const k = randInt(3, diff === 'advanced' ? 8 : 6);
          const x = randInt(6, diff === 'advanced' ? 28 : 18);
          const extra = randInt(5, 24);
          const total = k * x + extra;
          const ctx = pick([
            { mainZh: '筆記本', mainEn: 'notebooks', extraZh: '原子筆', extraEn: 'pen', m: '本', extraM: '枝' },
            { mainZh: '果汁', mainEn: 'bottles of juice', extraZh: '三文治', extraEn: 'sandwich', m: '瓶', extraM: '份' },
            { mainZh: '模型車', mainEn: 'toy cars', extraZh: '貼紙簿', extraEn: 'sticker book', m: '輛', extraM: '本' }
          ]);
          return {
            key: `tpl:eq:buy:${k}:${x}:${extra}`,
            templateId: 'p5:sem1:math:tpl:eq_multi_frame',
            type: 'decimal',
            diff: diff,
            tag: { zh: '列方程（反推單價）', en: 'Equations (Find Unit Price)' },
            hint: { zh: `設每${ctx.m}${ctx.mainZh}售 x 元，先從總價減去${ctx.extraZh}的價錢，再除以 ${k}。`, en: `Let each item cost $x. Subtract $${extra} from $${total}, then divide by ${k}.` },
            answerLabel: { zh: '單價（元）', en: 'Unit Price ($)' },
            qHTML: {
              zh: renderWordBox(`${student.zh}買了 ${hlNum(k)} ${ctx.m}相同價錢的${ctx.mainZh}，再買一${ctx.extraM} ${hlNum(extra)} 元的${ctx.extraZh}，共付了 ${hlNum(total)} 元。每${ctx.m}${ctx.mainZh}售多少元？`),
              en: renderWordBox(`${student.en} bought ${hlNum(k)} identical ${ctx.mainEn} and a $${hlNum(extra)} ${ctx.extraEn}. The total cost was $${hlNum(total)}. How much did each cost?`)
            },
            qText: {
              zh: `買 ${k} ${ctx.m}${ctx.mainZh}加 ${extra} 元${ctx.extraZh}共付 ${total} 元，每${ctx.m}多少元？`,
              en: `Bought ${k} ${ctx.mainEn} + $${extra} ${ctx.extraEn} for $${total}. Unit price?`
            },
            answerInt: x,
            answerScale: 0,
            displayAnswer: { zh: String(x), en: String(x) },
            steps: {
              zh: [
                `設每${ctx.m}${ctx.mainZh}售 x 元。`,
                `列方程：${k}x ＋ ${extra} = ${total}`,
                `兩邊同減 ${extra}：${k}x = ${total - extra}`,
                `兩邊同除以 ${k}：x = ${x}（元）`
              ],
              en: [
                `Let each item cost $x.`,
                `Equation: ${k}x + ${extra} = ${total}`,
                `Subtract ${extra} from both sides: ${k}x = ${total - extra}`,
                `Divide both sides by ${k}: x = ${x}`
              ]
            }
          };
        }

        // share_original: (x - r) / k = q
        const k = randInt(4, diff === 'advanced' ? 9 : 7);
        const q = randInt(5, diff === 'advanced' ? 16 : 12);
        const r = randInt(2, k - 1);
        const x = k * q + r;
        const ctx = pick([
          { itemZh: '貼紙', itemEn: 'stickers', uZh: '張' },
          { itemZh: '糖果', itemEn: 'candies', uZh: '粒' },
          { itemZh: '書籤', itemEn: 'bookmarks', uZh: '張' }
        ]);
        return {
          key: `tpl:eq:share:${k}:${q}:${r}`,
          templateId: 'p5:sem1:math:tpl:eq_multi_frame',
          type: 'decimal',
          diff: diff,
          tag: { zh: '列方程（分裝反推原數）', en: 'Equations (Find Original)' },
          hint: { zh: `設原有 x ${ctx.uZh}，分給 ${k} 位同學每人 ${q} ${ctx.uZh}，再加回剩下的 ${r} ${ctx.uZh}。`, en: `Let original number be x: (x − ${r}) ÷ ${k} = ${q}.` },
          answerLabel: { zh: `原有（${ctx.uZh}）`, en: 'Original Count' },
          qHTML: {
            zh: renderWordBox(`${student.zh}把一盒${ctx.itemZh}平均分給 ${hlNum(k)} 位同學，每人分得 ${hlNum(q)} ${ctx.uZh}後，還剩下 ${hlNum(r)} ${ctx.uZh}。這盒${ctx.itemZh}<strong>原有</strong>多少${ctx.uZh}？`),
            en: renderWordBox(`${student.en} shared a box of ${ctx.itemEn} equally among ${hlNum(k)} classmates. Each got ${hlNum(q)} and ${hlNum(r)} were left. How many ${ctx.itemEn} were there <strong>originally</strong>?`)
          },
          qText: {
            zh: `一盒${ctx.itemZh}平均分給 ${k} 人每人 ${q} ${ctx.uZh}剩 ${r} ${ctx.uZh}，原有多少${ctx.uZh}？`,
            en: `Shared ${ctx.itemEn} among ${k} friends, each got ${q}, ${r} left. Original count?`
          },
          answerInt: x,
          answerScale: 0,
          displayAnswer: { zh: String(x), en: String(x) },
          steps: {
            zh: [
              `設這盒${ctx.itemZh}原有 x ${ctx.uZh}。`,
              `列方程：(x − ${r}) ÷ ${k} = ${q}`,
              `先算已分出的數量：x − ${r} = ${k} × ${q} = ${k * q}`,
              `加上剩下的：x = ${k * q} ＋ ${r} = ${x}`
            ],
            en: [
              `Let the original number of ${ctx.itemEn} be x.`,
              `Equation: (x − ${r}) ÷ ${k} = ${q}`,
              `Multiply both sides by ${k}: x − ${r} = ${k * q}`,
              `Add ${r}: x = ${k * q} + ${r} = ${x}`
            ]
          }
        };
      }
    },

    // 4. 平均數與目標分反推（表格 vs. 含 0 陷阱卡片）
    {
      id: 'p5:sem1:math:tpl:avg_target_reverse',
      grade: 'p5', term: 'sem1', stage: 's2', book: '5A', bookLabel: '小五上 (5A)',
      subject: 'math', unit: 'avgApp', lesson: 'avgApp', topic: '平均數反推與含0陷阱（動態句型）',
      type: 'template', diff: 'standard', tags: ['dynamic', 's2', 'average'],
      params: { variants: ['target_score', 'zero_trap'] },
      generate: function (diff) {
        const variant = pick(['target_score', 'zero_trap']);
        const student = pickName();

        if (variant === 'target_score') {
          const n = diff === 'advanced' ? 5 : 4;
          const targetAvg = randInt(80, 92);
          const totalTarget = targetAvg * n;
          // Construct valid finalNeed in [74, 98] first, then distribute remaining sum across n-1 tests in [65, 98]
          const finalNeed = randInt(74, 98);
          const targetPrevSum = totalTarget - finalNeed;
          const prevCount = n - 1;
          const baseScore = Math.floor(targetPrevSum / prevCount);
          const prev = new Array(prevCount).fill(baseScore);
          let rem = targetPrevSum - baseScore * prevCount;
          for (let i = 0; i < prevCount && rem > 0; i++) {
            prev[i] += 1;
            rem -= 1;
          }
          for (let i = 0; i < prevCount - 1; i++) {
            const delta = randInt(-6, 6);
            if (prev[i] + delta >= 65 && prev[i] + delta <= 98 && prev[i + 1] - delta >= 65 && prev[i + 1] - delta <= 98) {
              prev[i] += delta;
              prev[i + 1] -= delta;
            }
          }
          const sumPrev = prev.reduce((a, b) => a + b, 0);
          const headersZh = prev.map((_, i) => `第 ${i + 1} 次`);
          const headersEn = prev.map((_, i) => `Test ${i + 1}`);
          return {
            key: `tpl:avg:target:${n}:${targetAvg}:${prev.join('_')}`,
            templateId: 'p5:sem1:math:tpl:avg_target_reverse',
            type: 'decimal',
            diff: diff,
            tag: { zh: '平均數（目標分反推）', en: 'Averages (Target Reverse)' },
            hint: { zh: `先算 ${n} 次測驗的「目標總分」（平均分 × ${n}），再減去前 ${n - 1} 次的總分。`, en: `Find the target total (${targetAvg} × ${n}), then subtract the sum of the first ${n - 1} tests.` },
            answerLabel: { zh: `第 ${n} 次需考（分）`, en: `Score Needed (Test ${n})` },
            qHTML: {
              zh: renderWordBox(`${student.zh}前 ${hlNum(n - 1)} 次測驗成績如下表：${renderAvgDataHTML(prev.map(String), '分', headersZh, true)}如果希望 ${hlNum(n)} 次測驗的平均分達到 ${hlNum(targetAvg)} 分，第 ${hlNum(n)} 次測驗最少要考多少分？`),
              en: renderWordBox(`${student.en}'s first ${hlNum(n - 1)} test scores are shown below:${renderAvgDataHTML(prev.map(String), 'pts', headersEn, true)}To reach an average of ${hlNum(targetAvg)} across ${hlNum(n)} tests, what score is needed on Test ${hlNum(n)}?`)
            },
            qText: {
              zh: `前 ${n - 1} 次分數為 ${prev.join('、')}，目標 ${n} 次平均 ${targetAvg} 分，第 ${n} 次需考多少分？`,
              en: `First ${n - 1} scores: ${prev.join(', ')}. Target average for ${n} tests: ${targetAvg}. Score needed?`
            },
            answerInt: finalNeed,
            answerScale: 0,
            displayAnswer: { zh: String(finalNeed), en: String(finalNeed) },
            steps: {
              zh: [
                `${n} 次測驗目標總分：${targetAvg} × ${n} = ${totalTarget} 分`,
                `前 ${n - 1} 次總分：${prev.join(' ＋ ')} = ${sumPrev} 分`,
                `第 ${n} 次需考：${totalTarget} − ${sumPrev} = ${finalNeed} 分`
              ],
              en: [
                `Target total for ${n} tests: ${targetAvg} × ${n} = ${totalTarget}`,
                `Sum of first ${n - 1} tests: ${prev.join(' + ')} = ${sumPrev}`,
                `Score needed: ${totalTarget} − ${sumPrev} = ${finalNeed}`
              ]
            }
          };
        }

        // zero_trap
        const count = 4;
        const avg = randInt(4, 12);
        const total = avg * count;
        const a = randInt(2, avg + 3);
        const b = randInt(2, avg + 2);
        const c = total - a - b;
        const vals = [a, 0, b, c];
        return {
          key: `tpl:avg:zero:${vals.join('_')}`,
          templateId: 'p5:sem1:math:tpl:avg_target_reverse',
          type: 'decimal',
          diff: diff,
          tag: { zh: '平均數（含 0 項目陷阱）', en: 'Averages (Zero-Value Item)' },
          hint: { zh: '特別留意：數據中的「0」也要計入總週數，項數是 4 而不是 3！', en: 'Remember: 0 still counts as 1 week! Divide by 4, not 3.' },
          answerLabel: { zh: '平均每週（本）', en: 'Average per week' },
          qHTML: {
            zh: renderWordBox(`${student.zh}連續 ${hlNum(count)} 週的借書數量如下：${renderAvgDataHTML(vals.map(String), '本', [], false)}請問${student.zh}平均每週借書多少本？`),
            en: renderWordBox(`${student.en} borrowed books over ${hlNum(count)} weeks as shown below:${renderAvgDataHTML(vals.map(String), 'books', [], false)}What is the average number of books borrowed per week?`)
          },
          qText: {
            zh: `連續 4 週借書量為 ${vals.join('、')} 本，平均每週借幾本？`,
            en: `Books borrowed over 4 weeks: ${vals.join(', ')}. Average per week?`
          },
          answerInt: avg,
          answerScale: 0,
          displayAnswer: { zh: String(avg), en: String(avg) },
          steps: {
            zh: [
              `計算總數：${vals.join(' ＋ ')} = ${total} 本`,
              `項數包含 0 本的那一週，共 ${count} 週`,
              `平均數：${total} ÷ ${count} = ${avg} 本`
            ],
            en: [
              `Total books: ${vals.join(' + ')} = ${total}`,
              `Count includes the 0-book week: ${count} weeks in total`,
              `Average: ${total} ÷ ${count} = ${avg}`
            ]
          }
        };
      }
    },

    // 5. 平面圖形面積反推高／底（含動態同步 SVG 圖解）
    {
      id: 'p5:sem1:math:tpl:area_reverse_height',
      grade: 'p5', term: 'sem1', stage: 's2', book: '5A', bookLabel: '小五上 (5A)',
      subject: 'math', unit: 'areaBasic', lesson: 'areaBasic', topic: '面積公式反推底／高（動態 SVG）',
      type: 'template', diff: 'standard', tags: ['dynamic', 's2', 'geometry', 'svg'],
      params: { variants: ['triangle_height', 'para_base'] },
      generate: function (diff) {
        const variant = pick(['triangle_height', 'para_base']);
        const pal = pickGeoPal();

        if (variant === 'triangle_height') {
          const b = randInt(4, diff === 'advanced' ? 16 : 12) * 2; // even base for clean area
          const h = randInt(5, diff === 'advanced' ? 15 : 11);
          const area = (b * h) / 2;
          const svg = `<div class="geo-svg-box"><svg viewBox="0 0 280 150" width="260" height="140" aria-label="Triangle">
            <polygon points="35,122 245,122 115,26" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2.5"/>
            <line x1="115" y1="26" x2="115" y2="122" stroke="${pal.accent}" stroke-width="2" stroke-dasharray="5,4"/>
            <rect x="115" y="110" width="12" height="12" fill="none" stroke="${pal.accent}" stroke-width="1.8"/>
            <text x="140" y="142" text-anchor="middle" font-size="13" font-weight="800" fill="${pal.label}">底 Base = ${b} cm</text>
            <text x="155" y="76" font-size="13" font-weight="900" fill="${pal.accent}">高 h = ? cm</text>
          </svg></div>`;
          return {
            key: `tpl:area:triH:${b}:${h}`,
            templateId: 'p5:sem1:math:tpl:area_reverse_height',
            type: 'decimal',
            diff: diff,
            tag: { zh: '三角形（已知面積反推高）', en: 'Triangle (Find Height)' },
            hint: { zh: '三角形面積 = 底 × 高 ÷ 2，反推高時記得先把面積「× 2」，再除以底！', en: 'Triangle Area = Base × Height ÷ 2 → Height = Area × 2 ÷ Base!' },
            answerLabel: { zh: '高（cm）', en: 'Height (cm)' },
            qHTML: {
              zh: `${svg}${renderWordBox(`上圖三角形的底是 ${hlNum(b)} cm，面積是 ${hlNum(area)} cm²。它的<strong>高</strong>是多少 cm？`)}`,
              en: `${svg}${renderWordBox(`The triangle above has a base of ${hlNum(b)} cm and an area of ${hlNum(area)} cm². Find its <strong>height</strong> (cm).`)}`
            },
            qText: {
              zh: `三角形底 ${b} cm，面積 ${area} cm²，高是多少 cm？`,
              en: `Triangle base ${b} cm, area ${area} cm². Find its height.`
            },
            answerInt: h,
            answerScale: 0,
            displayAnswer: { zh: String(h), en: String(h) },
            steps: {
              zh: [
                `三角形面積公式：底 × 高 ÷ 2 = 面積`,
                `反推高：高 = 面積 × 2 ÷ 底`,
                `計算：${area} × 2 ÷ ${b} = ${area * 2} ÷ ${b} = ${h} cm`
              ],
              en: [
                `Triangle Area = Base × Height ÷ 2`,
                `Reverse formula: Height = Area × 2 ÷ Base`,
                `Calculate: ${area} × 2 ÷ ${b} = ${area * 2} ÷ ${b} = ${h} cm`
              ]
            }
          };
        }

        // para_base
        const b = randInt(6, diff === 'advanced' ? 18 : 14);
        const h = randInt(4, diff === 'advanced' ? 13 : 10);
        const area = b * h;
        const svg = `<div class="geo-svg-box"><svg viewBox="0 0 280 150" width="260" height="140" aria-label="Parallelogram">
          <polygon points="55,28 245,28 215,122 25,122" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2.5"/>
          <line x1="90" y1="28" x2="90" y2="122" stroke="${pal.accent}" stroke-width="2" stroke-dasharray="5,4"/>
          <rect x="90" y="110" width="12" height="12" fill="none" stroke="${pal.accent}" stroke-width="1.8"/>
          <text x="120" y="142" text-anchor="middle" font-size="13" font-weight="900" fill="${pal.accent}">底 Base = ? cm</text>
          <text x="132" y="78" font-size="13" font-weight="800" fill="${pal.label}">高 h = ${h} cm</text>
        </svg></div>`;
        return {
          key: `tpl:area:paraB:${b}:${h}`,
          templateId: 'p5:sem1:math:tpl:area_reverse_height',
          type: 'decimal',
          diff: diff,
          tag: { zh: '平行四邊形（已知面積反推底）', en: 'Parallelogram (Find Base)' },
          hint: { zh: '平行四邊形面積 = 底 × 高，所以 底 = 面積 ÷ 高。', en: 'Parallelogram Area = Base × Height → Base = Area ÷ Height.' },
          answerLabel: { zh: '底（cm）', en: 'Base (cm)' },
          qHTML: {
            zh: `${svg}${renderWordBox(`上圖平行四邊形的高是 ${hlNum(h)} cm，面積是 ${hlNum(area)} cm²。它的<strong>底</strong>是多少 cm？`)}`,
            en: `${svg}${renderWordBox(`The parallelogram above has a height of ${hlNum(h)} cm and an area of ${hlNum(area)} cm². Find its <strong>base</strong> (cm).`)}`
          },
          qText: {
            zh: `平行四邊形高 ${h} cm，面積 ${area} cm²，底是多少 cm？`,
            en: `Parallelogram height ${h} cm, area ${area} cm². Find its base.`
          },
          answerInt: b,
          answerScale: 0,
          displayAnswer: { zh: String(b), en: String(b) },
          steps: {
            zh: [
              `平行四邊形面積公式：底 × 高 = 面積`,
              `反推底：底 = 面積 ÷ 高`,
              `計算：${area} ÷ ${h} = ${b} cm`
            ],
            en: [
              `Parallelogram Area = Base × Height`,
              `Reverse formula: Base = Area ÷ Height`,
              `Calculate: ${area} ÷ ${h} = ${b} cm`
            ]
          }
        };
      }
    }
  ];

  // Unified registration of dynamic math generators & templates
  const generatorEntries = Object.keys(generatorMap).map(function (unitKey) {
    const stageTag = (unitKey === 'fraction' || unitKey === 'decimal' || unitKey === 'approx' || unitKey === 'schoolTest1' || unitKey === 'schoolTest2') ? 's1' : 's2';
    return {
      id: 'p5:sem1:math:gen:' + unitKey,
      grade: 'p5',
      term: 'sem1',
      stage: stageTag,
      book: '5A',
      bookLabel: '小五上 (5A)',
      subject: 'math',
      unit: unitKey,
      lesson: unitKey,
      type: 'generator',
      diff: 'standard',
      generator: generatorMap[unitKey],
      params: { supportedDiffs: ['basic', 'standard', 'advanced'] }
    };
  });

  global.StudyData.registerPack({
    packId: 'p5_sem1_math_generators',
    subject: 'math',
    scope: 'term',
    grade: 'p5',
    term: 'sem1',
    stages: ['s1', 's2'],
    book: '5A',
    bookLabel: '小五上 (5A)',
    version: 1,
    questions: generatorEntries.concat(MATH_TEMPLATES),
    generators: generatorMap,
    reviewPools: reviewPools,
    config: {
      mathHelpers: { randInt: randInt, gcd: gcd }
    }
  });
})(window);

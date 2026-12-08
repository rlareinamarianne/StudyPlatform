// StudyPlatform Data Module: p5 / sem1 / gs -> window.STUDY_BANK.p5.sem1.gs

(function (global) {
  'use strict';
  if (!global.StudyData) return;

    const SVGS = {
      male_system: `
        <svg viewBox="0 0 420 230" width="400" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="420" height="230" rx="12" fill="#FFFDF8"/>
          <!-- 膀胱 -->
          <ellipse cx="205" cy="52" rx="42" ry="26" fill="#FCE8D5" stroke="#2A3535" stroke-width="2.2"/>
          <text x="205" y="56" text-anchor="middle" font-size="12" fill="#6D5C4D" font-weight="700">膀胱</text>
          <!-- 陰莖外形 -->
          <path d="M180,82 C160,115 152,155 158,185 C163,200 185,200 192,184 C196,162 200,130 212,102" fill="#F9DFC7" stroke="#2A3535" stroke-width="2.4"/>
          <!-- 包皮虛線提示 -->
          <path d="M156,174 C166,184 182,184 192,174" fill="none" stroke="#C84B4B" stroke-width="2" stroke-dasharray="4,3"/>
          <!-- 尿道 -->
          <path d="M198,78 C184,115 174,155 175,193" fill="none" stroke="#2B8A84" stroke-width="3.5"/>
          <!-- 陰囊 -->
          <path d="M210,126 C248,128 265,162 252,194 C240,214 205,212 198,188" fill="#F4D3B8" stroke="#2A3535" stroke-width="2.2"/>
          <!-- 睪丸 -->
          <ellipse cx="228" cy="172" rx="18" ry="23" fill="#E8A98C" stroke="#2A3535" stroke-width="2"/>
          <!-- 輸精管 -->
          <path d="M236,150 C258,120 264,76 235,58 C222,52 212,72 202,92" fill="none" stroke="#D96B27" stroke-width="3"/>
          <!-- 標註線 A~E -->
          <line x1="244" y1="172" x2="328" y2="172" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="342" cy="172" r="14" fill="#2B8A84"/><text x="342" y="177" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">A</text>
          <line x1="168" y1="145" x2="86" y2="145" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="72" cy="145" r="14" fill="#2B8A84"/><text x="72" y="150" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">B</text>
          <line x1="176" y1="118" x2="86" y2="104" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="72" cy="102" r="14" fill="#2B8A84"/><text x="72" y="107" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">C</text>
          <line x1="254" y1="88" x2="328" y2="88" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="342" cy="88" r="14" fill="#2B8A84"/><text x="342" y="93" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">D</text>
          <line x1="230" y1="205" x2="328" y2="210" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="342" cy="210" r="14" fill="#2B8A84"/><text x="342" y="215" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">E</text>
        </svg>`,

      female_system: `
        <svg viewBox="0 0 420 225" width="400" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="420" height="225" rx="12" fill="#FFFDF8"/>
          <!-- 輸卵管左右 -->
          <path d="M168,72 C132,52 102,60 94,88 C90,100 100,108 110,104" fill="none" stroke="#D97878" stroke-width="12" stroke-linecap="round"/>
          <path d="M252,72 C288,52 318,60 326,88 C330,100 320,108 310,104" fill="none" stroke="#D97878" stroke-width="12" stroke-linecap="round"/>
          <!-- 子宮 -->
          <path d="M162,64 C180,46 240,46 258,64 C264,96 244,132 232,146 L232,205 L188,205 L188,146 C176,132 156,96 162,64 Z" fill="#F2B6B6" stroke="#2A3535" stroke-width="2.4"/>
          <!-- 子宮腔 -->
          <path d="M180,76 C195,66 225,66 240,76 C236,104 224,126 210,136 C196,126 184,104 180,76 Z" fill="#FFF3F3" stroke="#C84B4B" stroke-width="1.8"/>
          <!-- 陰道通道線 -->
          <line x1="200" y1="146" x2="200" y2="204" stroke="#C84B4B" stroke-width="1.5" stroke-dasharray="4,3"/>
          <line x1="220" y1="146" x2="220" y2="204" stroke="#C84B4B" stroke-width="1.5" stroke-dasharray="4,3"/>
          <!-- 卵巢 -->
          <ellipse cx="122" cy="112" rx="22" ry="14" fill="#F7CE76" stroke="#2A3535" stroke-width="2"/>
          <ellipse cx="298" cy="112" rx="22" ry="14" fill="#F7CE76" stroke="#2A3535" stroke-width="2"/>
          <!-- 標註 A~D -->
          <line x1="115" y1="62" x2="62" y2="48" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="48" cy="48" r="14" fill="#2B8A84"/><text x="48" y="53" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">A</text>
          <line x1="242" y1="86" x2="352" y2="66" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="368" cy="66" r="14" fill="#2B8A84"/><text x="368" y="71" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">B</text>
          <line x1="100" y1="116" x2="62" y2="128" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="48" cy="128" r="14" fill="#2B8A84"/><text x="48" y="133" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">C</text>
          <line x1="226" y1="178" x2="352" y2="178" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="368" cy="178" r="14" fill="#2B8A84"/><text x="368" y="183" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">D</text>
        </svg>`,

      landforms: `
        <svg viewBox="0 0 500 130" width="490" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(5,10)">
            <rect width="90" height="82" rx="10" fill="#F2F8F5" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M6,62 Q22,22 36,62 Q48,72 60,62 Q74,22 84,62 L84,78 L6,78 Z" fill="#A6C89B" stroke="#2A3535" stroke-width="1.8"/>
            <text x="45" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">A. 盆地</text>
          </g>
          <g transform="translate(105,10)">
            <rect width="90" height="82" rx="10" fill="#F2F8F5" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M6,74 L26,20 L44,54 L62,16 L84,74 Z" fill="#8FB886" stroke="#2A3535" stroke-width="1.8"/>
            <text x="45" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">B. 山地</text>
          </g>
          <g transform="translate(205,10)">
            <rect width="90" height="82" rx="10" fill="#F2F8F5" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M6,56 L84,56 L84,78 L6,78 Z" fill="#C7DF9B" stroke="#2A3535" stroke-width="1.8"/>
            <line x1="20" y1="64" x2="72" y2="64" stroke="#5F8D4E" stroke-width="1.5"/>
            <line x1="14" y1="71" x2="78" y2="71" stroke="#5F8D4E" stroke-width="1.5"/>
            <text x="45" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">C. 平原</text>
          </g>
          <g transform="translate(305,10)">
            <rect width="90" height="82" rx="10" fill="#F2F8F5" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M6,74 L20,30 L72,30 L84,74 Z" fill="#D4BA88" stroke="#2A3535" stroke-width="1.8"/>
            <text x="45" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">D. 高原</text>
          </g>
          <g transform="translate(405,10)">
            <rect width="90" height="82" rx="10" fill="#FFF9EC" stroke="#DDD4C3" stroke-width="2"/>
            <circle cx="68" cy="22" r="9" fill="#F2A93B"/>
            <path d="M6,64 Q28,44 50,60 Q68,70 84,54 L84,78 L6,78 Z" fill="#ECC97E" stroke="#2A3535" stroke-width="1.8"/>
            <text x="45" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">E. 沙漠</text>
          </g>
        </svg>`,

      earth_layers: `
        <svg viewBox="0 0 420 220" width="390" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" rx="12" fill="#FFFDF8"/>
          <circle cx="170" cy="110" r="92" fill="#5D4037" stroke="#2A3535" stroke-width="2.5"/>
          <circle cx="170" cy="110" r="82" fill="#E07A3F"/>
          <circle cx="170" cy="110" r="46" fill="#F4B942"/>
          <circle cx="170" cy="110" r="24" fill="#FFF1A8" stroke="#D96B27" stroke-width="1.5"/>
          <!-- 標註 A, B, C, D -->
          <line x1="230" y1="42" x2="310" y2="42" stroke="#2A3535" stroke-width="1.8"/>
          <circle cx="326" cy="42" r="14" fill="#2B8A84"/><text x="326" y="47" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">A</text>
          <text x="348" y="47" font-size="12" fill="#5F6F6E" font-weight="700">最外薄層</text>

          <line x1="234" y1="88" x2="310" y2="88" stroke="#2A3535" stroke-width="1.8"/>
          <circle cx="326" cy="88" r="14" fill="#2B8A84"/><text x="326" y="93" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">B</text>
          <text x="348" y="93" font-size="12" fill="#5F6F6E" font-weight="700">中間厚層</text>

          <line x1="205" y1="130" x2="310" y2="136" stroke="#2A3535" stroke-width="1.8"/>
          <circle cx="326" cy="136" r="14" fill="#2B8A84"/><text x="326" y="141" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">C</text>
          <text x="348" y="141" font-size="12" fill="#5F6F6E" font-weight="700">液態外層</text>

          <line x1="184" y1="115" x2="310" y2="182" stroke="#2A3535" stroke-width="1.8"/>
          <circle cx="326" cy="182" r="14" fill="#2B8A84"/><text x="326" y="187" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">D</text>
          <text x="348" y="187" font-size="12" fill="#5F6F6E" font-weight="700">固態中心</text>
        </svg>`,

      volcano: `
        <svg viewBox="0 0 430 220" width="400" xmlns="http://www.w3.org/2000/svg">
          <rect width="430" height="220" rx="12" fill="#FFFDF8"/>
          <!-- 火山雲 -->
          <path d="M175,40 C165,24 190,14 205,22 C222,12 248,24 238,42 C250,52 232,64 212,56 C192,64 166,54 175,40 Z" fill="#D5D8DC" stroke="#7F8C8D" stroke-width="1.5"/>
          <!-- 主體山錐 -->
          <path d="M60,196 L186,62 L226,62 L352,196 Z" fill="#A67C52" stroke="#2A3535" stroke-width="2.2"/>
          <!-- 寄生錐 -->
          <path d="M276,142 L302,118 L314,118 L342,162 Z" fill="#8E6743" stroke="#2A3535" stroke-width="1.8"/>
          <!-- 岩漿庫與火山通道 -->
          <ellipse cx="206" cy="196" rx="68" ry="18" fill="#E74C3C"/>
          <path d="M196,192 L198,62 L214,62 L216,192 Z" fill="#E74C3C"/>
          <path d="M214,142 L304,118 L310,122 L214,152 Z" fill="#E74C3C"/>
          <!-- 標註 A~D -->
          <line x1="206" y1="62" x2="96" y2="52" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="80" cy="52" r="14" fill="#2B8A84"/><text x="80" y="57" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">A</text>
          <line x1="198" y1="126" x2="96" y2="126" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="80" cy="126" r="14" fill="#2B8A84"/><text x="80" y="131" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">B</text>
          <line x1="145" y1="158" x2="96" y2="174" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="80" cy="174" r="14" fill="#2B8A84"/><text x="80" y="179" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">C</text>
          <line x1="308" y1="118" x2="368" y2="96" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="384" cy="96" r="14" fill="#2B8A84"/><text x="384" y="101" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">D</text>
        </svg>`,

      china_stairs: `
        <svg viewBox="0 0 440 165" width="420" xmlns="http://www.w3.org/2000/svg">
          <rect width="440" height="165" rx="12" fill="#FFFDF8"/>
          <path d="M22,140 L22,36 L142,36 L154,78 L272,78 L286,114 L372,114 L384,140 Z" fill="#D4BA88" stroke="#2A3535" stroke-width="2.2"/>
          <rect x="372" y="122" width="52" height="18" fill="#7CC4E0"/>
          <text x="82" y="28" text-anchor="middle" font-size="13" font-weight="900" fill="#1F6B66">第一級階梯</text>
          <text x="82" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#2A3535">青藏高原 (4000m+)</text>
          <text x="214" y="70" text-anchor="middle" font-size="13" font-weight="900" fill="#1F6B66">第二級階梯</text>
          <text x="214" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#2A3535">黃土高原等</text>
          <text x="330" y="106" text-anchor="middle" font-size="13" font-weight="900" fill="#1F6B66">第三級階梯</text>
          <text x="330" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#2A3535">華北平原</text>
          <text x="398" y="135" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">太平洋</text>
          <text x="36" y="156" font-size="12" font-weight="800" fill="#5F6F6E">← 西（高）</text>
          <text x="348" y="156" font-size="12" font-weight="800" fill="#5F6F6E">東（低）→</text>
        </svg>`,

      city_landmarks: `
        <svg viewBox="0 0 480 126" width="470" xmlns="http://www.w3.org/2000/svg">
          <!-- A. 北京天壇 -->
          <g transform="translate(6,8)">
            <rect width="108" height="86" rx="10" fill="#F6FBF9" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M22,74 L86,74 M28,66 L80,66 M34,54 L74,54" stroke="#2A3535" stroke-width="2"/>
            <path d="M32,54 L54,36 L76,54 Z" fill="#4E8FA8" stroke="#2A3535" stroke-width="1.8"/>
            <path d="M38,40 L54,24 L70,40 Z" fill="#4E8FA8" stroke="#2A3535" stroke-width="1.8"/>
            <path d="M44,28 L54,14 L64,28 Z" fill="#4E8FA8" stroke="#2A3535" stroke-width="1.8"/>
            <rect x="42" y="54" width="24" height="12" fill="#D96B52" stroke="#2A3535" stroke-width="1.6"/>
            <text x="54" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">A. 北京（天壇）</text>
          </g>
          <!-- B. 香港金紫荊 -->
          <g transform="translate(126,8)">
            <rect width="108" height="86" rx="10" fill="#F6FBF9" stroke="#DDD4C3" stroke-width="2"/>
            <rect x="34" y="62" width="40" height="14" rx="3" fill="#8C7B6B" stroke="#2A3535" stroke-width="1.8"/>
            <path d="M54,62 C40,50 32,36 44,26 C50,36 54,40 54,20 C58,40 62,36 68,26 C76,38 68,50 54,62 Z" fill="#F2B84B" stroke="#2A3535" stroke-width="1.8"/>
            <text x="54" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">B. 香港（紫荊）</text>
          </g>
          <!-- C. 上海東方明珠 -->
          <g transform="translate(246,8)">
            <rect width="108" height="86" rx="10" fill="#F6FBF9" stroke="#DDD4C3" stroke-width="2"/>
            <line x1="54" y1="12" x2="54" y2="74" stroke="#2A3535" stroke-width="3"/>
            <line x1="54" y1="54" x2="36" y2="76" stroke="#2A3535" stroke-width="2.2"/>
            <line x1="54" y1="54" x2="72" y2="76" stroke="#2A3535" stroke-width="2.2"/>
            <circle cx="54" cy="28" r="7" fill="#E67E8A" stroke="#2A3535" stroke-width="1.8"/>
            <circle cx="54" cy="52" r="10" fill="#E67E8A" stroke="#2A3535" stroke-width="1.8"/>
            <text x="54" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">C. 上海（明珠）</text>
          </g>
          <!-- D. 澳門大三巴 -->
          <g transform="translate(366,8)">
            <rect width="108" height="86" rx="10" fill="#F6FBF9" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M26,76 L26,38 L38,38 L38,26 L54,14 L70,26 L70,38 L82,38 L82,76 Z" fill="#E6D7BE" stroke="#2A3535" stroke-width="2"/>
            <path d="M47,76 L47,58 A7,7 0 0 1 61,58 L61,76" fill="#7D6B5D" stroke="#2A3535" stroke-width="1.5"/>
            <rect x="33" y="46" width="8" height="10" fill="#fff" stroke="#2A3535" stroke-width="1.4"/>
            <rect x="67" y="46" width="8" height="10" fill="#fff" stroke="#2A3535" stroke-width="1.4"/>
            <text x="54" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">D. 澳門（大三巴）</text>
          </g>
        </svg>`,

      china_seas: `
        <svg viewBox="0 0 420 235" width="400" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="235" rx="12" fill="#E3F2FA"/>
          <!-- 中國東部海岸簡圖 -->
          <path d="M18,16 L245,16 L236,42 L200,52 L212,68 L244,72 L226,102 L252,126 L230,164 L182,190 L132,192 L116,220 L18,220 Z" fill="#F3E5C0" stroke="#2A3535" stroke-width="2.2"/>
          <!-- 台灣島與海南島 -->
          <ellipse cx="262" cy="166" rx="8" ry="20" transform="rotate(14 262 166)" fill="#F3E5C0" stroke="#2A3535" stroke-width="1.8"/>
          <text x="278" y="170" font-size="11" font-weight="800" fill="#5F6F6E">台灣島</text>
          <ellipse cx="164" cy="212" rx="12" ry="8" fill="#F3E5C0" stroke="#2A3535" stroke-width="1.8"/>
          <text x="128" y="216" font-size="11" font-weight="800" fill="#5F6F6E">海南島</text>
          <!-- 澳門紅點 -->
          <circle cx="192" cy="186" r="4.5" fill="#C84B4B"/>
          <text x="148" y="182" font-size="11" font-weight="900" fill="#C84B4B">澳門★</text>
          <text x="86" y="110" font-size="16" font-weight="900" fill="#8C7355">中國大陸</text>
          <!-- 四大海域標註 A~D -->
          <circle cx="222" cy="52" r="14" fill="#2B8A84"/><text x="222" y="57" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">A</text>
          <circle cx="272" cy="88" r="14" fill="#2B8A84"/><text x="272" y="93" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">B</text>
          <circle cx="294" cy="136" r="14" fill="#2B8A84"/><text x="294" y="141" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">C</text>
          <circle cx="236" cy="208" r="14" fill="#2B8A84"/><text x="236" y="213" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">D</text>
          <text x="352" y="118" font-size="13" font-weight="800" fill="#2B6B8A">太平洋</text>
          <text x="380" y="34" font-size="12" font-weight="900" fill="#2A3535">北 ↑</text>
        </svg>`
    };

  global.StudyData.registerPack({
    packId: 'p5_sem1_gs_svgs',
    subject: 'gs',
    scope: 'term',
    grade: 'p5',
    term: 'sem1',
    stages: ['s1', 's2'],
    book: '5A',
    version: 1,
    svgs: SVGS
  });
})(window);

(function (global) {
  'use strict';
  if (!global.StudyData) return;

    const NOTES_DATA = {
      u1: `
        <h4>課題 1：青春期的生理變化</h4>
        <ul>
          <li>約 10 歲開始（女生一般較早）。<strong>男第二性徵</strong>：喉結、鬍子、變聲低沉、陰莖陰囊變大、肌肉結實；<strong>女第二性徵</strong>：胸部發育、臀部渾圓；<strong>共同</strong>：身高體重急增、長腋毛陰毛。</li>
          <li><strong>女性</strong>：卵巢（排卵，每月約 1 顆）、輸卵管（受精處）、子宮（子宮內膜<strong>增厚</strong>迎接受精卵；未受精則剝落成月經，約 3–7 日）、陰道。</li>
          <li><strong>男性</strong>：睪丸（製造精子）、陰囊（調節溫度）、輸精管、陰莖（含包皮需清潔）、尿道；睡覺時排出過多精子稱<strong>夢遺</strong>。</li>
          <li><strong>受孕與分娩</strong>：輸卵管受精 → 子宮內膜<strong>著床</strong> → 經<strong>臍帶</strong>吸收營養，孕期約 <strong>40 周</strong>，性別由爸爸精子決定。</li>
        </ul>
        <h4>課題 2：青春期的身心健康</h4>
        <ul>
          <li>影響發育：先天不可控＝<strong>遺傳</strong>；後天可控＝飲食、運動、休息。</li>
          <li>少吃<strong>刺激性</strong>食物、保持清潔可防<strong>暗瘡</strong>與<strong>體臭</strong>；欣賞獨一無二的自己。</li>
          <li>運動標準：每週最少 <strong>3 次</strong>，每次最少 <strong>20 分鐘</strong>。</li>
        </ul>
        <h4>課題 3：兩性相處</h4>
        <ul>
          <li>破除性別刻板印象；<code>性經驗 ≠ 成熟</code>、<code>相愛 ≠ 性行為</code>。</li>
          <li>澳門《刑法典》保護未成年人（未滿 14 歲 1–8 年徒刑；14–16 歲最高 4 年）。</li>
          <li>遠離危險：不單獨約見陌生網友、不與異性獨處一室、不飲酒、不深夜獨行。</li>
        </ul>`,
      u2: `
        <h4>課題 4：地球上的中國</h4>
        <ul>
          <li>位置：<strong>亞洲東部、東臨太平洋</strong>，形似雄雞；澳門位於中國東南部、<strong>珠江口西岸</strong>（2020 年面積 <strong>30.5 平方公里</strong>）。</li>
          <li>陸地面積：<strong>960 萬平方公里</strong>（世界第三，僅次俄羅斯、加拿大）；<strong>56 個民族</strong>以<strong>漢族</strong>為主體。</li>
          <li><strong style="color:#C84B4B;">⚠️ 時事更新</strong>：課本 2018 舊數據寫中國人口世界第一，但<strong>截至 2026 年，中國為世界第二大人口國</strong>（印度第一），考試請按最新事實作答！</li>
          <li><strong>14 個陸上鄰國</strong>（東有朝鮮、西有阿富汗等、北有俄羅斯、南有越南緬甸等）＋<strong>6 個隔海相望國家</strong>（韓、日、菲、汶、馬、印尼）。</li>
          <li>四至點：最北<strong>黑龍江省</strong>（漠河以北）、最南<strong>海南省</strong>（南沙群島）、最東黑瞎子島、最西帕米爾高原。</li>
        </ul>
        <h4>課題 5：中國的地理面貌</h4>
        <ul>
          <li>地勢：<strong>西高東低</strong>，呈三級階梯（第一級青藏高原 → 第二級黃土高原 → 第三級華北平原，平原適合耕作）。</li>
          <li>五大地形：平原（200m 以下平坦）、山地（陡峭起伏大）、盆地（四周高中間低）、高原（高而平緩）、丘陵。</li>
          <li>四大海域：<strong>渤海、黃海、東海、南海</strong>；主要河流：<strong>長江</strong>（6300km 第一長）、<strong>黃河</strong>（5500km 母親河）、<strong>珠江</strong>（澳門食水取自<strong>西江</strong>）；最大湖泊：<strong>青海湖</strong>。</li>
        </ul>
        <h4>課題 6：中國的行政區域</h4>
        <ul>
          <li><strong>34 個省級行政區</strong>：23 省、5 自治區（西藏、廣西、內蒙古、新疆、寧夏）、4 直轄市（北京、上海、天津、重慶）、2 特別行政區（香港、澳門）。</li>
          <li>常見簡稱：黑龍江（黑／哈爾濱）、北京（京）、上海（滬／東方明珠）、廣東（粵／廣州）、澳門（澳）。</li>
        </ul>`,
      u3: `
        <h4>課題 7：動物的分類</h4>
        <ul>
          <li><strong>脊椎動物</strong>（內骨骼）：魚類、哺乳類、鳥類、爬行類、兩棲類；<strong>無脊椎動物</strong>（外骨骼，如昆蟲、蜘蛛）。</li>
          <li><strong>易混陷阱</strong>：<strong>蝙蝠</strong>（胎生哺乳）＝哺乳類；<strong>鯨鯊／海馬</strong>＝魚類；<strong>企鵝</strong>＝鳥類；<strong>海龜</strong>＝爬行類；<strong>蜘蛛</strong>（8 隻腳）<strong>不是昆蟲</strong>（昆蟲 3 對足＝6 隻腳）。</li>
          <li><strong>兩棲類 vs 爬行類</strong>：兩棲類幼體用鰓、成體用肺與濕潤皮膚；爬行類體表有乾燥堅硬鱗片、完全用肺呼吸。</li>
        </ul>
        <h4>課題 8：動物的繁殖</h4>
        <ul>
          <li>求偶：獅子吼叫、蝴蝶跳舞、孔雀開屏、羚羊打鬥、雄蛙鳴囊發聲。</li>
          <li><strong>胎生</strong>（產仔少、存活率高，如哺乳類）vs <strong>卵生</strong>（產卵多、存活率低，如魚、鳥、昆蟲、爬行、兩棲）。</li>
          <li><strong>變態發育</strong>：蝴蝶（卵 → 幼蟲 → 蛹 → 成蟲）；青蛙（卵 → 蝌蚪 → <strong>先長後肢 → 再長前肢</strong> → 成蛙）。</li>
          <li>市售雞蛋多為<strong>非受精卵</strong>，故孵不出小雞。</li>
        </ul>`,
      u4: `
        <h4>課題 9：地表</h4>
        <ul>
          <li>海陸比例：<strong>海洋 71%、陸地 29%</strong>。</li>
          <li>五大陸地代表：亞馬遜平原、青藏高原、珠穆朗瑪峰、柴達木盆地（「聚寶盆」）、哈薩克丘陵。</li>
          <li>澳門地勢南高北低，山高<strong>不足 200 米</strong>，屬<strong>丘陵</strong>；路環南岸石景（龍爪角、駱駝石、竹灣等）應保護，反對塗鴉。</li>
        </ul>
        <h4>課題 10：地球內部的秘密</h4>
        <ul>
          <li>三圈層（類比溫泉蛋）：<strong>地殼</strong>（最薄固態）→ <strong>地幔</strong>（固態，上部軟流層為岩漿來源）→ <strong>地核</strong>（外核液態、內核固態）。</li>
          <li><strong>岩石圈</strong>＝地殼＋地幔頂部；全球六大板塊，澳門位於<strong>歐亞板塊</strong>；火山與地震多分佈於板塊交界（環太平洋火山地震帶）。</li>
        </ul>
        <h4>課題 11：自然災害</h4>
        <ul>
          <li>板塊運動：張裂（東非大裂谷）、碰撞（喜馬拉雅山、日本群島）、錯動（聖安德烈斯斷層）。</li>
          <li>火山三類：死火山（阿空加瓜山）、休眠火山（富士山）、活火山（維蘇威火山）；構造含火山口、火山通道、主錐、寄生錐。</li>
          <li>防震：躲堅固桌下、走樓梯（勿用升降機）、室外到空曠處；海嘯四大成因：海底地震、海底火山、山崩滑坡、隕石撞擊。</li>
        </ul>`
    };

    const UNIT_LABELS = {
      u1: '單元 1：人之初',
      u2: '單元 2：祖國面面觀',
      u3: '單元 3：生物的繁殖（二）',
      u4: '單元 4：地球秘密',
      stage1: '第一段大測模擬（單元 1–2）',
      stage2: '第二段大測模擬（單元 3–4）',
      all: '五上全冊綜合測驗',
      wrong: '🔥 錯題本專項攻克'
    };

    const TYPE_LABELS = {
      wordbank: '供詞填充',
      fill: '不供詞填充',
      classify: '分類題',
      diagram: 'SVG 填圖題',
      match: '連線配對題',
      tf_correct: '是非改錯題',
      mcq: '選擇題',
      short: '簡答題',
      img_judge: '看圖判斷題',
      img_order: '看圖排序題'
    };

    const MATCH_COLORS = ['#2B8A84', '#E08E45', '#6C5CE7', '#D63031', '#0984E3'];

  global.StudyData.registerPack({
    packId: 'p5_sem1_gs_notes',
    subject: 'gs',
    scope: 'term',
    grade: 'p5',
    term: 'sem1',
    stages: ['s1', 's2'],
    book: '5A',
    version: 1,
    notes: NOTES_DATA,
    unitLabels: UNIT_LABELS,
    typeLabels: TYPE_LABELS,
    config: { MATCH_COLORS: MATCH_COLORS }
  });
})(window);

(function (global) {
  'use strict';
  if (!global.StudyData) return;

    const QUESTIONS = [
      // -------------------- 單元 1：人之初（15 題） --------------------
      {
        id: 'u1_01', unit: 'u1', chapter: '課題 1–3', type: 'wordbank',
        prompt: '【供詞填充】請點選詞庫中的詞語填入空白處（共有 3 個干擾詞）：',
        sentence: '1. [0] 是由兒童逐漸發育，變為成人的一個必經階段。\n2. 進入青春期後，男孩子的聲線會變得 [1]。\n3. 少吃 [2] 的食物有助防止暗瘡惡化。\n4. 青少年遇到困難時，要以 [3] 的態度去處理。\n5. 青春期男女心理未成熟，較缺乏 [4] 能力，應先以學業為重。',
        answers: ['青春期', '低沉', '刺激性', '積極', '判斷'],
        pool: ['積極', '性格', '刺激性', '生理', '消極', '判斷', '青春期', '低沉'],
        explain: '完全對標學校小測一！青春期男生聲線低沉、少吃刺激性食物防暗瘡、遇困難採積極態度，且心理未成熟較缺判斷能力。'
      },
      {
        id: 'u1_02', unit: 'u1', chapter: '課題 1', type: 'wordbank',
        prompt: '【供詞填充】把正確的詞語填入受孕與胎兒發育的句子中：',
        sentence: '精子進入陰道後，會在 [0] 與卵子結合形成受精卵，受精卵移向子宮，並在子宮內膜 [1]，胎兒在子宮內發育約 [2] 周後誕生；運動則能強健體魄、減少 [3]。',
        answers: ['輸卵管', '著床', '四十', '壓力'],
        pool: ['輸卵管', '子宮', '著床', '十', '四十', '壓力'],
        explain: '受精位置在「輸卵管」（不是子宮），受精卵移至子宮內膜「著床」，孕期約「四十」周，適量運動能減少「壓力」。'
      },
      {
        id: 'u1_03', unit: 'u1', chapter: '課題 1', type: 'fill',
        prompt: '【不供詞填充】請填寫正確的精準詞語（注意不要用口語近義詞代替）：',
        items: [
          { before: '女生的卵巢約一個月會排出一顆卵子，同時子宮內膜會', after: '，準備迎接受精卵。', accept: ['增厚'], warnHint: '不要寫「變大」，課本標準字眼是「增厚」！' },
          { before: '男生睪丸製造精子達飽和時，常在睡覺時排出體外，稱為', after: '。', accept: ['夢遺'] }
        ],
        explain: '排卵期子宮內膜會「增厚」（常誤寫成「變大」而失分）；男性睡夢中排精屬正常生理現象，稱為「夢遺」。'
      },
      {
        id: 'u1_04', unit: 'u1', chapter: '課題 2', type: 'fill',
        prompt: '【不供詞填充】填寫影響青春期發育與自我接納的關鍵詞：',
        items: [
          { before: '', after: '是先天不可控因素，飲食、運動及休息則是後天因素。', accept: ['遺傳'] },
          { before: '每個人的外貌、身型都是獨一無二的，我們要懂得', after: '自己，不必與他人比較。', accept: ['欣賞'], warnHint: '注意字形，是「欣賞」而非「思想」！' }
        ],
        explain: '影響青春期發育的先天因素是「遺傳」；建立正面自我形象要懂得「欣賞」獨一無二的自己。'
      },
      {
        id: 'u1_05', unit: 'u1', chapter: '課題 1', type: 'classify',
        prompt: '【分類題】請分辨下列男／女性的生殖器官，點選器官後再點選對應分類籃：',
        buckets: ['女性生殖器官', '男性生殖器官'],
        items: [
          { text: '輸卵管', bucket: 0 },
          { text: '輸精管', bucket: 1 },
          { text: '陰莖', bucket: 1 },
          { text: '卵巢', bucket: 0 },
          { text: '包皮', bucket: 1 },
          { text: '子宮', bucket: 0 },
          { text: '睪丸', bucket: 1 }
        ],
        explain: '女性生殖器官：輸卵管、卵巢、子宮（及陰道）；男性生殖器官：輸精管、陰莖、包皮、睪丸（及陰囊、尿道）。作答時切勿漏掉「子宮」！'
      },
      {
        id: 'u1_06', unit: 'u1', chapter: '課題 1', type: 'classify',
        prompt: '【分類題】把以下青春期第二性徵歸類到正確的組別：',
        buckets: ['男生特有', '女生特有', '男女共同'],
        items: [
          { text: '長出喉結與鬍子', bucket: 0 },
          { text: '胸部發育隆起', bucket: 1 },
          { text: '身高體重急增', bucket: 2 },
          { text: '臀部變得渾圓', bucket: 1 },
          { text: '聲音變得低沉', bucket: 0 },
          { text: '長出腋毛與陰毛', bucket: 2 }
        ],
        explain: '身高體重明顯增加及長出腋毛、陰毛是男女共同的青春期變化；喉結／鬍子／變聲低沉屬男生，胸部發育／臀部渾圓屬女生。'
      },
      {
        id: 'u1_07', unit: 'u1', chapter: '課題 1', type: 'diagram',
        svgKey: 'male_system',
        prompt: '【填圖題】觀察男性生殖系統圖，為字母 A–E 選擇正確器官名稱：',
        subhint: '提示：注意區分整個主體「陰莖」與前端皮膚「包皮」！',
        options: ['睪丸', '陰莖', '尿道', '輸精管', '陰囊', '包皮'],
        labels: [
          { key: 'A', answer: '睪丸' },
          { key: 'B', answer: '陰莖' },
          { key: 'C', answer: '尿道' },
          { key: 'D', answer: '輸精管' },
          { key: 'E', answer: '陰囊' }
        ],
        explain: 'A 為製造精子的「睪丸」，B 指向整體器官為「陰莖」（非包皮），C 為內部管道「尿道」，D 為「輸精管」，E 為保護並調節溫度的「陰囊」。'
      },
      {
        id: 'u1_08', unit: 'u1', chapter: '課題 1', type: 'diagram',
        svgKey: 'female_system',
        prompt: '【填圖題】觀察女性生殖系統圖，為字母 A–D 選擇正確器官名稱：',
        subhint: '提示：注意區分整個器官「子宮」與內壁「子宮內膜」！',
        options: ['輸卵管', '子宮', '卵巢', '陰道', '子宮內膜'],
        labels: [
          { key: 'A', answer: '輸卵管' },
          { key: 'B', answer: '子宮' },
          { key: 'C', answer: '卵巢' },
          { key: 'D', answer: '陰道' }
        ],
        explain: 'A 為受精處「輸卵管」，B 指向梨形器官整體為「子宮」，C 為排卵處「卵巢」，D 為下方通道「陰道」。'
      },
      {
        id: 'u1_09', unit: 'u1', chapter: '課題 3', type: 'match',
        prompt: '【連線配對題】把兩性相處的情境與應採取的正確態度配對起來（右側有 1 個干擾項）：',
        left: [
          '當有異性朋友致電相約單獨約會時',
          '需要與異性單獨傾談時',
          '當男女雙方持有不同的意見時'
        ],
        right: [
          '要彼此尊重，認真聆聽，互補不足',
          '要保持適當的距離',
          '報警求助',
          '提議相約多些朋友一起活動，避免經常單獨相處'
        ],
        answerMap: [3, 1, 0],
        explain: '異性朋友約單獨約會時，可禮貌提議相約多些朋友一起活動（不是立刻報警求助）；單獨傾談應保持適當距離；意見不同則彼此尊重聆聽。'
      },
      {
        id: 'u1_10', unit: 'u1', chapter: '課題 1', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤，請選出錯處並改正：',
        statement: '青春期男性的臀部會變得渾圓。',
        isTrue: false,
        wrongWord: '男性',
        corrections: ['女性', '兒童', '嬰兒'],
        correctFix: '女性',
        explain: '錯誤！青春期「女性」的臀部會變得渾圓，男生則是肩膀變寬、肌肉結實。'
      },
      {
        id: 'u1_11', unit: 'u1', chapter: '課題 3', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤，請選出錯處並改正：',
        statement: '為了保護自己，我們不應該和陌生人搭訕。',
        isTrue: true,
        explain: '正確（✓）！不隨意與陌生人搭訕、不單獨見網友、不隨陌生人回家，都是保護自己的基本做法。'
      },
      {
        id: 'u1_12', unit: 'u1', chapter: '課題 2', type: 'mcq',
        prompt: '【看圖／情境判斷】以下哪一項「不是」青春期常見的心理特徵？',
        choices: [
          '容易對父母的叮嚀感到厭煩',
          '情緒變化很大、注重自我形象',
          '開始對異性產生興趣',
          '總是容易自滿、看不起同學的構思'
        ],
        answer: 3,
        explain: '青春期常見心理特徵包括情緒波動、重視外表、想獨立（對父母叮嚀感厭煩）、對異性有好感；「容易自滿」並不是青春期的必然心理特徵。'
      },
      {
        id: 'u1_13', unit: 'u1', chapter: '課題 2', type: 'mcq',
        prompt: '【單選題】要養成良好的運動習慣，課本建議每週最少運動多少次、每次最少多少分鐘？',
        choices: [
          '每週最少 1 次，每次最少 10 分鐘',
          '每週最少 3 次，每次最少 20 分鐘',
          '每週最少 5 次，每次最少 60 分鐘',
          '每月最少 3 次，每次最少 30 分鐘'
        ],
        answer: 1,
        explain: '課本明確指出良好運動習慣標準為「每週最少運動 3 次，每次最少 20 分鐘」。'
      },
      {
        id: 'u1_14', unit: 'u1', chapter: '課題 3', type: 'mcq',
        prompt: '【單選題】關於兩性相處與性觀念，以下哪項說法「正確」？',
        choices: [
          '有性經驗代表一個人已經長大成熟',
          '男女相愛就必須發生性行為來證明',
          '男生不應該喜歡手工或玩偶',
          '在澳門，與未滿 14 歲未成年人發生性行為屬嚴重罪行'
        ],
        answer: 3,
        explain: '性經驗≠成熟、相愛≠性行為、興趣不分性別；根據澳門《刑法典》第 166 條，侵犯未滿 14 歲未成年人可處 1 至 8 年徒刑。'
      },
      {
        id: 'u1_15', unit: 'u1', chapter: '課題 2', type: 'short',
        prompt: '【簡答題】青春期的男女生如果沒有保持良好衛生習慣，身體會容易出現哪兩種情況？',
        keywords: ['體臭', '暗瘡'],
        minMatch: 2,
        modelAnswer: '1. 體臭（汗液、油脂與細菌混和產生異味）\n2. 暗瘡（油脂分泌過多阻塞毛孔發炎）',
        explain: '這是大測簡答高頻必考題：沒注意個人清潔最容易出現「體臭」與「暗瘡」。'
      },
      {
        id: 'u1_16', unit: 'u1', chapter: '課題 1–2（精選擴充）', type: 'wordbank',
        prompt: '【供詞填充】選出合適的詞語填入空格（有 3 個干擾詞）：',
        sentence: '1. 長了暗瘡時，切勿用手 [0]，以免傷口發炎惡化。\n2. 胎兒在母體內通過 [1] 獲得氧氣和營養素。\n3. 青春期女性來月經，表示她已具有 [2] 能力。\n4. 青少年渴望得到 [3] 的認同，可多參與健康的 [4] 活動。',
        answers: ['擠壓', '臍帶', '生育', '朋輩', '群體'],
        pool: ['擠壓', '臍帶', '生育', '朋輩', '群體', '外膜', '老師', '輸精管'],
        explain: '切勿用手擠壓暗瘡；胎兒經「臍帶」吸收母體養分與氧氣；來月經代表具備生育能力；多參與健康群體活動有助建立良好朋輩關係。'
      },
      {
        id: 'u1_17', unit: 'u1', chapter: '課題 2（精選擴充）', type: 'match',
        prompt: '【情境配對題】以下青少年的說話分別反映了哪一種青春期心理變化？',
        left: [
          '小明：「這件衣服雖然穿得下，但已經不流行了。」',
          '小美對媽媽說：「我已經長大了，你不要再管我了！」',
          '小傑：「雖然我不喜歡打球，但還是跟他們一起去吧！」',
          '小玲：「近來常常想起小志，不知道他正在做甚麼呢？」'
        ],
        right: [
          '注重自我形象',
          '對異性產生興趣',
          '重視朋輩認同',
          '渴求獨立自主'
        ],
        answerMap: [0, 3, 2, 1],
        explain: '在意衣著流行＝注重自我形象；不想被父母管束＝渴求獨立自主；為了合群而遷就朋友＝重視朋輩認同；常想起異性同學＝對異性產生興趣。'
      },
      {
        id: 'u1_18', unit: 'u1', chapter: '課題 1–2（精選擴充）', type: 'match',
        prompt: '【連線配對題】把以下生理現象或器官功能與正確名稱配對（右側有 1 個干擾項）：',
        left: [
          '因汗液積聚在皮膚上，經細菌分解而產生異味',
          '精子和卵子結合，成為受精卵的地方',
          '胎兒在這裏發育，直到成熟後出生',
          '女性子宮內膜周期性脫落的生理現象'
        ],
        right: [
          '輸卵管',
          '月經',
          '輸精管',
          '子宮',
          '體臭'
        ],
        answerMap: [4, 0, 3, 1],
        explain: '體臭由汗液經細菌分解所致；輸卵管是受精處；子宮是胎兒發育場所；月經是子宮內膜周期性剝落。'
      },
      {
        id: 'u1_19', unit: 'u1', chapter: '課題 1（精選擴充）', type: 'fill',
        prompt: '【不供詞填充】填寫青春期生理變化的準確名詞：',
        items: [
          { before: '男性在夢遺現象中排出的白色濃稠液體稱為', after: '。', accept: ['精液'] },
          { before: '精子和卵子在母體內結合後，會成為', after: '。', accept: ['受精卵'] },
          { before: '女孩子來月經時，應選用合適的', after: '（或衛生棉條）並定時更換。', accept: ['衛生巾', '衞生巾', '衛生棉'] }
        ],
        explain: '夢遺排出的是「精液」；精卵結合形成「受精卵」；經期需使用「衛生巾」並保持清潔。'
      },
      {
        id: 'u1_20', unit: 'u1', chapter: '課題 1（精選擴充）', type: 'mcq',
        prompt: '【單選題】男性哪一個生殖器官負責製造精子並分泌男性荷爾蒙？',
        choices: ['尿道', '輸精管', '睪丸', '陰囊'],
        answer: 2,
        explain: '「睪丸」負責製造精子與分泌男性荷爾蒙；「陰囊」負責保護睪丸及調節溫度。'
      },
      {
        id: 'u1_21', unit: 'u1', chapter: '課題 2（精選擴充）', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤請改正：',
        statement: '臉上長了暗瘡時，應用手把暗瘡擠破，這樣傷口才會更快癒合。',
        isTrue: false,
        wrongWord: '用手把暗瘡擠破，這樣傷口才會更快癒合',
        corrections: ['切勿用手擠壓，以免細菌感染令傷口惡化', '用熱水不斷燙洗暗瘡', '多吃辛辣油炸食物'],
        correctFix: '切勿用手擠壓，以免細菌感染令傷口惡化',
        explain: '錯誤！手上帶有細菌，擠壓暗瘡容易造成發炎感染甚至留下疤痕。'
      },
      {
        id: 'u1_22', unit: 'u1', chapter: '課題 2–3（看圖判斷）', type: 'img_judge',
        prompt: '【看圖判斷題】以下哪些屬於青春期健康生活與自我保護的正確做法？（每圖選 ✓ 或 ✗）',
        cards: [
          {
            caption: '每週規律運動跑步',
            ok: true,
            svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="105" rx="10" fill="#EEF8F4"/><circle cx="88" cy="24" r="11" fill="#F9DFC7" stroke="#2A3535" stroke-width="2"/><path d="M88,35 L82,62 L62,84 M82,62 L106,80 M86,44 L66,54 M86,44 L108,38" stroke="#2B8A84" stroke-width="4" stroke-linecap="round" fill="none"/><line x1="20" y1="90" x2="160" y2="90" stroke="#8FB886" stroke-width="3"/></svg>`
          },
          {
            caption: '深夜單獨約見陌生網友',
            ok: false,
            svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="105" rx="10" fill="#2F3B4C"/><circle cx="148" cy="22" r="10" fill="#F4D03F"/><circle cx="58" cy="48" r="10" fill="#F9DFC7" stroke="#fff" stroke-width="1.5"/><path d="M46,88 C46,66 70,66 70,88" fill="#5DADE2"/><circle cx="118" cy="44" r="12" fill="#1C2833" stroke="#C84B4B" stroke-width="2"/><text x="118" y="49" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">?</text><path d="M100,88 C100,62 136,62 136,88" fill="#1C2833"/></svg>`
          },
          {
            caption: '均衡飲食、多吃蔬果',
            ok: true,
            svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="105" rx="10" fill="#FFF9EC"/><ellipse cx="90" cy="64" rx="54" ry="26" fill="#fff" stroke="#2A3535" stroke-width="2.2"/><circle cx="70" cy="60" r="12" fill="#E74C3C"/><circle cx="96" cy="54" r="13" fill="#52BE80"/><ellipse cx="114" cy="68" rx="14" ry="8" fill="#F4B942"/></svg>`
          },
          {
            caption: '用手大力擠壓暗瘡',
            ok: false,
            svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="105" rx="10" fill="#FCECEB"/><circle cx="90" cy="54" r="30" fill="#F9DFC7" stroke="#2A3535" stroke-width="2.2"/><circle cx="80" cy="48" r="3" fill="#2A3535"/><circle cx="100" cy="48" r="3" fill="#2A3535"/><circle cx="106" cy="62" r="5" fill="#C84B4B"/><path d="M132,74 L112,64" stroke="#C84B4B" stroke-width="4" stroke-linecap="round"/><text x="138" y="60" font-size="14" font-weight="900" fill="#C84B4B">擠!</text></svg>`
          }
        ],
        explain: '每週規律運動與均衡飲食有助青春期健康發育（✓）；深夜單獨見網友極度危險、用手擠暗瘡易感染留疤（✗）。'
      },
      {
        id: 'u1_23', unit: 'u1', chapter: '課題 1（看圖排序）', type: 'img_order',
        prompt: '【看圖排序題】按先後順序點擊以下 4 幅圖（1 → 4），排出「人類受孕與胎兒發育」的正確過程：',
        cards: [
          {
            order: 1,
            caption: '精子游至輸卵管包圍卵子',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#FFF7F0"/><circle cx="105" cy="48" r="22" fill="#F7CE76" stroke="#2A3535" stroke-width="2"/><circle cx="52" cy="34" r="4" fill="#2B8A84"/><path d="M48,34 Q36,30 28,36" stroke="#2B8A84" stroke-width="2" fill="none"/><circle cx="48" cy="50" r="4" fill="#2B8A84"/><path d="M44,50 Q32,48 24,52" stroke="#2B8A84" stroke-width="2" fill="none"/><circle cx="54" cy="66" r="4" fill="#2B8A84"/><path d="M50,66 Q38,68 30,64" stroke="#2B8A84" stroke-width="2" fill="none"/></svg>`
          },
          {
            order: 2,
            caption: '一條精子進入結合為受精卵',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#FFF7F0"/><circle cx="90" cy="48" r="24" fill="#F7CE76" stroke="#2A3535" stroke-width="2.2"/><circle cx="90" cy="48" r="10" fill="#E08E45"/><circle cx="72" cy="48" r="4.5" fill="#2B8A84"/><path d="M67,48 Q54,44 44,50" stroke="#2B8A84" stroke-width="2.2" fill="none"/></svg>`
          },
          {
            order: 3,
            caption: '受精卵移向子宮內膜著床',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#FFF3F3"/><path d="M24,78 Q90,56 156,78 L156,92 L24,92 Z" fill="#F2B6B6" stroke="#C84B4B" stroke-width="2"/><circle cx="90" cy="62" r="11" fill="#F7CE76" stroke="#2A3535" stroke-width="2"/><text x="90" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#C84B4B">↓ 子宮內膜著床</text></svg>`
          },
          {
            order: 4,
            caption: '胎兒經臍帶吸收營養發育',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#FFF3F3"/><ellipse cx="90" cy="48" rx="46" ry="36" fill="#FCE0E0" stroke="#C84B4B" stroke-width="2"/><circle cx="84" cy="36" r="12" fill="#F9DFC7" stroke="#2A3535" stroke-width="1.8"/><path d="M84,48 C72,56 78,72 96,68 C108,64 106,46 94,46" fill="#F9DFC7" stroke="#2A3535" stroke-width="1.8"/><path d="M100,56 Q120,56 130,44" stroke="#C84B4B" stroke-width="3" fill="none"/></svg>`
          }
        ],
        explain: '受孕與發育順序：1. 精子游至輸卵管包圍卵子 → 2. 一條精子進入形成受精卵 → 3. 受精卵在子宮內膜著床 → 4. 胎兒經臍帶吸收母體營養發育約 40 周。'
      },
      {
        id: 'u1_24', unit: 'u1', chapter: '課題 2（看圖判斷）', type: 'img_judge',
        prompt: '【看圖判斷題（還原大測第四大題！）】以下哪些是青春期常見的心理特徵？（每圖選 ✓ 或 ✗）',
        cards: [
          {
            caption: '情緒變化很大',
            ok: true,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#F3F7FB"/><circle cx="56" cy="52" r="22" fill="#FCE8B2" stroke="#2A3535" stroke-width="2"/><path d="M46,58 Q56,68 66,58" stroke="#2A3535" stroke-width="2.2" fill="none"/><circle cx="124" cy="52" r="22" fill="#D6EAF8" stroke="#2A3535" stroke-width="2"/><path d="M114,62 Q124,52 134,62" stroke="#2A3535" stroke-width="2.2" fill="none"/><text x="90" y="56" text-anchor="middle" font-size="16" font-weight="900" fill="#E08E45">⇄</text></svg>`
          },
          {
            caption: '注重自我形象（愛照鏡）',
            ok: true,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#FDF6EC"/><ellipse cx="116" cy="48" rx="22" ry="30" fill="#D4EEF7" stroke="#2B8A84" stroke-width="3"/><circle cx="62" cy="46" r="16" fill="#F9DFC7" stroke="#2A3535" stroke-width="2"/><circle cx="116" cy="46" r="12" fill="#F9DFC7" stroke="#2A3535" stroke-width="1.5"/></svg>`
          },
          {
            caption: '容易自滿（「我的構思最好」）',
            ok: false,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#FCECEB"/><circle cx="56" cy="60" r="18" fill="#F9DFC7" stroke="#2A3535" stroke-width="2"/><rect x="82" y="16" width="88" height="36" rx="8" fill="#fff" stroke="#C84B4B" stroke-width="2"/><text x="126" y="39" text-anchor="middle" font-size="11" font-weight="800" fill="#C84B4B">我的構思最好!</text></svg>`
          },
          {
            caption: '對異性產生好感與興趣',
            ok: true,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#FFF3F5"/><circle cx="54" cy="54" r="17" fill="#F9DFC7" stroke="#2A3535" stroke-width="2"/><circle cx="126" cy="54" r="17" fill="#F9DFC7" stroke="#2A3535" stroke-width="2"/><path d="M90,34 C84,24 72,30 78,40 L90,50 L102,40 C108,30 96,24 90,34 Z" fill="#E74C3C"/></svg>`
          }
        ],
        explain: '還原聖瑪大肋納第一段大測第四大題！情緒變化大、注重自我形象、對異性產生興趣均為青春期心理特徵（✓）；「容易自滿」並不是（✗）。'
      },

      // -------------------- 單元 2：祖國面面觀（17 題） --------------------
      {
        id: 'u2_01', unit: 'u2', chapter: '課題 4–6', type: 'wordbank',
        prompt: '【供詞填充】選取合適的答案填入橫線上（共有 2 個干擾詞）：',
        sentence: '1. 中國陸上鄰國共 14 個，東面有 [0]；西面有 [1] 等。\n2. 中國的地勢特點為 [2]。\n3. 成都大熊貓繁育研究基地位於中國的 [3] 省。',
        answers: ['朝鮮', '阿富汗', '西高東低', '四川'],
        pool: ['阿富汗', '老撾', '南高北低', '西高東低', '四川', '朝鮮'],
        explain: '還原小測二第一大題！注意「西高東低」要填完整四字，切勿只寫「西高」；成都大熊貓基地在「四川」省。'
      },
      {
        id: 'u2_02', unit: 'u2', chapter: '課題 4–6', type: 'wordbank',
        prompt: '【供詞填充】完成關於中國位置、海域、民族與地標的句子：',
        sentence: '1. 中國位於 [0] 東部，東臨 [1]。\n2. 中國沿海海域有 [2]、[3]、東海和南海。\n3. [4] 多聚居於新疆；[5] 多聚居於寧夏。\n4. 日月潭位於 [6]；東方明珠塔位於 [7]。',
        answers: ['亞洲', '太平洋', '渤海', '黃海', '維吾爾族', '回族', '台灣省', '上海市'],
        pool: ['台灣省', '黃海', '亞洲', '歐洲', '維吾爾族', '渤海', '上海市', '回族', '太平洋', '大西洋'],
        explain: '還原大測第六大題！注意四大海域由北至南為渤海、黃海、東海、南海；新疆為維吾爾族、寧夏為回族。'
      },
      {
        id: 'u2_03', unit: 'u2', chapter: '課題 4–5', type: 'fill',
        prompt: '【不供詞填充】填寫中國版圖與河流核心資料（⚠️ 特別留意數字單位！）：',
        items: [
          { before: '中國有', after: '平方公里的陸地面積，是全球第三大國家。', accept: ['960萬', '960万', '九百六十萬'], warnHint: '千萬別漏寫「萬」字！是「960萬」平方公里。' },
          { before: '中華民族是以', after: '族為主體的 56 個民族的統稱。', accept: ['漢', '汉'] },
          { before: '澳門位於珠江口', after: '岸，日常食水主要取自珠江支流「西江」。', accept: ['西'] }
        ],
        explain: '960 萬平方公里（漏「萬」必扣分！）、以「漢」族為主體、澳門位於珠江口「西」岸（香港在東岸）。'
      },
      {
        id: 'u2_04', unit: 'u2', chapter: '課題 6', type: 'classify',
        prompt: '【看圖／省區分類題】分辨以下 12 個地方屬於中國行政區域的哪個類別（還原大測第一大題！）：',
        buckets: ['省', '直轄市', '自治區', '特別行政區'],
        items: [
          { text: 'A. 廣東', bucket: 0 },
          { text: 'B. 西藏', bucket: 2 },
          { text: 'C. 陝西', bucket: 0 },
          { text: 'D. 澳門', bucket: 3 },
          { text: 'E. 上海', bucket: 1 },
          { text: 'F. 黑龍江', bucket: 0 },
          { text: 'G. 廣西', bucket: 2 },
          { text: 'H. 北京', bucket: 1 },
          { text: 'I. 香港', bucket: 3 },
          { text: 'J. 四川', bucket: 0 },
          { text: 'K. 內蒙古', bucket: 2 },
          { text: 'L. 福建', bucket: 0 }
        ],
        explain: '23 省（廣東、陝西、黑龍江、四川、福建等）、4 直轄市（北京、上海、天津、重慶）、5 自治區（西藏、廣西、內蒙古、新疆、寧夏）、2 特別行政區（香港、澳門）。'
      },
      {
        id: 'u2_05', unit: 'u2', chapter: '課題 5', type: 'match',
        svgKey: 'landforms',
        prompt: '【看圖配對分類】觀察上方五種自然環境，把描述與正確地形配對起來（還原小測二第四大題！）：',
        left: [
          '高度多在 200 米以下，土地平坦，適合耕種、居住',
          '地勢超過 3500 米高，山坡很陡，高低起伏很大',
          '被群山包圍、四周高而中間低的地形',
          '雨水很少，植物非常稀少，氣候非常乾燥'
        ],
        right: [
          'A. 盆地',
          'B. 山地',
          'C. 平原',
          'D. 高原',
          'E. 沙漠'
        ],
        answerMap: [2, 1, 0, 4],
        explain: '平坦低地＝平原（C）；山坡陡峭起伏大＝山地（B）；四周高中間低＝盆地（A）；乾燥少雨＝沙漠（E）。高原的特徵則是海拔高但頂部較平緩。'
      },
      {
        id: 'u2_06', unit: 'u2', chapter: '課題 4–5', type: 'match',
        prompt: '【連線配對題】把下列地理之最與對應的河流或省份配對起來：',
        left: [
          '中國最長的河流（約 6300 km）',
          '又稱為中華民族的「母親河」',
          '中國最北端（漠河以北）',
          '中國最南端（南沙群島）'
        ],
        right: [
          '黃河',
          '長江',
          '海南省',
          '黑龍江省'
        ],
        answerMap: [1, 0, 3, 2],
        explain: '長江是中國第一長河（世界第三）；黃河被譽為「母親河」；最北端在黑龍江省、最南端在海南省。'
      },
      {
        id: 'u2_07', unit: 'u2', chapter: '課題 6', type: 'match',
        prompt: '【連線配對題】把紙幣面額與背面印有的著名景點配對起來：',
        left: [
          '人民幣 1 元',
          '人民幣 5 元',
          '人民幣 50 元',
          '澳門幣 10 元'
        ],
        right: [
          '山東泰山',
          '西藏布達拉宮',
          '杭州西湖（三潭印月）',
          '澳門媽閣廟'
        ],
        answerMap: [2, 0, 1, 3],
        explain: '人民幣 1 元＝杭州西湖、5 元＝山東泰山、50 元＝西藏布達拉宮；澳門幣 10 元＝媽閣廟、20 元＝澳門國際機場。'
      },
      {
        id: 'u2_08', unit: 'u2', chapter: '課題 4', type: 'tf_correct',
        prompt: '【是非改錯題（⚠️ 時事重點）】判斷句子是否正確；若錯誤，請選出錯處並改正：',
        statement: '截至 2026 年，中國為世界第二大人口國。',
        isTrue: true,
        explain: '正確（✓）！雖然舊版課本引 2018 年數據寫中國第一，但近年印度人口已超越中國，故 2026 年中國為「世界第二大人口國」（大測實考真題！）。'
      },
      {
        id: 'u2_09', unit: 'u2', chapter: '課題 5', type: 'tf_correct',
        svgKey: 'china_stairs',
        prompt: '【是非改錯題】對照上方三級階梯圖，判斷句子是否正確；若錯誤請改正：',
        statement: '中國的第一級階梯中，有著廣闊的平原，適合耕作。',
        isTrue: false,
        wrongWord: '第一',
        corrections: ['第三', '第二', '第四'],
        correctFix: '第三',
        explain: '錯誤！第一級階梯是海拔 4000 米以上的青藏高原；廣闊平原（如華北平原、長江中下游平原）位於「第三」級階梯。'
      },
      {
        id: 'u2_10', unit: 'u2', chapter: '課題 6', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤，請選出錯處並改正：',
        statement: '黑龍江省的省會在哈爾濱市，簡稱為「哈」。',
        isTrue: false,
        wrongWord: '哈',
        corrections: ['黑', '龍', '江'],
        correctFix: '黑',
        explain: '錯誤！黑龍江省的省會是哈爾濱市，但省的簡稱是「黑」（不是「哈」）。'
      },
      {
        id: 'u2_11', unit: 'u2', chapter: '課題 5', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤，請選出錯處並改正：',
        statement: '中國面積最大的湖泊是鄱陽湖。',
        isTrue: false,
        wrongWord: '鄱陽湖',
        corrections: ['青海湖', '洞庭湖', '太湖'],
        correctFix: '青海湖',
        explain: '錯誤！中國最大的湖泊是「青海湖」（鹹水湖）；鄱陽湖則是中國最大的淡水湖。'
      },
      {
        id: 'u2_12', unit: 'u2', chapter: '課題 4', type: 'mcq',
        prompt: '【單選題（大測加分題同款）】以下哪個中國少數民族的人數最多？',
        choices: ['漢族', '回族', '壯族', '藏族'],
        answer: 2,
        explain: '漢族是主體民族而非少數民族；55 個少數民族中以「壯族」人數最多！'
      },
      {
        id: 'u2_13', unit: 'u2', chapter: '課題 4', type: 'mcq',
        prompt: '【單選題（大測加分題同款）】以下哪個行政區域內有著「最多不同種類」的少數民族？',
        choices: ['廣西', '雲南', '寧夏', '西藏'],
        answer: 1,
        explain: '「雲南省」有 25 個世居少數民族，是中國少數民族種類最多的省份（廣西則是壯族人口最多的自治區）。'
      },
      {
        id: 'u2_14', unit: 'u2', chapter: '課題 6', type: 'mcq',
        prompt: '【單選題（動手冊重點）】北回歸線自東向西穿過中國哪四個省區？',
        choices: [
          '台灣、福建、廣東、雲南',
          '台灣、廣東、廣西、雲南',
          '海南、廣東、廣西、貴州',
          '浙江、福建、廣東、廣西'
        ],
        answer: 1,
        explain: '北回歸線穿過中國的四個省區是：台灣、廣東、廣西、雲南（記法：台、粵、桂、雲）。'
      },
      {
        id: 'u2_15', unit: 'u2', chapter: '課題 4', type: 'mcq',
        prompt: '【單選題（動手冊重點）】中國陸上鄰國最多的是哪一個省級行政區？',
        choices: ['內蒙古自治區', '西藏自治區', '新疆維吾爾自治區', '雲南省'],
        answer: 2,
        explain: '新疆維吾爾自治區與 8 個國家接壤，是中國陸上鄰國最多的省級行政區。'
      },
      {
        id: 'u2_16', unit: 'u2', chapter: '課題 4', type: 'short',
        prompt: '【簡答題】請寫出「兩個」與中國隔海相望的國家：',
        keywords: ['日本', '韓國', '南韓', '菲律賓', '汶萊', '馬來西亞', '印尼', '印度尼西亞'],
        minMatch: 2,
        modelAnswer: '任選兩個：日本、韓國（南韓）、菲律賓、汶萊、馬來西亞、印度尼西亞（印尼）。',
        explain: '中國有 6 個隔海相望國家：韓、日、菲、汶、馬、印尼（注意不要寫成陸上鄰國如朝鮮、越南）。'
      },
      {
        id: 'u2_17', unit: 'u2', chapter: '課題 6', type: 'short',
        prompt: '【簡答題】請寫出「北京」或「廣東省」的簡稱、首府／省會，以及一個著名景點：',
        keywords: ['京', '粵', '廣州', '長城', '故宮', '天壇', '天安門', '鳥巢', '廣州塔', '白雲山'],
        minMatch: 2,
        modelAnswer: '例 1：北京市｜簡稱：京｜首都：北京｜景點：長城／故宮／天壇／鳥巢。\n例 2：廣東省｜簡稱：粵｜省會：廣州｜景點：廣州塔／丹霞山。',
        explain: '大測常考「自選一個行政區寫出全稱、簡稱、省會（首府）及一個景點」，建議熟記北京、廣東、澳門等代表例子！'
      },
      {
        id: 'u2_18', unit: 'u2', chapter: '課題 5（精選擴充）', type: 'wordbank',
        prompt: '【供詞填充】完成關於中國地勢與地形分佈的句子（有 2 個干擾詞）：',
        sentence: '中國的地勢分為 [0] 級階梯，整體 [1] 面高、[2] 面低；[3] 和山地主要集中在西部和中部，[4] 和丘陵則主要集中在東部。',
        answers: ['三', '西', '東', '高原', '平原'],
        pool: ['三', '四', '西', '東', '南', '高原', '平原'],
        explain: '中國地勢西高東低呈三級階梯：西部多高原山地，東部多平原丘陵，大江大河因而多向東流入太平洋。'
      },
      {
        id: 'u2_19', unit: 'u2', chapter: '課題 4（精選擴充）', type: 'match',
        prompt: '【連線配對題】把以下中國少數民族與其獨特的傳統文化特色配對起來：',
        left: [
          '蒙古族',
          '藏族',
          '傣族',
          '苗族'
        ],
        right: [
          '住吊腳樓、梯田農耕、蘆笙舞',
          '住蒙古包、那達慕大會（賽馬）、烤羊肉',
          '住竹樓、孔雀舞、潑水節',
          '住碉房、喝酥油茶、藏曆新年'
        ],
        answerMap: [1, 3, 2, 0],
        explain: '認識中華 56 個民族的多元文化：蒙古包（蒙古族）、酥油茶與碉房（藏族）、潑水節與孔雀舞（傣族）、吊腳樓與蘆笙舞（苗族）。'
      },
      {
        id: 'u2_20', unit: 'u2', chapter: '課題 5（精選擴充）', type: 'mcq',
        prompt: '【單選題】中國南部和東南部地勢平坦、氣候溫暖多雨，最適宜種植哪種主要糧食作物？',
        choices: ['水稻（南方人以米飯為主食）', '仙人掌', '耐寒旱的小麥（北方主食）', '只適宜畜牧業'],
        answer: 0,
        explain: '中國「南稻北麥」：南方溫暖多雨宜種水稻（主食米飯）；北方較乾燥寒冷宜種小麥（主食麵條、餃子）；西北高原宜畜牧業。'
      },
      {
        id: 'u2_21', unit: 'u2', chapter: '課題 5（精選擴充）', type: 'mcq',
        prompt: '【單選題】在中國高山與高原地區，海拔高度每上升 1000 米，氣溫大約會有甚麼變化？',
        choices: ['上升約 6 度', '下降約 6 度', '完全沒有變化', '下降約 30 度'],
        answer: 1,
        explain: '地勢高度會影響氣候：海拔每上升 1000 米，氣溫約下降 6℃，因此青藏高原終年氣溫較低。'
      },
      {
        id: 'u2_22', unit: 'u2', chapter: '課題 5（精選擴充）', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤請改正：',
        statement: '中國沿海地區受海洋潮濕氣流影響，因此降雨量比內陸地區少。',
        isTrue: false,
        wrongWord: '少',
        corrections: ['多', '相同', '完全沒有降雨'],
        correctFix: '多',
        explain: '錯誤！潮濕氣流由海洋吹向內陸時水分逐漸減少，因此沿海地區降雨量較「多」，內陸較乾燥少雨。'
      },
      {
        id: 'u2_23', unit: 'u2', chapter: '課題 4（精選擴充）', type: 'short',
        prompt: '【簡答題】隨著城市化發展，我們可以用甚麼方法保育中國少數民族的傳統文化？',
        keywords: ['尊重', '博物館', '旅遊', '宣傳', '教育', '學習', '保護'],
        minMatch: 2,
        modelAnswer: '1. 推廣民族文化旅遊，讓旅客體驗少數民族生活方式；\n2. 設立少數民族博物館保存珍貴藏品；\n3. 尊重、欣賞並學習各民族的傳統文化。',
        explain: '面對不同民族文化應抱持尊重與欣賞態度，並可透過文化旅遊、博物館及教育加以傳承保育。'
      },
      {
        id: 'u2_24', unit: 'u2', chapter: '課題 6（看圖分類）', type: 'classify',
        svgKey: 'city_landmarks',
        prompt: '【看圖分類題（還原小測二第二大題！）】觀察上方 4 幅地標圖，分辨哪些是「直轄市」、哪些是「特別行政區」：',
        buckets: ['直轄市', '特別行政區'],
        items: [
          { text: 'A. 北京', bucket: 0 },
          { text: 'B. 香港', bucket: 1 },
          { text: 'C. 上海', bucket: 0 },
          { text: 'D. 澳門', bucket: 1 }
        ],
        explain: '還原小測二原題！北京（天壇）與上海（東方明珠）是直轄市；香港（金紫荊）與澳門（大三巴）是特別行政區。'
      },
      {
        id: 'u2_25', unit: 'u2', chapter: '課題 5（看圖判斷）', type: 'img_judge',
        prompt: '【看圖判斷題（還原大測第四大題！）】以下哪些是「中國常見的自然環境」？（每圖選 ✓ 或 ✗）',
        cards: [
          {
            caption: '極地（冰原企鵝）',
            ok: false,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#E3F2FA"/><path d="M12,72 L46,32 L82,72 Z" fill="#fff" stroke="#5DADE2" stroke-width="2"/><ellipse cx="122" cy="64" rx="12" ry="18" fill="#2A3535"/><ellipse cx="122" cy="66" rx="7" ry="12" fill="#fff"/><rect x="0" y="78" width="180" height="22" fill="#AED6F1"/></svg>`
          },
          {
            caption: '盆地（群山環抱）',
            ok: true,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#F2F8F5"/><path d="M8,82 Q38,20 72,72 Q90,82 108,72 Q142,20 172,82 L172,94 L8,94 Z" fill="#A6C89B" stroke="#2A3535" stroke-width="2"/></svg>`
          },
          {
            caption: '山地（山峰陡峭）',
            ok: true,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#F2F8F5"/><path d="M10,88 L52,20 L86,62 L124,16 L170,88 Z" fill="#8FB886" stroke="#2A3535" stroke-width="2"/></svg>`
          },
          {
            caption: '平原（平坦開闊）',
            ok: true,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#F2F8F5"/><rect x="10" y="58" width="160" height="32" fill="#C7DF9B" stroke="#2A3535" stroke-width="2"/><line x1="26" y1="68" x2="154" y2="68" stroke="#5F8D4E" stroke-width="1.8"/><line x1="20" y1="79" x2="160" y2="79" stroke="#5F8D4E" stroke-width="1.8"/></svg>`
          }
        ],
        explain: '還原聖瑪大肋納第一段大測第四大題第 2 題！中國國土沒有極地（✗），但擁有盆地、山地、平原與高原（✓）。'
      },
      {
        id: 'u2_26', unit: 'u2', chapter: '課題 5（地圖填圖）', type: 'diagram',
        svgKey: 'china_seas',
        prompt: '【地圖填圖題】觀察中國東部沿海四大海域示意圖（由北至南），為 A–D 選擇正確海域名稱：',
        options: ['渤海', '黃海', '東海', '南海', '紅海'],
        labels: [
          { key: 'A', answer: '渤海' },
          { key: 'B', answer: '黃海' },
          { key: 'C', answer: '東海' },
          { key: 'D', answer: '南海' }
        ],
        explain: '記住口訣由北向南：「渤、黃、東、南」！澳門與海南島均瀕臨最南面的「南海」（D）。'
      },

      // -------------------- 單元 3：生物的繁殖（二）（14 題） --------------------
      {
        id: 'u3_01', unit: 'u3', chapter: '課題 7–8', type: 'wordbank',
        prompt: '【供詞填充】完成關於動物骨骼與繁殖方式的句子（有 2 個干擾詞）：',
        sentence: '1. 脊椎動物體內有 [0]，無脊椎動物多靠 [1] 支撐身體。\n2. 胎生動物產仔數量較少，但幼體 [2] 較高；卵生動物則相反。\n3. 蝴蝶和青蛙在成長過程中形態會劇烈改變，稱為 [3] 發育。',
        answers: ['內骨骼', '外骨骼', '存活率', '變態'],
        pool: ['內骨骼', '外骨骼', '存活率', '生長速度', '變態', '直接'],
        explain: '脊椎動物具內骨骼、無脊椎動物（如節肢動物）具外骨骼；胎生幼體在母體內受保護故存活率高；蝴蝶與青蛙屬變態發育。'
      },
      {
        id: 'u3_02', unit: 'u3', chapter: '課題 7–8', type: 'fill',
        prompt: '【不供詞填充】填寫動物分類與兩棲類呼吸的關鍵詞：',
        items: [
          { before: '昆蟲身體分頭、胸、腹三部分，有 1 對觸角和', after: '對足（共 6 隻腳）。', accept: ['3', '三'] },
          { before: '兩棲類幼體生活在水中用', after: '呼吸，成體用肺和濕潤的皮膚呼吸。', accept: ['鰓', '鳃'] },
          { before: '蝴蝶的完全變態四階段：卵 → 幼蟲 →', after: '→ 成蟲。', accept: ['蛹'] }
        ],
        explain: '昆蟲有 3 對足（6 隻腳）；兩棲類幼體用「鰓」呼吸；蝴蝶發育為卵 → 幼蟲 →「蛹」→ 成蟲。'
      },
      {
        id: 'u3_03', unit: 'u3', chapter: '課題 7', type: 'classify',
        prompt: '【分類題（高頻陷阱！）】把下列動物歸入正確類別，特別留心蝙蝠、企鵝與海馬！',
        buckets: ['魚類', '哺乳類', '鳥類', '爬行類'],
        items: [
          { text: '蝙蝠', bucket: 1 },
          { text: '企鵝', bucket: 2 },
          { text: '海馬', bucket: 0 },
          { text: '鱷魚', bucket: 3 },
          { text: '鯨鯊', bucket: 0 },
          { text: '海龜', bucket: 3 },
          { text: '乳牛', bucket: 1 },
          { text: '金剛鸚鵡', bucket: 2 }
        ],
        explain: '動手冊必考陷阱！蝙蝠會飛但屬「哺乳類」（胎生哺乳）；企鵝不會飛但有羽毛屬「鳥類」；海馬與鯨鯊用鰓呼吸屬「魚類」；海龜與鱷魚屬「爬行類」。'
      },
      {
        id: 'u3_04', unit: 'u3', chapter: '課題 8', type: 'classify',
        prompt: '【分類題】分辨以下動物屬於「胎生」還是「卵生」：',
        buckets: ['胎生動物', '卵生動物'],
        items: [
          { text: '海豚', bucket: 0 },
          { text: '青蛙', bucket: 1 },
          { text: '蝙蝠', bucket: 0 },
          { text: '鴨子', bucket: 1 },
          { text: '蝴蝶', bucket: 1 },
          { text: '獅子', bucket: 0 }
        ],
        explain: '哺乳類（海豚、蝙蝠、獅子）為胎生；兩棲類（青蛙）、鳥類（鴨子）、昆蟲（蝴蝶）為卵生。'
      },
      {
        id: 'u3_05', unit: 'u3', chapter: '課題 8', type: 'match',
        prompt: '【連線配對題】把各種動物與牠們代表性的「求偶行為」配對起來：',
        left: [
          '雄孔雀',
          '雄青蛙',
          '蝴蝶',
          '羚羊',
          '獅子'
        ],
        right: [
          '發出低沉吼叫吸引異性',
          '鼓動鳴囊發出叫聲',
          '展開亮麗尾羽展示體色',
          '在空中翩翩起舞',
          '互相打鬥爭奪配偶'
        ],
        answerMap: [2, 1, 3, 4, 0],
        explain: '孔雀展示體色、雄蛙鳴囊發聲、蝴蝶跳舞、羚羊打鬥、獅子吼叫，都是課本課題 8 的經典求偶例子。'
      },
      {
        id: 'u3_06', unit: 'u3', chapter: '課題 7', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤請改正：',
        statement: '蜘蛛有 3 對足，因此屬於昆蟲類。',
        isTrue: false,
        wrongWord: '3 對足，因此屬於昆蟲類',
        corrections: ['4 對足（8 隻腳），不屬於昆蟲類', '2 對足，屬於兩棲類', '5 對足，屬於魚類'],
        correctFix: '4 對足（8 隻腳），不屬於昆蟲類',
        explain: '動手冊必考題！昆蟲只有 3 對足（6 隻腳）且分頭胸腹；蜘蛛有 4 對足（8 隻腳），不屬於昆蟲！'
      },
      {
        id: 'u3_07', unit: 'u3', chapter: '課題 8', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤請改正：',
        statement: '青蛙變態發育時，蝌蚪會先長出前肢，再長出後肢，最後尾巴消失。',
        isTrue: false,
        wrongWord: '先長出前肢，再長出後肢',
        corrections: ['先長出後肢，再長出前肢', '同時長出四肢', '不會長出四肢'],
        correctFix: '先長出後肢，再長出前肢',
        explain: '錯誤！青蛙的成長順序是：卵 → 蝌蚪 → 先長出「後肢」→ 再長出「前肢」→ 尾巴萎縮成蛙。'
      },
      {
        id: 'u3_08', unit: 'u3', chapter: '課題 8', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤請改正：',
        statement: '在超級市場買回來的雞蛋，只要保溫就一定能孵出小雞。',
        isTrue: false,
        wrongWord: '一定能孵出小雞',
        corrections: ['多為非受精卵，無法孵出小雞', '必須放在雪櫃才能孵出', '會孵出鴨子'],
        correctFix: '多為非受精卵，無法孵出小雞',
        explain: '錯誤！動手冊課題 8 重點：市場買的雞蛋大多是未經公雞交配的「非受精卵」，無法孵出小雞（可用照燈法觀察是否受精）。'
      },
      {
        id: 'u3_09', unit: 'u3', chapter: '課題 7', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤請改正：',
        statement: '爬行類和兩棲類都屬於變溫動物，體溫會隨環境變化。',
        isTrue: true,
        explain: '正確（✓）！爬行類（如蜥蜴、海龜）和兩棲類（如青蛙、蠑螈）都是變溫動物。'
      },
      {
        id: 'u3_10', unit: 'u3', chapter: '課題 7', type: 'mcq',
        prompt: '【單選題】以下哪一項特徵能正確區分「爬行類」與「兩棲類」？',
        choices: [
          '爬行類用鰓呼吸，兩棲類用肺呼吸',
          '爬行類體表有乾燥堅硬的鱗片，兩棲類皮膚濕潤無鱗片',
          '爬行類都是胎生，兩棲類都是卵生',
          '爬行類有內骨骼，兩棲類沒有骨骼'
        ],
        answer: 1,
        explain: '爬行類體表覆蓋乾燥堅硬的鱗片（或甲）、完全用肺呼吸；兩棲類皮膚濕潤裸露無鱗片，幼體用鰓、成體用肺及皮膚輔助呼吸。'
      },
      {
        id: 'u3_11', unit: 'u3', chapter: '課題 7', type: 'mcq',
        prompt: '【單選題】以下哪一組動物「全部」屬於無脊椎動物？',
        choices: [
          '蜜蜂、螳螂、蚊子',
          '青蛙、蠑螈、蜥蜴',
          '海馬、小丑魚、鯨鯊',
          '蝙蝠、老鼠、企鵝'
        ],
        answer: 0,
        explain: '蜜蜂、螳螂、蚊子皆屬昆蟲（節肢動物），沒有脊椎；其餘選項分別為兩棲／爬行、魚類、哺乳／鳥類，均為脊椎動物。'
      },
      {
        id: 'u3_12', unit: 'u3', chapter: '課題 8', type: 'mcq',
        prompt: '【單選題（動手冊延伸）】以下哪種動物屬於「卵胎生」（受精卵留在母體內孵化後才產出）？',
        choices: ['大白鯊／蝮蛇', '青蛙／蠑螈', '金剛鸚鵡／鴨子', '乳牛／大熊貓'],
        answer: 0,
        explain: '動手冊課題 8 延伸知識：部分鯊魚與蝮蛇屬「卵胎生」；大西洋扁貝與藤壺則屬「雌雄同體」。'
      },
      {
        id: 'u3_13', unit: 'u3', chapter: '課題 8', type: 'mcq',
        prompt: '【單選題】人類胎兒在母體內正常發育約需多久才會出生？',
        choices: ['約 3 個月', '約 6 個月', '約 10 個月（40 周）', '約 18 個月'],
        answer: 2,
        explain: '俗稱「十月懷胎」，胎兒在母體子宮內發育約 40 周（約 10 個月）後分娩出生。'
      },
      {
        id: 'u3_14', unit: 'u3', chapter: '課題 8', type: 'short',
        prompt: '【簡答題（動手冊原題）】如果動物不能繁殖，會帶來甚麼嚴重後果？',
        keywords: ['絕種', '滅絕', '食物鏈', '生態'],
        minMatch: 2,
        modelAnswer: '該種動物會逐漸絕種（滅絕），並進一步破壞食物鏈與整個生態系統的平衡。',
        explain: '作答要包含兩層影響：① 該物種「絕種／滅絕」；② 破壞「食物鏈」與「生態系統」平衡。'
      },
      {
        id: 'u3_15', unit: 'u3', chapter: '課題 8（精選擴充）', type: 'wordbank',
        prompt: '【供詞填充】完成關於動物生命週期與繁殖的句子（有 2 個干擾詞）：',
        sentence: '1. 所有動物都會經歷 [0]、成長、年老和 [1] 的階段。\n2. 動物通過 [2] 後代，讓物種得以延續。\n3. 卵生動物的胚胎吸收 [3] 內的營養，經 [4] 後破殼而出。',
        answers: ['出生', '死亡', '繁殖', '卵', '孵化'],
        pool: ['出生', '發芽', '死亡', '繁殖', '卵', '孵化', '母乳'],
        explain: '「發芽」是植物階段而非動物階段；卵生動物胚胎吸收「卵」內營養，經「孵化」破卵而出。'
      },
      {
        id: 'u3_16', unit: 'u3', chapter: '課題 8（精選擴充）', type: 'classify',
        prompt: '【分類題（進階變態發育！）】分辨以下昆蟲在成長過程中「會結蛹」還是「不會結蛹」：',
        buckets: ['會結蛹（完全變態）', '不會結蛹（不完全變態）'],
        items: [
          { text: '蝴蝶', bucket: 0 },
          { text: '甲蟲', bucket: 0 },
          { text: '蒼蠅', bucket: 0 },
          { text: '蛾', bucket: 0 },
          { text: '蜻蜓', bucket: 1 },
          { text: '蟑螂', bucket: 1 }
        ],
        explain: '蝴蝶、蛾、甲蟲、蒼蠅（幼蟲叫蛆）屬於完全變態，都會結蛹；蜻蜓和蟑螂不會結蛹，幼蟲蛻皮直接長成成蟲！'
      },
      {
        id: 'u3_17', unit: 'u3', chapter: '課題 8（精選擴充）', type: 'classify',
        prompt: '【分類題】以下哪些動物在成長時身體「形態會有明顯改變」，哪些「沒有明顯改變」？',
        buckets: ['形態有明顯改變', '形態沒有明顯改變'],
        items: [
          { text: '蝴蝶', bucket: 0 },
          { text: '斑馬', bucket: 1 },
          { text: '蜜蜂', bucket: 0 },
          { text: '鹿', bucket: 1 },
          { text: '青蛙', bucket: 0 },
          { text: '蚊子', bucket: 0 },
          { text: '大熊貓', bucket: 1 }
        ],
        explain: '蝴蝶、蜜蜂、蚊子（昆蟲）及青蛙（兩棲類）成長時形態巨變；斑馬、鹿、大熊貓（哺乳類）主要是體型變大，形態變化不大。'
      },
      {
        id: 'u3_18', unit: 'u3', chapter: '課題 8（精選擴充）', type: 'match',
        prompt: '【連線配對題】把以下動物與牠們的繁殖特色配對起來：',
        left: [
          '大象',
          '青蛙',
          '海馬',
          '蛾'
        ],
        right: [
          '由雄性育兒囊負責生育',
          '胎兒在母體內發育，吃母乳長大',
          '受精卵孵出蝌蚪，先長後腳再長前腳',
          '幼蟲在變成成蟲前會先結成蛹'
        ],
        answerMap: [1, 2, 0, 3],
        explain: '海馬是自然界少見由「雄性」負責生育的卵生魚類；大象為胎生哺乳類；青蛙孵出蝌蚪；蛾會先結蛹。'
      },
      {
        id: 'u3_19', unit: 'u3', chapter: '課題 8（精選擴充）', type: 'mcq',
        prompt: '【單選題】觀察雞的受精卵內部構造，「蛋殼」和「蛋黃」分別有甚麼主要功用？',
        choices: [
          '蛋殼提供營養、蛋黃保護受精卵',
          '蛋殼保護受精卵、蛋黃提供營養給胚胎成長',
          '兩者都只用來提供熱力',
          '蛋黃是用來呼吸空氣的'
        ],
        answer: 1,
        explain: '堅硬的「蛋殼」負責保護內部的受精卵；「蛋黃」儲存豐富養分供胚胎成長所需。'
      },
      {
        id: 'u3_20', unit: 'u3', chapter: '課題 8（精選擴充）', type: 'mcq',
        prompt: '【單選題（拓展閱讀）】關於袋鼠（有袋目動物）的繁殖方式，以下哪項描述「正確」？',
        choices: [
          '袋鼠是卵生動物，把蛋放在育兒袋內孵化',
          '袋鼠是胎生動物，但沒有完整胎盤，幼兒出生後需爬進育兒袋吸食乳汁成長',
          '剛出生的小袋鼠眼睛已張開且四肢有力',
          '袋鼠由雄性負責育兒袋哺乳'
        ],
        answer: 1,
        explain: '袋鼠屬原始胎生哺乳類，因無完整胎盤故懷孕期很短（約 30 天），弱小早產幼兒會爬進媽媽育兒袋內吸食乳汁長大！'
      },
      {
        id: 'u3_21', unit: 'u3', chapter: '課題 8（看圖排序）', type: 'img_order',
        prompt: '【看圖排序題】按成長順序點擊以下 4 幅圖（1 → 4），排出「青蛙變態發育」的正確過程：',
        cards: [
          {
            order: 1,
            caption: '水中的受精卵團',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#E8F6F8"/><circle cx="74" cy="42" r="12" fill="#fff" stroke="#5DADE2" stroke-width="1.8"/><circle cx="74" cy="42" r="4" fill="#2A3535"/><circle cx="98" cy="38" r="12" fill="#fff" stroke="#5DADE2" stroke-width="1.8"/><circle cx="98" cy="38" r="4" fill="#2A3535"/><circle cx="86" cy="58" r="12" fill="#fff" stroke="#5DADE2" stroke-width="1.8"/><circle cx="86" cy="58" r="4" fill="#2A3535"/><circle cx="110" cy="56" r="12" fill="#fff" stroke="#5DADE2" stroke-width="1.8"/><circle cx="110" cy="56" r="4" fill="#2A3535"/></svg>`
          },
          {
            order: 2,
            caption: '剛孵化的無腳蝌蚪',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#E8F6F8"/><ellipse cx="68" cy="48" rx="20" ry="13" fill="#4E6E58" stroke="#2A3535" stroke-width="2"/><path d="M88,48 Q116,38 144,48 Q116,58 88,48 Z" fill="#6F9A7B" stroke="#2A3535" stroke-width="1.8"/><circle cx="58" cy="44" r="3" fill="#fff"/></svg>`
          },
          {
            order: 3,
            caption: '先長出後腳的蝌蚪',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#E8F6F8"/><ellipse cx="70" cy="46" rx="22" ry="14" fill="#52946B" stroke="#2A3535" stroke-width="2"/><path d="M92,46 Q120,40 146,46 Q120,54 92,46 Z" fill="#73B58B" stroke="#2A3535" stroke-width="1.8"/><path d="M84,58 L94,74 L104,74" stroke="#2A3535" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="58" cy="42" r="3" fill="#fff"/></svg>`
          },
          {
            order: 4,
            caption: '尾巴消失變成成蛙',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#EEF8F0"/><ellipse cx="90" cy="54" rx="28" ry="20" fill="#58B368" stroke="#2A3535" stroke-width="2"/><circle cx="76" cy="34" r="7" fill="#58B368" stroke="#2A3535" stroke-width="1.8"/><circle cx="104" cy="34" r="7" fill="#58B368" stroke="#2A3535" stroke-width="1.8"/><circle cx="76" cy="34" r="3" fill="#2A3535"/><circle cx="104" cy="34" r="3" fill="#2A3535"/><path d="M64,62 L48,76 L62,78 M116,62 L132,76 L118,78" stroke="#2A3535" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
          }
        ],
        explain: '青蛙變態發育順序：1. 卵 → 2. 無腳蝌蚪 → 3. 先長出後腳（再長前腳）→ 4. 尾巴消失變成成蛙。'
      },
      {
        id: 'u3_22', unit: 'u3', chapter: '課題 8（看圖排序）', type: 'img_order',
        prompt: '【看圖排序題】按成長順序點擊以下 4 幅圖（1 → 4），排出「蝴蝶完全變態」的正確過程：',
        cards: [
          {
            order: 1,
            caption: '葉片上的蝴蝶卵',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#F2F8EE"/><path d="M26,64 Q90,14 154,54 Q96,88 26,64 Z" fill="#82C07A" stroke="#2A3535" stroke-width="2"/><circle cx="76" cy="48" r="5" fill="#FFF1A8" stroke="#B87314" stroke-width="1.6"/><circle cx="94" cy="52" r="5" fill="#FFF1A8" stroke="#B87314" stroke-width="1.6"/><circle cx="110" cy="46" r="5" fill="#FFF1A8" stroke="#B87314" stroke-width="1.6"/></svg>`
          },
          {
            order: 2,
            caption: '吃葉子長大的幼蟲',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#F2F8EE"/><circle cx="52" cy="52" r="11" fill="#77B962" stroke="#2A3535" stroke-width="2"/><circle cx="70" cy="50" r="11" fill="#8CD175" stroke="#2A3535" stroke-width="2"/><circle cx="88" cy="52" r="11" fill="#77B962" stroke="#2A3535" stroke-width="2"/><circle cx="106" cy="50" r="11" fill="#8CD175" stroke="#2A3535" stroke-width="2"/><circle cx="124" cy="52" r="12" fill="#5E9E4A" stroke="#2A3535" stroke-width="2"/><circle cx="129" cy="49" r="2.5" fill="#2A3535"/></svg>`
          },
          {
            order: 3,
            caption: '掛在樹枝上的蛹',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#FAF5EA"/><line x1="20" y1="22" x2="160" y2="30" stroke="#7E5B3A" stroke-width="5" stroke-linecap="round"/><path d="M90,26 C74,40 74,72 90,82 C106,72 106,40 90,26 Z" fill="#C9A26B" stroke="#2A3535" stroke-width="2"/><line x1="80" y1="48" x2="100" y2="48" stroke="#7E5B3A" stroke-width="1.6"/><line x1="80" y1="60" x2="100" y2="60" stroke="#7E5B3A" stroke-width="1.6"/></svg>`
          },
          {
            order: 4,
            caption: '羽化展翅的成蟲蝴蝶',
            svg: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="96" rx="10" fill="#FFF9F0"/><ellipse cx="64" cy="40" rx="26" ry="18" fill="#F2A93B" stroke="#2A3535" stroke-width="2"/><ellipse cx="116" cy="40" rx="26" ry="18" fill="#F2A93B" stroke="#2A3535" stroke-width="2"/><ellipse cx="70" cy="64" rx="18" ry="14" fill="#E08E45" stroke="#2A3535" stroke-width="2"/><ellipse cx="110" cy="64" rx="18" ry="14" fill="#E08E45" stroke="#2A3535" stroke-width="2"/><rect x="86" y="28" width="8" height="44" rx="4" fill="#2A3535"/></svg>`
          }
        ],
        explain: '蝴蝶完全變態四階段：1. 卵 → 2. 幼蟲（毛毛蟲）→ 3. 蛹 → 4. 成蟲（蝴蝶）。'
      },

      // -------------------- 單元 4：地球秘密（14 題） --------------------
      {
        id: 'u4_01', unit: 'u4', chapter: '課題 9–10', type: 'wordbank',
        prompt: '【供詞填充】填入關於地球表面與板塊構造的正確詞語（有 2 個干擾詞）：',
        sentence: '1. 地球表面約 [0] 是海洋，[1] 是陸地。\n2. 地殼加上地幔頂部合稱為 [2]。\n3. 全球劃分為六大板塊，澳門位於 [3] 板塊。',
        answers: ['71%', '29%', '岩石圈', '歐亞'],
        pool: ['71%', '29%', '50%', '岩石圈', '軟流層', '歐亞'],
        explain: '海洋 71%、陸地 29%（俗稱七分海洋三分陸地）；地殼＋地幔頂部＝岩石圈；澳門位於歐亞板塊。'
      },
      {
        id: 'u4_02', unit: 'u4', chapter: '課題 9–11', type: 'fill',
        prompt: '【不供詞填充】填寫澳門地形與世界自然奇觀的關鍵資料：',
        items: [
          { before: '澳門地勢南高北低，山高不足', after: '米，在地形上屬於「丘陵」。', accept: ['200', '二百'] },
          { before: '中國的柴達木盆地礦產資源極為豐富，被譽為', after: '。', accept: ['聚寶盆', '聚宝盆'] }
        ],
        explain: '動手冊課題 9 重點：澳門的山最高也不足 200 米（疊石塘山約 170.6 米），故嚴格來說屬丘陵；柴達木盆地有「聚寶盆」之稱。'
      },
      {
        id: 'u4_03', unit: 'u4', chapter: '課題 10', type: 'diagram',
        svgKey: 'earth_layers',
        prompt: '【填圖題】地球內部可類比為一顆溫泉蛋，請為 A–D 選擇正確的圈層名稱：',
        options: ['地殼', '地幔', '外核（地核）', '內核（地核）', '大氣層'],
        labels: [
          { key: 'A', answer: '地殼' },
          { key: 'B', answer: '地幔' },
          { key: 'C', answer: '外核（地核）' },
          { key: 'D', answer: '內核（地核）' }
        ],
        explain: '由外到內：A 地殼（最薄固態，像蛋殼）→ B 地幔（固態，上部軟流層為岩漿來源，像蛋白）→ C 外核（液態）→ D 內核（固態中心，合稱地核，像蛋黃）。'
      },
      {
        id: 'u4_04', unit: 'u4', chapter: '課題 11', type: 'diagram',
        svgKey: 'volcano',
        prompt: '【填圖題】觀察火山剖面構造圖，為字母 A–D 選擇正確的構造名稱：',
        options: ['火山口', '火山通道', '主錐', '寄生錐', '斷層'],
        labels: [
          { key: 'A', answer: '火山口' },
          { key: 'B', answer: '火山通道' },
          { key: 'C', answer: '主錐' },
          { key: 'D', answer: '寄生錐' }
        ],
        explain: '火山由頂部的「火山口」（A）、中間輸送岩漿的「火山通道」（B）、主要山體「主錐」（C）及側面小分支「寄生錐」（D）組成。'
      },
      {
        id: 'u4_05', unit: 'u4', chapter: '課題 11', type: 'classify',
        prompt: '【分類題】把以下著名火山分門別類：',
        buckets: ['死火山', '休眠火山', '活火山'],
        items: [
          { text: '阿空加瓜山（南美洲）', bucket: 0 },
          { text: '富士山（日本）', bucket: 1 },
          { text: '維蘇威火山（義大利）', bucket: 2 }
        ],
        explain: '課本課題 11 三大代表：死火山＝阿空加瓜山（6959m）；休眠火山＝日本富士山；活火山＝曾掩埋龐貝古城的維蘇威火山。'
      },
      {
        id: 'u4_06', unit: 'u4', chapter: '課題 11', type: 'classify',
        prompt: '【分類題】把以下著名地貌歸類至對應的「板塊運動方式」：',
        buckets: ['板塊張裂', '板塊碰撞', '板塊錯動'],
        items: [
          { text: '東非大裂谷', bucket: 0 },
          { text: '喜馬拉雅山脈', bucket: 1 },
          { text: '日本群島', bucket: 1 },
          { text: '聖安德烈斯斷層', bucket: 2 }
        ],
        explain: '東非大裂谷由板塊張裂形成；喜馬拉雅山脈與日本群島由板塊碰撞擠壓形成；聖安德烈斯斷層由板塊水平錯動形成。'
      },
      {
        id: 'u4_07', unit: 'u4', chapter: '課題 9', type: 'match',
        prompt: '【連線配對題】把世界著名地標與其所屬的陸地地形配對起來：',
        left: [
          '亞馬遜平原',
          '青藏高原',
          '珠穆朗瑪峰',
          '哈薩克丘陵'
        ],
        right: [
          '世界最高峰（山地）',
          '世界最大平原',
          '世界最大丘陵',
          '世界最高高原（「世界屋脊」）'
        ],
        answerMap: [1, 3, 0, 2],
        explain: '亞馬遜平原（最大平原）、青藏高原（最高高原）、珠穆朗瑪峰（最高峰／山地）、哈薩克丘陵（最大丘陵）。'
      },
      {
        id: 'u4_08', unit: 'u4', chapter: '課題 10', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤請改正：',
        statement: '地核位於地球最中心，外核和內核全部都是固態的。',
        isTrue: false,
        wrongWord: '外核和內核全部都是固態的',
        corrections: ['外核是液態，內核是固態', '外核是固態，內核是液態', '全部都是氣態'],
        correctFix: '外核是液態，內核是固態',
        explain: '錯誤！地核分為「液態外核」與「固態內核」，並不是全部都為固態。'
      },
      {
        id: 'u4_09', unit: 'u4', chapter: '課題 11', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤請改正：',
        statement: '室內發生地震時，應立刻乘搭升降機迅速逃到地面。',
        isTrue: false,
        wrongWord: '乘搭升降機迅速逃到地面',
        corrections: ['先躲在堅固桌子下護頭，震動後走樓梯撤離', '站在玻璃窗旁觀望', '跳窗逃生'],
        correctFix: '先躲在堅固桌子下護頭，震動後走樓梯撤離',
        explain: '錯誤！地震可能造成停電或電梯故障受困，絕不可乘搭升降機！應先躲在堅固桌子下保護頭部，震動停止後使用樓梯撤離至空曠處。'
      },
      {
        id: 'u4_10', unit: 'u4', chapter: '課題 10', type: 'tf_correct',
        prompt: '【是非改錯題】判斷句子是否正確；若錯誤請改正：',
        statement: '全球的地震帶和火山大多分佈在板塊與板塊的交界地帶。',
        isTrue: true,
        explain: '正確（✓）！板塊交界處地殼運動活躍（例如環太平洋火山地震帶），因此火山和地震特別集中。'
      },
      {
        id: 'u4_11', unit: 'u4', chapter: '課題 11', type: 'mcq',
        prompt: '【單選題】以下哪一項「不是」引發海嘯的四大主要成因之一？',
        choices: ['海底地震', '海底火山爆發', '海底山崩／滑坡或隕石撞擊', '普通季節性微風'],
        answer: 3,
        explain: '海嘯四大成因為：海底地震（最常見，如 2004 年印度洋海嘯）、海底火山爆發、山崩／滑坡、隕石撞擊海洋。'
      },
      {
        id: 'u4_12', unit: 'u4', chapter: '課題 11', type: 'mcq',
        prompt: '【單選題】課本中模擬「火山爆發」的趣味實驗，使用了哪組安全家庭材料產生氣體泡沫？',
        choices: [
          '小蘇打粉 ＋ 白醋 ＋ 洗潔精',
          '食鹽 ＋ 清水 ＋ 沙子',
          '麵粉 ＋ 冰塊 ＋ 牛奶',
          '砂糖 ＋ 食用油 ＋ 醬油'
        ],
        answer: 0,
        explain: '小蘇打粉（碳酸氫鈉）遇白醋（酸）會產生大量二氧化碳氣體，加上洗潔精便形成逼真的火山泡沫噴發！'
      },
      {
        id: 'u4_13', unit: 'u4', chapter: '課題 9', type: 'mcq',
        prompt: '【單選題】澳門著名自然奇石景觀「龍爪角、黃金海岸駱駝石、竹灣」位於哪個區域？',
        choices: ['澳門半島北區', '氹仔中心區', '路環南岸', '港珠澳大橋人工島'],
        answer: 2,
        explain: '路環南岸石景路線包括：龍爪角 → 黃金海岸（駱駝石）→ 竹灣 → 蘆兜灣 → 鄉村馬路 → 譚公廟前地。'
      },
      {
        id: 'u4_14', unit: 'u4', chapter: '課題 9', type: 'short',
        prompt: '【簡答題（動手冊原題）】面對有人在路環石景塗鴉的行為，我們可以用哪些方式保育自然地質景觀？',
        keywords: ['反對', '塗鴉', '立法', '規管', '教育', '宣傳', '愛護'],
        minMatch: 2,
        modelAnswer: '1. 堅決反對在自然景點塗鴉或破壞岩石；\n2. 透過政府立法規管與巡查；\n3. 加強公眾與學校的環保保育教育宣傳。',
        explain: '動手冊課題 9 參考答案重點：反對景點塗鴉、政府「立法規管」、加強「教育」宣傳。'
      },
      {
        id: 'u4_15', unit: 'u4', chapter: '課題 10–11（精選擴充）', type: 'wordbank',
        prompt: '【供詞填充】填入關於地球構造與海嘯應變的正確詞語（有 2 個干擾詞）：',
        sentence: '1. 我們生活在地球最外層由岩石組成的 [0] 上。\n2. 地幔內溫度極高且會流動的 [1]，帶動大大小小的 [2] 移動。\n3. 當政府發出 [3] 警告時，我們應遠離岸邊，儘快往 [4] 暫避。',
        answers: ['地殼', '岩漿', '板塊', '海嘯', '高地'],
        pool: ['地殼', '地核', '岩漿', '板塊', '海嘯', '高地', '地下室'],
        explain: '我們在「地殼」生活；地幔「岩漿」流動帶動「板塊」移動；遇「海嘯」絕不可留在海邊或地下室，應立刻往「高地」撤離！'
      },
      {
        id: 'u4_16', unit: 'u4', chapter: '課題 11（精選擴充）', type: 'classify',
        prompt: '【分類題】分辨以下措施分別屬於「地震前」、「地震時」還是「地震後」的適當做法：',
        buckets: ['地震前（防災準備）', '地震時（緊急避險）', '地震後（災後救助）'],
        items: [
          { text: '利用地震儀監測地殼震動', bucket: 0 },
          { text: '躲在堅固的桌子底下護頭', bucket: 1 },
          { text: '呼籲人們捐款或捐助食水糧食', bucket: 2 },
          { text: '定期進行防震演習', bucket: 0 },
          { text: '遠離建築物跑到室外空曠處', bucket: 1 },
          { text: '加強建築物的抗震能力', bucket: 0 },
          { text: '替傷者治療並搭建臨時房屋', bucket: 2 }
        ],
        explain: '地震前重「監測、演習、抗震建築」；地震時重「躲堅固桌下、到空曠處、勿用電梯」；地震後重「醫療救助、糧水物資、臨時安置」。'
      },
      {
        id: 'u4_17', unit: 'u4', chapter: '課題 11（精選擴充）', type: 'classify',
        prompt: '【分類題】把以下自然災害對環境與人類造成的影響正確歸類：',
        buckets: ['地震造成的影響', '火山爆發造成的影響'],
        items: [
          { text: '房屋倒塌與道路斷裂', bucket: 0 },
          { text: '火山灰覆蓋房屋和農田', bucket: 1 },
          { text: '噴出的有毒氣體危害呼吸', bucket: 1 },
          { text: '地面出現裂痕與地陷', bucket: 0 },
          { text: '熾熱熔岩威脅周邊民居', bucket: 1 }
        ],
        explain: '地震主要造成地裂、地陷、建築倒塌與道路斷裂；火山爆發則帶來熔岩、火山灰覆蓋農田房屋及有害氣體。'
      },
      {
        id: 'u4_18', unit: 'u4', chapter: '課題 11（精選擴充）', type: 'match',
        prompt: '【連線配對題】把各項防災措施與它們所起的作用配對起來（右側有 1 個干擾項）：',
        left: [
          '使用先進儀器監測與預報災害',
          '定期進行防震與避難演習',
          '加強建築物的抗震穩固度',
          '定時檢查求生錦囊物品'
        ],
        right: [
          '提醒人們在災難發生前及早撤離',
          '確保在災難發生時懂得冷靜應對',
          '減低房屋倒塌與被瓦礫壓住的危險',
          '徹底阻止天災再次發生',
          '確保災時有食水、電筒、哨子等合用工具'
        ],
        answerMap: [0, 1, 2, 4],
        explain: '人類無法阻止天災發生（干擾項），但能透過「監測預報、防災演習、抗震建築、求生錦囊」大幅減少傷亡！'
      },
      {
        id: 'u4_19', unit: 'u4', chapter: '課題 11（精選擴充）', type: 'mcq',
        prompt: '【單選題】海底地震引發海嘯的正確先後過程是怎樣的？',
        choices: [
          '海上湧現巨浪 → 板塊移動 → 地幔岩漿流動 → 地殼震動',
          '地幔岩漿流動 → 板塊移動 → 海底地殼猛烈震動 → 海上湧現強大巨浪',
          '板塊移動 → 海上湧現巨浪 → 地幔岩漿流動 → 地殼震動',
          '天空暴雨 → 海水結冰 → 板塊移動 → 湧現巨浪'
        ],
        answer: 1,
        explain: '因果順序：地幔內熾熱岩漿流動 → 帶動板塊移動碰撞 → 海底地殼猛烈震動（海底地震）→ 海水劇烈升降湧現海嘯巨浪。'
      },
      {
        id: 'u4_20', unit: 'u4', chapter: '課題 11（精選擴充）', type: 'mcq',
        prompt: '【單選題】活躍的火山區有爆發風險，為甚麼仍有不少農民選擇定居在火山附近？',
        choices: [
          '因為火山附近終年結冰、氣候涼爽',
          '因為火山灰含有豐富的礦物養分，使土壤更肥沃，有助農作物生長',
          '因為火山爆發能阻止地震發生',
          '因為火山口可以直接取用淡水'
        ],
        answer: 1,
        explain: '火山灰富含礦物質，令周邊土壤非常肥沃有利耕作（另外也有地熱溫泉旅遊資源），因此仍有居民在火山附近定居。'
      },
      {
        id: 'u4_21', unit: 'u4', chapter: '課題 11（看圖判斷）', type: 'img_judge',
        prompt: '【看圖判斷題】發生地震時，以下哪些是正確的避險應對？（每圖選 ✓ 或 ✗）',
        cards: [
          {
            caption: '躲在堅固桌子下護頭',
            ok: true,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#EEF8F4"/><rect x="34" y="34" width="112" height="10" rx="3" fill="#B8834F" stroke="#2A3535" stroke-width="2"/><rect x="42" y="44" width="8" height="44" fill="#B8834F" stroke="#2A3535" stroke-width="2"/><rect x="130" y="44" width="8" height="44" fill="#B8834F" stroke="#2A3535" stroke-width="2"/><circle cx="90" cy="60" r="11" fill="#F9DFC7" stroke="#2A3535" stroke-width="2"/><path d="M74,84 C74,68 106,68 106,84" fill="#2B8A84"/></svg>`
          },
          {
            caption: '乘搭升降機迅速下樓',
            ok: false,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#FCECEB"/><rect x="50" y="16" width="80" height="72" rx="4" fill="#E5E7E9" stroke="#2A3535" stroke-width="2.2"/><line x1="90" y1="16" x2="90" y2="88" stroke="#2A3535" stroke-width="2"/><polygon points="146,38 154,50 138,50" fill="#C84B4B"/><polygon points="146,68 154,56 138,56" fill="#C84B4B"/><text x="90" y="58" text-anchor="middle" font-size="13" font-weight="900" fill="#C84B4B">電梯</text></svg>`
          },
          {
            caption: '震動後到室外空曠處',
            ok: true,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#E8F6F8"/><rect x="0" y="68" width="180" height="32" fill="#A6C89B"/><circle cx="78" cy="48" r="8" fill="#F9DFC7" stroke="#2A3535" stroke-width="1.8"/><line x1="78" y1="56" x2="78" y2="74" stroke="#2B8A84" stroke-width="4"/><circle cx="106" cy="48" r="8" fill="#F9DFC7" stroke="#2A3535" stroke-width="1.8"/><line x1="106" y1="56" x2="106" y2="74" stroke="#E08E45" stroke-width="4"/><text x="90" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#2E8B57">室外空曠操場</text></svg>`
          },
          {
            caption: '忙著拍片發佈上網',
            ok: false,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#FCECEB"/><circle cx="64" cy="48" r="14" fill="#F9DFC7" stroke="#2A3535" stroke-width="2"/><rect x="98" y="34" width="24" height="40" rx="4" fill="#2A3535"/><rect x="102" y="40" width="16" height="26" fill="#85C1E9"/><text x="148" y="48" text-anchor="middle" font-size="11" font-weight="900" fill="#C84B4B">發帖!</text></svg>`
          }
        ],
        explain: '地震時應立即躲在堅固桌子下護頭，震動後走樓梯往室外空曠處（✓）；切勿搭升降機，更不應顧著玩手機拍片耽誤逃生（✗）。'
      },
      {
        id: 'u4_22', unit: 'u4', chapter: '課題 11（看圖判斷）', type: 'img_judge',
        prompt: '【看圖判斷題】以下哪些自然災害是由「地殼板塊移動」引發的？（每圖選 ✓ 或 ✗）',
        cards: [
          {
            caption: '地震與地面斷裂',
            ok: true,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#FAF5EA"/><path d="M10,56 L78,56 L72,72 L86,90 L10,90 Z" fill="#C8B08A" stroke="#2A3535" stroke-width="2"/><path d="M170,56 L98,56 L92,72 L106,90 L170,90 Z" fill="#C8B08A" stroke="#2A3535" stroke-width="2"/><path d="M84,52 L80,72 L94,92" stroke="#C84B4B" stroke-width="3" fill="none"/></svg>`
          },
          {
            caption: '火山爆發',
            ok: true,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#FFF3EE"/><path d="M30,88 L76,34 L104,34 L150,88 Z" fill="#A67C52" stroke="#2A3535" stroke-width="2"/><path d="M84,34 Q90,14 96,34" fill="#E74C3C"/><circle cx="78" cy="18" r="8" fill="#D5D8DC"/><circle cx="102" cy="18" r="9" fill="#D5D8DC"/></svg>`
          },
          {
            caption: '海底地震引發海嘯',
            ok: true,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#E3F2FA"/><path d="M12,84 C34,20 96,12 108,42 C82,36 74,62 110,72 L168,72 L168,90 L12,90 Z" fill="#3498DB" stroke="#2A3535" stroke-width="2"/><rect x="132" y="54" width="22" height="18" fill="#F3E5C0" stroke="#2A3535" stroke-width="1.6"/></svg>`
          },
          {
            caption: '酷熱少雨導致旱災',
            ok: false,
            svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="100" rx="10" fill="#FFF8E1"/><circle cx="136" cy="26" r="14" fill="#F39C12"/><rect x="0" y="64" width="180" height="36" fill="#D7B377"/><path d="M30,68 L50,82 L72,72 M100,70 L124,84 L148,74" stroke="#7E5B3A" stroke-width="2" fill="none"/></svg>`
          }
        ],
        explain: '地震、火山爆發與海嘯（海底地震引發）都與地殼板塊移動有關（✓）；旱災屬於氣象氣候災害，與板塊移動無關（✗）。'
      }
    ];

  const normalized = QUESTIONS.map(function (q) {
    const stage = (q.unit === 'u1' || q.unit === 'u2') ? 's1' : 's2';
    return Object.assign({
      grade: 'p5',
      term: 'sem1',
      stage: stage,
      book: '5A',
      lesson: q.chapter || '',
      diff: (q.type === 'short' || q.type === 'diagram') ? 'advanced' : 'standard'
    }, q);
  });

  global.StudyData.registerPack({
    packId: 'p5_sem1_gs_questions',
    subject: 'gs',
    scope: 'term',
    grade: 'p5',
    term: 'sem1',
    stages: ['s1', 's2'],
    book: '5A',
    bookLabel: '五上全冊 (5A)',
    version: 1,
    questions: normalized
  });
})(window);

// =========================================================================
// 4. 常識科動態情境與科學分類模板庫（嚴守科學、歷史、地理與安全準確度）
// 所有重要數據、防震安全原則與 7 張教學 SVG 圖解均精準校對，不隨機改寫事實。
// =========================================================================
(function (global) {
  'use strict';
  if (!global.StudyData) return;

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function shuffleMcqItem(item) {
    if (!item || item.type !== 'mcq' || !Array.isArray(item.choices)) return item;
    const pairs = item.choices.map((text, idx) => ({ text, isAns: idx === item.answer }));
    const mixed = shuffle(pairs);
    return Object.assign({}, item, {
      choices: mixed.map(p => p.text),
      answer: mixed.findIndex(p => p.isAns)
    });
  }

  const GS_TEMPLATES = [
    // 1. 單元 1：青春期健康護理與生活情境判斷
    {
      id: 'p5:sem1:gs:tpl:u1_puberty_scenario',
      grade: 'p5', term: 'sem1', stage: 's1', book: '5A', bookLabel: '五上全冊 (5A)',
      subject: 'gs', unit: 'u1', lesson: '課題 1–3', topic: '青春期健康與情緒生活情境（動態變體）',
      type: 'template', diff: 'standard', tags: ['dynamic', 's1', 'u1'],
      params: { variants: ['mcq', 'tf_correct'] },
      generate: function () {
        const scenarios = [
          {
            key: 'acne_care',
            type: 'mcq',
            prompt: '【生活情境】踏入青春期後，小軒臉上長了不少暗瘡。以下哪一項是最正確的處理方法？',
            choices: [
              '早晚用溫和潔面產品清潔面部，少吃油膩煎炸食物，避免用手擠壓',
              '經常直接用手把暗瘡擠破，讓膿液盡快排出',
              '每天用極燙的熱水洗臉五次，徹底去除所有油脂',
              '完全不洗臉，避免刺激皮膚'
            ],
            answer: 0,
            explain: '用手擠壓暗瘡容易引發細菌感染及留下疤痕；正確做法是保持適度清潔、飲食清淡、作息規律。'
          },
          {
            key: 'emotion_manage',
            type: 'mcq',
            prompt: '【情緒情境】小晴最近因考試壓力大而容易向家人發脾氣。她應該怎樣健康地調節青春期情緒？',
            choices: [
              '透過適量運動、深呼吸或向信任的師長及父母傾訴來紓緩壓力',
              '把所有委屈悶在心裏，拒絕與任何人說話',
              '通宵玩電子遊戲來逃避功課與測驗',
              '把情緒發洩在同學身上'
            ],
            answer: 0,
            explain: '青春期情緒起伏較大，透過運動、放鬆練習及與師長家人溝通是最健康的情緒調節方式。'
          },
          {
            key: 'tf_voice',
            type: 'tf_correct',
            prompt: '【是非改錯】判斷以下有關青春期發育的說法是否正確：',
            statement: '踏入青春期後，男孩子與女孩子的喉結都會明顯突出，聲線也會大幅變粗低沉。',
            isTrue: false,
            wrongWord: '男孩子與女孩子',
            correctFix: '男孩子',
            corrections: ['男孩子', '女孩子', '只有成年人'],
            explain: '喉結突出與聲線明顯低沉屬於男性的第二性徵，女性在青春期並不會出現明顯喉結。'
          }
        ];
        const s = shuffleMcqItem(pick(scenarios));
        return Object.assign({
          id: `tpl:gs:u1:${s.key}`,
          templateId: this.id,
          unit: 'u1',
          chapter: '課題 1–3（動態情境）',
          diff: 'standard'
        }, s);
      }
    },

    // 2. 單元 2：中國地勢階梯、四大海域與傳統節氣生活情境
    {
      id: 'p5:sem1:gs:tpl:u2_geo_climate_season',
      grade: 'p5', term: 'sem1', stage: 's1', book: '5A', bookLabel: '五上全冊 (5A)',
      subject: 'gs', unit: 'u2', lesson: '課題 4–6', topic: '中國地理階梯、海域與節氣情境（動態變體）',
      type: 'template', diff: 'standard', tags: ['dynamic', 's1', 'u2', '地理'],
      params: { variants: ['mcq', 'tf_correct'] },
      generate: function () {
        const items = [
          {
            key: 'stairs_flow',
            type: 'mcq',
            svgKey: 'china_stairs',
            prompt: '【地理情境】觀察中國三級階梯地勢圖，由於我國地勢「西高東低」，大多數主要大河（如長江、黃河）的流向是怎樣的？',
            choices: ['自西向東流入太平洋', '自東向西流入印度洋', '自南向北流入北冰洋', '自北向南全部流入南海'],
            answer: 0,
            explain: '中國地勢西高東低，呈三級階梯狀分佈，使長江、黃河等大江大河大多自西向東奔流入海。'
          },
          {
            key: 'seas_order',
            type: 'mcq',
            svgKey: 'china_seas',
            prompt: '【海域情境】一艘貨輪從中國最北面的近海出發，一路向南航行至澳門附近海域，它依序經過的四個近海是：',
            choices: ['渤海 → 黃海 → 東海 → 南海', '南海 → 東海 → 黃海 → 渤海', '黃海 → 渤海 → 南海 → 東海', '東海 → 黃海 → 渤海 → 南海'],
            answer: 0,
            explain: '中國由北至南的四大近海依次為：渤海、黃海、東海、南海（澳門瀕臨南海）。'
          },
          {
            key: 'solar_dongzhi',
            type: 'mcq',
            prompt: '【節氣生活情境】每年約在 12 月 21 或 22 日，北半球白天最短、黑夜最長，華人家庭有「吃湯圓／做冬」的習俗。這是哪一個傳統節氣？',
            choices: ['冬至', '夏至', '立秋', '清明'],
            answer: 0,
            explain: '冬至時太陽直射南回歸線，北半球白晝最短、黑夜最長，民間素有「冬大過年」與吃湯圓的傳統。'
          },
          {
            key: 'solar_xiazhi',
            type: 'tf_correct',
            prompt: '【節氣是非改錯】判斷以下有關中國二十四節氣的敘述是否正確：',
            statement: '「夏至」這一天是北半球一年之中白晝最長、黑夜最短的日子。',
            isTrue: true,
            explain: '正確！夏至時太陽直射北回歸線，北半球各地白晝達到全年最長。'
          }
        ];
        const it = shuffleMcqItem(pick(items));
        return Object.assign({
          id: `tpl:gs:u2:${it.key}`,
          templateId: this.id,
          unit: 'u2',
          chapter: '課題 4–6（動態情境）',
          diff: 'standard'
        }, it);
      }
    },

    // 3. 單元 3：生物繁殖方式動態組合分類（嚴格科學屬性）
    {
      id: 'p5:sem1:gs:tpl:u3_bio_repro_classify',
      grade: 'p5', term: 'sem1', stage: 's2', book: '5A', bookLabel: '五上全冊 (5A)',
      subject: 'gs', unit: 'u3', lesson: '課題 7–8', topic: '生物繁殖與種子傳播動態分類',
      type: 'template', diff: 'standard', tags: ['dynamic', 's2', 'u3', '科學分類'],
      params: { variants: ['animal_birth', 'seed_dispersal'] },
      generate: function () {
        if (Math.random() < 0.5) {
          const viviparous = ['海豚', '蝙蝠', '鯨魚', '大熊貓', '袋鼠', '獅子'];
          const oviparous = ['企鵝', '海龜', '青蛙', '蝴蝶', '鴨嘴獸', '鱷魚'];
          const pickedV = shuffle(viviparous).slice(0, 2);
          const pickedO = shuffle(oviparous).slice(0, 2);
          const items = shuffle([
            ...pickedV.map(t => ({ text: t, bucket: 0 })),
            ...pickedO.map(t => ({ text: t, bucket: 1 }))
          ]);
          return {
            id: `tpl:gs:u3:birth:${pickedV.join('_')}:${pickedO.join('_')}`,
            templateId: this.id,
            unit: 'u3', chapter: '課題 7–8（動態科學分類）', type: 'classify', diff: 'standard',
            prompt: '【動態分類】請將下列動物按其繁殖方式正確分類（留意鯨魚、蝙蝠、鴨嘴獸等常見考點）：',
            buckets: ['胎生動物', '卵生動物'],
            items: items,
            explain: `${pickedV.join('、')}屬於胎生哺乳類動物；${pickedO.join('、')}則透過產卵繁殖，屬於卵生動物（鴨嘴獸是少數卵生哺乳類）。`
          };
        }

        const wind = ['蒲公英', '楓樹種子', '木棉'];
        const water = ['椰子', '蓮蓬（蓮子）'];
        const animal = ['鬼針草', '櫻桃', '番石榴'];
        const pW = pick(wind);
        const pWa = pick(water);
        const pA = pick(animal);
        const pW2 = pick(wind.filter(x => x !== pW));
        const items = shuffle([
          { text: pW, bucket: 0 },
          { text: pW2, bucket: 0 },
          { text: pWa, bucket: 1 },
          { text: pA, bucket: 2 }
        ]);
        return {
          id: `tpl:gs:u3:seed:${pW}_${pW2}_${pWa}_${pA}`,
          templateId: this.id,
          unit: 'u3', chapter: '課題 7–8（動態科學分類）', type: 'classify', diff: 'standard',
          prompt: '【動態分類】請將下列植物按其主要的「種子傳播方式」分類：',
          buckets: ['風力傳播', '水力傳播', '動物傳播'],
          items: items,
          explain: `${pW}、${pW2}具絨毛或翅狀結構靠風力飄散；${pWa}果皮具浮力靠水力漂流；${pA}藉果實吸引動物進食或鉤刺附着動物毛皮傳播。`
        };
      }
    },

    // 4. 單元 4：板塊運動、火山分類與防災安全生活情境
    {
      id: 'p5:sem1:gs:tpl:u4_plate_quake_scenario',
      grade: 'p5', term: 'sem1', stage: 's2', book: '5A', bookLabel: '五上全冊 (5A)',
      subject: 'gs', unit: 'u4', lesson: '課題 9–11', topic: '板塊運動與防震海嘯安全情境（動態變體）',
      type: 'template', diff: 'standard', tags: ['dynamic', 's2', 'u4', '防災安全'],
      params: { variants: ['mcq', 'tf_correct'] },
      generate: function () {
        const items = [
          {
            key: 'quake_indoor',
            type: 'mcq',
            prompt: '【防震安全情境】上課期間突然發生強烈地震，教室內學生最正確的即時應變做法是甚麼？',
            choices: [
              '立即蹲下躲在堅固課桌下並護住頭頸，待搖晃停止後聽從老師指示走樓梯疏散',
              '立刻衝出教室爭先搭乘升降機下樓',
              '站到玻璃窗邊觀察外面情況',
              '馬上跑回走廊拿取所有書包雜物'
            ],
            answer: 0,
            explain: '地震防震安全原則：室內先「趴下、掩護、穩住」（躲於堅固桌下護頭頸），切勿使用升降機或靠近玻璃窗，搖晃停止後再有序走樓梯撤離。'
          },
          {
            key: 'quake_outdoor',
            type: 'mcq',
            prompt: '【防震安全情境】如果你正在戶外街道散步時突然發生地震，應該怎樣保障自身安全？',
            choices: [
              '迅速遠離高樓大廈、玻璃幕牆、招牌及電線桿，移動至空曠安全處並護住頭部',
              '跑到大廈騎樓底下或大型霓虹招牌下躲避',
              '躲在停泊於高牆旁的汽車與牆壁縫隙間',
              '原地站立不動等待地震結束'
            ],
            answer: 0,
            explain: '戶外遇震須遠離建築物外牆、玻璃、廣告牌與電線桿，防止高空墮物擊中，並前往空曠地帶。'
          },
          {
            key: 'volcano_types',
            type: 'mcq',
            svgKey: 'volcano',
            prompt: '【火山分類情境】日本富士山在人類歷史上曾經噴發，目前處於長期靜止狀態但未來仍有再次噴發的可能。它屬於哪一類火山？',
            choices: ['休眠火山', '死火山', '活火山', '海底死火山'],
            answer: 0,
            explain: '火山分為三類：活火山（如維蘇威火山）、休眠火山（如富士山，長期未噴發但仍具活動潛力）、死火山（如阿空加瓜山）。'
          },
          {
            key: 'plate_collision',
            type: 'tf_correct',
            prompt: '【板塊是非改錯】判斷以下有關地殼板塊運動的說法是否正確：',
            statement: '喜馬拉雅山脈是由兩個板塊互相「張裂」分開而隆起形成的。',
            isTrue: false,
            wrongWord: '張裂',
            correctFix: '碰撞',
            corrections: ['碰撞', '錯動', '下沉'],
            explain: '喜馬拉雅山脈是印度洋板塊與歐亞板塊互相「碰撞」擠壓隆起而形成；「張裂」則形成如東非大裂谷的地形。'
          }
        ];
        const it = shuffleMcqItem(pick(items));
        return Object.assign({
          id: `tpl:gs:u4:${it.key}`,
          templateId: this.id,
          unit: 'u4',
          chapter: '課題 9–11（動態情境）',
          diff: 'standard'
        }, it);
      }
    }
  ];

  global.StudyData.registerPack({
    packId: 'p5_sem1_gs_dynamic_templates',
    subject: 'gs',
    scope: 'term',
    grade: 'p5',
    term: 'sem1',
    stages: ['s1', 's2'],
    book: '5A',
    bookLabel: '五上全冊 (5A)',
    version: 1,
    questions: GS_TEMPLATES
  });
})(window);

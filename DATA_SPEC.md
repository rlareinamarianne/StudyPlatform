# StudyPlatform 題庫目錄規範、統一欄位與安全載入規格

本文件定義小五學習平台（`index.html` ＋ 六個子頁）的標準分層目錄、統一題庫欄位與安全載入機制，支援以**單學段（`stage`）、單學期（`term`）或整學年（`year`）**任意粒度擴充與匯入題庫，並維持 100% 離線與 `file://` 直接開啟相容。

---

## 一、分層目錄規範

```text
Alfred_P5_Study/
├── index.html                        # 主頁（動態讀取 manifest 彙整各科學段與統計）
├── chinese.html / chi_dictation.html # 中文練習本 / 中文默書助手
├── english.html / eng_dictation.html # 英文練習本 / 英文默書助手
├── math.html / gs.html               # 數學練習本 / 常識練習本
├── qa_check.html                     # 題庫自動驗收工具（不納入 SW 快取）
├── manifest.json / sw.js             # PWA 主畫面與離線快取（HTTP/HTTPS 環境啟用）
├── DATA_SPEC.md                      # 本規範文件
│
├── shared/                           # 共用核心層
│   ├── registry.js                   # 題庫註冊、多粒度合併去重與欄位正規化驗證
│   ├── loader.js                     # 依 manifest 順序安全載入、逾時防呆與錯誤彙報
│   ├── storage.js                    # 統一 localStorage v2、舊版遷移與 2 次攻克閉環
│   ├── ui.js / ui.css                # 統一速查表、二次確認彈窗與載入失敗防呆 UI
│
└── data/
    ├── registry.js                   # 【唯一集中註冊檔】宣告所有已掛載題庫包與載入順序
    ├── p5/
    │   ├── sem1/                     # 五上六科題庫檔
    │   │   ├── chinese.js
    │   │   ├── chi_dictation.js
    │   │   ├── english.js
    │   │   ├── eng_dictation.js
    │   │   ├── math.js
    │   │   └── gs.js
    │   └── sem2/                     # 五下擴充預留目錄（s3 第三學段 + s4 第四學段）
    └── p6/
        └── sem1/                     # 小六擴充預留目錄（s1～s2）
```

### 四學段對應規則
| 學期 `term` | 學段 `stage` | 說明 |
| :--- | :--- | :--- |
| `sem1`（上學期） | `s1` / `s2` | 第一學段 / 第二學段 |
| `sem2`（下學期） | `s3` / `s4` | 第三學段 / 第四學段 |
| `year`（全學年） | `all`（套件層級） | 整學年整包匯入時，套件 `scope: 'year'`，內部每題各自標記 `term` 與 `stage` |

---

## 二、統一題庫套件與題目欄位規格

### 1. 套件（Pack）必填中繼欄位
每個 `.js` 題庫檔透過 `window.StudyData.registerPack(pack)` 註冊：

```js
window.StudyData.registerPack({
  packId: 'p5_sem2_s3_chinese_questions', // 唯一套件識別碼（重複匯入同 ID 會自動覆蓋更新）
  subject: 'chinese',                     // chinese | chi_dictation | english | eng_dictation | math | gs
  scope: 'stage',                         // 'stage' | 'term' | 'year'
  grade: 'p5',                            // 'p5' | 'p6' ...
  term: 'sem2',                           // 'sem1' | 'sem2' | 'year'
  stage: 's3',                            // 單學段填 's1'~'s4'；跨段填 stages: ['s1','s2']
  book: '5下1',                           // 書本冊次／段別
  version: 1,
  questions: [ /* 標準化題目陣列 */ ]
});
```

### 2. 單題／詞條標準化欄位（經 `StudyData.normalizeItem()` 強制補齊與驗證）
| 欄位 | 型別 | 說明 |
| :--- | :--- | :--- |
| `id` | `string` | 全站唯一穩定 ID（不依賴陣列索引；英文與數學相容既有 `key`） |
| `grade` | `string` | 年級代碼（預設繼承套件 `grade`） |
| `term` | `string` | 學期代碼 `sem1` \| `sem2` \| `all` |
| `stage` | `string` | 學段代碼 `s1` \| `s2` \| `s3` \| `s4` \| `all` |
| `bookLabel` | `string` | 書本冊次／段別標示（如 `五上第2冊 (5上2)`、`P5 5A`、`五上第二段`） |
| `subject` | `string` | 科目代碼（`chinese` \| `chi_dictation` \| `english` \| `eng_dictation` \| `math` \| `gs`） |
| `unit` | `string` | 所屬單元代碼（如 `u4`、`ch1`、`fraction`） |
| `lesson` | `string` | 所屬課次／課題／默書分頁（如 `l11`、`課題 1–3`、`vocab`） |
| `topic` | `string` | 課題／主題名稱（如 `第 11 課《高錕與光纖》`、`Lost and found`） |
| `type` | `string` | 題型代碼（如 `mcq`、`fill`、`wordbank`、`vocab`、`generator`） |
| `diff` | `string` | 難度 `basic` \| `standard` \| `advanced`（預設 `standard`） |
| `tags` | `string[]` | 標籤陣列（如 `['TSA']`、`['校內必考']`、`['s2']`） |
| `prompt` | `string` | 題幹或提示文字 |
| `explain` | `string` | 解析或解題說明 |

### 3. 題型延伸專屬欄位（保留各科原有特色）
- **填充／供詞填充／串句問答**：`sentence`、`pool`、`answers`、`items`（含 `before`、`after`、`accept`）、`minChars`、`modelAnswer`
- **選擇／比大小／是非改錯**：`choices` / `options`、`answer` / `answerChoice` / `answerCompare`、`statement`、`isTrue`、`wrongWord`、`corrections`、`correctFix`
- **分類／配對／排序／填圖／看圖**：`buckets`、`left`、`right`、`answerMap`、`sentences`、`cards`、`svgKey`、`passageKey`、`audioKey`
- **默書項目（中英默書助手）**：`dictationPart`（`'recite'` 背默課文 / `'vocab'` 讀默生字）、`rawText`（保留 `__專名號__` 標記）、`hint`、`verbForms`（動詞三態）、`pronounRow`（代名詞欄目）
- **數學動態或固定題**：支援直接定義靜態題目，或掛載出題函式／參數規則（`generator` / `params`），讓動態出題與靜態真題納入同一套註冊結構。

### 4. 各科檔案附屬資料區塊（統一掛載至 `window.STUDY_BANK[grade][term][subject]`）
每個透過 `StudyData.registerPack()` 註冊的套件會自動合併掛載至全域標準節點 `window.STUDY_BANK[grade][term][subject]`，包含五大區塊：
- `questions`：題目或默書項目陣列（含靜態題、默書項目、或帶 `generator` / `params` 的數學出題規則）
- `passages`：閱讀篇章或聆聽文稿物件（中文練習、英文練習、聆聽題）
- `reference`：重點速查筆記、文法重點、不規則動詞表、代名詞表或數學公式表
- `mockExams`：模擬卷或試卷結構設定
- `svgs`：常識或幾何圖解 SVG 字串

---

## 三、安全載入機制（`data/registry.js` ＋ `shared/loader.js`）

1. **集中註冊檔驅動**：所有題庫檔案路徑僅宣告於 `data/registry.js`。日後新增五下（`data/p5/sem2/`）或小六（`data/p6/sem1/`）題庫，只需將檔案放入對應目錄並於 `data/registry.js` 新增一筆條目，**免改動任何 HTML 程式碼**。
2. **順序載入與逾時保護**：`StudyLoader.loadSubject(subject)` 依序注入 `<script>`（支援 `file://`），每檔皆附 `onload` / `onerror` 與 8 秒逾時保護，避免缺檔或網路卡頓導致頁面無限等待。
3. **驗證與友善防呆**：載入完畢後自動驗證套件完整性；若有必填檔遺失、語法錯誤或合併後題庫為空，立即透過 `StudyUI.renderLoadError()` 呈現缺檔清單與「重新載入／返回主頁」按鈕，絕不靜默卡死。

---

## 四、新增冊次／年級標準作業清單（SOP）

日後擴充五下（`p5/sem2`）或小六（`p6/sem1`）時，請依以下 5 階段逐項勾選執行：

### 階段 1：建立分層目錄與空骨架
- [ ] **建立目標資料夾**：在 `data/` 下建立對應路徑（例：`data/p5/sem2/` 或 `data/p6/sem1/`）。
- [ ] **建立 6 個科目資料檔**：複製 `data/p5/sem1/` 下 6 個檔案作為範本：`chinese.js`、`chi_dictation.js`、`english.js`、`eng_dictation.js`、`math.js`、`gs.js`。
- [ ] **更新命名空間鍵值**：將各檔內部註冊的 `packId`、`grade`、`term`、`stages`、`bookLabel` 改為新目標（如 `p5` / `sem2` 或 `p6` / `sem1`），避免覆蓋既有 `p5.sem1`。

### 階段 2：填寫題庫與正規化 13 項標準欄位
- [ ] **確保 `id` 全域唯一且具語意**：帶入年級、學期、科目與單元／序號（例：`p5_sem2_math_u1_01`），不依賴陣列索引、不與舊冊次重複。
- [ ] **補齊 13 項標準欄位與專屬欄位**：核對 `id`、`grade`、`term`、`stage`、`bookLabel`、`subject`、`unit`、`lesson`、`topic`、`type`、`diff`、`tags`、`prompt`、`explain` 完整無缺。
- [ ] **動態模板守則**：確認數值邊界、答案／解析同步、數學單一目標值與英文單格連續填空規範；**閱讀原文、課文背默與重要事實／法規／科學／地理數值一律固定校對，不隨機亂改**。
- [ ] **檢查附屬資源**：確認 `passages`、`reference`、`mockExams`、`svgs` 與題目引用鍵完全對應，無懸空鍵名。

### 階段 3：註冊到平台與頁面切換入口
- [ ] **登記新冊次**：於 `data/registry.js` 各科 `packs` 陣列加入新冊次的 `packId`、`grade`、`term`、`stages`、`scope`、`bookLabel`、`files` 與 `enabled: true`。
- [ ] **確認頁面載入與防呆**：開啟 `index.html` 與 6 個子頁確認能正確讀取新冊次，且載入失敗時仍顯示友善防呆提示、不影響舊冊次。

### 階段 4：執行 `qa_check.html` 與實測驗收
- [ ] **跑離線自動驗收**：雙擊開啟 `qa_check.html`，確認 6 科靜態題庫 13 項欄位、選項去重、填空空格數、錯別字唯一性、圖文引用鍵，以及動態模板（50 次）與數學生成器（20 次）抽樣全數綠燈。
- [ ] **實測核心互動流程**：
  - 抽題／默書確認題幹、選項、提示、詳解與 SVG 圖示顯示正常。
  - 故意答錯一題進錯題本，確認 `snapshot` 原題重現，且須連續答對 2 次（`1/2 → 2/2`）才移出並計入已攻克。
  - 確認 `index.html` 統計彙整、JSON 備份／還原 v2 與 A4 列印版面正常。

### 階段 5：版本留存與交接記錄
- [ ] **記錄本次新增範圍**：註記新增的年級／學期、各科題數／模板數與已知限制。
- [ ] **遞增離線快取版本**：若已部署至伺服器啟用 `sw.js`，更新題庫後請同步遞增 `CACHE_NAME`（如 `study-platform-v2`），確保學生端立即取得最新題庫。
- [ ] **匯出 JSON 備份**：更新或測試前後於主頁匯出一次 `p5_study_backup_YYYY-MM-DD.json` 留存備份。

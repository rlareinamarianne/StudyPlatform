(function (global) {
  'use strict';

  /**
   * StudyPlatform Central Question Bank Registry
   * ------------------------------------------------------------
   * 統一管理各年級／學期／學段／科目題庫檔案路徑。
   * 每個資料檔載入後會自動註冊並掛載至：
   *   window.STUDY_BANK[grade][term][subject]
   *
   * 日後新增五下 (p5/sem2) 或小六 (p6/sem1) 題庫時，
   * 只需將新檔案放入對應目錄，並於下方 packs 陣列加入一筆紀錄即可，
   * 無需修改任何 HTML 頁面。
   */
  const STUDY_REGISTRY = {
    schemaVersion: 2,
    defaultGrade: 'p5',
    defaultTerm: 'sem1',
    subjects: {
      chinese: {
        nameZh: '中文練習本',
        nameEn: 'Chinese Workbook',
        packs: [
          {
            packId: 'p5_sem1_chinese',
            grade: 'p5',
            term: 'sem1',
            stages: ['s2'],
            scope: 'stage',
            book: '5上2',
            bookLabel: '五上第2冊 (5上2)',
            enabled: true,
            files: ['data/p5/sem1/chinese.js']
          }
          // 擴充範例（五下／小六）：
          // { packId: 'p5_sem2_chinese', grade: 'p5', term: 'sem2', stages: ['s3', 's4'], scope: 'term', book: '5下', bookLabel: '五下全冊', enabled: true, files: ['data/p5/sem2/chinese.js'] },
          // { packId: 'p6_sem1_chinese', grade: 'p6', term: 'sem1', stages: ['s1', 's2'], scope: 'term', book: '6上', bookLabel: '六上全冊', enabled: true, files: ['data/p6/sem1/chinese.js'] }
        ]
      },
      chi_dictation: {
        nameZh: '中文默書助手',
        nameEn: 'Chinese Dictation',
        packs: [
          {
            packId: 'p5_sem1_chi_dictation',
            grade: 'p5',
            term: 'sem1',
            stages: ['s2'],
            scope: 'stage',
            book: 'T1P2',
            bookLabel: '五上第二段',
            enabled: true,
            files: ['data/p5/sem1/chi_dictation.js']
          }
        ]
      },
      english: {
        nameZh: 'English Workbook',
        nameEn: 'English Workbook',
        packs: [
          {
            packId: 'p5_sem1_english',
            grade: 'p5',
            term: 'sem1',
            stages: ['s1', 's2'],
            scope: 'term',
            book: '5A',
            bookLabel: 'P5 5A (Ch 1–6)',
            enabled: true,
            files: ['data/p5/sem1/english.js']
          }
        ]
      },
      eng_dictation: {
        nameZh: 'English Dictation',
        nameEn: 'English Dictation',
        packs: [
          {
            packId: 'p5_sem1_eng_dictation',
            grade: 'p5',
            term: 'sem1',
            stages: ['s2'],
            scope: 'stage',
            book: 'T1_Ch4-6',
            bookLabel: '1st Term (Ch 4–6)',
            enabled: true,
            files: ['data/p5/sem1/eng_dictation.js']
          }
        ]
      },
      math: {
        nameZh: '數學練習本',
        nameEn: 'Math Workbook',
        packs: [
          {
            packId: 'p5_sem1_math',
            grade: 'p5',
            term: 'sem1',
            stages: ['s1', 's2'],
            scope: 'term',
            book: '5A',
            bookLabel: '小五上 (5A)',
            enabled: true,
            files: ['data/p5/sem1/math.js']
          }
        ]
      },
      gs: {
        nameZh: '常識練習本',
        nameEn: 'General Studies Workbook',
        packs: [
          {
            packId: 'p5_sem1_gs',
            grade: 'p5',
            term: 'sem1',
            stages: ['s1', 's2'],
            scope: 'term',
            book: '5A',
            bookLabel: '五上全冊 (5A)',
            enabled: true,
            files: ['data/p5/sem1/gs.js']
          }
        ]
      }
    }
  };

  global.STUDY_REGISTRY = STUDY_REGISTRY;
  global.StudyManifest = STUDY_REGISTRY;
})(window);

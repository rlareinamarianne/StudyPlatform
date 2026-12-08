// StudyPlatform Data Module: p5 / sem1 / eng_dictation -> window.STUDY_BANK.p5.sem1.eng_dictation

(function (global) {
  'use strict';
  if (!global.StudyData) return;

  const LESSONS = {
    ch4: {
      grade: 'p5',
      term: 'sem1',
      stage: 's2',
      book: 'T1_Ch4-6',
      label: 'Ch 4',
      title: 'Lost and found',
      vocab: [
        { en: 'a backpack' },
        { en: 'a hairbrush' },
        { en: 'a racket' },
        { en: 'a hair clip' },
        { en: 'a mirror' },
        { en: 'goggles' },
        { en: 'headphones' },
        { en: 'a gold necklace' },
        { en: 'a diamond ring' },
        { en: 'a crystal bracelet' },
        { en: 'silver earrings' },
        { en: 'a woollen cardigan' },
        { en: 'a cotton top' },
        { en: 'a leather coin purse' },
        { en: 'a hair ribbon' },
        { en: 'earmuffs' },
        { en: 'a headband' },
        { en: 'a sunhat' },
        { en: 'earbuds' }
      ],
      sentences: [
        "Is this cotton top yours? Yes, it's mine.",
        "Are these wet wipes yours? No, they aren't ours.",
        "Whose backpack is this? Tim has a green one. I think it's his.",
        "Whose rackets are these? They're theirs.",
        "A: Oh no! I can't find my pen. B: Let's check the drawer."
      ],
      verbs: [
        { num: 31, base: 'light', past: 'lit', pp: 'lit', zh: '點(火)；點燃' },
        { num: 32, base: 'lose', past: 'lost', pp: 'lost', zh: '丟失，失' },
        { num: 33, base: 'make', past: 'made', pp: 'made', zh: '製造' },
        { num: 34, base: 'meet', past: 'met', pp: 'met', zh: '遇見；碰上' },
        { num: 35, base: 'pay', past: 'paid', pp: 'paid', zh: '支付；付款給' },
        { num: 36, base: 'put', past: 'put', pp: 'put', zh: '放，擺，裝' },
        { num: 37, base: 'read', past: 'read', pp: 'read', zh: '讀' },
        { num: 38, base: 'ride', past: 'rode', pp: 'ridden', zh: '騎馬，乘車' },
        { num: 39, base: 'ring', past: 'rang', pp: 'rung', zh: '響' },
        { num: 40, base: 'rise', past: 'rose', pp: 'risen', zh: '上升；升起' }
      ],
      pronouns: [
        { subject: 'I', refer: 'my thing(s)', possessive: 'mine' },
        { subject: 'we', refer: 'our thing(s)', possessive: 'ours' },
        { subject: 'you', refer: 'your thing(s)', possessive: 'yours' },
        { subject: 'they', refer: 'their thing(s)', possessive: 'theirs' },
        { subject: 'he', refer: 'his thing(s)', possessive: 'his' },
        { subject: 'she', refer: 'her thing(s)', possessive: 'hers' }
      ],
      bonusLabel: 'Extra Curricular Activities',
      bonusShort: 'Bonus: Activities',
      bonus: [
        { en: 'Taekwondo' },
        { en: 'Choir' },
        { en: 'Creativity Design' },
        { en: 'Carpentry' },
        { en: 'Lion Dance' },
        { en: 'Fencing' },
        { en: 'Badminton' },
        { en: 'Basketball' },
        { en: 'Diabolo' },
        { en: 'Ukulele' }
      ]
    },
    ch5: {
      grade: 'p5',
      term: 'sem1',
      stage: 's2',
      book: 'T1_Ch4-6',
      label: 'Ch 5',
      title: 'Going on a tour',
      vocab: [
        { en: 'do some sightseeing' },
        { en: 'make videos' },
        { en: 'speak to local people' },
        { en: 'send postcards' },
        { en: 'eat local food' },
        { en: 'buy souvenirs' },
        { en: 'meet relatives' },
        { en: 'search for information about the country' },
        { en: 'exchange some money' },
        { en: 'book a local tour' },
        { en: 'print out the e-ticket' },
        { en: 'pack your suitcase' },
        { en: 'bring a passport' },
        { en: 'bring medicine and plaster' },
        { en: 'bring sunscreen' },
        { en: 'bring soap, shampoo and body wash' }
      ],
      sentences: [
        'I have eaten local food.',
        'He has packed his suitcase.',
        'Have you met your uncle yet? Yes, I have already met him.',
        "Has Sara made any videos yet? No, she hasn't made any videos yet.",
        'Have you spoken to any other local people? Yes, I have.',
        'My English skills have already improved.'
      ],
      verbs: [
        { num: 41, base: 'throw', past: 'threw', pp: 'thrown', zh: '拋' },
        { num: 42, base: 'make', past: 'made', pp: 'made', zh: '製造' },
        { num: 43, base: 'draw', past: 'drew', pp: 'drawn', zh: '畫，繪製／提取' },
        { num: 44, base: 'give', past: 'gave', pp: 'given', zh: '給' },
        { num: 45, base: 'do', past: 'did', pp: 'done', zh: '做，幹，製作' },
        { num: 46, base: 'go', past: 'went', pp: 'gone', zh: '去' },
        { num: 47, base: 'write', past: 'wrote', pp: 'written', zh: '寫下，書寫' },
        { num: 48, base: 'take', past: 'took', pp: 'taken', zh: '拿，取；握' },
        { num: 49, base: 'feed', past: 'fed', pp: 'fed', zh: '餵(養)；飼(養)' },
        { num: 50, base: 'blow', past: 'blew', pp: 'blown', zh: '吹，刮' }
      ],
      pronouns: [],
      bonusLabel: 'Numbers',
      bonusShort: 'Bonus: Numbers',
      bonus: [
        { en: 'one', hint: '1' },
        { en: 'two', hint: '2' },
        { en: 'three', hint: '3' },
        { en: 'four', hint: '4' },
        { en: 'five', hint: '5' },
        { en: 'six', hint: '6' },
        { en: 'seven', hint: '7' },
        { en: 'eight', hint: '8' },
        { en: 'nine', hint: '9' },
        { en: 'ten', hint: '10' },
        { en: 'eleven', hint: '11' },
        { en: 'twelve', hint: '12' },
        { en: 'thirteen', hint: '13' },
        { en: 'fourteen', hint: '14' },
        { en: 'fifteen', hint: '15' },
        { en: 'sixteen', hint: '16' },
        { en: 'seventeen', hint: '17' },
        { en: 'eighteen', hint: '18' },
        { en: 'nineteen', hint: '19' },
        { en: 'twenty', hint: '20' },
        { en: 'thirty', hint: '30' },
        { en: 'forty', hint: '40' },
        { en: 'fifty', hint: '50' },
        { en: 'sixty', hint: '60' },
        { en: 'seventy', hint: '70' },
        { en: 'eighty', hint: '80' },
        { en: 'ninety', hint: '90' },
        { en: 'one hundred', hint: '100' }
      ]
    },
    ch6: {
      grade: 'p5',
      term: 'sem1',
      stage: 's2',
      book: 'T1_Ch4-6',
      label: 'Ch 6',
      title: 'Travel fun',
      vocab: [
        { en: 'take photos with cartoon characters' },
        { en: 'go on a boat trip' },
        { en: 'go skiing' },
        { en: 'explore a cave' },
        { en: 'visit a chocolate factory' },
        { en: 'go on a tour at a castle' },
        { en: 'watch a play at a theatre' },
        { en: 'visit a temple' },
        { en: 'visit a fishing village' },
        { en: 'eat sushi at a fish market' },
        { en: 'take a ride in a hot-air balloon' },
        { en: 'roast goose' },
        { en: 'roast turkey' },
        { en: 'rice with deep-fried pork chop', hint: 'Japanese' },
        { en: 'pineapple fried rice', hint: 'Thai' }
      ],
      sentences: [
        "Have you ever been to Thailand? No, I've never been there.",
        'Have you ever been to Tokyo Disneyland? Yes, I have been there once.',
        'What did you do in Thailand? I visited a fishing village.',
        "How many times have you travelled abroad? I've travelled abroad twice.",
        'This summer, my parents and I stayed at a beautiful beach resort.',
        'I fell in love with the local food during our stay in Japan.'
      ],
      verbs: [
        { num: 51, base: 'hear', past: 'heard', pp: 'heard', zh: '聽見；聽' },
        { num: 52, base: 'hit', past: 'hit', pp: 'hit', zh: '打擊' },
        { num: 53, base: 'hold', past: 'held', pp: 'held', zh: '握著；抓住' },
        { num: 54, base: 'hurt', past: 'hurt', pp: 'hurt', zh: '受傷' },
        { num: 55, base: 'keep', past: 'kept', pp: 'kept', zh: '保持' },
        { num: 56, base: 'know', past: 'knew', pp: 'known', zh: '知道' },
        { num: 57, base: 'learn', past: 'learnt/learned', pp: 'learnt/learned', zh: '學習；學會' },
        { num: 58, base: 'leave', past: 'left', pp: 'left', zh: '離開' },
        { num: 59, base: 'lend', past: 'lent', pp: 'lent', zh: '借' },
        { num: 60, base: 'lie', past: 'lay', pp: 'lain', zh: '躺' }
      ],
      pronouns: [],
      bonusLabel: 'Food & Drinks',
      bonusShort: 'Bonus: Food & Drinks',
      bonus: [
        { en: 'hamburger', hint: 'Food' },
        { en: 'French fries', hint: 'Food' },
        { en: 'fried chicken', hint: 'Food' },
        { en: 'spaghetti', hint: 'Food' },
        { en: 'curry beef', hint: 'Food' },
        { en: 'lemonade', hint: 'Drinks' },
        { en: 'fruit juice', hint: 'Drinks' },
        { en: 'coffee', hint: 'Drinks' },
        { en: 'soft drinks', hint: 'Drinks' },
        { en: 'tea with milk', hint: 'Drinks' }
      ]
    }
  };

  // Standardized dictation items for window.STUDY_BANK.p5.sem1.eng_dictation.questions
  const questions = [];
  ['ch4', 'ch5', 'ch6'].forEach((uKey) => {
    const l = LESSONS[uKey];
    if (!l) return;
    (l.vocab || []).forEach((it, i) => {
      questions.push({
        id: 'vocab:' + uKey + ':' + i,
        grade: 'p5', term: 'sem1', stage: 's2', book: 'T1_Ch4-6',
        unit: uKey, lesson: l.label, type: 'vocab', diff: 'standard',
        dictationPart: 'vocab', rawText: it.en, hint: it.hint || ''
      });
    });
    (l.sentences || []).forEach((s, i) => {
      questions.push({
        id: 'sentences:' + uKey + ':' + i,
        grade: 'p5', term: 'sem1', stage: 's2', book: 'T1_Ch4-6',
        unit: uKey, lesson: l.label, type: 'sentences', diff: 'standard',
        dictationPart: 'recite', rawText: s, hint: ''
      });
    });
    (l.verbs || []).forEach((v, i) => {
      questions.push({
        id: 'verbs:' + uKey + ':' + i,
        grade: 'p5', term: 'sem1', stage: 's2', book: 'T1_Ch4-6',
        unit: uKey, lesson: l.label, type: 'verbs', diff: 'standard',
        dictationPart: 'vocab', rawText: v.base, hint: v.zh || '',
        verbForms: { num: v.num, base: v.base, past: v.past, pp: v.pp, zh: v.zh || '' }
      });
    });
    (l.pronouns || []).forEach((p, i) => {
      questions.push({
        id: 'pronouns:' + uKey + ':' + i,
        grade: 'p5', term: 'sem1', stage: 's2', book: 'T1_Ch4-6',
        unit: uKey, lesson: l.label, type: 'pronouns', diff: 'standard',
        dictationPart: 'vocab', rawText: p.possessive, hint: p.refer || '',
        pronounRow: { subject: p.subject, refer: p.refer, possessive: p.possessive }
      });
    });
    (l.bonus || []).forEach((b, i) => {
      questions.push({
        id: 'bonus:' + uKey + ':' + i,
        grade: 'p5', term: 'sem1', stage: 's2', book: 'T1_Ch4-6',
        unit: uKey, lesson: l.label, type: 'bonus', diff: 'advanced',
        dictationPart: 'vocab', rawText: b.en, hint: b.hint || l.bonusLabel || ''
      });
    });
  });

  global.StudyData.registerPack({
    packId: 'p5_sem1_s2_eng_dictation',
    subject: 'eng_dictation',
    scope: 'stage',
    grade: 'p5',
    term: 'sem1',
    stage: 's2',
    book: 'T1_Ch4-6',
    version: 1,
    lessons: LESSONS,
    questions: questions,
    unitOrder: ['ch4', 'ch5', 'ch6'],
    reference: {
      verbs: [].concat(LESSONS.ch4.verbs, LESSONS.ch5.verbs, LESSONS.ch6.verbs),
      pronouns: LESSONS.ch4.pronouns
    },
    config: {
      ALL_MODES: ['vocab', 'sentences', 'verbs', 'pronouns', 'bonus'],
      MODE_LABELS: {
        vocab: 'A. Vocabulary',
        sentences: 'B. Sentences',
        verbs: 'C. Verb Table',
        pronouns: 'D. Possessive Pronouns',
        bonus: 'Bonus'
      }
    }
  });
})(window);

// StudyPlatform Data Module: p5 / sem1 / chi_dictation -> window.STUDY_BANK.p5.sem1.chi_dictation

(function (global) {
  'use strict';
  if (!global.StudyData) return;

  function buildVocabItems(deckId, deckTitle, rawVocab) {
    return String(rawVocab || '')
      .split(/[\r\n、，,]+|\s{2,}/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((word, idx) => ({
        id: 'chi_word:' + word,
        legacyId: word,
        grade: 'p5',
        term: 'sem1',
        stage: 's2',
        book: 'T1P2',
        unit: deckId,
        lesson: deckTitle,
        type: 'vocab',
        diff: 'standard',
        origNo: idx + 1,
        text: word,
        deckTitle: deckTitle
      }));
  }

  const rawDecks = [
    {
      id: 't1_p2_1',
      title: '默書 1',
      passage: '觀書有感\n半畝方塘一鑑開，天光雲影共徘徊。問渠那得清如許？為有源頭活水來。\n\n論語四則\n《學而》第一\n__子__曰：「學而時習之，不亦說乎？有朋自遠方來，不亦樂乎？人不知而不慍，不亦君子乎？」\n\n《為政》第二\n__子__曰：「學而不思則罔，思而不學則殆。」\n\n《為政》第二\n__子__曰：「温故而知新，可以為師矣。」\n\n《述而》第七\n__子__曰：「三人行，必有我師焉，擇其善者而從之，其不善者而改之。」',
      vocab: '光纖、醉心、斷定、切磋、匯聚、撼動、傳輸、貢獻、迅速、接觸、按部就班、堅毅、勇往直前、鍥而不捨、豐厚、不以為然、遠見卓識'
    },
    {
      id: 't1_p2_2',
      title: '默書 2',
      passage: '__高錕__曾總結他的經驗：「科學的發展要匯聚許多人的努力和智慧，才會開花結果，其間需要的是堅持和共同的信念。」這正是他成功的寫照。\n\n許多人以為__高錕__一定會因為撼動世界的研究成果而獲得豐厚的專利收入，但他卻不以為然地告訴大家他沒有得到任何專利。他認為，能以感興趣的研究為工作，已經很幸運，而得到通訊業和學術界的認同，更令人滿足。由此可見，他重視的不是金錢利益，而是對專業和學術研究的貢獻。',
      vocab: '勝人一籌、意識、得天獨厚、艱苦、枯燥、垂頭喪氣、違背、批評、淘汰、落後、明確、目標、優秀、氣餒、勤奮、高峰'
    },
    {
      id: 't1_p2_3',
      title: '默書 3',
      passage: '有__中國__人的地方就有豆腐。作湯作菜，配葷配素，無不適宜。苦辣酸甜，隨心所欲。女作家__孟瑤__說：「它潔白，是視覺上的美；它柔軟，是觸覺上的美；它香淡，是味覺上的美。」\n\n豆腐店做豆腐都是從傍晚開始，天亮前做好的。大清早又開始做第二批供午市需求。豆腐在__中國__社會中，是貧苦老實和勤勞的象徵。豆腐也圍繞着我國的語文，「豆腐西施」是說貌美的貧家女；「豆腐官」是廉潔的清官，因為俸給微薄，只可以吃豆腐。\n\n豆腐原是很平民化的食品，同時又是含有深遠意義的食品。它是平民的，但並不平凡，我們的「中國豆腐」！',
      vocab: '俱全、燜、燉、風味、醋、輝煌、烹調、遺產、精細、菜餚、美觀、垂涎三尺、不勝枚舉、酸、鹹、講究、博大精深、餡料、祈求、小巧玲瓏、揉、柔韌、聯誼、傳統、捲、記載、沾濕、脆、千變萬化、滋味'
    }
  ];

  const decks = rawDecks.map((d) => ({
    id: d.id,
    grade: 'p5',
    term: 'sem1',
    stage: 's2',
    book: 'T1P2',
    unit: d.id,
    title: d.title,
    passage: d.passage,
    vocab: d.vocab,
    vocabItems: buildVocabItems(d.id, d.title, d.vocab)
  }));

  // Standardized dictation items for window.STUDY_BANK.p5.sem1.chi_dictation.questions
  const questions = [];
  decks.forEach((d) => {
    questions.push({
      id: 'chi_recite:' + d.id,
      grade: 'p5',
      term: 'sem1',
      stage: 's2',
      book: 'T1P2',
      unit: d.id,
      lesson: d.title,
      type: 'recite',
      diff: 'standard',
      dictationPart: 'recite',
      rawText: d.passage,
      hint: '請留意紅線標示的專名號與標點符號'
    });
    d.vocabItems.forEach((v) => {
      questions.push(Object.assign({}, v, {
        dictationPart: 'vocab',
        rawText: v.text,
        hint: ''
      }));
    });
  });

  global.StudyData.registerPack({
    packId: 'p5_sem1_s2_chi_dictation',
    subject: 'chi_dictation',
    scope: 'stage',
    grade: 'p5',
    term: 'sem1',
    stage: 's2',
    book: 'T1P2',
    version: 1,
    decks: decks,
    questions: questions
  });
})(window);

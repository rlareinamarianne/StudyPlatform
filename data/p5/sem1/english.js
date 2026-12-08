// StudyPlatform Data Module: p5 / sem1 / english -> window.STUDY_BANK.p5.sem1.english

(function (global) {
  'use strict';
  if (!global.StudyData) return;

      const IRREGULAR_VERBS = [
        ['be (am/is/are)', 'was / were', 'been'], ['blow', 'blew', 'blown'],
        ['break', 'broke', 'broken'], ['buy', 'bought', 'bought'],
        ['choose', 'chose', 'chosen'], ['come', 'came', 'come'],
        ['cut', 'cut', 'cut'], ['do', 'did', 'done'],
        ['draw', 'drew', 'drawn'], ['drink', 'drank', 'drunk'],
        ['drive', 'drove', 'driven'], ['eat', 'ate', 'eaten'],
        ['fall', 'fell', 'fallen'], ['feed', 'fed', 'fed'],
        ['feel', 'felt', 'felt'], ['find', 'found', 'found'],
        ['fly', 'flew', 'flown'], ['forget', 'forgot', 'forgotten'],
        ['get', 'got', 'got'], ['give', 'gave', 'given'],
        ['go', 'went', 'gone / been'], ['hang', 'hung', 'hung'],
        ['have', 'had', 'had'], ['know', 'knew', 'known'],
        ['make', 'made', 'made'], ['meet', 'met', 'met'],
        ['put', 'put', 'put'], ['read', 'read', 'read'],
        ['ride', 'rode', 'ridden'], ['ring', 'rang', 'rung'],
        ['run', 'ran', 'run'], ['say', 'said', 'said'],
        ['see', 'saw', 'seen'], ['send', 'sent', 'sent'],
        ['sing', 'sang', 'sung'], ['sit', 'sat', 'sat'],
        ['speak', 'spoke', 'spoken'], ['sweep', 'swept', 'swept'],
        ['swim', 'swam', 'swum'], ['take', 'took', 'taken'],
        ['tell', 'told', 'told'], ['think', 'thought', 'thought'],
        ['throw', 'threw', 'thrown'], ['wake', 'woke', 'woken'],
        ['wear', 'wore', 'worn'], ['win', 'won', 'won'],
        ['write', 'wrote', 'written'], ['fight', 'fought', 'fought'],
        ['grow', 'grew', 'grown'], ['light', 'lit', 'lit'],
        ['lose', 'lost', 'lost'], ['pay', 'paid', 'paid'],
        ['rise', 'rose', 'risen'], ['(Regular) tidy / wrap', 'tidied / wrapped', 'tidied / wrapped']
      ];

      const PRONOUN_TABLE = [
        ['I', 'me', 'my', 'mine'],
        ['We', 'us', 'our', 'ours'],
        ['You', 'you', 'your', 'yours'],
        ['They', 'them', 'their', 'theirs'],
        ['He', 'him', 'his', 'his'],
        ['She', 'her', 'her', 'hers'],
        ['It', 'it', 'its', '—']
      ];

      const GRAMMAR_CHEATS = {
        en: [
          { t: "Ch 1: should / shouldn't + Base Verb & Adverbs of Manner", b: "• Always use a base verb after should / shouldn't (no -s/-ing/to).<br>• Adverbs modify verbs: +ly (politely), -y → -ily (tidily, noisily), -le → -ly (gently), irregular: good → well; same form: early, late, fast, hard." },
          { t: 'Ch 2: Prepositions, each other / one another & Adverbs of Degree', b: '• + to: nice / mean / say sorry / lie / listen / talk to<br>• + with: share / quarrel / argue / discuss / get on / help ... with<br>• + of: jealous / proud / afraid / take care / make fun of<br>• + at / after / on: laugh / shout at, look after, play tricks on<br>• 2 people → each other; 3+ people → one another.<br>• so / very / really / a bit / a little + adjective (e.g. a bit nervous).' },
          { t: 'Ch 3: in vs with & Relative Pronoun who', b: '• in + clothes / shoes / gloves / bow tie (in the vest / sandals / mittens).<br>• with + body features / glasses / accessories / items carried (with the curly hair / glasses / backpack).<br>• who + is / are + V-ing (never repeat he/she: the girl who is singing).' },
          { t: 'Ch 4: Possessive Pronouns & Whose (Singular / Plural)', b: "• mine, yours, his, hers, ours, theirs (NO noun after them, NO apostrophe).<br>• Singular: Whose mirror is this? It's hers. | Plural (earrings/goggles/headphones): Whose earrings are these? They're theirs.<br>• belong(s) to + object pronoun (me / him / her / us / them)." },
          { t: 'Ch 5: Present Perfect & already / just / yet', b: '• Form: has (he/she/it) / have (I/you/we/they) + past participle (p.p.).<br>• already / just in positive sentences (between has/have and p.p.; already can also be at the end).<br>• yet at the end of questions and negative sentences.' },
          { t: 'Ch 6: ever / never & Present Perfect vs Simple Past', b: "• ever in questions; never (do not use haven't with never).<br>• Frequency: once, twice, three times (not one time / two times).<br>• have been to (visited & returned) vs have gone to (still there).<br>• No specific past time → Present Perfect; specific past time (yesterday, last year, ago) → Simple Past!" }
        ]
      };

      function mkMC(key, unitTag, diff, stem, options, ansIdx, hintZh, hintEn, stepsZh, stepsEn, extra = {}) {
        return {
          key, type: 'mc', diff, tag: unitTag, stem, options, ansIdx,
          displayAnswer: options[ansIdx],
          speechText: extra.speechText || stem.replace(/___+/g, 'blank'),
          passage: extra.passage || null,
          hint: { zh: hintZh, en: hintEn },
          steps: { zh: stepsZh, en: stepsEn }
        };
      }

      function mkFill(key, unitTag, diff, before, after, cue, answers, hintZh, hintEn, stepsZh, stepsEn, extra = {}) {
        const ansList = Array.isArray(answers) ? answers : [answers];
        const stemPlain = `${before} _____ ${cue ? `(${cue}) ` : ''}${after}`.replace(/\s+/g, ' ').trim();
        return {
          key, type: 'fill', diff, tag: unitTag, before, after, cue: cue || '',
          answers: ansList,
          displayAnswer: ansList[0],
          requireCap: Boolean(extra.requireCap),
          speechText: `${before} blank ${after}`.replace(/\s+/g, ' ').trim(),
          hint: { zh: hintZh, en: hintEn },
          steps: { zh: stepsZh, en: stepsEn }
        };
      }

      function mkReorder(key, unitTag, diff, tokens, punct, hintZh, hintEn, stepsZh, stepsEn) {
        const answer = tokens.join(' ') + (punct || '');
        return {
          key, type: 'reorder', diff, tag: unitTag, tokens, punct: punct || '',
          answer,
          displayAnswer: answer,
          speechText: answer,
          hint: { zh: hintZh, en: hintEn },
          steps: { zh: stepsZh, en: stepsEn }
        };
      }

      function mkProof(key, unitTag, diff, tokens, wrongIdx, correctAnswers, punct, hintZh, hintEn, stepsZh, stepsEn) {
        const ansList = Array.isArray(correctAnswers) ? correctAnswers : [correctAnswers];
        const wrongIdxs = (Array.isArray(wrongIdx) ? wrongIdx.slice() : [wrongIdx]).sort((a, b) => a - b);
        const wrongWord = wrongIdxs.map((i) => tokens[i]).join(' ');
        const fullSent = tokens.join(' ') + (punct || '');
        return {
          key, type: 'proofread', diff, tag: unitTag, tokens, wrongIdx: wrongIdxs[0], wrongIdxs, wrongWord,
          answers: ansList, punct: punct || '',
          displayAnswer: `${wrongWord} → ${ansList[0]}`,
          speechText: fullSent,
          hint: { zh: hintZh, en: hintEn },
          steps: { zh: stepsZh, en: stepsEn }
        };
      }

      // ==========================================
      // Module 1 — Chapter 1: Good manners

  global.StudyData.registerPack({
    packId: 'p5_sem1_english_reference',
    subject: 'english',
    scope: 'term',
    grade: 'p5',
    term: 'sem1',
    stages: ['s1', 's2'],
    book: '5A',
    version: 1,
    reference: {
      IRREGULAR_VERBS: IRREGULAR_VERBS,
      PRONOUN_TABLE: PRONOUN_TABLE,
      GRAMMAR_CHEATS: GRAMMAR_CHEATS
    },
    config: {
      factories: { mkMC: mkMC, mkFill: mkFill, mkReorder: mkReorder, mkProof: mkProof }
    }
  });
})(window);

(function (global) {
  'use strict';
  if (!global.StudyData) return;

      const TAG_READ = { en: 'Reading Comprehension' };

      const PASSAGES = {
        newsletter: {
          badgeEn: 'Text Type: School Newsletter',
          title: 'Sunshine Primary Newsletter — Manners Week',
          body: 'Last week was Manners Week at our school. Our principal, Mr. Chan, asked all students to wait patiently in the canteen and speak politely to the janitors. Class 5A did very well! Nobody jumped the queue or gobbled their food. "I am proud of our students," Mr. Chan said happily. "Good manners make our school a warm place."'
        },
        diary: {
          badgeEn: 'Text Type: Diary Entry',
          title: '12th October (Sunny)',
          body: 'I felt a bit upset this morning because I quarrelled with my best friend, Mia. She thought I laughed at her drawing, so she did not talk to me during recess. At lunchtime, I walked up to her and said sorry to her. I explained that I was only smiling at a funny cartoon on the wall. Mia smiled and we made up with each other right away!'
        },
        playscript: {
          badgeEn: 'Text Type: Play Script',
          title: 'Scene 2: At the School Fair',
          body: 'Leo: (pointing excitedly) Look! Who\'s the man in the checked vest?\nChloe: That\'s Uncle David! He is the magician who is making balloon animals.\nLeo: [shocked] Wow! He works like lightning! What about the woman with the ponytail next to him?\nChloe: She is Auntie May. They work together every weekend.'
        },
        poster: {
          badgeEn: 'Text Type: Lost & Found Notice',
          title: 'LOST! Blue Tote Bag',
          body: 'Lost on: Tuesday afternoon, near the school playground\nDescription: A blue cotton tote bag with a silver star keyring. Inside, there is a pair of swimming goggles, a purple hairbrush and a student card.\nIf you find it, please bring it to Room 502 or tell Miss Lee. Thank you!'
        },
        postcard: {
          badgeEn: 'Text Type: Travel Postcard',
          title: 'Greetings from Tokyo!',
          body: 'Dear Ryan,\nWe have been in Tokyo for three days and it is amazing! Yesterday, we ate fresh sushi at a busy fish market and visited a famous temple. I have already bought some cute keyrings as souvenirs for our classmates, but I haven\'t sent any postcards to Grandma yet. I will post this one tonight!\nBest wishes,\nSophia'
        },
        blog: {
          badgeEn: 'Text Type: Travel Blog',
          title: 'Ethan\'s Travel Blog — My First Trip to Thailand',
          body: 'Have you ever taken a ride in a hot-air balloon? I tried it in Chiang Mai last month! At first I felt a little nervous, but the view of the green hills was wonderful. I have been to Thailand twice now. My favourite food there is pineapple fried rice. I hope I will visit a floating market next time!'
        },
        magazine: {
          badgeEn: 'Text Type: Magazine Contents Page',
          title: 'Junior Explorer Magazine — Contents (Issue 18)',
          body: 'Page 2   Editor\'s Note: Be a Considerate Traveller\nPage 4   Manners Around the World (Japan & Thailand)\nPage 9   Lost and Found: How to Keep Your Belongings Safe\nPage 14  Interview: A Day in the Life of a Tour Guide\nPage 19  Top 5 Amazing Caves to Explore in Asia\nPage 24  Fun Quiz & Reader Postcards'
        },
        checklist: {
          badgeEn: 'Text Type: Travel Checklist',
          title: 'Family Trip to Osaka — Packing Checklist',
          body: '[✓] Search for information about Osaka — Mum\n[✓] Book a local tour to the castle — Dad\n[✓] Exchange some Japanese yen — Dad\n[✓] Print out the e-tickets — Mum\n[  ] Pack the suitcases — Everyone (do it tonight!)\n[  ] Buy a new pair of sunglasses — Ryan'
        },
        chat: {
          badgeEn: 'Text Type: Instant Messages',
          title: 'Class 5B Group Chat',
          body: 'Hannah: Hi everyone! Whose purple hoodie is in the music room?\nLucas: Is it a cotton hoodie with a white star on the sleeve?\nHannah: Yes, that\'s the one!\nLucas: Oh, it belongs to Grace! She left it there after choir practice yesterday.\nGrace: Thank you so much, Hannah! I was a bit worried because I couldn\'t find mine!'
        },
        notice: {
          badgeEn: 'Text Type: School Notice',
          title: 'Friendly Buddy Scheme — Primary 5 Volunteers Needed!',
          body: 'Dear P5 Students,\nDo you get on well with younger children? Our school is looking for kind and patient P5 buddies to look after Primary 1 students during recess. Buddies should speak softly, listen carefully and never laugh at P1 students when they make mistakes. If you want to join, please write your name on the form outside Room 301 before Friday.\nMiss Lee'
        },
        editor: {
          badgeEn: 'Text Type: Letter to the Editor',
          title: 'Letters to the Editor — Poor LRT Behaviour',
          body: 'Dear Editor,\nYesterday, I took the LRT with my 82-year-old grandma. She is a little frail and slow. When she got on, a smartly-dressed businessman jumped the queue angrily and pushed us. On the train, passengers rushed rudely to the seats, so I asked some students to move. It was difficult for them to hear me because the businessman was talking loudly on his phone. We should offer our seats to the elderly, the disabled, pregnant women and people with small children.\nEmily Poon'
        },
        backpack: {
          badgeEn: 'Text Type: Narrative Story',
          title: 'The Wrong Backpack',
          body: 'One Sunday afternoon, Kitty was in a department store with her big blue backpack full of library books. The librarian joked it was as heavy as a baby elephant! While waiting for the lift, Kitty put her backpack down beside a man who also had a big blue backpack. Suddenly Mum got a call that Kitty\'s brother Paul had hurt his leg in the park. Kitty grabbed a backpack and rushed off. In the park, she opened it and gasped: "Oh no! This isn\'t mine! It\'s full of necklaces, earrings and rings!" Mum said, "Maybe he is a thief. We must call the police immediately."'
        }
,
        itinerary: {
          badgeEn: 'Text Type: Tour Itinerary',
          title: 'Sunshine Travel — 4-Day Osaka Family Tour',
          body: 'Day 1: Arrive at Kansai Airport. Check in at the hotel and explore the lively night market.\nDay 2: Visit Osaka Castle in the morning. Enjoy fresh sushi for lunch and do some sightseeing at the harbour.\nDay 3: Spend the whole day at the theme park! Buy cute souvenirs for your friends and relatives.\nDay 4: Pack your suitcases tidily. Remember to arrive at the airport two hours early before your flight home.'
        },
        interview: {
          badgeEn: 'Text Type: Magazine Interview',
          title: 'Meet Young Explorer — Daniel Cheung (Age 11)',
          body: 'Reporter: Have you ever been to Thailand, Daniel?\nDaniel: Yes, I have been there twice! I went to Chiang Mai with my parents last summer. We took a ride in a hot-air balloon and visited an elephant camp. The view from the balloon was breathtaking!\nReporter: What about Japan? Have you visited a fishing village there yet?\nDaniel: No, I have never been to Japan, but Dad has already booked a tour for us next Easter. I can\'t wait!'
        }



      };

  global.StudyData.registerPack({
    packId: 'p5_sem1_english_passages',
    subject: 'english',
    scope: 'term',
    grade: 'p5',
    term: 'sem1',
    stages: ['s1', 's2'],
    book: '5A',
    version: 1,
    passages: PASSAGES
  });
})(window);

(function (global) {
  'use strict';
  if (!global.StudyData) return;
  const cfg = global.StudyData.getSubjectData('english').config || {};
  const { mkMC, mkFill, mkReorder, mkProof } = cfg.factories || {};
  if (!mkMC) return;

      const TAG_CH1 = { zh: 'Ch 1: Good manners', en: 'Ch 1: Good manners' };
      const BANK_CH1 = [
        mkMC('ch1:mc:queue', TAG_CH1, 'basic',
          'There is a long line at the bus stop. We shouldn\'t ____.',
          ['jump the queue', 'wait patiently', 'offer our seats', 'dress tidily'], 0,
          '',
          'Look for the phrase that means cutting in line.',
          [],
          ['"Shouldn\'t" introduces impolite behaviour.', '"Jump the queue" means cutting in line.']),

        mkMC('ch1:mc:phone', TAG_CH1, 'basic',
          'We are in the library. Please put your mobile phone on mute and speak ____.',
          ['softly', 'loudly', 'rudely', 'noisily'], 0,
          '',
          'How should we speak inside a library?',
          [],
          ['Use the adverb of manner "softly" to describe how to speak in a library.']),

        mkMC('ch1:mc:adjadv', TAG_CH1, 'standard',
          'Miss Lee is a ____ teacher. She always speaks ____ to her students.',
          ['polite / politely', 'politely / polite', 'polite / polite', 'politely / politely'], 0,
          '',
          'Use an adjective before a noun (teacher), and an adverb after a verb (speaks).',
          [],
          ['Adjective "polite" describes the noun "teacher".', 'Adverb "politely" describes the verb "speaks".']),

        mkMC('ch1:mc:phonics', TAG_CH1, 'standard',
          'Phonics (Magic e): Which word has the SAME vowel sound as "polite"?',
          ['line', 'sit', 'kick', 'lip'], 0,
          '',
          'Magic e (i_e) makes the long /aɪ/ sound.',
          [],
          ['Both "polite" and "line" have the long /aɪ/ sound (i_e).', 'The other words have a short /ɪ/ sound.']),

        mkMC('ch1:mc:mrt', TAG_CH1, 'basic',
          'On the MTR train, we should ____ to elderly people.',
          ['offer our seats', 'rush to the seats', 'push other passengers', 'lean on the doors'], 0,
          '',
          'What is the polite thing to do for elderly passengers?',
          [],
          ['"Offer our seats" is polite behaviour on public transport.']),

        mkFill('ch1:fill:tidily', TAG_CH1, 'basic',
          'Students should dress', 'when they go to school.', 'tidy', ['tidily'],
          '',
          'For adjectives ending in consonant + y, change y to -ily.',
          [],
          ['"Dress" is a verb, so we need an adverb of manner.', 'tidy → tidily (change y to -ily).']),

        mkFill('ch1:fill:well', TAG_CH1, 'standard',
          'Marcus plays the piano very', '.', 'good', ['well'],
          '',
          '"Good" has an irregular adverb form!',
          [],
          ['To modify the verb "plays", use the irregular adverb "well" (not "goodly").']),

        mkFill('ch1:fill:early', TAG_CH1, 'standard',
          'We should arrive at school', 'every morning.', 'early', ['early'],
          '',
          '"Early" keeps the exact same form as an adverb.',
          [],
          ['"Early" is an irregular/same-form adverb (do not add -ly).']),

        mkFill('ch1:fill:gently', TAG_CH1, 'advanced',
          'Please close the classroom door', '. Do not slam it!', 'gentle', ['gently'],
          '',
          'For adjectives ending in -le, drop the e and add y.',
          [],
          ['Drop the "e" in "gentle" and add "y" → "gently".']),

        mkFill('ch1:fill:noisily', TAG_CH1, 'basic',
          'We shouldn\'t eat', 'in the restaurant.', 'noisy', ['noisily'],
          '',
          'Change the -y in "noisy" to -ily.',
          [],
          ['noisy → noisily (change y to -ily).']),

        mkReorder('ch1:reo:wait', TAG_CH1, 'standard',
          ['We', 'should', 'wait', 'patiently', 'at', 'the', 'bus', 'stop'], '.',
          '',
          'Order: Subject + should + verb + adverb + place.',
          [],
          ['Correct order: We should wait patiently at the bus stop.']),

        mkReorder('ch1:reo:push', TAG_CH1, 'advanced',
          ['You', "shouldn't", 'push', 'other', 'passengers', 'on', 'the', 'train'], '.',
          '',
          "Order: Subject + shouldn't + base verb + object + place.",
          [],
          ["Place base verb 'push' right after 'shouldn't'."]),

        mkProof('ch1:prf:jumps', TAG_CH1, 'standard',
          ['We', "shouldn't", 'jumps', 'the', 'queue', 'in', 'the', 'canteen'], 2, ['jump'], '.',
          '',
          "Check the verb right after shouldn't!",
          [],
          ["Always use the base form after should / shouldn't: jumps → jump."]),

        mkProof('ch1:prf:patient', TAG_CH1, 'advanced',
          ['Chloe', 'always', 'waits', 'patient', 'for', 'the', 'school', 'bus'], 3, ['patiently'], '.',
          '',
          'Which word describes the verb "waits" and needs to be an adverb?',
          [],
          ['"Waits" is a verb, so change the adjective "patient" to the adverb "patiently".']),
        mkMC('ch1:mc:napkin', TAG_CH1, 'basic',
          'After eating noodles, we should ____.',
          ['clean our lips with a napkin', 'gobble our food', 'slam the door', 'kick the seat'], 0,
          '', 'Think about polite table manners after a meal.',
          [], ['"Clean our lips with a napkin" is polite table manners.']),

        mkMC('ch1:mc:getoff', TAG_CH1, 'basic',
          'When the train doors open, we should ____ first.',
          ['let people get off', 'rush to the seats', 'lean on the handrails', 'push other passengers'], 0,
          '', 'What should waiting passengers do before boarding?',
          [], ['Polite passengers always "let people get off" the train before getting on.']),

        mkMC('ch1:mc:fast', TAG_CH1, 'standard',
          'Oliver runs very ____. He won first place in the 100-metre race.',
          ['fast', 'fastly', 'fasterly', 'fastily'], 0,
          '', '"Fast" is an irregular/same-form adverb!',
          [], ['"Fast" does NOT add -ly. Always use "fast" as both adjective and adverb.']),

        mkMC('ch1:mc:hard', TAG_CH1, 'standard',
          'Grace studies very ____ before every English test.',
          ['hard', 'hardly', 'hardily', 'harder'], 0,
          '', 'Be careful: "hardly" means almost not! Which adverb means with great effort?',
          [], ['"Hard" is a same-form adverb meaning with great effort ("studies hard").']),

        mkMC('ch1:mc:phonics2', TAG_CH1, 'standard',
          'Phonics (Magic e): Which word has the SAME vowel sound as "rude"?',
          ['mute', 'bus', 'cut', 'rush'], 0,
          '', 'Look for the u_e Magic e pattern!',
          [], ['Both "rude" and "mute" have the long /uː/ sound (u_e).']),

        mkMC('ch1:mc:phonics3', TAG_CH1, 'advanced',
          'Phonics (Magic e): Which word does NOT have the same vowel sound as "phone"?',
          ['soft', 'hope', 'note', 'home'], 0,
          '', 'Check which word has a short /ɒ/ sound instead of long /əʊ/ (o_e).',
          [], ['"soft" has a short /ɒ/ sound, while phone, hope, note, and home have the long /əʊ/ sound.']),

        mkFill('ch1:fill:rudely', TAG_CH1, 'basic',
          'We shouldn\'t speak', 'to our parents or teachers.', 'rude', ['rudely'],
          '', 'Add -ly to "rude" to make an adverb of manner.',
          [], ['rude + ly → rudely (modifying the verb "speak").']),

        mkFill('ch1:fill:angrily', TAG_CH1, 'standard',
          'The driver shouted', 'when someone jumped the queue.', 'angry', ['angrily'],
          '', 'Change the -y in "angry" to -ily!',
          [], ['Adjectives ending in consonant + y change y to -ily: angry → angrily.']),

        mkFill('ch1:fill:comfortably', TAG_CH1, 'advanced',
          'Everyone sat', 'in the quiet reading corner.', 'comfortable', ['comfortably'],
          '', 'For -le adjectives, drop the e and add y!',
          [], ['comfortable → comfortably (drop "e", add "y").']),

        mkFill('ch1:fill:late', TAG_CH1, 'standard',
          'Hurry up! We shouldn\'t arrive at school', '.', 'late', ['late'],
          '', '"Late" keeps the same form as an adverb (do NOT write "lately")!',
          [], ['"Late" is a same-form adverb ("arrive late"). "Lately" means recently.']),

        mkReorder('ch1:reo:mute', TAG_CH1, 'basic',
          ['Please', 'put', 'your', 'mobile', 'phone', 'on', 'mute'], '.',
          '', 'Order: Please + put + your mobile phone + on mute.',
          [], ['Correct order: Please put your mobile phone on mute.']),

        mkReorder('ch1:reo:kick', TAG_CH1, 'standard',
          ['You', "shouldn't", 'kick', 'the', 'seat', 'in', 'front', 'of', 'you'], '.',
          '', "Order: You + shouldn't + kick + the seat + in front of you.",
          [], ["Correct order: You shouldn't kick the seat in front of you."]),

        mkProof('ch1:prf:slamming', TAG_CH1, 'basic',
          ['You', "shouldn't", 'slamming', 'the', 'classroom', 'door'], 2, ['slam'], '.',
          '', "Check the verb form right after shouldn't!",
          [], ["Always use the base verb after should / shouldn't: slamming → slam."]),

        mkProof('ch1:prf:goodly', TAG_CH1, 'standard',
          ['Hannah', 'sings', 'very', 'goodly', 'in', 'the', 'school', 'choir'], 3, ['well'], '.',
          '', 'Check the irregular adverb form of "good"!',
          [], ['The adverb form of "good" is "well", never "goodly".']),

        mkProof('ch1:prf:lately', TAG_CH1, 'advanced',
          ['Owen', 'arrived', 'at', 'school', 'lately', 'this', 'morning'], 4, ['late'], '.',
          '', '"Lately" means recently — what is the adverb for not on time?',
          [], ['Use the same-form adverb "late" (not "lately"): lately → late.'])
,
        mkMC('ch1:mc:bothand', TAG_CH1, 'standard',
          'It is cold today. I am wearing ____ my coat ____ my scarf.',
          ['both / and', 'either / or', 'neither / and', 'both / or'], 0,
          '', 'When two things are both true, use "both ... and"!',
          [], ['Use "both ... and" to join two items together ("both my coat and my scarf").']),

        mkMC('ch1:mc:orneg', TAG_CH1, 'standard',
          'I don\'t want to go to the beach on foot ____ by bicycle.',
          ['or', 'and', 'both', 'but'], 0,
          '', 'In a negative sentence ("don\'t want"), use "or" to connect two rejected choices!',
          [], ['In negative sentences, use "or" instead of "and" ("not on foot or by bicycle").']),

        mkMC('ch1:mc:iceskating', TAG_CH1, 'basic',
          'Which winter activity is spelt CORRECTLY?',
          ['ice-skating', 'ice-skatting', 'ice-skateing', 'ice-sketing'], 0,
          '', '"Skate" drops the "e" and adds "-ing" (only ONE "t")!',
          [], ['skate → skating (drop "e", add "ing", single "t") → "ice-skating".']),

        mkFill('ch1:fill:impatiently', TAG_CH1, 'standard',
          'Look at that passenger! He is tapping his watch and waiting', '.', 'impatient', ['impatiently'],
          '', '"Waiting" is a verb — don\'t forget to add "-ly" to "impatient"!',
          [], ['Modify the verb "waiting" with an adverb of manner: impatient → impatiently.']),

        mkFill('ch1:fill:hungrily', TAG_CH1, 'basic',
          'Susan swam for a long time and felt hungry. She ate her lunch', '.', 'hungry', ['hungrily'],
          '', 'Change the "-y" in "hungry" to "-ily"!',
          [], ['hungry → hungrily (modifying the verb "ate").']),

        mkProof('ch1:prf:healthy', TAG_CH1, 'standard',
          ['Grandma', 'wants', 'to', 'be', 'healthy,', 'so', 'she', 'eats', 'healthy'], 8, ['healthily'], '.',
          '', 'Check the last word — it modifies the verb "eats"!',
          [], ['"Eats" is a verb, so use the adverb "healthily": healthy → healthily.']),

        mkProof('ch1:prf:bad', TAG_CH1, 'standard',
          ['I', 'did', 'bad', 'in', 'my', 'Maths', 'test', 'yesterday'], 2, ['badly'], '.',
          '', 'Check the word describing the verb "did"!',
          [], ['Use the adverb "badly" after the verb "did": bad → badly.']),

        mkProof('ch1:prf:messily', TAG_CH1, 'advanced',
          ['Look', 'at', 'your', 'messily', 'room', 'and', 'tidy', 'it', 'now'], 3, ['messy'], '.',
          '', '"Room" is a noun — should we use an adjective or an adverb before a noun?',
          [], ['Before the noun "room", use the adjective "messy": messily → messy.']),

        mkProof('ch1:prf:quietly', TAG_CH1, 'advanced',
          ['Kelvin', 'loves', 'reading.', 'He', 'is', 'a', 'quietly', 'boy'], 6, ['quiet'], '.',
          '', '"Boy" is a noun — check the describing word right before it!',
          [], ['Before the noun "boy", use the adjective "quiet": quietly → quiet.']),

        mkProof('ch1:prf:fastly', TAG_CH1, 'standard',
          ['Sita', 'is', 'a', 'fast', 'runner.', 'She', 'can', 'run', 'fastly'], 8, ['fast'], '.',
          '', '"Fast" is a same-form adverb — never add "-ly"!',
          [], ['"Fast" does not take "-ly": fastly → fast.']),

        mkProof('ch1:prf:hardly', TAG_CH1, 'advanced',
          ['The', 'exam', 'is', 'coming,', 'so', 'you', 'must', 'study', 'hardly'], 8, ['hard'], '.',
          '', '"Hardly" means almost not — what adverb means with great effort?',
          [], ['Use "study hard" (same-form adverb): hardly → hard.'])
,
        mkMC('ch1:mc:contrast1', TAG_CH1, 'basic',
          'We should arrive at school ____. We shouldn\'t arrive ____.',
          ['early / late', 'late / early', 'earlily / lately', 'early / lately'], 0,
          '', 'Pair the two opposite same-form adverbs!',
          [], ['"Early" and "late" are opposite same-form adverbs (no -ly).']),

        mkMC('ch1:mc:contrast2', TAG_CH1, 'basic',
          'We should eat ____ and talk ____ on the train.',
          ['quietly / softly', 'noisily / loudly', 'quiet / soft', 'loudly / rudely'], 0,
          '', 'Both blanks modify verbs ("eat" and "talk") and describe polite behaviour!',
          [], ['Use adverbs of manner "quietly" and "softly" for polite behaviour.']),

        mkMC('ch1:mc:untidily', TAG_CH1, 'standard',
          'Look at your shirt! You shouldn\'t dress ____ when you go to school.',
          ['untidily', 'tidily', 'untidy', 'tidy'], 0,
          '', '"Shouldn\'t" + verb "dress" → negative adverb of manner!',
          [], ['untidy → untidily (change -y to -ily to modify the verb "dress").']),

        mkFill('ch1:fill:contloud', TAG_CH1, 'standard',
          'Look at that man on the train! He is', 'on his phone.', 'talk / loud', ['talking loudly'],
          '', 'Use Present Continuous (V-ing) + adverb of manner!',
          [], ['is + talking (V-ing) + loudly (adverb of manner) → "talking loudly".']),

        mkFill('ch1:fill:contpat', TAG_CH1, 'standard',
          'The students are', 'behind the yellow line.', 'wait / patient', ['waiting patiently'],
          '', 'Use Present Continuous (V-ing) + adverb of manner!',
          [], ['are + waiting + patiently → "waiting patiently".']),

        mkFill('ch1:fill:contquiet', TAG_CH1, 'advanced',
          'Shh! Amy is', 'in the quiet reading corner.', 'read / quiet', ['reading quietly'],
          '', 'Use Present Continuous (V-ing) + adverb of manner!',
          [], ['is + reading + quietly → "reading quietly".']),

        mkReorder('ch1:reo:wakeup', TAG_CH1, 'basic',
          ['We', 'should', 'wake', 'up', 'early', 'in', 'the', 'morning'], '.',
          '', 'Order: We + should + wake up early + in the morning.',
          [], ['Correct order: We should wake up early in the morning.']),

        mkReorder('ch1:reo:talksoft', TAG_CH1, 'basic',
          ['We', 'should', 'talk', 'softly', 'on', 'the', 'train'], '.',
          '', 'Order: We + should + talk softly + on the train.',
          [], ['Correct order: We should talk softly on the train.']),

        mkReorder('ch1:reo:arrivelate', TAG_CH1, 'standard',
          ['We', "shouldn't", 'arrive', 'late', 'for', 'school'], '.',
          '', "Order: We + shouldn't + arrive late + for school.",
          [], ["Correct order: We shouldn't arrive late for school."]),

        mkProof('ch1:prf:nosily', TAG_CH1, 'basic',
          ['We', "shouldn't", 'eat', 'nosily', 'in', 'the', 'restaurant'], 3, ['noisily'], '.',
          '', 'Check the spelling of the adverb from "noisy" (keep the "i" after "o")!',
          [], ['noisy → noisily (keep "oi"): nosily → noisily.'])

      ];

      // ==========================================
      // Module 1 — Chapter 2: Be a good friend
      // ==========================================
      const TAG_CH2 = { zh: 'Ch 2: Be a good friend', en: 'Ch 2: Be a good friend' };
      const BANK_CH2 = [
        mkMC('ch2:mc:sorry', TAG_CH2, 'basic',
          'I broke Lucas\'s ruler by mistake. I should say sorry ____ him.',
          ['to', 'with', 'of', 'at'], 0,
          '',
          'Which preposition goes with "say sorry"?',
          [],
          ['The fixed phrase is "say sorry to someone".']),

        mkMC('ch2:mc:each', TAG_CH2, 'basic',
          'Ryan and Noah are best friends. They always help ____.',
          ['each other', 'one another', 'themself', 'each another'], 0,
          '',
          'How many people are there? 2 people → each other!',
          [],
          ['Use "each other" for 2 people, and "one another" for 3 or more people.']),

        mkMC('ch2:mc:oneanother', TAG_CH2, 'standard',
          'Mia, Grace and Zoe are in the same group. They share their secrets with ____.',
          ['one another', 'each other', 'another one', 'each others'], 0,
          '',
          'Count the people: 3 people → one another!',
          [],
          ['Use "one another" for 3 or more people.']),

        mkMC('ch2:mc:degree', TAG_CH2, 'standard',
          'Ethan is ____ nervous before the English speech contest.',
          ['a bit', 'a bit of', 'very much', 'many'], 0,
          '',
          'Which adverb of degree goes directly before an adjective?',
          [],
          ['"a bit" + adjective expresses a small degree ("a bit nervous").']),

        mkMC('ch2:mc:phonics', TAG_CH2, 'standard',
          'Phonics (/f/): In which word does "gh" make the /f/ sound (like "phone")?',
          ['laugh', 'night', 'ghost', 'right'], 0,
          '',
          'Say each word aloud: which "gh" sounds like /f/?',
          [],
          ['"gh" makes the /f/ sound in "laugh" (and cough, enough).']),

        mkFill('ch2:fill:jealous', TAG_CH2, 'basic',
          'Good friends should not be jealous', 'each other.', 'preposition', ['of'],
          '',
          'Fixed phrase: be jealous ___ someone.',
          [],
          ['The fixed phrase is "be jealous of".']),

        mkFill('ch2:fill:quarrel', TAG_CH2, 'basic',
          'Don\'t quarrel', 'your classmates over small things.', 'preposition', ['with'],
          '',
          'Fixed phrase: quarrel ___ someone.',
          [],
          ['The fixed phrase is "quarrel with".']),

        mkFill('ch2:fill:tricks', TAG_CH2, 'standard',
          'It is mean to play tricks', 'your younger brother.', 'preposition', ['on'],
          '',
          'Fixed phrase: play tricks ___ someone.',
          [],
          ['The fixed phrase is "play tricks on someone".']),

        mkFill('ch2:fill:lied', TAG_CH2, 'advanced',
          'Yesterday, Sam', 'his mum, so she was very disappointed.', 'lie + prep.', ['lied to'],
          '',
          'Use simple past tense of "lie" + preposition "to".',
          [],
          ['Past tense of "lie" (not tell the truth) is "lied", followed by "to" → "lied to".']),

        mkReorder('ch2:reo:geton', TAG_CH2, 'standard',
          ['Hannah', 'and', 'Sophia', 'get', 'on', 'well', 'with', 'each', 'other'], '.',
          '',
          'Phrase: get on well with each other.',
          [],
          ['Correct order: Hannah and Sophia get on well with each other.']),

        mkReorder('ch2:reo:discuss', TAG_CH2, 'advanced',
          ['We', 'should', 'discuss', 'the', 'problem', 'with', 'one', 'another'], '.',
          '',
          'Structure: discuss + noun + with + one another.',
          [],
          ['Correct order: We should discuss the problem with one another.']),

        mkProof('ch2:prf:help', TAG_CH2, 'standard',
          ['Claire', 'always', 'helps', 'me', 'at', 'my', 'English', 'homework'], 4, ['with'], '.',
          '',
          'Check the preposition after "helps me"!',
          [],
          ['The correct phrase is "help someone with something": at → with.']),

        mkProof('ch2:prf:deg', TAG_CH2, 'advanced',
          ['Leo', 'felt', 'a', 'bit', 'nervously', 'before', 'the', 'piano', 'exam'], 4, ['nervous'], '.',
          '',
          'After "felt a bit", should we use an adjective or an adverb?',
          [],
          ['Use an adjective after "felt a bit": nervously → nervous.']),
        mkMC('ch2:mc:proud', TAG_CH2, 'basic',
          'My parents are very proud ____ me because I helped an old lady cross the road.',
          ['of', 'with', 'to', 'at'], 0,
          '', 'Fixed phrase: be proud ___ someone.',
          [], ['Always use "of" after "proud" (be proud of someone).']),

        mkMC('ch2:mc:shout', TAG_CH2, 'basic',
          'Good friends should listen to each other and never shout ____ each other.',
          ['at', 'of', 'on', 'with'], 0,
          '', 'Fixed phrase: shout / yell ___ someone.',
          [], ['Use "at" with "shout" and "yell" (shout at someone).']),

        mkMC('ch2:mc:lookafter', TAG_CH2, 'basic',
          'When Mum is busy, I help ____ my baby brother.',
          ['look after', 'laugh at', 'play tricks on', 'lie to'], 0,
          '', 'Which phrasal verb means "take care of"?',
          [], ['"Look after" means to take care of someone.']),

        mkMC('ch2:mc:feelings', TAG_CH2, 'standard',
          'Zoe tripped and fell in front of the whole class. She felt very ____.',
          ['embarrassed', 'puzzled', 'amazed', 'proud'], 0,
          '', 'Which feeling adjective describes feeling shy or awkward after a fall?',
          [], ['"Embarrassed" fits feeling awkward in front of others.']),

        mkMC('ch2:mc:phonics2', TAG_CH2, 'standard',
          'Phonics (/f/): Which pair of words BOTH have the /f/ sound?',
          ['cough / photo', 'ghost / phone', 'laugh / high', 'rough / light'], 0,
          '', 'Check both words in each pair carefully!',
          [], ['"cough" (gh → /f/) and "photo" (ph → /f/) both contain the /f/ sound.']),

        mkFill('ch2:fill:mean', TAG_CH2, 'basic',
          'We should be nice to our classmates, not mean', 'them.', 'preposition', ['to'],
          '', 'Fixed phrase: be nice / mean ___ someone.',
          [], ['Both "be nice to" and "be mean to" take the preposition "to".']),

        mkFill('ch2:fill:agree', TAG_CH2, 'standard',
          'I completely agree', 'your idea for the class party.', 'preposition', ['with'],
          '', 'Fixed phrase: agree / disagree ___ someone or an idea.',
          [], ['Use "with" after "agree" and "disagree".']),

        mkFill('ch2:fill:fun', TAG_CH2, 'standard',
          'It is rude to make fun', 'other people\'s mistakes.', 'preposition', ['of'],
          '', 'Fixed phrase: make fun ___ someone.',
          [], ['"Make fun of" means to tease or laugh unkindly at someone.']),

        mkFill('ch2:fill:oneanother', TAG_CH2, 'standard',
          'All five members of our team encourage', 'during the race.', 'each other / one another', ['one another'],
          '', 'There are FIVE members (3 or more people)!',
          [], ['Use "one another" for 3 or more people ("all five members").']),

        mkFill('ch2:fill:makeup', TAG_CH2, 'advanced',
          'After the argument yesterday, Liam said sorry and made up', 'Owen.', 'preposition', ['with'],
          '', 'Fixed phrase: make up ___ someone (become friends again).',
          [], ['"Make up with someone" means to become friendly again after a quarrel.']),

        mkReorder('ch2:reo:takecare', TAG_CH2, 'basic',
          ['Good', 'friends', 'always', 'take', 'care', 'of', 'each', 'other'], '.',
          '', 'Phrase: take care of each other.',
          [], ['Correct order: Good friends always take care of each other.']),

        mkReorder('ch2:reo:upset', TAG_CH2, 'standard',
          ['Sophia', 'was', 'a', 'little', 'upset', 'about', 'her', 'test'], '.',
          '', 'Adverb of degree "a little" goes right before the adjective "upset".',
          [], ['Correct order: Sophia was a little upset about her test.']),

        mkProof('ch2:prf:sorry', TAG_CH2, 'basic',
          ['Marcus', 'said', 'sorry', 'with', 'his', 'sister', 'after', 'dinner'], 3, ['to'], '.',
          '', 'Check the preposition after "said sorry"!',
          [], ['Always use "say sorry to someone": with → to.']),

        mkProof('ch2:prf:each3', TAG_CH2, 'advanced',
          ['Ben,', 'Leo', 'and', 'Sam', 'share', 'toys', 'with', 'each', 'other'], [7, 8], ['one another'], '.',
          '', 'Count the friends: Ben, Leo and Sam = 3 people! Tap BOTH words to replace.',
          [], ['For 3 or more people, use "one another" instead of "each other".'])
,
        mkMC('ch2:mc:puzzled', TAG_CH2, 'basic',
          'I can\'t understand the sum in the Maths test. I am ____.',
          ['a little puzzled', 'very proud', 'really excited', 'a bit loyal'], 0,
          '', 'Which feeling adjective means confused when you cannot solve a sum?',
          [], ['"A little puzzled" describes feeling confused about a difficult problem.']),

        mkMC('ch2:mc:shocked', TAG_CH2, 'basic',
          'Fiona was ____ when she heard about the car accident.',
          ['very shocked', 'a little tidy', 'really patient', 'very loud'], 0,
          '', 'How would someone feel upon hearing sudden bad news?',
          [], ['"Very shocked" expresses strong surprise and alarm.']),

        mkMC('ch2:mc:disappointed', TAG_CH2, 'standard',
          'Jane only got a B+ in her project. She felt ____.',
          ['a bit disappointed', 'very proud', 'really pleased', 'a little cheerful'], 0,
          '', 'Which feeling describes wishing you had done better?',
          [], ['"A bit disappointed" means feeling slightly let down by a result.']),

        mkMC('ch2:mc:writeto', TAG_CH2, 'standard',
          'Every December, I ____ a Christmas card ____ Santa Claus.',
          ['write / to', 'writes / to', 'write / with', 'wrote / of'], 0,
          '', '"Every December" + "I" → Simple Present "write", and "write ... to someone"!',
          [], ['Subject "I" takes base verb "write", and we "write a card to someone".']),

        mkFill('ch2:fill:listento', TAG_CH2, 'basic',
          'Marcus is very naughty. He never', 'his mother.', 'listen + prep.', ['listens to'],
          '', '"He" is singular in Simple Present ("never") + preposition "to"!',
          [], ['Singular "He" → "listens" + fixed preposition "to" → "listens to".']),

        mkMC('ch2:mc:sharedwith', TAG_CH2, 'standard',
          'Last Friday I forgot my umbrella, so my friend ____ hers ____ me.',
          ['shared / with', 'shares / with', 'shared / to', 'sharing / of'], 0,
          '', '"Last Friday" → Simple Past ("shared"), and "share ... with someone"!',
          [], ['"Last Friday" requires Simple Past "shared", paired with preposition "with".']),

        mkProof('ch2:prf:listens', TAG_CH2, 'basic',
          ['Marcus', 'never', 'listen', 'to', 'his', 'mother', 'at', 'home'], 2, ['listens'], '.',
          '', 'Check subject-verb agreement with singular "Marcus"!',
          [], ['Simple Present with singular "Marcus" takes -s: listen → listens.'])
,
        mkMC('ch2:mc:annoyed', TAG_CH2, 'basic',
          'Ben kept kicking my chair during the film. I felt really ____.',
          ['annoyed', 'proud', 'puzzled', 'polite'], 0,
          '', 'Which feeling adjective means mildly angry or irritated?',
          [], ['"Annoyed" means feeling irritated by someone\'s repeated bad behaviour.']),

        mkMC('ch2:mc:disagree', TAG_CH2, 'basic',
          'It is okay to ____ your friends politely if you have a different idea.',
          ['disagree with', 'disagree to', 'disagree of', 'disagree at'], 0,
          '', 'Like "agree", "disagree" takes which preposition?',
          [], ['Fixed phrase: disagree with someone (opposite of agree with).']),

        mkMC('ch2:mc:degstrong', TAG_CH2, 'standard',
          'Miss Wong hit the table and shouted when I forgot my homework again. She was ____ angry.',
          ['so', 'a bit', 'a little', 'not'], 0,
          '', 'She hit the table and shouted — choose a STRONG adverb of degree!',
          [], ['"So / very / really" show strong degree, matching "hit the table and shouted".']),

        mkMC('ch2:mc:degweak', TAG_CH2, 'standard',
          'I dropped my pencil case in class. Luckily not many classmates noticed, so I was only ____ embarrassed.',
          ['a bit', 'so', 'very', 'really'], 0,
          '', '"Only" and "Luckily not many noticed" signal a WEAK adverb of degree!',
          [], ['Use "a bit" (or "a little") for a small degree of feeling.']),

        mkMC('ch2:mc:degworried', TAG_CH2, 'standard',
          'I failed my Maths test and could not eat my lunch at all. I was ____ worried.',
          ['so', 'a bit', 'a little', 'few'], 0,
          '', '"Could not eat my lunch at all" signals a STRONG degree!',
          [], ['Use a strong adverb of degree ("so / very / really") when the feeling is intense.']),

        mkFill('ch2:fill:sharing', TAG_CH2, 'standard',
          'Helen is generous. She likes', 'her snacks with her classmates.', 'share', ['sharing'],
          '', 'After "likes", use V-ing (drop the "e" in "share")!',
          [], ['like + V-ing: share → sharing.']),

        mkFill('ch2:fill:takescare', TAG_CH2, 'basic',
          'My elder sister always', 'of our little puppy at home.', 'take care', ['takes care'],
          '', 'Singular "My elder sister" + "always" → Simple Present (-s)!',
          [], ['Singular subject → "takes care" (of).']),

        mkFill('ch2:fill:disagree', TAG_CH2, 'standard',
          'Sometimes I', 'my brother, but we never shout at each other.', 'disagree + prep.', ['disagree with'],
          '', 'Subject "I" + "disagree" + fixed preposition!',
          [], ['"Disagree with" takes the preposition "with".']),

        mkReorder('ch2:reo:annoyed', TAG_CH2, 'standard',
          ['She', 'was', 'a', 'bit', 'annoyed', 'with', 'her', 'naughty', 'brother'], '.',
          '', 'Order: She + was + a bit annoyed + with her naughty brother.',
          [], ['Correct order: She was a bit annoyed with her naughty brother.']),

        mkProof('ch2:prf:disagree', TAG_CH2, 'standard',
          ['I', 'disagree', 'to', 'your', 'plan', 'for', 'the', 'outing'], 2, ['with'], '.',
          '', 'Check the preposition after "disagree"!',
          [], ['Fixed phrase: "disagree with" (to → with).'])

      ];

      // ==========================================
      // Module 2 — Chapter 3: Describing people
      // ==========================================
      const TAG_CH3 = { zh: 'Ch 3: Describing people', en: 'Ch 3: Describing people' };
      const BANK_CH3 = [
        mkMC('ch3:mc:in', TAG_CH3, 'basic',
          'Who is the boy ____ the checked shirt and the bow tie?',
          ['in', 'with', 'on', 'at'], 0,
          '',
          'Clothes and bow ties take which preposition?',
          [],
          ['Use "in" for clothes, shoes, gloves, and bow ties.']),

        mkMC('ch3:mc:with', TAG_CH3, 'basic',
          'Look! My aunt is the woman ____ the curly blonde hair and sunglasses.',
          ['with', 'in', 'of', 'by'], 0,
          '',
          'Hair features and sunglasses take which preposition?',
          [],
          ['Use "with" for body features, hair, glasses/sunglasses, and accessories.']),

        mkMC('ch3:mc:who', TAG_CH3, 'standard',
          'Grace is the girl ____ looking at the colourful butterflies.',
          ['who is', 'who are', 'which is', 'with is'], 0,
          '',
          '"The girl" is a singular person → who + is.',
          [],
          ['Use relative pronoun "who" for people + singular "is" before V-ing.']),

        mkMC('ch3:mc:simile', TAG_CH3, 'standard',
          'The twin sisters look exactly the same. They are ____.',
          ['like peas in a pod', 'like lightning', 'as slow as a snail', 'as busy as a bee'], 0,
          '',
          'Which simile means two people look very similar?',
          [],
          ['"Like peas in a pod" means looking or acting very much alike.']),

        mkMC('ch3:mc:phonics', TAG_CH3, 'standard',
          'Phonics (air / are): Which word has a DIFFERENT vowel sound from "hair"?',
          ['car', 'chair', 'share', 'scared'], 0,
          '',
          'hair, chair, share, scared all have /eə/. Which word is different?',
          [],
          ['"car" has /ɑː/, while hair, chair, share, and scared all have /eə/.']),

        mkFill('ch3:fill:inmittens', TAG_CH3, 'basic',
          'The little girl', 'the pink mittens is my cousin.', 'in / with', ['in', 'with'],
          '',
          'Mittens can take "in" (or "with" as an accessory per Longman 5A)!',
          [],
          ['For gloves, mittens, bow ties, and hats, both "in" and "with" are accepted.']),

        mkFill('ch3:fill:withback', TAG_CH3, 'basic',
          'The boy', 'the blue backpack is waiting outside.', 'in / with', ['with'],
          '',
          'Items carried (like a backpack or umbrella) use "with".',
          [],
          ['Use "with" for accessories and carried items like a backpack.']),

        mkFill('ch3:fill:whotaking', TAG_CH3, 'standard',
          'Uncle Ben is the man', 'photos near the fountain.', 'who / take', ['who is taking'],
          '',
          'Use "who is" + V-ing (drop the e in "take").',
          [],
          ['"The man" is singular → "who is taking".']),

        mkFill('ch3:fill:whochat', TAG_CH3, 'advanced',
          'Owen and Liam are the boys', 'happily under the tree.', 'who / chat', ['who are chatting'],
          '',
          '"The boys" is plural (who are) and "chat" doubles the t → chatting!',
          [],
          ['Plural "the boys" → "who are" + "chatting" (double the t).']),

        mkReorder('ch3:reo:who', TAG_CH3, 'standard',
          ["Who's", 'the', 'girl', 'with', 'the', 'round', 'face'], '?',
          '',
          "Question order: Who's + the + person + with + feature?",
          [],
          ["Correct order: Who's the girl with the round face?"]),

        mkReorder('ch3:reo:vest', TAG_CH3, 'advanced',
          ['The', 'boy', 'in', 'the', 'vest', 'is', 'playing', 'chess'], '.',
          '',
          'Order: The boy + in the vest + is playing chess.',
          [],
          ['Correct order: The boy in the vest is playing chess.']),

        mkProof('ch3:prf:shorts', TAG_CH3, 'standard',
          ['Look', 'at', 'the', 'boy', 'with', 'the', 'green', 'shorts'], 4, ['in'], '.',
          '',
          'Shorts are clothes — check the preposition before "the green shorts"!',
          [],
          ['Use "in" for clothes like shorts: with → in.']),

        mkProof('ch3:prf:drinks', TAG_CH3, 'advanced',
          ['Jack', 'is', 'the', 'boy', 'who', 'is', 'drinks', 'water'], 6, ['drinking'], '.',
          '',
          'Check the verb form right after "who is"!',
          [],
          ['Use V-ing after "who is": drinks → drinking.']),
        mkMC('ch3:mc:sandals', TAG_CH3, 'basic',
          'My cousin is the boy ____ the brown sandals and striped T-shirt.',
          ['in', 'with', 'at', 'of'], 0,
          '', 'Shoes, sandals and T-shirts are clothing items → which preposition?',
          [], ['Use "in" for clothing and footwear (in the brown sandals).']),

        mkMC('ch3:mc:beard', TAG_CH3, 'basic',
          'That friendly baker is the man ____ the beard and the big smile.',
          ['with', 'in', 'on', 'to'], 0,
          '', 'A beard and facial features take which preposition?',
          [], ['Use "with" for body and facial features (with the beard).']),

        mkMC('ch3:mc:whoare', TAG_CH3, 'standard',
          'Emma and Claire are the girls ____ sitting on the bench.',
          ['who are', 'who is', 'which are', 'with are'], 0,
          '', '"The girls" is plural → who + are!',
          [], ['Use relative pronoun "who" for people + plural "are" before V-ing.']),

        mkMC('ch3:mc:simile2', TAG_CH3, 'standard',
          'Hurry up, Noah! You are walking ____ and we will miss the bus.',
          ['as slow as a snail', 'like lightning', 'like peas in a pod', 'as fast as the wind'], 0,
          '', 'Which simile means moving very slowly?',
          [], ['"As slow as a snail" is a simile describing very slow movement.']),

        mkMC('ch3:mc:pattern', TAG_CH3, 'basic',
          'Auntie May is wearing a ____ dress with lots of pretty flowers on it.',
          ['floral', 'checked', 'striped', 'plain'], 0,
          '', 'Which word describes a pattern covered with flowers?',
          [], ['"Floral" means decorated with a flower pattern.']),

        mkFill('ch3:fill:insuit', TAG_CH3, 'basic',
          'The gentleman', 'the grey suit is our school principal.', 'in / with', ['in'],
          '', 'A suit is clothing → use "in".',
          [], ['Use "in" for clothes such as a suit, dress, or tracksuit.']),

        mkFill('ch3:fill:withponytail', TAG_CH3, 'basic',
          'Who is the girl', 'the long ponytail?', 'in / with', ['with'],
          '', 'A ponytail is a hairstyle → use "with".',
          [], ['Hairstyles (ponytail, pigtails, bun, curly hair) take "with".']),

        mkFill('ch3:fill:whowearing', TAG_CH3, 'standard',
          'Mia is the girl', 'a floral dress on the stage.', 'who / wear', ['who is wearing'],
          '', 'Singular "the girl" → who is + V-ing.',
          [], ['"The girl" is singular → "who is wearing".']),

        mkFill('ch3:fill:whorunning', TAG_CH3, 'advanced',
          'Those are the boys', 'around the playground.', 'who / run', ['who are running'],
          '', 'Plural "the boys" → who are + running (double the n)!',
          [], ['Plural subject → "who are" + "running" (double n).']),

        mkReorder('ch3:reo:umbrella', TAG_CH3, 'standard',
          ['The', 'woman', 'with', 'the', 'umbrella', 'is', 'my', 'aunt'], '.',
          '', 'Order: The woman + with the umbrella + is my aunt.',
          [], ['Correct order: The woman with the umbrella is my aunt.']),

        mkReorder('ch3:reo:whosboy', TAG_CH3, 'advanced',
          ["Who's", 'the', 'boy', 'who', 'is', 'feeding', 'the', 'ducks'], '?',
          '', "Order: Who's + the boy + who is feeding the ducks?",
          [], ["Correct order: Who's the boy who is feeding the ducks?"]),

        mkProof('ch3:prf:hair', TAG_CH3, 'basic',
          ['Chloe', 'is', 'the', 'girl', 'in', 'the', 'long', 'straight', 'hair'], 4, ['with'], '.',
          '', 'Hair is a body feature, not clothing!',
          [], ['Use "with" for hair and body features: in → with.']),

        mkProof('ch3:prf:double', TAG_CH3, 'advanced',
          ['Ryan', 'is', 'the', 'boy', 'who', 'he', 'is', 'singing', 'loudly'], [4, 5], ['who'], '.',
          '', 'Never repeat the subject pronoun after "who"! Tap BOTH "who" and "he" to fix.',
          [], ['Do not repeat "he" after "who": who he → who ("the boy who is singing").'])
,
        mkMC('ch3:mc:trainers', TAG_CH3, 'standard',
          'Who\'s the P.E. teacher ____ the white trainers?',
          ['in', 'with', 'on', 'at'], 0,
          '', 'Careful! Trainers (sports shoes) are footwear — they take "in", NOT "with"!',
          [], ['Footwear (shoes, sandals, boots, trainers) ALWAYS takes "in", never "with".']),

        mkMC('ch3:mc:freckles', TAG_CH3, 'basic',
          'Lucy is the girl ____ the freckles and the ponytail.',
          ['with', 'in', 'on', 'at'], 0,
          '', 'Freckles and a ponytail are body/facial features → which preposition?',
          [], ['Use "with" for facial features (freckles, moustache, beard, round face).']),

        mkMC('ch3:mc:whowears', TAG_CH3, 'advanced',
          'That boy wears glasses. His name is Jason. → Jason is the boy ____.',
          ['who wears glasses', 'who is wear glasses', 'which wears glasses', 'who he wears glasses'], 0,
          '', 'Keep the original Simple Present tense ("wears") after "who"!',
          [], ['When combining a Simple Present sentence with "who", keep the tense: "who wears glasses".']),

        mkFill('ch3:fill:whohas', TAG_CH3, 'standard',
          'Eric is the boy', 'headphones.', 'who / have', ['who has'],
          '', 'Keep Simple Present tense for singular "the boy" → who + has!',
          [], ['Singular "the boy" takes "has" in Simple Present → "who has".']),

        mkFill('ch3:fill:wholoves', TAG_CH3, 'standard',
          'Lily is the girl', 'reading storybooks.', 'who / love', ['who loves'],
          '', 'Keep Simple Present tense for singular "the girl" → who + loves!',
          [], ['Singular "the girl" takes "loves" in Simple Present → "who loves".']),

        mkReorder('ch3:reo:whowears', TAG_CH3, 'standard',
          ['Jason', 'is', 'the', 'boy', 'who', 'wears', 'glasses'], '.',
          '', 'Order: Jason + is + the boy + who wears glasses.',
          [], ['Correct order: Jason is the boy who wears glasses.']),

        mkProof('ch3:prf:trainers', TAG_CH3, 'standard',
          ["Who's", 'the', 'man', 'with', 'the', 'white', 'trainers'], 3, ['in'], '?',
          '', 'Trainers are footwear (shoes) — check the preposition!',
          [], ['Shoes and trainers take "in", not "with": with → in.']),

        mkProof('ch3:prf:vestspell', TAG_CH3, 'basic',
          ['Little', 'John', 'is', 'the', 'boy', 'with', 'the', 'red', 'vest'], 5, ['in'], '.',
          '', 'A vest is an item of clothing — check the preposition!',
          [], ['Clothing items like a vest or suit take "in": with → in.'])
,
        mkMC('ch3:mc:spaghetti', TAG_CH3, 'basic',
          'Amy\'s hair is like dry spaghetti. She is the girl with the ____ hair.',
          ['straight', 'curly', 'round', 'checked'], 0,
          '', '"Like dry spaghetti" is a simile describing what kind of hair?',
          [], ['Dry spaghetti is straight → "straight hair".']),

        mkMC('ch3:mc:waves', TAG_CH3, 'basic',
          'Bella\'s hair looks like the waves of the sea. She has ____ hair.',
          ['curly', 'straight', 'short', 'plain'], 0,
          '', '"Like the waves of the sea" describes what kind of hair?',
          [], ['Sea waves curl and bend → "curly hair".']),

        mkMC('ch3:mc:longface', TAG_CH3, 'basic',
          'Look at the cartoon! The tall clown is the man ____ the long face and curly blonde hair.',
          ['with', 'in', 'on', 'at'], 0,
          '', 'Face shape ("a long face") and hair colour ("blonde hair") are body features!',
          [], ['Use "with" for facial features and hair ("with the long face and curly blonde hair").']),

        mkMC('ch3:mc:skipping', TAG_CH3, 'standard',
          'Irene is the girl ____ in the playground right now.',
          ['who is skipping', 'who is skiping', 'who are skipping', 'which is skipping'], 0,
          '', 'Singular "the girl" → "who is" + double "p" in "skipping"!',
          [], ['skip → skipping (double the "p") → "who is skipping".']),

        mkFill('ch3:fill:vests', TAG_CH3, 'standard',
          'Both waiters are wearing smart black', 'at the restaurant.', 'vest (plural)', ['vests'],
          '', '"Both waiters" → make "vest" plural!',
          [], ['Plural of "vest" is "vests".']),

        mkFill('ch3:fill:whoflying', TAG_CH3, 'basic',
          'George is the boy', 'a kite on the hill.', 'who / fly', ['who is flying'],
          '', 'Singular "the boy" → who is + V-ing!',
          [], ['"The boy" is singular → "who is flying".']),

        mkFill('ch3:fill:whobuilding', TAG_CH3, 'standard',
          'Ada is the girl', 'a sandcastle on the beach.', 'who / build', ['who is building'],
          '', 'Singular "the girl" → who is + V-ing!',
          [], ['"The girl" is singular → "who is building".']),

        mkFill('ch3:fill:bowtie', TAG_CH3, 'standard',
          'Donald is the boy', 'the red bow tie.', 'in / with', ['in', 'with'],
          '', 'For a bow tie, "in" (or "with") is accepted!',
          [], ['Per Longman 5A, bow ties, ties, gloves, mittens, and hats accept both "in" and "with".']),

        mkReorder('ch3:reo:sandcastle', TAG_CH3, 'standard',
          ['Ada', 'is', 'the', 'girl', 'who', 'is', 'building', 'a', 'sandcastle'], '.',
          '', 'Order: Ada + is the girl + who is building a sandcastle.',
          [], ['Correct order: Ada is the girl who is building a sandcastle.']),

        mkReorder('ch3:reo:flowers', TAG_CH3, 'standard',
          ['Sandy', 'is', 'the', 'girl', 'who', 'is', 'looking', 'at', 'the', 'flowers'], '.',
          '', 'Order: Sandy + is the girl + who is looking at the flowers.',
          [], ['Correct order: Sandy is the girl who is looking at the flowers.']),

        mkProof('ch3:prf:skiping', TAG_CH3, 'advanced',
          ['Irene', 'is', 'the', 'girl', 'who', 'is', 'skiping', 'happily'], 6, ['skipping'], '.',
          '', 'Check the spelling of the V-ing form of "skip"!',
          [], ['Short vowel + single consonant doubles the final letter: skiping → skipping.'])

      ];

  function tagBank(arr, unit) {
    return arr.map(function (q) {
      return Object.assign({ id: q.key, grade: 'p5', term: 'sem1', stage: 's1', book: '5A', unit: unit }, q);
    });
  }

  global.StudyData.registerPack({
    packId: 'p5_sem1_s1_english_ch1_3',
    subject: 'english',
    scope: 'stage',
    grade: 'p5',
    term: 'sem1',
    stage: 's1',
    book: '5A',
    version: 1,
    questions: [].concat(tagBank(BANK_CH1, 'ch1'), tagBank(BANK_CH2, 'ch2'), tagBank(BANK_CH3, 'ch3'))
  });
})(window);

(function (global) {
  'use strict';
  if (!global.StudyData) return;
  const cfg = global.StudyData.getSubjectData('english').config || {};
  const { mkMC, mkFill, mkReorder, mkProof } = cfg.factories || {};
  if (!mkMC) return;

      const TAG_CH4 = { zh: 'Ch 4: Lost and found', en: 'Ch 4: Lost and found' };
      const BANK_CH4 = [
        mkMC('ch4:mc:whosepl', TAG_CH4, 'basic',
          '____ goggles are these? — They are mine.',
          ['Whose', "Who's", 'Who', 'Which'], 0,
          '',
          'Which question word asks about ownership ("belonging to whom")?',
          [],
          ['"Whose" asks about ownership, whereas "Who\'s" means "Who is".']),

        mkMC('ch4:mc:earrings', TAG_CH4, 'basic',
          'Whose silver earrings ____? — ____ hers.',
          ["are these / They're", "is this / It's", "are this / They're", "is these / It's"], 0,
          '',
          '"Earrings" is plural — match with plural verb and pronoun.',
          [],
          ['Plural noun "earrings" takes "are these" and "They\'re".']),

        mkMC('ch4:mc:belong', TAG_CH4, 'standard',
          'This leather coin purse belongs to ____. It is ____.',
          ['me / mine', 'mine / me', 'my / mine', 'I / my'], 0,
          '',
          'Use an object pronoun after "belongs to", and a possessive pronoun at the end.',
          [],
          ['"belongs to" + object pronoun "me"; standalone possessive pronoun "mine".']),

        mkMC('ch4:mc:theirs', TAG_CH4, 'standard',
          'Marcus and Leo left their rackets here. These rackets are ____.',
          ['theirs', "their's", 'their', 'them'], 0,
          '',
          'Possessive pronouns NEVER take an apostrophe!',
          [],
          ['"theirs" is the correct possessive pronoun (never "their\'s").']),

        mkMC('ch4:mc:verbpl', TAG_CH4, 'advanced',
          'Your headphones are black, and mine ____ white.',
          ['are', 'is', 'am', 'be'], 0,
          '',
          'Here, "mine" stands for "my headphones" (plural).',
          [],
          ['"Mine" refers to plural "headphones", so use the plural verb "are".']),

        mkFill('ch4:fill:hers', TAG_CH4, 'basic',
          'This is Sophia\'s hairbrush. It is', '.', 'she', ['hers'],
          '',
          'Change "she" to a possessive pronoun (no noun follows).',
          [],
          ['she → hers (possessive pronoun, no apostrophe).']),

        mkFill('ch4:fill:ours', TAG_CH4, 'basic',
          'We bought this tote bag together. It is', '.', 'we', ['ours'],
          '',
          'Change "we" to a possessive pronoun.',
          [],
          ['we → ours (possessive pronoun).']),

        mkFill('ch4:fill:yours', TAG_CH4, 'standard',
          'I forgot my mirror. May I borrow', '?', 'you', ['yours'],
          '',
          'Use the possessive pronoun for "your mirror".',
          [],
          ['you → yours (stands for "your mirror").']),

        mkFill('ch4:fill:whoseis', TAG_CH4, 'standard',
          '', 'this diamond ring? — It\'s Mum\'s.', 'Whose / be', ['Whose is'],
          '',
          'Singular item "ring" → Whose + is.',
          [],
          ['Use "Whose is" for a singular item.'], { requireCap: true }),

        mkReorder('ch4:reo:whose', TAG_CH4, 'standard',
          ['Whose', 'woollen', 'cardigan', 'is', 'this'], '?',
          '',
          'Order: Whose + item + is this?',
          [],
          ['Correct order: Whose woollen cardigan is this?']),

        mkReorder('ch4:reo:belong', TAG_CH4, 'advanced',
          ['Those', 'crystal', 'bracelets', 'belong', 'to', 'her'], '.',
          '',
          'Plural subject takes "belong to" + object pronoun "her".',
          [],
          ['Correct order: Those crystal bracelets belong to her.']),

        mkProof('ch4:prf:mine', TAG_CH4, 'standard',
          ['I', 'cannot', 'find', 'me', 'so', 'I', 'borrowed', 'his'], 3, ['mine'], '.',
          '',
          'Which pronoun means "my one" here?',
          [],
          ['Use possessive pronoun "mine" instead of object pronoun "me".']),

        mkProof('ch4:prf:goggles', TAG_CH4, 'advanced',
          ['Whose', 'swimming', 'goggles', 'is', 'these'], 3, ['are'], '?',
          '',
          '"Goggles" and "these" are plural — check the verb!',
          [],
          ['Plural noun "goggles" requires "are": is → are.']),
        mkMC('ch4:mc:his', TAG_CH4, 'basic',
          'Lucas forgot his wristband. Is this blue wristband ____?',
          ['his', 'him', "he's", 'he'], 0,
          '', 'No noun follows the blank — use the possessive pronoun for "he".',
          [], ['The possessive pronoun for "he" is "his" (same form, no noun after it).']),

        mkMC('ch4:mc:material', TAG_CH4, 'basic',
          'Mum wears a warm ____ cardigan in winter.',
          ['woollen', 'gold', 'diamond', 'plastic'], 0,
          '', 'Which material keeps you warm in a cardigan?',
          [], ['"Woollen" (made of wool) is used for warm winter cardigans and scarves.']),

        mkMC('ch4:mc:whosevs', TAG_CH4, 'standard',
          '____ the girl holding the silver mirror? — That\'s Grace.',
          ["Who's", 'Whose', 'Which', 'Whom'], 0,
          '', 'Are we asking "Who is" or "Whose"?',
          [], ['"Who\'s" = "Who is". Use "Whose" only when asking about ownership.']),

        mkMC('ch4:mc:belongpl', TAG_CH4, 'standard',
          'These purple headphones ____ to ____.',
          ['belong / us', 'belongs / us', 'belong / ours', 'belongs / ours'], 0,
          '', '"Headphones" is plural (no -s on belong), and "to" takes an object pronoun!',
          [], ['Plural subject "headphones" → "belong" (no -s).', 'After "belong to", use object pronoun "us" (not "ours").']),

        mkMC('ch4:mc:mineis', TAG_CH4, 'advanced',
          'Your student card is in your bag, and ____ is on the teacher\'s desk.',
          ['mine', 'my', 'me', "mine's"], 0,
          '', 'We need a possessive pronoun to stand for "my student card".',
          [], ['"Mine" stands for "my student card". Never add an apostrophe ("mine\'s" is wrong).']),

        mkFill('ch4:fill:theirs', TAG_CH4, 'basic',
          'Those rackets belong to Noah and Ryan. They are', '.', 'they', ['theirs'],
          '', 'Change "they" to a possessive pronoun (no apostrophe!).',
          [], ['they → theirs (possessive pronoun).']),

        mkFill('ch4:fill:his', TAG_CH4, 'basic',
          'This is Ethan\'s sunhat. It is', '.', 'he', ['his'],
          '', 'Change "he" to a possessive pronoun.',
          [], ['he → his (possessive pronoun).']),

        mkFill('ch4:fill:belongsto', TAG_CH4, 'standard',
          'That gold necklace', 'my grandmother.', 'belong + prep.', ['belongs to'],
          '', 'Singular "necklace" → add -s to "belong" + preposition "to".',
          [], ['Singular subject "That gold necklace" → "belongs to".']),

        mkFill('ch4:fill:whoseare', TAG_CH4, 'advanced',
          '', 'earmuffs are these? — They are Chloe\'s.', 'Question word', ['Whose'],
          '', 'Ask about ownership (capital letter at the start!).',
          [], ['Use "Whose" to ask who owns the earmuffs.'], { requireCap: true }),

        mkReorder('ch4:reo:earrings', TAG_CH4, 'standard',
          ['Whose', 'silver', 'earrings', 'are', 'these'], '?',
          '', 'Plural "earrings" → Whose + silver earrings + are these?',
          [], ['Correct order: Whose silver earrings are these?']),

        mkReorder('ch4:reo:theirs', TAG_CH4, 'standard',
          ['Those', 'black', 'headphones', 'are', 'theirs'], '.',
          '', 'Order: Those black headphones + are + theirs.',
          [], ['Correct order: Those black headphones are theirs.']),

        mkProof('ch4:prf:yours', TAG_CH4, 'basic',
          ['My', 'hairbrush', 'is', 'pink', 'and', "your's", 'is', 'blue'], 5, ['yours'], '.',
          '', 'Possessive pronouns NEVER have an apostrophe!',
          [], ['Remove the apostrophe: your\'s → yours.']),

        mkProof('ch4:prf:belong', TAG_CH4, 'advanced',
          ['This', 'cotton', 'tote', 'bag', 'belong', 'to', 'him'], 4, ['belongs'], '.',
          '', 'Check subject-verb agreement with singular "This cotton tote bag"!',
          [], ['Singular subject takes -s in Simple Present: belong → belongs.'])
,
        mkMC('ch4:mc:subwe', TAG_CH4, 'basic',
          'Replace the underlined words: "My sister and I" are not good at Maths. → ____ are not good at Maths.',
          ['We', 'Us', 'Our', 'Ours'], 0,
          '', '"My sister and I" is the SUBJECT of the sentence!',
          [], ['Use subject pronoun "We" to replace "My sister and I" at the start of a sentence.']),

        mkMC('ch4:mc:objus', TAG_CH4, 'standard',
          'Replace the underlined words: No one tells "my friend and me" to go in. → No one tells ____ to go in.',
          ['us', 'we', 'our', 'ours'], 0,
          '', 'It comes AFTER the verb "tells" → use an OBJECT pronoun!',
          [], ['After a verb ("tells"), use object pronoun "us" (not "we").']),

        mkMC('ch4:mc:objthem', TAG_CH4, 'basic',
          'The policeman caught "the children" crossing the road. → The policeman caught ____.',
          ['them', 'they', 'their', 'theirs'], 0,
          '', 'It comes after the verb "caught" → object pronoun for plural people!',
          [], ['Object pronoun for "the children" is "them".']),

        mkMC('ch4:mc:herssub', TAG_CH4, 'standard',
          'I think this water bottle is Amber\'s. ____ is pink and white.',
          ['Hers', 'Her', 'She', "Her's"], 0,
          '', 'No noun follows the blank — we mean "Her water bottle"!',
          [], ['Possessive pronoun "Hers" stands for "Her water bottle".']),

        mkMC('ch4:mc:isthisyours', TAG_CH4, 'basic',
          'A: Is this watch ____?   B: Yes, it\'s ____.',
          ['yours / mine', 'your / my', 'yours / my', 'you / mine'], 0,
          '', 'Both blanks have NO noun after them → use possessive pronouns!',
          [], ['Use possessive pronouns "yours" and "mine" when no noun follows.']),

        mkMC('ch4:mc:arethese', TAG_CH4, 'standard',
          'A: Are these diamond rings ____?   B: Yes, ____.',
          ["yours / they're ours", "yours / it's ours", "your / they're our", "yours / they're us"], 0,
          '', '"Diamond rings" is plural → "they\'re" + possessive pronoun "ours"!',
          [], ['Plural "diamond rings" takes "they\'re" + possessive pronoun "ours".']),

        mkFill('ch4:fill:objhim', TAG_CH4, 'basic',
          'I am very proud of my father. I am proud of', '.', 'replace "my father"', ['him'],
          '', 'After the preposition "of", use the object pronoun for "my father"!',
          [], ['Object pronoun for "my father" is "him".']),

        mkFill('ch4:fill:notours', TAG_CH4, 'standard',
          'Are these gloves yours? — No, they', '.', 'not / we', ["aren't ours", 'are not ours'],
          '', 'Plural negative ("aren\'t") + possessive pronoun for "we" ("ours")!',
          [], ['Plural negative reply: "No, they aren\'t ours." (or "are not ours").']),

        mkReorder('ch4:reo:isthis', TAG_CH4, 'basic',
          ['Is', 'this', 'silver', 'necklace', 'yours'], '?',
          '', 'Order: Is + this + silver necklace + yours?',
          [], ['Correct order: Is this silver necklace yours?'])
,
        mkMC('ch4:mc:defmirror', TAG_CH4, 'basic',
          'Guess the item: You look into this glass object to see your face.',
          ['a mirror', 'a hairbrush', 'a cardigan', 'a coin purse'], 0,
          '', 'Which everyday object reflects your face?',
          [], ['"A mirror" is used to see your reflection.']),

        mkMC('ch4:mc:defracket', TAG_CH4, 'basic',
          'Guess the item: You hold this sports equipment to hit a ball in tennis or badminton.',
          ['a racket', 'goggles', 'headphones', 'a bracelet'], 0,
          '', 'Which object is used to play tennis or badminton?',
          [], ['"A racket" is used for tennis and badminton.']),

        mkMC('ch4:mc:defgoggles', TAG_CH4, 'basic',
          'Guess the item: Swimmers wear these over their eyes to protect them underwater.',
          ['goggles', 'earrings', 'a hair clip', 'a necklace'], 0,
          '', 'Which plural item protects your eyes when swimming?',
          [], ['"Goggles" (always plural, no "a") protect your eyes underwater.']),

        mkMC('ch4:mc:material2', TAG_CH4, 'standard',
          'Dad bought a shiny ____ watch and a brown ____ wallet for his trip.',
          ['silver / leather', 'woollen / cotton', 'cotton / diamond', 'leather / crystal'], 0,
          '', 'Watches are often metal (gold/silver), and wallets/purses are often made of what?',
          [], ['"Silver" (metal) fits a watch, and "leather" fits a wallet or coin purse.']),

        mkMC('ch4:mc:material3', TAG_CH4, 'standard',
          'In summer, I prefer wearing a cool ____ top instead of a thick ____ cardigan.',
          ['cotton / woollen', 'woollen / cotton', 'leather / gold', 'silver / diamond'], 0,
          '', 'Which material is light and cool for summer, and which is thick and warm for winter?',
          [], ['"Cotton" is light and breathable for summer; "woollen" is warm for winter.']),

        mkMC('ch4:mc:qmine', TAG_CH4, 'basic',
          'A: Are these earrings yours?   B: Yes, ____.',
          ["they're mine", "it's mine", "they're my", "it's my"], 0,
          '', '"Earrings" is plural → "they\'re" + possessive pronoun "mine"!',
          [], ['Plural "earrings" takes "they\'re" + standalone possessive pronoun "mine".']),

        mkFill('ch4:fill:defhairbrush', TAG_CH4, 'basic',
          'You use this object to make your hair neat and tidy. It is', '.', 'a + item', ['a hairbrush'],
          '', 'Include the article "a" + the 1-word item name!',
          [], ['Singular item: "a hairbrush".']),

        mkFill('ch4:fill:defpurse', TAG_CH4, 'standard',
          'You keep your coins and small notes inside this little bag. It is', '.', 'a + 2 words', ['a coin purse'],
          '', 'Include "a" + the 2-word item name!',
          [], ['Singular item: "a coin purse".']),

        mkFill('ch4:fill:notmine', TAG_CH4, 'standard',
          'Is this backpack yours? — No, it', '.', 'not / I', ["isn't mine", 'is not mine'],
          '', 'Singular negative ("isn\'t") + possessive pronoun for "I" ("mine")!',
          [], ['Singular negative answer: "No, it isn\'t mine." (or "is not mine").']),

        mkReorder('ch4:reo:hairclips', TAG_CH4, 'standard',
          ['Are', 'these', 'hair', 'clips', 'yours'], '?',
          '', 'Order: Are + these + hair clips + yours?',
          [], ['Correct order: Are these hair clips yours?']),

        mkReorder('ch4:reo:notminetheirs', TAG_CH4, 'advanced',
          ['They', "aren't", 'mine', 'because', 'they', 'are', 'theirs'], '.',
          '', "Order: They aren't mine + because + they are theirs.",
          [], ["Correct order: They aren't mine because they are theirs."]),

        mkProof('ch4:prf:isearrings', TAG_CH4, 'basic',
          ['Is', 'these', 'crystal', 'earrings', 'yours'], 0, ['Are'], '?',
          '', '"These crystal earrings" is plural — check the first word!',
          [], ['Plural "these earrings" requires "Are": Is → Are.'])

      ];


      // ==========================================
      // Module 3 — Chapter 5: Going on a tour
      // ==========================================
      const TAG_CH5 = { zh: 'Ch 5: Going on a tour', en: 'Ch 5: Going on a tour' };
      const BANK_CH5 = [
        mkMC('ch5:mc:yet', TAG_CH5, 'basic',
          'Have you printed out the e-ticket ____?',
          ['yet', 'already', 'just', 'never'], 0,
          '',
          'Which word goes at the end of a Present Perfect question?',
          [],
          ['Use "yet" at the end of questions and negative sentences.']),

        mkMC('ch5:mc:already', TAG_CH5, 'basic',
          'Dad has ____ exchanged some money at the bank.',
          ['already', 'yet', 'ever', 'ago'], 0,
          '',
          'Which word goes between "has" and the past participle in a positive sentence?',
          [],
          ['"Already" is used in positive sentences between "has/have" and the past participle.']),

        mkMC('ch5:mc:vocab', TAG_CH5, 'basic',
          'Before going to Thailand, we should ____ about the country online.',
          ['search for information', 'pack the e-ticket', 'do some souvenirs', 'book a postcard'], 0,
          '',
          'Which phrase means looking up details online before a trip?',
          [],
          ['The correct tour preparation phrase is "search for information".']),

        mkMC('ch5:mc:neg', TAG_CH5, 'standard',
          'Chloe ____ her suitcase yet. She will do it tonight.',
          ["hasn't packed", "haven't packed", "didn't packed", "hasn't pack"], 0,
          '',
          'Singular subject "Chloe" + "yet" → Present Perfect negative.',
          [],
          ['"Chloe" is singular and "yet" signals Present Perfect negative → "hasn\'t packed".']),

        mkMC('ch5:mc:phonics', TAG_CH5, 'standard',
          'Phonics (oi / oy): Which word has the SAME vowel sound as "enjoy"?',
          ['coin', 'tour', 'boat', 'book'], 0,
          '',
          'Both "oi" and "oy" make the /ɔɪ/ sound.',
          [],
          ['"enjoy" and "coin" share the /ɔɪ/ vowel sound.']),

        mkFill('ch5:fill:just', TAG_CH5, 'basic',
          'We', 'our lunch. Let\'s go sightseeing now!', 'just / finish', ['have just finished'],
          '',
          'Subject "We" takes "have", with "just" placed before the past participle.',
          [],
          ['Present Perfect with "just": We + have + just + finished.']),

        mkFill('ch5:fill:bought', TAG_CH5, 'standard',
          'Has Auntie', 'any souvenirs for us yet?', 'buy', ['bought'],
          '',
          'What is the past participle of "buy"?',
          [],
          ['Irregular verb: buy → bought → bought.']),

        mkFill('ch5:fill:written', TAG_CH5, 'advanced',
          'Ryan has already', 'three postcards to his friends.', 'write', ['written'],
          '',
          'Be careful with the spelling of the past participle of "write"!',
          [],
          ['Irregular verb: write → wrote → written (not "wrote").']),

        mkFill('ch5:fill:havent', TAG_CH5, 'standard',
          'I', 'a local tour yet.', 'not / book', ["haven't booked", 'have not booked'],
          '',
          'Subject "I" + negative Present Perfect of "book".',
          [],
          ['Present Perfect negative with "I": "haven\'t booked" (or "have not booked").']),

        mkReorder('ch5:reo:yet', TAG_CH5, 'standard',
          ['Have', 'you', 'packed', 'your', 'suitcase', 'yet'], '?',
          '',
          'Question order: Have + subject + p.p. + object + yet?',
          [],
          ['Correct order: Have you packed your suitcase yet?']),

        mkReorder('ch5:reo:already', TAG_CH5, 'advanced',
          ['Mum', 'has', 'already', 'printed', 'out', 'the', 'e-ticket'], '.',
          '',
          'Order: Mum + has + already + printed out + the e-ticket.',
          [],
          ['Place "already" between "has" and "printed out".']),

        mkProof('ch5:prf:wrote', TAG_CH5, 'standard',
          ['Mia', 'has', 'already', 'wrote', 'her', 'packing', 'list'], 3, ['written'], '.',
          '',
          'After "has", use the past participle, not the simple past!',
          [],
          ['Past participle of "write" is "written": wrote → written.']),

        mkProof('ch5:prf:already', TAG_CH5, 'advanced',
          ['Ethan', "hasn't", 'exchanged', 'any', 'money', 'already'], 5, ['yet'], '.',
          '',
          'Check the word at the end of this negative sentence!',
          [],
          ['Use "yet" (not "already") at the end of a negative sentence.']),
        mkMC('ch5:mc:just', TAG_CH5, 'basic',
          'Hurry! The tour bus has ____ arrived at the hotel entrance.',
          ['just', 'yet', 'ever', 'ago'], 0,
          '', 'Which word means "a very short time ago" in a positive sentence?',
          [], ['Use "just" between "has/have" and the past participle for something that happened moments ago.']),

        mkMC('ch5:mc:vocab2', TAG_CH5, 'basic',
          'Before boarding the plane, passengers must ____ for safety.',
          ['fasten their seat belts', 'send postcards', 'buy souvenirs', 'book a local tour'], 0,
          '', 'Which action is required for safety on an aeroplane?',
          [], ['"Fasten their seat belts" is an essential flight safety rule.']),

        mkMC('ch5:mc:havehas', TAG_CH5, 'basic',
          '____ your parents packed their suitcases yet?',
          ['Have', 'Has', 'Did', 'Are'], 0,
          '', '"Your parents" is plural, and "yet" signals Present Perfect!',
          [], ['Plural subject "your parents" takes "Have" in Present Perfect questions.']),

        mkMC('ch5:mc:ppirregular', TAG_CH5, 'standard',
          'Sophia has already ____ her grandmother a postcard from Osaka.',
          ['sent', 'send', 'sended', 'sending'], 0,
          '', 'What is the past participle of "send"?',
          [], ['Irregular verb: send → sent → sent.']),

        mkMC('ch5:mc:phonics2', TAG_CH5, 'standard',
          'Phonics (oi / oy): Which word does NOT have the /ɔɪ/ sound?',
          ['going', 'boil', 'royal', 'noise'], 0,
          '', 'Say each word aloud: boil, royal, noise all have /ɔɪ/.',
          [], ['"going" has /əʊɪ/, while boil, royal, and noise all have /ɔɪ/.']),

        mkFill('ch5:fill:already', TAG_CH5, 'basic',
          'Dad', 'a local tour for our family.', 'already / book', ['has already booked'],
          '', 'Singular "Dad" → has + already + booked.',
          [], ['Present Perfect with "already": Dad + has + already + booked.']),

        mkFill('ch5:fill:spoken', TAG_CH5, 'standard',
          'Have you', 'to any local people in Japan yet?', 'speak', ['spoken'],
          '', 'What is the past participle of "speak"?',
          [], ['Irregular verb: speak → spoke → spoken.']),

        mkFill('ch5:fill:made', TAG_CH5, 'standard',
          'Marcus has already', 'two travel videos of our trip.', 'make', ['made'],
          '', 'What is the past participle of "make"?',
          [], ['Irregular verb: make → made → made.']),

        mkFill('ch5:fill:done', TAG_CH5, 'advanced',
          'We', 'any sightseeing yet because it is raining.', 'not / do', ["haven't done", 'have not done'],
          '', '"We" + negative Present Perfect + past participle of "do"!',
          [], ['do → did → done. Negative with "We": haven\'t done (or have not done).']),

        mkReorder('ch5:reo:just', TAG_CH5, 'basic',
          ['She', 'has', 'just', 'exchanged', 'some', 'money'], '.',
          '', 'Order: She + has + just + exchanged + some money.',
          [], ['Correct order: She has just exchanged some money.']),

        mkReorder('ch5:reo:notyet', TAG_CH5, 'standard',
          ['We', "haven't", 'met', 'our', 'relatives', 'yet'], '.',
          '', "Order: We + haven't + met + our relatives + yet.",
          [], ["Correct order: We haven't met our relatives yet."]),

        mkProof('ch5:prf:eaten', TAG_CH5, 'standard',
          ['Have', 'you', 'ate', 'any', 'local', 'food', 'yet'], 2, ['eaten'], '?',
          '', 'Use the past participle of "eat" after "Have you"!',
          [], ['Irregular verb: eat → ate → eaten (ate → eaten).']),

        mkProof('ch5:prf:have', TAG_CH5, 'advanced',
          ['Ryan', 'have', 'just', 'printed', 'out', 'his', 'hotel', 'voucher'], 1, ['has'], '.',
          '', 'Check the helping verb with singular subject "Ryan"!',
          [], ['Singular subject "Ryan" takes "has" (not "have"): have → has.'])
,
        mkMC('ch5:mc:qa1', TAG_CH5, 'basic',
          'A: Have you packed your suitcase yet?   B: Yes, I ____.',
          ['have', 'has', 'did', 'am'], 0,
          '', 'Match the short answer with the helping verb in "Have you ...?"!',
          [], ['Questions starting with "Have you ...?" take the short answer "Yes, I have." / "No, I haven\'t."']),

        mkMC('ch5:mc:qa2', TAG_CH5, 'basic',
          'A: Has Dad exchanged any Japanese yen yet?   B: No, he ____.',
          ["hasn't", "haven't", "didn't", "isn't"], 0,
          '', 'Match the negative short answer with "Has Dad ...?"!',
          [], ['Questions with "Has he/Dad ...?" take the negative short answer "No, he hasn\'t."']),

        mkMC('ch5:mc:alreadyend', TAG_CH5, 'standard',
          'We don\'t need to print the e-tickets now. Mum has printed them out ____.',
          ['already', 'yet', 'just', 'ever'], 0,
          '', 'In a positive sentence, which word can also be placed at the very end?',
          [], ['"Already" can go between "has/have" and the p.p., OR at the end of a positive sentence.']),

        mkMC('ch5:mc:ppchoose', TAG_CH5, 'standard',
          'My sister has already ____ a nice hotel near the beach.',
          ['chosen', 'chose', 'choose', 'choosed'], 0,
          '', 'What is the past participle of "choose"?',
          [], ['Irregular verb: choose → chose → chosen.']),

        mkMC('ch5:mc:ppforget', TAG_CH5, 'advanced',
          'Oh no! Uncle Ben has ____ to bring his passport to the airport!',
          ['forgotten', 'forgot', 'forget', 'forgetting'], 0,
          '', 'What is the past participle of "forget"? (double t!)',
          [], ['Irregular verb: forget → forgot → forgotten.']),

        mkMC('ch5:mc:vocab3', TAG_CH5, 'basic',
          'When we arrive in Tokyo, we will ____ to visit the famous shrines and gardens.',
          ['do some sightseeing', 'pack our e-tickets', 'fasten our suitcases', 'exchange our postcards'], 0,
          '', 'Which phrase means visiting famous places as a tourist?',
          [], ['"Do some sightseeing" means visiting interesting places while on a tour.']),

        mkMC('ch5:mc:phonics3', TAG_CH5, 'standard',
          'Phonics (oi / oy): Which pair of words BOTH have the /ɔɪ/ sound?',
          ['toy / join', 'boy / boat', 'coin / coat', 'point / tour'], 0,
          '', 'Check that BOTH words contain the /ɔɪ/ sound (oi / oy)!',
          [], ['Both "toy" (oy) and "join" (oi) share the /ɔɪ/ vowel sound.']),

        mkFill('ch5:fill:read', TAG_CH5, 'basic',
          'I', 'the guidebook about Thailand already.', 'have / read', ['have read'],
          '', 'Subject "I" + Present Perfect of "read" (same spelling: read → read → read)!',
          [], ['Irregular verb: read → read → read. With "I" → "have read".']),

        mkFill('ch5:fill:given', TAG_CH5, 'standard',
          'The tour guide has just', 'each student a map of the museum.', 'give', ['given'],
          '', 'What is the past participle of "give"?',
          [], ['Irregular verb: give → gave → given.']),

        mkFill('ch5:fill:found', TAG_CH5, 'basic',
          'Have you', 'your missing boarding pass yet?', 'find', ['found'],
          '', 'What is the past participle of "find"?',
          [], ['Irregular verb: find → found → found.']),

        mkFill('ch5:fill:notpacked', TAG_CH5, 'standard',
          'My cousins', 'their luggage yet.', 'not / pack', ["haven't packed", 'have not packed'],
          '', '"My cousins" is plural + "yet" → Present Perfect negative!',
          [], ['Plural subject "My cousins" → "haven\'t packed" (or "have not packed").']),

        mkFill('ch5:fill:justlanded', TAG_CH5, 'standard',
          'Look at the screen! Our flight', 'at the airport.', 'just / land', ['has just landed'],
          '', 'Singular "Our flight" → has + just + landed!',
          [], ['Present Perfect with "just": Our flight + has + just + landed.']),

        mkFill('ch5:fill:worn', TAG_CH5, 'advanced',
          'Chloe has already', 'her new sunhat twice on this tour.', 'wear', ['worn'],
          '', 'What is the past participle of "wear"?',
          [], ['Irregular verb: wear → wore → worn.']),

        mkReorder('ch5:reo:search', TAG_CH5, 'standard',
          ['Have', 'they', 'searched', 'for', 'information', 'online', 'yet'], '?',
          '', 'Order: Have + they + searched for information online + yet?',
          [], ['Correct order: Have they searched for information online yet?']),

        mkReorder('ch5:reo:justbuy', TAG_CH5, 'advanced',
          ['Dad', 'has', 'just', 'bought', 'four', 'train', 'tickets'], '.',
          '', 'Order: Dad + has + just + bought + four train tickets.',
          [], ['Correct order: Dad has just bought four train tickets.']),

        mkProof('ch5:prf:buy', TAG_CH5, 'basic',
          ['Mum', 'has', 'already', 'buy', 'some', 'souvenirs', 'for', 'Grandma'], 3, ['bought'], '.',
          '', 'After "has already", use the past participle of "buy"!',
          [], ['Irregular verb: buy → bought → bought (buy → bought).']),

        mkProof('ch5:prf:haspl', TAG_CH5, 'standard',
          ['Has', 'your', 'parents', 'checked', 'the', 'weather', 'report', 'yet'], 0, ['Have'], '?',
          '', '"Your parents" is plural — check the first word!',
          [], ['Plural subject "your parents" takes "Have": Has → Have.']),

        mkProof('ch5:prf:yetpos', TAG_CH5, 'advanced',
          ['We', 'have', 'yet', 'visited', 'the', 'famous', 'night', 'market'], 2, ['already', 'just'], '.',
          '', 'This is a POSITIVE sentence — we cannot put "yet" between "have" and the p.p.!',
          [], ['Use "already" (or "just") in positive sentences, not "yet": yet → already.'])
,
        mkMC('ch5:mc:swept', TAG_CH5, 'basic',
          'Jenny is very helpful. She ____ already ____ the living room floor.',
          ['has / swept', 'have / swept', 'has / sweeped', 'has / sweep'], 0,
          '', 'Singular "She" + past participle of "sweep"!',
          [], ['Irregular verb: sweep → swept → swept. With "She" → "has swept".']),

        mkMC('ch5:mc:hung', TAG_CH5, 'standard',
          'Dad ____ already ____ up the wet washing on the balcony.',
          ['has / hung', 'has / hanged', 'have / hung', 'has / hang'], 0,
          '', 'What is the past participle of "hang" (for clothes)?',
          [], ['Irregular verb: hang → hung → hung. With "Dad" → "has hung".']),

        mkMC('ch5:mc:blown', TAG_CH5, 'standard',
          'Has Kenny ____ up the colourful balloons for the party yet?',
          ['blown', 'blew', 'blow', 'blowed'], 0,
          '', 'What is the past participle of "blow"?',
          [], ['Irregular verb: blow → blew → blown.']),

        mkMC('ch5:mc:thrown', TAG_CH5, 'standard',
          'Ben has already ____ away the old newspapers.',
          ['thrown', 'threw', 'throw', 'throwed'], 0,
          '', 'What is the past participle of "throw"?',
          [], ['Irregular verb: throw → threw → thrown.']),

        mkMC('ch5:mc:ironed', TAG_CH5, 'basic',
          'Have you ____ the school uniforms yet? — Yes, I\'ve already done it.',
          ['ironed', 'iron', 'ironing', 'irons'], 0,
          '', '"Iron" is a regular verb — add "-ed" after "Have you"!',
          [], ['Regular past participle: iron → ironed.']),

        mkFill('ch5:fill:tidied', TAG_CH5, 'basic',
          'I', 'my bedroom and swept the floor already.', 'have / tidy', ['have tidied'],
          '', 'Change "-y" to "-ied" for "tidy"!',
          [], ['Regular verb ending in consonant + y: tidy → tidied → "have tidied".']),

        mkFill('ch5:fill:folded', TAG_CH5, 'basic',
          'Molly', 'all the clean towels neatly.', 'has / fold', ['has folded'],
          '', 'Regular verb "fold" + singular "Molly"!',
          [], ['Singular "Molly" → "has folded".']),

        mkFill('ch5:fill:fed', TAG_CH5, 'standard',
          'Have you', 'the dog yet? — No, I haven\'t.', 'feed', ['fed'],
          '', 'What is the past participle of "feed"?',
          [], ['Irregular verb: feed → fed → fed.']),

        mkFill('ch5:fill:had', TAG_CH5, 'standard',
          'Grandpa', 'his afternoon tea already.', 'has / have', ['has had'],
          '', 'Yes, "has" (helping verb) + "had" (past participle of "have")!',
          [], ['Irregular verb: have → had → had. Present Perfect: "has had".']),

        mkReorder('ch5:reo:balloon', TAG_CH5, 'standard',
          ['Has', 'Kenny', 'blown', 'up', 'the', 'balloon', 'yet'], '?',
          '', 'Order: Has + Kenny + blown up + the balloon + yet?',
          [], ['Correct order: Has Kenny blown up the balloon yet?']),

        mkReorder('ch5:reo:ironed', TAG_CH5, 'standard',
          ['I', 'have', 'already', 'ironed', 'the', 'clothes'], '.',
          '', 'Order: I + have + already + ironed + the clothes.',
          [], ['Correct order: I have already ironed the clothes.']),

        mkProof('ch5:prf:threw', TAG_CH5, 'standard',
          ['Dad', 'has', 'already', 'threw', 'away', 'the', 'rubbish'], 3, ['thrown'], '.',
          '', 'After "has already", use the past participle of "throw"!',
          [], ['Irregular verb: throw → threw → thrown (threw → thrown).']),

        mkProof('ch5:prf:blew', TAG_CH5, 'advanced',
          ['Kenny', "hasn't", 'blew', 'up', 'the', 'balloons', 'yet'], 2, ['blown'], '.',
          '', 'After "hasn\'t", use the past participle of "blow"!',
          [], ['Irregular verb: blow → blew → blown (blew → blown).'])

      ];

      // ==========================================
      // Module 3 — Chapter 6: Travel fun
      // ==========================================
      const TAG_CH6 = { zh: 'Ch 6: Travel fun', en: 'Ch 6: Travel fun' };
      const BANK_CH6 = [
        mkMC('ch6:mc:ever', TAG_CH6, 'basic',
          'Have you ____ been to Japan? — Yes, I have been there twice.',
          ['ever', 'never', 'yet', 'yesterday'], 0,
          '',
          'Which word means "at any time in your life" in a question?',
          [],
          ['Use "ever" in Present Perfect questions to ask about life experience.']),

        mkMC('ch6:mc:times', TAG_CH6, 'basic',
          'How many times have you visited Thailand? — ____.',
          ['Twice', 'Two times', 'One time', 'Second'], 0,
          '',
          'What is the correct word for 2 times?',
          [],
          ['Use "Once" (1 time) and "Twice" (2 times), not "two times".']),

        mkMC('ch6:mc:beengone', TAG_CH6, 'standard',
          'Uncle Tom is not in Hong Kong now. He ____ to London on a business trip.',
          ['has gone', 'has been', 'have gone', 'went has'], 0,
          '',
          'He is NOT back yet — choose between "has been" and "has gone"!',
          [],
          ['"has gone to" means he went there and is still there; "has been to" means he has returned.']),

        mkMC('ch6:mc:ppvspast', TAG_CH6, 'standard',
          'I ____ to Tokyo twice. I ____ sushi at a fish market there last summer.',
          ['have been / ate', 'went / have eaten', 'have been / have eaten', 'am / ate'], 0,
          '',
          'Sentence 1: life experience (twice → Present Perfect). Sentence 2: specific past time (last summer → Simple Past).',
          [],
          ['"twice" → Present Perfect ("have been"); "last summer" → Simple Past ("ate").']),

        mkMC('ch6:mc:phonics', TAG_CH6, 'standard',
          'Phonics (ch): In which word does "ch" make the /k/ sound (like "school")?',
          ['character', 'chocolate', 'cheese', 'chair'], 0,
          '',
          'Which word has the hard /k/ sound for "ch", like in "school"?',
          [],
          ['"ch" sounds like /k/ in "character" (and Christmas, school, choir).']),

        mkFill('ch6:fill:never', TAG_CH6, 'basic',
          'No, I have', 'been to a chocolate factory before.', 'never / ever', ['never'],
          '',
          'Use "never" (with positive "have") to mean not even once.',
          [],
          ['Use "have never been" (never combine "haven\'t" with "never").']),

        mkFill('ch6:fill:taken', TAG_CH6, 'standard',
          'Have you ever', 'a ride in a hot-air balloon?', 'take', ['taken'],
          '',
          'What is the past participle of "take"?',
          [],
          ['Irregular verb: take → took → taken.']),

        mkFill('ch6:fill:visited', TAG_CH6, 'standard',
          'We', 'a fishing village when we went to Japan in 2024.', 'visit', ['visited'],
          '',
          '"In 2024" is a specific past time → Simple Past tense!',
          [],
          ['Specific past time "in 2024" requires Simple Past → "visited".']),

        mkFill('ch6:fill:howmany', TAG_CH6, 'advanced',
          '', 'have you been to Korea? — Three times.', 'How ... times', ['How many times'],
          '',
          'Which 3-word question phrase asks for the number of times?',
          [],
          ['Use "How many times" to ask about the number of times.'], { requireCap: true }),

        mkReorder('ch6:reo:ever', TAG_CH6, 'basic',
          ['Have', 'you', 'ever', 'explored', 'a', 'cave'], '?',
          '',
          'Question order: Have + you + ever + p.p. + object?',
          [],
          ['Correct order: Have you ever explored a cave?']),

        mkReorder('ch6:reo:past', TAG_CH6, 'advanced',
          ['She', 'watched', 'a', 'play', 'at', 'a', 'theatre', 'last', 'year'], '.',
          '',
          'Order: She + watched + a play + at a theatre + last year.',
          [],
          ['Correct order: She watched a play at a theatre last year.']),

        mkProof('ch6:prf:times', TAG_CH6, 'basic',
          ['I', 'have', 'visited', 'that', 'castle', 'two', 'times'], [5, 6], ['twice'], '.',
          '',
          'Tap BOTH words ("two" and "times") to replace them with one word!',
          [],
          ['In English, we say "once" (1 time) and "twice" (2 times) instead of "two times".', 'Correction: two times → twice.']),

        mkProof('ch6:prf:never', TAG_CH6, 'standard',
          ['Lucas', "hasn't", 'never', 'eaten', 'roast', 'turkey', 'before'], 1, ['has'], '.',
          '',
          'We already have "never" in the sentence — avoid double negation!',
          [],
          ['Do not use "hasn\'t" with "never": hasn\'t → has.']),

        mkProof('ch6:prf:goes', TAG_CH6, 'advanced',
          ['Noah', 'has', 'never', 'went', 'skiing', 'in', 'his', 'life'], 3, ['gone', 'been'], '.',
          '',
          'After "has", change the simple past "went" to a past participle!',
          [],
          ['Use past participle "gone" (or "been") after "has": went → gone.']),
        mkMC('ch6:mc:food', TAG_CH6, 'basic',
          'When we visited Thailand, we ate delicious ____.',
          ['pineapple fried rice', 'roast turkey', 'fish and chips', 'roast goose'], 0,
          '', 'Which dish is a famous Thai speciality from Book 5A Ch 6?',
          [], ['Pineapple fried rice is a classic Thai dish taught in Ch 6.']),

        mkMC('ch6:mc:once', TAG_CH6, 'basic',
          'Have you ever ridden in a hot-air balloon? — Yes, ____.',
          ['once', 'one time', 'first time', 'a once'], 0,
          '', 'What is the natural English word for "1 time"?',
          [], ['Use "once" for 1 time and "twice" for 2 times (not "one time").']),

        mkMC('ch6:mc:been2', TAG_CH6, 'standard',
          'Chloe is showing us her photos from Korea. She ____ to Korea three times.',
          ['has been', 'has gone', 'have been', 'went'], 0,
          '', 'She is right here showing photos (she has returned) + "three times"!',
          [], ['Use "has been to" when someone visited a place and has already returned.']),

        mkMC('ch6:mc:detailpast', TAG_CH6, 'standard',
          'A: Have you ever visited a castle?  B: Yes! I ____ a tour at a castle in 2023.',
          ['went on', 'have gone on', 'go on', 'have been on'], 0,
          '', 'Speaker B gives a specific past year ("in 2023")!',
          [], ['Specific past time ("in 2023") requires Simple Past → "went on".']),

        mkMC('ch6:mc:phonics2', TAG_CH6, 'advanced',
          'Phonics (ch): Which pair of words BOTH have the /k/ sound for "ch"?',
          ['Christmas / choir', 'chocolate / school', 'stomach / peach', 'chair / character'], 0,
          '', 'Remember: Christmas, choir, school, character, stomach all have /k/!',
          [], ['Both "Christmas" and "choir" pronounce "ch" as /k/.']),

        mkFill('ch6:fill:ridden', TAG_CH6, 'standard',
          'Has Leo ever', 'a camel in the desert?', 'ride', ['ridden'],
          '', 'What is the past participle of "ride"? (double d!)',
          [], ['Irregular verb: ride → rode → ridden.']),

        mkFill('ch6:fill:flown', TAG_CH6, 'standard',
          'I have never', 'in a helicopter before.', 'fly', ['flown'],
          '', 'What is the past participle of "fly"?',
          [], ['Irregular verb: fly → flew → flown.']),

        mkFill('ch6:fill:took', TAG_CH6, 'basic',
          'Yesterday, we', 'photos with cartoon characters at the theme park.', 'take', ['took'],
          '', '"Yesterday" is a specific past time → Simple Past of "take"!',
          [], ['Specific past time "Yesterday" → Simple Past: take → took.']),

        mkFill('ch6:fill:seen', TAG_CH6, 'advanced',
          'Have you ever', 'dolphins at an aquarium?', 'see', ['seen'],
          '', 'What is the past participle of "see"?',
          [], ['Irregular verb: see → saw → seen.']),

        mkReorder('ch6:reo:howmany', TAG_CH6, 'standard',
          ['How', 'many', 'times', 'have', 'you', 'been', 'to', 'Japan'], '?',
          '', 'Order: How many times + have + you + been + to Japan?',
          [], ['Correct order: How many times have you been to Japan?']),

        mkReorder('ch6:reo:never', TAG_CH6, 'basic',
          ['I', 'have', 'never', 'visited', 'a', 'chocolate', 'factory'], '.',
          '', 'Order: I + have + never + visited + a chocolate factory.',
          [], ['Correct order: I have never visited a chocolate factory.']),

        mkProof('ch6:prf:onetime', TAG_CH6, 'basic',
          ['Mia', 'has', 'been', 'to', 'Australia', 'one', 'time'], [5, 6], ['once'], '.',
          '', 'Tap BOTH words ("one" and "time") to replace them with one word!',
          [], ['Say "once" instead of "one time": one time → once.']),

        mkProof('ch6:prf:wentyear', TAG_CH6, 'advanced',
          ['We', 'have', 'visited', 'a', 'fishing', 'village', 'last', 'month'], [1, 2], ['visited'], '.',
          '', '"Last month" is a specific past time! Tap BOTH "have" and "visited" to change to Simple Past.',
          [], ['With a specific past time ("last month"), use Simple Past: have visited → visited.'])
,
        mkMC('ch6:mc:beenvsgone2', TAG_CH6, 'standard',
          'Where is Grace? — She ____ to the souvenir shop. She will be back in ten minutes.',
          ['has gone', 'has been', 'have gone', 'went'], 0,
          '', 'She is NOT back yet ("will be back in ten minutes") → has gone or has been?',
          [], ['Use "has gone to" because Grace is still at the shop and has not returned yet.']),

        mkMC('ch6:mc:beenvsgone3', TAG_CH6, 'standard',
          'Marcus knows Tokyo very well because he ____ there four times.',
          ['has been', 'has gone', 'have been', 'was going'], 0,
          '', 'He visited Tokyo and came back (life experience: "four times")!',
          [], ['Use "has been" for places someone has visited and returned from.']),

        mkMC('ch6:mc:contrast1', TAG_CH6, 'standard',
          'A: ____ you ever ____ a camel?   B: Yes, I ____ one in Egypt two years ago.',
          ['Have / ridden / rode', 'Did / ride / have ridden', 'Have / rode / ridden', 'Do / ride / rode'], 0,
          '', 'Question: "ever" → Present Perfect (Have + ridden). Reply: "two years ago" → Simple Past (rode)!',
          [], ['"ever" takes Present Perfect ("Have ... ridden"); "two years ago" takes Simple Past ("rode").']),

        mkMC('ch6:mc:contrast2', TAG_CH6, 'advanced',
          'Sophia ____ never ____ skiing before, so she ____ excited when it snowed last winter.',
          ['has / gone / was', 'has / went / was', 'have / gone / is', 'did / go / was'], 0,
          '', 'Part 1: "never ... before" → Present Perfect (has gone). Part 2: "last winter" → Simple Past (was)!',
          [], ['"never ... before" → "has never gone"; "last winter" → Simple Past "was".']),

        mkMC('ch6:mc:food2', TAG_CH6, 'basic',
          'In England, many tourists love eating ____ by the seaside.',
          ['fish and chips', 'pineapple fried rice', 'dim sum', 'kimchi'], 0,
          '', 'Which dish is a traditional British seaside meal?',
          [], ['"Fish and chips" is a famous traditional dish in England.']),

        mkMC('ch6:mc:everneg', TAG_CH6, 'basic',
          'Have you ever watched a play at a theatre? — No, ____.',
          ['never', 'ever', 'once', 'already'], 0,
          '', 'Which single word means "not even once" after "No,"?',
          [], ['Use "never" for a negative life-experience answer ("No, never.").']),

        mkMC('ch6:mc:phonics3', TAG_CH6, 'standard',
          'Phonics (ch): Which word has a DIFFERENT "ch" sound from "Christmas"?',
          ['church', 'school', 'stomach', 'character'], 0,
          '', 'Christmas, school, stomach, character all have /k/. Which word has /tʃ/?',
          [], ['"church" pronounces "ch" as /tʃ/, while Christmas, school, stomach, and character have /k/.']),

        mkFill('ch6:fill:eaten', TAG_CH6, 'basic',
          'Have you ever', 'roast turkey at Christmas?', 'eat', ['eaten'],
          '', 'What is the past participle of "eat"?',
          [], ['Irregular verb: eat → ate → eaten.']),

        mkFill('ch6:fill:drunk', TAG_CH6, 'standard',
          'Noah has never', 'fresh coconut water before.', 'drink', ['drunk'],
          '', 'What is the past participle of "drink"? (Not "drank"!)',
          [], ['Irregular verb: drink → drank → drunk.']),

        mkFill('ch6:fill:swum', TAG_CH6, 'standard',
          'Has Emma ever', 'in the sea in Okinawa?', 'swim', ['swum'],
          '', 'What is the past participle of "swim"? (Not "swam"!)',
          [], ['Irregular verb: swim → swam → swum.']),

        mkFill('ch6:fill:wentpast', TAG_CH6, 'basic',
          'My family', 'on a boat trip along the river last summer.', 'go', ['went'],
          '', '"Last summer" is a specific past time → Simple Past of "go"!',
          [], ['Specific past time "last summer" requires Simple Past: go → went.']),

        mkFill('ch6:fill:hasbeento', TAG_CH6, 'standard',
          'Auntie May', 'Singapore twice, and she loves the gardens there.', 'be to', ['has been to'],
          '', 'Singular "Auntie May" + "twice" (visited and returned) → has been to!',
          [], ['Use "has been to" for completed visits ("twice").']),

        mkFill('ch6:fill:driven', TAG_CH6, 'advanced',
          'Has Uncle David ever', 'a camper van in Australia?', 'drive', ['driven'],
          '', 'What is the past participle of "drive"?',
          [], ['Irregular verb: drive → drove → driven.']),

        mkReorder('ch6:reo:beentwice', TAG_CH6, 'basic',
          ['We', 'have', 'been', 'to', 'Ocean', 'Park', 'twice'], '.',
          '', 'Order: We + have been + to Ocean Park + twice.',
          [], ['Correct order: We have been to Ocean Park twice.']),

        mkReorder('ch6:reo:pastdetail', TAG_CH6, 'standard',
          ['I', 'ate', 'fresh', 'sushi', 'in', 'Tokyo', 'last', 'year'], '.',
          '', 'Order: I + ate + fresh sushi + in Tokyo + last year.',
          [], ['Correct order: I ate fresh sushi in Tokyo last year.']),

        mkProof('ch6:prf:flew', TAG_CH6, 'standard',
          ['Have', 'you', 'ever', 'flew', 'in', 'a', 'hot-air', 'balloon'], 3, ['flown'], '?',
          '', 'After "Have you ever", use the past participle of "fly"!',
          [], ['Irregular verb: fly → flew → flown (flew → flown).']),

        mkProof('ch6:prf:gonebeen', TAG_CH6, 'advanced',
          ['My', 'sister', 'has', 'gone', 'to', 'Korea', 'three', 'times'], 3, ['been'], '.',
          '', 'She went and returned ("three times") — "gone" means she is still there!',
          [], ['Use "has been to" (not "has gone to") when counting completed visits: gone → been.']),

        mkProof('ch6:prf:pastpp2', TAG_CH6, 'advanced',
          ['Owen', 'has', 'watched', 'a', 'musical', 'in', 'London', 'in', '2023'], [1, 2], ['watched'], '.',
          '', '"In 2023" is a specific past time! Tap BOTH "has" and "watched" to change to Simple Past.',
          [], ['With a specific past year ("in 2023"), use Simple Past: has watched → watched.'])
,
        mkMC('ch6:mc:porkchop', TAG_CH6, 'basic',
          'In Japan, Denise ate sushi at a fish market and ____.',
          ['rice with deep-fried pork chop', 'roast turkey', 'fish and chips', 'pineapple fried rice'], 0,
          '', 'Which international dish from Ch 6 is a popular Japanese meal?',
          [], ['"Rice with deep-fried pork chop" (katsudon/tonkatsu) is taught under Japan in Ch 6.']),

        mkMC('ch6:mc:goose', TAG_CH6, 'basic',
          'When Joyce travelled in China, she explored a cave and ate ____.',
          ['roast goose', 'pineapple fried rice', 'fish and chips', 'sushi'], 0,
          '', 'Which dish from Ch 6 is a famous Chinese speciality?',
          [], ['"Roast goose" is taught under China in Longman Elect 5A Ch 6.']),

        mkMC('ch6:mc:evyet', TAG_CH6, 'standard',
          'Have you ____ been to Canada, Jason? — No, I\'ve ____ been there.',
          ['ever / never', 'yet / never', 'already / ever', 'ever / yet'], 0,
          '', 'Do NOT confuse "ever / never" (life experience) with "yet / already"!',
          [], ['Use "ever" in experience questions and "never" in negative experience replies.']),

        mkMC('ch6:mc:whatdid', TAG_CH6, 'standard',
          'A: Have you ever been to Japan?  B: Yes, I have.  A: What ____ you ____ there?',
          ['did / do', 'have / done', 'do / do', 'did / did'], 0,
          '', 'Once we know someone went there, ask about the past trip details with Simple Past!',
          [], ['Follow-up detail questions about a past trip use Simple Past: "What did you do there?"']),

        mkMC('ch6:mc:koalas', TAG_CH6, 'basic',
          'How many times have you ____ photos with koalas? — Once.',
          ['taken', 'took', 'take', 'taking'], 0,
          '', 'After "have you", use the past participle of "take"!',
          [], ['Irregular verb: take → took → taken.']),

        mkFill('ch6:fill:met', TAG_CH6, 'basic',
          'I have', 'cartoon characters at Disneyland three times.', 'meet', ['met'],
          '', 'What is the past participle of "meet"?',
          [], ['Irregular verb: meet → met → met.']),

        mkFill('ch6:fill:goneon', TAG_CH6, 'standard',
          'How many times have you', 'rides at a theme park?', 'go on', ['gone on'],
          '', 'Use the past participle of "go" + "on"!',
          [], ['Irregular verb: go → went → gone → "gone on".']),

        mkFill('ch6:fill:explored', TAG_CH6, 'basic',
          'Last summer, Joyce', 'a dark cave and went on a boat trip.', 'explore', ['explored'],
          '', '"Last summer" is a specific past time → Simple Past!',
          [], ['Specific past time "Last summer" → Simple Past: "explored".']),

        mkReorder('ch6:reo:whatdid', TAG_CH6, 'basic',
          ['What', 'did', 'you', 'do', 'there'], '?',
          '', 'Order: What + did + you + do + there?',
          [], ['Correct order: What did you do there?']),

        mkReorder('ch6:reo:koalas', TAG_CH6, 'standard',
          ['I', 'have', 'taken', 'photos', 'with', 'koalas', 'once'], '.',
          '', 'Order: I + have taken + photos with koalas + once.',
          [], ['Correct order: I have taken photos with koalas once.']),

        mkReorder('ch6:reo:rides', TAG_CH6, 'advanced',
          ['How', 'many', 'times', 'have', 'you', 'gone', 'on', 'rides'], '?',
          '', 'Order: How many times + have + you + gone on rides?',
          [], ['Correct order: How many times have you gone on rides?']),

        mkProof('ch6:prf:yetsub', TAG_CH6, 'standard',
          ['Have', 'you', 'yet', 'been', 'to', 'Canada', 'before'], 2, ['ever'], '?',
          '', 'Asking about life experience ("before") uses "ever", not "yet"!',
          [], ['Use "ever" in Present Perfect life-experience questions: yet → ever.']),

        mkProof('ch6:prf:diddone', TAG_CH6, 'standard',
          ['What', 'did', 'you', 'did', 'in', 'Japan', 'last', 'year'], 3, ['do'], '?',
          '', 'After helping verb "did", always use the base verb!',
          [], ['Use base verb after "did": did → do ("What did you do...?").'])

      ];

  function tagBank(arr, unit) {
    return arr.map(function (q) {
      return Object.assign({ id: q.key, grade: 'p5', term: 'sem1', stage: 's2', book: '5A', unit: unit }, q);
    });
  }

  global.StudyData.registerPack({
    packId: 'p5_sem1_s2_english_ch4_6',
    subject: 'english',
    scope: 'stage',
    grade: 'p5',
    term: 'sem1',
    stage: 's2',
    book: '5A',
    version: 1,
    questions: [].concat(tagBank(BANK_CH4, 'ch4'), tagBank(BANK_CH5, 'ch5'), tagBank(BANK_CH6, 'ch6'))
  });
})(window);

(function (global) {
  'use strict';
  if (!global.StudyData) return;
  const merged = global.StudyData.getSubjectData('english');
  const { mkMC, mkFill, mkReorder, mkProof } = (merged.config && merged.config.factories) || {};
  const PASSAGES = merged.passages || {};
  if (!mkMC) return;

      const TAG_TENSE = { en: '5-Tense Master Review' };
      const BANK_TENSE = [
        mkMC('tm:mc:pres', TAG_TENSE, 'basic',
          'Marcus usually ____ to school on foot every morning.',
          ['walks', 'walked', 'is walking', 'has walked'], 0,
          '',
          '"Usually" and "every morning" signal a daily habit → Simple Present.',
          [],
          ['Daily habit ("usually", "every morning") + singular subject → "walks".']),

        mkMC('tm:mc:cont', TAG_TENSE, 'basic',
          'Listen! The birds ____ sweetly in the park right now.',
          ['are singing', 'sing', 'sang', 'will sing'], 0,
          '',
          '"Listen!" and "right now" signal an action happening now → Present Continuous.',
          [],
          ['"Listen!" + "right now" → Present Continuous ("are singing").']),

        mkMC('tm:mc:past', TAG_TENSE, 'basic',
          'My family ____ a boat trip on the river three days ago.',
          ['went on', 'has gone on', 'goes on', 'will go on'], 0,
          '',
          '"Three days ago" is a specific time in the past → Simple Past.',
          [],
          ['"Three days ago" requires Simple Past → "went on".']),

        mkMC('tm:mc:fut', TAG_TENSE, 'standard',
          'I hope we ____ a great time at the theme park next Sunday.',
          ['will have', 'had', 'have had', 'are having'], 0,
          '',
          '"I hope" and "next Sunday" point to the future → will + base verb.',
          [],
          ['"I hope" + "next Sunday" → Future Tense ("will have").']),

        mkMC('tm:mc:perf', TAG_TENSE, 'standard',
          'Sophia ____ already ____ three English storybooks this month.',
          ['has / read', 'did / read', 'is / reading', 'will / read'], 0,
          '',
          '"Already" signals Present Perfect (has/have + p.p.).',
          [],
          ['"Already" + singular "Sophia" → "has read".']),

        mkFill('tm:fill:cont', TAG_TENSE, 'basic',
          'Look! The little puppy', 'after a butterfly at the moment.', 'run', ['is running'],
          '',
          '"Look!" and "at the moment" → Present Continuous (double the n in "run").',
          [],
          ['Present Continuous with singular subject: "is running" (double n).']),

        mkFill('tm:fill:past', TAG_TENSE, 'standard',
          'Last night, Chloe', 'her mum a beautiful birthday card.', 'draw', ['drew'],
          '',
          '"Last night" → Simple Past of "draw".',
          [],
          ['Simple Past of "draw" is "drew".']),

        mkFill('tm:fill:perf', TAG_TENSE, 'standard',
          'Ethan', 'his breakfast yet, so he is still hungry.', 'not / eat', ["hasn't eaten", 'has not eaten'],
          '',
          '"Yet" → Present Perfect negative; p.p. of "eat" is "eaten".',
          [],
          ['Present Perfect negative for "Ethan": "hasn\'t eaten".']),

        mkFill('tm:fill:fut', TAG_TENSE, 'standard',
          'Tomorrow afternoon, our class', 'a temple on Lantau Island.', 'visit', ['will visit'],
          '',
          '"Tomorrow afternoon" → Future Tense (will + base verb).',
          [],
          ['Future Tense: "will visit".']),

        mkFill('tm:fill:perf2', TAG_TENSE, 'advanced',
          'So far, Liam', 'three gold medals in swimming competitions.', 'win', ['has won'],
          '',
          '"So far" signals Present Perfect! Past participle of "win" is "won".',
          [],
          ['"So far" → Present Perfect: "has won".']),

        mkProof('tm:prf:will', TAG_TENSE, 'standard',
          ['Tomorrow', 'morning,', 'we', 'will', 'visited', 'the', 'science', 'museum'], 4, ['visit'], '.',
          '',
          'Always use a base verb after "will"!',
          [],
          ['Use base verb after "will": visited → visit.']),

        mkProof('tm:prf:everyday', TAG_TENSE, 'advanced',
          ['Grace', 'play', 'the', 'violin', 'every', 'evening', 'after', 'dinner'], 1, ['plays'], '.',
          '',
          '"Every evening" is Simple Present — check subject-verb agreement with "Grace"!',
          [],
          ['Singular subject "Grace" in Simple Present takes -s: play → plays.']),
        mkMC('tm:mc:pres2', TAG_TENSE, 'basic',
          'Water ____ at 100 degrees Celsius.',
          ['boils', 'boiled', 'is boiling', 'has boiled'], 0,
          '', 'A scientific fact always uses Simple Present tense!',
          [], ['General facts use Simple Present: singular "Water" → "boils".']),

        mkMC('tm:mc:cont2', TAG_TENSE, 'basic',
          'Be quiet! The baby ____ in the bedroom right now.',
          ['is sleeping', 'sleeps', 'slept', 'has slept'], 0,
          '', '"Be quiet!" and "right now" signal Present Continuous!',
          [], ['Action happening at this moment → "is sleeping".']),

        mkMC('tm:mc:past2', TAG_TENSE, 'standard',
          'This morning, Uncle Ben ____ his keys on the bus.',
          ['forgot', 'has forgotten', 'forgets', 'will forget'], 0,
          '', '"This morning" (already finished) → Simple Past of "forget"!',
          [], ['Irregular verb: forget → forgot → forgotten. Use Simple Past "forgot".']),

        mkMC('tm:mc:fut2', TAG_TENSE, 'standard',
          'In three days, our school ____ its annual Sports Day.',
          ['will hold', 'held', 'has held', 'holds'], 0,
          '', '"In three days" refers to the future → will + base verb!',
          [], ['"In three days" signals Future Tense → "will hold".']),

        mkMC('tm:mc:perf3', TAG_TENSE, 'advanced',
          '____ you ever ____ a live opera at a theatre?',
          ['Have / watched', 'Did / watched', 'Do / watch', 'Will / watched'], 0,
          '', '"Ever" asks about life experience → Present Perfect!',
          [], ['"Ever" signals Present Perfect: "Have you ever watched...?"']),

        mkFill('tm:fill:pres', TAG_TENSE, 'basic',
          'Every Saturday, Noah', 'his room tidily.', 'tidy', ['tidies'],
          '', '"Every Saturday" → Simple Present! Change -y to -ies for singular "Noah".',
          [], ['Simple Present with singular "Noah": tidy → tidies.']),

        mkFill('tm:fill:past2', TAG_TENSE, 'standard',
          'Yesterday afternoon, the wind', 'very strongly.', 'blow', ['blew'],
          '', '"Yesterday afternoon" → Simple Past of "blow"!',
          [], ['Irregular verb: blow → blew → blown. Use Simple Past "blew".']),

        mkFill('tm:fill:past3', TAG_TENSE, 'standard',
          'Last weekend, Mia', 'a nice birthday present for her dad.', 'choose', ['chose'],
          '', '"Last weekend" → Simple Past of "choose"!',
          [], ['Irregular verb: choose → chose → chosen. Use Simple Past "chose".']),

        mkFill('tm:fill:perf3', TAG_TENSE, 'advanced',
          'Oh no! Somebody', 'the classroom window!', 'break', ['has broken'],
          '', 'Past action with a present result (no specific past time) → Present Perfect!',
          [], ['Singular "Somebody" + Present Perfect: break → broke → broken → "has broken".']),

        mkFill('tm:fill:cont2', TAG_TENSE, 'basic',
          'Look! The children', 'paper aeroplanes in the hall now.', 'make', ['are making'],
          '', '"Look!" and "now" → Present Continuous (drop the e in "make")!',
          [], ['Plural "The children" → "are making".']),

        mkProof('tm:prf:pastpp2', TAG_TENSE, 'standard',
          ['Yesterday,', 'Ethan', 'has', 'eaten', 'pineapple', 'fried', 'rice'], [2, 3], ['ate'], '.',
          '', '"Yesterday" requires Simple Past! Tap BOTH "has" and "eaten" to fix.',
          [], ['Specific past time "Yesterday" takes Simple Past: has eaten → ate.']),

        mkProof('tm:prf:now', TAG_TENSE, 'basic',
          ['Listen!', 'Someone', 'ring', 'the', 'front', 'doorbell', 'now'], 2, ['is ringing'], '.',
          '', '"Listen!" and "now" signal Present Continuous!',
          [], ['Action happening now with singular "Someone": ring → is ringing.'])
,
        mkMC('tm:mc:fed', TAG_TENSE, 'basic',
          'Uncle Billy ____ the chickens with corn yesterday.',
          ['fed', 'feeded', 'feeds', 'has fed'], 0,
          '', '"Yesterday" → Simple Past of irregular verb "feed"!',
          [], ['Irregular verb: feed → fed → fed.']),

        mkMC('tm:mc:fought', TAG_TENSE, 'standard',
          'I ____ against a giant monster in my dream last night.',
          ['fought', 'fighted', 'fight', 'have fought'], 0,
          '', '"Last night" → Simple Past of irregular verb "fight"!',
          [], ['Irregular verb: fight → fought → fought.']),

        mkMC('tm:mc:grew', TAG_TENSE, 'standard',
          'The magic bean ____ into a tall plant last week.',
          ['grew', 'growed', 'grows', 'has grown'], 0,
          '', '"Last week" → Simple Past of irregular verb "grow"!',
          [], ['Irregular verb: grow → grew → grown.']),

        mkMC('tm:mc:rises', TAG_TENSE, 'basic',
          'The sun always ____ in the east.',
          ['rises', 'rose', 'is rising', 'has risen'], 0,
          '', 'A permanent truth in nature always uses Simple Present!',
          [], ['Natural truth + singular "The sun" → Simple Present "rises".']),

        mkFill('tm:fill:rang', TAG_TENSE, 'basic',
          'The school bell', 'two minutes ago.', 'ring', ['rang'],
          '', '"Two minutes ago" → Simple Past of "ring"!',
          [], ['Irregular verb: ring → rang → rung. Use Simple Past "rang".']),

        mkFill('tm:fill:paid', TAG_TENSE, 'standard',
          'Mum', 'my lunch fee last week.', 'pay', ['paid'],
          '', '"Last week" → Simple Past of "pay" (not "payed")!',
          [], ['Irregular verb: pay → paid → paid.']),

        mkFill('tm:fill:lost', TAG_TENSE, 'basic',
          'Yesterday Dad', 'his car key in the car park.', 'lose', ['lost'],
          '', '"Yesterday" → Simple Past of "lose"!',
          [], ['Irregular verb: lose → lost → lost.']),

        mkFill('tm:fill:drowning', TAG_TENSE, 'standard',
          'Help! I', '!', 'drown', ['am drowning'],
          '', '"Help!" shows an urgent action happening right now → Present Continuous!',
          [], ['Urgent cue "Help!" → Present Continuous: "I am drowning!"']),

        mkFill('tm:fill:atpresent', TAG_TENSE, 'standard',
          'We all', 'our first English test at present.', 'have', ['are having'],
          '', '"At present" (= right now) → Present Continuous (drop "e" in "have")!',
          [], ['"At present" signals Present Continuous: "are having".']),

        mkFill('tm:fill:dontstay', TAG_TENSE, 'standard',
          'I usually', 'up late at night.', 'not / stay', ["don't stay", 'do not stay'],
          '', '"Usually" → Simple Present negative with "I"!',
          [], ['Simple Present negative with "I": "don\'t stay" (or "do not stay").'])

      ];

      // ==========================================
      // ==========================================
      const TAG_QWP = { en: 'Question Words & Proofreading' };
      const BANK_QWP = [
        mkMC('qwp:mc:whose', TAG_QWP, 'basic',
          '____ hair clip is on the floor? — I think it is Mia\'s.',
          ['Whose', "Who's", 'Who', 'Which'], 0,
          '',
          'The answer is "Mia\'s" (ownership), so which question word fits?',
          [],
          ['Use "Whose" to ask who owns something.']),

        mkMC('qwp:mc:whos', TAG_QWP, 'basic',
          '____ the girl in the floral dress? — She is my classmate, Emma.',
          ["Who's", 'Whose', 'Which', 'What'], 0,
          '',
          'The answer identifies the person ("She is Emma") → Who is = Who\'s.',
          [],
          ['"Who\'s" (= Who is) asks about a person\'s identity.']),

        mkMC('qwp:mc:howmanytimes', TAG_QWP, 'standard',
          '____ have you been to Disneyland? — Twice.',
          ['How many times', 'How often', 'How long', 'How much'], 0,
          '',
          'The answer is "Twice" (total number of times), not a routine!',
          [],
          ['Use "How many times" for total count ("Twice"); "How often" asks about frequency ("twice a week").']),

        mkMC('qwp:mc:which', TAG_QWP, 'standard',
          '____ backpack is yours, the red one or the blue one?',
          ['Which', 'Who', 'Where', 'Why'], 0,
          '',
          'Choosing between limited options (red or blue) → Which!',
          [],
          ['Use "Which" when choosing from a limited set of options.']),

        mkFill('qwp:fill:whose', TAG_QWP, 'basic',
          '', 'earbuds are these? — They belong to Owen.', 'Question word', ['Whose'],
          '',
          'Ask about ownership (remember capital letter at the start!).',
          [],
          ['Use "Whose" (capitalized at the start of the question).'], { requireCap: true }),

        mkFill('qwp:fill:howoften', TAG_QWP, 'standard',
          '', 'do you tidy your room? — Twice a week.', 'How ...', ['How often'],
          '',
          '"Twice a week" is a frequency → ask "How often"!',
          [],
          ['Use "How often" to ask about frequency.'], { requireCap: true }),

        mkProof('qwp:prf:ch1', TAG_QWP, 'basic',
          ['You', 'should', 'speaks', 'politely', 'to', 'your', 'teachers'], 2, ['speak'], '.',
          '',
          'Check the verb right after "should"!',
          [],
          ['Base verb after "should": speaks → speak.']),

        mkProof('qwp:prf:ch2', TAG_QWP, 'standard',
          ['Do', 'not', 'laugh', 'with', 'people', 'when', 'they', 'make', 'mistakes'], 3, ['at'], '.',
          '',
          'Check the preposition after "laugh"!',
          [],
          ['Fixed phrase: "laugh at someone" (with → at).']),

        mkProof('qwp:prf:ch3', TAG_QWP, 'standard',
          ['The', 'man', 'in', 'the', 'sunglasses', 'is', 'my', 'uncle'], 2, ['with'], '.',
          '',
          'Sunglasses are an accessory, not clothing!',
          [],
          ['Use "with" for glasses and sunglasses: in → with.']),

        mkProof('qwp:prf:ch4', TAG_QWP, 'advanced',
          ['This', 'silver', 'necklace', 'belongs', 'to', 'hers'], 5, ['her'], '.',
          '',
          'After "belongs to", use an object pronoun, not a possessive pronoun!',
          [],
          ['"belongs to" takes an object pronoun: hers → her.']),

        mkProof('qwp:prf:ch5', TAG_QWP, 'advanced',
          ['Have', 'your', 'sister', 'packed', 'her', 'suitcase', 'yet'], 0, ['Has'], '?',
          '',
          'Check subject-verb agreement with singular "your sister"!',
          [],
          ['Singular subject "your sister" requires "Has": Have → Has.']),

        mkProof('qwp:prf:ch6', TAG_QWP, 'advanced',
          ['They', 'have', 'swam', 'in', 'this', 'clear', 'lake', 'before'], 2, ['swum'], '.',
          '',
          'What is the past participle of "swim"?',
          [],
          ['Irregular verb: swim → swam → swum (swam → swum).']),
        mkMC('qwp:mc:why', TAG_QWP, 'basic',
          '____ did Sophia feel upset? — Because she lost her favourite hair clip.',
          ['Why', 'When', 'Where', 'Whose'], 0,
          '', 'The answer starts with "Because..."!',
          [], ['Use "Why" when the answer explains a reason ("Because...").']),

        mkMC('qwp:mc:howoften', TAG_QWP, 'basic',
          '____ do you visit your grandparents? — Once a week.',
          ['How often', 'How many times', 'How long', 'How much'], 0,
          '', '"Once a week" is a regular frequency, not a total count!',
          [], ['Use "How often" for routines/frequencies like "Once a week".']),

        mkMC('qwp:mc:where', TAG_QWP, 'basic',
          '____ have you been? — I have been to the library.',
          ['Where', 'Who', 'Whose', 'What'], 0,
          '', 'The answer gives a place ("to the library").',
          [], ['Use "Where" to ask about a place.']),

        mkMC('qwp:mc:when', TAG_QWP, 'standard',
          '____ did Uncle David go to Tokyo? — Last December.',
          ['When', 'How many times', 'Where', 'Which'], 0,
          '', '"Last December" is a specific past time!',
          [], ['Use "When" (+ Simple Past "did") to ask for a specific time.']),

        mkFill('qwp:fill:whos', TAG_QWP, 'basic',
          '', 'the boy in the striped jersey? — That\'s Marcus.', 'Who is (short form)', ["Who's", 'Who is'],
          '', 'Ask about a person\'s identity (capital letter at the start!).',
          [], ['Use "Who\'s" (or "Who is") to identify a person.'], { requireCap: true }),

        mkFill('qwp:fill:howmanytimes', TAG_QWP, 'standard',
          '', 'has Chloe been to Ocean Park? — Four times.', 'How ... times', ['How many times'],
          '', 'The answer is a total count ("Four times")!',
          [], ['Use "How many times" to ask for total count.'], { requireCap: true }),

        mkProof('qwp:prf:ch1b', TAG_QWP, 'basic',
          ['We', 'should', 'arrive', 'at', 'school', 'earlily', 'every', 'day'], 5, ['early'], '.',
          '', '"Early" is a same-form adverb!',
          [], ['Do not add -ly to "early": earlily → early.']),

        mkProof('qwp:prf:ch2b', TAG_QWP, 'standard',
          ['Do', 'not', 'be', 'jealous', 'with', 'your', 'classmates'], 4, ['of'], '.',
          '', 'Check the preposition after "jealous"!',
          [], ['Fixed phrase: "be jealous of" (with → of).']),

        mkProof('qwp:prf:ch3b', TAG_QWP, 'standard',
          ['Mia', 'is', 'the', 'girl', 'who', 'are', 'drawing', 'a', 'castle'], 5, ['is'], '.',
          '', '"The girl" is singular — check the verb after "who"!',
          [], ['Singular "the girl" takes "who is": are → is.']),

        mkProof('qwp:prf:ch4b', TAG_QWP, 'standard',
          ['Who', 'racket', 'is', 'this', 'on', 'the', 'bench'], 0, ['Whose'], '?',
          '', 'Asking about ownership ("whose racket")!',
          [], ['Use "Whose" before a noun to ask about ownership: Who → Whose.']),

        mkProof('qwp:prf:ch5b', TAG_QWP, 'advanced',
          ['Have', 'you', 'book', 'the', 'local', 'tour', 'yet'], 2, ['booked'], '?',
          '', 'Use the past participle after "Have you"!',
          [], ['Present Perfect needs the past participle: book → booked.']),

        mkProof('qwp:prf:ch6b', TAG_QWP, 'advanced',
          ['He', 'has', 'never', 'drank', 'fresh', 'coconut', 'juice', 'before'], 3, ['drunk'], '.',
          '', 'What is the past participle of "drink"?',
          [], ['Irregular verb: drink → drank → drunk (drank → drunk).'])
,
        mkProof('qwp:prf:whichwho', TAG_QWP, 'basic',
          ['Which', 'are', 'you?', "I'm", 'Molly,', 'the', 'team', 'leader'], 0, ['Who'], '.',
          '', 'Asking for a person\'s name/identity — check the first word!',
          [], ['Use "Who" (not "Which") to ask who someone is: Which → Who.']),

        mkProof('qwp:prf:whichwhere', TAG_QWP, 'basic',
          ['Which', 'was', 'Kenny?', 'He', 'was', 'in', 'the', 'sports', 'ground'], 0, ['Where'], '.',
          '', 'The answer is a place ("in the sports ground") — check the question word!',
          [], ['Use "Where" to ask about a place: Which → Where.']),

        mkProof('qwp:prf:howwhy', TAG_QWP, 'standard',
          ['How', 'are', 'you', 'late', 'for', 'football', 'practice'], 0, ['Why'], '?',
          '', 'If the answer is "Because I got up late", which question word is needed?',
          [], ['Use "Why" to ask for a reason: How → Why.']),

        mkReorder('qwp:reo:upset', TAG_QWP, 'standard',
          ['I', 'felt', 'very', 'upset', 'because', 'I', 'failed', 'my', 'last', 'English', 'test'], '.',
          '', 'Order: I felt very upset + because + I failed my last English test.',
          [], ['Correct order: I felt very upset because I failed my last English test.']),

        mkReorder('qwp:reo:comic', TAG_QWP, 'basic',
          ['Anna', 'is', 'the', 'girl', 'who', 'is', 'reading', 'a', 'comic'], '.',
          '', 'Order: Anna + is the girl + who is reading a comic.',
          [], ['Correct order: Anna is the girl who is reading a comic.']),

        mkReorder('qwp:reo:school', TAG_QWP, 'advanced',
          ['We', 'should', 'love', 'our', 'school', 'as', 'we', 'love', 'our', 'home'], '.',
          '', 'Order: We should love our school + as + we love our home.',
          [], ['Correct order: We should love our school as we love our home.'])

      ];

  const TAG_READ = { en: 'Reading Comprehension' };
      const BANK_READ = [
        mkMC('rd:mc:news1', TAG_READ, 'basic',
          'What is the main purpose of this School Newsletter article?',
          ['To report how students behaved during Manners Week', 'To teach students how to cook canteen food', 'To invite parents to a sports day', 'To advertise a new school uniform'], 0,
          '',
          'Look at the title "Manners Week" and what Mr. Chan is praising.',
          [],
          ['The newsletter reports students\' polite behaviour during Manners Week.'],
          { passage: PASSAGES.newsletter }),

        mkMC('rd:mc:news2', TAG_READ, 'standard',
          'In the newsletter, the word "gobbled" means ate ____.',
          ['very quickly and noisily', 'very slowly and quietly', 'with a clean napkin', 'outside the school'], 0,
          '',
          'Use context clues: it is paired with "jumped the queue" (bad manners).',
          [],
          ['"Gobble" means to eat very quickly and noisily (impolite table manners).'],
          { passage: PASSAGES.newsletter }),

        mkMC('rd:mc:diary1', TAG_READ, 'basic',
          'Why did the writer feel upset in the morning?',
          ['Because she quarrelled with her best friend Mia', 'Because she lost her drawing', 'Because she arrived at school late', 'Because she forgot her lunchbox'], 0,
          '',
          'Check the word "because" in the very first sentence of the diary.',
          [],
          ['The first sentence directly states she was upset because she quarrelled with Mia.'],
          { passage: PASSAGES.diary }),

        mkMC('rd:mc:diary2', TAG_READ, 'standard',
          'What does "made up with each other" at the end of the diary mean?',
          ['Became friendly again after a quarrel', 'Drew a funny cartoon together', 'Shared their lunchboxes', 'Quarrelled loudly again'], 0,
          '',
          'After saying sorry and smiling, what happened to their friendship?',
          [],
          ['"Make up with each other" means becoming friendly again after an argument.'],
          { passage: PASSAGES.diary }),

        mkMC('rd:mc:play1', TAG_READ, 'standard',
          'In the play script, what is the purpose of "[shocked]"?',
          ['To tell the actor how to feel and act', 'To show what Uncle David is wearing', 'To name the place of the scene', 'To explain what a magician does'], 0,
          '',
          'Words in brackets in a play script are stage directions.',
          [],
          ['"[shocked]" is a stage direction telling the actor how to show the feeling.'],
          { passage: PASSAGES.playscript }),

        mkMC('rd:mc:play2', TAG_READ, 'advanced',
          'Leo says Uncle David "works like lightning". This means Uncle David makes balloon animals ____.',
          ['very fast', 'very loudly', 'in the rain', 'very slowly'], 0,
          '',
          'Think about the Ch 3 simile: "like lightning"!',
          [],
          ['The simile "like lightning" means doing something very fast.'],
          { passage: PASSAGES.playscript }),

        mkMC('rd:mc:poster1', TAG_READ, 'basic',
          'Which item was NOT inside the lost blue tote bag?',
          ['A leather coin purse', 'A pair of swimming goggles', 'A purple hairbrush', 'A student card'], 0,
          '',
          'Check the three items listed under "Inside, there is...".',
          [],
          ['The notice lists goggles, a hairbrush, and a student card — not a leather coin purse.'],
          { passage: PASSAGES.poster }),

        mkMC('rd:mc:poster2', TAG_READ, 'standard',
          'In the notice, "If you find it, please bring it to Room 502", what does "it" refer to?',
          ['The blue cotton tote bag', 'The school playground', 'Room 502', 'The silver star'], 0,
          '',
          'What is the main lost object that the notice asks you to bring to Room 502?',
          [],
          ['"it" refers to the lost blue cotton tote bag.'],
          { passage: PASSAGES.poster }),

        mkMC('rd:mc:post1', TAG_READ, 'basic',
          'Which activity has Sophia ALREADY done in Tokyo?',
          ['Bought cute keyrings as souvenirs', 'Sent postcards to Grandma', 'Posted the postcard to Ryan', 'Visited a chocolate factory'], 0,
          '',
          'Look for the sentence with "I have already..." in the postcard.',
          [],
          ['She writes: "I have already bought some cute keyrings as souvenirs."'],
          { passage: PASSAGES.postcard }),

        mkMC('rd:mc:post2', TAG_READ, 'advanced',
          'Why did Sophia use "ate" (Simple Past) instead of "have eaten" for the sushi?',
          ['Because she gave a specific past time ("Yesterday")', 'Because she has never eaten sushi before', 'Because she will eat it tonight', 'Because "eat" has no past participle'], 0,
          '',
          'Remember Ch 6: when a specific past time is mentioned, which tense is used?',
          [],
          ['"Yesterday" is a specific past time, so Simple Past ("ate") is required.'],
          { passage: PASSAGES.postcard }),

        mkMC('rd:mc:blog1', TAG_READ, 'basic',
          'How many times has Ethan been to Thailand?',
          ['Twice', 'Once', 'Three times', 'Never'], 0,
          '',
          'Find the sentence starting with "I have been to Thailand..."',
          [],
          ['Ethan writes: "I have been to Thailand twice now."'],
          { passage: PASSAGES.blog }),

        mkMC('rd:mc:blog2', TAG_READ, 'standard',
          'In the blog, "My favourite food there is pineapple fried rice", what does "there" refer to?',
          ['Thailand', 'A hot-air balloon', 'A floating market', 'Hong Kong'], 0,
          '',
          'Look at the place mentioned in the sentence right before "there".',
          [],
          ['"there" refers back to "Thailand" in the previous sentence.'],
          { passage: PASSAGES.blog }),
        mkMC('rd:mc:mag1', TAG_READ, 'basic',
          'Which page should Ryan turn to if he wants to read about caves in Asia?',
          ['Page 19', 'Page 4', 'Page 9', 'Page 14'], 0,
          '', 'Scan the Contents Page for the word "Caves"!',
          [], ['"Top 5 Amazing Caves to Explore in Asia" starts on Page 19.'],
          { passage: PASSAGES.magazine }),

        mkMC('rd:mc:mag2', TAG_READ, 'standard',
          'Where can readers find tips on how not to lose their personal items?',
          ['Page 9', 'Page 2', 'Page 14', 'Page 24'], 0,
          '', 'Look for "Lost and Found" and "Keep Your Belongings Safe".',
          [], ['Page 9 features "Lost and Found: How to Keep Your Belongings Safe".'],
          { passage: PASSAGES.magazine }),

        mkMC('rd:mc:chk1', TAG_READ, 'basic',
          'According to the checklist, which task has Mum ALREADY finished?',
          ['Printed out the e-tickets', 'Packed the suitcases', 'Bought a pair of sunglasses', 'Exchanged Japanese yen'], 0,
          '', 'Check the items marked [✓] with Mum\'s name!',
          [], ['Mum has already searched for information and printed out the e-tickets (marked [✓]).'],
          { passage: PASSAGES.checklist }),

        mkMC('rd:mc:chk2', TAG_READ, 'standard',
          'Which sentence is TRUE about the family\'s preparation?',
          ['They haven\'t packed their suitcases yet.', 'Ryan has already bought new sunglasses.', 'Dad hasn\'t booked a local tour yet.', 'Mum exchanged the Japanese yen.'], 0,
          '', 'Look for the unchecked [  ] items on the checklist!',
          [], ['"Pack the suitcases" is still unchecked ([  ]), so they haven\'t packed them yet.'],
          { passage: PASSAGES.checklist }),

        mkMC('rd:mc:chat1', TAG_READ, 'basic',
          'Whose purple hoodie did Hannah find in the music room?',
          ['Grace\'s', 'Hannah\'s', 'Lucas\'s', 'Miss Lee\'s'], 0,
          '', 'Check Lucas\'s second message and Grace\'s reply!',
          [], ['Lucas says "it belongs to Grace!" and Grace thanks Hannah.'],
          { passage: PASSAGES.chat }),

        mkMC('rd:mc:chat2', TAG_READ, 'advanced',
          'In Grace\'s message, "I couldn\'t find mine!", what does "mine" refer to?',
          ['Grace\'s purple cotton hoodie', 'The music room', 'Choir practice', 'Hannah\'s bag'], 0,
          '', '"Mine" is a possessive pronoun standing for Grace\'s lost item.',
          [], ['"mine" replaces "my purple cotton hoodie".'],
          { passage: PASSAGES.chat }),

        mkMC('rd:mc:not1', TAG_READ, 'basic',
          'Who will the P5 buddies look after during recess?',
          ['Primary 1 students', 'Tour guides', 'School janitors', 'Primary 6 students'], 0,
          '', 'Read the second sentence of the school notice carefully.',
          [], ['The notice asks for P5 buddies "to look after Primary 1 students during recess".'],
          { passage: PASSAGES.notice }),

        mkMC('rd:mc:not2', TAG_READ, 'standard',
          'According to the notice, how should a good buddy behave?',
          ['Speak softly and listen carefully', 'Shout loudly in the playground', 'Laugh at P1 students\' mistakes', 'Arrive at school late'], 0,
          '', 'Find the sentence starting with "Buddies should..."',
          [], ['The notice states: "Buddies should speak softly, listen carefully and never laugh at P1 students."'],
          { passage: PASSAGES.notice })
,
        mkMC('rd:mc:ed1', TAG_READ, 'standard',
          'In the letter, what does the word "frail" mean when describing the 82-year-old grandma?',
          ['Weak', 'Rude', 'Quick', 'Noisy'], 0,
          '', 'Use context clues: "82-year-old grandma" + "frail and slow".',
          [], ['"Frail" means physically weak or delicate.'],
          { passage: PASSAGES.editor }),

        mkMC('rd:mc:ed2', TAG_READ, 'standard',
          'Read this line: "It was difficult for them to hear me." What does "them" refer to?',
          ['The students on the train', 'The elderly and disabled', 'Emily\'s grandma', 'The businessman'], 0,
          '', 'Look at who Emily asked to move in the sentence right before "them"!',
          [], ['The previous sentence says "I asked some students to move", so "them" refers to the students.'],
          { passage: PASSAGES.editor }),

        mkMC('rd:mc:bp1', TAG_READ, 'basic',
          'Why did the librarian say Kitty\'s backpack was "as heavy as a baby elephant"?',
          ['To show that the backpack was very heavy', 'Because there was a toy elephant inside', 'Because Kitty went to the zoo', 'To make fun of Kitty\'s brother'], 0,
          '', 'This is a simile (Ch 3) used to exaggerate weight!',
          [], ['The simile "as heavy as a baby elephant" emphasises how heavy the bag of books was.'],
          { passage: PASSAGES.backpack }),

        mkMC('rd:mc:bp2', TAG_READ, 'standard',
          'In the story, "Kitty grabbed a backpack and rushed off." What does "grabbed" mean?',
          ['Took quickly', 'Cleaned carefully', 'Opened slowly', 'Bought cheaply'], 0,
          '', 'They were in a hurry to help Paul in the park!',
          [], ['"Grabbed" means took hold of something quickly.'],
          { passage: PASSAGES.backpack })
,
        mkMC('rd:mc:itin1', TAG_READ, 'basic',
          'On which day of the Osaka tour will the family visit a theme park?',
          ['Day 3', 'Day 1', 'Day 2', 'Day 4'], 0,
          '', 'Scan the itinerary for the words "theme park"!',
          [], ['Day 3 states: "Spend the whole day at the theme park!"'],
          { passage: PASSAGES.itinerary }),

        mkMC('rd:mc:itin2', TAG_READ, 'standard',
          'On Day 4, why should tourists arrive at the airport two hours early?',
          ['To be on time before their flight home', 'To explore the lively night market', 'To visit Osaka Castle', 'To eat sushi at the harbour'], 0,
          '', 'Read the last sentence of Day 4 carefully.',
          [], ['Day 4 reminds travellers to arrive two hours early before their flight home.'],
          { passage: PASSAGES.itinerary }),

        mkMC('rd:mc:int1', TAG_READ, 'standard',
          'In the interview, Daniel says the view from the hot-air balloon was "breathtaking". What does "breathtaking" mean?',
          ['Extremely beautiful and amazing', 'Very noisy and crowded', 'Scary and dark', 'Very slow and boring'], 0,
          '', 'Use context clues: Daniel loved his trip to Chiang Mai!',
          [], ['"Breathtaking" means so beautiful or exciting that it takes your breath away.'],
          { passage: PASSAGES.interview }),

        mkMC('rd:mc:int2', TAG_READ, 'standard',
          'Which statement is TRUE about Daniel?',
          ['He has never been to Japan, but his dad has already booked a tour.', 'He has been to Japan twice already.', 'He went to Thailand last Easter.', 'He has never taken a ride in a hot-air balloon.'], 0,
          '', 'Check Daniel\'s last reply carefully!',
          [], ['Daniel says: "I have never been to Japan, but Dad has already booked a tour for us next Easter."'],
          { passage: PASSAGES.interview })

      ];

      const REVIEW_POOLS = {
        rev1: ['ch1', 'ch2'],
        rev2: ['ch1', 'ch2', 'ch3', 'ch4'],
        rev3: ['ch5', 'ch6'],
        totalReview: ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'tenseMix', 'qWordsProof', 'readingComp']
      };

  function tagBank(arr, unit) {
    return arr.map(function (q) {
      return Object.assign({ id: q.key, grade: 'p5', term: 'sem1', stage: 'all', book: '5A', unit: unit }, q);
    });
  }

  global.StudyData.registerPack({
    packId: 'p5_sem1_english_ext',
    subject: 'english',
    scope: 'term',
    grade: 'p5',
    term: 'sem1',
    stages: ['s1', 's2'],
    book: '5A',
    bookLabel: 'P5 5A (Ch 1–6)',
    version: 1,
    questions: [].concat(tagBank(BANK_TENSE, 'tenseMix'), tagBank(BANK_QWP, 'qWordsProof'), tagBank(BANK_READ, 'readingComp')),
    reviewPools: REVIEW_POOLS
  });
})(window);

// ==========================================
// Dynamic Grammar Agreement Template Engine (Ch 1–6 & 5-Tense)
// Reading Comprehension (14 passages / 28 Qs) stays 100% static.
// All dynamic fill templates strictly use ONE single contiguous blank.
// ==========================================
(function (global) {
  'use strict';
  if (!global.StudyData) return;
  const merged = global.StudyData.getSubjectData('english');
  const { mkMC, mkFill, mkReorder, mkProof } = (merged.config && merged.config.factories) || {};
  if (!mkMC || !mkFill || !mkReorder || !mkProof) return;

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  const SUBJECTS = [
    { text: 'I', lower: 'I', num: 'sg', thirdSg: false, bePres: 'am', auxHave: 'have', auxHaveNeg: "haven't", obj: 'me', possAdj: 'my', possPron: 'mine' },
    { text: 'We', lower: 'we', num: 'pl', thirdSg: false, bePres: 'are', auxHave: 'have', auxHaveNeg: "haven't", obj: 'us', possAdj: 'our', possPron: 'ours' },
    { text: 'They', lower: 'they', num: 'pl', thirdSg: false, bePres: 'are', auxHave: 'have', auxHaveNeg: "haven't", obj: 'them', possAdj: 'their', possPron: 'theirs' },
    { text: 'He', lower: 'he', num: 'sg', thirdSg: true, bePres: 'is', auxHave: 'has', auxHaveNeg: "hasn't", obj: 'him', possAdj: 'his', possPron: 'his' },
    { text: 'She', lower: 'she', num: 'sg', thirdSg: true, bePres: 'is', auxHave: 'has', auxHaveNeg: "hasn't", obj: 'her', possAdj: 'her', possPron: 'hers' },
    { text: 'Tom', lower: 'Tom', num: 'sg', thirdSg: true, bePres: 'is', auxHave: 'has', auxHaveNeg: "hasn't", obj: 'him', possAdj: 'his', possPron: 'his' },
    { text: 'Amy', lower: 'Amy', num: 'sg', thirdSg: true, bePres: 'is', auxHave: 'has', auxHaveNeg: "hasn't", obj: 'her', possAdj: 'her', possPron: 'hers' },
    { text: 'My parents', lower: 'my parents', num: 'pl', thirdSg: false, bePres: 'are', auxHave: 'have', auxHaveNeg: "haven't", obj: 'them', possAdj: 'their', possPron: 'theirs' }
  ];

  const ENG_TEMPLATES = [
    // 1. Ch 1: should / shouldn't + base verb & adverbs of manner
    {
      id: 'p5:sem1:eng:tpl:ch1_should_adverb',
      grade: 'p5', term: 'sem1', stage: 's1', book: '5A', bookLabel: 'P5 5A (Ch 1–6)',
      subject: 'english', unit: 'ch1', lesson: 'Ch 1', topic: 'Ch 1: Good manners (Dynamic)',
      type: 'template', questionTypes: ['mc', 'fill', 'proofread', 'reorder'],
      diff: 'standard', tags: ['dynamic', 's1', 'ch1'],
      params: { modes: ['mc', 'fill', 'proofread', 'reorder'] },
      generate: function (diff, targetType) {
        const tag = { zh: 'Ch 1: Good manners', en: 'Ch 1: Good manners' };
        const tType = targetType || pick(['mc', 'fill', 'proofread', 'reorder']);
        const pairs = [
          { adj: 'polite', adv: 'politely', verb: 'speak', place: 'to the teachers', modal: 'should', wrongVerb: 'speaks', dist: ['polite', 'more polite', 'politeness'] },
          { adj: 'patient', adv: 'patiently', verb: 'wait', place: 'at the bus stop', modal: 'should', wrongVerb: 'waiting', dist: ['patient', 'more patient', 'patience'] },
          { adj: 'quiet', adv: 'quietly', verb: 'read', place: 'in the library', modal: 'should', wrongVerb: 'reads', dist: ['quiet', 'quieter', 'quietest'] },
          { adj: 'tidy', adv: 'tidily', verb: 'dress', place: 'for school', modal: 'should', wrongVerb: 'dressing', dist: ['tidy', 'tidier', 'tidiest'] },
          { adj: 'noisy', adv: 'noisily', verb: 'talk', place: 'in the cinema', modal: "shouldn't", wrongVerb: 'talking', dist: ['noisy', 'noisier', 'noise'] },
          { adj: 'good', adv: 'well', verb: 'behave', place: 'in class', modal: 'should', wrongVerb: 'behaves', dist: ['good', 'better', 'best'] }
        ];
        const p = pick(pairs);
        const subj = pick(['We', 'Students', 'Children']);

        if (tType === 'mc') {
          const uniqOpts = [p.adv, ...p.dist];
          const q = mkMC(
            `tpl:ch1:mc:${subj}:${p.adv}`, tag, diff,
            `${subj} ${p.modal} ${p.verb} ____ ${p.place}.`,
            uniqOpts, 0,
            '', `Use an adverb of manner to describe how to "${p.verb}".`,
            [], [`Adverbs of manner modify verbs: ${p.adj} → ${p.adv}.`]
          );
          q.templateId = this.id; q.unit = 'ch1';
          return q;
        }
        if (tType === 'fill') {
          const q = mkFill(
            `tpl:ch1:fill:${subj}:${p.adv}`, tag, diff,
            `${subj} ${p.modal} ${p.verb}`, `${p.place}.`, p.adj, [p.adv],
            '', `Change the adjective "${p.adj}" into an adverb of manner.`,
            [], [`Change "${p.adj}" to the adverb "${p.adv}" to modify "${p.verb}".`]
          );
          q.templateId = this.id; q.unit = 'ch1';
          return q;
        }
        if (tType === 'proofread') {
          const tokens = [subj, p.modal, p.wrongVerb, p.adv, ...p.place.split(' ')];
          const q = mkProof(
            `tpl:ch1:prf:${subj}:${p.verb}`, tag, diff,
            tokens, 2, [p.verb], '.',
            '', `Always use the base verb after "${p.modal}".`,
            [], [`After "${p.modal}", use the base verb: ${p.wrongVerb} → ${p.verb}.`]
          );
          q.templateId = this.id; q.unit = 'ch1';
          return q;
        }
        const tokens = [subj, p.modal, p.verb, p.adv, ...p.place.split(' ')];
        const q = mkReorder(
          `tpl:ch1:reo:${subj}:${p.verb}`, tag, diff,
          tokens, '.',
          '', `Order: ${subj} + ${p.modal} + base verb + adverb + place.`,
          [], [`Correct order: ${tokens.join(' ')}.`]
        );
        q.templateId = this.id; q.unit = 'ch1';
        return q;
      }
    },

    // 2. Ch 2: Prepositions & each other / one another
    {
      id: 'p5:sem1:eng:tpl:ch2_prep_reciprocal',
      grade: 'p5', term: 'sem1', stage: 's1', book: '5A', bookLabel: 'P5 5A (Ch 1–6)',
      subject: 'english', unit: 'ch2', lesson: 'Ch 2', topic: 'Ch 2: Prepositions & Reciprocal Pronouns (Dynamic)',
      type: 'template', questionTypes: ['mc', 'fill', 'proofread'],
      diff: 'standard', tags: ['dynamic', 's1', 'ch2'],
      params: { modes: ['mc', 'fill', 'proofread'] },
      generate: function (diff, targetType) {
        const tag = { zh: 'Ch 2: Be a good friend', en: 'Ch 2: Be a good friend' };
        const tType = targetType || pick(['mc', 'fill', 'proofread']);
        const colls = [
          { stemBefore: 'We should always be nice', stemAfter: 'our classmates.', prep: 'to', wrong: 'with', dist: ['with', 'of', 'at'] },
          { stemBefore: 'Good friends share snacks', stemAfter: 'each other.', prep: 'with', wrong: 'to', dist: ['to', 'of', 'on'] },
          { stemBefore: 'Do not laugh', stemAfter: 'people when they make mistakes.', prep: 'at', wrong: 'with', dist: ['with', 'to', 'of'] },
          { stemBefore: 'Please look', stemAfter: 'your younger brother at the park.', prep: 'after', wrong: 'on', dist: ['at', 'with', 'to'] },
          { stemBefore: 'It is mean to play tricks', stemAfter: 'new students.', prep: 'on', wrong: 'at', dist: ['at', 'to', 'with'] },
          { stemBefore: 'We should take good care', stemAfter: 'our pets.', prep: 'of', wrong: 'for', dist: ['for', 'with', 'to'] }
        ];
        const c = pick(colls);

        if (tType === 'mc') {
          // 40% chance reciprocal pronoun (2 vs 3+ people)
          if (Math.random() < 0.4) {
            const isTwo = Math.random() < 0.5;
            const subj = isTwo ? pick(['Mia and Leo', 'The two sisters', 'Ben and his brother']) : pick(['All the classmates in 5A', 'The four teammates', 'All the students in our group']);
            const ans = isTwo ? 'each other' : 'one another';
            const q = mkMC(
              `tpl:ch2:mc:recip:${isTwo ? '2' : '3'}:${subj}`, tag, diff,
              `${subj} always help ____ with homework.`,
              [ans, isTwo ? 'one another' : 'each other', 'themselves', 'them'], 0,
              '', isTwo ? 'How many people are there? Two people → "each other".' : 'Three or more people → "one another".',
              [], [isTwo ? 'For 2 people, use "each other".' : 'For 3 or more people, use "one another".']
            );
            q.templateId = this.id; q.unit = 'ch2';
            return q;
          }
          const q = mkMC(
            `tpl:ch2:mc:prep:${c.prep}:${c.stemBefore.slice(0, 12)}`, tag, diff,
            `${c.stemBefore} ____ ${c.stemAfter}`,
            [c.prep, ...c.dist], 0,
            '', 'Recall the fixed preposition collocation from Ch 2.',
            [], [`The correct fixed collocation uses "${c.prep}".`]
          );
          q.templateId = this.id; q.unit = 'ch2';
          return q;
        }

        if (tType === 'fill') {
          const q = mkFill(
            `tpl:ch2:fill:prep:${c.prep}:${c.stemBefore.slice(0, 12)}`, tag, diff,
            c.stemBefore, c.stemAfter, 'preposition', [c.prep],
            '', 'Fill in the single correct preposition.',
            [], [`Use the fixed preposition "${c.prep}".`]
          );
          q.templateId = this.id; q.unit = 'ch2';
          return q;
        }

        const beforeTokens = c.stemBefore.split(' ');
        const afterTokens = c.stemAfter.replace(/\.$/, '').split(' ');
        const tokens = [...beforeTokens, c.wrong, ...afterTokens];
        const q = mkProof(
          `tpl:ch2:prf:prep:${c.prep}:${c.wrong}`, tag, diff,
          tokens, beforeTokens.length, [c.prep], '.',
          '', 'Check the preposition in this Ch 2 phrase.',
          [], [`Replace "${c.wrong}" with "${c.prep}".`]
        );
        q.templateId = this.id; q.unit = 'ch2';
        return q;
      }
    },

    // 3. Ch 3: in vs with & relative pronoun who + is/are + V-ing
    {
      id: 'p5:sem1:eng:tpl:ch3_in_with_who',
      grade: 'p5', term: 'sem1', stage: 's1', book: '5A', bookLabel: 'P5 5A (Ch 1–6)',
      subject: 'english', unit: 'ch3', lesson: 'Ch 3', topic: 'Ch 3: Describing People (in/with/who) (Dynamic)',
      type: 'template', questionTypes: ['mc', 'fill', 'proofread', 'reorder'],
      diff: 'standard', tags: ['dynamic', 's1', 'ch3'],
      params: { modes: ['mc', 'fill', 'proofread', 'reorder'] },
      generate: function (diff, targetType) {
        const tag = { zh: 'Ch 3: Describing people', en: 'Ch 3: Describing people' };
        const tType = targetType || pick(['mc', 'fill', 'proofread', 'reorder']);
        const clothes = ['the blue vest', 'the red cardigan', 'the white sandals', 'the green bow tie', 'the yellow mittens'];
        const features = ['the curly hair', 'the round glasses', 'the big backpack', 'the bright smile', 'the silver watch'];
        const isClothes = Math.random() < 0.5;
        const phrase = pick(isClothes ? clothes : features);
        const prep = isClothes ? 'in' : 'with';
        const wrongPrep = isClothes ? 'with' : 'in';

        if (tType === 'mc') {
          const person = pick(['boy', 'girl', 'man', 'woman']);
          const q = mkMC(
            `tpl:ch3:mc:${prep}:${phrase}`, tag, diff,
            `Who is the ${person} ____ ${phrase}?`,
            [prep, wrongPrep, 'on', 'at'], 0,
            '', isClothes ? 'Use "in" for clothes, shoes, gloves and bow ties.' : 'Use "with" for hair, glasses and accessories carried.',
            [], [`Use "${prep}" before "${phrase}".`]
          );
          q.templateId = this.id; q.unit = 'ch3';
          return q;
        }
        if (tType === 'fill') {
          const isPl = Math.random() < 0.5;
          const noun = isPl ? pick(['girls', 'boys', 'children']) : pick(['girl', 'boy', 'student']);
          const act = pick(['singing on stage', 'reading a comic', 'drawing a picture', 'playing the violin']);
          const beAns = isPl ? 'are' : 'is';
          const q = mkFill(
            `tpl:ch3:fill:who:${noun}:${act.slice(0, 8)}`, tag, diff,
            `Look at the ${noun} who`, `${act}.`, 'be', [beAns],
            '', `Check whether "${noun}" is singular (is) or plural (are).`,
            [], [`"${noun}" is ${isPl ? 'plural → are' : 'singular → is'}.`]
          );
          q.templateId = this.id; q.unit = 'ch3';
          return q;
        }
        if (tType === 'proofread') {
          const person = pick(['girl', 'boy', 'lady']);
          const tokens = ['The', person, wrongPrep, ...phrase.split(' '), 'is', 'my', 'cousin'];
          const q = mkProof(
            `tpl:ch3:prf:${prep}:${phrase}`, tag, diff,
            tokens, 2, [prep], '.',
            '', 'Check "in" (clothes) vs "with" (hair/glasses/accessories).',
            [], [`Use "${prep}" instead of "${wrongPrep}" before "${phrase}".`]
          );
          q.templateId = this.id; q.unit = 'ch3';
          return q;
        }
        const isPl = Math.random() < 0.4;
        const noun = isPl ? 'boys' : 'girl';
        const beWord = isPl ? 'are' : 'is';
        const act = pick(['playing', 'singing', 'painting', 'smiling']);
        const tokens = ['The', noun, 'who', beWord, act, isPl ? 'are' : 'is', 'my', isPl ? 'friends' : 'sister'];
        const q = mkReorder(
          `tpl:ch3:reo:${noun}:${act}`, tag, diff,
          tokens, '.',
          '', `Build the relative clause: The ${noun} + who + ${beWord} + ${act}...`,
          [], [`Correct order: ${tokens.join(' ')}.`]
        );
        q.templateId = this.id; q.unit = 'ch3';
        return q;
      }
    },

    // 4. Ch 4: Whose / Possessive Pronouns & singular/plural agreement
    {
      id: 'p5:sem1:eng:tpl:ch4_whose_possessive',
      grade: 'p5', term: 'sem1', stage: 's2', book: '5A', bookLabel: 'P5 5A (Ch 1–6)',
      subject: 'english', unit: 'ch4', lesson: 'Ch 4', topic: 'Ch 4: Whose & Possessive Pronouns (Dynamic)',
      type: 'template', questionTypes: ['mc', 'fill', 'proofread', 'reorder'],
      diff: 'standard', tags: ['dynamic', 's2', 'ch4'],
      params: { modes: ['mc', 'fill', 'proofread', 'reorder'] },
      generate: function (diff, targetType) {
        const tag = { zh: 'Ch 4: Lost and found', en: 'Ch 4: Lost and found' };
        const tType = targetType || pick(['mc', 'fill', 'proofread', 'reorder']);
        const sgItems = ['backpack', 'mirror', 'sunhat', 'hairbrush', 'cotton top', 'coin purse'];
        const plItems = ['goggles', 'headphones', 'silver earrings', 'earmuffs', 'rackets'];
        const isPl = Math.random() < 0.5;
        const item = pick(isPl ? plItems : sgItems);
        const owner = pick([
          { name: 'I', possAdj: 'my', possPron: 'mine', obj: 'me', hintRef: 'I left my', dist: ['my', 'me', 'yours'] },
          { name: 'Tim', possAdj: 'his', possPron: 'his', obj: 'him', hintRef: 'Tim lost his', dist: ['him', 'he', 'hers'] },
          { name: 'Amy', possAdj: 'her', possPron: 'hers', obj: 'her', hintRef: 'Amy lost her', dist: ['her', 'she', 'his'] },
          { name: 'we', possAdj: 'our', possPron: 'ours', obj: 'us', hintRef: 'We lost our', dist: ['our', 'us', 'theirs'] },
          { name: 'the twins', possAdj: 'their', possPron: 'theirs', obj: 'them', hintRef: 'The twins lost their', dist: ['their', 'them', 'ours'] }
        ]);
        const beQ = isPl ? 'are these' : 'is this';
        const pronAns = isPl ? "They're" : "It's";

        if (tType === 'mc') {
          const q = mkMC(
            `tpl:ch4:mc:${item}:${owner.possPron}`, tag, diff,
            `Whose ${item} ${beQ}? — ${owner.hintRef} ${item}. I think ${pronAns.toLowerCase()} ____.`,
            [owner.possPron, ...owner.dist], 0,
            '', 'No noun follows the blank → use a possessive pronoun (no apostrophe!).',
            [], [`Use the possessive pronoun "${owner.possPron}" with no noun after it.`]
          );
          q.templateId = this.id; q.unit = 'ch4';
          return q;
        }
        if (tType === 'fill') {
          const q = mkFill(
            `tpl:ch4:fill:${item}:${owner.possPron}`, tag, diff,
            `Whose ${item} ${beQ}? — ${owner.hintRef} ${item}. ${pronAns}`, '.', 'possessive pronoun', [owner.possPron],
            '', `What is the possessive pronoun for "${owner.possAdj}"?`,
            [], [`"${owner.possAdj} ${item}" → "${owner.possPron}".`]
          );
          q.templateId = this.id; q.unit = 'ch4';
          return q;
        }
        if (tType === 'proofread') {
          const wrongBe = isPl ? 'is' : 'are';
          const rightBe = isPl ? 'are' : 'is';
          const dem = isPl ? 'these' : 'this';
          const tokens = ['Whose', ...item.split(' '), wrongBe, dem];
          const q = mkProof(
            `tpl:ch4:prf:${item}:${rightBe}`, tag, diff,
            tokens, 1 + item.split(' ').length, [rightBe], '?',
            '', `"${item}" is ${isPl ? 'plural' : 'singular'} — check "is" vs "are".`,
            [], [`"${item}" is ${isPl ? 'plural' : 'singular'} → ${wrongBe} → ${rightBe}.`]
          );
          q.templateId = this.id; q.unit = 'ch4';
          return q;
        }
        const belongVerb = isPl ? 'belong' : 'belongs';
        const dem = isPl ? 'These' : 'This';
        const tokens = [dem, ...item.split(' '), belongVerb, 'to', owner.obj];
        const q = mkReorder(
          `tpl:ch4:reo:${item}:${owner.obj}`, tag, diff,
          tokens, '.',
          '', `Order: ${dem} ${item} + ${belongVerb} to + object pronoun (${owner.obj}).`,
          [], [`Correct order: ${tokens.join(' ')}.`]
        );
        q.templateId = this.id; q.unit = 'ch4';
        return q;
      }
    },

    // 5. Ch 5: Present Perfect (has/have + p.p. & already/just/yet) — strictly single-blank fill
    {
      id: 'p5:sem1:eng:tpl:ch5_present_perfect',
      grade: 'p5', term: 'sem1', stage: 's2', book: '5A', bookLabel: 'P5 5A (Ch 1–6)',
      subject: 'english', unit: 'ch5', lesson: 'Ch 5', topic: 'Ch 5: Present Perfect (already/just/yet) (Dynamic)',
      type: 'template', questionTypes: ['mc', 'fill', 'proofread', 'reorder'],
      diff: 'standard', tags: ['dynamic', 's2', 'ch5'],
      params: { modes: ['mc', 'fill', 'proofread', 'reorder'] },
      generate: function (diff, targetType) {
        const tag = { zh: 'Ch 5: Going on a tour', en: 'Ch 5: Going on a tour' };
        const tType = targetType || pick(['mc', 'fill', 'proofread', 'reorder']);
        const s = pick(SUBJECTS);
        const acts = [
          { base: 'pack', past: 'packed', pp: 'packed', obj: s.num === 'pl' ? `${s.possAdj} suitcases` : `${s.possAdj} suitcase` },
          { base: 'eat', past: 'ate', pp: 'eaten', obj: 'local food' },
          { base: 'buy', past: 'bought', pp: 'bought', obj: 'some souvenirs', negObj: 'any souvenirs' },
          { base: 'send', past: 'sent', pp: 'sent', obj: 'postcards', negObj: 'any postcards' },
          { base: 'write', past: 'wrote', pp: 'written', obj: 'a travel diary', negObj: 'the travel diary' },
          { base: 'book', past: 'booked', pp: 'booked', obj: 'a local tour', negObj: 'the local tour' }
        ];
        const a = pick(acts);
        const negObj = a.negObj || a.obj;

        if (tType === 'mc') {
          const isNeg = Math.random() < 0.5;
          if (isNeg) {
            const q = mkMC(
              `tpl:ch5:mc:neg:${s.text}:${a.base}`, tag, diff,
              `${s.text} ${s.auxHaveNeg} ${a.pp} ${negObj} ____.`,
              ['yet', 'already', 'just', 'ever'], 0,
              '', 'Which time word goes at the end of negative Present Perfect sentences?',
              [], ['Use "yet" at the end of negative sentences and questions.']
            );
            q.templateId = this.id; q.unit = 'ch5';
            return q;
          }
          const wrongAux = s.thirdSg ? 'have' : 'has';
          const q = mkMC(
            `tpl:ch5:mc:pos:${s.text}:${a.base}`, tag, diff,
            `${s.text} ____ already ${a.pp} ${a.obj}.`,
            [s.auxHave, wrongAux, 'is', 'did'], 0,
            '', `Match the helping verb (has/have) to "${s.text}".`,
            [], [`"${s.text}" takes "${s.auxHave}" in Present Perfect.`]
          );
          q.templateId = this.id; q.unit = 'ch5';
          return q;
        }

        if (tType === 'fill') {
          // Strictly single contiguous blank! Exclude "I" from self-questions ("Have I ... yet?")
          const askQ = s.text !== 'I' && Math.random() < 0.5;
          if (askQ) {
            const capAux = s.auxHave.charAt(0).toUpperCase() + s.auxHave.slice(1);
            const q = mkFill(
              `tpl:ch5:fill:q:${s.text}:${a.base}`, tag, diff,
              `${capAux} ${s.lower}`, `${negObj} yet?`, a.base, [a.pp],
              '', `Use the past participle (p.p.) of "${a.base}" after "${capAux}".`,
              [], [`Present Perfect uses past participle: ${a.base} → ${a.pp}.`]
            );
            q.templateId = this.id; q.unit = 'ch5';
            return q;
          }
          const q = mkFill(
            `tpl:ch5:fill:neg:${s.text}:${a.base}`, tag, diff,
            `${s.text}`, `${negObj} yet.`, `not / ${a.base}`, [`${s.auxHaveNeg} ${a.pp}`, `${s.auxHave} not ${a.pp}`],
            '', `"Yet" signals Present Perfect negative: ${s.auxHaveNeg} + p.p.`,
            [], [`"${s.text}" + ${s.auxHaveNeg} + ${a.pp} (${a.base} → ${a.pp}).`]
          );
          q.templateId = this.id; q.unit = 'ch5';
          return q;
        }

        if (tType === 'proofread') {
          const wrongForm = a.base === a.pp ? a.base + 'ing' : a.base;
          const tokens = [...s.text.split(' '), s.auxHaveNeg, wrongForm, ...negObj.split(' '), 'yet'];
          const errIdx = s.text.split(' ').length + 1;
          const q = mkProof(
            `tpl:ch5:prf:${s.text}:${a.base}`, tag, diff,
            tokens, errIdx, [a.pp], '.',
            '', `After "${s.auxHaveNeg}", use the past participle (p.p.).`,
            [], [`Use past participle after "${s.auxHaveNeg}": ${wrongForm} → ${a.pp}.`]
          );
          q.templateId = this.id; q.unit = 'ch5';
          return q;
        }

        const tokens = [...s.text.split(' '), s.auxHave, 'already', a.pp, ...a.obj.split(' ')];
        const q = mkReorder(
          `tpl:ch5:reo:${s.text}:${a.base}`, tag, diff,
          tokens, '.',
          '', `Order: ${s.text} + ${s.auxHave} + already + ${a.pp} + ${a.obj}.`,
          [], [`Correct order: ${tokens.join(' ')}.`]
        );
        q.templateId = this.id; q.unit = 'ch5';
        return q;
      }
    },

    // 6. Ch 6 & 5-Tense: Present Perfect (ever/never/been to) vs Simple Past (yesterday/last year)
    {
      id: 'p5:sem1:eng:tpl:ch6_perf_vs_past',
      grade: 'p5', term: 'sem1', stage: 's2', book: '5A', bookLabel: 'P5 5A (Ch 1–6)',
      subject: 'english', unit: 'ch6', lesson: 'Ch 6', topic: 'Ch 6: Present Perfect vs Simple Past (Dynamic)',
      type: 'template', questionTypes: ['mc', 'fill', 'proofread'],
      diff: 'standard', tags: ['dynamic', 's2', 'ch6', 'tense'],
      params: { modes: ['mc', 'fill', 'proofread'] },
      generate: function (diff, targetType) {
        const tag = { zh: 'Ch 6: Travel fun', en: 'Ch 6: Travel fun' };
        const tType = targetType || pick(['mc', 'fill', 'proofread']);
        const s = pick(SUBJECTS);
        const places = ['Japan', 'Thailand', 'Korea', 'Singapore', 'London'];
        const place = pick(places);
        const pastMarkers = ['last summer', 'last year', 'two months ago', 'yesterday'];
        const timeMark = pick(pastMarkers);
        const tripVerbs = [
          { base: 'visit', past: 'visited', pp: 'visited', obj: 'a chocolate factory' },
          { base: 'explore', past: 'explored', pp: 'explored', obj: 'a famous cave' },
          { base: 'eat', past: 'ate', pp: 'eaten', obj: 'fresh sushi' },
          { base: 'take', past: 'took', pp: 'taken', obj: 'many photos' }
        ];
        const tv = pick(tripVerbs);

        if (tType === 'mc') {
          const isPast = Math.random() < 0.5;
          if (isPast) {
            const q = mkMC(
              `tpl:ch6:mc:past:${s.text}:${tv.base}:${timeMark}`, tag, diff,
              `${s.text} ____ ${tv.obj} in ${place} ${timeMark}.`,
              [tv.past, `${s.auxHave} ${tv.pp}`, tv.base, `${s.bePres} ${tv.base}ing`.replace('eing', 'ing')], 0,
              '', `"${timeMark}" is a specific past time → use Simple Past!`,
              [], [`Specific past time ("${timeMark}") → Simple Past: "${tv.past}".`]
            );
            q.templateId = this.id; q.unit = 'ch6';
            return q;
          }
          const q = mkMC(
            `tpl:ch6:mc:been:${s.text}:${place}`, tag, diff,
            `${s.text} ${s.auxHave} never ____ to ${place} before.`,
            ['been', 'gone', 'went', 'go'], 0,
            '', 'Use "have/has been to" for life travel experience.',
            [], ['For visiting a place as life experience, use "been to".']
          );
          q.templateId = this.id; q.unit = 'ch6';
          return q;
        }

        if (tType === 'fill') {
          const q = mkFill(
            `tpl:ch6:fill:past:${s.text}:${tv.base}:${timeMark}`, tag, diff,
            `${s.text}`, `${tv.obj} in ${place} ${timeMark}.`, tv.base, [tv.past],
            '', `Notice the specific past time "${timeMark}" → use Simple Past.`,
            [], [`"${timeMark}" requires Simple Past: ${tv.base} → ${tv.past}.`]
          );
          q.templateId = this.id; q.unit = 'ch6';
          return q;
        }

        const tokens = [...s.text.split(' '), s.auxHave, 'never', 'went', 'to', place];
        const errIdx = s.text.split(' ').length + 2;
        const q = mkProof(
          `tpl:ch6:prf:been:${s.text}:${place}`, tag, diff,
          tokens, errIdx, ['been'], '.',
          '', 'Never use "went" after "have/has" — use "been to" for travel experience.',
          [], ['Use "been" instead of "went" in Present Perfect: went → been.']
        );
        q.templateId = this.id; q.unit = 'ch6';
        return q;
      }
    }
  ];

  // Register a companion tenseMix alias of Ch 6 contrast template
  const tenseAlias = Object.assign({}, ENG_TEMPLATES[5], {
    id: 'p5:sem1:eng:tpl:tense_perf_vs_past',
    unit: 'tenseMix',
    lesson: '5-Tense',
    topic: '5-Tense Master Review (Dynamic)',
    generate: function (diff, targetType) {
      const q = ENG_TEMPLATES[5].generate(diff, targetType);
      q.key = q.key.replace(/^tpl:ch6:/, 'tpl:tense:');
      q.id = q.key;
      q.tag = { zh: '5-Tense Master Review', en: '5-Tense Master Review' };
      q.templateId = 'p5:sem1:eng:tpl:tense_perf_vs_past';
      q.unit = 'tenseMix';
      return q;
    }
  });

  global.StudyData.registerPack({
    packId: 'p5_sem1_english_dynamic_templates',
    subject: 'english',
    scope: 'term',
    grade: 'p5',
    term: 'sem1',
    stages: ['s1', 's2'],
    book: '5A',
    bookLabel: 'P5 5A (Ch 1–6)',
    version: 1,
    questions: ENG_TEMPLATES.concat([tenseAlias])
  });
})(window);

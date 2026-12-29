// ============================================
// ShabdRush (शब्द रश) — Learning Journey Data
// Edit this file to add new words, sentences, chats, or traps!
// ============================================

const WORLDS = [
  {
    id: 1,
    mode: "shabd",
    icon: "🌱",
    name: "First Words",
    hindiName: "पहली शुरुआत",
    subtitle: "Quick Match · 10 everyday words",
    badgeId: "shuruat_star",
    items: [
      { id: "w1_1", emoji: "💧", hindi: "पानी", hinglish: "paani", english: "Water", pronHi: "वॉटर", example: "Please give me some water." },
      { id: "w1_2", emoji: "🏠", hindi: "घर", hinglish: "ghar", english: "Home", pronHi: "होम", example: "I am going home now." },
      { id: "w1_3", emoji: "🤝", hindi: "दोस्त", hinglish: "dost", english: "Friend", pronHi: "फ़्रेंड", example: "He is my best friend." },
      { id: "w1_4", emoji: "🙏", hindi: "मदद", hinglish: "madad", english: "Help", pronHi: "हेल्प", example: "Thank you for your help." },
      { id: "w1_5", emoji: "⏰", hindi: "समय", hinglish: "samay", english: "Time", pronHi: "टाइम", example: "What time is it right now?" },
      { id: "w1_6", emoji: "📖", hindi: "किताब", hinglish: "kitaab", english: "Book", pronHi: "बुक", example: "I am reading a good book." },
      { id: "w1_7", emoji: "☕", hindi: "चाय", hinglish: "chai", english: "Tea", pronHi: "टी", example: "Would you like some tea?" },
      { id: "w1_8", emoji: "😊", hindi: "खुशी", hinglish: "khushi", english: "Happiness", pronHi: "हैपीनेस", example: "Learning brings happiness." },
      { id: "w1_9", emoji: "💰", hindi: "पैसा", hinglish: "paisa", english: "Money", pronHi: "मनी", example: "Save some money every month." },
      { id: "w1_10", emoji: "🚀", hindi: "कोशिश", hinglish: "koshish", english: "Try", pronHi: "ट्राय", example: "Keep trying every single day!" }
    ]
  },
  {
    id: 2,
    mode: "sentence",
    icon: "🧩",
    name: "Sentence Flip",
    hindiName: "वाक्य बनाना",
    subtitle: "Word Order · Build 7 sentences",
    badgeId: "sentence_builder",
    items: [
      {
        id: "w2_1",
        hindi: "मैं पानी पीता हूँ",
        hinglish: "Main paani peeta hoon",
        answer: ["I", "drink", "water"],
        distractors: ["am", "eat"],
        flipTip: "In English, the action word 'drink' moves right after 'I'!"
      },
      {
        id: "w2_2",
        hindi: "वह अंग्रेज़ी सीख रही है",
        hinglish: "Wah angrezi seekh rahi hai",
        answer: ["She", "is", "learning", "English"],
        distractors: ["are", "learn"],
        flipTip: "Hindi ends with 'hai' — English puts 'is learning' in the middle."
      },
      {
        id: "w2_3",
        hindi: "मुझे मदद चाहिए",
        hinglish: "Mujhe madad chahiye",
        answer: ["I", "need", "help"],
        distractors: ["want", "is"],
        flipTip: "'Need' jumps right between 'I' and 'help'."
      },
      {
        id: "w2_4",
        hindi: "मेरा नाम राज है",
        hinglish: "Mera naam Raj hai",
        answer: ["My", "name", "is", "Raj"],
        distractors: ["am", "are"],
        flipTip: "Don't leave 'is' at the end — English puts it right after 'name'."
      },
      {
        id: "w2_5",
        hindi: "स्टेशन कहाँ है?",
        hinglish: "Station kahaan hai?",
        answer: ["Where", "is", "the", "station?"],
        distractors: ["what", "are"],
        flipTip: "Questions in English start with 'Where is...'!"
      },
      {
        id: "w2_6",
        hindi: "मैं घर जा रहा हूँ",
        hinglish: "Main ghar ja raha hoon",
        answer: ["I", "am", "going", "home"],
        distractors: ["to", "is"],
        flipTip: "Tip: We say 'going home' — no need for 'to' before home!"
      },
      {
        id: "w2_7",
        hindi: "आप बहुत अच्छे हैं",
        hinglish: "Aap bahut acche hain",
        answer: ["You", "are", "very", "kind"],
        distractors: ["is", "goodness"],
        flipTip: "'You' always pairs with 'are', never 'is'."
      }
    ]
  },
  {
    id: 3,
    mode: "chat",
    icon: "💬",
    name: "Daily Life",
    hindiName: "रोज़ की ज़िंदगी",
    subtitle: "Mini Stories · 3 real-life chats",
    badgeId: "daily_talker",
    items: [
      {
        id: "w3_s1",
        scene: "At a Café",
        hindiScene: "कैफ़े में",
        avatar: "🧑‍🍳",
        speaker: "Waiter",
        turns: [
          {
            prompt: "Hi! Welcome in. What would you like to order?",
            hindiHint: "नमस्ते! आप क्या ऑर्डर करना चाहेंगे?",
            choices: [
              { text: "One cup of tea, please.", correct: true, reply: "Great choice! With sugar?" },
              { text: "Give me tea fast.", correct: false, note: "Adding 'please' sounds much friendlier and more polite!" },
              { text: "I am wanting tea.", correct: false, note: "Say 'I want tea' or 'One cup of tea, please.'" }
            ]
          },
          {
            prompt: "Would you like less sugar?",
            hindiHint: "क्या आपको कम चीनी चाहिए?",
            choices: [
              { text: "Yes, less sugar please.", correct: true, reply: "Got it! Coming right up." },
              { text: "Sugar small do.", correct: false, note: "In English, say 'less sugar' — it's short and natural!" },
              { text: "No problem, anything put.", correct: false, note: "Try 'Yes, less sugar please' to be clear." }
            ]
          },
          {
            prompt: "Here is your tea! That will be 30 rupees.",
            hindiHint: "लीजिए आपकी चाय! 30 रुपये हुए।",
            choices: [
              { text: "Thank you so much!", correct: true, reply: "You're welcome! Enjoy your tea." },
              { text: "Okay bye.", correct: false, note: "A quick 'Thank you!' always makes a great impression." },
              { text: "I give money now.", correct: false, note: "Say 'Thank you!' or 'Here you go!'" }
            ]
          }
        ]
      },
      {
        id: "w3_s2",
        scene: "Asking Directions",
        hindiScene: "रास्ता पूछना",
        avatar: "🧑",
        speaker: "Stranger",
        turns: [
          {
            prompt: "Start the conversation politely:",
            hindiHint: "शुरुआत विनम्रता से करें:",
            choices: [
              { text: "Excuse me, can you help me?", correct: true, reply: "Of course! Where do you want to go?" },
              { text: "Hey listen, come here.", correct: false, note: "'Excuse me' is the magic polite opener in English!" },
              { text: "Tell me station.", correct: false, note: "Start softly with 'Excuse me, can you help me?'" }
            ]
          },
          {
            prompt: "Where would you like to go?",
            hindiHint: "आप कहाँ जाना चाहते हैं?",
            choices: [
              { text: "How far is the metro station?", correct: true, reply: "It's a 5-minute walk straight ahead." },
              { text: "Metro where is coming?", correct: false, note: "Use 'How far is…' or 'Where is the metro station?'" },
              { text: "Go metro how?", correct: false, note: "A clear question is 'How far is the metro station?'" }
            ]
          },
          {
            prompt: "Just go straight and turn left at the signal.",
            hindiHint: "सीधे जाइए और सिग्नल से बाएँ मुड़िए।",
            choices: [
              { text: "Thanks, that helps a lot!", correct: true, reply: "Happy to help! Have a great day." },
              { text: "Okay good.", correct: false, note: "Try 'Thanks, that helps a lot!' — warm and natural." },
              { text: "I understood all.", correct: false, note: "Simple 'Thanks, that helps a lot!' sounds native." }
            ]
          }
        ]
      },
      {
        id: "w3_s3",
        scene: "First Hello at Work",
        hindiScene: "ऑफ़िस में परिचय",
        avatar: "👩‍💼",
        speaker: "Manager",
        turns: [
          {
            prompt: "Hi! It's nice to meet you. Who are you?",
            hindiHint: "नमस्ते! आपसे मिलकर अच्छा लगा।",
            choices: [
              { text: "Hi, I'm Priya. Nice to meet you!", correct: true, reply: "Welcome to the team, Priya!" },
              { text: "Myself Priya.", correct: false, note: "Avoid 'Myself...' — simply say 'I'm Priya' or 'My name is Priya.'" },
              { text: "Good name Priya.", correct: false, note: "Native speakers say 'I'm Priya. Nice to meet you!'" }
            ]
          },
          {
            prompt: "Did you find the office easily?",
            hindiHint: "क्या आपको ऑफ़िस आसानी से मिल गया?",
            choices: [
              { text: "Yes, it was easy to find.", correct: true, reply: "Awesome! Let me show you your desk." },
              { text: "Yes, easily I came.", correct: false, note: "Clean phrasing: 'Yes, it was easy to find.'" },
              { text: "Found nicely.", correct: false, note: "Try 'Yes, it was easy to find.'" }
            ]
          },
          {
            prompt: "Let me know if you need anything.",
            hindiHint: "कुछ भी ज़रूरत हो तो बताइएगा।",
            choices: [
              { text: "Sure, I will. Thank you!", correct: true, reply: "Great! Let's have a wonderful day." },
              { text: "Yes please do needful.", correct: false, note: "Modern English prefers 'Sure, I will. Thank you!'" },
              { text: "Okay mam bye.", correct: false, note: "Confident & warm: 'Sure, I will. Thank you!'" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 4,
    mode: "trap",
    icon: "⚡",
    name: "Trap Buster",
    hindiName: "ग़लतियाँ सुधारो",
    subtitle: "Boss Battle · Beat 7 common traps",
    badgeId: "trap_buster",
    bossName: "Galti Monster",
    bossEmoji: "👾",
    items: [
      {
        id: "w4_1",
        hindi: "मेरा नाम राहुल है।",
        hinglish: "Mera naam Rahul hai.",
        trap: "Myself Rahul.",
        natural: "I'm Rahul.",
        tip: "Never introduce yourself with 'Myself'. Use 'I'm…' or 'My name is…'."
      },
      {
        id: "w4_2",
        hindi: "मुझे नहीं पता था।",
        hinglish: "Mujhe nahi pata tha.",
        trap: "I didn't knew.",
        natural: "I didn't know.",
        tip: "After 'didn't', always use the base verb ('know', NOT 'knew')."
      },
      {
        id: "w4_3",
        hindi: "मुझे सर्दी हो गई है।",
        hinglish: "Mujhe sardi ho gayi hai.",
        trap: "I am having a cold.",
        natural: "I have a cold.",
        tip: "For health & owning things, use 'I have' instead of 'I am having'."
      },
      {
        id: "w4_4",
        hindi: "कृपया वापस जवाब दें।",
        hinglish: "Kripya waapas jawaab dein.",
        trap: "Please revert back.",
        natural: "Please reply.",
        tip: "'Revert' already means go back — 'Please reply' is cleaner and natural!"
      },
      {
        id: "w4_5",
        hindi: "मेरा एक सवाल है।",
        hinglish: "Mera ek sawaal hai.",
        trap: "I have a doubt.",
        natural: "I have a question.",
        tip: "When asking for clarification, English speakers say 'I have a question.'"
      },
      {
        id: "w4_6",
        hindi: "वह मुझसे बड़ा है।",
        hinglish: "Wah mujhse bada hai.",
        trap: "He is more elder than me.",
        natural: "He is older than me.",
        tip: "Don't add 'more' before 'older' or 'elder'. Just say 'older than me'."
      },
      {
        id: "w4_7",
        hindi: "चलो आज रात मिलते हैं।",
        hinglish: "Chalo aaj raat milte hain.",
        trap: "Let's meet on tonight.",
        natural: "Let's meet tonight.",
        tip: "Never put 'on' or 'in' before 'today', 'tomorrow', or 'tonight'."
      }
    ]
  },
  {
    id: 5,
    mode: "grammar",
    icon: "🕰️",
    name: "Tense Time Machine",
    hindiName: "सभी 12 काल (Tenses)",
    subtitle: "All 12 Tenses · 24 Practice Questions",
    badgeId: "tense_master",
    items: [
      {
        id: "w5_1",
        tag: "⚡ Simple Present · रोज़ की आदत",
        hindi: "वह रोज़ सुबह दौड़ता है।",
        hinglish: "Wah roz subah daudta hai.",
        blankSentence: "He ___ every morning.",
        options: ["runs", "is running", "ran", "will run"],
        answer: "runs",
        rule: "पहचान: ता है / ती है। Habit/routine → Subject + V1 (+ s/es for he/she/it)."
      },
      {
        id: "w5_1b",
        tag: "⚡ Simple Present (Negative) · नहीं",
        hindi: "वह चाय नहीं पीती है।",
        hinglish: "Wah chai nahi peeti hai.",
        blankSentence: "She ___ drink tea.",
        options: ["doesn't", "don't", "isn't", "didn't"],
        answer: "doesn't",
        rule: "Negative with he/she/it → doesn't + V1 (no 's' on drink!)."
      },
      {
        id: "w5_2",
        tag: "⚡ Present Continuous · अभी हो रहा है",
        hindi: "वे अभी क्रिकेट खेल रहे हैं।",
        hinglish: "We abhi cricket khel rahe hain.",
        blankSentence: "They ___ cricket right now.",
        options: ["are playing", "play", "played", "have played"],
        answer: "are playing",
        rule: "पहचान: रहा है / रहे हैं। Happening NOW → is / am / are + Verb-ing."
      },
      {
        id: "w5_2b",
        tag: "⚡ Present Continuous (Question)",
        hindi: "क्या तुम अभी पढ़ रहे हो?",
        hinglish: "Kya tum abhi padh rahe ho?",
        blankSentence: "___ you studying right now?",
        options: ["Are", "Do", "Is", "Did"],
        answer: "Are",
        rule: "Question in Present Continuous → Am/Is/Are + Subject + Verb-ing?"
      },
      {
        id: "w5_3",
        tag: "⚡ Present Perfect · अभी पूरा हुआ",
        hindi: "मैंने अपना काम पूरा कर लिया है।",
        hinglish: "Maine apna kaam poora kar liya hai.",
        blankSentence: "I ___ my work.",
        options: ["have finished", "finished", "am finishing", "will finish"],
        answer: "have finished",
        rule: "पहचान: चुका है / लिया है। Just finished → has / have + V3 (3rd form)."
      },
      {
        id: "w5_3b",
        tag: "⚡ Present Perfect (Negative)",
        hindi: "उसने अभी तक खाना नहीं खाया है।",
        hinglish: "Usne abhi tak khaana nahi khaaya hai.",
        blankSentence: "He ___ eaten yet.",
        options: ["hasn't", "didn't", "isn't", "doesn't"],
        answer: "hasn't",
        rule: "'Yet' (अभी तक) pairs with Present Perfect → hasn't / haven't + V3."
      },
      {
        id: "w5_4",
        tag: "⚡ Present Perfect Continuous · समय से चल रहा है",
        hindi: "वह दो घंटे से पढ़ रहा है।",
        hinglish: "Wah do ghante se padh raha hai.",
        blankSentence: "He ___ for two hours.",
        options: ["has been studying", "is studying", "studied", "studies"],
        answer: "has been studying",
        rule: "पहचान: से + रहा है (with for/since) → has/have + been + Verb-ing."
      },
      {
        id: "w5_4b",
        tag: "⚡ Present Perfect Continuous (Since)",
        hindi: "मैं 2022 से यहाँ रह रहा हूँ।",
        hinglish: "Main 2022 se yahaan rah raha hoon.",
        blankSentence: "I ___ living here since 2022.",
        options: ["have been", "am", "was", "will be"],
        answer: "have been",
        rule: "With 'I/you/we/they' + for/since → have been + Verb-ing."
      },
      {
        id: "w5_5",
        tag: "⏳ Simple Past · बीता हुआ कल",
        hindi: "हम कल दिल्ली गए थे।",
        hinglish: "Hum kal Delhi gaye the.",
        blankSentence: "We ___ to Delhi yesterday.",
        options: ["went", "go", "have gone", "are going"],
        answer: "went",
        rule: "पहचान: गया / किया / था (finished past) → Subject + V2 (2nd form)."
      },
      {
        id: "w5_5b",
        tag: "⏳ Simple Past (Question)",
        hindi: "क्या तुमने कल फ़िल्म देखी?",
        hinglish: "Kya tumne kal film dekhi?",
        blankSentence: "Did you ___ the movie yesterday?",
        options: ["watch", "watched", "watching", "watches"],
        answer: "watch",
        rule: "After 'Did', ALWAYS use V1 (base form): 'Did you watch?', NOT 'watched'!"
      },
      {
        id: "w5_6",
        tag: "⏳ Past Continuous · उस समय चल रहा था",
        hindi: "जब तुम आए, मैं सो रहा था।",
        hinglish: "Jab tum aaye, main so raha tha.",
        blankSentence: "I ___ when you called.",
        options: ["was sleeping", "slept", "am sleeping", "have slept"],
        answer: "was sleeping",
        rule: "पहचान: रहा था / रही थी। In progress in the past → was / were + Verb-ing."
      },
      {
        id: "w5_6b",
        tag: "⏳ Past Continuous (Plural)",
        hindi: "बच्चे पार्क में खेल रहे थे।",
        hinglish: "Bacche park mein khel rahe the.",
        blankSentence: "The kids ___ in the park.",
        options: ["were playing", "was playing", "are playing", "played"],
        answer: "were playing",
        rule: "Use 'was' with I/he/she/it; use 'were' with you/we/they/kids!"
      },
      {
        id: "w5_7",
        tag: "⏳ Past Perfect · पहले ही हो चुका था",
        hindi: "मेरे पहुँचने से पहले ट्रेन जा चुकी थी।",
        hinglish: "Mere pahunchne se pehle train ja chuki thi.",
        blankSentence: "The train ___ before I arrived.",
        options: ["had left", "left", "has left", "was leaving"],
        answer: "had left",
        rule: "पहचान: चुका था (before another past event) → had + V3."
      },
      {
        id: "w5_7b",
        tag: "⏳ Past Perfect (Negative)",
        hindi: "वह पहले कभी ताजमहल नहीं गई थी।",
        hinglish: "Wah pehle kabhi Taj Mahal nahi gayi thi.",
        blankSentence: "She ___ never seen the Taj Mahal before.",
        options: ["had", "has", "was", "did"],
        answer: "had",
        rule: "Past Perfect uses 'had' for ALL subjects (I/he/she/we/they) + V3."
      },
      {
        id: "w5_8",
        tag: "⏳ Past Perfect Continuous · पहले से चल रहा था",
        hindi: "सुबह से बारिश हो रही थी।",
        hinglish: "Subah se baarish ho rahi thi.",
        blankSentence: "It ___ since morning.",
        options: ["had been raining", "is raining", "rains", "will rain"],
        answer: "had been raining",
        rule: "पहचान: से + रहा था (for/since in past) → had + been + Verb-ing."
      },
      {
        id: "w5_8b",
        tag: "⏳ Past Perfect Continuous (For)",
        hindi: "वे 1 घंटे से इंतज़ार कर रहे थे।",
        hinglish: "We ek ghante se intezaar kar rahe the.",
        blankSentence: "They had been ___ for an hour.",
        options: ["waiting", "waited", "wait", "waits"],
        answer: "waiting",
        rule: "After 'had been', always use the -ing form (waiting)."
      },
      {
        id: "w5_9",
        tag: "🚀 Simple Future · आने वाला कल",
        hindi: "मैं कल तुम्हें फ़ोन करूँगा।",
        hinglish: "Main kal tumhein phone karoonga.",
        blankSentence: "I ___ you tomorrow.",
        options: ["will call", "called", "call", "am calling"],
        answer: "will call",
        rule: "पहचान: गा / गे / गी। Future plan/promise → will + V1."
      },
      {
        id: "w5_9b",
        tag: "🚀 Simple Future (Negative)",
        hindi: "मैं देर से नहीं आऊँगा।",
        hinglish: "Main der se nahi aaoonga.",
        blankSentence: "I ___ be late.",
        options: ["won't", "don't", "didn't", "haven't"],
        answer: "won't",
        rule: "'won't' = short form of 'will not' (नहीं करूँगा/होगा)!"
      },
      {
        id: "w5_10",
        tag: "🚀 Future Continuous · उस समय चल रहा होगा",
        hindi: "कल इस समय मैं यात्रा कर रहा होऊँगा।",
        hinglish: "Kal is samay main yatra kar raha hoonga.",
        blankSentence: "This time tomorrow, I ___ .",
        options: ["will be traveling", "travel", "traveled", "have traveled"],
        answer: "will be traveling",
        rule: "पहचान: रहा होगा / रहा होऊँगा → will + be + Verb-ing."
      },
      {
        id: "w5_10b",
        tag: "🚀 Future Continuous (Tonight)",
        hindi: "आज रात 8 बजे वह काम कर रही होगी।",
        hinglish: "Aaj raat 8 baje wah kaam kar rahi hogi.",
        blankSentence: "At 8 PM tonight, she ___ .",
        options: ["will be working", "worked", "works", "has worked"],
        answer: "will be working",
        rule: "Action in progress at a specific future time → will be + Verb-ing."
      },
      {
        id: "w5_11",
        tag: "🚀 Future Perfect · तब तक पूरा हो चुका होगा",
        hindi: "शाम तक हम पहुँच चुके होंगे।",
        hinglish: "Shaam tak hum pahunch chuke honge.",
        blankSentence: "By evening, we ___ there.",
        options: ["will have reached", "reached", "reach", "are reaching"],
        answer: "will have reached",
        rule: "पहचान: तक + चुका होगा (by + time) → will + have + V3."
      },
      {
        id: "w5_11b",
        tag: "🚀 Future Perfect (By Tomorrow)",
        hindi: "कल तक मैं यह किताब पढ़ चुका होऊँगा।",
        hinglish: "Kal tak main yeh kitaab padh chuka hoonga.",
        blankSentence: "By tomorrow, I will have ___ this book.",
        options: ["read", "reading", "reads", "to read"],
        answer: "read",
        rule: "'Will have' always takes V3 (read → pronounced 'red' in V3!)."
      },
      {
        id: "w5_12",
        tag: "🚀 Future Perfect Continuous · समय से चल रहा होगा",
        hindi: "अगले महीने मुझे यहाँ काम करते हुए 2 साल हो चुके होंगे।",
        hinglish: "Agle mahine mujhe yahaan kaam karte hue 2 saal honge.",
        blankSentence: "Next month, I ___ here for two years.",
        options: ["will have been working", "am working", "worked", "work"],
        answer: "will have been working",
        rule: "पहचान: भविष्य में समय से रहा होगा → will + have + been + Verb-ing."
      },
      {
        id: "w5_12b",
        tag: "🚀 Future Perfect Continuous (By Noon)",
        hindi: "दोपहर तक वह 3 घंटे से सफ़र कर रहा होगा।",
        hinglish: "Dopahar tak wah 3 ghante se safar kar raha hoga.",
        blankSentence: "By noon, he will have been ___ for 3 hours.",
        options: ["driving", "drove", "drive", "drives"],
        answer: "driving",
        rule: "Always finish 'will have been' with Verb-ing (driving)."
      }
    ]
  },
  {
    id: 6,
    mode: "grammar",
    icon: "🎯",
    name: "Preposition Ninja",
    hindiName: "स्थान और समय (Prepositions)",
    subtitle: "IN / ON / AT, For / Since · 16 Questions",
    badgeId: "preposition_ninja",
    items: [
      {
        id: "w6_1",
        tag: "⏰ Exact Time",
        hindi: "मीटिंग 5 बजे है।",
        hinglish: "Meeting paanch baje hai.",
        blankSentence: "The meeting is ___ 5 PM.",
        options: ["at", "on", "in", "to"],
        answer: "at",
        rule: "AT = exact clock time (at 5 PM, at noon, at night)."
      },
      {
        id: "w6_2",
        tag: "📅 Days & Dates",
        hindi: "हम सोमवार को मिलेंगे।",
        hinglish: "Hum Somwaar ko milenge.",
        blankSentence: "We will meet ___ Monday.",
        options: ["on", "at", "in", "by"],
        answer: "on",
        rule: "ON = days & dates (on Monday, on 15th August)."
      },
      {
        id: "w6_3",
        tag: "🗓️ Months / Years / Cities",
        hindi: "मेरा जन्म जुलाई में हुआ था।",
        hinglish: "Mera janm July mein hua tha.",
        blankSentence: "I was born ___ July.",
        options: ["in", "on", "at", "from"],
        answer: "in",
        rule: "IN = big time or place (in July, in 2026, in India)."
      },
      {
        id: "w6_4",
        tag: "📍 Surface",
        hindi: "फ़ोन मेज़ पर है।",
        hinglish: "Phone mez par hai.",
        blankSentence: "The phone is ___ the table.",
        options: ["on", "in", "at", "under"],
        answer: "on",
        rule: "ON = touching a flat surface (on the table, on the wall)."
      },
      {
        id: "w6_5",
        tag: "⏱️ Duration (कितनी देर?)",
        hindi: "मैं 3 घंटे से इंतज़ार कर रहा हूँ।",
        hinglish: "Main teen ghante se intezaar kar raha hoon.",
        blankSentence: "I have waited ___ three hours.",
        options: ["for", "since", "from", "at"],
        answer: "for",
        rule: "FOR = total duration (for 2 days, for 3 hours, for a week)."
      },
      {
        id: "w6_6",
        tag: "🕒 Starting Point (कब से?)",
        hindi: "सुबह से बारिश हो रही है।",
        hinglish: "Subah se baarish ho rahi hai.",
        blankSentence: "It has been raining ___ morning.",
        options: ["since", "for", "on", "by"],
        answer: "since",
        rule: "SINCE = exact start point (since morning, since 2020, since Monday)."
      },
      {
        id: "w6_7",
        tag: "📍 Inside Something",
        hindi: "चाबियाँ मेरे बैग में हैं।",
        hinglish: "Chaabiyaan mere bag mein hain.",
        blankSentence: "The keys are ___ my bag.",
        options: ["in", "on", "at", "to"],
        answer: "in",
        rule: "IN = inside an enclosed space (in the bag, in the room)."
      },
      {
        id: "w6_8",
        tag: "⬇️ Below / Beneath",
        hindi: "बिल्ली कुर्सी के नीचे है।",
        hinglish: "Billi kursi ke neeche hai.",
        blankSentence: "The cat is ___ the chair.",
        options: ["under", "over", "on", "in"],
        answer: "under",
        rule: "UNDER = directly below something (under the chair, under the bed)."
      },
      {
        id: "w6_9",
        tag: "↔️ Two Things",
        hindi: "वह दो दोस्तों के बीच बैठी है।",
        hinglish: "Wah do doston ke beech baithi hai.",
        blankSentence: "She is sitting ___ two friends.",
        options: ["between", "among", "on", "with"],
        answer: "between",
        rule: "BETWEEN = 2 items/people. (Use AMONG for 3 or more!)"
      },
      {
        id: "w6_10",
        tag: "🤝 Together / Tool",
        hindi: "मैं अपने भाई के साथ गया।",
        hinglish: "Main apne bhai ke saath gaya.",
        blankSentence: "I went ___ my brother.",
        options: ["with", "by", "to", "for"],
        answer: "with",
        rule: "WITH = together (के साथ) or using a tool (with a pen)."
      },
      {
        id: "w6_11",
        tag: "🚌 Transport / Deadline",
        hindi: "मैं बस से ऑफ़िस जाता हूँ।",
        hinglish: "Main bus se office jaata hoon.",
        blankSentence: "I go to work ___ bus.",
        options: ["by", "with", "in", "on"],
        answer: "by",
        rule: "BY = mode of travel (by bus, by train) or deadline (by 6 PM)."
      },
      {
        id: "w6_12",
        tag: "➡️ Direction",
        hindi: "हम बाज़ार जा रहे हैं।",
        hinglish: "Hum bazaar ja rahe hain.",
        blankSentence: "We are going ___ the market.",
        options: ["to", "at", "in", "from"],
        answer: "to",
        rule: "TO = movement toward a place (go to school, go to the market)."
      },
      {
        id: "w6_13",
        tag: "⬅️ Starting Place",
        hindi: "यह ट्रेन मुंबई से आ रही है।",
        hinglish: "Yeh train Mumbai se aa rahi hai.",
        blankSentence: "This train is coming ___ Mumbai.",
        options: ["from", "to", "in", "at"],
        answer: "from",
        rule: "FROM = origin / starting place (from Mumbai, from home)."
      },
      {
        id: "w6_14",
        tag: "🔙 Position (पीछे)",
        hindi: "स्कूल मंदिर के पीछे है।",
        hinglish: "School mandir ke peeche hai.",
        blankSentence: "The school is ___ the temple.",
        options: ["behind", "between", "under", "on"],
        answer: "behind",
        rule: "BEHIND = at the back of something (के पीछे)."
      },
      {
        id: "w6_15",
        tag: "📍 Close By (पास)",
        hindi: "मेरा घर पार्क के पास है।",
        hinglish: "Mera ghar park ke paas hai.",
        blankSentence: "My house is ___ the park.",
        options: ["near", "inside", "over", "by"],
        answer: "near",
        rule: "NEAR = close to (के पास)."
      },
      {
        id: "w6_16",
        tag: "⬆️ Above / Across",
        hindi: "पक्षी नदी के ऊपर उड़ रहे हैं।",
        hinglish: "Pakshi nadi ke upar ud rahe hain.",
        blankSentence: "Birds are flying ___ the river.",
        options: ["over", "under", "in", "at"],
        answer: "over",
        rule: "OVER = above something without touching (के ऊपर)."
      }
    ]
  },
  {
    id: 7,
    mode: "grammar",
    icon: "⚡",
    name: "Grammar Power-Up",
    hindiName: "सहायक और ज़रूरी नियम",
    subtitle: "Articles, Modals, Did/Do · 16 Questions",
    badgeId: "grammar_pro",
    items: [
      {
        id: "w7_1",
        tag: "Articles · a / an",
        hindi: "मैंने एक सेब खाया।",
        hinglish: "Maine ek seb khaaya.",
        blankSentence: "I ate ___ apple.",
        options: ["an", "a", "the", "no article"],
        answer: "an",
        rule: "AN before vowel SOUNDS (a, e, i, o, u sound → an apple, an hour)."
      },
      {
        id: "w7_2",
        tag: "Articles · a / an (Sound Trap!)",
        hindi: "वह एक ईमानदार व्यक्ति है।",
        hinglish: "Wah ek imaandaar vyakti hai.",
        blankSentence: "He is ___ honest man.",
        options: ["an", "a", "the", "some"],
        answer: "an",
        rule: "'h' is silent in 'honest' — it starts with an 'o' sound, so use AN!"
      },
      {
        id: "w7_3",
        tag: "Articles · Specific / Unique",
        hindi: "सूरज चमक रहा है।",
        hinglish: "Sooraj chamak raha hai.",
        blankSentence: "___ sun is shining brightly.",
        options: ["The", "A", "An", "No article"],
        answer: "The",
        rule: "THE for unique or specific things (the sun, the moon, the Taj Mahal)."
      },
      {
        id: "w7_4",
        tag: "Do / Does",
        hindi: "क्या वह चाय पीती है?",
        hinglish: "Kya wah chai peeti hai?",
        blankSentence: "___ she drink tea?",
        options: ["Does", "Do", "Is", "Has"],
        answer: "Does",
        rule: "DOES with he/she/it; DO with I/you/we/they!"
      },
      {
        id: "w7_5",
        tag: "Modals · Ability (सकना)",
        hindi: "मैं अंग्रेज़ी बोल सकता हूँ।",
        hinglish: "Main angrezi bol sakta hoon.",
        blankSentence: "I ___ speak English.",
        options: ["can", "should", "must", "would"],
        answer: "can",
        rule: "CAN = ability (सकना). Always followed by base verb (can speak)."
      },
      {
        id: "w7_6",
        tag: "Modals · Advice (चाहिए)",
        hindi: "तुम्हें रोज़ अभ्यास करना चाहिए।",
        hinglish: "Tumhein roz abhyaas karna chahiye.",
        blankSentence: "You ___ practice every day.",
        options: ["should", "can", "might", "did"],
        answer: "should",
        rule: "SHOULD = friendly advice (चाहिए)."
      },
      {
        id: "w7_7",
        tag: "Modals · Strong Rule (ज़रूर चाहिए)",
        hindi: "तुम्हें हेलमेट ज़रूर पहनना चाहिए।",
        hinglish: "Tumhein helmet zaroor pahnna chahiye.",
        blankSentence: "You ___ wear a helmet.",
        options: ["must", "may", "can", "could"],
        answer: "must",
        rule: "MUST = strong rule or necessity (ज़रूर करना होगा)."
      },
      {
        id: "w7_8",
        tag: "Much vs Many",
        hindi: "मेरे पास ज़्यादा समय नहीं है।",
        hinglish: "Mere paas zyaada samay nahi hai.",
        blankSentence: "I don't have ___ time.",
        options: ["much", "many", "few", "several"],
        answer: "much",
        rule: "MUCH = uncountable (time, water, money). MANY = countable (books, friends)."
      },
      {
        id: "w7_9",
        tag: "Countable Quantity",
        hindi: "यहाँ कितने छात्र हैं?",
        hinglish: "Yahaan kitne chhaatra hain?",
        blankSentence: "How ___ students are here?",
        options: ["many", "much", "little", "any"],
        answer: "many",
        rule: "Students can be counted (1, 2, 3…) → use MANY!"
      },
      {
        id: "w7_10",
        tag: "Comparisons (तुलना)",
        hindi: "यह फ़ोन उससे बेहतर है।",
        hinglish: "Yeh phone usse behtar hai.",
        blankSentence: "This phone is ___ than that one.",
        options: ["better", "good", "best", "more good"],
        answer: "better",
        rule: "good → better (comparing 2) → best (3 or more). Never say 'more good'!"
      },
      {
        id: "w7_11",
        tag: "Question Words",
        hindi: "यह किसका बैग है?",
        hinglish: "Yeh kiska bag hai?",
        blankSentence: "___ bag is this?",
        options: ["Whose", "Who", "Which", "Where"],
        answer: "Whose",
        rule: "WHOSE = possession (किसका). WHO = person (कौन)."
      },
      {
        id: "w7_12",
        tag: "Connectors (क्योंकि / इसलिए)",
        hindi: "मैं लेट हो गया क्योंकि ट्रैफ़िक था।",
        hinglish: "Main late ho gaya kyunki traffic tha.",
        blankSentence: "I was late ___ there was traffic.",
        options: ["because", "so", "but", "or"],
        answer: "because",
        rule: "BECAUSE = reason (क्योंकि). SO = result (इसलिए)."
      },
      {
        id: "w7_13",
        tag: "There is / There are",
        hindi: "कमरे में दो कुर्सियाँ हैं।",
        hinglish: "Kamre mein do kursiyaan hain.",
        blankSentence: "There ___ two chairs in the room.",
        options: ["are", "is", "has", "was"],
        answer: "are",
        rule: "1 thing → There IS. 2+ things → There ARE."
      },
      {
        id: "w7_14",
        tag: "Past Question (Did + V1)",
        hindi: "क्या तुमने खाना खाया?",
        hinglish: "Kya tumne khaana khaaya?",
        blankSentence: "Did you ___ lunch?",
        options: ["eat", "ate", "eaten", "eating"],
        answer: "eat",
        rule: "DID already shows past — always use V1 (eat), never 'ate'!"
      },
      {
        id: "w7_15",
        tag: "Few vs Little",
        hindi: "मेरे पास कुछ दोस्त हैं।",
        hinglish: "Mere paas kuch dost hain.",
        blankSentence: "I have a ___ friends.",
        options: ["few", "little", "much", "any"],
        answer: "few",
        rule: "A FEW = countable (friends, books). A LITTLE = uncountable (water, sugar)."
      },
      {
        id: "w7_16",
        tag: "Contrast Connector (लेकिन)",
        hindi: "मैं थका था, लेकिन मैंने पढ़ाई की।",
        hinglish: "Main thaka tha, lekin maine padhai ki.",
        blankSentence: "I was tired, ___ I studied.",
        options: ["but", "so", "because", "and"],
        answer: "but",
        rule: "BUT connects two opposite ideas (लेकिन)."
      }
    ]
  },
  {
    id: 8,
    mode: "grammar",
    icon: "🏆",
    name: "Fluent Pro",
    hindiName: "फ़र्राटेदार अंग्रेज़ी",
    subtitle: "Idioms & Natural Phrases · 12 Challenges",
    badgeId: "fluent_pro",
    items: [
      {
        id: "w8_1",
        tag: "Everyday Idiom · बहुत आसान",
        hindi: "यह मेरे लिए बहुत आसान है।",
        hinglish: "Yeh mere liye bahut aasaan hai.",
        blankSentence: "This test is a ___ .",
        options: ["piece of cake", "cup of tea", "big deal", "long shot"],
        answer: "piece of cake",
        rule: "'A piece of cake' = something super easy (बाएँ हाथ का खेल)!"
      },
      {
        id: "w8_2",
        tag: "Natural Reply · कोई बात नहीं",
        hindi: "अरे, कोई बात नहीं!",
        hinglish: "Are, koi baat nahi!",
        blankSentence: "Sorry I'm late! — ___ .",
        options: ["No worries", "No thanks", "Not good", "Never mind you"],
        answer: "No worries",
        rule: "'No worries!' is the warmest, most natural way to say कोई बात नहीं."
      },
      {
        id: "w8_3",
        tag: "Greeting · बहुत दिनों बाद",
        hindi: "बहुत दिनों बाद दिखे!",
        hinglish: "Bahut dinon baad dikhe!",
        blankSentence: "Hey! ___ .",
        options: ["Long time no see", "Big time no look", "Old day no meet", "Many days gone"],
        answer: "Long time no see",
        rule: "Friendly natural greeting when meeting someone after a long time."
      },
      {
        id: "w8_4",
        tag: "Work Phrase · आज का काम ख़त्म",
        hindi: "चलो आज का काम यहीं ख़त्म करते हैं।",
        hinglish: "Chalo aaj ka kaam yahin khatm karte hain.",
        blankSentence: "Let's ___ for today.",
        options: ["call it a day", "end the sun", "make it stop", "do the night"],
        answer: "call it a day",
        rule: "'Call it a day' = stop working for today (आज के लिए बस इतना ही)."
      },
      {
        id: "w8_5",
        tag: "Choice · तुम्हारी मर्ज़ी",
        hindi: "यह तुम्हारी मर्ज़ी है।",
        hinglish: "Yeh tumhari marzi hai.",
        blankSentence: "Whatever you want — it's ___ .",
        options: ["up to you", "on your head", "in your hand", "for your side"],
        answer: "up to you",
        rule: "'It's up to you' = you decide! Very common in daily conversation."
      },
      {
        id: "w8_6",
        tag: "Encouragement · एक बार फिर कोशिश",
        hindi: "हिम्मत मत हारो, फिर कोशिश करो।",
        hinglish: "Himmat mat haaro, phir koshish karo.",
        blankSentence: "Don't ___ ! Keep practicing.",
        options: ["give up", "give in", "go down", "fall out"],
        answer: "give up",
        rule: "'Give up' = quit trying (हार मानना)."
      },
      {
        id: "w8_7",
        tag: "Polite Refusal · नहीं, धन्यवाद",
        hindi: "मैं अभी ठीक हूँ, धन्यवाद।",
        hinglish: "Main abhi theek hoon, dhanyavaad.",
        blankSentence: "Want more cake? — ___ .",
        options: ["I'm good, thanks", "No, don't give", "Stop asking me", "I am enough"],
        answer: "I'm good, thanks",
        rule: "'I'm good, thanks!' is polite and natural when declining food or help."
      },
      {
        id: "w8_8",
        tag: "Surprise · सच में?",
        hindi: "अरे वाह, सच में?",
        hinglish: "Are wah, sach mein?",
        blankSentence: "I got the job! — ___ ?",
        options: ["No way, really", "Not possible", "What is true", "Is it right"],
        answer: "No way, really",
        rule: "'No way, really?' expresses excited surprise (सच में?!)."
      },
      {
        id: "w8_9",
        tag: "Daily Phrasal Verb · समझना",
        hindi: "आख़िरकार मुझे यह समझ आ गया।",
        hinglish: "Aakhirkar mujhe yeh samajh aa gaya.",
        blankSentence: "I finally ___ this puzzle.",
        options: ["figured out", "found up", "looked down", "made off"],
        answer: "figured out",
        rule: "'Figure out' = solve or understand something (हल निकाल लेना)."
      },
      {
        id: "w8_10",
        tag: "Small Talk · क्या चल रहा है?",
        hindi: "सब कैसा चल रहा है?",
        hinglish: "Sab kaisa chal raha hai?",
        blankSentence: "Hey Raj, how are things ___ ?",
        options: ["going", "walking", "running", "moving"],
        answer: "going",
        rule: "'How are things going?' is a friendly natural check-in."
      },
      {
        id: "w8_11",
        tag: "Patience · थोड़ा इंतज़ार करो",
        hindi: "ज़रा एक मिनट रुको।",
        hinglish: "Zara ek minute ruko.",
        blankSentence: "___ a second, I'm coming!",
        options: ["Hang on", "Sit up", "Keep off", "Drop by"],
        answer: "Hang on",
        rule: "'Hang on a second' = wait just a moment (ज़रा रुकिए)."
      },
      {
        id: "w8_12",
        tag: "Gratitude · बहुत मदद हुई",
        hindi: "मैं तुम्हारे इस अहसान को नहीं भूलूँगा।",
        hinglish: "Main tumhare is ahsaan ko nahi bhooloonga.",
        blankSentence: "I really ___ your help.",
        options: ["appreciate", "welcome", "receive", "collect"],
        answer: "appreciate",
        rule: "'I really appreciate it' = warm, confident way to thank someone deeply!"
      }
    ]
  }
];

const UPCOMING_WORLDS = [];

const BADGES = [
  { id: "shuruat_star", icon: "🌱", label: "Shuruat Star" },
  { id: "sentence_builder", icon: "🧩", label: "Sentence Builder" },
  { id: "daily_talker", icon: "💬", label: "Daily Talker" },
  { id: "trap_buster", icon: "⚡", label: "Trap Buster" },
  { id: "tense_master", icon: "🕰️", label: "Tense Master" },
  { id: "preposition_ninja", icon: "🎯", label: "Prep Ninja" },
  { id: "grammar_pro", icon: "📘", label: "Grammar Pro" },
  { id: "fluent_pro", icon: "🏆", label: "Fluent Pro" },
  { id: "streak_hero", icon: "🔥", label: "Streak Hero" }
];

// ============================================
// Shop Themes (Spend earned coins!)
// ============================================
const SHOP_THEMES = [
  { id: "saffron", icon: "🌅", name: "Saffron Sunrise", cost: 0, desc: "Warm & bright (default)" },
  { id: "ocean", icon: "🌊", name: "Ocean Calm", cost: 30, desc: "Cool sky & teal vibe" },
  { id: "forest", icon: "🌿", name: "Forest Zen", cost: 50, desc: "Fresh mint & emerald" },
  { id: "night", icon: "🌙", name: "Night Owl", cost: 60, desc: "Cozy dark mode" }
];

// ============================================
// Tap-the-Pairs Extra Word Pool (Speed Match!)
// ============================================
const PAIR_WORDS = [
  { id: "p_1", hindi: "सूरज", hinglish: "sooraj", english: "Sun" },
  { id: "p_2", hindi: "चाँद", hinglish: "chaand", english: "Moon" },
  { id: "p_3", hindi: "पेड़", hinglish: "ped", english: "Tree" },
  { id: "p_4", hindi: "फूल", hinglish: "phool", english: "Flower" },
  { id: "p_5", hindi: "हवा", hinglish: "hawa", english: "Wind" },
  { id: "p_6", hindi: "आग", hinglish: "aag", english: "Fire" },
  { id: "p_7", hindi: "सपना", hinglish: "sapna", english: "Dream" },
  { id: "p_8", hindi: "रास्ता", hinglish: "raasta", english: "Road" },
  { id: "p_9", hindi: "आवाज़", hinglish: "aawaaz", english: "Voice" },
  { id: "p_10", hindi: "दिल", hinglish: "dil", english: "Heart" },
  { id: "p_11", hindi: "समय", hinglish: "samay", english: "Time" },
  { id: "p_12", hindi: "ताक़त", hinglish: "taaqat", english: "Strength" }
];

// ============================================
// Pocket Grammar Guide Data (Always Accessible!)
// ============================================
const GRAMMAR_GUIDE = {
  tenses: [
    { group: "PRESENT", name: "Simple Present", hi: "ता है / ती है", use: "Daily habits & facts", pos: "He runs.", neg: "He doesn't run.", q: "Does he run?" },
    { group: "PRESENT", name: "Present Continuous", hi: "रहा है / रही है", use: "Happening RIGHT NOW", pos: "She is reading.", neg: "She isn't reading.", q: "Is she reading?" },
    { group: "PRESENT", name: "Present Perfect", hi: "चुका है / लिया है", use: "Finished recently / result matters", pos: "I have eaten.", neg: "I haven't eaten.", q: "Have you eaten?" },
    { group: "PRESENT", name: "Present Perfect Cont.", hi: "से + रहा है", use: "Started in past, still going (for/since)", pos: "He has been working for 2 hrs.", neg: "He hasn't been working.", q: "Has he been working?" },
    { group: "PAST", name: "Simple Past", hi: "गया / किया / था", use: "Finished past action", pos: "We went yesterday.", neg: "We didn't go.", q: "Did you go?" },
    { group: "PAST", name: "Past Continuous", hi: "रहा था / रही थी", use: "In progress at a past moment", pos: "I was sleeping.", neg: "I wasn't sleeping.", q: "Were you sleeping?" },
    { group: "PAST", name: "Past Perfect", hi: "चुका था", use: "Happened BEFORE another past event", pos: "The train had left.", neg: "It hadn't left.", q: "Had it left?" },
    { group: "PAST", name: "Past Perfect Cont.", hi: "से + रहा था", use: "Ongoing before a past time (for/since)", pos: "It had been raining.", neg: "It hadn't been raining.", q: "Had it been raining?" },
    { group: "FUTURE", name: "Simple Future", hi: "गा / गे / गी", use: "Future plans & promises", pos: "I will call you.", neg: "I won't call.", q: "Will you call?" },
    { group: "FUTURE", name: "Future Continuous", hi: "रहा होगा", use: "In progress at a future time", pos: "I will be traveling.", neg: "I won't be traveling.", q: "Will you be traveling?" },
    { group: "FUTURE", name: "Future Perfect", hi: "तक + चुका होगा", use: "Completed BY a future time", pos: "We will have reached.", neg: "We won't have reached.", q: "Will we have reached?" },
    { group: "FUTURE", name: "Future Perfect Cont.", hi: "से + रहा होगा", use: "Ongoing up to a future point", pos: "He will have been driving 3 hrs.", neg: "He won't have been driving.", q: "Will he have been driving?" }
  ],
  prepositions: [
    { word: "AT", use: "Exact time & exact point", ex: "at 5 PM · at night · at the door" },
    { word: "ON", use: "Days, dates & flat surfaces", ex: "on Monday · on 15 Aug · on the table" },
    { word: "IN", use: "Months, years, cities & inside", ex: "in July · in India · in the bag" },
    { word: "FOR", use: "Total duration (कितनी देर)", ex: "for 2 hours · for 5 days" },
    { word: "SINCE", use: "Start point (कब से)", ex: "since morning · since 2020" },
    { word: "BETWEEN / AMONG", use: "2 things vs 3+ things", ex: "between 2 chairs · among friends" },
    { word: "UNDER / BY / WITH", use: "Below · Travel/deadline · Together", ex: "under bed · by bus · with me" }
  ],
  rules: [
    { title: "a / an / the", tip: "AN for vowel sounds (an apple, an honest man). A for consonant sounds (a book, a university). THE for specific/unique things (the sun)." },
    { title: "do / does / did", tip: "DO → I/you/we/they. DOES → he/she/it. DID → past for everyone (always followed by V1: 'did you go?')." },
    { title: "can / should / must", tip: "CAN = ability (सकना). SHOULD = advice (चाहिए). MUST = strong rule (ज़रूर)." },
    { title: "much / many", tip: "MUCH = can't count (time, water, money). MANY = can count (books, friends, apples)." },
    { title: "better / best", tip: "Compare 2 = -er / better (taller than me). Compare 3+ = -est / best (the tallest)." },
    { title: "because / so", tip: "BECAUSE gives the reason (क्योंकि). SO gives the result (इसलिए)." }
  ]
};

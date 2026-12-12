/* A1 English Stories — GRAMMAR data file.
 *
 * To add a rule: copy one object inside "rules" and change the values.
 * The app lists rules in this order and builds one screen per rule.
 * No code change is needed. The value after "=" is plain JSON.
 *
 *   id            short unique slug (stories link to it with grammarIds)
 *   title         English title
 *   titleAr       Arabic title
 *   level         "A1" (or "A1+", "A2")
 *   explanationAr Arabic explanation (Egyptian Arabic)
 *   whenAr        Arabic: when to use it, and when not to
 *   form[]        { en, ar }     the shape of the rule, one line each
 *   examples[]    { en, ar }     translated example sentences (tap to hear)
 *   mistakes[]    { wrong, right, whyAr }  common mistakes
 *   sample        true = placeholder content, marked "sample" in the app
 */
window.A1_GRAMMAR = {
  "meta": {
    "title": "Grammar",
    "titleAr": "القواعد",
    "sample": true,
    "note": "Sample file: three rules only, so the app works end to end. The full A1 grammar set replaces these."
  },
  "rules": [
    {
      "id": "to-be",
      "order": 1,
      "level": "A1",
      "title": "To be: am / is / are",
      "titleAr": "فعل الكينونة: am / is / are",
      "explanationAr": "فعل to be هو أهم فعل في الإنجليزي، ومعناه \"يكون\". إحنا في العربي بنسيب الفعل ده غالبًا من غير ما نقوله (أنا طالب)، لكن في الإنجليزي لازم تحطه: I am a student. وكل ضمير له شكله: I معاها am، وhe/she/it معاها is، وyou/we/they معاها are. الفعل ده هو اللي بيوصف: أنت مين، حالتك إيه، أو أنت فين. ولو عايز تنفي، بتحط not بعد الفعل: I am not tired.",
      "whenAr": "استخدمه لما تقول اسمك أو وظيفتك أو حالتك أو مكانك: أنا يوسف، هي معلمة، إحنا في البيت، الجو حر. ومتستخدموش مع فعل تاني في نفس الجملة: متقولش I am go، لأن go فعل كامل مش محتاج am.",
      "form": [
        { "en": "I am = I'm", "ar": "أنا" },
        { "en": "he / she / it is = he's / she's / it's", "ar": "هو / هي / غير العاقل" },
        { "en": "you / we / they are = you're / we're / they're", "ar": "أنت / إحنا / هما" },
        { "en": "Negative: I am not, he is not (isn't), they are not (aren't)", "ar": "النفي: بنحط not بعد الفعل" },
        { "en": "Question: Are you a student? Yes, I am. / No, I'm not.", "ar": "السؤال: بنقدّم الفعل قبل الضمير" }
      ],
      "examples": [
        { "en": "I am Youssef, and I am a student.", "ar": "أنا يوسف، وأنا طالب." },
        { "en": "She is a doctor, and she is very kind.", "ar": "هي دكتورة، وهي طيبة جدًا." },
        { "en": "We are at home now.", "ar": "إحنا في البيت الآن." },
        { "en": "It is cold today.", "ar": "الجو بارد النهارده." },
        { "en": "They aren't from Cairo.", "ar": "هم مش من القاهرة." },
        { "en": "Are you tired? No, I'm not.", "ar": "إنت تعبان؟ لا، أنا مش تعبان." }
      ],
      "mistakes": [
        { "wrong": "I is a student.", "right": "I am a student.", "whyAr": "مع I بنستخدم am دايمًا، مش is." },
        { "wrong": "He are my friend.", "right": "He is my friend.", "whyAr": "he مفرد، فبتاخد is." },
        { "wrong": "I am go to school.", "right": "I go to school.", "whyAr": "مينفعش تحط am مع فعل تاني. لو فيه فعل كامل، امشي من غير am." }
      ],
      "sample": true
    },
    {
      "id": "a-an-the",
      "order": 2,
      "level": "A1",
      "title": "A, an and the",
      "titleAr": "a و an و the",
      "explanationAr": "في الإنجليزي لازم تحدد إذا كنت بتتكلم عن حاجة عامة أو حاجة معروفة. a و an معناهم \"واحد\" من حاجة مش محددة: a book يعني أي كتاب. وبنختار a ولا an حسب الصوت اللي الكلمة بتبدأ بيه، مش حسب الحرف المكتوب: a book لكن an apple، وبرضه an hour لأن الـ h مش بننطقها. أما the فمعناها إن الحاجة معروفة ومحددة، إحنا الاتنين عارفينها: the book اللي على الترابيزة.",
      "whenAr": "استخدم a/an أول مرة تتكلم عن حاجة، ومع الوظائف: I am a teacher. واستخدم the لما الحاجة تكون معروفة أو اتكلمت عنها قبل كده أو فيه حاجة واحدة بس: the sun، the door. ومتستخدمش a/an مع الجمع ولا مع الأسماء اللي مش معدودة زي water.",
      "form": [
        { "en": "a + consonant sound: a book, a car, a student", "ar": "a قبل صوت ساكن" },
        { "en": "an + vowel sound: an apple, an hour, an old man", "ar": "an قبل صوت متحرك" },
        { "en": "the + known thing: the door, the sun, the book you gave me", "ar": "the لشيء معروف" },
        { "en": "No article: water, books (general plural), Egypt", "ar": "من غير أداة: الجمع العام والأسماء غير المعدودة وأسماء البلاد" }
      ],
      "examples": [
        { "en": "I have a pen and an umbrella.", "ar": "عندي قلم وشمسية." },
        { "en": "She is an engineer.", "ar": "هي مهندسة." },
        { "en": "Please close the window.", "ar": "من فضلك اقفل الشباك." },
        { "en": "The sun is very hot today.", "ar": "الشمس حر جدًا النهارده." },
        { "en": "I drink water in the morning.", "ar": "أنا بشرب مياه في الصبح." },
        { "en": "It takes an hour to get there.", "ar": "بياخد ساعة عشان توصل هناك." }
      ],
      "mistakes": [
        { "wrong": "I am student.", "right": "I am a student.", "whyAr": "الوظائف والمفرد المعدود لازم يكون قبلهم a/an." },
        { "wrong": "an book", "right": "a book", "whyAr": "book بتبدأ بصوت ساكن b، فبتاخد a." },
        { "wrong": "a hour", "right": "an hour", "whyAr": "الـ h في hour مش بننطقها، فالكلمة بتبدأ بصوت متحرك." }
      ],
      "sample": true
    },
    {
      "id": "present-simple",
      "order": 3,
      "level": "A1",
      "title": "Present simple",
      "titleAr": "المضارع البسيط",
      "explanationAr": "المضارع البسيط بتتكلم بيه عن حاجات بتعملها كل يوم أو كل أسبوع، وعن حاجات دايمًا صح. زي: I study every evening. الفعل بيفضل زي ما هو مع I وyou وwe وthey، لكن مع he وshe وit بنزود s: he works. ولما تنفي أو تسأل بنستخدم do وdoes: I don't work، he doesn't work، Do you work? ولو الفعل does موجود، الفعل بيرجع من غير s: he doesn't work مش he doesn't works.",
      "whenAr": "استخدمه للروتين والعادات والحقائق: بصحى الساعة سبعة، القاهرة كبيرة، هو بيشتغل في بنك. ومتستخدموش لحاجة بتحصل دلوقتي بالظبط، دي بتبقى present continuous: I am studying now.",
      "form": [
        { "en": "I / you / we / they + verb: I play, they work", "ar": "الفعل زي ما هو" },
        { "en": "he / she / it + verb + s: he plays, she works", "ar": "بنزود s مع المفرد الغائب" },
        { "en": "Spelling: watch → watches, study → studies, go → goes", "ar": "إضافة s ليها قواعد إملائية" },
        { "en": "Negative: I don't work. He doesn't work.", "ar": "النفي بـ don't / doesn't" },
        { "en": "Question: Do you work? Does she work?", "ar": "السؤال بـ Do / Does" },
        { "en": "Time words: every day, always, usually, sometimes, never", "ar": "كلمات بتدل على الروتين" }
      ],
      "examples": [
        { "en": "I study English every evening.", "ar": "أنا بذاكر إنجليزي كل مساء." },
        { "en": "He works in a bank.", "ar": "هو بيشتغل في بنك." },
        { "en": "She doesn't like coffee.", "ar": "هي مش بتحب القهوة." },
        { "en": "We usually eat at eight.", "ar": "إحنا عادة بنتاكل الساعة ثمانية." },
        { "en": "Does your brother play football?", "ar": "أخوك بيلعب كورة؟" },
        { "en": "Water boils at 100 degrees.", "ar": "المياه بتغلي عند ١٠٠ درجة." }
      ],
      "mistakes": [
        { "wrong": "He work in a bank.", "right": "He works in a bank.", "whyAr": "مع he/she/it لازم s على الفعل." },
        { "wrong": "She doesn't likes tea.", "right": "She doesn't like tea.", "whyAr": "بعد doesn't الفعل بيرجع من غير s." },
        { "wrong": "I am study every day.", "right": "I study every day.", "whyAr": "مفيش am مع الفعل العادي في المضارع البسيط." }
      ],
      "sample": true
    }
  ]
};

/* A1 English Stories — STORIES data file.
 *
 * To add a story: copy one object inside "stories" and change the values.
 * Stories appear in the order written. No code change is needed.
 * The value after "=" is plain JSON.
 *
 *   id          short unique slug
 *   number      the number shown in the list (1, 2, 3 ...)
 *   level       "A1" (or "A1+", "A2") — shown in the reader
 *   title, titleAr, icon
 *   summaryAr   one Arabic line about the story
 *   minutes     reading time, roughly
 *   grammarIds  ids from grammar.js that this story practises
 *   sentences[] { en, ar }  — read aloud one sentence at a time
 *   keyWords[]  { en, ar }  — the words worth keeping from the story
 *   question    { q, qAr, options[], answer }  answer = index of the right option
 *   sample      true = placeholder content, marked "sample" in the app
 */
window.A1_STORIES = {
  "meta": {
    "title": "Stories",
    "titleAr": "القصص",
    "sample": true,
    "note": "Sample file: two stories. The full story set replaces these."
  },
  "stories": [
    {
      "id": "my-first-day",
      "number": 1,
      "level": "A1",
      "title": "My First Day",
      "titleAr": "أول يوم ليا",
      "icon": "🎒",
      "summaryAr": "يوسف بيحكي عن أول يوم ليه في مدرسة جديدة.",
      "minutes": 2,
      "grammarIds": ["to-be", "present-simple"],
      "sentences": [
        { "en": "My name is Youssef, and I am eighteen years old.", "ar": "اسمي يوسف، وعندي تمنتاشر سنة." },
        { "en": "Today is my first day at a new school.", "ar": "النهارده أول يوم ليا في مدرسة جديدة." },
        { "en": "The school is big, and it is near my home.", "ar": "المدرسة كبيرة، وهي قريبة من بيتنا." },
        { "en": "I wake up at six in the morning.", "ar": "بصحى الساعة ستة الصبح." },
        { "en": "My mother makes breakfast, and I eat quickly.", "ar": "أمي بتعمل الفطار، وأنا باكل بسرعة." },
        { "en": "In the classroom, the teacher is very kind.", "ar": "في الفصل، المدرس طيب جدًا." },
        { "en": "She asks my name and I answer in English.", "ar": "بتسألني عن اسمي وأنا بجاوب بالإنجليزي." },
        { "en": "I am a little nervous, but I am happy too.", "ar": "أنا متوتر شوية، لكني مبسوط برضه." }
      ],
      "keyWords": [
        { "en": "first day", "ar": "أول يوم" },
        { "en": "nervous", "ar": "متوتر" },
        { "en": "breakfast", "ar": "فطار" }
      ],
      "question": {
        "q": "Where is the school?",
        "qAr": "المدرسة فين؟",
        "options": ["far from home", "near his home", "in Cairo"],
        "answer": 1
      },
      "sample": true
    },
    {
      "id": "the-quiet-cafe",
      "number": 2,
      "level": "A1",
      "title": "The Quiet Café",
      "titleAr": "الكافيه الهادي",
      "icon": "☕",
      "summaryAr": "قصة قصيرة عن مكان هادي وطلب بسيط في كافيه.",
      "minutes": 2,
      "grammarIds": ["a-an-the", "present-simple"],
      "sentences": [
        { "en": "There is a small café near the river.", "ar": "في كافيه صغير قريب من النهر." },
        { "en": "The café is quiet in the morning.", "ar": "الكافيه هادي في الصبح." },
        { "en": "A man sits near the window and reads a book.", "ar": "راجل بيقعد جنب الشباك وبيقرا كتاب." },
        { "en": "A waiter comes and asks, \"What do you want?\"", "ar": "الويتر بييجي ويسأل: عايز إيه؟" },
        { "en": "\"I want a cup of tea, please,\" the man says.", "ar": "الراجل بيقول: عايز كوباية شاي، لو سمحت." },
        { "en": "The tea is hot, and the book is very good.", "ar": "الشاي سخن، والكتاب حلو جدًا." },
        { "en": "He stays there for an hour.", "ar": "بيقعد هناك لمدة ساعة." },
        { "en": "Then he pays and goes home slowly.", "ar": "بعد كده بيدفع ويروح البيت بالراحة." }
      ],
      "keyWords": [
        { "en": "quiet", "ar": "هادي" },
        { "en": "waiter", "ar": "ويتر / جرسون" },
        { "en": "to pay", "ar": "يدفع" }
      ],
      "question": {
        "q": "What does the man order?",
        "qAr": "الراجل طلب إيه؟",
        "options": ["coffee", "a cup of tea", "bread"],
        "answer": 1
      },
      "sample": true
    }
  ]
};

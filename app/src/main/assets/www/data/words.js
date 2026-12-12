/* A1 English Stories — WORDS data file.
 *
 * To add a word: copy one object inside a topic's "words" array.
 * To add a topic: copy a whole topic object. No code change is needed.
 * The value after "=" is plain JSON.
 *
 *   topic:  id, title, titleAr, icon, level ("A1"), words[]
 *   word:   en, ar, pos (noun/verb/adjective/...), level,
 *           example { en, ar }   one translated sentence per word
 *   sample  true = placeholder content, marked "sample" in the app
 */
window.A1_WORDS = {
  "meta": {
    "title": "Word bank",
    "titleAr": "بنك الكلمات",
    "sample": true,
    "note": "Sample file: four topics, twenty words. The full A1 word list replaces these."
  },
  "topics": [
    {
      "id": "family",
      "title": "Family",
      "titleAr": "العائلة",
      "icon": "👨‍👩‍👧",
      "level": "A1",
      "words": [
        { "en": "mother", "ar": "أم", "pos": "noun", "level": "A1", "example": { "en": "My mother cooks every day.", "ar": "أمي بتطبخ كل يوم." }, "sample": true },
        { "en": "father", "ar": "أب", "pos": "noun", "level": "A1", "example": { "en": "His father works in a hospital.", "ar": "أبوه بيشتغل في مستشفى." }, "sample": true },
        { "en": "brother", "ar": "أخ", "pos": "noun", "level": "A1", "example": { "en": "My brother is twelve years old.", "ar": "أخويا عنده اتناشر سنة." }, "sample": true },
        { "en": "sister", "ar": "أخت", "pos": "noun", "level": "A1", "example": { "en": "She has two sisters.", "ar": "عندها أختين." }, "sample": true },
        { "en": "son", "ar": "ابن", "pos": "noun", "level": "A1", "example": { "en": "Their son is at school now.", "ar": "ابنهم في المدرسة الآن." }, "sample": true }
      ]
    },
    {
      "id": "school",
      "title": "School and study",
      "titleAr": "المدرسة والدراسة",
      "icon": "🎒",
      "level": "A1",
      "words": [
        { "en": "teacher", "ar": "مدرس", "pos": "noun", "level": "A1", "example": { "en": "My English teacher is very patient.", "ar": "مدرس الإنجليزي بتاعي صبور جدًا." }, "sample": true },
        { "en": "student", "ar": "طالب", "pos": "noun", "level": "A1", "example": { "en": "He is a student in a big school.", "ar": "هو طالب في مدرسة كبيرة." }, "sample": true },
        { "en": "homework", "ar": "واجب", "pos": "noun", "level": "A1", "example": { "en": "I do my homework after dinner.", "ar": "بعمل الواجب بعد العشا." }, "sample": true },
        { "en": "lesson", "ar": "درس", "pos": "noun", "level": "A1", "example": { "en": "This lesson is easy to understand.", "ar": "الدرس ده سهل يتفهم." }, "sample": true },
        { "en": "to study", "ar": "يذاكر", "pos": "verb", "level": "A1", "example": { "en": "She studies English every evening.", "ar": "هي بتذاكر إنجليزي كل مساء." }, "sample": true }
      ]
    },
    {
      "id": "food",
      "title": "Food and drink",
      "titleAr": "الأكل والشرب",
      "icon": "🍞",
      "level": "A1",
      "words": [
        { "en": "bread", "ar": "عيش", "pos": "noun", "level": "A1", "example": { "en": "We buy bread every morning.", "ar": "بنشتري عيش كل صباح." }, "sample": true },
        { "en": "water", "ar": "مياه", "pos": "noun", "level": "A1", "example": { "en": "Please give me some water.", "ar": "من فضلك اديني شوية مياه." }, "sample": true },
        { "en": "tea", "ar": "شاي", "pos": "noun", "level": "A1", "example": { "en": "I drink tea with milk.", "ar": "بشرب شاي باللبن." }, "sample": true },
        { "en": "to eat", "ar": "يأكل", "pos": "verb", "level": "A1", "example": { "en": "They eat lunch at two.", "ar": "هم بيتغدوا الساعة اتنين." }, "sample": true },
        { "en": "hungry", "ar": "جعان", "pos": "adjective", "level": "A1", "example": { "en": "I am hungry after school.", "ar": "أنا جعان بعد المدرسة." }, "sample": true }
      ]
    },
    {
      "id": "daily-verbs",
      "title": "Everyday verbs",
      "titleAr": "أفعال كل يوم",
      "icon": "🚶",
      "level": "A1+",
      "words": [
        { "en": "to go", "ar": "يروح", "pos": "verb", "level": "A1", "example": { "en": "I go to school by bus.", "ar": "بروح المدرسة بالأتوبيس." }, "sample": true },
        { "en": "to come", "ar": "يجي", "pos": "verb", "level": "A1", "example": { "en": "Come here for a minute.", "ar": "تعالى هنا لحظة." }, "sample": true },
        { "en": "to make", "ar": "يعمل / يصنع", "pos": "verb", "level": "A1+", "example": { "en": "She makes a cake on Fridays.", "ar": "هي بتعمل كيكة يوم الجمعة." }, "sample": true },
        { "en": "to wake up", "ar": "يصحى", "pos": "verb", "level": "A1+", "example": { "en": "I wake up at six every day.", "ar": "بصحى الساعة ستة كل يوم." }, "sample": true },
        { "en": "to finish", "ar": "يخلص", "pos": "verb", "level": "A1+", "example": { "en": "He finishes his work at five.", "ar": "هو بيخلص شغله الساعة خمسة." }, "sample": true }
      ]
    }
  ]
};

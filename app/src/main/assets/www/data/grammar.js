/* A1 English Stories — GRAMMAR data file.
 *
 * The complete A1 grammar syllabus: 27 rules, explained in Egyptian Arabic.
 * To add a rule: copy one object inside "rules" and change the values.
 * The app lists rules in this order and builds one screen per rule.
 * No code change is needed. The value after "=" is plain JSON.
 *
 *   id, order, level, title, titleAr, explanationAr, whenAr,
 *   form[] { en, ar }, examples[] { en, ar },
 *   mistakes[] { wrong, right, whyAr }
 */
window.A1_GRAMMAR = {
  "meta": {
    "title": "Grammar",
    "titleAr": "القواعد",
    "note": "Complete A1 grammar: 27 rules in Egyptian Arabic."
  },
  "rules": [
    {
      "examples": [
        {
          "ar": "أنا من مصر.",
          "en": "I am from Egypt."
        },
        {
          "ar": "هي دكتورة.",
          "en": "She is a doctor."
        },
        {
          "ar": "دول صحابي.",
          "en": "They are my friends."
        },
        {
          "ar": "هو مش في المدرسة النهارده.",
          "en": "He is not at school today."
        },
        {
          "ar": "إنت جعان؟",
          "en": "Are you hungry?"
        },
        {
          "ar": "الجو حر أوي النهارده.",
          "en": "It is very hot today."
        }
      ],
      "explanationAr": "فعل to be معناه «يكون» وبنستخدمه عشان نقول إحنا مين أو حالتنا إيه أو إحنا فين. مع I بنقول am زي I am a student، ومع he و she و it بنقول is زي She is happy. مع you و we و they بنقول are زي They are at home. في النفي بنحط not بعد الفعل على طول، زي He is not tired. وفي السؤال بنقدّم الفعل قبل الفاعل، زي Are you ready؟",
      "form": [
        {
          "ar": "مع I دايمًا am",
          "en": "I am + noun / adjective / place"
        },
        {
          "ar": "مع المفرد الغائب بنستخدم is",
          "en": "He / She / It is + noun / adjective / place"
        },
        {
          "ar": "مع you والجمع بنستخدم are",
          "en": "You / We / They are + noun / adjective / place"
        },
        {
          "ar": "النفي بييجي بـ not بعد الفعل",
          "en": "Subject + am / is / are + not + ..."
        },
        {
          "ar": "السؤال بيبدأ بالفعل قبل الفاعل",
          "en": "Am / Is / Are + subject + ...?"
        }
      ],
      "id": "to-be",
      "level": "A1",
      "mistakes": [
        {
          "right": "I am happy.",
          "whyAr": "مع I بنقول am مش is.",
          "wrong": "I is happy."
        },
        {
          "right": "She is a teacher.",
          "whyAr": "مع she بنستخدم is لأنها مفرد.",
          "wrong": "She are a teacher."
        },
        {
          "right": "Are you happy?",
          "whyAr": "السؤال لازم يبدأ بـ are قبل you.",
          "wrong": "You happy?"
        }
      ],
      "order": 1,
      "title": "To be: am / is / are",
      "titleAr": "فعل يكون: am / is / are",
      "whenAr": "بنستخدم to be مع الاسم والصفة والمكان، زي I am a teacher و It is cold و We are in Cairo. ما بنستخدموش قبل الفعل العادي في المضارع البسيط، يعني ما نقولش I am go. لو عايز تقول إنك بتروح كل يوم قول I go."
    },
    {
      "examples": [
        {
          "ar": "أنا طالب.",
          "en": "I am a student."
        },
        {
          "ar": "اسمي عمر.",
          "en": "My name is Omar."
        },
        {
          "ar": "هي بتحب عيلتها.",
          "en": "She loves her family."
        },
        {
          "ar": "إحنا عايشين في بيتنا.",
          "en": "We live in our house."
        },
        {
          "ar": "هما في فصلهم.",
          "en": "They are in their classroom."
        },
        {
          "ar": "دي قطة، وعينيها خضرا.",
          "en": "It is a cat. Its eyes are green."
        }
      ],
      "explanationAr": "ضمائر الفاعل هي الكلمات اللي بتيجي في أول الجملة مكان الاسم، زي I و you و he و she و it و we و they. مثلًا بنقول Sara is kind وبعدين ممكن نقول She is kind. صفات الملكية بتقول الحاجة دي بتاعة مين وبييجي بعدها اسم، زي my book و her bag. خلي بالك إن his للمذكر و her للمؤنث و its للحاجة أو الحيوان. أما their فمعناها بتاعهم وبييجي بعدها اسم جمع أو مفرد حسب الحاجة اللي بنتكلم عنها.",
      "form": [
        {
          "ar": "ضمير الفاعل بييجي قبل الفعل",
          "en": "I / you / he / she / it / we / they + verb"
        },
        {
          "ar": "صفة الملكية للمفرد وبييجي بعدها اسم",
          "en": "my / your / his / her / its + noun"
        },
        {
          "ar": "our يعني بتاعنا و their يعني بتاعهم",
          "en": "our / their + noun"
        },
        {
          "ar": "he ضمير فاعل و his صفة ملكية",
          "en": "He is Ali. His bag is black."
        },
        {
          "ar": "she ضمير فاعل و her صفة ملكية",
          "en": "She is Mona. Her phone is new."
        }
      ],
      "id": "pronouns",
      "level": "A1",
      "mistakes": [
        {
          "right": "I am happy.",
          "whyAr": "في أول الجملة بنستخدم I مش me.",
          "wrong": "Me am happy."
        },
        {
          "right": "This is her bag.",
          "whyAr": "قبل الاسم بنستخدم her مش she.",
          "wrong": "This is she bag."
        },
        {
          "right": "His name is Ali.",
          "whyAr": "قبل name محتاجين his عشان نبين الملكية.",
          "wrong": "He name is Ali."
        }
      ],
      "order": 2,
      "title": "Subject pronouns and possessive adjectives",
      "titleAr": "ضمائر الفاعل وصفات الملكية",
      "whenAr": "بنستخدم ضمير الفاعل لما نتكلم عن اللي عمل الفعل أو اللي بنوصفه، زي They are here. وبنستخدم صفة الملكية قبل الاسم على طول عشان نبين الملكية، زي This is our house. ما ينفعش صفة الملكية تيجي لوحدها من غير اسم بعدها في المستوى ده."
    },
    {
      "examples": [
        {
          "ar": "عندي أخ.",
          "en": "I have a brother."
        },
        {
          "ar": "هي بتاكل برتقالة كل يوم.",
          "en": "She eats an orange every day."
        },
        {
          "ar": "هو مهندس.",
          "en": "He is an engineer."
        },
        {
          "ar": "الكتاب اللي على الترابيزة بتاعي.",
          "en": "The book on the table is mine."
        },
        {
          "ar": "بص على الشمس.",
          "en": "Look at the sun."
        },
        {
          "ar": "أنا محتاج موبايل جديد.",
          "en": "I need a new phone."
        }
      ],
      "explanationAr": "بنستخدم a أو an قبل اسم مفرد معدود لما نتكلم عن حاجة لأول مرة أو عن أي حاجة من نوعها، زي I have a pen. بنقول an قبل صوت متحرك زي an apple و an hour، وبنقول a قبل صوت ساكن زي a book و a university. أما the فبنستخدمها لما الحاجة معروفة للي بيسمع أو اتذكرت قبل كده، زي I have a pen. The pen is blue. كمان بنقول the sun و the moon لأنهم حاجة واحدة معروفة. ما بنحطش a أو an قبل الجمع، يعني بنقول books مش a books.",
      "form": [
        {
          "ar": "a قبل صوت ساكن زي a car",
          "en": "a + singular noun (consonant sound)"
        },
        {
          "ar": "an قبل صوت متحرك زي an egg",
          "en": "an + singular noun (vowel sound)"
        },
        {
          "ar": "the لحاجة معروفة ومحددة",
          "en": "the + noun (known / specific)"
        },
        {
          "ar": "قبل المهنة بنقول a teacher أو an engineer",
          "en": "a / an + job"
        },
        {
          "ar": "الجمع ما بياخدش a أو an",
          "en": "No a/an + plural noun"
        }
      ],
      "id": "a-an-the",
      "level": "A1",
      "mistakes": [
        {
          "right": "I have a book.",
          "whyAr": "book بتبدأ بصوت ساكن فبنقول a مش an.",
          "wrong": "I have an book."
        },
        {
          "right": "She is a teacher.",
          "whyAr": "قبل المهنة المفردة لازم a أو an.",
          "wrong": "She is teacher."
        },
        {
          "right": "I have books.",
          "whyAr": "a ما بتجيش قبل الجمع.",
          "wrong": "I have a books."
        }
      ],
      "order": 3,
      "title": "A, an and the",
      "titleAr": "أدوات النكرة والمعرفة: a / an / the",
      "whenAr": "استخدم a أو an مع المفرد لما تقول مهنة أو حاجة واحدة مش محددة، زي She is a teacher. واستخدم the لما إنت واللي قدامك عارفين إنت بتتكلم عن إيه بالظبط. ما تستخدمش a مع الجمع ولا مع أسماء ما بتتعدش زي water في العادي."
    },
    {
      "examples": [
        {
          "ar": "عندي كتابين.",
          "en": "I have two books."
        },
        {
          "ar": "دي شنطتي.",
          "en": "This is my bag."
        },
        {
          "ar": "ده بيتك اللي هناك.",
          "en": "That is your house."
        },
        {
          "ar": "الجزمة دي جديدة.",
          "en": "These shoes are new."
        },
        {
          "ar": "العيال اللي هناك مبسوطين.",
          "en": "Those children are happy."
        },
        {
          "ar": "فيه تلات أوتوبيسات هنا.",
          "en": "There are three buses here."
        }
      ],
      "explanationAr": "الجمع في الإنجليزي غالبًا بيكون بإضافة s لآخر الاسم، زي book بتبقى books و cat بتبقى cats. لو الاسم بينتهي بـ s أو sh أو ch أو x بنضيف es، زي bus بتبقى buses و watch بتبقى watches. وفيه كلمات جمعها مش منتظم ولازم تتحفظ، زي man بتبقى men و child بتبقى children. بنستخدم this لحاجة واحدة قريبة و that لحاجة واحدة بعيدة. وبنستخدم these لحاجات قريبة و those لحاجات بعيدة.",
      "form": [
        {
          "ar": "الجمع العادي بإضافة s",
          "en": "noun + s"
        },
        {
          "ar": "بنضيف es بعد نهايات معينة",
          "en": "noun + es (after s, sh, ch, x)"
        },
        {
          "ar": "this لحاجة واحدة قريبة",
          "en": "This is + singular noun (near)"
        },
        {
          "ar": "that لحاجة واحدة بعيدة",
          "en": "That is + singular noun (far)"
        },
        {
          "ar": "these للقريب الجمع و those للبعيد الجمع",
          "en": "These / Those are + plural noun"
        }
      ],
      "id": "plurals-demonstratives",
      "level": "A1",
      "mistakes": [
        {
          "right": "I have two books.",
          "whyAr": "بعد two لازم الاسم يبقى جمع.",
          "wrong": "I have two book."
        },
        {
          "right": "These are my friends.",
          "whyAr": "مع الجمع القريب بنقول these مش this.",
          "wrong": "This are my friends."
        },
        {
          "right": "That is my car.",
          "whyAr": "car مفرد وبعيدة فبنقول that is.",
          "wrong": "Those is my car."
        }
      ],
      "order": 4,
      "title": "Plurals and this / that / these / those",
      "titleAr": "الجمع و this / that / these / those",
      "whenAr": "استخدم this و these لما الحاجة قريبة منك أو في إيدك، زي This is my pen. واستخدم that و those لما الحاجة بعيدة عنك، زي Those are my friends over there. خلي بالك إن this و that مع المفرد، و these و those مع الجمع."
    },
    {
      "examples": [
        {
          "ar": "دي عربية أحمد.",
          "en": "This is Ahmed's car."
        },
        {
          "ar": "الموبايل ده بتاع مين؟",
          "en": "Whose phone is this?"
        },
        {
          "ar": "ده بتاع أختي.",
          "en": "It's my sister's."
        },
        {
          "ar": "شغل بابا صعب.",
          "en": "My father's job is hard."
        },
        {
          "ar": "الجزمة دي بتاعة مين؟",
          "en": "Whose shoes are these?"
        },
        {
          "ar": "اسم الكلب ماكس.",
          "en": "The dog's name is Max."
        }
      ],
      "explanationAr": "بنستخدم 's بعد الاسم عشان نقول إن الحاجة دي بتاعة الشخص ده، زي Ali's book معناها كتاب علي. لو المالك جمع وبينتهي بـ s بنحط فاصلة بس، زي the students' classroom. أما whose فمعناها «بتاع مين؟» وبنسأل بيها عن الملكية، زي Whose bag is this؟ والإجابة ممكن تكون It's Sara's أو It's her bag. خلي بالك إن it's معناها it is، لكن its من غير فاصلة معناها بتاعه أو بتاعها للحاجة.",
      "form": [
        {
          "ar": "اسم الشخص وبعده 's وبعده الحاجة",
          "en": "Name + 's + noun"
        },
        {
          "ar": "لو الجمع بينتهي بـ s بنحط فاصلة بس",
          "en": "Plural noun + ' + noun"
        },
        {
          "ar": "سؤال عن صاحب الحاجة المفردة",
          "en": "Whose + noun + is this / that?"
        },
        {
          "ar": "سؤال عن صاحب الحاجات الجمع",
          "en": "Whose + noun + are these / those?"
        },
        {
          "ar": "إجابة قصيرة معناها دي بتاعة فلان",
          "en": "It's + name + 's."
        }
      ],
      "id": "possessives",
      "level": "A1",
      "mistakes": [
        {
          "right": "This is Ali's book.",
          "whyAr": "لازم 's عشان نبين إن الكتاب بتاع علي.",
          "wrong": "This is Ali book."
        },
        {
          "right": "Whose bag is this?",
          "whyAr": "للسؤال عن الملكية بنستخدم whose مش who.",
          "wrong": "Who bag is this?"
        },
        {
          "right": "It's a nice bag.",
          "whyAr": "هنا معناها it is فمحتاجين فاصلة في it's.",
          "wrong": "Its a nice bag."
        }
      ],
      "order": 5,
      "title": "Possessive 's and whose",
      "titleAr": "الملكية بـ 's والسؤال بـ whose",
      "whenAr": "استخدم 's لما تكون عارف صاحب الحاجة وعايز تقول الحاجة بتاعته، زي my mother's phone. واستخدم whose لما تسأل عن صاحب الحاجة ومش عارف هو مين. ما تحطش 's بعد كل جمع، هي للملكية بس مش للجمع العادي."
    },
    {
      "examples": [
        {
          "ar": "بشرب قهوة كل صبح.",
          "en": "I drink coffee every morning."
        },
        {
          "ar": "هي بتشتغل في مستشفى.",
          "en": "She works in a hospital."
        },
        {
          "ar": "هما عايشين في القاهرة.",
          "en": "They live in Cairo."
        },
        {
          "ar": "هو ما بيتكلمش فرنساوي.",
          "en": "He doesn't speak French."
        },
        {
          "ar": "إحنا ما بنتفرجش على التليفزيون بالليل.",
          "en": "We don't watch TV at night."
        },
        {
          "ar": "القطر بيتحرك الساعة تسعة.",
          "en": "The train leaves at nine."
        }
      ],
      "explanationAr": "المضارع البسيط بنستخدمه للحاجات اللي بتحصل على طول أو العادات والحقائق، زي I get up at seven every day. مع I و you و we و they الفعل بيبقى في صورته الأساسية من غير إضافة، زي They play football. مع he و she و it بنضيف s أو es لآخر الفعل، زي She watches TV و He works here. في النفي بنستخدم don't أو doesn't وبعدها الفعل الأساسي، زي He doesn't like tea. خلي بالك إن بعد doesn't الفعل بيرجع من غير s.",
      "form": [
        {
          "ar": "الفعل من غير s مع دول",
          "en": "I / You / We / They + verb"
        },
        {
          "ar": "بنضيف s أو es مع المفرد الغائب",
          "en": "He / She / It + verb + s / es"
        },
        {
          "ar": "النفي بـ don't مع I و you و we و they",
          "en": "Subject + don't + verb"
        },
        {
          "ar": "النفي بـ doesn't والفعل من غير s",
          "en": "He / She / It + doesn't + verb"
        },
        {
          "ar": "كلمات الروتين بتوضح إن ده مضارع بسيط",
          "en": "Subject + verb + every day / usually"
        }
      ],
      "id": "present-simple",
      "level": "A1",
      "mistakes": [
        {
          "right": "She works every day.",
          "whyAr": "مع she لازم نزود s على الفعل.",
          "wrong": "She work every day."
        },
        {
          "right": "He doesn't like tea.",
          "whyAr": "بعد doesn't الفعل بييجي من غير s.",
          "wrong": "He doesn't likes tea."
        },
        {
          "right": "They play football.",
          "whyAr": "مع they الفعل من غير s.",
          "wrong": "They plays football."
        }
      ],
      "order": 6,
      "title": "Present simple",
      "titleAr": "المضارع البسيط",
      "whenAr": "استخدم المضارع البسيط مع كلمات زي every day و usually و always لما تتكلم عن روتين أو حقيقة ثابتة. ما تستخدموش لحاجة بتحصل دلوقتي حالًا، دي غالبًا محتاجة مضارع مستمر. مثلًا بنقول The sun rises in the east لأنها حقيقة."
    },
    {
      "examples": [
        {
          "ar": "إنت بتتكلم إنجليزي؟",
          "en": "Do you speak English?"
        },
        {
          "ar": "هو ساكن قريب من هنا؟",
          "en": "Does he live near here?"
        },
        {
          "ar": "هما بيشتغلوا فين؟",
          "en": "Where do they work?"
        },
        {
          "ar": "الحصة بتبدأ الساعة كام؟",
          "en": "What time does the class start?"
        },
        {
          "ar": "عندنا مدرسة النهارده؟",
          "en": "Do we have school today?"
        },
        {
          "ar": "هي بتحب القهوة؟",
          "en": "Does she like coffee?"
        }
      ],
      "explanationAr": "عشان نسأل في المضارع البسيط بنبدأ بـ Do أو Does وبعدها الفاعل وبعدها الفعل الأساسي، زي Do you like music؟ مع he و she و it بنستخدم Does، زي Does she work here؟ خلي بالك إن الفعل بعد does بيبقى من غير s، يعني بنقول Does he play؟ مش plays. الإجابة القصيرة بتكون Yes, I do أو No, she doesn't على حسب الفاعل. ولو السؤال بيبدأ بكلمة زي Where أو What بنحطها قبل do أو does، زي Where do you live؟",
      "form": [
        {
          "ar": "سؤال بـ do مع دول والفعل أساسي",
          "en": "Do + I / you / we / they + verb?"
        },
        {
          "ar": "سؤال بـ does والفعل من غير s",
          "en": "Does + he / she / it + verb?"
        },
        {
          "ar": "إجابة قصيرة مع do",
          "en": "Yes, I do. / No, I don't."
        },
        {
          "ar": "إجابة قصيرة مع does",
          "en": "Yes, she does. / No, she doesn't."
        },
        {
          "ar": "كلمة السؤال بتيجي الأول",
          "en": "Where / What / When + do / does + subject + verb?"
        }
      ],
      "id": "present-simple-questions",
      "level": "A1",
      "mistakes": [
        {
          "right": "Does she work here?",
          "whyAr": "بعد does الفعل بيبقى من غير s.",
          "wrong": "Does she works here?"
        },
        {
          "right": "Does he like football?",
          "whyAr": "مع he بنستخدم does مش do.",
          "wrong": "Do he like football?"
        },
        {
          "right": "Do you like music?",
          "whyAr": "سؤال المضارع البسيط محتاج do في الأول.",
          "wrong": "You like music?"
        }
      ],
      "order": 7,
      "title": "Present simple questions: do / does",
      "titleAr": "أسئلة المضارع البسيط: do / does",
      "whenAr": "استخدم do و does لما تسأل عن عادة أو حقيقة في المضارع البسيط. ما تستخدمش does مع I و you و we و they، دول بياخدوا do. ولو الجملة فيها فعل to be بنسأل بيه هو نفسه ومش بنحتاج do، زي Are you a student؟"
    },
    {
      "examples": [
        {
          "ar": "أنا دايمًا بغسل سناني.",
          "en": "I always brush my teeth."
        },
        {
          "ar": "هي عادةً بتروح المدرسة مشي.",
          "en": "She usually walks to school."
        },
        {
          "ar": "إحنا كتير بنلعب كورة يوم الجمعة.",
          "en": "We often play football on Friday."
        },
        {
          "ar": "هو عمره ما بيتأخر.",
          "en": "He is never late."
        },
        {
          "ar": "ساعات بشرب شاي بالليل.",
          "en": "Sometimes I drink tea at night."
        },
        {
          "ar": "كل قد إيه بتذاكر إنجليزي؟",
          "en": "How often do you study English?"
        }
      ],
      "explanationAr": "ظروف التكرار بتقول الحاجة بتحصل كل قد إيه، زي always يعني دايمًا و usually يعني عادةً و often يعني كتير. وكمان sometimes يعني ساعات و never يعني أبدًا. الظرف غالبًا بييجي قبل الفعل الأساسي، زي I always get up early. لكن مع فعل to be الظرف بييجي بعده، زي She is always happy. أما sometimes فممكن تيجي في أول الجملة كمان، زي Sometimes we eat out.",
      "form": [
        {
          "ar": "الظرف قبل الفعل الأساسي",
          "en": "Subject + always / usually / often + verb"
        },
        {
          "ar": "sometimes و never قبل الفعل برضه",
          "en": "Subject + sometimes / never + verb"
        },
        {
          "ar": "مع to be الظرف بييجي بعده",
          "en": "Subject + am / is / are + always / usually + adjective"
        },
        {
          "ar": "sometimes ممكن تبدأ الجملة",
          "en": "Sometimes + subject + verb"
        },
        {
          "ar": "سؤال عن عدد المرات",
          "en": "How often + do / does + subject + verb?"
        }
      ],
      "id": "frequency-adverbs",
      "level": "A1",
      "mistakes": [
        {
          "right": "I always get up early.",
          "whyAr": "always بتيجي قبل الفعل الأساسي get.",
          "wrong": "I get always up early."
        },
        {
          "right": "She is always happy.",
          "whyAr": "مع is الظرف بييجي بعدها.",
          "wrong": "She always is happy."
        },
        {
          "right": "I never smoke.",
          "whyAr": "never لوحدها بتنفي فمش محتاجين don't.",
          "wrong": "I don't never smoke."
        }
      ],
      "order": 8,
      "title": "Adverbs of frequency",
      "titleAr": "ظروف التكرار",
      "whenAr": "استخدم ظروف التكرار مع المضارع البسيط لما تتكلم عن عاداتك وروتينك. ما تحطش never مع not في نفس الجملة لأن never لوحدها فيها معنى النفي. ورتب المعنى في دماغك من always الأكتر لحد never الأقل خالص."
    },
    {
      "examples": [
        {
          "ar": "أنا بقرا كتاب دلوقتي.",
          "en": "I am reading a book now."
        },
        {
          "ar": "هي بتتكلم في التليفون.",
          "en": "She is talking on the phone."
        },
        {
          "ar": "هما بيلعبوا في الجنينة.",
          "en": "They are playing in the garden."
        },
        {
          "ar": "هو مش شغال النهارده.",
          "en": "He is not working today."
        },
        {
          "ar": "إنت جاي معانا؟",
          "en": "Are you coming with us?"
        },
        {
          "ar": "الدنيا بتمطر بره.",
          "en": "It is raining outside."
        }
      ],
      "explanationAr": "المضارع المستمر بنستخدمه لحاجة بتحصل دلوقتي حالًا أو حوالين وقت الكلام، زي I am studying now. تركيبه هو am أو is أو are وبعدها الفعل وآخره ing، زي She is cooking. في النفي بنحط not بعد am أو is أو are، زي They are not sleeping. وفي السؤال بنقدّم am أو is أو are قبل الفاعل، زي Are you listening؟ خلي بالك من كتابة الفعل، زي make بتبقى making و run بتبقى running.",
      "form": [
        {
          "ar": "مع I بنقول am وبعدها فعل بـ ing",
          "en": "I am + verb-ing"
        },
        {
          "ar": "مع المفرد الغائب is وبعدها ing",
          "en": "He / She / It is + verb-ing"
        },
        {
          "ar": "مع you والجمع are وبعدها ing",
          "en": "You / We / They are + verb-ing"
        },
        {
          "ar": "النفي بـ not قبل الفعل اللي بـ ing",
          "en": "Subject + am / is / are + not + verb-ing"
        },
        {
          "ar": "السؤال بيبدأ بـ am أو is أو are",
          "en": "Am / Is / Are + subject + verb-ing?"
        }
      ],
      "id": "present-continuous",
      "level": "A1",
      "mistakes": [
        {
          "right": "She is cooking now.",
          "whyAr": "لازم is قبل الفعل اللي آخره ing.",
          "wrong": "She cooking now."
        },
        {
          "right": "I am going to school now.",
          "whyAr": "بعد am الفعل لازم يبقى بـ ing.",
          "wrong": "I am go to school now."
        },
        {
          "right": "They are playing football.",
          "whyAr": "مع they بنستخدم are مش is.",
          "wrong": "They is playing football."
        }
      ],
      "order": 9,
      "title": "Present continuous",
      "titleAr": "المضارع المستمر",
      "whenAr": "استخدم المضارع المستمر مع كلمات زي now و right now و today لما الفعل شغال دلوقتي. ما تستخدموش مع أفعال الحالة زي know و like و want في العادي، بنقول I know مش I am knowing. ولو بتتكلم عن عادة ثابتة استخدم المضارع البسيط."
    },
    {
      "examples": [
        {
          "ar": "هي عادةً بتصحى الساعة ستة، بس النهارده نايمة لمتأخر.",
          "en": "She usually gets up at six, but today she is sleeping late."
        },
        {
          "ar": "بص! البيبي بيعيط.",
          "en": "Look! The baby is crying."
        },
        {
          "ar": "بشرب شاي كل يوم.",
          "en": "I drink tea every day."
        },
        {
          "ar": "إحنا بنذاكر إنجليزي دلوقتي.",
          "en": "We are studying English now."
        },
        {
          "ar": "هو ما بيحبش القهوة.",
          "en": "He doesn't like coffee."
        },
        {
          "ar": "هما بيلعبوا كورة أيام الجمعة.",
          "en": "They play football on Fridays."
        }
      ],
      "explanationAr": "الفرق الأساسي إن المضارع البسيط للعادات والحقائق، والمضارع المستمر للحاجة اللي بتحصل دلوقتي. مثلًا بنقول I usually walk to work لكن النهارده I am taking the bus. لو لقيت كلمات زي every day و always و usually فغالبًا ده مضارع بسيط. ولو لقيت now و right now و Look! و Listen! فغالبًا ده مضارع مستمر. خلي بالك إن أفعال زي like و know و want غالبًا بتيجي في المضارع البسيط حتى لو بنتكلم عن دلوقتي.",
      "form": [
        {
          "ar": "مضارع بسيط للعادة والروتين",
          "en": "Subject + verb (s) + every day / usually"
        },
        {
          "ar": "مضارع مستمر لحاجة دلوقتي",
          "en": "Subject + am / is / are + verb-ing + now"
        },
        {
          "ar": "دي عادة ثابتة فمضارع بسيط",
          "en": "He works every day."
        },
        {
          "ar": "دي حاجة شغالة دلوقتي فمضارع مستمر",
          "en": "He is working now."
        },
        {
          "ar": "أفعال الحالة غالبًا مضارع بسيط",
          "en": "I like / know / want ..."
        }
      ],
      "id": "present-simple-vs-continuous",
      "level": "A1",
      "mistakes": [
        {
          "right": "I go to school every day.",
          "whyAr": "every day عادة فمحتاجين مضارع بسيط.",
          "wrong": "I am going to school every day."
        },
        {
          "right": "Look! She is dancing now.",
          "whyAr": "الحاجة بتحصل دلوقتي فمحتاجين مضارع مستمر.",
          "wrong": "Look! She dances now."
        },
        {
          "right": "I know the answer.",
          "whyAr": "know فعل حالة وبييجي في المضارع البسيط.",
          "wrong": "I am knowing the answer."
        }
      ],
      "order": 10,
      "title": "Present simple or present continuous?",
      "titleAr": "المضارع البسيط ولا المستمر؟",
      "whenAr": "اسأل نفسك هل دي عادة بتتكرر ولا حاجة شغالة دلوقتي بس. لو عادة أو حقيقة اختار المضارع البسيط، ولو مؤقتة ودلوقتي اختار المضارع المستمر. الكلمات اللي في الجملة هتساعدك تختار بسرعة."
    },
    {
      "examples": [
        {
          "ar": "فيه قطة تحت الترابيزة.",
          "en": "There is a cat under the table."
        },
        {
          "ar": "فيه خمس طلاب في الفصل.",
          "en": "There are five students in the class."
        },
        {
          "ar": "مفيش صيدلية هنا.",
          "en": "There isn't a pharmacy here."
        },
        {
          "ar": "فيه بيض في التلاجة؟",
          "en": "Are there any eggs in the fridge?"
        },
        {
          "ar": "فيه موقف أوتوبيس قريب من هنا؟",
          "en": "Is there a bus stop near here?"
        },
        {
          "ar": "فيه شوية كتب على المكتب.",
          "en": "There are some books on the desk."
        }
      ],
      "explanationAr": "بنستخدم there is و there are عشان نقول إن حاجة موجودة في مكان معين. مع المفرد بنقول there is، زي There is a book on the table. ومع الجمع بنقول there are، زي There are two chairs in the room. في النفي بنقول there isn't للمفرد و there aren't للجمع. وفي السؤال بنقول Is there a bank near here؟ و Are there any shops؟",
      "form": [
        {
          "ar": "there is مع اسم مفرد",
          "en": "There is + a / an + singular noun"
        },
        {
          "ar": "there are مع اسم جمع",
          "en": "There are + plural noun / number + plural noun"
        },
        {
          "ar": "نفي المفرد بـ isn't",
          "en": "There isn't + a / an + singular noun"
        },
        {
          "ar": "نفي الجمع بـ aren't و any",
          "en": "There aren't + any + plural noun"
        },
        {
          "ar": "السؤال بيبدأ بـ is أو are قبل there",
          "en": "Is there ...? / Are there ...?"
        }
      ],
      "id": "there-is-are",
      "level": "A1",
      "mistakes": [
        {
          "right": "There are two books.",
          "whyAr": "books جمع فبنستخدم are مش is.",
          "wrong": "There is two books."
        },
        {
          "right": "There is a pen on the desk.",
          "whyAr": "pen مفرد فبنستخدم is.",
          "wrong": "There are a pen on the desk."
        },
        {
          "right": "Are there any chairs?",
          "whyAr": "chairs جمع فالسؤال بيبدأ بـ are.",
          "wrong": "Is there any chairs?"
        }
      ],
      "order": 11,
      "title": "There is / there are",
      "titleAr": "يوجد: there is / there are",
      "whenAr": "استخدم there is أو there are لما تقدّم معلومة جديدة عن وجود حاجة في مكان. ما تستخدمش it is مكانها لو قصدك تقول إن الحاجة موجودة أصلًا في المكان. وخلي بالك تختار is أو are على حسب الاسم اللي بعدها مفرد ولا جمع."
    },
    {
      "examples": [
        {
          "ar": "الكتاب على المكتب.",
          "en": "The book is on the desk."
        },
        {
          "ar": "هي عايشة في إسكندرية.",
          "en": "She lives in Alexandria."
        },
        {
          "ar": "الحصة بتبدأ الساعة تمانية.",
          "en": "The class starts at eight."
        },
        {
          "ar": "بنلعب كورة يوم الجمعة.",
          "en": "We play football on Friday."
        },
        {
          "ar": "عيد ميلادي في شهر مايو.",
          "en": "My birthday is in May."
        },
        {
          "ar": "الشنطة جنب الباب.",
          "en": "The bag is next to the door."
        }
      ],
      "explanationAr": "حروف جر المكان بتقول الحاجة فين، زي in يعني جوه و on يعني على و under يعني تحت و next to يعني جنب. مثلًا بنقول The keys are on the table و The cat is under the chair. أما حروف جر الزمان فأهمها at مع الساعة زي at seven، و on مع الأيام زي on Monday، و in مع الشهور والسنين زي in June. كمان بنقول in the morning و in the evening، لكن بنقول at night. الترتيب ده بيتلخبط كتير فاحفظ كل حرف مع مثاله.",
      "form": [
        {
          "ar": "in لجوه المكان ومع الشهر والسنة",
          "en": "in + place / month / year"
        },
        {
          "ar": "on على السطح ومع اليوم والتاريخ",
          "en": "on + surface / day / date"
        },
        {
          "ar": "at لنقطة معينة ومع الساعة",
          "en": "at + place / time"
        },
        {
          "ar": "حروف مكان بتوصف الحاجة فين بالظبط",
          "en": "under / next to / behind / in front of + noun"
        },
        {
          "ar": "تركيبات ثابتة لازم تتحفظ زي ما هي",
          "en": "in the morning / afternoon / evening, at night"
        }
      ],
      "id": "prepositions",
      "level": "A1",
      "mistakes": [
        {
          "right": "I get up at seven.",
          "whyAr": "مع الساعة بنستخدم at مش in.",
          "wrong": "I get up in seven."
        },
        {
          "right": "We meet on Monday.",
          "whyAr": "مع أيام الأسبوع بنستخدم on.",
          "wrong": "We meet in Monday."
        },
        {
          "right": "The cat is on the table.",
          "whyAr": "القطة على الترابيزة فبنقول on مش in.",
          "wrong": "The cat is in the table."
        }
      ],
      "order": 12,
      "title": "Prepositions of place and time",
      "titleAr": "حروف الجر للمكان والزمان",
      "whenAr": "استخدم in لما الحاجة جوه مكان أو مع فترة طويلة زي الشهر والسنة. واستخدم on لما الحاجة على سطح أو مع يوم وتاريخ. واستخدم at لما تحدد نقطة معينة في المكان أو الساعة بالظبط."
    },
    {
      "examples": [
        {
          "ar": "أنا بعرف أركب عجلة.",
          "en": "I can ride a bike."
        },
        {
          "ar": "هي ما بتعرفش تطبخ كويس أوي.",
          "en": "She can't cook very well."
        },
        {
          "ar": "ممكن تتكلم بالراحة لو سمحت؟",
          "en": "Can you speak slowly, please?"
        },
        {
          "ar": "ممكن تفتح الشباك لو سمحت؟",
          "en": "Could you open the window, please?"
        },
        {
          "ar": "هو بيعرف يعزف بيانو.",
          "en": "He can play the piano."
        },
        {
          "ar": "هما يقدروا ييجوا بكره؟",
          "en": "Can they come tomorrow?"
        }
      ],
      "explanationAr": "بنستخدم can عشان نقول إننا نقدر نعمل حاجة أو نعرف نعملها، زي I can swim. بعد can الفعل بييجي في صورته الأساسية من غير to ومن غير s، زي She can speak English. النفي بتاعها can't، زي He can't drive. أما could فبنستخدمها كتير في الطلب بأدب، زي Could you help me, please؟ وكمان could ممكن تيجي بمعنى كنت أقدر في الماضي في جمل بسيطة زي I could swim when I was ten.",
      "form": [
        {
          "ar": "can وبعدها فعل أساسي من غير to",
          "en": "Subject + can + verb"
        },
        {
          "ar": "النفي بـ can't",
          "en": "Subject + can't + verb"
        },
        {
          "ar": "سؤال بالقدرة أو طلب عادي",
          "en": "Can + subject + verb?"
        },
        {
          "ar": "طلب بأدب بـ could",
          "en": "Could you + verb, please?"
        },
        {
          "ar": "إجابة قصيرة على سؤال can",
          "en": "Yes, I can. / No, I can't."
        }
      ],
      "id": "can-could",
      "level": "A1",
      "mistakes": [
        {
          "right": "I can swim.",
          "whyAr": "بعد can ما بنحطش to.",
          "wrong": "I can to swim."
        },
        {
          "right": "She can speak English.",
          "whyAr": "can ما بتاخدش s حتى مع she.",
          "wrong": "She cans speak English."
        },
        {
          "right": "Could you help me?",
          "whyAr": "بعد could الفعل بيبقى أساسي من غير s.",
          "wrong": "Could you helps me?"
        }
      ],
      "order": 13,
      "title": "Can and could",
      "titleAr": "القدرة والطلب بأدب: can / could",
      "whenAr": "استخدم can للقدرة في الحاضر وللطلب العادي مع صحابك، زي Can you open the door؟ واستخدم could لما تطلب حاجة بأدب أكتر من حد ما تعرفوش كويس. ما تحطش to بعد can أو could أبدًا."
    },
    {
      "examples": [
        {
          "ar": "عندي أخوين.",
          "en": "I have got two brothers."
        },
        {
          "ar": "هي شعرها طويل.",
          "en": "She has got long hair."
        },
        {
          "ar": "إحنا ما عندناش عربية.",
          "en": "We haven't got a car."
        },
        {
          "ar": "عندك قلم؟",
          "en": "Have you got a pen?"
        },
        {
          "ar": "هو عنده شغل جديد.",
          "en": "He has a new job."
        },
        {
          "ar": "هما عندهم بيت في القاهرة؟",
          "en": "Do they have a house in Cairo?"
        }
      ],
      "explanationAr": "بنستخدم have got و have عشان نقول إن عندنا حاجة أو عندنا أخ أو أخت أو عندنا صفة زي شعر طويل. مع I و you و we و they بنقول have got، زي I have got a car. ومع he و she و it بنقول has got، زي She has got blue eyes. النفي بيكون haven't got و hasn't got، والسؤال بيبدأ بـ Have you got أو Has she got. أما have لوحدها فبتتستخدم برضه للملكية، وسؤالها ونفيها بيكونوا بـ do و does، زي Do you have a pen؟",
      "form": [
        {
          "ar": "have got مع دول للملكية",
          "en": "I / You / We / They have got + noun"
        },
        {
          "ar": "has got مع المفرد الغائب",
          "en": "He / She / It has got + noun"
        },
        {
          "ar": "نفي have got",
          "en": "Subject + haven't / hasn't got + noun"
        },
        {
          "ar": "سؤال الملكية بـ have got",
          "en": "Have you got ...? / Has she got ...?"
        },
        {
          "ar": "have لوحدها سؤالها ونفيها بـ do و does",
          "en": "Do you have ...? / She doesn't have ..."
        }
      ],
      "id": "have-got",
      "level": "A1",
      "mistakes": [
        {
          "right": "She has got a bag.",
          "whyAr": "مع she بنقول has got مش have got.",
          "wrong": "She have got a bag."
        },
        {
          "right": "I have got a phone.",
          "whyAr": "مع I بنقول have got مش has got.",
          "wrong": "I has got a phone."
        },
        {
          "right": "Do you have breakfast every day?",
          "whyAr": "have breakfast فعل وروتين فبنستخدم do you have.",
          "wrong": "Have you got breakfast every day?"
        }
      ],
      "order": 14,
      "title": "Have got and have",
      "titleAr": "الملكية: have got / have",
      "whenAr": "استخدم have got كتير في الكلام اليومي البريطاني لما تتكلم عن الملكية والعيلة والشكل. واستخدم have لوحدها مع حاجات زي have breakfast و have a shower لأن دي أفعال مش ملكية. ما تقولش I have got breakfast لأن دي مش ملكية."
    },
    {
      "examples": [
        {
          "ar": "عندي شوية تفاح في البيت.",
          "en": "I have some apples at home."
        },
        {
          "ar": "إحنا محتاجين شوية مية.",
          "en": "We need some water."
        },
        {
          "ar": "هي معهاش أي فلوس.",
          "en": "She doesn't have any money."
        },
        {
          "ar": "إنت عندك إخوات ولاد؟",
          "en": "Do you have any brothers?"
        },
        {
          "ar": "مفيش أي رز في المطبخ.",
          "en": "There isn't any rice in the kitchen."
        },
        {
          "ar": "تحب تشرب شوية قهوة؟",
          "en": "Would you like some coffee?"
        }
      ],
      "explanationAr": "في الإنجليزي في أسماء بتتعد زي apple و book، ودول ليهم جمع زي apples و books وتقدر تقول one apple و two apples. وفي أسماء مش بتتعد زي water و rice و money، ودول مالهومش جمع ومينفعش تقول one water. بنستخدم some في الجمل المثبتة لما بنتكلم عن كمية مش محددة، زي I have some money و There are some apples. وبنستخدم any في الأسئلة والنفي، زي Do you have any money? و I don't have any rice. خلي بالك إن some بتيجي أحيانًا في السؤال لما بنعرض حاجة على حد أو بنطلب حاجة، زي Would you like some tea?",
      "form": [
        {
          "ar": "جملة مثبتة بـ some مع جمع أو اسم مش بيُتعد",
          "en": "I have some + countable plural / uncountable noun."
        },
        {
          "ar": "جملة منفية بـ any",
          "en": "I don't have any + countable plural / uncountable noun."
        },
        {
          "ar": "سؤال بـ any",
          "en": "Do you have any + countable plural / uncountable noun?"
        },
        {
          "ar": "عرض أو طلب مهذب، وهنا بنستخدم some في السؤال",
          "en": "Would you like some tea?"
        },
        {
          "ar": "some مع المفرد اللي مش بيُتعد ومع الجمع",
          "en": "There is some rice. / There are some eggs."
        }
      ],
      "id": "countable-uncountable",
      "level": "A1",
      "mistakes": [
        {
          "right": "I have some money.",
          "whyAr": "كلمة money مش بتتعد، فمينفعش نحط قبلها a.",
          "wrong": "I have a money."
        },
        {
          "right": "I don't have any bread.",
          "whyAr": "في النفي بنستخدم any مش some.",
          "wrong": "I don't have some bread."
        },
        {
          "right": "Do you have any eggs?",
          "whyAr": "في السؤال العادي بنستخدم any، و some بس للعرض أو الطلب.",
          "wrong": "Do you have some eggs? (normal question)"
        }
      ],
      "order": 15,
      "title": "Countable and uncountable nouns: some / any",
      "titleAr": "الأسماء اللي بتتعد واللي مش بتتعد: some / any",
      "whenAr": "استخدم some لما بتثبت إن الحاجة موجودة أو بتعرضها على حد. واستخدم any لما بتسأل أو بتنفي. ومتحطش a أو an قبل اسم مش بيُتعد، يعني قول some water مش a water."
    },
    {
      "examples": [
        {
          "ar": "عندي صحاب كتير أوي.",
          "en": "I have a lot of friends."
        },
        {
          "ar": "هي معهاش فلوس كتير.",
          "en": "She doesn't have much money."
        },
        {
          "ar": "في كام طالب في الفصل بتاعك؟",
          "en": "How many students are in your class?"
        },
        {
          "ar": "بتشرب مية قد إيه كل يوم؟",
          "en": "How much water do you drink every day?"
        },
        {
          "ar": "في عربيات كتير في الشارع.",
          "en": "There are many cars in the street."
        },
        {
          "ar": "إحنا معندناش وقت كتير.",
          "en": "We don't have much time."
        }
      ],
      "explanationAr": "بنستخدم many مع الحاجات اللي بتتعد وجمع، زي many books و many people. وبنستخدم much مع الحاجات اللي مش بتتعد، زي much water و much money. كلمة a lot of معناها كتير وبتيجي مع الاتنين، زي a lot of books و a lot of water، ودي أسهل واحدة تستخدمها في الكلام العادي. في الأسئلة بنقول How many books? للحاجات اللي بتتعد، و How much money? للحاجات اللي مش بتتعد. في النفي كمان بنستخدم much و many كتير، زي I don't have much time.",
      "form": [
        {
          "ar": "many مع جمع بيُتعد زي books",
          "en": "many + countable plural noun"
        },
        {
          "ar": "much مع اسم مش بيُتعد زي water",
          "en": "much + uncountable noun"
        },
        {
          "ar": "a lot of بتيجي مع الاتنين",
          "en": "a lot of + countable plural / uncountable noun"
        },
        {
          "ar": "سؤال عن عدد حاجة بتتعد",
          "en": "How many + plural noun ...?"
        },
        {
          "ar": "سؤال عن كمية حاجة مش بتتعد أو عن السعر",
          "en": "How much + uncountable noun ...?"
        }
      ],
      "id": "quantifiers",
      "level": "A1",
      "mistakes": [
        {
          "right": "How many books do you have?",
          "whyAr": "كلمة books بتتعد وجمع، فبنستخدم many مش much.",
          "wrong": "How much books do you have?"
        },
        {
          "right": "I have a lot of money.",
          "whyAr": "كلمة money مش بتتعد، فمينفعش معاها many.",
          "wrong": "I have many money."
        },
        {
          "right": "How much is this bag?",
          "whyAr": "لما بنسأل عن السعر بنقول How much مش How many.",
          "wrong": "How many is this bag?"
        }
      ],
      "order": 16,
      "title": "Much, many and a lot of",
      "titleAr": "كلمات الكمية: much و many و a lot of",
      "whenAr": "استخدم many مع الجمع اللي بيُتعد، و much مع اللي مش بيُتعد، خصوصًا في الأسئلة والنفي. واستخدم a lot of في الجمل المثبتة مع الاتنين عشان كلامك يبقى طبيعي. ومتقولش much books ولا many water عشان كده غلط."
    },
    {
      "examples": [
        {
          "ar": "افتح كتابك لو سمحت.",
          "en": "Open your book, please."
        },
        {
          "ar": "متستخدمش موبايلك في الفصل.",
          "en": "Don't use your phone in class."
        },
        {
          "ar": "يلا نروح الجنينة.",
          "en": "Let's go to the park."
        },
        {
          "ar": "خلي بالك!",
          "en": "Be careful!"
        },
        {
          "ar": "بلاش ناكل هنا، ده غالي.",
          "en": "Let's not eat here. It's expensive."
        },
        {
          "ar": "استناني لو سمحت.",
          "en": "Please wait for me."
        }
      ],
      "explanationAr": "لما عايز تدي أمر أو تعليمات أو نصيحة لحد، بتبدأ الجملة بالفعل على طول من غير فاعل، زي Sit down و Open the door. لو عايز تبقى مهذب أكتر حط please في الأول أو في الآخر، زي Please sit down. النفي بتاع الأمر هو Don't + الفعل، زي Don't talk و Don't be late. ولما عايز تقترح تعملوا حاجة سوا إنت واللي معاك، قول Let's + الفعل، زي Let's go و Let's eat. ونفي الاقتراح هو Let's not + الفعل، زي Let's not go today.",
      "form": [
        {
          "ar": "أمر بيبدأ بالفعل على طول من غير فاعل",
          "en": "Verb + ... . (Sit down.)"
        },
        {
          "ar": "أمر مهذب بـ please",
          "en": "Please + verb + ... . / Verb + ..., please."
        },
        {
          "ar": "نهي أو أمر منفي",
          "en": "Don't + verb + ... ."
        },
        {
          "ar": "اقتراح نعمل حاجة سوا",
          "en": "Let's + verb + ... ."
        },
        {
          "ar": "اقتراح منفي، يعني بلاش نعمل كده",
          "en": "Let's not + verb + ... ."
        }
      ],
      "id": "imperatives",
      "level": "A1",
      "mistakes": [
        {
          "right": "Let's go home.",
          "whyAr": "بعد Let's بييجي الفعل على طول من غير to.",
          "wrong": "Let's to go home."
        },
        {
          "right": "Don't talk.",
          "whyAr": "بعد Don't بييجي الفعل في صورته الأساسية من غير to.",
          "wrong": "Don't to talk."
        },
        {
          "right": "Sit down, please.",
          "whyAr": "في الأمر العادي مش بنحط فاعل، وبنزود please عشان يبقى مهذب.",
          "wrong": "You sit down! (as a normal instruction)"
        }
      ],
      "order": 17,
      "title": "Imperatives and let's",
      "titleAr": "الأمر والاقتراح بـ let's",
      "whenAr": "استخدم الأمر في التعليمات والطلبات المباشرة والنصايح، بس خلي بالك إنه ممكن يبان حاد لو من غير please. واستخدم Let's لما بتقترح حاجة عليك وعلى اللي معاك سوا. ومتحطش to بعد Let's ولا بعد Don't."
    },
    {
      "examples": [
        {
          "ar": "كنت تعبان أوي امبارح.",
          "en": "I was very tired yesterday."
        },
        {
          "ar": "هي كانت في البيت امبارح بالليل.",
          "en": "She was at home last night."
        },
        {
          "ar": "هما كانوا مبسوطين في الحفلة.",
          "en": "They were happy at the party."
        },
        {
          "ar": "إحنا مكناش في المدرسة يوم الجمعة.",
          "en": "We weren't at school on Friday."
        },
        {
          "ar": "إنت كنت مشغول امبارح؟",
          "en": "Were you busy yesterday?"
        },
        {
          "ar": "الجو كان برد الأسبوع اللي فات.",
          "en": "The weather was cold last week."
        }
      ],
      "explanationAr": "فعل to be في المضارع هو am و is و are، وفي الماضي بيبقى was و were. بنستخدم was مع I و he و she و it، زي I was tired و She was at home. وبنستخدم were مع you و we و they، زي You were late و They were happy. النفي هو wasn't و weren't، زي He wasn't at school yesterday. والسؤال بنقدم فيه was أو were قبل الفاعل، زي Were you at home last night?",
      "form": [
        {
          "ar": "was مع المفرد",
          "en": "I / He / She / It was + ..."
        },
        {
          "ar": "were مع الجمع ومع you",
          "en": "You / We / They were + ..."
        },
        {
          "ar": "نفي was",
          "en": "I / He / She / It wasn't + ..."
        },
        {
          "ar": "نفي were",
          "en": "You / We / They weren't + ..."
        },
        {
          "ar": "سؤال بنقدم فيه was أو were",
          "en": "Was he ...? / Were you ...?"
        }
      ],
      "id": "past-to-be",
      "level": "A1",
      "mistakes": [
        {
          "right": "They were at home.",
          "whyAr": "كلمة they جمع، فبتاخد were مش was.",
          "wrong": "They was at home."
        },
        {
          "right": "I was tired yesterday.",
          "whyAr": "مع I في الماضي بنستخدم was.",
          "wrong": "I were tired yesterday."
        },
        {
          "right": "Were you at home?",
          "whyAr": "مع was و were مش بنستخدم did في السؤال.",
          "wrong": "Did you were at home?"
        }
      ],
      "order": 18,
      "title": "Past simple of to be: was / were",
      "titleAr": "الماضي من فعل يكون: was / were",
      "whenAr": "استخدم was و were لما بتتكلم عن حالة أو مكان أو وصف في الماضي، وغالبًا مع كلمات زي yesterday و last night. ومتستخدمش was مع they أو we عشان دول بياخدوا were. وخلي بالك إن was و were لوحدهم مش محتاجين did في السؤال."
    },
    {
      "examples": [
        {
          "ar": "اتفرجت على فيلم حلو امبارح.",
          "en": "I watched a good film yesterday."
        },
        {
          "ar": "هي راحت القاهرة الأسبوع اللي فات.",
          "en": "She went to Cairo last week."
        },
        {
          "ar": "إحنا أكلنا بيتزا امبارح بالليل.",
          "en": "We ate pizza last night."
        },
        {
          "ar": "هو ذاكر إنجليزي امبارح.",
          "en": "He studied English yesterday."
        },
        {
          "ar": "هما مجوش المدرسة امبارح.",
          "en": "They didn't come to school yesterday."
        },
        {
          "ar": "شفت صاحبي من يومين.",
          "en": "I saw my friend two days ago."
        }
      ],
      "explanationAr": "الماضي البسيط بنستخدمه لما بنتكلم عن حاجة حصلت وخلصت في الماضي، زي I watched a film yesterday. الأفعال المنتظمة بنزود لها ed في الآخر، زي watch بتبقى watched و play بتبقى played. لو الفعل آخره e بنزود d بس، زي live بتبقى lived، ولو آخره حرف ساكن وبعده y بنقلب الـ y لـ i ونزود ed، زي study بتبقى studied. في أفعال غير منتظمة شكلها بيتغير خالص ولازم تتحفظ، زي go بتبقى went و see بتبقى saw و eat بتبقى ate. النفي في الماضي هو didn't + الفعل في صورته الأساسية، زي I didn't watch TV.",
      "form": [
        {
          "ar": "فعل منتظم في الماضي بنزود له ed",
          "en": "Subject + verb-ed + ... (regular)"
        },
        {
          "ar": "فعل غير منتظم شكله بيتغير ولازم يتحفظ",
          "en": "Subject + irregular past verb + ... (went, saw, ate)"
        },
        {
          "ar": "نفي في الماضي بـ didn't والفعل بيرجع لأصله",
          "en": "Subject + didn't + base verb + ..."
        },
        {
          "ar": "كلمات بتدل إن الكلام عن الماضي",
          "en": "Yesterday / last night / two days ago"
        }
      ],
      "id": "past-simple",
      "level": "A1",
      "mistakes": [
        {
          "right": "I went to school yesterday.",
          "whyAr": "الفعل go غير منتظم، وماضيه went مش goed.",
          "wrong": "I goed to school yesterday."
        },
        {
          "right": "She didn't go home.",
          "whyAr": "بعد didn't الفعل بيرجع لصورته الأساسية go.",
          "wrong": "She didn't went home."
        },
        {
          "right": "He studied last night.",
          "whyAr": "لما الفعل آخره حرف ساكن و y، بنقلب الـ y لـ i قبل ed.",
          "wrong": "He studyed last night."
        }
      ],
      "order": 19,
      "title": "Past simple: regular and irregular verbs",
      "titleAr": "الماضي البسيط: الأفعال المنتظمة وغير المنتظمة",
      "whenAr": "استخدم الماضي البسيط مع كلمات زي yesterday و last week و ago عشان الحاجة خلصت خلاص. ومتزودش ed على الفعل بعد didn't عشان didn't نفسها بتدل على الماضي. والأفعال غير المنتظمة لازم تحفظها زي ما هي عشان مالهاش قاعدة ثابتة."
    },
    {
      "examples": [
        {
          "ar": "إنت اتفرجت على الفيلم امبارح؟",
          "en": "Did you watch the film yesterday?"
        },
        {
          "ar": "إنت رحت فين امبارح بالليل؟",
          "en": "Where did you go last night?"
        },
        {
          "ar": "هي أكلت إيه على الغدا؟",
          "en": "What did she eat for lunch?"
        },
        {
          "ar": "هما جم الحفلة؟",
          "en": "Did they come to the party?"
        },
        {
          "ar": "هو وصل إمتى؟",
          "en": "When did he arrive?"
        },
        {
          "ar": "الأكل عجبك؟",
          "en": "Did you like the food?"
        }
      ],
      "explanationAr": "لما عايز تسأل سؤال في الماضي إجابته أيوه أو لأ، بتبدأ بـ Did وبعدها الفاعل وبعدها الفعل في صورته الأساسية، زي Did you go to school yesterday? الإجابة القصيرة هي Yes, I did أو No, I didn't. ولو عايز تسأل عن معلومة معينة، حط كلمة السؤال في الأول وبعدها did، زي Where did you go? و What did she eat? خلي بالك إن الفعل بعد did بيرجع لأصله ومبيبقاش في الماضي. يعني بنقول Did you see him? مش Did you saw him?",
      "form": [
        {
          "ar": "سؤال ماضي إجابته أيوه أو لأ",
          "en": "Did + subject + base verb + ...?"
        },
        {
          "ar": "إجابة قصيرة على سؤال بـ Did",
          "en": "Yes, I did. / No, I didn't."
        },
        {
          "ar": "سؤال عن معلومة في الماضي",
          "en": "Where / When / What + did + subject + base verb + ...?"
        },
        {
          "ar": "الفعل بعد did بيرجع لصورته الأساسية",
          "en": "Did you go ...? (not: Did you went ...?)"
        }
      ],
      "id": "past-questions",
      "level": "A1",
      "mistakes": [
        {
          "right": "Did you go to school?",
          "whyAr": "بعد did الفعل بيرجع لصورته الأساسية go مش went.",
          "wrong": "Did you went to school?"
        },
        {
          "right": "Where did you go yesterday?",
          "whyAr": "سؤال الماضي محتاج did قبل الفاعل.",
          "wrong": "Where you went yesterday?"
        },
        {
          "right": "Was she at home?",
          "whyAr": "مع was مش بنستخدم did، بنقدم was على طول.",
          "wrong": "Did she was at home?"
        }
      ],
      "order": 20,
      "title": "Past simple questions: did",
      "titleAr": "أسئلة الماضي البسيط بـ did",
      "whenAr": "استخدم Did في أسئلة الماضي مع كل الفاعلين، سواء مفرد أو جمع. ومتحطش الفعل في الماضي بعد did عشان did نفسها شايلة معنى الماضي. ولو السؤال عن was أو were، متستخدمش did خالص واسأل بـ Was أو Were على طول."
    },
    {
      "examples": [
        {
          "ar": "أنا هزور عيلتي بكره.",
          "en": "I'm going to visit my family tomorrow."
        },
        {
          "ar": "هي هتدرس طب.",
          "en": "She is going to study medicine."
        },
        {
          "ar": "بص على السما! الدنيا هتمطر.",
          "en": "Look at the sky! It's going to rain."
        },
        {
          "ar": "إحنا مش هنسافر الصيف ده.",
          "en": "We aren't going to travel this summer."
        },
        {
          "ar": "إنت هتيجي بيتي النهاردة بالليل؟",
          "en": "Are you going to come to my house tonight?"
        },
        {
          "ar": "هما هيلعبوا كورة بعد المدرسة.",
          "en": "They are going to play football after school."
        }
      ],
      "explanationAr": "بنستخدم going to لما بنتكلم عن خطة قررناها خلاص للمستقبل، زي I'm going to visit my friend tomorrow. التركيب هو am أو is أو are + going to + الفعل في صورته الأساسية. وكمان بنستخدمها لما بنتوقع حاجة هتحصل عشان شايفين دليل قدامنا دلوقتي، زي Look at the clouds! It's going to rain. النفي بيبقى isn't going to أو aren't going to، زي She isn't going to come today. والسؤال بنقدم فيه am أو is أو are، زي Are you going to study tonight?",
      "form": [
        {
          "ar": "خطة مستقبلية مع I",
          "en": "I am going to + base verb + ..."
        },
        {
          "ar": "خطة أو توقع مع المفرد",
          "en": "He / She / It is going to + base verb + ..."
        },
        {
          "ar": "خطة مستقبلية مع الجمع ومع you",
          "en": "You / We / They are going to + base verb + ..."
        },
        {
          "ar": "نفي going to",
          "en": "Subject + isn't / aren't going to + base verb + ..."
        },
        {
          "ar": "سؤال عن خطة مستقبلية",
          "en": "Are you going to + base verb + ...?"
        }
      ],
      "id": "going-to",
      "level": "A1",
      "mistakes": [
        {
          "right": "I am going to visit my friend.",
          "whyAr": "لازم نحط am أو is أو are قبل going to.",
          "wrong": "I going to visit my friend."
        },
        {
          "right": "She is going to go home.",
          "whyAr": "بعد going to الفعل بييجي في صورته الأساسية من غير s.",
          "wrong": "She is going to goes home."
        },
        {
          "right": "Are you going to study tonight?",
          "whyAr": "بعد going to بنحط الفعل الأساسي مش صورة الـ ing.",
          "wrong": "Are you going to studying tonight?"
        }
      ],
      "order": 21,
      "title": "Going to: plans and predictions",
      "titleAr": "المستقبل القريب بـ going to: خطط وتوقعات",
      "whenAr": "استخدم going to للخطط اللي ناوي تعملها فعلًا وللتوقعات اللي ليها دليل واضح دلوقتي. ومتحطش الفعل في صورة ing بعد going to، يعني قول going to go مش going to going. ومتساش فعل to be قبل going to عشان الجملة تبقى كاملة."
    },
    {
      "examples": [
        {
          "ar": "أنا عايز كوباية شاي لو سمحت.",
          "en": "I'd like a cup of tea, please."
        },
        {
          "ar": "تحب تاكل شوية كيك؟",
          "en": "Would you like some cake?"
        },
        {
          "ar": "هي نفسها تزور لندن.",
          "en": "She would like to visit London."
        },
        {
          "ar": "أنا عايز أروح البيت دلوقتي.",
          "en": "I want to go home now."
        },
        {
          "ar": "هو عايز يلعب كورة.",
          "en": "He wants to play football."
        },
        {
          "ar": "تحب تيجي معانا؟",
          "en": "Would you like to come with us?"
        }
      ],
      "explanationAr": "بنستخدم would like لما بنطلب حاجة أو بنعبر عن رغبة بطريقة مهذبة، زي I would like some tea, please. وغالبًا بنختصرها لـ I'd like في الكلام العادي. بعد would like ممكن ييجي اسم على طول، زي I'd like a sandwich، أو فعل قبله to، زي I'd like to go home. أما want to فمعناها عايز وبتيجي في الكلام العادي المباشر، زي I want to sleep. والسؤال المهذب للعرض هو Would you like ...? زي Would you like some coffee?",
      "form": [
        {
          "ar": "طلب مهذب لحاجة",
          "en": "I would like / I'd like + noun."
        },
        {
          "ar": "رغبة مهذبة في عمل حاجة",
          "en": "I would like / I'd like to + base verb."
        },
        {
          "ar": "عرض أو سؤال مهذب عن الرغبة",
          "en": "Would you like + noun / to + base verb?"
        },
        {
          "ar": "رغبة مباشرة في الكلام العادي",
          "en": "I want to + base verb."
        },
        {
          "ar": "مع he و she بنزود s على want",
          "en": "He / She wants to + base verb."
        }
      ],
      "id": "would-like",
      "level": "A1",
      "mistakes": [
        {
          "right": "I would like to go home.",
          "whyAr": "لما بييجي فعل بعد would like لازم نحط to قبله.",
          "wrong": "I would like go home."
        },
        {
          "right": "I want to go home.",
          "whyAr": "بعد want لازم to قبل الفعل.",
          "wrong": "I want go home."
        },
        {
          "right": "She wants to sleep.",
          "whyAr": "مع she في المضارع بنزود s على want فتبقى wants.",
          "wrong": "She want to sleep."
        }
      ],
      "order": 22,
      "title": "Would like and want to",
      "titleAr": "التعبير عن الرغبة: would like و want to",
      "whenAr": "استخدم would like في المطاعم والمحلات ولما بتطلب حاجة بأدب أو بتعرض حاجة على حد. واستخدم want to مع صحابك وعيلتك في الكلام العادي. ومتحطش فعل على طول بعد would like من غير to، يعني قول I'd like to go مش I'd like go."
    },
    {
      "examples": [
        {
          "ar": "القاهرة أكبر من البلد بتاعتي.",
          "en": "Cairo is bigger than my town."
        },
        {
          "ar": "أخويا أطول مني.",
          "en": "My brother is taller than me."
        },
        {
          "ar": "الكتاب ده مشوق أكتر من ده.",
          "en": "This book is more interesting than that one."
        },
        {
          "ar": "الإنجليزي أسهل مما كنت فاكر.",
          "en": "English is easier than I thought."
        },
        {
          "ar": "النهاردة حر أكتر من امبارح.",
          "en": "Today is hotter than yesterday."
        },
        {
          "ar": "هي أحسن مني في الكورة.",
          "en": "She is better at football than me."
        }
      ],
      "explanationAr": "بنستخدم صيغة المقارنة لما بنقارن بين حاجتين أو شخصين، زي Cairo is bigger than my town. الصفات القصيرة بنزود لها er، زي tall بتبقى taller و fast بتبقى faster. لو الصفة آخرها e بنزود r بس، زي nice بتبقى nicer، ولو آخرها حرف ساكن قبله حرف متحرك واحد بنضاعف الحرف الأخير، زي big بتبقى bigger. الصفات الطويلة بنحط قبلها more، زي more interesting و more beautiful. وبعد صيغة المقارنة غالبًا بنستخدم than بمعنى من، وفي كلمات شاذة زي good بتبقى better و bad بتبقى worse.",
      "form": [
        {
          "ar": "صفة قصيرة بنزود لها er وبعدها than",
          "en": "short adjective + -er + than"
        },
        {
          "ar": "صفة طويلة بنحط قبلها more وبعدها than",
          "en": "more + long adjective + than"
        },
        {
          "ar": "تضعيف الحرف الأخير أو قلب الـ y لـ i",
          "en": "big → bigger / happy → happier"
        },
        {
          "ar": "صفات شاذة في المقارنة بتتحفظ",
          "en": "good → better / bad → worse"
        },
        {
          "ar": "تركيب جملة المقارنة الكاملة",
          "en": "Subject + be + comparative + than + ..."
        }
      ],
      "id": "comparatives",
      "level": "A1",
      "mistakes": [
        {
          "right": "He is taller than me.",
          "whyAr": "مينفعش نجمع بين more و er، واحدة بس تكفي.",
          "wrong": "He is more taller than me."
        },
        {
          "right": "This car is more expensive than that car.",
          "whyAr": "الصفة الطويلة expensive بنحط قبلها more مش بنزود er.",
          "wrong": "This car is expensiver than that car."
        },
        {
          "right": "She is better than me at English.",
          "whyAr": "كلمة good شاذة ومقارنتها better مش gooder.",
          "wrong": "She is gooder than me at English."
        }
      ],
      "order": 23,
      "title": "Comparatives: bigger, more interesting",
      "titleAr": "المقارنة بين اتنين: bigger و more interesting",
      "whenAr": "استخدم المقارنة لما بتقارن بين اتنين بس، ومتستخدمهاش مع أكتر من اتنين. ومتجمعش بين more و er في نفس الكلمة، يعني قول bigger بس مش more bigger. وخلي بالك من الكلمات الشاذة زي better عشان دي بتتحفظ."
    },
    {
      "examples": [
        {
          "ar": "القاهرة هي أكبر مدينة في مصر.",
          "en": "Cairo is the biggest city in Egypt."
        },
        {
          "ar": "هو أطول ولد في الفصل.",
          "en": "He is the tallest boy in the class."
        },
        {
          "ar": "ده أكتر كتاب مشوق عندي.",
          "en": "This is the most interesting book I have."
        },
        {
          "ar": "النهاردة هو أحر يوم في السنة.",
          "en": "Today is the hottest day of the year."
        },
        {
          "ar": "هي أحسن طالبة في مدرستنا.",
          "en": "She is the best student in our school."
        },
        {
          "ar": "ده كان أسعد يوم في حياتي.",
          "en": "That was the happiest day of my life."
        }
      ],
      "explanationAr": "بنستخدم صيغة التفضيل لما بنقول إن حاجة هي الأكتر أو الأحسن في مجموعة كلها، زي Cairo is the biggest city in Egypt. الصفات القصيرة بنحط قبلها the وبنزود لها est، زي tall بتبقى the tallest و big بتبقى the biggest. الصفات الطويلة بنحط قبلها the most، زي the most interesting و the most beautiful. ولو الصفة آخرها y وقبلها حرف ساكن بنقلب الـ y لـ i، زي happy بتبقى the happiest. وفي كلمات شاذة مهمة زي good بتبقى the best و bad بتبقى the worst.",
      "form": [
        {
          "ar": "صفة قصيرة مع the و est",
          "en": "the + short adjective + -est"
        },
        {
          "ar": "صفة طويلة مع the most",
          "en": "the most + long adjective"
        },
        {
          "ar": "تضعيف الحرف الأخير أو قلب الـ y لـ i",
          "en": "big → the biggest / happy → the happiest"
        },
        {
          "ar": "صفات شاذة في التفضيل بتتحفظ",
          "en": "good → the best / bad → the worst"
        },
        {
          "ar": "تركيب جملة التفضيل مع المجموعة",
          "en": "Subject + be + the superlative + in / of + ..."
        }
      ],
      "id": "superlatives",
      "level": "A1",
      "mistakes": [
        {
          "right": "He is the tallest boy in the class.",
          "whyAr": "قبل صيغة التفضيل لازم نحط the.",
          "wrong": "He is tallest boy in the class."
        },
        {
          "right": "This is the biggest city.",
          "whyAr": "مينفعش نجمع بين most و est في نفس الكلمة.",
          "wrong": "This is the most biggest city."
        },
        {
          "right": "She is the best student.",
          "whyAr": "كلمة good شاذة وتفضيلها the best مش the goodest.",
          "wrong": "She is the goodest student."
        }
      ],
      "order": 24,
      "title": "Superlatives: the biggest",
      "titleAr": "صيغة التفضيل: the biggest",
      "whenAr": "استخدم التفضيل لما بتقارن حاجة بمجموعة كلها، مش باتنين بس. ومتساش the قبل صيغة التفضيل عشان دي أساسية. ومتجمعش بين most و est في نفس الكلمة، يعني قول the biggest بس."
    },
    {
      "examples": [
        {
          "ar": "أنا أعرفه كويس أوي.",
          "en": "I know him very well."
        },
        {
          "ar": "هي بتساعدني في الواجب بتاعي.",
          "en": "She helps me with my homework."
        },
        {
          "ar": "إحنا شفناهم في الجنينة امبارح.",
          "en": "We saw them at the park yesterday."
        },
        {
          "ar": "اديه لها لو سمحت.",
          "en": "Please give it to her."
        },
        {
          "ar": "تعالى معانا السينما.",
          "en": "Come with us to the cinema."
        },
        {
          "ar": "أنا بحب الأغنية دي، بسمعها كل يوم.",
          "en": "I like this song. I listen to it every day."
        }
      ],
      "explanationAr": "ضمائر الفاعل زي I و he و she بتيجي في أول الجملة قبل الفعل، زي I love her. أما ضمائر المفعول به فبتيجي بعد الفعل أو بعد حرف جر، وهي me و you و him و her و it و us و them. يعني بنقول I know him مش I know he، وبنقول She helps me مش She helps I. خلي بالك إن her ممكن تبقى ضمير مفعول بمعنى ها، زي I saw her yesterday. وكمان بعد حروف الجر زي with و for و to بنستخدم ضمير المفعول، زي Come with us و This gift is for her.",
      "form": [
        {
          "ar": "تحويل ضمير الفاعل لضمير مفعول",
          "en": "I → me / you → you / he → him"
        },
        {
          "ar": "باقي ضمائر المفعول به",
          "en": "she → her / it → it / we → us / they → them"
        },
        {
          "ar": "ضمير المفعول بييجي بعد الفعل",
          "en": "Subject + verb + object pronoun."
        },
        {
          "ar": "بعد حرف الجر بنستخدم ضمير المفعول",
          "en": "with / for / to + object pronoun"
        },
        {
          "ar": "الفاعل قبل الفعل والمفعول بعده",
          "en": "I love her. / She loves me."
        }
      ],
      "id": "object-pronouns",
      "level": "A1",
      "mistakes": [
        {
          "right": "I know him.",
          "whyAr": "بعد الفعل بنستخدم ضمير المفعول him مش ضمير الفاعل he.",
          "wrong": "I know he."
        },
        {
          "right": "She helps me.",
          "whyAr": "المفعول به بتاع I هو me.",
          "wrong": "She helps I."
        },
        {
          "right": "Come with us.",
          "whyAr": "بعد حرف الجر with بنستخدم us مش we.",
          "wrong": "Come with we."
        }
      ],
      "order": 25,
      "title": "Object pronouns: me, him, her, us, them",
      "titleAr": "ضمائر المفعول به: me و him و her و us و them",
      "whenAr": "استخدم ضمير المفعول لما الضمير بيقع عليه الفعل أو بييجي بعد حرف جر. ومتستخدمش I أو he بعد الفعل عشان دول ضمائر فاعل بس. ولو عايز تتأكد اسأل نفسك مين اللي عمل الفعل ومين اللي استقبله."
    },
    {
      "examples": [
        {
          "ar": "أنا بحب الكورة والتنس.",
          "en": "I like football and tennis."
        },
        {
          "ar": "هي صغيرة، بس قوية أوي.",
          "en": "She is small, but she is very strong."
        },
        {
          "ar": "قعدت في البيت عشان كنت تعبان.",
          "en": "I stayed at home because I was tired."
        },
        {
          "ar": "الدنيا كانت بتمطر، فخدنا تاكسي.",
          "en": "It was raining, so we took a taxi."
        },
        {
          "ar": "إنت عايز شاي ولا قهوة؟",
          "en": "Do you want tea or coffee?"
        },
        {
          "ar": "هو ذاكر جامد، فنجح في الامتحان.",
          "en": "He studied hard, so he passed the exam."
        }
      ],
      "explanationAr": "أدوات الربط بتساعدك تربط جملتين أو فكرتين ببعض وتخلي كلامك طبيعي أكتر. بنستخدم and عشان نضيف معلومة، زي I like tea and coffee. وبنستخدم but عشان نبين عكس أو مفاجأة، زي I'm tired, but I'm happy. كلمة because معناها عشان وبتقول السبب، زي I stayed at home because I was sick. وكلمة so معناها فـ أو عشان كده وبتقول النتيجة، زي I was sick, so I stayed at home. أما or فمعناها أو وبنستخدمها في الاختيار، زي Do you want tea or coffee?",
      "form": [
        {
          "ar": "and بتضيف معلومة أو بتربط حاجتين",
          "en": "Sentence + and + sentence / word."
        },
        {
          "ar": "but بتبين عكس أو اختلاف",
          "en": "Sentence, but + sentence."
        },
        {
          "ar": "because بتقول السبب ومعناها عشان",
          "en": "Sentence + because + reason."
        },
        {
          "ar": "so بتقول النتيجة ومعناها عشان كده",
          "en": "Sentence, so + result."
        },
        {
          "ar": "or للاختيار ومعناها أو",
          "en": "word / sentence + or + word / sentence?"
        }
      ],
      "id": "conjunctions",
      "level": "A1",
      "mistakes": [
        {
          "right": "I stayed at home because I was sick.",
          "whyAr": "مينفعش نستخدم because و so مع بعض في نفس الجملة.",
          "wrong": "Because I was sick, so I stayed at home."
        },
        {
          "right": "I like tea and coffee.",
          "whyAr": "لما بنضيف حاجة بنستخدم and، و but للعكس بس.",
          "wrong": "I like tea but coffee."
        },
        {
          "right": "I was hungry, so I ate a sandwich.",
          "whyAr": "أكل الساندويتش هو النتيجة مش السبب، فبنستخدم so.",
          "wrong": "I was hungry because I ate a sandwich."
        }
      ],
      "order": 26,
      "title": "And, but, because, so, or",
      "titleAr": "أدوات الربط: and و but و because و so و or",
      "whenAr": "استخدم because لما بتقول السبب، و so لما بتقول النتيجة اللي حصلت بسبب السبب ده. واستخدم but لما الفكرة التانية عكس الأولى أو مختلفة عنها. ومتستخدمش because و so في نفس الجملة مع بعض عشان واحدة منهم تكفي."
    },
    {
      "examples": [
        {
          "ar": "اسمك إيه؟",
          "en": "What is your name?"
        },
        {
          "ar": "إنت ساكن فين؟",
          "en": "Where do you live?"
        },
        {
          "ar": "الدرس بيبدأ إمتى؟",
          "en": "When does the lesson start?"
        },
        {
          "ar": "إنت اتأخرت ليه النهاردة؟",
          "en": "Why are you late today?"
        },
        {
          "ar": "إنت بتروح المدرسة إزاي؟",
          "en": "How do you go to school?"
        },
        {
          "ar": "أخوك عنده كام سنة؟",
          "en": "How old is your brother?"
        }
      ],
      "explanationAr": "كلمات السؤال بتساعدك تسأل عن معلومة معينة مش بس أيوه أو لأ. بنستخدم what عشان نسأل عن حاجة أو فعل، زي What is your name? و What do you do? وبنستخدم where للمكان، زي Where do you live?، و when للوقت، زي When is your birthday? كلمة why معناها ليه وبنسأل بيها عن السبب، وإجابتها غالبًا بتبدأ بـ because. وكلمة how معناها إزاي أو عامل إيه، زي How are you? و How do you go to school?، وممكن تيجي مع صفة زي How old are you?",
      "form": [
        {
          "ar": "what للسؤال عن حاجة أو فعل",
          "en": "What + be / do / does + subject + ...?"
        },
        {
          "ar": "where للسؤال عن المكان",
          "en": "Where + do / does / did + subject + verb + ...?"
        },
        {
          "ar": "when للسؤال عن الوقت",
          "en": "When + be / do / does + subject + ...?"
        },
        {
          "ar": "why للسؤال عن السبب وإجابتها because",
          "en": "Why + do / does / did + subject + verb + ...? — Because ..."
        },
        {
          "ar": "how للطريقة أو الحال، ومع صفة للسؤال عن مقدار",
          "en": "How + be / do + subject + ...? / How old / much / many ...?"
        }
      ],
      "id": "question-words",
      "level": "A1",
      "mistakes": [
        {
          "right": "Where do you live?",
          "whyAr": "بعد كلمة السؤال لازم فعل مساعد زي do قبل الفاعل.",
          "wrong": "Where you live?"
        },
        {
          "right": "What is your name?",
          "whyAr": "في السؤال بنقدم is قبل الفاعل.",
          "wrong": "What your name is?"
        },
        {
          "right": "Why are you late?",
          "whyAr": "كلمة late صفة، فبنستخدم are مش do.",
          "wrong": "Why do you late?"
        }
      ],
      "order": 27,
      "title": "Question words: what, where, when, why, how",
      "titleAr": "كلمات السؤال: what و where و when و why و how",
      "whenAr": "حط كلمة السؤال في أول الجملة وبعدها الفعل المساعد وبعدها الفاعل وبعدها الفعل الأساسي. ومتساش الفعل المساعد زي do أو does أو did بعد كلمة السؤال لما يكون لازم. واختار كلمة السؤال على حسب المعلومة اللي عايزها، مكان ولا وقت ولا سبب ولا طريقة."
    }
  ]
};

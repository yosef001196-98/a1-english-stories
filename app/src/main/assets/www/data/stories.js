/* A1 English Stories — STORIES data file.
 *
 * 50 adult stories spanning levels A1 to B1, everyday vocabulary.
 * To add a story: copy one object inside "stories" and change the values.
 * Stories appear in the order written. No code change is needed.
 * The value after "=" is plain JSON.
 *
 *   id, number, level ("A1", "A1+", "A2", "B1"), title, titleAr, icon,
 *   summaryAr, minutes, grammarIds (ids from grammar.js),
 *   sentences[] { en, ar }, keyWords[] { en, ar },
 *   question { q, qAr, options[], answer }
 */
window.A1_STORIES = {
  "meta": {
    "title": "Stories",
    "titleAr": "القصص",
    "note": "50 adult stories, levels A1 to B1."
  },
  "stories": [
    {
      "id": "my-first-week-at-work",
      "number": 1,
      "level": "A1",
      "title": "My First Week at Work",
      "titleAr": "أول أسبوع ليا في الشغل",
      "icon": "💼",
      "summaryAr": "سارة بتبدأ شغل جديد وبتتعرف على زمايلها وروتينها اليومي.",
      "minutes": 6,
      "grammarIds": [
        "present-simple",
        "to-be",
        "can-could"
      ],
      "sentences": [
        {
          "en": "My name is Sara and I am twenty-eight years old and I live in Cairo with my husband.",
          "ar": "اسمي سارة وعندي تمانية وعشرين سنة وعايشة في القاهرة مع جوزي."
        },
        {
          "en": "This week is very important for me because I start a new job in a big office.",
          "ar": "الأسبوع ده مهم أوي ليا عشان ببدأ شغل جديد في مكتب كبير."
        },
        {
          "en": "On Monday morning I wake up early and I drink a cup of tea in the kitchen.",
          "ar": "يوم الاتنين الصبح بصحى بدري وبشرب كوباية شاي في المطبخ."
        },
        {
          "en": "My husband Karim makes breakfast for us and he wishes me a good first day at work.",
          "ar": "جوزي كريم بيعملنا فطار وبيتمنى لي أول يوم كويس في الشغل."
        },
        {
          "en": "I wear a blue shirt and black trousers and I take my bag and my keys.",
          "ar": "بلبس قميص أزرق وبنطلون أسود وباخد شنطتي ومفاتيحي."
        },
        {
          "en": "The office is near our home so I walk there in about fifteen minutes every morning.",
          "ar": "المكتب قريب من بيتنا فبمشي له في حوالي خمستاشر دقيقة كل صبح."
        },
        {
          "en": "At the door a kind woman smiles and she shows me my new desk and chair.",
          "ar": "عند الباب ست لطيفة بتبتسم وبتوريني مكتبي وكرسيّ الجديد."
        },
        {
          "en": "Her name is Mona and she works in the same team with me every day here.",
          "ar": "اسمها منى وهي بتشتغل في نفس الفريق معايا كل يوم هنا."
        },
        {
          "en": "There is a computer on my desk and there are some papers and a small notebook.",
          "ar": "في كمبيوتر على مكتبي وفي شوية ورق ونوتة صغيرة."
        },
        {
          "en": "My manager is Mr Adel and he is friendly but he is also very busy today.",
          "ar": "مديري هو أستاذ عادل وهو ودود بس هو مشغول أوي النهاردة كمان."
        },
        {
          "en": "He explains my work slowly and he asks me simple questions about my old job there.",
          "ar": "هو بيشرح لي شغلي على مهله وبيسألني أسئلة بسيطة عن شغلي القديم هناك."
        },
        {
          "en": "I can use a computer well and I can speak English and a little French too.",
          "ar": "أنا بعرف أستخدم الكمبيوتر كويس وبعرف أتكلم إنجليزي وفرنساوي شوية كمان."
        },
        {
          "en": "At eleven o'clock we drink coffee together and I meet two other people from the team.",
          "ar": "الساعة حداشر بنشرب قهوة مع بعض وبقابل اتنين تانيين من الفريق."
        },
        {
          "en": "Omar is funny and he tells short stories about his family and his small children at home.",
          "ar": "عمر دمه خفيف وبيحكي حكايات قصيرة عن عيلته وولاده الصغيرين في البيت."
        },
        {
          "en": "Laila is quiet and careful and she always writes clear notes in her small black notebook.",
          "ar": "ليلى هادية ودقيقة ودايمًا بتكتب ملاحظات واضحة في النوتة السودا الصغيرة بتاعتها."
        },
        {
          "en": "In the afternoon I read many emails and I write answers with help from Mona today.",
          "ar": "بعد الضهر بقرا إيميلات كتير وبكتب ردود بمساعدة من منى النهاردة."
        },
        {
          "en": "The work is not easy at first but I understand more things every hour here now.",
          "ar": "الشغل مش سهل في الأول بس بفهم حاجات أكتر كل ساعة هنا دلوقتي."
        },
        {
          "en": "At five o'clock I finish work and I walk home under the warm evening sun slowly.",
          "ar": "الساعة خمسة بخلص شغل وبمشي للبيت على مهلي تحت شمس آخر النهار الدافية."
        },
        {
          "en": "Karim asks me about my day and I tell him everything at the dinner table tonight.",
          "ar": "كريم بيسألني عن يومي وبحكي له كل حاجة على ترابيزة العشا الليلة."
        },
        {
          "en": "On Tuesday I arrive early and I open my computer before the other people come in.",
          "ar": "يوم التلات بوصل بدري وبفتح الكمبيوتر بتاعي قبل ما الناس التانية تيجي."
        },
        {
          "en": "I make a list for the day and I put the important jobs at the top.",
          "ar": "بعمل ليستة لليوم وبحط الشغل المهم في الأول."
        },
        {
          "en": "Mona teaches me a new program and I practise it many times in the morning today.",
          "ar": "منى بتعلمني برنامج جديد وبتدرب عليه مرات كتير الصبح النهاردة."
        },
        {
          "en": "Sometimes I make small mistakes but Mona is patient and she helps me fix them quickly.",
          "ar": "أحيانًا بعمل غلطات صغيرة بس منى صبورة وبتساعدني أصلحها بسرعة."
        },
        {
          "en": "At lunch we eat sandwiches in a small room and we talk about our families together.",
          "ar": "في الغدا بناكل ساندويتشات في أوضة صغيرة وبنتكلم عن عيلاتنا مع بعض."
        },
        {
          "en": "Omar has a baby girl and Laila has two sons in primary school this year now.",
          "ar": "عمر عنده بنت بيبي وليلى عندها ولدين في المدرسة الابتدائية السنة دي دلوقتي."
        },
        {
          "en": "On Wednesday we have a meeting and my manager asks for my ideas about our customers.",
          "ar": "يوم الأربع عندنا اجتماع ومديري بيطلب أفكاري عن العملا بتوعنا."
        },
        {
          "en": "I speak slowly in the meeting but my ideas are clear and people listen very well.",
          "ar": "بتكلم على مهلي في الاجتماع بس أفكاري واضحة والناس بتسمع كويس أوي."
        },
        {
          "en": "After the meeting Mr Adel says my work is good and he smiles at me warmly.",
          "ar": "بعد الاجتماع أستاذ عادل بيقول شغلي كويس وبيبتسم لي بحرارة."
        },
        {
          "en": "I feel proud and happy because I can do this job and help my team well.",
          "ar": "بحس بالفخر والسعادة عشان أقدر أعمل الشغل ده وأساعد فريقي كويس."
        },
        {
          "en": "On Thursday the office is very busy and the phone rings all day long here today.",
          "ar": "يوم الخميس المكتب مشغول أوي والتليفون بيرن طول اليوم هنا النهاردة."
        },
        {
          "en": "I answer calls from customers and I write their names and numbers very carefully every time.",
          "ar": "برد على مكالمات من العملا وبكتب أساميهم وأرقامهم بحرص شديد كل مرة."
        },
        {
          "en": "Some customers are angry but I stay calm and I speak in a kind quiet voice.",
          "ar": "بعض العملا بيكونوا متعصبين بس بفضل هادية وبتكلم بصوت لطيف وهادي."
        },
        {
          "en": "In the evening I am tired but I cook a simple dinner with Karim together tonight.",
          "ar": "بالليل بكون تعبانة بس بطبخ عشا بسيط مع كريم مع بعض الليلة."
        },
        {
          "en": "We eat rice and chicken and we watch the news on television for an hour together.",
          "ar": "بناكل رز وفراخ وبنتفرج على الأخبار في التلفزيون لمدة ساعة مع بعض."
        },
        {
          "en": "On Friday I finish my first week and I clean my desk before I leave work.",
          "ar": "يوم الجمعة بخلص أول أسبوع ليا وبنضف مكتبي قبل ما أمشي من الشغل."
        },
        {
          "en": "Mona gives me a small plant for my desk and she says welcome to us here.",
          "ar": "منى بتديني نبتة صغيرة لمكتبي وبتقولي أهلًا بيكي معانا هنا."
        },
        {
          "en": "Now I know my team and my work and I feel at home in this office.",
          "ar": "دلوقتي أعرف فريقي وشغلي وبحس إني في بيتي في المكتب ده."
        },
        {
          "en": "Next week I want to learn more things and I want to help new people too.",
          "ar": "الأسبوع الجاي عايزة أتعلم حاجات أكتر وعايزة أساعد الناس الجداد كمان."
        }
      ],
      "keyWords": [
        {
          "en": "office",
          "ar": "مكتب"
        },
        {
          "en": "manager",
          "ar": "مدير"
        },
        {
          "en": "team",
          "ar": "فريق"
        },
        {
          "en": "desk",
          "ar": "ترابيزة شغل"
        },
        {
          "en": "customer",
          "ar": "عميل"
        },
        {
          "en": "meeting",
          "ar": "اجتماع"
        },
        {
          "en": "busy",
          "ar": "مشغول"
        },
        {
          "en": "proud",
          "ar": "فخور"
        }
      ],
      "question": {
        "q": "Where does Sara work now?",
        "qAr": "سارة بتشتغل فين دلوقتي؟",
        "options": [
          "In a big office",
          "In a school",
          "In a hospital"
        ],
        "answer": 0
      }
    },
    {
      "id": "a-small-flat-in-the-city",
      "number": 2,
      "level": "A1",
      "title": "A Small Flat in the City",
      "titleAr": "شقة صغيرة في المدينة",
      "icon": "🏠",
      "summaryAr": "عمر ومراته عايشين في شقة صغيرة وبيجهزوها على قد إمكانياتهم.",
      "minutes": 5,
      "grammarIds": [
        "there-is-are",
        "prepositions",
        "have-got"
      ],
      "sentences": [
        {
          "en": "Omar and his wife Hana live in a small flat in a busy part of the city.",
          "ar": "عمر ومراته هنا عايشين في شقة صغيرة في حتة زحمة من المدينة."
        },
        {
          "en": "The flat is on the third floor and there is no lift in the old building here.",
          "ar": "الشقة في الدور التالت ومافيش أسانسير في العمارة القديمة هنا."
        },
        {
          "en": "Every day they walk up the stairs with their bags and sometimes with heavy shopping bags.",
          "ar": "كل يوم بيطلعوا السلم بشنطهم وأحيانًا بشنط مشتريات تقيلة."
        },
        {
          "en": "There are two rooms in the flat and there is a small kitchen and a bathroom.",
          "ar": "في أوضتين في الشقة وفي مطبخ صغير وحمام."
        },
        {
          "en": "The living room has a grey sofa and a wooden table near the big window there.",
          "ar": "أوضة المعيشة فيها كنبة رصاصي وترابيزة خشب جنب الشباك الكبير هناك."
        },
        {
          "en": "In the morning light comes into the room and the plants on the window grow well.",
          "ar": "الصبح النور بيدخل الأوضة والنباتات اللي على الشباك بتكبر كويس."
        },
        {
          "en": "Their bedroom is small but it has a comfortable bed and a white cupboard for clothes.",
          "ar": "أوضة نومهم صغيرة بس فيها سرير مريح ودولاب أبيض للهدوم."
        },
        {
          "en": "Hana puts her books on a shelf above the bed and Omar puts his shoes below it.",
          "ar": "هنا بتحط كتبها على رف فوق السرير وعمر بيحط جزمته تحته."
        },
        {
          "en": "The kitchen is very small so only one person can cook there at a time today.",
          "ar": "المطبخ صغير أوي فشخص واحد بس يقدر يطبخ هناك في المرة النهاردة."
        },
        {
          "en": "There is a fridge next to the door and a cooker under a small window there.",
          "ar": "في تلاجة جنب الباب وبوتاجاز تحت شباك صغير هناك."
        },
        {
          "en": "They have four plates and four cups and some pots for rice and soup at home.",
          "ar": "عندهم أربع أطباق وأربع كوبايات وشوية حلل للرز والشوربة في البيت."
        },
        {
          "en": "Every evening Hana cooks dinner and Omar washes the dishes after they eat together at home.",
          "ar": "كل ليلة هنا بتطبخ العشا وعمر بيغسل الأطباق بعد ما ياكلوا مع بعض في البيت."
        },
        {
          "en": "The bathroom has a shower and a mirror and there is always hot water in winter.",
          "ar": "الحمام فيه دش ومراية ودايمًا في مية سخنة في الشتا."
        },
        {
          "en": "Their neighbours are friendly and an old woman downstairs often gives them fresh bread in the morning.",
          "ar": "جيرانهم ودودين وست كبيرة تحت بتديلهم عيش طازة كتير الصبح."
        },
        {
          "en": "The street outside is noisy in the day but it is quiet after ten at night.",
          "ar": "الشارع بره دوشة بالنهار بس بيكون هادي بعد عشرة بالليل."
        },
        {
          "en": "There is a market at the end of the street and a bakery near the corner.",
          "ar": "في سوق في آخر الشارع ومخبز قريب من الناصية."
        },
        {
          "en": "Omar works in a shop near home and Hana teaches children at a school nearby here.",
          "ar": "عمر بيشتغل في محل قريب من البيت وهنا بتدرّس لعيال في مدرسة قريبة هنا."
        },
        {
          "en": "They do not have a car because the bus stop is only two minutes away now.",
          "ar": "معندهمش عربية عشان موقف الأتوبيس على بعد دقيقتين بس دلوقتي."
        },
        {
          "en": "On Saturday they clean the flat together and they open all the windows for fresh air.",
          "ar": "يوم السبت بينضفوا الشقة مع بعض وبيفتحوا كل الشبابيك عشان الهوا النضيف."
        },
        {
          "en": "Hana washes the floors and Omar cleans the kitchen and takes out the rubbish bags outside.",
          "ar": "هنا بتمسح الأرضيات وعمر بينضف المطبخ وبيطلع أكياس الزبالة بره."
        },
        {
          "en": "After cleaning they drink tea on the small balcony and watch people in the street below.",
          "ar": "بعد التنضيف بيشربوا شاي في البلكونة الصغيرة وبيتفرجوا على الناس في الشارع تحت."
        },
        {
          "en": "The balcony has two chairs and many small plants in red and blue pots there too.",
          "ar": "البلكونة فيها كرسيين ونباتات صغيرة كتير في قصاري حمرا وزرقا هناك كمان."
        },
        {
          "en": "Sometimes their friends visit them and they sit in the living room and talk late together.",
          "ar": "أحيانًا صحابهم بيزوروهم وبيقعدوا في أوضة المعيشة وبيتكلموا لحد متأخر مع بعض."
        },
        {
          "en": "The flat is small for many guests but their friends always feel welcome and happy there.",
          "ar": "الشقة صغيرة على ضيوف كتير بس صحابهم دايمًا بيحسوا إنهم مرحب بيهم ومبسوطين هناك."
        },
        {
          "en": "Omar wants a bigger desk for his computer but there is no space for it now.",
          "ar": "عمر عايز مكتب أكبر للكمبيوتر بتاعه بس مافيش مكان ليه دلوقتي."
        },
        {
          "en": "Hana wants a new carpet for the living room because the old carpet is very thin.",
          "ar": "هنا عايزة سجادة جديدة لأوضة المعيشة عشان السجادة القديمة رفيعة أوي."
        },
        {
          "en": "They save a little money every month for things for their home and their future together.",
          "ar": "بيحوشوا فلوس قليلة كل شهر لحاجات لبيتهم ولمستقبلهم مع بعض."
        },
        {
          "en": "Rent in the city is expensive so they are careful with money every week of the month.",
          "ar": "الإيجار في المدينة غالي فهما حريصين على الفلوس كل أسبوع من الشهر."
        },
        {
          "en": "They buy food from the market and they cook at home most days of the week.",
          "ar": "بيشتروا أكل من السوق وبيطبخوا في البيت أغلب أيام الأسبوع."
        },
        {
          "en": "In winter the flat is cold in the morning but blankets and tea help them well.",
          "ar": "في الشتا الشقة بتكون ساقعة الصبح بس البطاطين والشاي بيساعدوهم كويس."
        },
        {
          "en": "In summer they use a fan in the bedroom and they drink cold water very often.",
          "ar": "في الصيف بيستخدموا مروحة في أوضة النوم وبيشربوا مية ساقعة كتير أوي."
        },
        {
          "en": "Hana puts photos of their families on the wall above the sofa in the living room.",
          "ar": "هنا بتحط صور عيلاتهم على الحيطة فوق الكنبة في أوضة المعيشة."
        },
        {
          "en": "One photo shows their wedding day and another photo shows Omar with his parents at home.",
          "ar": "صورة بتبين يوم فرحهم وصورة تانية بتبين عمر مع أهله في البيت."
        },
        {
          "en": "Every night before sleep they talk about their day and their plans for tomorrow morning together.",
          "ar": "كل ليلة قبل النوم بيتكلموا عن يومهم وخططهم لبكرة الصبح مع بعض."
        },
        {
          "en": "They dream of a bigger flat one day with a small room for a child there.",
          "ar": "بيحلموا بشقة أكبر في يوم من الأيام فيها أوضة صغيرة لطفل هناك."
        },
        {
          "en": "For now this small flat is their home and they love their life in it.",
          "ar": "دلوقتي الشقة الصغيرة دي هي بيتهم وبيحبوا حياتهم فيها."
        },
        {
          "en": "Home is not only walls and rooms but also love and time together every day.",
          "ar": "البيت مش بس حيطان وأوض لكن كمان حب ووقت مع بعض كل يوم."
        }
      ],
      "keyWords": [
        {
          "en": "flat",
          "ar": "شقة"
        },
        {
          "en": "floor",
          "ar": "دور"
        },
        {
          "en": "kitchen",
          "ar": "مطبخ"
        },
        {
          "en": "neighbour",
          "ar": "جار"
        },
        {
          "en": "balcony",
          "ar": "بلكونة"
        },
        {
          "en": "rent",
          "ar": "إيجار"
        },
        {
          "en": "stairs",
          "ar": "سلم"
        },
        {
          "en": "save money",
          "ar": "يحوش فلوس"
        }
      ],
      "question": {
        "q": "How many rooms are in the flat?",
        "qAr": "في كام أوضة في الشقة؟",
        "options": [
          "One room",
          "Two rooms",
          "Four rooms"
        ],
        "answer": 1
      }
    },
    {
      "id": "breakfast-with-my-family",
      "number": 3,
      "level": "A1",
      "title": "Breakfast with My Family",
      "titleAr": "الفطار مع عيلتي",
      "icon": "🍳",
      "summaryAr": "عيلة بتتجمع على الفطار يوم الجمعة وبيتكلموا عن أسبوعهم.",
      "minutes": 5,
      "grammarIds": [
        "present-simple",
        "frequency-adverbs",
        "countable-uncountable"
      ],
      "sentences": [
        {
          "en": "Every Friday morning my family eats breakfast together in my parents' house in our old street.",
          "ar": "كل يوم جمعة الصبح عيلتي بتفطر مع بعض في بيت أهلي في شارعنا القديم."
        },
        {
          "en": "I am thirty years old and I live near them with my wife and our daughter.",
          "ar": "عندي تلاتين سنة وعايش قريب منهم مع مراتي وبنتنا."
        },
        {
          "en": "My mother wakes up early and she starts cooking before we arrive at her house.",
          "ar": "أمي بتصحى بدري وبتبدأ تطبخ قبل ما نوصل بيتها."
        },
        {
          "en": "She makes beans with oil and lemon and she fries eggs in a big pan.",
          "ar": "هي بتعمل فول بالزيت والليمون وبتقلي بيض في طاسة كبيرة."
        },
        {
          "en": "My father buys fresh bread from the bakery and he brings cheese and olives too.",
          "ar": "أبويا بيشتري عيش طازة من المخبز وبيجيب جبنة وزيتون كمان."
        },
        {
          "en": "My sister Salma comes with her husband and their two sons every Friday morning here.",
          "ar": "أختي سلمى بتيجي مع جوزها وولديها كل يوم جمعة الصبح هنا."
        },
        {
          "en": "The house is full of noise and laughter when all the children play together inside.",
          "ar": "البيت بيكون مليان دوشة وضحك لما كل العيال بيلعبوا مع بعض جوه."
        },
        {
          "en": "My mother puts the food on a big table in the middle of the room.",
          "ar": "أمي بتحط الأكل على ترابيزة كبيرة في نص الأوضة."
        },
        {
          "en": "There is tea for the adults and milk and juice for the children to drink.",
          "ar": "في شاي للكبار ولبن وعصير للعيال عشان يشربوا."
        },
        {
          "en": "We sit together and we say thank you to my mother for the nice food.",
          "ar": "بنقعد مع بعض وبنقول شكرًا لأمي على الأكل الحلو."
        },
        {
          "en": "My father asks us about work and he listens to our stories with great interest.",
          "ar": "أبويا بيسألنا عن الشغل وبيسمع حكاياتنا باهتمام كبير."
        },
        {
          "en": "I tell him about my job in the factory and my plans for next month.",
          "ar": "بحكي له عن شغلي في المصنع وخططي للشهر الجاي."
        },
        {
          "en": "Salma works in a bank and she sometimes works late in the evening there too.",
          "ar": "سلمى بتشتغل في بنك وأحيانًا بتشتغل لحد متأخر بالليل هناك كمان."
        },
        {
          "en": "Her husband Ahmed drives a taxi and he knows every street in the city well.",
          "ar": "جوزها أحمد بيسوق تاكسي وبيعرف كل شارع في المدينة كويس."
        },
        {
          "en": "My wife Dina helps my mother in the kitchen and they talk and laugh together.",
          "ar": "مراتي دينا بتساعد أمي في المطبخ وبيتكلموا وبيضحكوا مع بعض."
        },
        {
          "en": "Our daughter Nour is five years old and she loves eggs and cheese very much.",
          "ar": "بنتنا نور عندها خمس سنين وبتحب البيض والجبنة أوي."
        },
        {
          "en": "She sits next to her grandmother and she asks many questions about everything she sees.",
          "ar": "هي بتقعد جنب جدتها وبتسأل أسئلة كتير عن كل حاجة بتشوفها."
        },
        {
          "en": "My mother answers her slowly and she gives her small pieces of warm bread.",
          "ar": "أمي بترد عليها على مهلها وبتديلها حتت صغيرة من العيش الدافي."
        },
        {
          "en": "We eat slowly because Friday is our day of rest from work and school.",
          "ar": "بناكل على مهلنا عشان الجمعة هي يوم راحتنا من الشغل والمدرسة."
        },
        {
          "en": "After breakfast my father makes tea with mint and he gives a cup to everyone.",
          "ar": "بعد الفطار أبويا بيعمل شاي بالنعناع وبيدي كوباية لكل واحد."
        },
        {
          "en": "We drink tea and we talk about the news and about our neighbours and friends.",
          "ar": "بنشرب شاي وبنتكلم عن الأخبار وعن جيراننا وصحابنا."
        },
        {
          "en": "Sometimes my uncle visits us and he brings fruit from his garden outside the city.",
          "ar": "أحيانًا عمي بيزورنا وبيجيب فاكهة من جنينته بره المدينة."
        },
        {
          "en": "The children play in the small garden and the adults watch them from the window.",
          "ar": "العيال بيلعبوا في الجنينة الصغيرة والكبار بيتفرجوا عليهم من الشباك."
        },
        {
          "en": "My mother always says family time is more important than money or work in life.",
          "ar": "أمي دايمًا بتقول وقت العيلة أهم من الفلوس أو الشغل في الحياة."
        },
        {
          "en": "I agree with her because these mornings give me energy for the whole week ahead.",
          "ar": "أنا موافقها عشان الصباحات دي بتديني طاقة للأسبوع كله اللي جاي."
        },
        {
          "en": "At noon we help my mother clean the kitchen and wash all the plates together.",
          "ar": "الضهر بنساعد أمي تنضف المطبخ ونغسل كل الأطباق مع بعض."
        },
        {
          "en": "My father rests on the sofa and he reads the newspaper for a short time.",
          "ar": "أبويا بيرتاح على الكنبة وبيقرا الجرنال لوقت قصير."
        },
        {
          "en": "Salma and Dina plan lunch for next Friday and they write a list of food.",
          "ar": "سلمى ودينا بيخططوا لغدا الجمعة الجاية وبيكتبوا ليستة أكل."
        },
        {
          "en": "Before we leave my mother gives us some food to take home with us today.",
          "ar": "قبل ما نمشي أمي بتدينا شوية أكل ناخده معانا البيت النهاردة."
        },
        {
          "en": "She never lets us leave her house with empty hands on a Friday morning ever.",
          "ar": "هي عمرها ما بتخلينا نمشي من بيتها وإيدينا فاضية يوم الجمعة الصبح أبدًا."
        },
        {
          "en": "On the way home Nour sleeps in the car and Dina smiles at me quietly.",
          "ar": "في طريق الرجوع للبيت نور بتنام في العربية ودينا بتبتسم لي بهدوء."
        },
        {
          "en": "I think about my parents and I feel grateful for their love and their time.",
          "ar": "بفكر في أهلي وبحس بالامتنان لحبهم ووقتهم."
        },
        {
          "en": "Life in the city is busy and fast but Friday breakfast keeps us close together always.",
          "ar": "الحياة في المدينة مشغولة وسريعة بس فطار الجمعة بيخلينا قريبين من بعض دايمًا."
        },
        {
          "en": "Next Friday I want to cook breakfast for my parents in our small flat instead.",
          "ar": "الجمعة الجاية عايز أطبخ فطار لأهلي في شقتنا الصغيرة بدل كده."
        },
        {
          "en": "My mother can rest that day and she can just sit and drink her tea.",
          "ar": "أمي تقدر ترتاح اليوم ده وتقدر تقعد بس وتشرب الشاي بتاعها."
        },
        {
          "en": "Family is a gift and I want my daughter to learn this from us.",
          "ar": "العيلة هدية وعايز بنتي تتعلم ده مننا."
        },
        {
          "en": "We always start and end our week with love around one big table together.",
          "ar": "دايمًا بنبدأ وبننهي أسبوعنا بحب حوالين ترابيزة واحدة كبيرة مع بعض."
        }
      ],
      "keyWords": [
        {
          "en": "breakfast",
          "ar": "فطار"
        },
        {
          "en": "beans",
          "ar": "فول"
        },
        {
          "en": "bakery",
          "ar": "مخبز"
        },
        {
          "en": "grandmother",
          "ar": "جدة"
        },
        {
          "en": "grateful",
          "ar": "ممتن"
        },
        {
          "en": "rest",
          "ar": "راحة / يرتاح"
        },
        {
          "en": "together",
          "ar": "مع بعض"
        },
        {
          "en": "laughter",
          "ar": "ضحك"
        }
      ],
      "question": {
        "q": "When does the family eat breakfast together?",
        "qAr": "العيلة بتفطر مع بعض إمتى؟",
        "options": [
          "Every Monday",
          "Every Friday",
          "Every Sunday"
        ],
        "answer": 1
      }
    },
    {
      "id": "the-bus-to-the-market",
      "number": 4,
      "level": "A1",
      "title": "The Bus to the Market",
      "titleAr": "الأتوبيس للسوق",
      "icon": "🚌",
      "summaryAr": "منى بتركب الأتوبيس للسوق وبتشتري طلبات البيت الأسبوعية.",
      "minutes": 5,
      "grammarIds": [
        "present-simple",
        "quantifiers",
        "prepositions"
      ],
      "sentences": [
        {
          "en": "Mona is a teacher and she goes to the market every Saturday morning by bus.",
          "ar": "منى مدرسة وبتروح السوق كل يوم سبت الصبح بالأوتوبيس."
        },
        {
          "en": "She takes a big bag and a list of food for the week at home.",
          "ar": "هي بتاخد شنطة كبيرة وليستة أكل للأسبوع في البيت."
        },
        {
          "en": "The bus stop is near her building and many people wait there in the morning sun.",
          "ar": "موقف الأتوبيس قريب من عمارتها وناس كتير بيستنوا هناك في شمس الصبح."
        },
        {
          "en": "An old man sits on a chair and a young woman holds her baby carefully.",
          "ar": "راجل كبير قاعد على كرسي وست شابة شايلة البيبي بتاعها بحرص."
        },
        {
          "en": "The bus arrives after ten minutes and Mona gets on with the other people slowly.",
          "ar": "الأتوبيس بيوصل بعد عشر دقايق ومنى بتركب مع الناس التانية على مهلها."
        },
        {
          "en": "She pays the driver and she finds a seat near the window on the bus.",
          "ar": "هي بتدفع للسواق وبتلاقي كرسي جنب الشباك في الأتوبيس."
        },
        {
          "en": "The bus is full today because many families go shopping on Saturday morning every week.",
          "ar": "الأتوبيس مليان النهاردة عشان عيلات كتير بيروحوا يتسوقوا يوم السبت الصبح كل أسبوع."
        },
        {
          "en": "Mona looks out of the window and she watches the shops and streets go by.",
          "ar": "منى بتبص من الشباك وبتتفرج على المحلات والشوارع وهي بتعدي."
        },
        {
          "en": "A boy next to her reads a book and his mother talks on the phone.",
          "ar": "ولد جنبها بيقرا كتاب وأمه بتتكلم في التليفون."
        },
        {
          "en": "The driver stops at every stop and more people get on and get off again.",
          "ar": "السواق بيقف عند كل موقف وناس أكتر بيركبوا وبينزلوا تاني."
        },
        {
          "en": "Traffic is slow near the centre but Mona is not in a hurry today.",
          "ar": "الزحمة بطيئة قريب من المركز بس منى مش مستعجلة النهاردة."
        },
        {
          "en": "She checks her list again and she thinks about meals for her family this week.",
          "ar": "هي بتراجع الليستة بتاعتها تاني وبتفكر في وجبات لعيلتها الأسبوع ده."
        },
        {
          "en": "She needs tomatoes and potatoes and onions and some chicken and rice for dinner tonight.",
          "ar": "هي محتاجة طماطم وبطاطس وبصل وشوية فراخ ورز للعشا الليلة."
        },
        {
          "en": "She also wants fruit for her children and cheese and eggs for breakfast every morning.",
          "ar": "هي كمان عايزة فاكهة لولادها وجبنة وبيض للفطار كل صبح."
        },
        {
          "en": "After twenty minutes the bus stops near the market and Mona gets off with her bag.",
          "ar": "بعد عشرين دقيقة الأتوبيس بيقف قريب من السوق ومنى بتنزل بشنطتها."
        },
        {
          "en": "The market is busy and noisy and sellers call out prices to people passing by.",
          "ar": "السوق زحمة ودوشة والبايعين بينادوا على الأسعار للناس اللي ماشية."
        },
        {
          "en": "Mona walks slowly between the stalls and she looks at the vegetables very carefully first.",
          "ar": "منى بتمشي على مهلها بين الأكشاك وبتبص على الخضار بحرص شديد الأول."
        },
        {
          "en": "She buys a kilo of tomatoes from a friendly man with a big smile today.",
          "ar": "هي بتشتري كيلو طماطم من راجل ودود بابتسامة كبيرة النهاردة."
        },
        {
          "en": "The tomatoes are red and fresh and the price is good for her family budget.",
          "ar": "الطماطم حمرا وطازة والسعر كويس لميزانية عيلتها."
        },
        {
          "en": "Next she buys potatoes and onions and she puts them in her big bag carefully.",
          "ar": "بعد كده بتشتري بطاطس وبصل وبتحطهم في شنطتها الكبيرة بحرص."
        },
        {
          "en": "At the chicken shop she waits in a line with other women from her street.",
          "ar": "عند محل الفراخ بتستنى في طابور مع ستات تانية من شارعها."
        },
        {
          "en": "They talk about prices and about cooking and about their children at school this year.",
          "ar": "بيتكلموا عن الأسعار وعن الطبخ وعن ولادهم في المدرسة السنة دي."
        },
        {
          "en": "Mona buys a chicken and then she goes to buy rice and oil and sugar.",
          "ar": "منى بتشتري فرخة وبعدين بتروح تشتري رز وزيت وسكر."
        },
        {
          "en": "A young seller helps her carry the heavy bag to the next stall for fruit.",
          "ar": "بايع شاب بيساعدها تشيل الشنطة التقيلة للكشك اللي بعده عشان الفاكهة."
        },
        {
          "en": "She chooses oranges and bananas because her children love them in the morning at breakfast.",
          "ar": "هي بتختار برتقان وموز عشان ولادها بيحبوهم الصبح في الفطار."
        },
        {
          "en": "Before she leaves she drinks a cup of tea at a small cafe near the market.",
          "ar": "قبل ما تمشي بتشرب كوباية شاي في قهوة صغيرة قريب من السوق."
        },
        {
          "en": "She sits for five minutes and she rests her feet and watches the busy street.",
          "ar": "هي بتقعد خمس دقايق وبتريح رجليها وبتتفرج على الشارع الزحمة."
        },
        {
          "en": "Then she walks back to the bus stop with her heavy bag in her hand.",
          "ar": "بعدين بتمشي راجعة لموقف الأتوبيس وشنطتها التقيلة في إيدها."
        },
        {
          "en": "The bus home is less full and she finds a seat near the door today.",
          "ar": "الأتوبيس للبيت أقل زحمة وبتلاقي كرسي قريب من الباب النهاردة."
        },
        {
          "en": "An old woman sits next to her and they talk about the market and prices.",
          "ar": "ست كبيرة بتقعد جنبها وبيتكلموا عن السوق والأسعار."
        },
        {
          "en": "At her stop Mona gets off and she walks home slowly up her quiet street.",
          "ar": "عند موقفها منى بتنزل وبتمشي للبيت على مهلها في شارعها الهادي."
        },
        {
          "en": "Her husband opens the door and he helps her carry the shopping into the kitchen.",
          "ar": "جوزها بيفتح الباب وبيساعدها تشيل المشتريات للمطبخ."
        },
        {
          "en": "The children look in the bag and they smile when they see the oranges inside.",
          "ar": "العيال بيبصوا في الشنطة وبيبتسموا لما بيشوفوا البرتقان جوه."
        },
        {
          "en": "Mona puts the food in the fridge and she makes lunch for her family together.",
          "ar": "منى بتحط الأكل في التلاجة وبتعمل غدا لعيلتها مع بعض."
        },
        {
          "en": "She feels tired but happy because the house now has food for the whole week.",
          "ar": "هي حاسة بتعب بس مبسوطة عشان البيت دلوقتي فيه أكل للأسبوع كله."
        },
        {
          "en": "Shopping by bus is slow but it saves money and she meets nice people there.",
          "ar": "التسوق بالأوتوبيس بطيء بس بيوفر فلوس وبتقابل ناس لطيفة هناك."
        },
        {
          "en": "Next Saturday she will go again with her list and her big bag as always.",
          "ar": "السبت الجاي هتروح تاني بليستتها وشنطتها الكبيرة زي دايمًا."
        }
      ],
      "keyWords": [
        {
          "en": "market",
          "ar": "سوق"
        },
        {
          "en": "bus stop",
          "ar": "موقف أتوبيس"
        },
        {
          "en": "driver",
          "ar": "سواق"
        },
        {
          "en": "traffic",
          "ar": "زحمة مرور"
        },
        {
          "en": "stall",
          "ar": "كشك / فرشة"
        },
        {
          "en": "fresh",
          "ar": "طازة"
        },
        {
          "en": "heavy",
          "ar": "تقيل"
        },
        {
          "en": "price",
          "ar": "سعر"
        }
      ],
      "question": {
        "q": "How does Mona go to the market?",
        "qAr": "منى بتروح السوق إزاي؟",
        "options": [
          "By car",
          "By bus",
          "On foot"
        ],
        "answer": 1
      }
    },
    {
      "id": "a-visit-to-the-doctor",
      "number": 5,
      "level": "A1",
      "title": "A Visit to the Doctor",
      "titleAr": "زيارة للدكتور",
      "icon": "🩺",
      "summaryAr": "خالد تعبان وبيروح للدكتور وبيتعلم إزاي يهتم بصحته.",
      "minutes": 5,
      "grammarIds": [
        "have-got",
        "can-could",
        "imperatives"
      ],
      "sentences": [
        {
          "en": "Khaled is a driver and he works long hours on the roads of the city.",
          "ar": "خالد سواق وبيشتغل ساعات طويلة على طرق المدينة."
        },
        {
          "en": "This week he has a bad cough and he feels tired all day at work.",
          "ar": "الأسبوع ده عنده كحة وحشة وبيحس بتعب طول اليوم في الشغل."
        },
        {
          "en": "His head hurts in the morning and his throat is sore when he drinks water.",
          "ar": "راسه بتوجعه الصبح وزوره بيوجعه لما بيشرب مية."
        },
        {
          "en": "His wife Rania says he must see a doctor and rest at home today.",
          "ar": "مراته رانيا بتقول لازم يشوف دكتور ويرتاح في البيت النهاردة."
        },
        {
          "en": "Khaled does not like hospitals but he knows his wife is right this time.",
          "ar": "خالد مش بيحب المستشفيات بس عارف إن مراته عندها حق المرة دي."
        },
        {
          "en": "He calls the clinic near their home and he makes an appointment for the afternoon.",
          "ar": "هو بيتصل بالعيادة القريبة من بيتهم وبيعمل معاد لبعد الضهر."
        },
        {
          "en": "Rania goes with him because she worries about his health and his cough very much.",
          "ar": "رانيا بتروح معاه عشان قلقانة على صحته وكحته أوي."
        },
        {
          "en": "At the clinic a nurse takes his name and she asks him to sit down.",
          "ar": "في العيادة ممرضة بتاخد اسمه وبتطلب منه يقعد."
        },
        {
          "en": "There are other people in the waiting room and some children play with small toys.",
          "ar": "في ناس تانية في أوضة الانتظار وشوية عيال بيلعبوا بلعب صغيرة."
        },
        {
          "en": "After fifteen minutes the doctor calls Khaled and Rania into his small clean office.",
          "ar": "بعد خمستاشر دقيقة الدكتور بينادي خالد ورانيا لمكتبه الصغير النضيف."
        },
        {
          "en": "Doctor Samy is kind and he smiles and asks Khaled about his problem today.",
          "ar": "دكتور سامي لطيف وبيبتسم وبيسأل خالد عن مشكلته النهاردة."
        },
        {
          "en": "Khaled tells him about the cough and the pain in his head and throat.",
          "ar": "خالد بيقوله عن الكحة والوجع اللي في راسه وزوره."
        },
        {
          "en": "The doctor listens to his chest and he looks at his throat with a light.",
          "ar": "الدكتور بيسمع صدره وبيبص على زوره بنور."
        },
        {
          "en": "He takes Khaled's temperature and he asks about his sleep and his food every day.",
          "ar": "هو بيقيس حرارة خالد وبيسأل عن نومه وأكله كل يوم."
        },
        {
          "en": "Khaled says he sleeps only five hours and he eats fast food at work often.",
          "ar": "خالد بيقول إنه بينام خمس ساعات بس وبياكل أكل سريع في الشغل كتير."
        },
        {
          "en": "Doctor Samy says Khaled has a cold and he needs rest and warm drinks.",
          "ar": "دكتور سامي بيقول خالد عنده برد ومحتاج راحة ومشروبات دافية."
        },
        {
          "en": "He gives him medicine for the cough and he explains how to take it daily.",
          "ar": "هو بيديله دوا للكحة وبيشرح إزاي ياخده كل يوم."
        },
        {
          "en": "Take this medicine twice a day after food and drink a lot of water.",
          "ar": "خد الدوا ده مرتين في اليوم بعد الأكل واشرب مية كتير."
        },
        {
          "en": "Do not work for two days and sleep well at night in a quiet room.",
          "ar": "ما تشتغلش لمدة يومين ونام كويس بالليل في أوضة هادية."
        },
        {
          "en": "Eat soup and fruit and do not drink cold drinks or smoke at all.",
          "ar": "كل شوربة وفاكهة وما تشربش مشروبات ساقعة ولا تدخن خالص."
        },
        {
          "en": "Khaled listens carefully and Rania writes the doctor's words in her small notebook for home.",
          "ar": "خالد بيسمع بحرص ورانيا بتكتب كلام الدكتور في النوتة الصغيرة بتاعتها للبيت."
        },
        {
          "en": "They thank the doctor and they buy the medicine from the pharmacy near the clinic.",
          "ar": "بيشكروا الدكتور وبيشتروا الدوا من الصيدلية القريبة من العيادة."
        },
        {
          "en": "At home Rania makes chicken soup with vegetables and Khaled rests on the sofa quietly.",
          "ar": "في البيت رانيا بتعمل شوربة فراخ بالخضار وخالد بيرتاح على الكنبة بهدوء."
        },
        {
          "en": "He drinks warm tea with honey and lemon and he feels a little better already.",
          "ar": "هو بيشرب شاي دافي بالعسل والليمون وبيحس إنه أحسن شوية من دلوقتي."
        },
        {
          "en": "Their son Adam brings him a blanket and sits near him with a story book.",
          "ar": "ابنهم آدم بيجيب له بطانية وبيقعد جنبه بكتاب حكايات."
        },
        {
          "en": "Khaled cannot drive today but he can read a story to his son slowly.",
          "ar": "خالد مش قادر يسوق النهاردة بس يقدر يقرا حكاية لابنه على مهله."
        },
        {
          "en": "In the evening he takes his medicine and he goes to bed early at nine.",
          "ar": "بالليل بياخد الدوا بتاعه وبيروح ينام بدري الساعة تسعة."
        },
        {
          "en": "The next morning his cough is better and his head does not hurt so much.",
          "ar": "تاني يوم الصبح كحته أحسن وراسه مش بتوجعه أوي كده."
        },
        {
          "en": "Rania makes a healthy breakfast with eggs and fruit and warm milk for everyone today.",
          "ar": "رانيا بتعمل فطار صحي بالبيض والفاكهة واللبن الدافي لكل الناس النهاردة."
        },
        {
          "en": "Khaled walks a little in the street near home and he breathes fresh morning air.",
          "ar": "خالد بيمشي شوية في الشارع قريب من البيت وبيتنفس هوا الصبح النضيف."
        },
        {
          "en": "He understands now that rest and good food are important for his work and family.",
          "ar": "هو فاهم دلوقتي إن الراحة والأكل الكويس مهمين لشغله وعيلته."
        },
        {
          "en": "After two days he feels strong again and he calls his manager about work tomorrow.",
          "ar": "بعد يومين بيحس إنه قوي تاني وبيتصل بمديره عن الشغل بكرة."
        },
        {
          "en": "His manager says welcome back and asks him to drive carefully and rest well.",
          "ar": "مديره بيقول حمد الله على السلامة وبيطلب منه يسوق بحرص ويرتاح كويس."
        },
        {
          "en": "Khaled promises Rania to sleep more and eat better food every day from now.",
          "ar": "خالد بيوعد رانيا ينام أكتر وياكل أكل أحسن كل يوم من دلوقتي."
        },
        {
          "en": "Health is not only medicine but also sleep and food and time with family.",
          "ar": "الصحة مش بس دوا لكن كمان نوم وأكل ووقت مع العيلة."
        },
        {
          "en": "He thanks Rania for her care and he thanks the doctor for his help.",
          "ar": "هو بيشكر رانيا على اهتمامها وبيشكر الدكتور على مساعدته."
        },
        {
          "en": "He also walks a little every morning and he drinks water before he starts his work.",
          "ar": "هو كمان بيمشي شوية كل صبح وبيشرب مية قبل ما يبدأ شغله."
        },
        {
          "en": "Now he knows he can ask for help when he is ill and tired.",
          "ar": "دلوقتي عارف إنه يقدر يطلب مساعدة لما يكون تعبان ومرهق."
        }
      ],
      "keyWords": [
        {
          "en": "doctor",
          "ar": "دكتور"
        },
        {
          "en": "cough",
          "ar": "كحة"
        },
        {
          "en": "clinic",
          "ar": "عيادة"
        },
        {
          "en": "medicine",
          "ar": "دوا"
        },
        {
          "en": "appointment",
          "ar": "معاد"
        },
        {
          "en": "pharmacy",
          "ar": "صيدلية"
        },
        {
          "en": "rest",
          "ar": "يرتاح"
        },
        {
          "en": "healthy",
          "ar": "صحي"
        }
      ],
      "question": {
        "q": "What does Khaled have?",
        "qAr": "خالد عنده إيه؟",
        "options": [
          "A cold",
          "A broken leg",
          "A tooth problem"
        ],
        "answer": 0
      }
    },
    {
      "id": "my-neighbour-ahmed",
      "number": 6,
      "level": "A1",
      "title": "My Neighbour Ahmed",
      "titleAr": "جاري أحمد",
      "icon": "🤝",
      "summaryAr": "حكاية جار طيب بيساعد كل الناس في العمارة والحي.",
      "minutes": 5,
      "grammarIds": [
        "present-simple",
        "possessives",
        "frequency-adverbs"
      ],
      "sentences": [
        {
          "en": "My neighbour Ahmed lives in the flat next to mine on the second floor here.",
          "ar": "جاري أحمد عايش في الشقة اللي جنب شقتي في الدور التاني هنا."
        },
        {
          "en": "He is sixty years old and he worked as a teacher for many long years.",
          "ar": "عنده ستين سنة واشتغل مدرس لسنين طويلة كتير."
        },
        {
          "en": "Now he is retired and he spends his days reading and helping people in our building.",
          "ar": "دلوقتي هو على المعاش وبيقضي أيامه بيقرا وبيساعد الناس في عمارتنا."
        },
        {
          "en": "Ahmed wakes up early every morning and he walks in the street before breakfast time.",
          "ar": "أحمد بيصحى بدري كل صبح وبيمشي في الشارع قبل وقت الفطار."
        },
        {
          "en": "He buys bread for himself and often for the old woman upstairs in our building.",
          "ar": "هو بيشتري عيش لنفسه وكتير للست الكبيرة اللي فوق في عمارتنا."
        },
        {
          "en": "Everyone in the building knows Ahmed and everyone says good morning to him with respect.",
          "ar": "كل الناس في العمارة يعرفوا أحمد وكل الناس بيقولوا له صباح الخير باحترام."
        },
        {
          "en": "His wife Fatma died two years ago and he lives alone in his small flat.",
          "ar": "مراته فاطمة ماتت من سنتين وهو عايش لوحده في شقته الصغيرة."
        },
        {
          "en": "But he is never really alone because neighbours visit him and invite him to eat.",
          "ar": "بس هو عمره ما بيكون لوحده بجد عشان الجيران بيزوروه وبيعزموه ياكل."
        },
        {
          "en": "My family often invites him for lunch on Friday and he brings sweets for children.",
          "ar": "عيلتي كتير بتعزمه على الغدا يوم الجمعة وهو بيجيب حلويات للعيال."
        },
        {
          "en": "Ahmed loves children and he helps my son with his homework in maths and Arabic.",
          "ar": "أحمد بيحب العيال وبيساعد ابني في واجبه في الحساب والعربي."
        },
        {
          "en": "He explains lessons slowly and my son understands and smiles and wants to learn more.",
          "ar": "هو بيشرح الدروس على مهله وابني بيفهم وبيبتسم وعايز يتعلم أكتر."
        },
        {
          "en": "Sometimes Ahmed sits on the balcony and he watches the street and drinks his tea.",
          "ar": "أحيانًا أحمد بيقعد في البلكونة وبيتفرج على الشارع وبيشرب الشاي بتاعه."
        },
        {
          "en": "He knows every shop and every family in our street and their stories very well.",
          "ar": "هو يعرف كل محل وكل عيلة في شارعنا وحكاياتهم كويس أوي."
        },
        {
          "en": "When someone is ill Ahmed visits them and he brings soup or fruit for them.",
          "ar": "لما حد بيكون تعبان أحمد بيزوره وبيجيب له شوربة أو فاكهة."
        },
        {
          "en": "When a young couple moves into the building he helps them carry their heavy boxes.",
          "ar": "لما زوجين شباب بينقلوا للعمارة هو بيساعدهم يشيلوا صناديقهم التقيلة."
        },
        {
          "en": "He fixes small things in flats because he can repair doors and lights and taps.",
          "ar": "هو بيصلح حاجات صغيرة في الشقق عشان يعرف يصلح أبواب ونور وحنفيات."
        },
        {
          "en": "Last month he fixed my kitchen tap and he did not want any money.",
          "ar": "الشهر اللي فات صلح حنفية مطبخي وماكانش عايز أي فلوس."
        },
        {
          "en": "I gave him a plate of food instead and he thanked me with a warm smile.",
          "ar": "أنا اديته طبق أكل بدل كده وهو شكرني بابتسامة دافية."
        },
        {
          "en": "Ahmed's flat is full of books and photos of his students and his family members.",
          "ar": "شقة أحمد مليانة كتب وصور لطلبته وأفراد عيلته."
        },
        {
          "en": "He tells stories about his school days and about Egypt in his young years.",
          "ar": "هو بيحكي حكايات عن أيام مدرسته وعن مصر في سنين شبابه."
        },
        {
          "en": "We listen to him for hours because his stories are interesting and full of wisdom.",
          "ar": "بنسمعه لساعات عشان حكاياته مثيرة ومليانة حكمة."
        },
        {
          "en": "Every evening he goes to the small mosque near our street to pray with friends.",
          "ar": "كل ليلة بيروح الجامع الصغير القريب من شارعنا عشان يصلي مع صحابه."
        },
        {
          "en": "After prayer he sometimes drinks tea with old friends at a cafe on the corner.",
          "ar": "بعد الصلاة أحيانًا بيشرب شاي مع صحاب قدام في قهوة على الناصية."
        },
        {
          "en": "His son lives in another city but he calls Ahmed every night before sleep time.",
          "ar": "ابنه عايش في مدينة تانية بس بيتصل بأحمد كل ليلة قبل وقت النوم."
        },
        {
          "en": "His daughter visits him every month with her children and they fill his flat with laughter.",
          "ar": "بنته بتزوره كل شهر مع ولادها وبيملوا شقته ضحك."
        },
        {
          "en": "Ahmed cooks for them and he plays with his grandchildren in the living room happily.",
          "ar": "أحمد بيطبخ لهم وبيلعب مع أحفاده في أوضة المعيشة بسعادة."
        },
        {
          "en": "I learn a lot from Ahmed about patience and kindness and good neighbours in life.",
          "ar": "أنا بتعلم كتير من أحمد عن الصبر والطيبة والجيران الكويسين في الحياة."
        },
        {
          "en": "He always says a good neighbour is like family in times of need and joy.",
          "ar": "هو دايمًا بيقول الجار الكويس زي العيلة في وقت الحاجة والفرح."
        },
        {
          "en": "When I travel for work Ahmed waters my plants and takes my letters for me.",
          "ar": "لما بسافر للشغل أحمد بيسقي نباتاتي وبياخد جواباتي ليا."
        },
        {
          "en": "When he travels I do the same for him and I check his flat.",
          "ar": "لما هو بيسافر أنا بعمل نفس الحاجة ليه وبتطمن على شقته."
        },
        {
          "en": "Our building is old and small but people here care about each other very much.",
          "ar": "عمارتنا قديمة وصغيرة بس الناس هنا بيهتموا ببعض أوي."
        },
        {
          "en": "Ahmed is the heart of our building and his door is always open to everyone.",
          "ar": "أحمد هو قلب عمارتنا وبابه دايمًا مفتوح لكل الناس."
        },
        {
          "en": "On his birthday we make a small party for him in the building entrance together.",
          "ar": "في عيد ميلاده بنعمل له حفلة صغيرة في مدخل العمارة مع بعض."
        },
        {
          "en": "He smiles and his eyes shine because he feels loved by his neighbours and friends.",
          "ar": "هو بيبتسم وعينيه بتلمع عشان حاسس إنه محبوب من جيرانه وصحابه."
        },
        {
          "en": "I hope my son grows up and becomes a kind man like Ahmed one day.",
          "ar": "أتمنى ابني يكبر ويبقى راجل طيب زي أحمد في يوم من الأيام."
        },
        {
          "en": "Good neighbours make a street a home and make hard days much easier for everyone.",
          "ar": "الجيران الكويسين بيخلوا الشارع بيت وبيخلوا الأيام الصعبة أسهل بكتير على كل الناس."
        },
        {
          "en": "I am lucky to live next to Ahmed and to call him my friend.",
          "ar": "أنا محظوظ إني عايش جنب أحمد وإني أسميه صاحبي."
        }
      ],
      "keyWords": [
        {
          "en": "neighbour",
          "ar": "جار"
        },
        {
          "en": "retired",
          "ar": "على المعاش"
        },
        {
          "en": "kind",
          "ar": "طيب"
        },
        {
          "en": "wisdom",
          "ar": "حكمة"
        },
        {
          "en": "grandchildren",
          "ar": "أحفاد"
        },
        {
          "en": "repair",
          "ar": "يصلح"
        },
        {
          "en": "patience",
          "ar": "صبر"
        },
        {
          "en": "lucky",
          "ar": "محظوظ"
        }
      ],
      "question": {
        "q": "What was Ahmed's job?",
        "qAr": "أحمد كان بيشتغل إيه؟",
        "options": [
          "A doctor",
          "A teacher",
          "A driver"
        ],
        "answer": 1
      }
    },
    {
      "id": "a-rainy-day-at-home",
      "number": 7,
      "level": "A1",
      "title": "A Rainy Day at Home",
      "titleAr": "يوم مطر في البيت",
      "icon": "🌧️",
      "summaryAr": "عيلة بتقضي يوم مطر في البيت وبيستمتعوا بوقتهم مع بعض.",
      "minutes": 5,
      "grammarIds": [
        "present-continuous",
        "there-is-are",
        "can-could"
      ],
      "sentences": [
        {
          "en": "Today it is raining hard and the streets of the city are full of water.",
          "ar": "النهاردة الدنيا بتمطر جامد وشوارع المدينة مليانة مية."
        },
        {
          "en": "I am at home with my wife and our two children because it is Saturday.",
          "ar": "أنا في البيت مع مراتي وولدينا عشان النهاردة السبت."
        },
        {
          "en": "We cannot go to the park today but we can enjoy our time at home.",
          "ar": "مش قادرين نروح الحديقة النهاردة بس نقدر نستمتع بوقتنا في البيت."
        },
        {
          "en": "My wife Layla is making soup in the kitchen and it smells wonderful and warm.",
          "ar": "مراتي ليلى بتعمل شوربة في المطبخ وريحتها حلوة أوي ودافية."
        },
        {
          "en": "Our son Youssef is drawing pictures of cars and houses at the table near me.",
          "ar": "ابننا يوسف بيرسم صور عربيات وبيوت على الترابيزة جنبي."
        },
        {
          "en": "Our daughter Mariam is reading a story book on the sofa with a warm blanket.",
          "ar": "بنتنا مريم بتقرا كتاب حكايات على الكنبة وبطانية دافية عليها."
        },
        {
          "en": "I am fixing a chair in the living room because one leg is broken now.",
          "ar": "أنا بصلح كرسي في أوضة المعيشة عشان رجل منه مكسورة دلوقتي."
        },
        {
          "en": "Outside the rain is falling on the windows and the wind is moving the trees.",
          "ar": "بره المطر بينزل على الشبابيك والهوا بيحرك الشجر."
        },
        {
          "en": "Cars are moving slowly in the street and people are walking with umbrellas over their heads.",
          "ar": "العربيات بتتحرك على مهلها في الشارع والناس ماشية بشماسي فوق راسهم."
        },
        {
          "en": "Our cat is sleeping under the table because she does not like the loud rain.",
          "ar": "قطتنا نايمة تحت الترابيزة عشان مش بتحب صوت المطر العالي."
        },
        {
          "en": "Layla calls us to the kitchen and we eat hot soup and bread together happily.",
          "ar": "ليلى بتنادينا للمطبخ وبناكل شوربة سخنة وعيش مع بعض بسعادة."
        },
        {
          "en": "The soup has vegetables and chicken and it makes us feel warm inside our bodies.",
          "ar": "الشوربة فيها خضار وفراخ وبتخلينا نحس بدفا جوه جسمنا."
        },
        {
          "en": "After lunch the children want to play a game with cards in the living room.",
          "ar": "بعد الغدا العيال عايزين يلعبوا لعبة كروت في أوضة المعيشة."
        },
        {
          "en": "We play together for an hour and we laugh a lot at Youssef's funny faces.",
          "ar": "بنلعب مع بعض لمدة ساعة وبنضحك كتير على وشوش يوسف المضحكة."
        },
        {
          "en": "Mariam is winning the game today and she is very proud and happy about it.",
          "ar": "مريم بتكسب اللعبة النهاردة وهي فخورة ومبسوطة أوي بكده."
        },
        {
          "en": "Then Layla makes tea and hot chocolate for the children with milk and sugar.",
          "ar": "بعدين ليلى بتعمل شاي وشوكولاتة سخنة للعيال باللبن والسكر."
        },
        {
          "en": "We sit near the window and we watch the rain and talk about our week.",
          "ar": "بنقعد قريب من الشباك وبنتفرج على المطر وبنتكلم عن أسبوعنا."
        },
        {
          "en": "Youssef tells us about his school and his friends and his new teacher this year.",
          "ar": "يوسف بيحكي لنا عن مدرسته وصحابه ومدرسته الجديدة السنة دي."
        },
        {
          "en": "Mariam shows us her drawings and she explains every colour and every small detail carefully.",
          "ar": "مريم بتورينا رسوماتها وبتشرح كل لون وكل تفصيلة صغيرة بحرص."
        },
        {
          "en": "I listen to them and I feel happy because I am often busy at work.",
          "ar": "أنا بسمعهم وبحس بسعادة عشان أنا كتير بكون مشغول في الشغل."
        },
        {
          "en": "Days like this give me time with my family that money cannot buy for us.",
          "ar": "أيام زي دي بتديني وقت مع عيلتي الفلوس مش تقدر تشتريه لنا."
        },
        {
          "en": "In the afternoon we clean the flat together and the children help us with small jobs.",
          "ar": "بعد الضهر بننضف الشقة مع بعض والعيال بيساعدونا في شغل صغير."
        },
        {
          "en": "Mariam is putting her books in order and Youssef is putting his toys in a box.",
          "ar": "مريم بترتب كتبها ويوسف بيحط لعبه في صندوق."
        },
        {
          "en": "Layla is washing clothes and I am cleaning the bathroom and the kitchen floor today.",
          "ar": "ليلى بتغسل هدوم وأنا بنضف الحمام وأرضية المطبخ النهاردة."
        },
        {
          "en": "Music is playing in the flat and we are singing old songs together while we work.",
          "ar": "موسيقى شغالة في الشقة وبنغني أغاني قديمة مع بعض وإحنا بنشتغل."
        },
        {
          "en": "When the flat is clean we rest on the sofa and watch a family film.",
          "ar": "لما الشقة بتنضف بنرتاح على الكنبة وبنتفرج على فيلم عائلي."
        },
        {
          "en": "The film is about a man and his dog and the children love it very much.",
          "ar": "الفيلم عن راجل وكلبه والعيال بيحبوه أوي."
        },
        {
          "en": "Outside it is still raining but inside our home is warm and full of love.",
          "ar": "بره لسه الدنيا بتمطر بس جوه بيتنا دافي ومليان حب."
        },
        {
          "en": "In the evening Layla cooks pasta and we eat dinner at the kitchen table together.",
          "ar": "بالليل ليلى بتطبخ مكرونة وبناكل العشا على ترابيزة المطبخ مع بعض."
        },
        {
          "en": "After dinner I read a story to the children before they go to bed early.",
          "ar": "بعد العشا بقرا حكاية للعيال قبل ما يروحوا يناموا بدري."
        },
        {
          "en": "They fall asleep quickly because the sound of rain is calm and soft tonight.",
          "ar": "هما بيناموا بسرعة عشان صوت المطر هادي وناعم الليلة."
        },
        {
          "en": "Layla and I drink tea and we plan a trip to the sea next month.",
          "ar": "ليلى وأنا بنشرب شاي وبنخطط لرحلة للبحر الشهر الجاي."
        },
        {
          "en": "We want to take the children to swim and play on the sand together there.",
          "ar": "عايزين ناخد العيال يعوموا ويلعبوا على الرمل مع بعض هناك."
        },
        {
          "en": "Before sleep I look out of the window and the street is quiet and wet.",
          "ar": "قبل النوم ببص من الشباك والشارع هادي ومبلول."
        },
        {
          "en": "The rain is stopping now and the air smells clean and fresh after the long day.",
          "ar": "المطر بيقف دلوقتي والهوا ريحته نضيفة ومنعشة بعد اليوم الطويل."
        },
        {
          "en": "Tomorrow the sun will shine again and we can walk in the park together happily.",
          "ar": "بكرة الشمس هتطلع تاني ونقدر نمشي في الحديقة مع بعض بسعادة."
        },
        {
          "en": "But today was a good day too because we were together at home all day.",
          "ar": "بس النهاردة كان يوم كويس كمان عشان كنا مع بعض في البيت طول اليوم."
        }
      ],
      "keyWords": [
        {
          "en": "rain",
          "ar": "مطر"
        },
        {
          "en": "umbrella",
          "ar": "شمسية مطر"
        },
        {
          "en": "blanket",
          "ar": "بطانية"
        },
        {
          "en": "soup",
          "ar": "شوربة"
        },
        {
          "en": "warm",
          "ar": "دافي"
        },
        {
          "en": "wind",
          "ar": "هوا / رياح"
        },
        {
          "en": "together",
          "ar": "مع بعض"
        },
        {
          "en": "quiet",
          "ar": "هادي"
        }
      ],
      "question": {
        "q": "Why does the family stay at home?",
        "qAr": "ليه العيلة قاعدة في البيت؟",
        "options": [
          "It is raining",
          "They are ill",
          "The car is broken"
        ],
        "answer": 0
      }
    },
    {
      "id": "shopping-for-winter-clothes",
      "number": 8,
      "level": "A1",
      "title": "Shopping for Winter Clothes",
      "titleAr": "التسوق لهدوم الشتا",
      "icon": "🧥",
      "summaryAr": "نادية بتشتري هدوم شتا ليها ولولادها وبتدور على أسعار كويسة.",
      "minutes": 5,
      "grammarIds": [
        "comparatives",
        "would-like",
        "countable-uncountable"
      ],
      "sentences": [
        {
          "en": "Winter is coming soon and the weather is getting cold in the city every day.",
          "ar": "الشتا جاي قريب والجو بيبرد في المدينة كل يوم."
        },
        {
          "en": "Nadia needs warm clothes for herself and for her two children for school and work.",
          "ar": "نادية محتاجة هدوم دافية ليها ولولديها للمدرسة والشغل."
        },
        {
          "en": "On Saturday she goes to a big clothes shop in the centre with her sister.",
          "ar": "يوم السبت بتروح محل هدوم كبير في المركز مع أختها."
        },
        {
          "en": "The shop is busy because many families are buying winter clothes this week before the cold.",
          "ar": "المحل زحمة عشان عيلات كتير بيشتروا هدوم شتا الأسبوع ده قبل البرد."
        },
        {
          "en": "There are coats and jackets and sweaters in many colours on the walls of the shop.",
          "ar": "في بالطوهات وجواكت وبلوفرات بألوان كتير على حيطان المحل."
        },
        {
          "en": "Nadia would like a long coat because she walks to work every morning in winter.",
          "ar": "نادية عايزة بالطو طويل عشان بتمشي للشغل كل صبح في الشتا."
        },
        {
          "en": "She tries a black coat first but it is too big and too heavy for her.",
          "ar": "هي بتجرب بالطو أسود الأول بس هو كبير أوي وتقيل أوي عليها."
        },
        {
          "en": "Then she tries a brown coat and it is smaller and warmer and more comfortable too.",
          "ar": "بعدين بتجرب بالطو بني وهو أصغر وأدفى وأريح كمان."
        },
        {
          "en": "Her sister says the brown coat looks good on her and the colour suits her.",
          "ar": "أختها بتقول البالطو البني شكله حلو عليها واللون لايق عليها."
        },
        {
          "en": "Nadia looks at the price and she thinks carefully about her money this month now.",
          "ar": "نادية بتبص على السعر وبتفكر بحرص في فلوسها الشهر ده دلوقتي."
        },
        {
          "en": "The coat is expensive but it is good quality and she can wear it for years.",
          "ar": "البالطو غالي بس جودته كويسة وتقدر تلبسه لسنين."
        },
        {
          "en": "Next she looks for sweaters for her son and her daughter for cold school mornings.",
          "ar": "بعد كده بتدور على بلوفرات لابنها وبنتها لصباحات المدرسة الساقعة."
        },
        {
          "en": "Her son likes blue and her daughter loves red and pink clothes very much always.",
          "ar": "ابنها بيحب الأزرق وبنتها بتحب الهدوم الحمرا والبينك أوي دايمًا."
        },
        {
          "en": "She finds a blue sweater for her son and it is soft and not expensive.",
          "ar": "هي بتلاقي بلوفر أزرق لابنها وهو ناعم ومش غالي."
        },
        {
          "en": "For her daughter she finds a red sweater with small white stars on the front.",
          "ar": "لبنتها بتلاقي بلوفر أحمر عليه نجوم بيضا صغيرة من قدام."
        },
        {
          "en": "She also buys warm socks and gloves for the children for very cold days outside.",
          "ar": "هي كمان بتشتري شرابات وجوانتيات دافية للعيال للأيام الساقعة أوي بره."
        },
        {
          "en": "Her sister buys a scarf and a hat because she travels by bus every day.",
          "ar": "أختها بتشتري كوفية وطاقية عشان بتسافر بالأوتوبيس كل يوم."
        },
        {
          "en": "They go to the shoes part of the shop to look for winter boots together.",
          "ar": "بيروحوا لقسم الجزم في المحل عشان يدوروا على بوتات شتا مع بعض."
        },
        {
          "en": "Nadia's old boots are broken and water comes inside them when it rains in winter.",
          "ar": "بوتات نادية القديمة بايظة والمية بتدخل جواها لما الدنيا بتمطر في الشتا."
        },
        {
          "en": "She tries black boots and they are comfortable and strong and good for walking daily.",
          "ar": "هي بتجرب بوتات سودا وهما مريحين وأقوياء وكويسين للمشي كل يوم."
        },
        {
          "en": "A shop assistant helps them and she brings different sizes from the back room quickly.",
          "ar": "مساعدة في المحل بتساعدهم وبتجيب مقاسات مختلفة من الأوضة اللي ورا بسرعة."
        },
        {
          "en": "Nadia asks about a discount because she is buying many things for her family today.",
          "ar": "نادية بتسأل عن خصم عشان بتشتري حاجات كتير لعيلتها النهاردة."
        },
        {
          "en": "The assistant smiles and she gives her a small discount on the total price today.",
          "ar": "المساعدة بتبتسم وبتديلها خصم صغير على السعر الإجمالي النهاردة."
        },
        {
          "en": "At the till Nadia pays by card and she takes the bags with a smile.",
          "ar": "عند الكاشير نادية بتدفع بالكارت وبتاخد الشنط بابتسامة."
        },
        {
          "en": "Outside the wind is cold but Nadia and her sister feel happy with their shopping.",
          "ar": "بره الهوا ساقع بس نادية وأختها حاسين بسعادة بمشترياتهم."
        },
        {
          "en": "They stop at a cafe and drink hot tea before they take the bus home.",
          "ar": "بيقفوا في قهوة وبيشربوا شاي سخن قبل ما ياخدوا الأتوبيس للبيت."
        },
        {
          "en": "At home the children try their new sweaters and they run to the mirror happily.",
          "ar": "في البيت العيال بيجربوا بلوفراتهم الجديدة وبيجروا للمراية بسعادة."
        },
        {
          "en": "Her daughter says her red sweater is the most beautiful sweater in the whole world.",
          "ar": "بنتها بتقول بلوفرها الأحمر هو أجمل بلوفر في العالم كله."
        },
        {
          "en": "Her son puts on his gloves and he pretends to play in snow outside home.",
          "ar": "ابنها بيلبس جوانتياته وبيعمل نفسه بيلعب في التلج بره البيت."
        },
        {
          "en": "Nadia hangs her new coat in the cupboard and she feels ready for winter now.",
          "ar": "نادية بتعلق بالطوها الجديد في الدولاب وبتحس إنها جاهزة للشتا دلوقتي."
        },
        {
          "en": "She is careful with money but warm clothes are important for health and comfort daily.",
          "ar": "هي حريصة على الفلوس بس الهدوم الدافية مهمة للصحة والراحة كل يوم."
        },
        {
          "en": "Next month she wants to buy a warm blanket for her mother's bed at home.",
          "ar": "الشهر الجاي عايزة تشتري بطانية دافية لسرير أمها في البيت."
        },
        {
          "en": "Her mother lives alone and Nadia visits her every week with food and medicine.",
          "ar": "أمها عايشة لوحدها ونادية بتزورها كل أسبوع بأكل ودوا."
        },
        {
          "en": "Winter can be hard for old people so family care is very important then.",
          "ar": "الشتا ممكن يكون صعب على الناس الكبار فاهتمام العيلة مهم أوي وقتها."
        },
        {
          "en": "Nadia teaches her children to care for their grandmother and to help neighbours too.",
          "ar": "نادية بتعلم ولادها يهتموا بجدتهم ويساعدوا الجيران كمان."
        },
        {
          "en": "With warm clothes and warm hearts her family can enjoy winter days together at home.",
          "ar": "بهدوم دافية وقلوب دافية عيلتها تقدر تستمتع بأيام الشتا مع بعض في البيت."
        },
        {
          "en": "She makes hot soup that evening and everyone wears their new sweaters at the table.",
          "ar": "هي بتعمل شوربة سخنة الليلة دي وكل الناس لابسين بلوفراتهم الجديدة على الترابيزة."
        }
      ],
      "keyWords": [
        {
          "en": "coat",
          "ar": "بالطو"
        },
        {
          "en": "sweater",
          "ar": "بلوفر"
        },
        {
          "en": "gloves",
          "ar": "جوانتيات"
        },
        {
          "en": "boots",
          "ar": "بوت"
        },
        {
          "en": "discount",
          "ar": "خصم"
        },
        {
          "en": "expensive",
          "ar": "غالي"
        },
        {
          "en": "comfortable",
          "ar": "مريح"
        },
        {
          "en": "scarf",
          "ar": "كوفية"
        }
      ],
      "question": {
        "q": "What colour coat does Nadia buy?",
        "qAr": "نادية بتشتري بالطو لونه إيه؟",
        "options": [
          "Black",
          "Brown",
          "Blue"
        ],
        "answer": 1
      }
    },
    {
      "id": "the-new-phone",
      "number": 9,
      "level": "A1",
      "title": "The New Phone",
      "titleAr": "التليفون الجديد",
      "icon": "📱",
      "summaryAr": "طارق بيجيب تليفون جديد وبيتعلم يستخدمه في شغله وحياته.",
      "minutes": 5,
      "grammarIds": [
        "can-could",
        "present-simple-questions",
        "object-pronouns"
      ],
      "sentences": [
        {
          "en": "Tarek is a salesman and he uses his phone all day for work and family.",
          "ar": "طارق بياع وبيستخدم تليفونه طول اليوم للشغل والعيلة."
        },
        {
          "en": "His old phone is slow and the screen is broken and the battery dies very quickly.",
          "ar": "تليفونه القديم بطيء والشاشة مكسورة والبطارية بتخلص بسرعة أوي."
        },
        {
          "en": "He saves money for three months to buy a new phone for his job.",
          "ar": "هو بيحوش فلوس لتلات شهور عشان يشتري تليفون جديد لشغله."
        },
        {
          "en": "On Friday he goes to a phone shop near his home with his brother Karim.",
          "ar": "يوم الجمعة بيروح محل تليفونات قريب من بيته مع أخوه كريم."
        },
        {
          "en": "The shop has many phones in different colours and sizes and prices on the shelves.",
          "ar": "المحل فيه تليفونات كتير بألوان ومقاسات وأسعار مختلفة على الرفوف."
        },
        {
          "en": "A young assistant asks Tarek what he needs and how much he can pay.",
          "ar": "مساعد شاب بيسأل طارق هو محتاج إيه ويقدر يدفع كام."
        },
        {
          "en": "Tarek says he needs a good camera and a strong battery for long work days.",
          "ar": "طارق بيقول إنه محتاج كاميرا كويسة وبطارية قوية لأيام شغل طويلة."
        },
        {
          "en": "He also wants a big screen because he reads many messages and emails every day.",
          "ar": "هو كمان عايز شاشة كبيرة عشان بيقرا رسايل وإيميلات كتير كل يوم."
        },
        {
          "en": "The assistant shows him three phones and explains the differences between them very clearly today.",
          "ar": "المساعد بيوريه تلات تليفونات وبيشرح الفروق بينهم بوضوح شديد النهاردة."
        },
        {
          "en": "The first phone is cheap but its camera is not very good for photos.",
          "ar": "أول تليفون رخيص بس كاميرته مش كويسة أوي للصور."
        },
        {
          "en": "The second phone is expensive and it has many things Tarek does not really need.",
          "ar": "تاني تليفون غالي وفيه حاجات كتير طارق مش محتاجها بجد."
        },
        {
          "en": "The third phone is in the middle and its price is good for his budget.",
          "ar": "تالت تليفون في النص وسعره كويس لميزانيته."
        },
        {
          "en": "Tarek holds it in his hand and he tries the camera and the screen carefully.",
          "ar": "طارق بيمسكه في إيده وبيجرب الكاميرا والشاشة بحرص."
        },
        {
          "en": "He takes a photo of his brother and the photo is clear and bright and nice.",
          "ar": "هو بياخد صورة لأخوه والصورة واضحة ومنورة وحلوة."
        },
        {
          "en": "Karim says this phone is a good choice and it can help Tarek at work.",
          "ar": "كريم بيقول التليفون ده اختيار كويس ويقدر يساعد طارق في الشغل."
        },
        {
          "en": "Tarek buys the phone and a cover to protect it and a new charger too.",
          "ar": "طارق بيشتري التليفون وجراب عشان يحميه وشاحن جديد كمان."
        },
        {
          "en": "At home he puts his old numbers into the new phone with help from Karim.",
          "ar": "في البيت بيحط أرقامه القديمة في التليفون الجديد بمساعدة من كريم."
        },
        {
          "en": "He calls his mother first and she is happy to hear his voice clearly now.",
          "ar": "هو بيتصل بأمه الأول وهي مبسوطة تسمع صوته بوضوح دلوقتي."
        },
        {
          "en": "Then he sends a photo of his children to his wife at her work office.",
          "ar": "بعدين بيبعت صورة ولاده لمراته في مكتب شغلها."
        },
        {
          "en": "His wife replies with a happy message and she sends him a heart and smile.",
          "ar": "مراته بترد برسالة سعيدة وبتبعت له قلب وابتسامة."
        },
        {
          "en": "In the evening Tarek learns new things on the phone from videos on the internet.",
          "ar": "بالليل طارق بيتعلم حاجات جديدة على التليفون من فيديوهات على الإنترنت."
        },
        {
          "en": "He learns how to use maps to find streets and shops in the city easily.",
          "ar": "هو بيتعلم إزاي يستخدم الخرايط عشان يلاقي شوارع ومحلات في المدينة بسهولة."
        },
        {
          "en": "He also learns how to save photos and send them to his family quickly.",
          "ar": "هو كمان بيتعلم إزاي يحفظ الصور ويبعتها لعيلته بسرعة."
        },
        {
          "en": "At work the next day his manager sees the new phone and asks about it.",
          "ar": "في الشغل تاني يوم مديره بيشوف التليفون الجديد وبيسأل عنه."
        },
        {
          "en": "Tarek shows him photos of products and he sends them to customers in minutes now.",
          "ar": "طارق بيوريه صور منتجات وبيبعتها للعملا في دقايق دلوقتي."
        },
        {
          "en": "Customers reply faster because the photos are clear and the messages arrive quickly every time.",
          "ar": "العملا بيردوا أسرع عشان الصور واضحة والرسايل بتوصل بسرعة كل مرة."
        },
        {
          "en": "Tarek feels more confident at work because his phone helps him do his job well.",
          "ar": "طارق بيحس بثقة أكتر في الشغل عشان تليفونه بيساعده يعمل شغله كويس."
        },
        {
          "en": "But he also learns to put the phone away at dinner time with his family.",
          "ar": "بس هو كمان بيتعلم يحط التليفون على جنب وقت العشا مع عيلته."
        },
        {
          "en": "His children want to play with the phone but he gives them books and toys.",
          "ar": "ولاده عايزين يلعبوا بالتليفون بس هو بيديلهم كتب ولعب."
        },
        {
          "en": "He says a phone is a tool for work and family not for all day.",
          "ar": "هو بيقول التليفون أداة للشغل والعيلة مش لطول اليوم."
        },
        {
          "en": "Every night he charges the phone in the living room not in his bedroom now.",
          "ar": "كل ليلة بيشحن التليفون في أوضة المعيشة مش في أوضة نومه دلوقتي."
        },
        {
          "en": "He sleeps better without messages and lights near his bed in the dark room.",
          "ar": "هو بينام أحسن من غير رسايل ونور قريب من سريره في الأوضة الضلمة."
        },
        {
          "en": "His old phone goes to his father because his father needs a simple phone only.",
          "ar": "تليفونه القديم بيروح لأبوه عشان أبوه محتاج تليفون بسيط بس."
        },
        {
          "en": "His father is happy with it and he calls Tarek every morning to say hello.",
          "ar": "أبوه مبسوط بيه وبيتصل بطارق كل صبح عشان يقول أهلًا."
        },
        {
          "en": "Tarek is glad he saved money and chose carefully and did not buy quickly.",
          "ar": "طارق مبسوط إنه حوش فلوس واختار بحرص وما اشتراش بسرعة."
        },
        {
          "en": "A new phone is nice but family time and good sleep are more important always.",
          "ar": "تليفون جديد حلو بس وقت العيلة والنوم الكويس أهم دايمًا."
        },
        {
          "en": "He uses his phone well and he keeps his life in balance every single day.",
          "ar": "هو بيستخدم تليفونه كويس وبيحافظ على توازن حياته كل يوم."
        }
      ],
      "keyWords": [
        {
          "en": "phone",
          "ar": "تليفون"
        },
        {
          "en": "screen",
          "ar": "شاشة"
        },
        {
          "en": "battery",
          "ar": "بطارية"
        },
        {
          "en": "camera",
          "ar": "كاميرا"
        },
        {
          "en": "charger",
          "ar": "شاحن"
        },
        {
          "en": "message",
          "ar": "رسالة"
        },
        {
          "en": "save money",
          "ar": "يحوش فلوس"
        },
        {
          "en": "confident",
          "ar": "واثق"
        }
      ],
      "question": {
        "q": "Why does Tarek need a new phone?",
        "qAr": "ليه طارق محتاج تليفون جديد؟",
        "options": [
          "His old phone is slow and broken",
          "He lost his phone",
          "His brother wants it"
        ],
        "answer": 0
      }
    },
    {
      "id": "a-day-at-the-office",
      "number": 10,
      "level": "A1",
      "title": "A Day at the Office",
      "titleAr": "يوم في المكتب",
      "icon": "🖥️",
      "summaryAr": "يوم شغل عادي في المكتب بين اجتماعات وإيميلات وزمايل.",
      "minutes": 5,
      "grammarIds": [
        "present-simple",
        "frequency-adverbs",
        "question-words"
      ],
      "sentences": [
        {
          "en": "Hassan works in an office in the centre of the city five days a week.",
          "ar": "حسن بيشتغل في مكتب في مركز المدينة خمس أيام في الأسبوع."
        },
        {
          "en": "He is an accountant and he works with numbers and papers and computers every day.",
          "ar": "هو محاسب وبيشتغل بالأرقام والورق والكمبيوترات كل يوم."
        },
        {
          "en": "His alarm rings at six thirty and he gets up and washes and gets dressed.",
          "ar": "المنبه بتاعه بيرن الساعة ستة ونص وبيقوم وبيغسل ويلبس هدومه."
        },
        {
          "en": "He eats a quick breakfast with his wife and he kisses his baby daughter goodbye.",
          "ar": "هو بياكل فطار سريع مع مراته وبيبوس بنته البيبي وهو ماشي."
        },
        {
          "en": "He takes the metro to work because traffic in the streets is very bad mornings.",
          "ar": "هو بياخد المترو للشغل عشان الزحمة في الشوارع وحشة أوي الصبح."
        },
        {
          "en": "The metro is full of people going to work and school in the early morning.",
          "ar": "المترو مليان ناس رايحين الشغل والمدرسة بدري الصبح."
        },
        {
          "en": "Hassan reads the news on his phone and he checks his emails on the train.",
          "ar": "حسن بيقرا الأخبار على تليفونه وبيشوف إيميلاته في القطر."
        },
        {
          "en": "He arrives at the office at eight thirty and he says hello to the guard.",
          "ar": "هو بيوصل المكتب الساعة تمانية ونص وبيقول أهلًا للحارس."
        },
        {
          "en": "His office is on the fourth floor and there is a lift in the building.",
          "ar": "مكتبه في الدور الرابع وفي أسانسير في العمارة."
        },
        {
          "en": "He opens his computer and he makes a list of jobs for the day ahead.",
          "ar": "هو بيفتح الكمبيوتر بتاعه وبيعمل ليستة شغل لليوم اللي جاي."
        },
        {
          "en": "First he answers important emails from his manager and from customers in other cities today.",
          "ar": "الأول بيرد على إيميلات مهمة من مديره ومن عملا في مدن تانية النهاردة."
        },
        {
          "en": "Then he checks numbers in a big file and he looks for mistakes very carefully.",
          "ar": "بعدين بيراجع أرقام في ملف كبير وبيدور على غلطات بحرص شديد."
        },
        {
          "en": "His colleague Amira sits next to him and she helps him with a difficult report.",
          "ar": "زميلته أميرة قاعدة جنبه وبتساعده في تقرير صعب."
        },
        {
          "en": "Amira is good with computers and she explains a new program to Hassan patiently today.",
          "ar": "أميرة كويسة في الكمبيوترات وبتشرح برنامج جديد لحسن بصبر النهاردة."
        },
        {
          "en": "At ten o'clock they have a meeting with their manager in a small meeting room.",
          "ar": "الساعة عشرة عندهم اجتماع مع مديرهم في أوضة اجتماعات صغيرة."
        },
        {
          "en": "The manager asks questions about money and plans and Hassan answers clearly and calmly always.",
          "ar": "المدير بيسأل أسئلة عن الفلوس والخطط وحسن بيرد بوضوح وهدوء دايمًا."
        },
        {
          "en": "After the meeting Hassan drinks coffee and he talks with colleagues in the kitchen area.",
          "ar": "بعد الاجتماع حسن بيشرب قهوة وبيتكلم مع زمايله في حتة المطبخ."
        },
        {
          "en": "They talk about work and football and their families and plans for the weekend ahead.",
          "ar": "بيتكلموا عن الشغل والكورة وعيلاتهم وخططهم لآخر الأسبوع اللي جاي."
        },
        {
          "en": "At one o'clock Hassan eats lunch in a small restaurant near the office building today.",
          "ar": "الساعة واحدة حسن بياكل الغدا في مطعم صغير قريب من عمارة المكتب النهاردة."
        },
        {
          "en": "He often eats rice and vegetables and chicken because it gives him energy for afternoon.",
          "ar": "هو كتير بياكل رز وخضار وفراخ عشان بيديله طاقة لبعد الضهر."
        },
        {
          "en": "Sometimes he brings food from home in a box his wife prepares for him.",
          "ar": "أحيانًا بيجيب أكل من البيت في علبة مراته بتجهزها ليه."
        },
        {
          "en": "In the afternoon he calls customers and he answers their questions about bills and payments.",
          "ar": "بعد الضهر بيتصل بالعملا وبيرد على أسئلتهم عن الفواتير والدفعات."
        },
        {
          "en": "Some calls are long and difficult but Hassan stays polite and patient with everyone always.",
          "ar": "بعض المكالمات طويلة وصعبة بس حسن بيفضل مؤدب وصبور مع كل الناس دايمًا."
        },
        {
          "en": "At four o'clock he writes a report and he sends it to his manager by email.",
          "ar": "الساعة أربعة بيكتب تقرير وبيبعته لمديره بالإيميل."
        },
        {
          "en": "He checks his list again and he finishes the last small jobs before going home.",
          "ar": "هو بيراجع الليستة بتاعته تاني وبيخلص آخر شغل صغير قبل ما يروح البيت."
        },
        {
          "en": "Before he leaves he cleans his desk and he turns off his computer for night.",
          "ar": "قبل ما يمشي بينضف مكتبه وبيطفي الكمبيوتر بتاعه لليل."
        },
        {
          "en": "He says goodbye to Amira and to the guard and he walks to the metro.",
          "ar": "هو بيقول مع السلامة لأميرة وللحارس وبيمشي للمترو."
        },
        {
          "en": "On the train home he is tired but he thinks about his baby daughter happily.",
          "ar": "في القطر للبيت هو تعبان بس بيفكر في بنته البيبي بسعادة."
        },
        {
          "en": "At home his wife welcomes him and the baby smiles and moves her small hands.",
          "ar": "في البيت مراته بترحب بيه والبيبي بتبتسم وبتحرك إيديها الصغيرة."
        },
        {
          "en": "Hassan holds his daughter and he forgets the tiredness of the long work day completely.",
          "ar": "حسن بيشيل بنته وبينسى تعب يوم الشغل الطويل خالص."
        },
        {
          "en": "They eat dinner together and his wife tells him about her day at home.",
          "ar": "بياكلوا العشا مع بعض ومراته بتحكي له عن يومها في البيت."
        },
        {
          "en": "After dinner Hassan helps wash dishes and he plays with his daughter on the carpet.",
          "ar": "بعد العشا حسن بيساعد يغسل الأطباق وبيلعب مع بنته على السجادة."
        },
        {
          "en": "He does not check work emails at night because family time is important to him.",
          "ar": "هو مش بيشوف إيميلات الشغل بالليل عشان وقت العيلة مهم ليه."
        },
        {
          "en": "At ten o'clock he goes to bed early because tomorrow is another busy work day.",
          "ar": "الساعة عشرة بيروح ينام بدري عشان بكرة يوم شغل مشغول تاني."
        },
        {
          "en": "His work is not always exciting but it is important and he does it well.",
          "ar": "شغله مش دايمًا مثير بس هو مهم وهو بيعمله كويس."
        },
        {
          "en": "He dreams of a better job one day but he is grateful for his job now.",
          "ar": "هو بيحلم بشغل أحسن في يوم من الأيام بس هو ممتن لشغله دلوقتي."
        },
        {
          "en": "A good day at the office ends with family and rest and hope for tomorrow.",
          "ar": "يوم كويس في المكتب بيخلص بالعيلة والراحة والأمل لبكرة."
        }
      ],
      "keyWords": [
        {
          "en": "office",
          "ar": "مكتب"
        },
        {
          "en": "accountant",
          "ar": "محاسب"
        },
        {
          "en": "metro",
          "ar": "مترو"
        },
        {
          "en": "colleague",
          "ar": "زميل"
        },
        {
          "en": "report",
          "ar": "تقرير"
        },
        {
          "en": "customer",
          "ar": "عميل"
        },
        {
          "en": "grateful",
          "ar": "ممتن"
        },
        {
          "en": "tired",
          "ar": "تعبان"
        }
      ],
      "question": {
        "q": "How does Hassan go to work?",
        "qAr": "حسن بيروح الشغل إزاي؟",
        "options": [
          "By car",
          "By metro",
          "By bus"
        ],
        "answer": 1
      }
    },
    {
      "id": "cooking-rice-and-chicken",
      "number": 11,
      "level": "A1",
      "title": "Cooking Rice and Chicken",
      "titleAr": "طبخ الرز والفراخ",
      "icon": "🍗",
      "summaryAr": "واحد بيتعلم يطبخ رز وفراخ لأول مرة في بيته.",
      "minutes": 5,
      "grammarIds": [
        "imperatives",
        "countable-uncountable",
        "quantifiers"
      ],
      "sentences": [
        {
          "en": "I usually eat dinner at my mother's house on Fridays.",
          "ar": "أنا عادةً باكل العشا عند أمي يوم الجمعة."
        },
        {
          "en": "This Friday, my mother is busy with her sister in town.",
          "ar": "الجمعة دي، أمي مشغولة مع أختها في المدينة."
        },
        {
          "en": "So I want to cook a simple dinner at home tonight.",
          "ar": "فأنا عايز أطبخ عشا بسيط في البيت الليلة دي."
        },
        {
          "en": "My favourite meal is rice with chicken and a green salad.",
          "ar": "أكلتي المفضلة هي الرز بالفراخ وسلطة خضرا."
        },
        {
          "en": "I have some rice, two chicken pieces, and fresh vegetables here.",
          "ar": "عندي شوية رز وقطعتين فراخ وخضار طازة هنا."
        },
        {
          "en": "First, I wash my hands with soap and warm water carefully.",
          "ar": "أول حاجة، بغسل إيدي بالصابون والمية الدافية كويس."
        },
        {
          "en": "Then I wash the rice in a big bowl three times.",
          "ar": "وبعدين بغسل الرز في طبق كبير تلات مرات."
        },
        {
          "en": "The water is white at first, but then it becomes clear.",
          "ar": "المية بتكون بيضا في الأول، بس بعد كده بتبقى صافية."
        },
        {
          "en": "I put the rice in a pot with water and salt.",
          "ar": "بحط الرز في حلة مع مية وملح."
        },
        {
          "en": "I need two cups of water for one cup of rice.",
          "ar": "أنا محتاج كوبايتين مية لكوباية رز واحدة."
        },
        {
          "en": "I put the pot on the cooker and wait for bubbles.",
          "ar": "بحط الحلة على البوتاجاز وبستنى الفقاعات تظهر."
        },
        {
          "en": "When the water boils, I turn the heat down very low.",
          "ar": "لما المية تغلي، بوطّي النار على الآخر."
        },
        {
          "en": "I cover the pot and leave the rice for fifteen minutes.",
          "ar": "بغطي الحلة وبسيب الرز لمدة خمستاشر دقيقة."
        },
        {
          "en": "Now I wash the chicken pieces under cold water in the sink.",
          "ar": "دلوقتي بغسل قطع الفراخ تحت مية ساقعة في الحوض."
        },
        {
          "en": "I dry them with clean paper and put them on a plate.",
          "ar": "بنشفهم بورق نضيف وبحطهم على طبق."
        },
        {
          "en": "I add salt, black pepper, and a little garlic powder on top.",
          "ar": "بحط ملح وفلفل أسود وشوية بودرة توم على الوش."
        },
        {
          "en": "I also add lemon juice because it gives a fresh taste.",
          "ar": "وبحط كمان عصير ليمون عشان بيدي طعم منعش."
        },
        {
          "en": "I heat some oil in a wide pan on medium heat.",
          "ar": "بسخّن شوية زيت في طاسة واسعة على نار متوسطة."
        },
        {
          "en": "I put the chicken in the pan and hear a loud sound.",
          "ar": "بحط الفراخ في الطاسة وبسمع صوت عالي."
        },
        {
          "en": "The chicken smells wonderful after only a few minutes of cooking.",
          "ar": "ريحة الفراخ بتبقى حلوة أوي بعد كام دقيقة بس من الطبخ."
        },
        {
          "en": "I turn the pieces over so both sides become golden brown.",
          "ar": "بقلب القطع عشان الجنبين يبقوا لونهم دهبي."
        },
        {
          "en": "I cook the chicken slowly because thick pieces need more time.",
          "ar": "بطبخ الفراخ على مهل عشان القطع التخينة محتاجة وقت أكتر."
        },
        {
          "en": "While I wait, I make a salad with tomatoes and cucumbers.",
          "ar": "وأنا مستني، بعمل سلطة بالطماطم والخيار."
        },
        {
          "en": "I cut the vegetables into small pieces with a sharp knife.",
          "ar": "بقطع الخضار قطع صغيرة بسكينة حامية."
        },
        {
          "en": "I add some onion, lemon, salt, and a spoon of oil.",
          "ar": "بحط شوية بصل وليمون وملح ومعلقة زيت."
        },
        {
          "en": "My kitchen is small, but everything is clean and in order.",
          "ar": "مطبخي صغير، بس كل حاجة نضيفة ومرتبة."
        },
        {
          "en": "I look at the rice and see small holes on top.",
          "ar": "ببص على الرز وبلاقي خروم صغيرة على الوش."
        },
        {
          "en": "The rice is soft, white, and ready to eat now.",
          "ar": "الرز طري وأبيض وجاهز للأكل دلوقتي."
        },
        {
          "en": "I check the chicken with a fork to see inside.",
          "ar": "بشيّك على الفراخ بشوكة عشان أشوفها من جوّه."
        },
        {
          "en": "There is no pink colour, so the chicken is cooked well.",
          "ar": "مافيش لون بينك، فالفراخ استوت كويس."
        },
        {
          "en": "I turn off the cooker and put the food on plates.",
          "ar": "بطفي البوتاجاز وبحط الأكل في أطباق."
        },
        {
          "en": "I put rice on one side and chicken on the other.",
          "ar": "بحط الرز على جنب والفراخ على الجنب التاني."
        },
        {
          "en": "The salad goes in a small bowl next to my plate.",
          "ar": "السلطة بتروح في طبق صغير جنب طبقي."
        },
        {
          "en": "I pour a glass of cold water and sit down.",
          "ar": "بصب كوباية مية ساقعة وبقعد."
        },
        {
          "en": "The first bite is hot, salty, and really very delicious tonight.",
          "ar": "أول قضمة سخنة ومالحة ولذيذة أوي فعلًا الليلة دي."
        },
        {
          "en": "I feel proud because I cook this meal without any help.",
          "ar": "حاسس بالفخر عشان طبخت الأكلة دي من غير أي مساعدة."
        },
        {
          "en": "My phone rings, and my mother asks about my dinner tonight.",
          "ar": "تليفوني بيرن، وأمي بتسألني عن عشايا الليلة دي."
        },
        {
          "en": "I tell her about the rice, chicken, and fresh salad proudly.",
          "ar": "بحكيلها عن الرز والفراخ والسلطة الطازة بفخر."
        },
        {
          "en": "She laughs and says she wants to taste it soon.",
          "ar": "هي بتضحك وبتقول إنها عايزة تدوقه قريب."
        },
        {
          "en": "I promise to cook the same meal for her next week.",
          "ar": "بوعدها إني أطبخ نفس الأكلة ليها الأسبوع الجاي."
        },
        {
          "en": "After dinner, I wash the plates, pot, and pan in the sink.",
          "ar": "بعد العشا، بغسل الأطباق والحلة والطاسة في الحوض."
        },
        {
          "en": "I clean the table and put the extra rice in the fridge.",
          "ar": "بنضف الترابيزة وبحط الرز الزيادة في التلاجة."
        },
        {
          "en": "Cooking at home is cheaper and healthier than eating in restaurants.",
          "ar": "الطبخ في البيت أرخص وأصح من الأكل في المطاعم."
        },
        {
          "en": "It also makes my small flat feel warm and comfortable tonight.",
          "ar": "وكمان بيخلي شقتي الصغيرة تحس بالدفا والراحة الليلة دي."
        },
        {
          "en": "Tomorrow, I want to learn how to make vegetable soup too.",
          "ar": "بكرة، عايز أتعلم إزاي أعمل شوربة خضار كمان."
        },
        {
          "en": "I think about my grandmother, because she taught my mother how to cook rice with patience and love every day.",
          "ar": "بفكر في جدتي، عشان هي علّمت أمي إزاي تطبخ الرز بصبر وحب كل يوم."
        },
        {
          "en": "She always said good food needs clean hands, fresh ingredients, enough time, and a calm heart in the kitchen always.",
          "ar": "هي دايمًا قالت إن الأكل الحلو محتاج إيدين نضيفة ومكونات طازة ووقت كافي وقلب هادي في المطبخ دايمًا."
        },
        {
          "en": "I write the recipe in my notebook so I can remember the amounts of water, salt, oil, and spices correctly.",
          "ar": "بكتب الوصفة في الكشكول بتاعي عشان أفتكر مقادير المية والملح والزيت والتوابل صح."
        },
        {
          "en": "Next time, I want to add carrots and peas to the rice because they add colour, sweetness, and healthy vitamins too.",
          "ar": "المرة الجاية، عايز أضيف جزر وبسلة للرز عشان بيضيفوا لون وحلاوة وفيتامينات صحية كمان."
        },
        {
          "en": "For now, I am happy, full, and ready for some tea.",
          "ar": "دلوقتي، أنا مبسوط وشبعان وجاهز لشوية شاي."
        }
      ],
      "keyWords": [
        {
          "en": "rice",
          "ar": "رز"
        },
        {
          "en": "chicken",
          "ar": "فراخ"
        },
        {
          "en": "pot",
          "ar": "حلة"
        },
        {
          "en": "boil",
          "ar": "يغلي"
        },
        {
          "en": "heat",
          "ar": "نار / حرارة"
        },
        {
          "en": "salad",
          "ar": "سلطة"
        },
        {
          "en": "delicious",
          "ar": "لذيذ"
        },
        {
          "en": "fridge",
          "ar": "تلاجة"
        }
      ],
      "question": {
        "q": "Why does he cook at home this Friday?",
        "qAr": "ليه هو بيطبخ في البيت الجمعة دي؟",
        "options": [
          "His mother is busy.",
          "His kitchen is new.",
          "He has no money."
        ],
        "answer": 0
      }
    },
    {
      "id": "the-football-match",
      "number": 12,
      "level": "A1",
      "title": "The Football Match",
      "titleAr": "ماتش الكورة",
      "icon": "⚽",
      "summaryAr": "أصحاب بيتفرجوا على ماتش كورة مهم في الاستاد.",
      "minutes": 5,
      "grammarIds": [
        "present-continuous",
        "present-simple",
        "can-could"
      ],
      "sentences": [
        {
          "en": "My friends and I love football more than any other sport.",
          "ar": "أنا وأصحابي بنحب الكورة أكتر من أي رياضة تانية."
        },
        {
          "en": "Every Saturday, we play together in a small park near home.",
          "ar": "كل يوم سبت، بنلعب مع بعض في جنينة صغيرة جنب البيت."
        },
        {
          "en": "But today is different because there is a big match tonight.",
          "ar": "بس النهاردة مختلف عشان فيه ماتش كبير الليلة دي."
        },
        {
          "en": "Our city team is playing against a strong team from Cairo.",
          "ar": "فريق مدينتنا بيلعب ضد فريق قوي من القاهرة."
        },
        {
          "en": "My friend Omar has four tickets for the stadium this evening.",
          "ar": "صاحبي عمر معاه أربع تذاكر للاستاد الليلة دي."
        },
        {
          "en": "He gives one ticket to me and two to our friends.",
          "ar": "هو بيديني تذكرة واحدة واتنين لأصحابنا."
        },
        {
          "en": "We meet at the bus stop at five o'clock in the afternoon.",
          "ar": "بنتقابل عند موقف الأتوبيس الساعة خمسة العصر."
        },
        {
          "en": "Everyone wears a red shirt because red is our team's colour.",
          "ar": "كل واحد لابس تيشيرت أحمر عشان الأحمر هو لون فريقنا."
        },
        {
          "en": "The bus is full of happy fans singing songs about football.",
          "ar": "الأتوبيس مليان مشجعين مبسوطين بيغنوا أغاني عن الكورة."
        },
        {
          "en": "We arrive at the stadium and see thousands of people outside.",
          "ar": "بنوصل الاستاد وبنشوف آلاف الناس برّه."
        },
        {
          "en": "A man at the gate checks our tickets and smiles warmly.",
          "ar": "راجل عند البوابة بيشيّك على تذاكرنا وبيبتسم بلطف."
        },
        {
          "en": "Our seats are high, but we can see the field clearly.",
          "ar": "كراسينا عالية، بس نقدر نشوف الملعب بوضوح."
        },
        {
          "en": "The grass is green, bright, and perfect under the strong lights.",
          "ar": "العشب أخضر ومنوّر ومثالي تحت الأنوار القوية."
        },
        {
          "en": "Players from both teams run onto the field and wave.",
          "ar": "اللعيبة من الفريقين بيجروا على الملعب ويلوّحوا."
        },
        {
          "en": "The crowd claps loudly and shouts the names of favourite players.",
          "ar": "الجمهور بيسقّف بصوت عالي وبيهتف بأسامي اللعيبة المفضلين."
        },
        {
          "en": "The referee blows his whistle, and the match starts at seven.",
          "ar": "الحكم بيصفّر، والماتش بيبدأ الساعة سبعة."
        },
        {
          "en": "Our team attacks first, but the other goalkeeper saves the ball.",
          "ar": "فريقنا بيهاجم الأول، بس حارس المرمى التاني بيصد الكورة."
        },
        {
          "en": "Then the Cairo team runs fast and almost scores a goal.",
          "ar": "وبعدين فريق القاهرة بيجري بسرعة وكان هيجيب جون تقريبًا."
        },
        {
          "en": "My heart beats quickly because the game is very exciting tonight.",
          "ar": "قلبي بيدق بسرعة عشان الماتش مثير أوي الليلة دي."
        },
        {
          "en": "Omar stands up and shouts, but nobody hears him clearly.",
          "ar": "عمر بيقف وبيزعّق، بس محدش سامعه بوضوح."
        },
        {
          "en": "After twenty minutes, our best player kicks the ball very hard.",
          "ar": "بعد عشرين دقيقة، أحسن لاعب عندنا بيشوط الكورة بقوة أوي."
        },
        {
          "en": "The ball flies into the net, and everyone jumps with joy.",
          "ar": "الكورة بتطير في الشبكة، وكل الناس بتنط من الفرحة."
        },
        {
          "en": "We hug each other and sing with thousands of other fans.",
          "ar": "بنحضن بعض وبنغني مع آلاف المشجعين التانيين."
        },
        {
          "en": "The score is one-nil, and we feel proud of our team.",
          "ar": "النتيجة واحد صفر، وحاسين بالفخر بفريقنا."
        },
        {
          "en": "Before half-time, the other team scores and makes the score equal.",
          "ar": "قبل نهاية الشوط الأول، الفريق التاني بيجيب جون وبيتعادل."
        },
        {
          "en": "Now the stadium is quiet, and some fans look very worried.",
          "ar": "دلوقتي الاستاد هادي، وبعض المشجعين شكلهم قلقانين أوي."
        },
        {
          "en": "During the break, we buy cold drinks and small cheese sandwiches.",
          "ar": "في الاستراحة، بنشتري مشروبات ساقعة وساندويتشات جبنة صغيرة."
        },
        {
          "en": "We talk about the goals and hope for another one soon.",
          "ar": "بنتكلم عن الأهداف وبنتمنى جون تاني قريب."
        },
        {
          "en": "The second half begins, and both teams play with great energy.",
          "ar": "الشوط التاني بيبدأ، والفريقين بيلعبوا بطاقة كبيرة."
        },
        {
          "en": "Our defenders are strong, and our goalkeeper stops two dangerous balls.",
          "ar": "مدافعينا أقويا، وحارس المرمى بتاعنا بيصد كورتين خطرين."
        },
        {
          "en": "Ten minutes before the end, a young player gets the ball.",
          "ar": "قبل النهاية بعشر دقايق، لاعب شاب بياخد الكورة."
        },
        {
          "en": "He runs past two players and kicks with his left foot.",
          "ar": "هو بيعدي من لاعبين وبيشوط برجله الشمال."
        },
        {
          "en": "The ball goes into the corner, and the crowd goes crazy.",
          "ar": "الكورة بتروح في الزاوية، والجمهور بيجنّن."
        },
        {
          "en": "We scream, clap, and wave our red flags in the air.",
          "ar": "بنصرخ وبنسقّف وبنلوّح بأعلامنا الحمرا في الهوا."
        },
        {
          "en": "The other team tries hard, but time is almost finished now.",
          "ar": "الفريق التاني بيحاول جامد، بس الوقت قرب يخلص دلوقتي."
        },
        {
          "en": "Finally, the referee blows the whistle three times to end it.",
          "ar": "أخيرًا، الحكم بيصفّر تلات مرات عشان ينهي الماتش."
        },
        {
          "en": "Our team wins two-one, and the players celebrate on the field.",
          "ar": "فريقنا بيكسب اتنين واحد، واللعيبة بيحتفلوا في الملعب."
        },
        {
          "en": "We take photos together and send them to our families happily.",
          "ar": "بنتصور مع بعض وبنبعت الصور لعائلاتنا بسعادة."
        },
        {
          "en": "Outside the stadium, people sing and dance in the busy street.",
          "ar": "برّه الاستاد، الناس بتغني وبترقص في الشارع الزحمة."
        },
        {
          "en": "We walk home slowly because the buses are very full tonight.",
          "ar": "بنمشي للبيت على مهل عشان الأتوبيسات مليانة أوي الليلة دي."
        },
        {
          "en": "I am tired, but I cannot stop smiling about the match.",
          "ar": "أنا تعبان، بس مش قادر أبطل ابتسام بسبب الماتش."
        },
        {
          "en": "Football brings friends and strangers together in a wonderful way.",
          "ar": "الكورة بتجمع الأصحاب والغربا مع بعض بطريقة رائعة."
        },
        {
          "en": "Next Saturday, we want to play in the park again together.",
          "ar": "السبت الجاي، عايزين نلعب في الجنينة تاني مع بعض."
        },
        {
          "en": "On the way home, we talk about the best players, the two goals, and the noisy fans around us all evening.",
          "ar": "وإحنا راجعين البيت، بنتكلم عن أحسن اللعيبة والجونين والمشجعين اللي عاملين دوشة حوالينا طول الليل."
        },
        {
          "en": "Omar says our young player is fast, brave, and clever, and he is going to become famous one day soon.",
          "ar": "عمر بيقول إن لاعبنا الشاب سريع وشجاع وذكي، وإنه هيبقى مشهور في يوم قريب."
        },
        {
          "en": "I agree with him because the player worked hard for the team and never stopped running during the whole match.",
          "ar": "أنا موافق معاه عشان اللاعب اشتغل جامد عشان الفريق وما وقفش جري طول الماتش كله."
        },
        {
          "en": "At home, my father asks about the match, and I tell him the story from the beginning to the end.",
          "ar": "في البيت، أبويا بيسأل عن الماتش، وبحكيله الحكاية من الأول للآخر."
        },
        {
          "en": "He laughs and says he wants to come with us to the stadium for the next big match this month.",
          "ar": "هو بيضحك وبيقول إنه عايز ييجي معانا الاستاد للماتش الكبير الجاي الشهر ده."
        },
        {
          "en": "Maybe one day, we can play in a real stadium too.",
          "ar": "يمكن في يوم من الأيام، نقدر نلعب في استاد حقيقي كمان."
        }
      ],
      "keyWords": [
        {
          "en": "match",
          "ar": "ماتش"
        },
        {
          "en": "team",
          "ar": "فريق"
        },
        {
          "en": "stadium",
          "ar": "استاد"
        },
        {
          "en": "ticket",
          "ar": "تذكرة"
        },
        {
          "en": "goalkeeper",
          "ar": "حارس مرمى"
        },
        {
          "en": "referee",
          "ar": "حكم"
        },
        {
          "en": "crowd",
          "ar": "جمهور"
        },
        {
          "en": "win",
          "ar": "يكسب"
        }
      ],
      "question": {
        "q": "What is the final score?",
        "qAr": "إيه النتيجة النهائية؟",
        "options": [
          "One-nil",
          "Two-one",
          "Two-two"
        ],
        "answer": 1
      }
    },
    {
      "id": "a-letter-from-my-sister",
      "number": 13,
      "level": "A1",
      "title": "A Letter from My Sister",
      "titleAr": "جواب من أختي",
      "icon": "✉️",
      "summaryAr": "جواب من أخت عايشة برّه بيحكي عن حياتها الجديدة.",
      "minutes": 5,
      "grammarIds": [
        "present-simple",
        "possessives",
        "there-is-are"
      ],
      "sentences": [
        {
          "en": "My sister Salma lives in Canada with her husband and baby.",
          "ar": "أختي سلمى عايشة في كندا مع جوزها والبيبي بتاعها."
        },
        {
          "en": "She moved there two years ago for a new teaching job.",
          "ar": "هي نقلت هناك من سنتين عشان شغل تدريس جديد."
        },
        {
          "en": "We talk on the phone, but letters feel more special somehow.",
          "ar": "بنتكلم في التليفون، بس الجوابات بتحسسني إنها مميزة أكتر."
        },
        {
          "en": "This morning, the postman brings a white envelope to our door.",
          "ar": "الصبح ده، ساعي البريد بيجيب ظرف أبيض لبابنا."
        },
        {
          "en": "My name is on the front in Salma's beautiful blue handwriting.",
          "ar": "اسمي مكتوب على الوش بخط سلمى الأزرق الجميل."
        },
        {
          "en": "I make a cup of tea and sit near the window.",
          "ar": "بعمل كوباية شاي وبقعد جنب الشباك."
        },
        {
          "en": "Inside the envelope, there are three pages and a small photo.",
          "ar": "جوّه الظرف، فيه تلات صفحات وصورة صغيرة."
        },
        {
          "en": "The photo shows Salma, her husband, and their smiling baby girl.",
          "ar": "الصورة بتوّري سلمى وجوزها وبنتهم البيبي اللي بتضحك."
        },
        {
          "en": "Their baby, Nour, has big dark eyes and soft black hair.",
          "ar": "البيبي بتاعتهم، نور، عندها عيون سودا كبيرة وشعر أسود ناعم."
        },
        {
          "en": "Salma writes that Nour now sleeps through the whole night peacefully.",
          "ar": "سلمى بتكتب إن نور دلوقتي بتنام طول الليل بهدوء."
        },
        {
          "en": "She also laughs when her father makes funny faces at her.",
          "ar": "هي كمان بتضحك لما أبوها يعمل وشوش مضحكة ليها."
        },
        {
          "en": "Their flat is small, but it is warm and full of light.",
          "ar": "شقتهم صغيرة، بس دافية ومليانة نور."
        },
        {
          "en": "There is a park near their building with tall green trees.",
          "ar": "فيه جنينة جنب العمارة بتاعتهم فيها شجر أخضر طويل."
        },
        {
          "en": "Every morning, Salma walks there with Nour in a blue pushchair.",
          "ar": "كل صبح، سلمى بتمشي هناك مع نور في عربية أطفال زرقا."
        },
        {
          "en": "The weather in Canada is cold, and snow covers the streets.",
          "ar": "الجو في كندا ساقع، والتلج بيغطي الشوارع."
        },
        {
          "en": "Salma wears a thick coat, warm gloves, and strong winter boots.",
          "ar": "سلمى بتلبس بالطو تقيل وجوانتي دافي وبوت شتوي قوي."
        },
        {
          "en": "She misses Egyptian food, especially our mother's rice and chicken.",
          "ar": "هي مفتقدة الأكل المصري، خصوصًا رز وفراخ أمنا."
        },
        {
          "en": "Sometimes she cooks Egyptian meals for her friends at home.",
          "ar": "أحيانًا بتطبخ أكلات مصرية لأصحابها في البيت."
        },
        {
          "en": "Her friends love her food and ask for the recipes often.",
          "ar": "أصحابها بيحبوا أكلها وبيطلبوا الوصفات كتير."
        },
        {
          "en": "Salma teaches Arabic and English at a school near her flat.",
          "ar": "سلمى بتدرّس عربي وإنجليزي في مدرسة جنب شقتها."
        },
        {
          "en": "Her students are kind, curious, and always ask about Egypt.",
          "ar": "طلبتها طيبين وفضوليين ودايمًا بيسألوا عن مصر."
        },
        {
          "en": "She shows them photos of the Nile, pyramids, and busy markets.",
          "ar": "هي بتوّريهم صور النيل والأهرامات والأسواق الزحمة."
        },
        {
          "en": "Her husband works in a hospital and helps sick people daily.",
          "ar": "جوزها بيشتغل في مستشفى وبيساعد الناس المرضى كل يوم."
        },
        {
          "en": "They are busy, but they always eat dinner together at home.",
          "ar": "هم مشغولين، بس دايمًا بياكلوا العشا مع بعض في البيت."
        },
        {
          "en": "Salma writes that she thinks about our family every single day.",
          "ar": "سلمى بتكتب إنها بتفكر في عيلتنا كل يوم."
        },
        {
          "en": "She misses our mother's voice and my terrible jokes very much.",
          "ar": "هي مفتقدة صوت أمنا ونكتي الوحشة أوي."
        },
        {
          "en": "I laugh when I read that part of her letter.",
          "ar": "بضحك لما بقرا الجزء ده من جوابها."
        },
        {
          "en": "Then I feel tears in my eyes because I miss her.",
          "ar": "وبعدين بحس بدموع في عيوني عشان هي وحشاني."
        },
        {
          "en": "The good news is at the end of the third page.",
          "ar": "الخبر الحلو في آخر الصفحة التالتة."
        },
        {
          "en": "Salma and her family plan to visit Egypt next summer together.",
          "ar": "سلمى وعيلتها مخططين يزوروا مصر الصيف الجاي مع بعض."
        },
        {
          "en": "They want to stay with us for three whole weeks.",
          "ar": "هم عايزين يقعدوا عندنا تلات أسابيع كاملين."
        },
        {
          "en": "Nour is going to meet her grandmother for the first time.",
          "ar": "نور هتقابل جدتها لأول مرة."
        },
        {
          "en": "Our mother does not know yet, so it is a surprise.",
          "ar": "أمنا لسه ما تعرفش، فدي مفاجأة."
        },
        {
          "en": "Salma asks me to keep the secret until her next call.",
          "ar": "سلمى بتطلب مني أحافظ على السر لحد مكالمتها الجاية."
        },
        {
          "en": "I put the photo on the fridge with a small red magnet.",
          "ar": "بحط الصورة على التلاجة بمغناطيس أحمر صغير."
        },
        {
          "en": "Every time I open the fridge, I see Nour's happy face.",
          "ar": "كل مرة بفتح التلاجة، بشوف وش نور السعيد."
        },
        {
          "en": "In the evening, I write a long letter back to Salma.",
          "ar": "بالليل، بكتب جواب طويل ردًا على سلمى."
        },
        {
          "en": "I tell her about my work, our parents, and our street.",
          "ar": "بحكيلها عن شغلي وأهلنا وشارعنا."
        },
        {
          "en": "I also tell her that her old room is still ready.",
          "ar": "وبقولها كمان إن أوضتها القديمة لسه جاهزة."
        },
        {
          "en": "Letters take time, but they carry love across long distances.",
          "ar": "الجوابات بتاخد وقت، بس بتحمل الحب عبر مسافات طويلة."
        },
        {
          "en": "I put my letter in an envelope and write her address.",
          "ar": "بحط جوابي في ظرف وبكتب عنوانها."
        },
        {
          "en": "Tomorrow morning, I am taking it to the post office early.",
          "ar": "بكرة الصبح، هاخده مكتب البريد بدري."
        },
        {
          "en": "I read her letter again slowly in the evening because every line makes me feel close to her and her baby.",
          "ar": "بقرا جوابها تاني على مهل بالليل عشان كل سطر بيخليني أحس إني قريب منها ومن البيبي بتاعها."
        },
        {
          "en": "She writes about snow, work, and home, but I can hear her voice and her laugh in every word clearly.",
          "ar": "هي بتكتب عن التلج والشغل والبيت، بس أقدر أسمع صوتها وضحكتها في كل كلمة بوضوح."
        },
        {
          "en": "I imagine Nour in her blue pushchair, looking at the trees and smiling at people in the cold white park.",
          "ar": "بتخيل نور في عربية الأطفال الزرقا بتاعتها، بتبص على الشجر وبتبتسم للناس في الجنينة البيضا الساقعة."
        },
        {
          "en": "Our mother asks why I am smiling at the fridge, and I quickly say the photo is very sweet today.",
          "ar": "أمنا بتسأل ليه أنا مبتسم للتلاجة، وبقول بسرعة إن الصورة حلوة أوي النهاردة."
        },
        {
          "en": "It is hard to keep a happy secret, but I want to see her face when Salma calls us soon.",
          "ar": "صعب أحافظ على سر سعيد، بس عايز أشوف وشها لما سلمى تكلمنا قريب."
        },
        {
          "en": "In my letter, I also ask Salma to bring warm clothes for Nour because Egyptian summer nights can be cool sometimes.",
          "ar": "في جوابي، بطلب من سلمى كمان تجيب هدوم دافية لنور عشان ليالي الصيف في مصر ممكن تبقى باردة أحيانًا."
        },
        {
          "en": "Distance is hard, but family love is stronger than distance.",
          "ar": "البعد صعب، بس حب العيلة أقوى من البعد."
        }
      ],
      "keyWords": [
        {
          "en": "letter",
          "ar": "جواب"
        },
        {
          "en": "envelope",
          "ar": "ظرف"
        },
        {
          "en": "photo",
          "ar": "صورة"
        },
        {
          "en": "miss",
          "ar": "يفتقد / يوحشه"
        },
        {
          "en": "snow",
          "ar": "تلج"
        },
        {
          "en": "secret",
          "ar": "سر"
        },
        {
          "en": "surprise",
          "ar": "مفاجأة"
        },
        {
          "en": "distance",
          "ar": "مسافة / بعد"
        }
      ],
      "question": {
        "q": "What is Salma's good news?",
        "qAr": "إيه الخبر الحلو بتاع سلمى؟",
        "options": [
          "She has a new car.",
          "She plans to visit Egypt.",
          "She has a new flat."
        ],
        "answer": 1
      }
    },
    {
      "id": "the-quiet-cafe",
      "number": 14,
      "level": "A1",
      "title": "The Quiet Café",
      "titleAr": "الكافيه الهادي",
      "icon": "☕",
      "summaryAr": "مكان هادي للقهوة والقراية بعيد عن زحمة المدينة.",
      "minutes": 5,
      "grammarIds": [
        "there-is-are",
        "prepositions",
        "present-simple"
      ],
      "sentences": [
        {
          "en": "There is a small café at the end of my street.",
          "ar": "فيه كافيه صغير في آخر الشارع بتاعي."
        },
        {
          "en": "It is between a bookshop and an old bakery with blue doors.",
          "ar": "هو بين مكتبة ومخبز قديم أبوابه زرقا."
        },
        {
          "en": "Many people walk past it, but few people go inside.",
          "ar": "ناس كتير بتعدي من جنبه، بس قليل اللي بيدخل جوّه."
        },
        {
          "en": "I go there every morning before work for a quiet coffee.",
          "ar": "بروح هناك كل صبح قبل الشغل عشان قهوة هادية."
        },
        {
          "en": "The café has six wooden tables and comfortable green chairs inside.",
          "ar": "الكافيه فيه ست ترابيزات خشب وكراسي خضرا مريحة جوّه."
        },
        {
          "en": "There are books on shelves along the wall near the window.",
          "ar": "فيه كتب على رفوف على الحيطة جنب الشباك."
        },
        {
          "en": "Soft music plays quietly, and the air smells of fresh coffee.",
          "ar": "موسيقى هادية شغالة بهدوء، والهوا ريحته قهوة طازة."
        },
        {
          "en": "The owner, Mr. Adel, is a kind man with grey hair.",
          "ar": "صاحب المكان، أستاذ عادل، راجل طيب شعره رمادي."
        },
        {
          "en": "He knows my name and always asks about my family kindly.",
          "ar": "هو عارف اسمي ودايمًا بيسأل عن عيلتي بلطف."
        },
        {
          "en": "He remembers that I like my coffee with a little milk.",
          "ar": "هو فاكر إني بحب قهوتي بشوية لبن."
        },
        {
          "en": "Sometimes I order tea with mint and a warm cheese croissant.",
          "ar": "أحيانًا بطلب شاي بالنعناع وكرواسون جبنة سخن."
        },
        {
          "en": "The croissants come from the bakery next door every single morning.",
          "ar": "الكرواسون بييجي من المخبز اللي جنبنا كل صبح."
        },
        {
          "en": "My favourite table is in the corner, next to the window.",
          "ar": "ترابيزتي المفضلة في الركن، جنب الشباك."
        },
        {
          "en": "From there, I can watch people walking in the street outside.",
          "ar": "من هناك، أقدر أتفرج على الناس وهي ماشية في الشارع برّه."
        },
        {
          "en": "An old woman feeds cats near the door every morning.",
          "ar": "ست كبيرة بتأكّل القطط جنب الباب كل صبح."
        },
        {
          "en": "A young student studies English at the table opposite me daily.",
          "ar": "طالب شاب بيذاكر إنجليزي على الترابيزة اللي قدامي كل يوم."
        },
        {
          "en": "He writes new words in a notebook and repeats them quietly.",
          "ar": "هو بيكتب كلمات جديدة في كشكول وبيكررها بهدوء."
        },
        {
          "en": "Sometimes we smile at each other, but we rarely talk much.",
          "ar": "أحيانًا بنبتسم لبعض، بس نادرًا ما بنتكلم كتير."
        },
        {
          "en": "The café is a good place to read, think, and relax.",
          "ar": "الكافيه مكان كويس للقراية والتفكير والاسترخاء."
        },
        {
          "en": "My phone stays in my bag while I drink my coffee.",
          "ar": "تليفوني بيبقى في شنطتي وأنا بشرب قهوتي."
        },
        {
          "en": "For thirty minutes, there is no noise, hurry, or bad news.",
          "ar": "لمدة تلاتين دقيقة، مافيش دوشة ولا استعجال ولا أخبار وحشة."
        },
        {
          "en": "I read a few pages of a novel or the morning newspaper.",
          "ar": "بقرا كام صفحة من رواية أو جريدة الصبح."
        },
        {
          "en": "Mr. Adel sometimes gives me a free biscuit with my coffee.",
          "ar": "أستاذ عادل أحيانًا بيديني بسكوتة مجانًا مع قهوتي."
        },
        {
          "en": "He says a small gift makes the morning sweeter for everyone.",
          "ar": "هو بيقول إن هدية صغيرة بتخلي الصبح أحلى للكل."
        },
        {
          "en": "On rainy days, the windows become foggy and the café feels warmer.",
          "ar": "في أيام المطر، الشبابيك بتبقى مشبرة والكافيه بيحس بالدفا أكتر."
        },
        {
          "en": "People come in with wet coats and order hot drinks quickly.",
          "ar": "الناس بتدخل ببالطوهات مبلولة وبتطلب مشروبات سخنة بسرعة."
        },
        {
          "en": "In summer, there are two small tables outside under a tree.",
          "ar": "في الصيف، فيه ترابيزتين صغيرين برّه تحت شجرة."
        },
        {
          "en": "I sit there in the shade and enjoy the cool morning air.",
          "ar": "بقعد هناك في الضل وبستمتع بهوا الصبح البارد."
        },
        {
          "en": "The café is not famous, expensive, or modern in any way.",
          "ar": "الكافيه مش مشهور ولا غالي ولا عصري بأي شكل."
        },
        {
          "en": "But it has something special that big places often do not.",
          "ar": "بس فيه حاجة مميزة الأماكن الكبيرة غالبًا ما عندهاش."
        },
        {
          "en": "It has time, quiet, and people who care about each other.",
          "ar": "فيه وقت وهدوء وناس بيهتموا ببعض."
        },
        {
          "en": "Last week, Mr. Adel was ill and the café was closed.",
          "ar": "الأسبوع اللي فات، أستاذ عادل كان تعبان والكافيه كان مقفول."
        },
        {
          "en": "My morning felt empty without my coffee and my corner table.",
          "ar": "صبحي حس بالفراغ من غير قهوتي وترابيزة الركن بتاعتي."
        },
        {
          "en": "I bought coffee from a big shop, but it tasted different.",
          "ar": "اشتريت قهوة من محل كبير، بس طعمها كان مختلف."
        },
        {
          "en": "Today, the café is open again, and Mr. Adel looks better.",
          "ar": "النهاردة، الكافيه مفتوح تاني، وأستاذ عادل شكله أحسن."
        },
        {
          "en": "I bring him flowers and tell him we missed him greatly.",
          "ar": "بجيبله ورد وبقوله إننا افتقدناه أوي."
        },
        {
          "en": "He smiles and makes my coffee exactly as I like it.",
          "ar": "هو بيبتسم وبيعمل قهوتي بالظبط زي ما بحبها."
        },
        {
          "en": "Some places become part of your life without you noticing it.",
          "ar": "بعض الأماكن بتبقى جزء من حياتك من غير ما تلاحظ."
        },
        {
          "en": "This quiet café is one of those places for me now.",
          "ar": "الكافيه الهادي ده واحد من الأماكن دي بالنسبة لي دلوقتي."
        },
        {
          "en": "In the morning, students, workers, and old neighbours all find a quiet corner and a friendly word in this small place.",
          "ar": "الصبح، الطلبة والعمال والجيران الكبار كلهم بيلاقوا ركن هادي وكلمة لطيفة في المكان الصغير ده."
        },
        {
          "en": "Mr. Adel remembers how everyone likes their drink, and he asks about sick parents, new babies, and difficult exams with care.",
          "ar": "أستاذ عادل فاكر كل واحد بيحب مشروبه إزاي، وبيسأل عن الأهل المرضى والبيبيهات الجداد والامتحانات الصعبة باهتمام."
        },
        {
          "en": "The student opposite me now speaks English with more confidence, and sometimes he asks me to practise short conversations with him.",
          "ar": "الطالب اللي قدامي دلوقتي بيتكلم إنجليزي بثقة أكتر، وأحيانًا بيطلب مني أتدرب على محادثات قصيرة معاه."
        },
        {
          "en": "We talk about his studies, his family in the village, and his dream of working as a teacher one day.",
          "ar": "بنتكلم عن دراسته وعيلته في القرية وحلمه إنه يشتغل مدرس في يوم من الأيام."
        },
        {
          "en": "The old woman with the cats tells us their names, and every cat comes to her voice at the door.",
          "ar": "الست الكبيرة اللي معاها القطط بتقولنا أساميهم، وكل قطة بتيجي لصوتها عند الباب."
        },
        {
          "en": "These small daily meetings make the street feel like a village where people know and help each other with kindness.",
          "ar": "المقابلات اليومية الصغيرة دي بتخلي الشارع يحس إنه قرية الناس فيها عارفين بعض وبيساعدوا بعض بلطف."
        },
        {
          "en": "When I leave for work, I feel calm and ready, because my day starts with coffee, quiet, and friendly faces.",
          "ar": "لما بسيب المكان وأروح الشغل، بحس بالهدوء والاستعداد، عشان يومي بيبدأ بقهوة وهدوء ووشوش ودودة."
        },
        {
          "en": "I hope it stays open for many, many years to come.",
          "ar": "أتمنى إنه يفضل مفتوح لسنين كتير جاية."
        }
      ],
      "keyWords": [
        {
          "en": "quiet",
          "ar": "هادي"
        },
        {
          "en": "corner",
          "ar": "ركن"
        },
        {
          "en": "shelf",
          "ar": "رف"
        },
        {
          "en": "owner",
          "ar": "صاحب المكان"
        },
        {
          "en": "shade",
          "ar": "ضل"
        },
        {
          "en": "foggy",
          "ar": "مشبّر"
        },
        {
          "en": "gift",
          "ar": "هدية"
        },
        {
          "en": "relax",
          "ar": "يسترخي"
        }
      ],
      "question": {
        "q": "Where is the writer's favourite table?",
        "qAr": "ترابيزة الكاتب المفضلة فين؟",
        "options": [
          "Outside under a tree",
          "In the corner by the window",
          "Next to the door"
        ],
        "answer": 1
      }
    },
    {
      "id": "my-first-day-on-the-course",
      "number": 15,
      "level": "A1",
      "title": "My First Day on the Course",
      "titleAr": "أول يوم ليا في الكورس",
      "icon": "🎓",
      "summaryAr": "أول يوم في كورس إنجليزي مع زمايل جداد ومدرّسة لطيفة.",
      "minutes": 5,
      "grammarIds": [
        "to-be",
        "present-simple-questions",
        "frequency-adverbs"
      ],
      "sentences": [
        {
          "en": "Today is my first day on an English course in town.",
          "ar": "النهاردة أول يوم ليا في كورس إنجليزي في المدينة."
        },
        {
          "en": "I feel excited, nervous, and a little shy this morning.",
          "ar": "حاسس بالحماس والتوتر وشوية خجل الصبح ده."
        },
        {
          "en": "I want to speak English well for my job and travel.",
          "ar": "عايز أتكلم إنجليزي كويس عشان شغلي والسفر."
        },
        {
          "en": "The course is at a language school near the main station.",
          "ar": "الكورس في مدرسة لغات جنب المحطة الرئيسية."
        },
        {
          "en": "I arrive early because I do not want to be late.",
          "ar": "بوصل بدري عشان مش عايز أتأخر."
        },
        {
          "en": "At the door, a friendly woman asks for my name politely.",
          "ar": "عند الباب، ست ودودة بتسألني عن اسمي بأدب."
        },
        {
          "en": "She gives me a notebook, a pen, and a course book.",
          "ar": "هي بتديني كشكول وقلم وكتاب الكورس."
        },
        {
          "en": "My classroom is on the second floor, next to a library.",
          "ar": "الفصل بتاعي في الدور التاني، جنب مكتبة."
        },
        {
          "en": "There are twelve students in the class from different jobs and ages.",
          "ar": "فيه اتناشر طالب في الفصل من وظايف وأعمار مختلفة."
        },
        {
          "en": "Some are young university students, and others work in offices daily.",
          "ar": "بعضهم طلبة جامعة شباب، وغيرهم بيشتغلوا في مكاتب كل يوم."
        },
        {
          "en": "A woman next to me smiles and says hello in English.",
          "ar": "ست جنبي بتبتسم وبتقول أهلًا بالإنجليزي."
        },
        {
          "en": "Her name is Huda, and she works in a bank nearby.",
          "ar": "اسمها هدى، وهي بتشتغل في بنك قريب."
        },
        {
          "en": "We talk about our jobs, families, and reasons for learning English.",
          "ar": "بنتكلم عن وظايفنا وعائلاتنا وأسباب تعلمنا للإنجليزي."
        },
        {
          "en": "Our teacher, Miss Sara, comes in with a big warm smile.",
          "ar": "مدرّستنا، مس سارة، بتدخل بابتسامة كبيرة ودافية."
        },
        {
          "en": "She writes her name on the board in clear blue letters.",
          "ar": "هي بتكتب اسمها على السبورة بحروف زرقا واضحة."
        },
        {
          "en": "She asks us simple questions about our names and home towns.",
          "ar": "هي بتسألنا أسئلة بسيطة عن أسامينا ومدننا."
        },
        {
          "en": "Where are you from, and what do you do every day?",
          "ar": "إنت منين، وبتعمل إيه كل يوم؟"
        },
        {
          "en": "My heart beats fast when it is my turn to speak.",
          "ar": "قلبي بيدق بسرعة لما بييجي دوري في الكلام."
        },
        {
          "en": "I say my name slowly and talk about my work briefly.",
          "ar": "بقول اسمي على مهل وبتكلم عن شغلي باختصار."
        },
        {
          "en": "I make two small mistakes, but Miss Sara smiles and helps.",
          "ar": "بعمل غلطتين صغيرين، بس مس سارة بتبتسم وبتساعدني."
        },
        {
          "en": "She says mistakes are normal and important for learning a language.",
          "ar": "هي بتقول إن الغلطات عادية ومهمة لتعلم لغة."
        },
        {
          "en": "We practise greetings, introductions, and questions in pairs around the classroom.",
          "ar": "بنتدرب على التحيات والتعارف والأسئلة في ثنائيات حوالين الفصل."
        },
        {
          "en": "Huda asks me about my hobbies, and I ask about hers.",
          "ar": "هدى بتسألني عن هواياتي، وأنا بسألها عن هواياتها."
        },
        {
          "en": "She likes reading and swimming, and I like football and cooking.",
          "ar": "هي بتحب القراية والسباحة، وأنا بحب الكورة والطبخ."
        },
        {
          "en": "We laugh because we both love Egyptian tea with mint.",
          "ar": "بنضحك عشان إحنا الاتنين بنحب الشاي المصري بالنعناع."
        },
        {
          "en": "After that, we learn words for days, months, and daily routines.",
          "ar": "بعد كده، بنتعلم كلمات الأيام والشهور والروتين اليومي."
        },
        {
          "en": "I usually get up at six and go to work by bus.",
          "ar": "أنا عادةً بصحى الساعة ستة وبروح الشغل بالأوتوبيس."
        },
        {
          "en": "Huda always walks to work because her bank is very near.",
          "ar": "هدى دايمًا بتمشي للشغل عشان البنك بتاعها قريب أوي."
        },
        {
          "en": "Miss Sara writes useful phrases on the board for us all.",
          "ar": "مس سارة بتكتب عبارات مفيدة على السبورة لينا كلنا."
        },
        {
          "en": "We copy them carefully and repeat them together several times aloud.",
          "ar": "بننقلهم بعناية وبنكررهم مع بعض كذا مرة بصوت عالي."
        },
        {
          "en": "During the break, we drink tea and talk in the corridor.",
          "ar": "في الاستراحة، بنشرب شاي وبنتكلم في الطرقة."
        },
        {
          "en": "A man named Karim tells us about his small computer shop.",
          "ar": "راجل اسمه كريم بيحكيلنا عن محل الكمبيوتر الصغير بتاعه."
        },
        {
          "en": "He needs English because many of his customers speak it daily.",
          "ar": "هو محتاج إنجليزي عشان كتير من زباينه بيتكلموه كل يوم."
        },
        {
          "en": "Everyone has a different reason, but we all want to improve.",
          "ar": "كل واحد عنده سبب مختلف، بس كلنا عايزين نتحسن."
        },
        {
          "en": "In the second lesson, we listen to a short conversation twice.",
          "ar": "في الدرس التاني، بنسمع محادثة قصيرة مرتين."
        },
        {
          "en": "The speakers talk fast, but I understand the main ideas well.",
          "ar": "المتكلمين بيتكلموا بسرعة، بس أنا فاهم الأفكار الرئيسية كويس."
        },
        {
          "en": "Miss Sara gives us homework to write about our daily lives.",
          "ar": "مس سارة بتدينا واجب نكتب عن حياتنا اليومية."
        },
        {
          "en": "She also asks us to learn ten new words before Thursday.",
          "ar": "هي كمان بتطلب منا نتعلم عشر كلمات جديدة قبل يوم الخميس."
        },
        {
          "en": "At the end, she asks if we have any questions today.",
          "ar": "في الآخر، هي بتسأل لو عندنا أي أسئلة النهاردة."
        },
        {
          "en": "I ask how to practise speaking at home every single day.",
          "ar": "بسأل إزاي أتدرب على الكلام في البيت كل يوم."
        },
        {
          "en": "She suggests short daily practice and speaking without fear of mistakes.",
          "ar": "هي بتقترح تدريب يومي قصير وكلام من غير خوف من الغلطات."
        },
        {
          "en": "I leave the school feeling happy, proud, and much less nervous.",
          "ar": "بسيب المدرسة وأنا حاسس بالسعادة والفخر وتوتر أقل بكتير."
        },
        {
          "en": "Learning a language is hard, but good teachers make it enjoyable.",
          "ar": "تعلم لغة صعب، بس المدرسين الكويسين بيخلوه ممتع."
        },
        {
          "en": "On the bus home, I repeat the new phrases quietly and try to remember the names of all my new classmates.",
          "ar": "في الأوتوبيس وأنا راجع البيت، بكرر العبارات الجديدة بهدوء وبحاول أفتكر أسامي كل زمايلي الجداد."
        },
        {
          "en": "I think about Huda, Karim, and the others, and I feel happy because learning together is easier than learning alone always.",
          "ar": "بفكر في هدى وكريم والباقيين، وبحس بالسعادة عشان التعلم مع بعض أسهل من التعلم لوحدك دايمًا."
        },
        {
          "en": "At home, I tell my family about Miss Sara, the lessons, and my first conversation in English with Huda today.",
          "ar": "في البيت، بحكي لعيلتي عن مس سارة والدروس وأول محادثة ليا بالإنجليزي مع هدى النهاردة."
        },
        {
          "en": "My mother asks me to say some English words, and everyone claps when I introduce myself slowly and clearly to them.",
          "ar": "أمي بتطلب مني أقول شوية كلمات إنجليزي، وكل الناس بتسقّف لما بعرّف نفسي على مهل وبوضوح ليهم."
        },
        {
          "en": "I do my homework after dinner and write about my job, my family, my hobbies, and my hopes for the future.",
          "ar": "بعمل الواجب بتاعي بعد العشا وبكتب عن شغلي وعيلتي وهواياتي وآمالي للمستقبل."
        },
        {
          "en": "I cannot wait for my second lesson on Thursday evening now.",
          "ar": "مش قادر أستنى الدرس التاني بتاعي يوم الخميس بالليل دلوقتي."
        }
      ],
      "keyWords": [
        {
          "en": "course",
          "ar": "كورس"
        },
        {
          "en": "nervous",
          "ar": "متوتر"
        },
        {
          "en": "classroom",
          "ar": "فصل"
        },
        {
          "en": "teacher",
          "ar": "مدرّسة"
        },
        {
          "en": "mistake",
          "ar": "غلطة"
        },
        {
          "en": "homework",
          "ar": "واجب"
        },
        {
          "en": "practise",
          "ar": "يتدرب"
        },
        {
          "en": "improve",
          "ar": "يتحسن"
        }
      ],
      "question": {
        "q": "Why does Karim need English?",
        "qAr": "ليه كريم محتاج إنجليزي؟",
        "options": [
          "For travel",
          "His customers speak it",
          "For university"
        ],
        "answer": 1
      }
    },
    {
      "id": "the-lost-wallet",
      "number": 16,
      "level": "A1+",
      "title": "The Lost Wallet",
      "titleAr": "المحفظة الضايعة",
      "icon": "👛",
      "summaryAr": "محفظة ضاعت في السوق ورجعت بمساعدة ناس طيبين.",
      "minutes": 7,
      "grammarIds": [
        "past-simple",
        "past-questions",
        "going-to"
      ],
      "sentences": [
        {
          "en": "Last Thursday, I went to the market after work to buy vegetables.",
          "ar": "الخميس اللي فات، رحت السوق بعد الشغل عشان أشتري خضار."
        },
        {
          "en": "I was tired, but I needed food for dinner that evening.",
          "ar": "كنت تعبان، بس كنت محتاج أكل للعشا الليلة دي."
        },
        {
          "en": "My wallet was in my back pocket, as it always is.",
          "ar": "محفظتي كانت في جيبي اللي ورا، زي ما هي دايمًا."
        },
        {
          "en": "Inside it, I had money, my ID card, and a bank card.",
          "ar": "جوّاها، كان معايا فلوس وبطاقة الرقم القومي وكارت البنك."
        },
        {
          "en": "The market was very busy because it was the day before Friday.",
          "ar": "السوق كان زحمة أوي عشان كان اليوم اللي قبل الجمعة."
        },
        {
          "en": "People pushed gently past each other between the colourful vegetable stalls everywhere.",
          "ar": "الناس كانت بتزق بعض بلطف بين أكشاك الخضار الملونة في كل مكان."
        },
        {
          "en": "I bought tomatoes, cucumbers, onions, and a big bag of oranges.",
          "ar": "اشتريت طماطم وخيار وبصل وكيس برتقال كبير."
        },
        {
          "en": "At the fruit stall, I took out my wallet and paid.",
          "ar": "عند كشك الفاكهة، طلعت محفظتي ودفعت."
        },
        {
          "en": "The seller gave me change, and I put it in my pocket.",
          "ar": "البائع اداني الباقي، وحطيته في جيبي."
        },
        {
          "en": "Then I walked to the bus stop with my heavy shopping bags.",
          "ar": "وبعدين مشيت لموقف الأتوبيس بأكياس التسوق التقيلة بتاعتي."
        },
        {
          "en": "On the bus, I sat near the window and closed my eyes.",
          "ar": "في الأتوبيس، قعدت جنب الشباك وقفلت عيوني."
        },
        {
          "en": "When I got home, I put the bags on the kitchen table.",
          "ar": "لما وصلت البيت، حطيت الأكياس على ترابيزة المطبخ."
        },
        {
          "en": "I wanted to put my wallet in the drawer, as I usually do.",
          "ar": "كنت عايز أحط محفظتي في الدرج، زي ما بعمل عادةً."
        },
        {
          "en": "But my back pocket was empty, and my heart stopped for a moment.",
          "ar": "بس جيبي اللي ورا كان فاضي، وقلبي وقف لحظة."
        },
        {
          "en": "I checked all my pockets, my bag, and the shopping bags quickly.",
          "ar": "شيّكت على كل جيوبي وشنطتي وأكياس التسوق بسرعة."
        },
        {
          "en": "The wallet was not there, and I felt sick with worry.",
          "ar": "المحفظة ما كانتش هناك، وحسيت بتعب من القلق."
        },
        {
          "en": "Did I drop it in the market, or on the bus?",
          "ar": "يا ترى وقّعتها في السوق ولا في الأتوبيس؟"
        },
        {
          "en": "I tried to remember every place I visited that afternoon carefully.",
          "ar": "حاولت أفتكر كل مكان زرته العصر ده بعناية."
        },
        {
          "en": "I called my brother and told him about the lost wallet.",
          "ar": "كلمت أخويا وحكيتله عن المحفظة الضايعة."
        },
        {
          "en": "He told me to call the bank and stop my card immediately.",
          "ar": "هو قالي أكلم البنك وأوقف الكارت بتاعي فورًا."
        },
        {
          "en": "I called the bank, and a kind woman helped me quickly.",
          "ar": "كلمت البنك، وست طيبة ساعدتني بسرعة."
        },
        {
          "en": "She said nobody used my card, so my money was safe.",
          "ar": "هي قالت محدش استخدم الكارت بتاعي، ففلوسي كانت في أمان."
        },
        {
          "en": "That made me feel a little better, but I still worried.",
          "ar": "ده خلاني أحس بتحسن شوية، بس لسه كنت قلقان."
        },
        {
          "en": "My ID card was in the wallet, and I needed it daily.",
          "ar": "بطاقة الرقم القومي بتاعتي كانت في المحفظة، وكنت محتاجها كل يوم."
        },
        {
          "en": "I decided to go back to the market early the next morning.",
          "ar": "قررت أرجع السوق بدري تاني يوم الصبح."
        },
        {
          "en": "I was going to ask every seller I bought from yesterday.",
          "ar": "كنت هسأل كل بائع اشتريت منه إمبارح."
        },
        {
          "en": "That night, I slept badly and dreamed about my lost wallet.",
          "ar": "الليلة دي، نمت وحش وحلمت بمحفظتي الضايعة."
        },
        {
          "en": "In the morning, I went to the market before going to work.",
          "ar": "الصبح، رحت السوق قبل ما أروح الشغل."
        },
        {
          "en": "The fruit seller remembered me and smiled when he saw me.",
          "ar": "بائع الفاكهة افتكرني وابتسم لما شافني."
        },
        {
          "en": "I asked him if he found a brown wallet yesterday evening.",
          "ar": "سألته لو لقى محفظة بني إمبارح بالليل."
        },
        {
          "en": "He shook his head and said he did not see anything.",
          "ar": "هو هز راسه وقال إنه ما شافش حاجة."
        },
        {
          "en": "The vegetable seller also said no, but she looked sorry for me.",
          "ar": "بائعة الخضار كمان قالت لأ، بس شكلها كان زعلان عشاني."
        },
        {
          "en": "I walked slowly through the market and looked at the ground.",
          "ar": "مشيت على مهل في السوق وبصيت على الأرض."
        },
        {
          "en": "Suddenly, an old man near the bread stall called my name loudly.",
          "ar": "فجأة، راجل كبير جنب كشك العيش نده اسمي بصوت عالي."
        },
        {
          "en": "I turned around, surprised, because I did not know his face.",
          "ar": "لفيت ورايا، متفاجئ، عشان ما كنتش عارف وشه."
        },
        {
          "en": "He held my brown wallet in his hand and smiled warmly.",
          "ar": "هو كان ماسك محفظتي البني في إيده وابتسم بلطف."
        },
        {
          "en": "He found it on the ground near his stall last night.",
          "ar": "هو لقاها على الأرض جنب الكشك بتاعه إمبارح بالليل."
        },
        {
          "en": "He opened it only to read my name on the ID card.",
          "ar": "هو فتحها بس عشان يقرا اسمي على البطاقة."
        },
        {
          "en": "He waited this morning because he knew I might come back.",
          "ar": "هو استنى الصبح ده عشان كان عارف إني ممكن أرجع."
        },
        {
          "en": "I checked the wallet, and everything was still inside it safely.",
          "ar": "شيّكت على المحفظة، وكل حاجة كانت لسه جوّاها بأمان."
        },
        {
          "en": "Even the money was there, exactly as I left it yesterday.",
          "ar": "حتى الفلوس كانت هناك، بالظبط زي ما سيبتها إمبارح."
        },
        {
          "en": "I thanked him many times and tried to give him money.",
          "ar": "شكرته كذا مرة وحاولت أديله فلوس."
        },
        {
          "en": "He refused and said honesty is more important than money always.",
          "ar": "هو رفض وقال إن الأمانة أهم من الفلوس دايمًا."
        },
        {
          "en": "Instead, I bought bread and cakes from his stall for my family.",
          "ar": "بدل كده، اشتريت عيش وكيك من الكشك بتاعه لعيلتي."
        },
        {
          "en": "I also promised to buy bread from him every week now.",
          "ar": "ووعدته كمان إني أشتري عيش منه كل أسبوع دلوقتي."
        },
        {
          "en": "On my way to work, I called my brother with the news.",
          "ar": "وأنا في طريقي للشغل، كلمت أخويا بالخبر."
        },
        {
          "en": "He laughed with relief and said I was very lucky indeed.",
          "ar": "هو ضحك بارتياح وقال إني محظوظ أوي فعلًا."
        },
        {
          "en": "Now I am going to keep my wallet in a safer pocket.",
          "ar": "دلوقتي هحط محفظتي في جيب أأمن."
        },
        {
          "en": "I am also going to take photos of my important cards.",
          "ar": "وهصوّر كمان الكروت المهمة بتاعتي."
        },
        {
          "en": "At work that day, I told my colleagues the story, and everyone agreed that honest people still exist in our city.",
          "ar": "في الشغل اليوم ده، حكيت لزمايلي الحكاية، وكل الناس وافقت إن الناس الأمناء لسه موجودين في مدينتنا."
        },
        {
          "en": "One colleague said he lost his phone last year, and a taxi driver returned it to his house the same evening.",
          "ar": "زميل قال إنه ضيّع تليفونه السنة اللي فاتت، وسواق تاكسي رجّعه لبيته في نفس الليلة."
        },
        {
          "en": "Another colleague lost her bag in a cafe, but a waiter kept it safe until she came back for it.",
          "ar": "زميلة تانية ضيّعت شنطتها في كافيه، بس جرسون حافظ عليها بأمان لحد ما رجعت تاخدها."
        },
        {
          "en": "These stories made me think about how small acts of honesty can change a stranger's whole day for the better.",
          "ar": "الحكايات دي خلتني أفكر إزاي أعمال أمانة صغيرة ممكن تغيّر يوم غريب كله للأحسن."
        },
        {
          "en": "I remembered how worried I felt that night, and how kind the bank worker was when I called her late.",
          "ar": "افتكرت قد إيه كنت قلقان الليلة دي، وقد إيه موظفة البنك كانت طيبة لما كلمتها متأخر."
        },
        {
          "en": "The old man at the bread stall did not know me, but he treated my wallet like his own property.",
          "ar": "الراجل الكبير عند كشك العيش ما كانش يعرفني، بس عامل محفظتي زي ما تكون ملكه هو."
        },
        {
          "en": "I decided that if I ever find something valuable, I am going to try hard to return it to its owner.",
          "ar": "قررت إني لو لقيت حاجة قيمة في أي وقت، هحاول جامد أرجعها لصاحبها."
        },
        {
          "en": "I also learned to keep some money separate from my wallet, so one mistake does not take everything from me.",
          "ar": "اتعلمت كمان أحط شوية فلوس منفصلة عن محفظتي، عشان غلطة واحدة ما تاخدش كل حاجة مني."
        },
        {
          "en": "That weekend, I visited the market again with my mother, and we bought bread and cakes from the kind old man.",
          "ar": "الويك إند ده، زرت السوق تاني مع أمي، واشترينا عيش وكيك من الراجل الكبير الطيب."
        },
        {
          "en": "Losing something teaches you to be careful and grateful for honesty.",
          "ar": "فقدان حاجة بيعلّمك تكون حريص وممتن للأمانة."
        }
      ],
      "keyWords": [
        {
          "en": "wallet",
          "ar": "محفظة"
        },
        {
          "en": "market",
          "ar": "سوق"
        },
        {
          "en": "pocket",
          "ar": "جيب"
        },
        {
          "en": "lost",
          "ar": "ضايع / ضيّع"
        },
        {
          "en": "bank card",
          "ar": "كارت بنك"
        },
        {
          "en": "honesty",
          "ar": "أمانة"
        },
        {
          "en": "lucky",
          "ar": "محظوظ"
        },
        {
          "en": "grateful",
          "ar": "ممتن"
        }
      ],
      "question": {
        "q": "Who found the wallet?",
        "qAr": "مين اللي لقى المحفظة؟",
        "options": [
          "The fruit seller",
          "An old man at the bread stall",
          "His brother"
        ],
        "answer": 1
      }
    },
    {
      "id": "a-job-interview",
      "number": 17,
      "level": "A1+",
      "title": "A Job Interview",
      "titleAr": "مقابلة شغل",
      "icon": "💼",
      "summaryAr": "مقابلة شغل مهمة واستعداد كويس ليها من قبلها.",
      "minutes": 7,
      "grammarIds": [
        "past-simple",
        "going-to",
        "would-like"
      ],
      "sentences": [
        {
          "en": "Two weeks ago, I saw an advertisement for a job online.",
          "ar": "من أسبوعين، شفت إعلان عن وظيفة على الإنترنت."
        },
        {
          "en": "A big company in Cairo needed an office assistant with English skills.",
          "ar": "شركة كبيرة في القاهرة كانت محتاجة مساعد مكتب بمهارات إنجليزي."
        },
        {
          "en": "I read the advertisement three times and felt excited and nervous.",
          "ar": "قريت الإعلان تلات مرات وحسيت بالحماس والتوتر."
        },
        {
          "en": "My current job is fine, but the salary is very low.",
          "ar": "شغلي الحالي كويس، بس المرتب قليل أوي."
        },
        {
          "en": "I would like a better job with more chances to learn.",
          "ar": "أنا حابب وظيفة أحسن بفرص أكتر للتعلم."
        },
        {
          "en": "That evening, I updated my CV and wrote a short cover letter.",
          "ar": "الليلة دي، حدّثت السيرة الذاتية بتاعتي وكتبت خطاب تقديم قصير."
        },
        {
          "en": "I checked everything carefully for spelling mistakes before sending it online.",
          "ar": "شيّكت على كل حاجة بعناية عشان الغلطات الإملائية قبل ما أبعته أونلاين."
        },
        {
          "en": "Three days later, a woman from the company called my phone.",
          "ar": "بعد تلات أيام، ست من الشركة كلمتني على تليفوني."
        },
        {
          "en": "She invited me to an interview on Monday morning at ten.",
          "ar": "هي دعتني لمقابلة يوم الاتنين الصبح الساعة عشرة."
        },
        {
          "en": "I thanked her politely and wrote the address in my notebook.",
          "ar": "شكرتها بأدب وكتبت العنوان في الكشكول بتاعي."
        },
        {
          "en": "All weekend, I prepared answers to common interview questions at home.",
          "ar": "طول الويك إند، جهزت إجابات لأسئلة المقابلات الشائعة في البيت."
        },
        {
          "en": "I practised in front of the mirror and recorded my voice twice.",
          "ar": "اتدربت قدام المراية وسجلت صوتي مرتين."
        },
        {
          "en": "My sister asked me questions and gave me honest, helpful advice.",
          "ar": "أختي سألتني أسئلة وادتني نصايح صادقة ومفيدة."
        },
        {
          "en": "She told me to smile, sit straight, and speak slowly always.",
          "ar": "هي قالتلي أبتسم وأقعد مستقيم وأتكلم على مهل دايمًا."
        },
        {
          "en": "On Sunday evening, I chose a clean shirt and dark trousers.",
          "ar": "يوم الحد بالليل، اخترت قميص نضيف وبنطلون غامق."
        },
        {
          "en": "I ironed my clothes and cleaned my shoes until they shone brightly.",
          "ar": "كويت هدومي ونضفت جزمتي لحد ما لمعت."
        },
        {
          "en": "I put copies of my CV and certificates in a blue folder.",
          "ar": "حطيت نسخ من السيرة الذاتية والشهادات في ملف أزرق."
        },
        {
          "en": "I was going to arrive early, so I set two alarms.",
          "ar": "كنت هاوصل بدري، فظبطت منبهين."
        },
        {
          "en": "On Monday, I woke up at six and ate a light breakfast.",
          "ar": "يوم الاتنين، صحيت الساعة ستة وفطرت فطار خفيف."
        },
        {
          "en": "I left home at eight because traffic in Cairo is terrible.",
          "ar": "سيبت البيت الساعة تمانية عشان الزحمة في القاهرة فظيعة."
        },
        {
          "en": "The metro was crowded, but I arrived at the company at nine-thirty.",
          "ar": "المترو كان زحمة، بس وصلت الشركة الساعة تسعة ونص."
        },
        {
          "en": "The building was modern, with glass doors and a quiet reception area.",
          "ar": "المبنى كان عصري، بأبواب إزاز ومنطقة استقبال هادية."
        },
        {
          "en": "A receptionist smiled and asked me to wait in a small room.",
          "ar": "موظفة الاستقبال ابتسمت وطلبت مني أستنى في أوضة صغيرة."
        },
        {
          "en": "Two other candidates waited there, and we all looked nervous together.",
          "ar": "مرشحين تانيين كانوا مستنيين هناك، وكلنا شكلنا متوتر مع بعض."
        },
        {
          "en": "At ten o'clock, a manager called my name and shook my hand.",
          "ar": "الساعة عشرة، مدير نده اسمي وسلّم عليّا بالإيد."
        },
        {
          "en": "His name was Mr. Samir, and he seemed kind and professional.",
          "ar": "اسمه كان أستاذ سمير، وشكله كان طيب ومهني."
        },
        {
          "en": "He asked me about my education, experience, and computer skills first.",
          "ar": "هو سألني عن تعليمي وخبرتي ومهارات الكمبيوتر الأول."
        },
        {
          "en": "I answered clearly and gave examples from my current job daily.",
          "ar": "جاوبت بوضوح واديت أمثلة من شغلي الحالي اليومي."
        },
        {
          "en": "Then he asked why I wanted to work for his company.",
          "ar": "وبعدين سألني ليه عايز أشتغل في شركته."
        },
        {
          "en": "I said I would like to learn, grow, and help customers.",
          "ar": "قلت إني حابب أتعلم وأتطور وأساعد الزباين."
        },
        {
          "en": "He asked a few questions in English to test my level.",
          "ar": "هو سأل كام سؤال بالإنجليزي عشان يختبر مستوايا."
        },
        {
          "en": "My English was not perfect, but I understood and answered well.",
          "ar": "إنجليزيتي ما كانتش مثالية، بس فهمت وجاوبت كويس."
        },
        {
          "en": "He nodded and wrote some notes in his notebook about me.",
          "ar": "هو هز راسه وكتب شوية ملاحظات في الكشكول بتاعه عني."
        },
        {
          "en": "Then he explained the job, working hours, and salary to me clearly.",
          "ar": "وبعدين شرحلي الوظيفة وساعات الشغل والمرتب بوضوح."
        },
        {
          "en": "The salary was better, and the office was near a metro station.",
          "ar": "المرتب كان أحسن، والمكتب كان جنب محطة مترو."
        },
        {
          "en": "At the end, he asked if I had any questions for him.",
          "ar": "في الآخر، سألني لو عندي أي أسئلة ليه."
        },
        {
          "en": "I asked about training and chances to improve my English skills.",
          "ar": "سألت عن التدريب وفرص تحسين مهارات الإنجليزي بتاعتي."
        },
        {
          "en": "He said new workers get training during their first month there.",
          "ar": "هو قال إن العمال الجداد بياخدوا تدريب في أول شهر ليهم هناك."
        },
        {
          "en": "The interview lasted forty minutes, but it felt much shorter somehow.",
          "ar": "المقابلة خدت أربعين دقيقة، بس حسيت إنها أقصر بكتير."
        },
        {
          "en": "I thanked Mr. Samir and left the building with a smile.",
          "ar": "شكرت أستاذ سمير وسيبت المبنى بابتسامة."
        },
        {
          "en": "Outside, I called my mother and told her everything in detail.",
          "ar": "برّه، كلمت أمي وحكيتلها كل حاجة بالتفصيل."
        },
        {
          "en": "She said she was proud of me, whatever the result was.",
          "ar": "هي قالت إنها فخورة بيا، مهما كانت النتيجة."
        },
        {
          "en": "For three days, I checked my phone and email every hour.",
          "ar": "لمدة تلات أيام، شيّكت على تليفوني وإيميلي كل ساعة."
        },
        {
          "en": "On Thursday afternoon, the company called me with wonderful news finally.",
          "ar": "يوم الخميس العصر، الشركة كلمتني بخبر رائع أخيرًا."
        },
        {
          "en": "They offered me the job, starting at the beginning of next month.",
          "ar": "هم عرضوا عليّا الوظيفة، بداية من أول الشهر الجاي."
        },
        {
          "en": "I accepted happily and thanked them for the great opportunity given.",
          "ar": "قبلت بسعادة وشكرتهم على الفرصة العظيمة دي."
        },
        {
          "en": "Now I am going to prepare for my first day carefully.",
          "ar": "دلوقتي هجهز لأول يوم ليا بعناية."
        },
        {
          "en": "I am going to learn the computer system and meet my team.",
          "ar": "هتعلم نظام الكمبيوتر وأقابل الفريق بتاعي."
        },
        {
          "en": "Before the interview, I read about the company online and learned about its products, customers, and offices in different Egyptian cities.",
          "ar": "قبل المقابلة، قريت عن الشركة أونلاين واتعلمت عن منتجاتها وزباينها ومكاتبها في مدن مصرية مختلفة."
        },
        {
          "en": "That helped me answer questions with confidence, because I understood what the company did and why the job was important.",
          "ar": "ده ساعدني أجاوب على الأسئلة بثقة، عشان كنت فاهم الشركة بتعمل إيه وليه الوظيفة مهمة."
        },
        {
          "en": "My sister told me not to talk too much, and to listen carefully before answering every question from the manager.",
          "ar": "أختي قالتلي ما أتكلمش كتير، وأسمع بعناية قبل ما أجاوب على كل سؤال من المدير."
        },
        {
          "en": "She also said a good interview is a conversation, not an exam, and both sides are choosing each other carefully.",
          "ar": "هي قالت كمان إن المقابلة الكويسة محادثة، مش امتحان، والطرفين بيختاروا بعض بعناية."
        },
        {
          "en": "During the waiting days, I tried to stay calm and continued my normal work without telling many people about it.",
          "ar": "في أيام الانتظار، حاولت أبقى هادي وكملت شغلي العادي من غير ما أقول لناس كتير عنه."
        },
        {
          "en": "When the good news came, I felt proud because my preparation, patience, and English practice finally brought a real result.",
          "ar": "لما الخبر الحلو جه، حسيت بالفخر عشان استعدادي وصبر وتدريبي على الإنجليزي أخيرًا جابوا نتيجة حقيقية."
        },
        {
          "en": "I told my current manager politely, and he congratulated me and wished me success in my new job and future.",
          "ar": "قلت لمديري الحالي بأدب، وهو هنّاني وتمنى ليا النجاح في شغلي الجديد ومستقبلي."
        },
        {
          "en": "I am going to finish my work there carefully, so my colleagues have no problems after I leave the office.",
          "ar": "هخلص شغلي هناك بعناية، عشان زمايلي ما يبقاش عندهم مشاكل بعد ما أسيب المكتب."
        },
        {
          "en": "I am also going to buy a new notebook, plan my metro journey, and arrive early on my first day.",
          "ar": "هشتري كمان كشكول جديد، وأخطط لمشوار المترو بتاعي، وأوصل بدري في أول يوم ليا."
        },
        {
          "en": "A new job is a new beginning, and I want to learn quickly, work honestly, and build good relationships there.",
          "ar": "شغل جديد بداية جديدة، وعايز أتعلم بسرعة وأشتغل بأمانة وأبني علاقات كويسة هناك."
        },
        {
          "en": "Good preparation does not remove fear, but it gives you confidence.",
          "ar": "الاستعداد الكويس ما بيشيلش الخوف، بس بيديك ثقة."
        }
      ],
      "keyWords": [
        {
          "en": "interview",
          "ar": "مقابلة"
        },
        {
          "en": "salary",
          "ar": "مرتب"
        },
        {
          "en": "CV",
          "ar": "سيرة ذاتية"
        },
        {
          "en": "candidate",
          "ar": "مرشح"
        },
        {
          "en": "manager",
          "ar": "مدير"
        },
        {
          "en": "training",
          "ar": "تدريب"
        },
        {
          "en": "opportunity",
          "ar": "فرصة"
        },
        {
          "en": "confidence",
          "ar": "ثقة"
        }
      ],
      "question": {
        "q": "When does he start the new job?",
        "qAr": "هو هيبدأ الشغل الجديد إمتى؟",
        "options": [
          "Next Monday",
          "At the beginning of next month",
          "Tomorrow"
        ],
        "answer": 1
      }
    },
    {
      "id": "the-train-to-alexandria",
      "number": 18,
      "level": "A1+",
      "title": "The Train to Alexandria",
      "titleAr": "القطر لإسكندرية",
      "icon": "🚆",
      "summaryAr": "رحلة قطر لإسكندرية وزيارة للبحر والمكتبة.",
      "minutes": 7,
      "grammarIds": [
        "past-simple",
        "going-to",
        "comparatives"
      ],
      "sentences": [
        {
          "en": "Last month, my cousin invited me to visit him in Alexandria.",
          "ar": "الشهر اللي فات، ابن عمي دعاني أزوره في إسكندرية."
        },
        {
          "en": "He moved there for work and rented a flat near the sea.",
          "ar": "هو نقل هناك عشان الشغل وأجّر شقة جنب البحر."
        },
        {
          "en": "I had not seen him for almost a year, so I agreed.",
          "ar": "ما كنتش شفته من سنة تقريبًا، فوافقت."
        },
        {
          "en": "I bought a train ticket online two days before the trip.",
          "ar": "اشتريت تذكرة قطر أونلاين قبل الرحلة بيومين."
        },
        {
          "en": "The train was going to leave Cairo at seven in the morning.",
          "ar": "القطر كان هيمشي من القاهرة الساعة سبعة الصبح."
        },
        {
          "en": "I packed a small bag with clothes, a book, and some snacks.",
          "ar": "جهزت شنطة صغيرة بهدوم وكتاب وشوية سناكس."
        },
        {
          "en": "My mother gave me sandwiches and fruit for the journey as well.",
          "ar": "أمي ادتني ساندويتشات وفاكهة للرحلة كمان."
        },
        {
          "en": "On Friday morning, I woke up early and took a taxi.",
          "ar": "يوم الجمعة الصبح، صحيت بدري وخدت تاكسي."
        },
        {
          "en": "The station was busy with families, students, and people carrying heavy bags.",
          "ar": "المحطة كانت زحمة بعائلات وطلبة وناس شايلة شنط تقيلة."
        },
        {
          "en": "I found my platform easily and checked the board for information.",
          "ar": "لقيت الرصيف بتاعي بسهولة وشيّكت على اللوحة عشان المعلومات."
        },
        {
          "en": "The train arrived on time, clean and quieter than I expected.",
          "ar": "القطر وصل في معاده، نضيف وأهدى مما توقعت."
        },
        {
          "en": "My seat was next to the window, which made me very happy.",
          "ar": "الكرسي بتاعي كان جنب الشباك، وده خلاني مبسوط أوي."
        },
        {
          "en": "An elderly woman sat opposite me with a basket of fresh bread.",
          "ar": "ست كبيرة قعدت قدامي بسلة عيش طازة."
        },
        {
          "en": "She smiled and offered me a piece of bread with cheese.",
          "ar": "هي ابتسمت وعرضت عليّا حتة عيش بالجبنة."
        },
        {
          "en": "We talked about Alexandria, the sea, and her grandchildren living there.",
          "ar": "اتكلمنا عن إسكندرية والبحر وأحفادها اللي عايشين هناك."
        },
        {
          "en": "The train moved slowly out of Cairo, past houses and workshops.",
          "ar": "القطر اتحرك على مهل برّه القاهرة، وعدّى على بيوت وورش."
        },
        {
          "en": "Soon, green fields appeared on both sides of the railway line.",
          "ar": "قريب، حقول خضرا ظهرت على جنبي خط السكة الحديد."
        },
        {
          "en": "Farmers worked in the fields, and children waved at the train.",
          "ar": "الفلاحين كانوا بيشتغلوا في الحقول، والأطفال لوّحوا للقطر."
        },
        {
          "en": "I read a few pages of my book, then watched the view.",
          "ar": "قريت كام صفحة من كتابي، وبعدين اتفرجت على المنظر."
        },
        {
          "en": "Travelling by train is slower than flying, but much more relaxing.",
          "ar": "السفر بالقطر أبطأ من الطيران، بس مريح أكتر بكتير."
        },
        {
          "en": "It is also cheaper and better for the environment than cars.",
          "ar": "هو كمان أرخص وأحسن للبيئة من العربيات."
        },
        {
          "en": "Halfway through the journey, a man sold tea and coffee onboard.",
          "ar": "في نص الرحلة، راجل باع شاي وقهوة على القطر."
        },
        {
          "en": "I bought a cup of tea and ate my mother's sandwiches.",
          "ar": "اشتريت كوباية شاي وكلت ساندويتشات أمي."
        },
        {
          "en": "The elderly woman told me stories about Alexandria in her youth.",
          "ar": "الست الكبيرة حكتلي حكايات عن إسكندرية في شبابها."
        },
        {
          "en": "She said the sea air always made her feel young again.",
          "ar": "هي قالت إن هوا البحر دايمًا خلاها تحس إنها شابة تاني."
        },
        {
          "en": "After about three hours, we began to see the city buildings.",
          "ar": "بعد حوالي تلات ساعات، بدأنا نشوف مباني المدينة."
        },
        {
          "en": "My cousin was waiting for me on the platform with a smile.",
          "ar": "ابن عمي كان مستنيني على الرصيف بابتسامة."
        },
        {
          "en": "We hugged, and he took my bag from my hand kindly.",
          "ar": "حضنا بعض، وهو خد شنطتي من إيدي بلطف."
        },
        {
          "en": "Outside the station, the air smelled of salt and the sea.",
          "ar": "برّه المحطة، الهوا كانت ريحته ملح وبحر."
        },
        {
          "en": "We walked along the Corniche and watched waves hit the rocks.",
          "ar": "مشينا على الكورنيش واتفرجنا على الموج وهو بيخبط في الصخور."
        },
        {
          "en": "The sea was blue, wide, and more beautiful than in photos.",
          "ar": "البحر كان أزرق وواسع وأجمل من الصور."
        },
        {
          "en": "We ate fresh fish at a small restaurant near the harbour.",
          "ar": "كلنا سمك طازة في مطعم صغير جنب المينا."
        },
        {
          "en": "In the afternoon, we visited the famous library and walked inside.",
          "ar": "العصر، زرنا المكتبة المشهورة ومشينا جوّاها."
        },
        {
          "en": "It was huge, modern, and full of students reading quietly everywhere.",
          "ar": "هي كانت ضخمة وعصرية ومليانة طلبة بيقروا بهدوء في كل مكان."
        },
        {
          "en": "My cousin showed me his flat, which was small but bright.",
          "ar": "ابن عمي ورّاني شقته، اللي كانت صغيرة بس منوّرة."
        },
        {
          "en": "From his balcony, we could see a little piece of sea.",
          "ar": "من البلكونة بتاعته، كنا نقدر نشوف حتة صغيرة من البحر."
        },
        {
          "en": "That evening, we drank tea and talked until very late together.",
          "ar": "الليلة دي، شربنا شاي واتكلمنا لحد وقت متأخر أوي مع بعض."
        },
        {
          "en": "The next day, we swam early before the beach became crowded.",
          "ar": "تاني يوم، عومنا بدري قبل ما الشاطئ يبقى زحمة."
        },
        {
          "en": "The water was cold at first, but then it felt wonderful.",
          "ar": "المية كانت ساقعة في الأول، بس بعد كده حسيت إنها رائعة."
        },
        {
          "en": "I was going to return to Cairo on Sunday evening by train.",
          "ar": "كنت هرجع القاهرة يوم الحد بالليل بالقطر."
        },
        {
          "en": "Before leaving, I bought sweets for my family from a famous shop.",
          "ar": "قبل ما أمشي، اشتريت حلويات لعيلتي من محل مشهور."
        },
        {
          "en": "My cousin promised to visit us in Cairo during his next holiday.",
          "ar": "ابن عمي وعد إنه يزورنا في القاهرة في أجازته الجاية."
        },
        {
          "en": "On the train home, I looked at my photos and smiled.",
          "ar": "في قطر الرجوع، بصيت على صوري وابتسمت."
        },
        {
          "en": "A short trip can give you memories for a long time.",
          "ar": "رحلة قصيرة ممكن تديك ذكريات لوقت طويل."
        },
        {
          "en": "On the train, I thought about how travel changes your mood and gives you time to think about your life.",
          "ar": "في القطر، فكرت إزاي السفر بيغيّر مزاجك وبيديك وقت تفكر في حياتك."
        },
        {
          "en": "In Cairo, days are busy and noisy, but the sea in Alexandria made everything feel slower, lighter, and much calmer.",
          "ar": "في القاهرة، الأيام مشغولة ودوشة، بس البحر في إسكندرية خلّى كل حاجة تحس إنها أبطأ وأخف وأهدى بكتير."
        },
        {
          "en": "My cousin told me about his new job, his colleagues, and his plans to study English in the evenings after work.",
          "ar": "ابن عمي حكالي عن شغله الجديد وزمايله وخططه إنه يدرس إنجليزي بالليل بعد الشغل."
        },
        {
          "en": "He said living alone taught him to cook, clean, pay bills, and take care of himself without his mother's help.",
          "ar": "هو قال إن العيش لوحده علّمه يطبخ وينضف ويدفع فواتير ويهتم بنفسه من غير مساعدة أمه."
        },
        {
          "en": "We walked through old streets, drank coffee in a small cafe, and talked about our childhood summers with the family.",
          "ar": "مشينا في شوارع قديمة، وشربنا قهوة في كافيه صغير، واتكلمنا عن صيف طفولتنا مع العيلة."
        },
        {
          "en": "I remembered swimming with him as a boy, building sand castles, and eating ice cream near the beach every evening.",
          "ar": "افتكرت العوم معاه وأنا صغير، وبناء قلاع رمل، وأكل الآيس كريم جنب الشاطئ كل ليلة."
        },
        {
          "en": "At the library, I saw students from many countries reading, writing, and preparing for exams in the huge quiet hall.",
          "ar": "في المكتبة، شفت طلبة من بلاد كتير بيقروا وبيكتبوا وبيجهزوا للامتحانات في القاعة الضخمة الهادية."
        },
        {
          "en": "That place made me want to read more, learn more, and visit libraries in every city I travel to.",
          "ar": "المكان ده خلاني عايز أقرا أكتر وأتعلم أكتر وأزور مكتبات في كل مدينة أسافر ليها."
        },
        {
          "en": "Before I left, my cousin gave me a book about Alexandria's history, with old photos of streets, ships, and people.",
          "ar": "قبل ما أمشي، ابن عمي اداني كتاب عن تاريخ إسكندرية، فيه صور قديمة لشوارع وسفن وناس."
        },
        {
          "en": "On the way home, the elderly woman was not there, but I remembered her stories and smiled to myself quietly.",
          "ar": "وأنا راجع البيت، الست الكبيرة ما كانتش هناك، بس افتكرت حكاياتها وابتسمت لنفسي بهدوء."
        },
        {
          "en": "When I arrived in Cairo, my mother opened the sweets, and we ate them together while I told her everything.",
          "ar": "لما وصلت القاهرة، أمي فتحت الحلويات، وكلناها مع بعض وأنا بحكيلها كل حاجة."
        },
        {
          "en": "She said next time she is going to come with me, because she misses the sea and her nephew greatly.",
          "ar": "هي قالت المرة الجاية هتيجي معايا، عشان البحر وابن أخوها وحشوها أوي."
        },
        {
          "en": "I am going to visit Alexandria again next summer with my family.",
          "ar": "هزور إسكندرية تاني الصيف الجاي مع عيلتي."
        }
      ],
      "keyWords": [
        {
          "en": "train",
          "ar": "قطر"
        },
        {
          "en": "platform",
          "ar": "رصيف"
        },
        {
          "en": "journey",
          "ar": "رحلة"
        },
        {
          "en": "sea",
          "ar": "بحر"
        },
        {
          "en": "harbour",
          "ar": "مينا"
        },
        {
          "en": "library",
          "ar": "مكتبة"
        },
        {
          "en": "beach",
          "ar": "شاطئ"
        },
        {
          "en": "memory",
          "ar": "ذكرى"
        }
      ],
      "question": {
        "q": "How long was the train journey?",
        "qAr": "رحلة القطر خدت وقت قد إيه؟",
        "options": [
          "About one hour",
          "About three hours",
          "About five hours"
        ],
        "answer": 1
      }
    },
    {
      "id": "moving-to-a-new-street",
      "number": 19,
      "level": "A1+",
      "title": "Moving to a New Street",
      "titleAr": "النقل لشارع جديد",
      "icon": "🏠",
      "summaryAr": "نقل لشقة جديدة في شارع هادي والتعرف على الجيران.",
      "minutes": 7,
      "grammarIds": [
        "past-to-be",
        "past-simple",
        "going-to"
      ],
      "sentences": [
        {
          "en": "For five years, I lived in a small flat near my work.",
          "ar": "لمدة خمس سنين، عشت في شقة صغيرة جنب شغلي."
        },
        {
          "en": "The flat was convenient, but the street was noisy day and night.",
          "ar": "الشقة كانت مريحة، بس الشارع كان دوشة ليل ونهار."
        },
        {
          "en": "Cars, shops, and cafes made sleep difficult, especially in the hot summer.",
          "ar": "العربيات والمحلات والكافيهات خلت النوم صعب، خصوصًا في الصيف الحر."
        },
        {
          "en": "Last spring, I decided to look for a quieter place to live.",
          "ar": "الربيع اللي فات، قررت أدور على مكان أهدى للعيش."
        },
        {
          "en": "I searched online every evening and visited several flats with an agent.",
          "ar": "دوّرت أونلاين كل ليلة وزرت كذا شقة مع سمسار."
        },
        {
          "en": "Some flats were too expensive, and others were too far away.",
          "ar": "بعض الشقق كانت غالية أوي، وغيرها كانت بعيدة أوي."
        },
        {
          "en": "Finally, I found a bright flat on a quiet street with trees.",
          "ar": "أخيرًا، لقيت شقة منوّرة في شارع هادي فيه شجر."
        },
        {
          "en": "It had two bedrooms, a small balcony, and a modern kitchen inside.",
          "ar": "هي كان فيها أوضتين نوم وبلكونة صغيرة ومطبخ عصري جوّه."
        },
        {
          "en": "The rent was a little higher, but the area felt much safer.",
          "ar": "الإيجار كان أعلى شوية، بس المنطقة حسيت إنها أأمن بكتير."
        },
        {
          "en": "I signed the contract and paid the first month's rent happily.",
          "ar": "وقّعت العقد ودفعت إيجار أول شهر بسعادة."
        },
        {
          "en": "Then the hard work of packing began in my old flat.",
          "ar": "وبعدين شغل التوضيب الصعب بدأ في شقتي القديمة."
        },
        {
          "en": "I put books, clothes, and kitchen things into many cardboard boxes carefully.",
          "ar": "حطيت الكتب والهدوم وحاجات المطبخ في كراتين كتير بعناية."
        },
        {
          "en": "I wrote the name of each room on every box clearly.",
          "ar": "كتبت اسم كل أوضة على كل كرتونة بوضوح."
        },
        {
          "en": "My brother and two friends came to help me on moving day.",
          "ar": "أخويا واتنين من أصحابي جم يساعدوني يوم النقل."
        },
        {
          "en": "We carried boxes down the stairs and loaded them into a van.",
          "ar": "شيلنا الكراتين ونزلنا بيها السلم وحمّلناها في عربية نقل."
        },
        {
          "en": "The sofa was heavy, and we laughed while carrying it together slowly.",
          "ar": "الكنبة كانت تقيلة، وضحكنا وإحنا شايلينها مع بعض على مهل."
        },
        {
          "en": "By noon, my old flat was empty and strangely quiet inside.",
          "ar": "على الضهر، شقتي القديمة كانت فاضية وهادية بشكل غريب جوّه."
        },
        {
          "en": "I looked at the empty rooms and remembered many happy evenings there.",
          "ar": "بصيت على الأوض الفاضية وافتكرت سهرات سعيدة كتير هناك."
        },
        {
          "en": "Then I locked the door for the last time and left.",
          "ar": "وبعدين قفلت الباب لآخر مرة ومشيت."
        },
        {
          "en": "At the new flat, we carried everything up to the third floor.",
          "ar": "في الشقة الجديدة، شيلنا كل حاجة لحد الدور التالت."
        },
        {
          "en": "My friends were tired, so I ordered pizza and cold drinks.",
          "ar": "أصحابي كانوا تعبانين، فطلبت بيتزا ومشروبات ساقعة."
        },
        {
          "en": "We ate sitting on boxes because the table was not ready.",
          "ar": "كلنا قاعدين على الكراتين عشان الترابيزة ما كانتش جاهزة."
        },
        {
          "en": "That night, I slept on a mattress on the bedroom floor.",
          "ar": "الليلة دي، نمت على مرتبة على أرض أوضة النوم."
        },
        {
          "en": "The street was quiet, and I slept better than in months.",
          "ar": "الشارع كان هادي، ونمت أحسن من شهور فاتت."
        },
        {
          "en": "The next morning, sunlight came through the balcony door and woke me.",
          "ar": "تاني يوم الصبح، نور الشمس دخل من باب البلكونة وصحّاني."
        },
        {
          "en": "I made coffee and stood on the balcony, looking at the trees.",
          "ar": "عملت قهوة ووقفت في البلكونة، ببص على الشجر."
        },
        {
          "en": "A neighbour on the next balcony smiled and said good morning.",
          "ar": "جار في البلكونة اللي جنبي ابتسم وقال صباح الخير."
        },
        {
          "en": "Her name was Mrs. Mona, and she lived there with her daughter.",
          "ar": "اسمها كان مدام منى، وهي عايشة هناك مع بنتها."
        },
        {
          "en": "She welcomed me to the building and offered help with anything.",
          "ar": "هي رحبت بيا في العمارة وعرضت المساعدة في أي حاجة."
        },
        {
          "en": "Later, she brought me a plate of homemade cakes as a gift.",
          "ar": "بعد كده، جابتلي طبق كيك بيتي كهدية."
        },
        {
          "en": "I thanked her and felt that I chose the right street.",
          "ar": "شكرتها وحسيت إني اخترت الشارع الصح."
        },
        {
          "en": "During the first week, I unpacked boxes and arranged the furniture slowly.",
          "ar": "في أول أسبوع، فضيت الكراتين ورتبت العفش على مهل."
        },
        {
          "en": "I painted one wall light green and hung photos in the hall.",
          "ar": "دهنت حيطة واحدة أخضر فاتح وعلّقت صور في الصالة."
        },
        {
          "en": "I found a bakery, a pharmacy, and a small supermarket nearby easily.",
          "ar": "لقيت مخبز وصيدلية وسوبر ماركت صغير قريبين بسهولة."
        },
        {
          "en": "The bus stop was five minutes away, which was very convenient daily.",
          "ar": "موقف الأتوبيس كان على بعد خمس دقايق، وده كان مريح أوي كل يوم."
        },
        {
          "en": "My journey to work became longer, but the quiet nights were worth it.",
          "ar": "مشواري للشغل بقى أطول، بس الليالي الهادية كانت تستاهل."
        },
        {
          "en": "Now I am going to plant herbs on my small sunny balcony.",
          "ar": "دلوقتي هزرع أعشاب في بلكونتي الصغيرة المشمسة."
        },
        {
          "en": "I am also going to invite my family for dinner next Friday.",
          "ar": "وهعزم عيلتي كمان على العشا الجمعة الجاية."
        },
        {
          "en": "Moving is tiring, but a new home can change your daily life.",
          "ar": "النقل متعب، بس بيت جديد ممكن يغيّر حياتك اليومية."
        },
        {
          "en": "In the first days, I sometimes took the wrong bus or walked past my street because everything still felt new.",
          "ar": "في الأيام الأولى، أحيانًا خدت الأتوبيس الغلط أو عديت الشارع بتاعي عشان كل حاجة لسه حاسة إنها جديدة."
        },
        {
          "en": "Slowly, I learned the names of shops, the faces of neighbours, and the best times to buy fresh bread nearby.",
          "ar": "على مهل، اتعلمت أسامي المحلات ووشوش الجيران وأحسن أوقات شراء العيش الطازة قريب."
        },
        {
          "en": "Mrs. Mona introduced me to other neighbours, and soon people greeted me by name in the building and the street.",
          "ar": "مدام منى عرّفتني على جيران تانيين، وقريب الناس بقت تسلّم عليّا باسمي في العمارة والشارع."
        },
        {
          "en": "One neighbour helped me fix a leaking tap, and I helped him carry heavy bags up the stairs one evening.",
          "ar": "جار ساعدني أصلح حنفية بتسرّب، وأنا ساعدته يشيل أكياس تقيلة على السلم في ليلة."
        },
        {
          "en": "These small acts made the building feel like a community, not just a place with doors, stairs, and walls.",
          "ar": "الأعمال الصغيرة دي خلت العمارة تحس إنها مجتمع، مش بس مكان فيه أبواب وسلالم وحيطان."
        },
        {
          "en": "I arranged my books, put a small desk near the window, and created a corner for reading and studying English daily.",
          "ar": "رتبت كتبي، وحطيت مكتب صغير جنب الشباك، وعملت ركن للقراية ومذاكرة الإنجليزي كل يوم."
        },
        {
          "en": "In the mornings, birds sing in the trees outside, and I drink coffee on the balcony before leaving for work.",
          "ar": "الصبح، العصافير بتغني في الشجر برّه، وبشرب قهوة في البلكونة قبل ما أروح الشغل."
        },
        {
          "en": "That quiet half hour gives me energy and patience for the busy, noisy hours that follow in the city centre.",
          "ar": "نص الساعة الهادية دي بتديني طاقة وصبر للساعات المشغولة والدوشة اللي بعدها في وسط المدينة."
        },
        {
          "en": "My family visited last Friday, and my mother loved the balcony, the kitchen, and the calm street with its trees.",
          "ar": "عيلتي زارتني الجمعة اللي فاتت، وأمي حبت البلكونة والمطبخ والشارع الهادي بشجره."
        },
        {
          "en": "We cooked together, ate on the balcony, and talked about old neighbours and happy memories from my previous flat there.",
          "ar": "طبخنا مع بعض، وكلنا في البلكونة، واتكلمنا عن جيران قدام وذكريات سعيدة من شقتي اللي فاتت هناك."
        },
        {
          "en": "My father said a home is not only walls and furniture, but also light, quiet, neighbours, and good daily habits.",
          "ar": "أبويا قال إن البيت مش بس حيطان وعفش، بس كمان نور وهدوء وجيران وعادات يومية كويسة."
        },
        {
          "en": "I am going to keep the flat clean, pay rent on time, and be a good neighbour to everyone here.",
          "ar": "هحافظ على الشقة نضيفة، وأدفع الإيجار في معاده، وأكون جار كويس للكل هنا."
        },
        {
          "en": "I am also going to save money each month, because one day I would like to buy a small flat.",
          "ar": "هوفّر فلوس كمان كل شهر، عشان في يوم حابب أشتري شقة صغيرة."
        },
        {
          "en": "For now, this new street is my home, and I am grateful for the peace it gives me every day.",
          "ar": "دلوقتي، الشارع الجديد ده بيتي، وأنا ممتن للسلام اللي بيديهولي كل يوم."
        },
        {
          "en": "I already feel calmer, happier, and more at home here now.",
          "ar": "أنا حاسس من دلوقتي بهدوء وسعادة وراحة أكتر هنا."
        }
      ],
      "keyWords": [
        {
          "en": "move",
          "ar": "ينقل"
        },
        {
          "en": "rent",
          "ar": "إيجار"
        },
        {
          "en": "contract",
          "ar": "عقد"
        },
        {
          "en": "box",
          "ar": "كرتونة"
        },
        {
          "en": "balcony",
          "ar": "بلكونة"
        },
        {
          "en": "neighbour",
          "ar": "جار"
        },
        {
          "en": "furniture",
          "ar": "عفش"
        },
        {
          "en": "quiet",
          "ar": "هادي"
        }
      ],
      "question": {
        "q": "Why did he move?",
        "qAr": "ليه هو نقل؟",
        "options": [
          "His old street was noisy.",
          "His flat was too big.",
          "He changed his job."
        ],
        "answer": 0
      }
    },
    {
      "id": "the-broken-washing-machine",
      "number": 20,
      "level": "A1+",
      "title": "The Broken Washing Machine",
      "titleAr": "الغسالة البايظة",
      "icon": "🧺",
      "summaryAr": "غسالة باظت في وقت صعب واتصلحت في الآخر.",
      "minutes": 7,
      "grammarIds": [
        "past-simple",
        "past-questions",
        "going-to"
      ],
      "sentences": [
        {
          "en": "On Saturday morning, I put my dirty clothes into the washing machine.",
          "ar": "يوم السبت الصبح، حطيت هدومي الوسخة في الغسالة."
        },
        {
          "en": "I added soap powder, closed the door, and pressed the start button.",
          "ar": "حطيت مسحوق غسيل وقفلت الباب ودوست على زرار التشغيل."
        },
        {
          "en": "The machine made a strange noise, then stopped after two minutes.",
          "ar": "الغسالة عملت صوت غريب، وبعدين وقفت بعد دقيقتين."
        },
        {
          "en": "Water stayed inside, and the clothes were wet and soapy everywhere.",
          "ar": "المية فضلت جوّه، والهدوم كانت مبلولة ومليانة صابون في كل مكان."
        },
        {
          "en": "I pressed the button again, but nothing happened at all this time.",
          "ar": "دوست على الزرار تاني، بس ما حصلش حاجة خالص المرة دي."
        },
        {
          "en": "I checked the electricity and the water tap behind the machine carefully.",
          "ar": "شيّكت على الكهربا وحنفية المية ورا الغسالة بعناية."
        },
        {
          "en": "Both were fine, so the problem was inside the machine itself.",
          "ar": "الاتنين كانوا كويسين، فالمشكلة كانت جوّه الغسالة نفسها."
        },
        {
          "en": "I opened the door slowly and took out the wet clothes.",
          "ar": "فتحت الباب على مهل وطلعت الهدوم المبلولة."
        },
        {
          "en": "I put them in a big bowl and carried them to the bathroom.",
          "ar": "حطيتهم في طبق كبير وشيلتهم للحمام."
        },
        {
          "en": "Washing clothes by hand is hard work, especially heavy jeans and towels.",
          "ar": "غسل الهدوم بالإيد شغل صعب، خصوصًا الجينز التقيل والفوط."
        },
        {
          "en": "I washed only my work shirts because I needed them on Monday.",
          "ar": "غسلت قمصان الشغل بس عشان كنت محتاجهم يوم الاتنين."
        },
        {
          "en": "Then I called a repairman whose number my neighbour gave me earlier.",
          "ar": "وبعدين كلمت فني تصليح جاري اداني رقمه قبل كده."
        },
        {
          "en": "He asked me questions about the noise and the machine's age.",
          "ar": "هو سألني أسئلة عن الصوت وعمر الغسالة."
        },
        {
          "en": "Did it leak water, and did it smell like burning plastic?",
          "ar": "هل سرّبت مية، وهل كانت ريحتها بلاستيك محروق؟"
        },
        {
          "en": "I told him there was no leak, but the noise was loud.",
          "ar": "قلتله مافيش تسريب، بس الصوت كان عالي."
        },
        {
          "en": "He said he was going to come at four in the afternoon.",
          "ar": "هو قال إنه هييجي الساعة أربعة العصر."
        },
        {
          "en": "While I waited, I cleaned the kitchen and hung my shirts outside.",
          "ar": "وأنا مستني، نضفت المطبخ وعلّقت قمصاني برّه."
        },
        {
          "en": "The sun was strong, so the shirts dried quickly on the balcony.",
          "ar": "الشمس كانت قوية، فالقمصان نشفت بسرعة في البلكونة."
        },
        {
          "en": "At four o'clock, the repairman arrived with a bag of tools.",
          "ar": "الساعة أربعة، فني التصليح وصل بشنطة عدة."
        },
        {
          "en": "He was a polite young man named Adel with long experience.",
          "ar": "هو كان شاب مهذب اسمه عادل عنده خبرة طويلة."
        },
        {
          "en": "He pulled the machine out and opened the back panel carefully.",
          "ar": "هو سحب الغسالة لبرّه وفتح الضهر بعناية."
        },
        {
          "en": "Inside, he found a small coin and a button blocking the pump.",
          "ar": "جوّه، لقى عملة صغيرة وزرار سادين الطلمبة."
        },
        {
          "en": "He laughed and said this problem happens in many homes weekly.",
          "ar": "هو ضحك وقال إن المشكلة دي بتحصل في بيوت كتير كل أسبوع."
        },
        {
          "en": "He removed the coin, cleaned the pump, and checked the belt.",
          "ar": "هو شال العملة ونضف الطلمبة وشيّك على السير."
        },
        {
          "en": "The belt was old and weak, so he replaced it too.",
          "ar": "السير كان قديم وضعيف، فغيّره كمان."
        },
        {
          "en": "Then he ran a short wash to test the machine properly.",
          "ar": "وبعدين شغّل غسلة قصيرة عشان يختبر الغسالة كويس."
        },
        {
          "en": "The machine worked quietly, and water flowed in and out normally.",
          "ar": "الغسالة اشتغلت بهدوء، والمية دخلت وخرجت بشكل طبيعي."
        },
        {
          "en": "I felt relieved because a new machine costs a lot nowadays.",
          "ar": "حسيت بارتياح عشان غسالة جديدة بتكلف كتير دلوقتي."
        },
        {
          "en": "The repair was not cheap, but it was cheaper than buying new.",
          "ar": "التصليح ما كانش رخيص، بس كان أرخص من شراء واحدة جديدة."
        },
        {
          "en": "I paid Adel and thanked him for coming on the same day.",
          "ar": "دفعت لعادل وشكرته إنه جه في نفس اليوم."
        },
        {
          "en": "He gave me advice to check pockets before every wash carefully.",
          "ar": "هو اداني نصيحة أشيّك على الجيوب قبل كل غسلة بعناية."
        },
        {
          "en": "He also told me to clean the filter once every month.",
          "ar": "هو قالي كمان أنضف الفلتر مرة كل شهر."
        },
        {
          "en": "That evening, I washed all the remaining clothes with great happiness.",
          "ar": "الليلة دي، غسلت كل الهدوم الباقية بسعادة كبيرة."
        },
        {
          "en": "The clean smell of clothes filled the flat and made me smile.",
          "ar": "ريحة الهدوم النضيفة ملت الشقة وخلتني أبتسم."
        },
        {
          "en": "I hung everything on the balcony under the evening sky outside.",
          "ar": "علّقت كل حاجة في البلكونة تحت سما الليل برّه."
        },
        {
          "en": "Now I am going to check every pocket before washing clothes.",
          "ar": "دلوقتي هشيّك على كل جيب قبل غسل الهدوم."
        },
        {
          "en": "I am also going to save Adel's number in my phone safely.",
          "ar": "وهحفظ كمان رقم عادل في تليفوني بأمان."
        },
        {
          "en": "Small machines do big work for us every single week quietly.",
          "ar": "ماكينات صغيرة بتعمل شغل كبير لينا كل أسبوع بهدوء."
        },
        {
          "en": "Before Adel came, I searched online for possible problems, but the advice was confusing and full of technical words I hated.",
          "ar": "قبل ما عادل ييجي، دوّرت أونلاين على مشاكل محتملة، بس النصايح كانت ملخبطة ومليانة كلمات تقنية كرهتها."
        },
        {
          "en": "I thought about buying a new machine, but prices were high and my savings were for other important family needs.",
          "ar": "فكرت أشتري غسالة جديدة، بس الأسعار كانت عالية ومدخراتي كانت لاحتياجات عائلية مهمة تانية."
        },
        {
          "en": "My neighbour told me a good repairman can save you money and keep a good machine working for many years.",
          "ar": "جاري قالي إن فني تصليح كويس ممكن يوفّرلك فلوس ويخلي غسالة كويسة شغالة لسنين كتير."
        },
        {
          "en": "Adel explained everything clearly, showed me the old belt, and did not try to sell me unnecessary new parts.",
          "ar": "عادل شرح كل حاجة بوضوح، وورّاني السير القديم، وما حاولش يبيعلي قطع جديدة مش ضرورية."
        },
        {
          "en": "That honesty made me trust him, and I recommended him to two neighbours in my building the following week immediately.",
          "ar": "الأمانة دي خلتني أثق فيه، ورشحته لجارين في العمارة بتاعتي الأسبوع اللي بعده فورًا."
        },
        {
          "en": "Washing by hand taught me how much work women in my grandmother's time did every day without modern machines helping.",
          "ar": "الغسل بالإيد علّمني قد إيه شغل الستات في زمن جدتي عملوه كل يوم من غير ماكينات عصرية تساعدهم."
        },
        {
          "en": "My grandmother washed clothes for a big family, carried water, and still found time to cook and care for children.",
          "ar": "جدتي غسلت هدوم لعيلة كبيرة، وشالت مية، ولسه لقت وقت تطبخ وتهتم بالأطفال."
        },
        {
          "en": "Now, when I press the start button, I feel grateful for clean water, electricity, and a machine that works well.",
          "ar": "دلوقتي، لما بدوس على زرار التشغيل، بحس بالامتنان للمية النضيفة والكهربا وغسالة شغالة كويس."
        },
        {
          "en": "I check pockets for coins, keys, and tissues, because small things can cause big problems inside a washing machine quickly.",
          "ar": "بشيّك على الجيوب عشان العملات والمفاتيح والمناديل، عشان حاجات صغيرة ممكن تعمل مشاكل كبيرة جوّه غسالة بسرعة."
        },
        {
          "en": "I also clean the filter monthly, wipe the door, and leave it open a little after every wash cycle.",
          "ar": "بنضف الفلتر كمان كل شهر، وبمسح الباب، وبسيبه مفتوح شوية بعد كل دورة غسيل."
        },
        {
          "en": "These simple habits are going to keep the machine healthy and save me money on repairs in the future.",
          "ar": "العادات البسيطة دي هتحافظ على الغسالة سليمة وتوفّرلي فلوس في التصليحات في المستقبل."
        },
        {
          "en": "That Saturday started with worry and wet clothes, but it ended with clean shirts, a lesson, and a trusted repairman.",
          "ar": "السبت ده بدأ بقلق وهدوم مبلولة، بس انتهى بقمصان نضيفة ودرس وفني تصليح موثوق."
        },
        {
          "en": "Sometimes a broken thing teaches you patience, gratitude, and the value of people who know how to fix things.",
          "ar": "أحيانًا حاجة بايظة بتعلّمك الصبر والامتنان وقيمة الناس اللي عارفين إزاي يصلحوا الحاجات."
        },
        {
          "en": "I hung the last towel, made tea, and enjoyed the quiet sound of a home working normally again that evening.",
          "ar": "علّقت آخر فوطة، وعملت شاي، واستمتعت بصوت بيت شغال بشكل طبيعي تاني بهدوء الليلة دي."
        },
        {
          "en": "Next Saturday, I am going to wash early, check pockets carefully, and then enjoy my day without any laundry worries.",
          "ar": "السبت الجاي، هغسل بدري، وأشيّك على الجيوب بعناية، وبعدين أستمتع بيومي من غير أي قلق غسيل."
        },
        {
          "en": "We only notice them when they suddenly stop working one day.",
          "ar": "إحنا بنلاحظهم بس لما يوقفوا عن الشغل فجأة في يوم."
        }
      ],
      "keyWords": [
        {
          "en": "washing machine",
          "ar": "غسالة"
        },
        {
          "en": "repairman",
          "ar": "فني تصليح"
        },
        {
          "en": "pump",
          "ar": "طلمبة"
        },
        {
          "en": "coin",
          "ar": "عملة"
        },
        {
          "en": "belt",
          "ar": "سير"
        },
        {
          "en": "filter",
          "ar": "فلتر"
        },
        {
          "en": "leak",
          "ar": "تسريب"
        },
        {
          "en": "relieved",
          "ar": "مرتاح"
        }
      ],
      "question": {
        "q": "What blocked the pump?",
        "qAr": "إيه اللي سد الطلمبة؟",
        "options": [
          "A sock",
          "A coin and a button",
          "A towel"
        ],
        "answer": 1
      }
    },
    {
      "id": "a-weekend-with-old-friends",
      "number": 21,
      "level": "A1+",
      "title": "A Weekend with Old Friends",
      "titleAr": "ويك إند مع صحاب قدام",
      "icon": "🧺",
      "summaryAr": "منى بتقضي ويك إند دافي مع صحابها القدام وبتفتكر أيام زمان.",
      "minutes": 7,
      "grammarIds": [
        "past-simple",
        "comparatives",
        "going-to"
      ],
      "sentences": [
        {
          "en": "Last Friday evening, Mona finished her work at six and took a slow bus to the small town where she grew up.",
          "ar": "يوم الجمعة اللي فاتت بالليل، منى خلصت شغلها الساعة ستة وخدت أتوبيس بطيء للبلد الصغيرة اللي اتربت فيها."
        },
        {
          "en": "She carried a blue bag, a box of cakes, and a warm jacket because the nights there were colder than in the city.",
          "ar": "كانت شايلة شنطة زرقا وعلبة كيك وجاكيت تقيل عشان الليالي هناك كانت أبرد من المدينة."
        },
        {
          "en": "Her old friends Sara and Karim were waiting for her at the station with big smiles and two cups of hot tea.",
          "ar": "صحابها القدام سارة وكريم كانوا مستنيينها في المحطة بابتسامات كبيرة وكوبايتين شاي سخن."
        },
        {
          "en": "They last saw each other almost two years ago, but they started talking at once like no time passed at all.",
          "ar": "آخر مرة شافوا بعض كانت من حوالي سنتين، بس بدأوا يتكلموا على طول كأن مافيش وقت عدى خالص."
        },
        {
          "en": "Sara drove them to her small house near the river, and Karim told funny stories about his job at the school.",
          "ar": "سارة وصلتهم بعربيتها لبيتها الصغير جنب النهر، وكريم حكى حكايات مضحكة عن شغله في المدرسة."
        },
        {
          "en": "The house smelled of fresh bread and soup, and there were flowers on the table and photos on every wall.",
          "ar": "البيت كانت ريحته عيش طازة وشوربة، وكان فيه ورد على الترابيزة وصور على كل حيطة."
        },
        {
          "en": "Mona put her bag in the guest room and then helped Sara cut vegetables while Karim made a salad with lemon and oil.",
          "ar": "منى حطت شنطتها في أوضة الضيوف وبعدين ساعدت سارة تقطع الخضار وكريم عمل سلطة بالليمون والزيت."
        },
        {
          "en": "At dinner they talked about their families, their work, and the teachers they loved and feared when they were young students.",
          "ar": "على العشا اتكلموا عن عائلاتهم وشغلهم والمدرسين اللي حبوهم وخافوا منهم وهم طلبة صغيرين."
        },
        {
          "en": "Karim said his students were clever but noisy, and Sara said her hospital job was hard but full of kind people.",
          "ar": "كريم قال إن طلبته شاطرين بس مزعجين، وسارة قالت إن شغلها في المستشفى صعب بس مليان ناس طيبة."
        },
        {
          "en": "Mona told them about her new flat, her long hours at the office, and her plan to learn French next year.",
          "ar": "منى حكت لهم عن شقتها الجديدة وساعات شغلها الطويلة في المكتب وخطتها تتعلم فرنساوي السنة الجاية."
        },
        {
          "en": "After dinner they sat outside under a clear sky and looked at old photos from school trips and birthday parties.",
          "ar": "بعد العشا قعدوا بره تحت سما صافية واتفرجوا على صور قديمة من رحلات المدرسة وحفلات عيد الميلاد."
        },
        {
          "en": "In one photo they were sixteen, thin and happy, and they wore strange clothes that made all three of them laugh loudly.",
          "ar": "في صورة كان عندهم ستاشر سنة، رفيعين ومبسوطين، ولابسين هدوم غريبة خلت التلاتة يضحكوا بصوت عالي."
        },
        {
          "en": "Sara remembered a rainy trip to the sea when their bus broke down and they sang songs for three hours.",
          "ar": "سارة افتكرت رحلة للبحر في المطر لما الأتوبيس عطل وفضلوا يغنوا تلات ساعات."
        },
        {
          "en": "Karim remembered the day Mona lost her keys at the market and a kind old man helped them find them.",
          "ar": "كريم افتكر اليوم اللي منى ضيعت فيه مفاتيحها في السوق وراجل عجوز طيب ساعدهم يلاقوها."
        },
        {
          "en": "They laughed until their stomachs hurt, and then they became quiet because they missed those easy days very much.",
          "ar": "ضحكوا لحد ما بطنهم وجعتهم، وبعدين سكتوا عشان الأيام السهلة دي وحشتهم أوي."
        },
        {
          "en": "On Saturday morning they woke up early, drank coffee on the roof, and watched the sun rise over the green fields.",
          "ar": "صباح السبت صحيوا بدري وشربوا قهوة على السطح واتفرجوا على الشمس وهي بتطلع فوق الغيطان الخضرا."
        },
        {
          "en": "The air was clean and quiet, and Mona felt calmer than she felt in the city for a long time.",
          "ar": "الهوا كان نضيف وهادي، ومنى حسّت بهدوء أكتر من اللي حسّته في المدينة من زمان."
        },
        {
          "en": "They bought bread, cheese, eggs, and fruit from the market, where every seller knew Sara and asked about her family.",
          "ar": "اشتروا عيش وجبنة وبيض وفاكهة من السوق، وكل بياع هناك كان عارف سارة وسأل عن عيلتها."
        },
        {
          "en": "An old woman gave them extra oranges for free and told Mona that she still looked like her kind mother.",
          "ar": "ست عجوزة ادتهم برتقان زيادة ببلاش وقالت لمنى إنها لسه شبه أمها الطيبة."
        },
        {
          "en": "After breakfast they walked along the river and talked about money, health, love, and the difficult choices of adult life.",
          "ar": "بعد الفطار مشيوا جنب النهر واتكلموا عن الفلوس والصحة والحب واختيارات الكبار الصعبة."
        },
        {
          "en": "Sara wanted a bigger house but she did not want a big loan from the bank for many years.",
          "ar": "سارة كانت عايزة بيت أكبر بس ماكانتش عايزة قرض كبير من البنك لسنين طويلة."
        },
        {
          "en": "Karim wanted to travel abroad, but he also wanted to stay near his parents because they were getting older.",
          "ar": "كريم كان عايز يسافر بره، بس كمان كان عايز يفضل جنب أهله عشان بيكبروا في السن."
        },
        {
          "en": "Mona wanted more free time, but her job paid well and she was afraid to change it too quickly.",
          "ar": "منى كانت عايزة وقت فاضي أكتر، بس شغلها كان بيقبض كويس وكانت خايفة تغيره بسرعة."
        },
        {
          "en": "They did not solve all their problems, but talking honestly made each problem feel smaller and less lonely.",
          "ar": "ماحلوش كل مشاكلهم، بس الكلام بصراحة خلّى كل مشكلة تبان أصغر وأقل وحدة."
        },
        {
          "en": "In the afternoon they cooked a big lunch together and invited Sara's neighbours, an old couple and their young granddaughter.",
          "ar": "العصر طبخوا غدا كبير مع بعض وعزموا جيران سارة، راجل وست كبار وحفيدتهم الصغيرة."
        },
        {
          "en": "The little girl showed them her drawings, and Karim taught her a card game that they played as children.",
          "ar": "البنت الصغيرة ورّتهم رسوماتها، وكريم علمها لعبة كوتشينة كانوا بيلعبوها وهم عيال."
        },
        {
          "en": "Later they rode bicycles to a small lake, swam in the cold water, and ate cakes on the grass.",
          "ar": "بعد كده ركبوا عجل لبحيرة صغيرة وعاموا في المية الساقعة وكلوا كيك على النجيلة."
        },
        {
          "en": "Mona was slower than her friends on the bicycle, but she was happier than she was for many months.",
          "ar": "منى كانت أبطأ من صحابها على العجلة، بس كانت مبسوطة أكتر من شهور كتير فاتت."
        },
        {
          "en": "In the evening they watched an old film, ate popcorn, and argued in a friendly way about the best actor.",
          "ar": "بالليل اتفرجوا على فيلم قديم وكلوا فشار واتخانقوا بود عن أحسن ممثل."
        },
        {
          "en": "Before bed, Sara said that good friends do not need to meet every week to stay close in life.",
          "ar": "قبل النوم، سارة قالت إن الصحاب الكويسين مش لازم يتقابلوا كل أسبوع عشان يفضلوا قريبين في الحياة."
        },
        {
          "en": "On Sunday they cleaned the house together, washed the dishes, and packed Mona's bag with cheese, oranges, and homemade jam.",
          "ar": "يوم الحد نضفوا البيت مع بعض وغسلوا الأطباق وملوا شنطة منى جبنة وبرتقان ومربى بيتي."
        },
        {
          "en": "Karim gave her a small book of poems and wrote inside it that they were going to meet again soon.",
          "ar": "كريم اداها كتاب شعر صغير وكتب جواه إنهم هيتقابلوا تاني قريب."
        },
        {
          "en": "They made a clear plan to spend a weekend together every three months, in a different town each time.",
          "ar": "عملوا خطة واضحة يقضوا ويك إند مع بعض كل تلات شهور، في بلد مختلفة كل مرة."
        },
        {
          "en": "At the station Mona hugged them both and promised to call every Sunday evening, even when she was busy.",
          "ar": "في المحطة منى حضنتهم هما الاتنين ووعدت تتصل كل حد بالليل، حتى وهي مشغولة."
        },
        {
          "en": "On the bus home she looked at the fields and felt tired, sad, and grateful at the same time.",
          "ar": "في الأتوبيس وهي راجعة بصت على الغيطان وحسّت بتعب وحزن وامتنان في نفس الوقت."
        },
        {
          "en": "She understood that work and money were important, but old friends gave her strength that nothing else could give.",
          "ar": "فهمت إن الشغل والفلوس مهمين، بس الصحاب القدام بيدوها قوة مافيش حاجة تانية تقدر تديها."
        },
        {
          "en": "When she arrived home, she put the photos on her wall and sent a warm message to Sara and Karim.",
          "ar": "لما وصلت البيت، حطت الصور على حيطتها وبعتت رسالة حلوة لسارة وكريم."
        },
        {
          "en": "That night she slept very well, and she was already looking forward to their next weekend together in spring.",
          "ar": "الليلة دي نامت كويس أوي، وكانت من دلوقتي مستنية الويك إند الجاي مع بعض في الربيع."
        }
      ],
      "keyWords": [
        {
          "en": "station",
          "ar": "محطة"
        },
        {
          "en": "neighbour",
          "ar": "جار"
        },
        {
          "en": "loan",
          "ar": "قرض"
        },
        {
          "en": "grateful",
          "ar": "ممتن"
        },
        {
          "en": "childhood",
          "ar": "طفولة"
        },
        {
          "en": "promise",
          "ar": "يوعد"
        },
        {
          "en": "field",
          "ar": "غيط"
        },
        {
          "en": "memory",
          "ar": "ذكرى"
        }
      ],
      "question": {
        "q": "How often are the friends going to meet?",
        "qAr": "الصحاب هيتقابلوا كل قد إيه؟",
        "options": [
          "Every week",
          "Every three months",
          "Every two years"
        ],
        "answer": 1
      }
    },
    {
      "id": "learning-to-drive",
      "number": 22,
      "level": "A1+",
      "title": "Learning to Drive",
      "titleAr": "تعلم السواقة",
      "icon": "🚗",
      "summaryAr": "عمر بياخد دروس سواقة وبيتعلم يبقى هادي وواثق في الشارع.",
      "minutes": 7,
      "grammarIds": [
        "past-simple",
        "can-could",
        "comparatives"
      ],
      "sentences": [
        {
          "en": "Omar was thirty years old, but he could not drive a car, and this often made his daily life difficult.",
          "ar": "عمر كان عنده تلاتين سنة، بس ماكانش بيعرف يسوق عربية، وده كان بيصعّب حياته اليومية كتير."
        },
        {
          "en": "He took two buses to work every morning and sometimes arrived late when the traffic was very bad.",
          "ar": "كان بياخد أتوبيسين للشغل كل صبح وساعات يوصل متأخر لما الزحمة تبقى وحشة أوي."
        },
        {
          "en": "His wife drove their small car, but she was tired of taking him everywhere on her days off.",
          "ar": "مراته كانت بتسوق عربيتهم الصغيرة، بس تعبت من توصيله لكل حتة في أيام أجازتها."
        },
        {
          "en": "One evening she said kindly that it was time for him to learn, and Omar agreed at once.",
          "ar": "في ليلة قالت له بلطف إن جه الوقت يتعلم، وعمر وافق على طول."
        },
        {
          "en": "The next day he called a driving school near his home and asked about the price and the times.",
          "ar": "تاني يوم اتصل بمدرسة سواقة قريبة من بيته وسأل عن السعر والمواعيد."
        },
        {
          "en": "The woman on the phone was friendly and said that a course of ten lessons was cheaper than single lessons.",
          "ar": "الست اللي ردت على التليفون كانت لطيفة وقالت إن كورس عشر حصص أرخص من الحصص لوحدها."
        },
        {
          "en": "Omar paid for the course and chose lessons on Tuesday and Thursday evenings after his work at the office.",
          "ar": "عمر دفع تمن الكورس واختار حصص يوم التلات والخميس بالليل بعد شغله في المكتب."
        },
        {
          "en": "His teacher was a calm man called Mr Adel, who had twenty years of experience on busy city roads.",
          "ar": "مدرسه كان راجل هادي اسمه الأستاذ عادل، عنده عشرين سنة خبرة في شوارع المدينة الزحمة."
        },
        {
          "en": "In the first lesson Omar sat in the driver's seat and his hands were shaking on the wheel.",
          "ar": "في أول حصة عمر قعد على كرسي السواق وإيديه كانت بتترعش على الدركسيون."
        },
        {
          "en": "Mr Adel smiled and told him to breathe slowly, check the mirrors, and never hurry at the start.",
          "ar": "الأستاذ عادل ابتسم وقاله يتنفس براحة ويبص في المرايات ومايستعجلش أبدًا في الأول."
        },
        {
          "en": "They drove around a quiet street near a park, and Omar stopped and started the car many times.",
          "ar": "ساقوا حوالين شارع هادي جنب جنينة، وعمر وقف وحرّك العربية مرات كتير."
        },
        {
          "en": "He made mistakes with the pedals, but the teacher did not shout and explained everything in a clear way.",
          "ar": "غلط في الدواسات، بس المدرس مازعقش وشرح كل حاجة بطريقة واضحة."
        },
        {
          "en": "After the lesson Omar felt tired but proud because he drove a real car for the first time.",
          "ar": "بعد الحصة عمر حس بتعب بس بفخر عشان ساق عربية حقيقية لأول مرة."
        },
        {
          "en": "In the second lesson they practised turning left and right at small crossings with few cars and people.",
          "ar": "في الحصة التانية اتدربوا على اللف شمال ويمين في تقاطعات صغيرة فيها عربيات وناس قليلين."
        },
        {
          "en": "Omar forgot to look in the mirror once, and a bicycle passed very close to his door.",
          "ar": "عمر نسي يبص في المراية مرة، وعجلة عدت قريب أوي من بابه."
        },
        {
          "en": "Mr Adel said that a good driver always looks twice and thinks about other people on the road.",
          "ar": "الأستاذ عادل قال إن السواق الكويس دايمًا يبص مرتين ويفكر في الناس التانية في الشارع."
        },
        {
          "en": "By the fourth lesson Omar could drive on bigger roads, but parking was still the hardest thing for him.",
          "ar": "على الحصة الرابعة عمر بقى يقدر يسوق في شوارع أكبر، بس الركنة لسه كانت أصعب حاجة ليه."
        },
        {
          "en": "He tried to park between two cars and turned the wheel too late, so the car was not straight.",
          "ar": "حاول يركن بين عربيتين ولف الدركسيون متأخر، فالعربية ماكانتش عدلة."
        },
        {
          "en": "They practised parking for a whole hour in an empty place behind a supermarket on a quiet afternoon.",
          "ar": "اتدربوا على الركنة ساعة كاملة في حتة فاضية ورا سوبر ماركت في عصر هادي."
        },
        {
          "en": "Slowly Omar understood the size of the car and began to park better and with more confidence.",
          "ar": "بشويش عمر فهم حجم العربية وبدأ يركن أحسن وبثقة أكتر."
        },
        {
          "en": "One rainy evening the roads were wet and dark, and Omar wanted to cancel the lesson and go home.",
          "ar": "في ليلة مطر الشوارع كانت مبلولة وضلمة، وعمر كان عايز يلغي الحصة ويروح البيت."
        },
        {
          "en": "Mr Adel said that rain was good practice because a driver must learn in all kinds of weather.",
          "ar": "الأستاذ عادل قال إن المطر تدريب كويس عشان السواق لازم يتعلم في كل أنواع الجو."
        },
        {
          "en": "Omar drove more slowly than usual, kept a safe distance, and used the lights in the correct way.",
          "ar": "عمر ساق أبطأ من العادي وخلّى مسافة أمان واستخدم النور بالطريقة الصح."
        },
        {
          "en": "When the lesson finished, he was surprised that he felt calmer in the rain than he expected.",
          "ar": "لما الحصة خلصت، اتفاجئ إنه حس بهدوء في المطر أكتر ما كان متوقع."
        },
        {
          "en": "His wife noticed the change and said that he was more patient at home and in the street.",
          "ar": "مراته لاحظت التغيير وقالت إنه بقى صبور أكتر في البيت وفي الشارع."
        },
        {
          "en": "Before the test Omar studied the road signs every night and asked his wife to test him at dinner.",
          "ar": "قبل الامتحان عمر ذاكر علامات المرور كل ليلة وطلب من مراته تختبره على العشا."
        },
        {
          "en": "He sometimes mixed two signs, but he learned them with small pictures and funny stories in his notebook.",
          "ar": "ساعات كان بيتلخبط بين علامتين، بس اتعلمهم برسومات صغيرة وحكايات مضحكة في كشكوله."
        },
        {
          "en": "On the day of the test he woke up early, ate a good breakfast, and arrived at the centre on time.",
          "ar": "يوم الامتحان صحي بدري وفطر فطار كويس ووصل المركز في معاده."
        },
        {
          "en": "The examiner was a serious woman with a notebook, and she asked him to drive through the town centre.",
          "ar": "الممتحنة كانت ست جدية معاها كشكول، وطلبت منه يسوق في وسط البلد."
        },
        {
          "en": "Omar checked his mirrors, stopped for people at crossings, and parked carefully between two old cars.",
          "ar": "عمر بص في مراياته ووقف للناس عند التقاطعات وركن بحرص بين عربيتين قدام."
        },
        {
          "en": "At one crossing a taxi driver honked loudly, but Omar stayed calm and waited for a safe moment.",
          "ar": "عند تقاطع سواق تاكسي كلاكس بصوت عالي، بس عمر فضل هادي واستنى لحظة أمان."
        },
        {
          "en": "When they returned, the examiner smiled and told him that he passed the test with very good marks.",
          "ar": "لما رجعوا، الممتحنة ابتسمت وقالت له إنه نجح في الامتحان بدرجات كويسة أوي."
        },
        {
          "en": "Omar called his wife at once, and she laughed with joy and asked him to drive her home.",
          "ar": "عمر اتصل بمراته على طول، وهي ضحكت من الفرحة وطلبت منه يسوقها للبيت."
        },
        {
          "en": "That evening he drove slowly to a restaurant by the river and parked the car without any help.",
          "ar": "الليلة دي ساق براحة لمطعم جنب النهر وركن العربية من غير أي مساعدة."
        },
        {
          "en": "They celebrated with grilled fish and juice, and Omar thanked his wife for pushing him to learn.",
          "ar": "احتفلوا بسمك مشوي وعصير، وعمر شكر مراته عشان شجعته يتعلم."
        },
        {
          "en": "Now he drives to work every day, but he still leaves early because he does not like rushing.",
          "ar": "دلوقتي بيسوق للشغل كل يوم، بس لسه بيطلع بدري عشان مابيحبش الاستعجال."
        },
        {
          "en": "He also takes his parents shopping on Fridays and helps his neighbours when they need a lift somewhere.",
          "ar": "كمان بياخد أهله يتسوقوا يوم الجمعة وبيساعد جيرانه لما يحتاجوا توصيلة لأي حتة."
        },
        {
          "en": "On his first long drive, Omar took his wife to visit her sister in a town two hours away.",
          "ar": "في أول سواقة طويلة ليه، عمر خد مراته تزور أختها في بلد على بعد ساعتين."
        },
        {
          "en": "Before leaving he checked the oil, water, and tyres, and he planned a rest stop on the way.",
          "ar": "قبل ما يطلع طمن على الزيت والمية والكاوتش، وخطط لاستراحة في الطريق."
        },
        {
          "en": "They stopped for tea at a small cafe and arrived safely, relaxed, and proud of the journey.",
          "ar": "وقفوا يشربوا شاي في كافيه صغير ووصلوا بأمان ومرتاحين وفخورين بالرحلة."
        },
        {
          "en": "Omar realised that driving was not about speed, but about arriving safely and caring for everyone.",
          "ar": "عمر فهم إن السواقة مش عن السرعة، بس عن الوصول بأمان والاهتمام بكل الناس."
        },
        {
          "en": "Learning to drive gave Omar more freedom, but it also taught him patience, care, and respect for others.",
          "ar": "تعلم السواقة ادى عمر حرية أكتر، بس كمان علمه الصبر والحرص واحترام الناس."
        }
      ],
      "keyWords": [
        {
          "en": "driving school",
          "ar": "مدرسة سواقة"
        },
        {
          "en": "mirror",
          "ar": "مراية"
        },
        {
          "en": "wheel",
          "ar": "دركسيون"
        },
        {
          "en": "parking",
          "ar": "ركنة"
        },
        {
          "en": "traffic",
          "ar": "زحمة مرور"
        },
        {
          "en": "examiner",
          "ar": "ممتحن"
        },
        {
          "en": "licence",
          "ar": "رخصة"
        },
        {
          "en": "patient",
          "ar": "صبور"
        }
      ],
      "question": {
        "q": "What was the hardest thing for Omar?",
        "qAr": "إيه كانت أصعب حاجة على عمر؟",
        "options": [
          "Parking",
          "Driving in rain",
          "Road signs"
        ],
        "answer": 0
      }
    },
    {
      "id": "the-night-shift",
      "number": 23,
      "level": "A1+",
      "title": "The Night Shift",
      "titleAr": "شيفت الليل",
      "icon": "🌙",
      "summaryAr": "ليلى بتشتغل شيفت ليل في مستشفى وبتتعلم توازن بين الشغل والنوم والعيلة.",
      "minutes": 7,
      "grammarIds": [
        "present-simple",
        "frequency-adverbs",
        "past-simple"
      ],
      "sentences": [
        {
          "en": "Layla worked as a nurse in a big hospital, and three nights every week she did the night shift.",
          "ar": "ليلى كانت بتشتغل ممرضة في مستشفى كبيرة، وتلات ليالي كل أسبوع كانت بتعمل شيفت الليل."
        },
        {
          "en": "Her shift started at ten in the evening and finished at six in the morning the next day.",
          "ar": "شيفتها كان بيبدأ الساعة عشرة بالليل ويخلص ستة الصبح تاني يوم."
        },
        {
          "en": "Many people thought night work was easy because the hospital was quiet, but Layla knew the truth well.",
          "ar": "ناس كتير كانت فاكرة شغل الليل سهل عشان المستشفى هادية، بس ليلى كانت عارفة الحقيقة كويس."
        },
        {
          "en": "At night there were fewer doctors and nurses, so every person had more patients and more responsibility.",
          "ar": "بالليل كان فيه دكاترة وممرضات أقل، فكل واحد كان عنده مرضى أكتر ومسؤولية أكتر."
        },
        {
          "en": "Before her shift Layla slept in the afternoon while her children were at school and the house was quiet.",
          "ar": "قبل شيفتها ليلى كانت بتنام العصر وعيالها في المدرسة والبيت هادي."
        },
        {
          "en": "She put a sign on her bedroom door, and her husband told the children not to make loud noise.",
          "ar": "كانت بتحط علامة على باب أوضة نومها، وجوزها يقول للعيال مايعملوش دوشة عالية."
        },
        {
          "en": "At eight she woke up, showered, ate a light dinner, and packed fruit and sandwiches in her bag.",
          "ar": "الساعة تمانية كانت بتصحى وتستحمى وتتعشى عشا خفيف وتحط فاكهة وسندويتشات في شنطتها."
        },
        {
          "en": "She kissed her children goodnight and took a taxi to the hospital through streets that were almost empty.",
          "ar": "كانت تبوس عيالها قبل النوم وتاخد تاكسي للمستشفى في شوارع فاضية تقريبًا."
        },
        {
          "en": "The hospital at night had a special feeling, with soft lights, quiet halls, and the smell of coffee.",
          "ar": "المستشفى بالليل كان ليها إحساس خاص، بنور هادي وطرقات هادية وريحة قهوة."
        },
        {
          "en": "Layla checked her patients one by one, wrote their temperatures, and gave medicine at the right times.",
          "ar": "ليلى كانت بتطمن على مرضاها واحد واحد وتكتب حرارتهم وتدي الدوا في مواعيده الصح."
        },
        {
          "en": "An old man in room twelve could not sleep because he was worried about his operation in the morning.",
          "ar": "راجل عجوز في أوضة اتناشر ماكانش عارف ينام عشان قلقان من عمليته الصبح."
        },
        {
          "en": "Layla sat with him for ten minutes, held his hand, and told him about her own father's operation.",
          "ar": "ليلى قعدت معاه عشر دقايق ومسكت إيده وحكت له عن عملية أبوها."
        },
        {
          "en": "He calmed down slowly and finally slept, and Layla felt that kindness was also a kind of medicine.",
          "ar": "هدي بشويش ونام أخيرًا، وليلى حسّت إن الطيبة كمان نوع من الدوا."
        },
        {
          "en": "At midnight she ate her sandwich with two colleagues and they talked about their families and their plans.",
          "ar": "نص الليل كلت سندويتشها مع اتنين من زمايلها واتكلموا عن عائلاتهم وخططهم."
        },
        {
          "en": "Her friend Dina was studying to become a doctor, and she often read her books during quiet moments.",
          "ar": "صاحبتها دينا كانت بتذاكر عشان تبقى دكتورة، وكانت بتقرا كتبها كتير في اللحظات الهادية."
        },
        {
          "en": "At two in the morning a young woman arrived with a sick baby who had a high fever.",
          "ar": "الساعة اتنين الفجر ست شابة وصلت بطفل تعبان عنده سخونية عالية."
        },
        {
          "en": "The mother was crying with fear, so Layla spoke gently and quickly called the doctor on duty.",
          "ar": "الأم كانت بتعيط من الخوف، فليلى اتكلمت بلطف واتصلت بسرعة بالدكتور المناوب."
        },
        {
          "en": "They gave the baby medicine and cold water on his forehead, and his temperature slowly went down.",
          "ar": "ادوا الطفل دوا ومية ساقعة على جبهته، وحرارته نزلت بشويش."
        },
        {
          "en": "The mother thanked Layla again and again, and her tears of fear became tears of relief and joy.",
          "ar": "الأم شكرت ليلى مرة ورا مرة، ودموع خوفها بقت دموع راحة وفرحة."
        },
        {
          "en": "Later Layla walked through the halls and checked every room, because small changes could be very important.",
          "ar": "بعد كده ليلى مشيت في الطرقات وطمنت على كل أوضة، عشان التغييرات الصغيرة ممكن تبقى مهمة أوي."
        },
        {
          "en": "She noticed that a woman was breathing with difficulty and immediately called for help from the doctor.",
          "ar": "لاحظت إن ست بتتنفس بصعوبة وطلبت مساعدة الدكتور على طول."
        },
        {
          "en": "The doctor came quickly, changed the woman's medicine, and thanked Layla for her careful eyes that night.",
          "ar": "الدكتور جه بسرعة وغيّر دوا الست وشكر ليلى على عينيها الحريصة الليلة دي."
        },
        {
          "en": "At four in the morning Layla felt very sleepy, so she washed her face and drank strong tea.",
          "ar": "الساعة أربعة الفجر ليلى حسّت بنعاس شديد، فغسلت وشها وشربت شاي تقيل."
        },
        {
          "en": "She never drank too much coffee because it made her heart beat fast and her hands shake.",
          "ar": "عمرها ما شربت قهوة كتير عشان كانت بتخلي قلبها يدق بسرعة وإيديها تترعش."
        },
        {
          "en": "Sometimes she looked out of the window at the dark city and thought about people sleeping at home.",
          "ar": "ساعات كانت بتبص من الشباك على المدينة الضلمة وتفكر في الناس النايمة في بيوتها."
        },
        {
          "en": "She missed sleeping at night with her family, but she also loved the quiet strength of her team.",
          "ar": "كان وحشها تنام بالليل مع عيلتها، بس كمان كانت بتحب قوة فريقها الهادية."
        },
        {
          "en": "The night team helped each other always, and nobody complained when someone needed a short rest.",
          "ar": "فريق الليل كان دايمًا بيساعد بعضه، وماحدش كان بيشتكي لما حد يحتاج راحة قصيرة."
        },
        {
          "en": "At five thirty Layla wrote her notes clearly so the morning nurses understood every patient's night well.",
          "ar": "الساعة خمسة ونص ليلى كتبت ملاحظاتها بوضوح عشان ممرضات الصبح يفهموا ليلة كل مريض كويس."
        },
        {
          "en": "She told the morning team about the baby, the old man, and the woman who breathed with difficulty.",
          "ar": "حكت لفريق الصبح عن الطفل والراجل العجوز والست اللي كانت بتتنفس بصعوبة."
        },
        {
          "en": "At six she changed her clothes, said goodbye to her colleagues, and walked out into the early light.",
          "ar": "الساعة ستة غيّرت هدومها وسلّمت على زمايلها وطلعت في نور الصبح بدري."
        },
        {
          "en": "The streets were waking up with bread sellers, buses, and children going to school with heavy bags.",
          "ar": "الشوارع كانت بتصحى ببياعين العيش والأتوبيسات والعيال رايحين المدرسة بشنط تقيلة."
        },
        {
          "en": "At home her husband made her a hot drink and the children hugged her before they left.",
          "ar": "في البيت جوزها عملها مشروب سخن والعيال حضنوها قبل ما يمشوا."
        },
        {
          "en": "She ate a small breakfast, closed the curtains, and slept while the city worked outside her window.",
          "ar": "فطرت فطار صغير وقفلت الستاير ونامت والمدينة بتشتغل بره شباكها."
        },
        {
          "en": "On her days off she slept at night like everyone else and cooked big lunches for her family.",
          "ar": "في أيام أجازتها كانت بتنام بالليل زي كل الناس وتطبخ غدا كبير لعيلتها."
        },
        {
          "en": "Her children sometimes asked why she worked when other mothers slept, and she answered with a smile.",
          "ar": "عيالها ساعات كانوا يسألوا ليه بتشتغل وأمهات تانية نايمة، وكانت بترد بابتسامة."
        },
        {
          "en": "She told them that sick people needed help at night too, and her job made her proud.",
          "ar": "قالتلهم إن الناس التعبانة محتاجة مساعدة بالليل كمان، وإن شغلها بيخليها فخورة."
        },
        {
          "en": "The night shift was hard on her body, but it taught her patience, courage, and deep human kindness.",
          "ar": "شيفت الليل كان صعب على جسمها، بس علمها الصبر والشجاعة والطيبة الإنسانية العميقة."
        },
        {
          "en": "One night her colleagues surprised her with a small birthday cake during their quiet midnight break together.",
          "ar": "في ليلة زمايلها فاجئوها بتورتة عيد ميلاد صغيرة في استراحة نص الليل الهادية مع بعض."
        },
        {
          "en": "A patient's family left her a thank-you card, and she kept it inside her locker for encouragement.",
          "ar": "عيلة مريض سابت لها كارت شكر، وخلته جوه دولابها للتشجيع."
        },
        {
          "en": "After difficult shifts she stretched her back and shoulders at home before she went to bed.",
          "ar": "بعد الشيفتات الصعبة كانت بتمد ضهرها وكتافها في البيت قبل ما تنام."
        },
        {
          "en": "Her manager made a fair schedule so no nurse worked too many nights in one week.",
          "ar": "مديرتها عملت جدول عادل عشان مافيش ممرضة تشتغل ليالي كتير زيادة في أسبوع واحد."
        },
        {
          "en": "Layla dreamed of studying more one day, but for now she loved her team and patients.",
          "ar": "ليلى حلمت تدرس أكتر في يوم، بس دلوقتي كانت بتحب فريقها ومرضاها."
        },
        {
          "en": "Every morning she came home tired, yet she knew her quiet work helped many people through the night.",
          "ar": "كل صبح كانت بترجع البيت تعبانة، بس عارفة إن شغلها الهادي ساعد ناس كتير طول الليل."
        }
      ],
      "keyWords": [
        {
          "en": "shift",
          "ar": "شيفت"
        },
        {
          "en": "patient",
          "ar": "مريض"
        },
        {
          "en": "fever",
          "ar": "سخونية"
        },
        {
          "en": "colleague",
          "ar": "زميل"
        },
        {
          "en": "operation",
          "ar": "عملية"
        },
        {
          "en": "curtain",
          "ar": "ستارة"
        },
        {
          "en": "relief",
          "ar": "راحة"
        },
        {
          "en": "responsibility",
          "ar": "مسؤولية"
        }
      ],
      "question": {
        "q": "Why did Layla sit with the old man?",
        "qAr": "ليه ليلى قعدت مع الراجل العجوز؟",
        "options": [
          "He was worried about his operation",
          "He wanted coffee",
          "He lost his medicine"
        ],
        "answer": 0
      }
    },
    {
      "id": "a-small-business-idea",
      "number": 24,
      "level": "A1+",
      "title": "A Small Business Idea",
      "titleAr": "فكرة مشروع صغير",
      "icon": "💡",
      "summaryAr": "حسن ومراته بيبدأوا مشروع أكل بيتي صغير من مطبخهم وبيكبر بشويش.",
      "minutes": 7,
      "grammarIds": [
        "going-to",
        "quantifiers",
        "past-simple"
      ],
      "sentences": [
        {
          "en": "Hassan worked in a clothes shop for ten years, but his salary was small and his hours were long.",
          "ar": "حسن اشتغل في محل هدوم عشر سنين، بس مرتبه كان صغير وساعاته طويلة."
        },
        {
          "en": "His wife Rania was a wonderful cook, and neighbours often asked her to make food for their parties.",
          "ar": "مراته رانيا كانت طباخة رائعة، والجيران كانوا بيطلبوا منها كتير تعمل أكل لحفلاتهم."
        },
        {
          "en": "One Friday she cooked rice, chicken, and salads for a neighbour's birthday, and everybody asked for her number.",
          "ar": "في يوم جمعة طبخت رز وفراخ وسلطات لعيد ميلاد جارة، وكل الناس طلبوا رقمها."
        },
        {
          "en": "That evening Hassan said they had a small business idea, and Rania laughed but her eyes were shining.",
          "ar": "الليلة دي حسن قال إن عندهم فكرة مشروع صغير، ورانيا ضحكت بس عينيها كانت بتلمع."
        },
        {
          "en": "They sat at the kitchen table with tea and a notebook and wrote their ideas and their fears.",
          "ar": "قعدوا على ترابيزة المطبخ بشاي وكشكول وكتبوا أفكارهم ومخاوفهم."
        },
        {
          "en": "They had little money, so they decided to start from home with only a few dishes each week.",
          "ar": "كان معاهم فلوس قليلة، فقرروا يبدأوا من البيت بكام طبق بس كل أسبوع."
        },
        {
          "en": "Rania chose dishes she cooked best, like stuffed vegetables, lentil soup, and chicken with rice and nuts.",
          "ar": "رانيا اختارت الأطباق اللي بتطبخها أحسن، زي المحشي وشوربة العدس والفراخ بالرز والمكسرات."
        },
        {
          "en": "Hassan calculated the cost of ingredients carefully, because a good price needed honest numbers, not just hope.",
          "ar": "حسن حسب تكلفة المكونات بحرص، عشان السعر الكويس محتاج أرقام صادقة مش بس أمل."
        },
        {
          "en": "They bought some plastic boxes, printed simple labels, and took photos of the food with Hassan's phone.",
          "ar": "اشتروا شوية علب بلاستيك وطبعوا ملصقات بسيطة وصوروا الأكل بتليفون حسن."
        },
        {
          "en": "Rania posted the photos in a neighbourhood group online and waited nervously for the first orders to come.",
          "ar": "رانيا نشرت الصور في جروب الحي على النت واستنت بتوتر أول طلبات تيجي."
        },
        {
          "en": "On the first day only three people ordered, but they all sent kind messages about the tasty food.",
          "ar": "أول يوم تلاتة بس طلبوا، بس كلهم بعتوا رسايل حلوة عن الأكل اللذيذ."
        },
        {
          "en": "One woman ordered again for her office, and soon her colleagues wanted lunch from Rania every Thursday.",
          "ar": "ست طلبت تاني لمكتبها، وقريب زمايلها بقوا عايزين غدا من رانيا كل خميس."
        },
        {
          "en": "Hassan delivered the food on his bicycle after work, with the boxes warm and safe in a big bag.",
          "ar": "حسن كان بيوصل الأكل بعجلته بعد الشغل، والعلب دافية وأمان في شنطة كبيرة."
        },
        {
          "en": "Some evenings he was very tired, but seeing happy customers gave him energy for the next day.",
          "ar": "في ليالي كان بيبقى تعبان أوي، بس شوفة الزباين المبسوطين كانت بتديه طاقة لليوم اللي بعده."
        },
        {
          "en": "They learned to buy vegetables early in the morning when prices were lower and the quality was better.",
          "ar": "اتعلموا يشتروا الخضار بدري الصبح لما الأسعار تبقى أقل والجودة أحسن."
        },
        {
          "en": "Rania wrote every order in her notebook and never promised more food than she could cook well.",
          "ar": "رانيا كانت بتكتب كل طلب في كشكولها وعمرها ما وعدت بأكل أكتر من اللي تقدر تطبخه كويس."
        },
        {
          "en": "After two months they had regular customers, and the small kitchen felt too small for all the pots.",
          "ar": "بعد شهرين بقى عندهم زباين دائمين، والمطبخ الصغير بقى ضيق على كل الحلل."
        },
        {
          "en": "They saved some money each week and bought a bigger oven and a second fridge for ingredients.",
          "ar": "كانوا بيحوشوا شوية فلوس كل أسبوع واشتروا فرن أكبر وتلاجة تانية للمكونات."
        },
        {
          "en": "Hassan reduced his hours at the clothes shop so he could help with shopping, packing, and deliveries.",
          "ar": "حسن قلل ساعات شغله في محل الهدوم عشان يقدر يساعد في الشراء والتغليف والتوصيل."
        },
        {
          "en": "His boss was not happy at first, but he understood that Hassan was building a future for his family.",
          "ar": "مديره ماكانش مبسوط في الأول، بس فهم إن حسن بيبني مستقبل لعيلته."
        },
        {
          "en": "One day a customer asked for food for fifty people at a wedding, and Rania felt afraid.",
          "ar": "في يوم زبونة طلبت أكل لخمسين واحد في فرح، ورانيا حسّت بخوف."
        },
        {
          "en": "They said yes only after careful planning, and they hired Rania's sister to help them for two days.",
          "ar": "قالوا أيوه بس بعد تخطيط حريص، وشغّلوا أخت رانيا تساعدهم يومين."
        },
        {
          "en": "The wedding food was a great success, and many guests asked where the delicious dishes came from.",
          "ar": "أكل الفرح نجح نجاح كبير، وضيوف كتير سألوا الأطباق اللذيذة دي جاية منين."
        },
        {
          "en": "After that, orders grew faster, but Hassan and Rania were careful not to grow too quickly.",
          "ar": "بعد كده الطلبات كبرت أسرع، بس حسن ورانيا كانوا حريصين مايكبروش بسرعة زيادة."
        },
        {
          "en": "They talked about quality every night, because one bad meal could lose many customers in a small neighbourhood.",
          "ar": "كانوا بيتكلموا عن الجودة كل ليلة، عشان وجبة وحشة واحدة ممكن تخسر زباين كتير في حي صغير."
        },
        {
          "en": "They also gave free soup to an old neighbour every Friday, because business was not only about money.",
          "ar": "كمان كانوا بيدوا شوربة ببلاش لجار عجوز كل جمعة، عشان الشغل مش بس فلوس."
        },
        {
          "en": "After six months they rented a tiny shop near the market with a clean kitchen and a small counter.",
          "ar": "بعد ست شهور أجّروا محل صغير أوي جنب السوق بمطبخ نضيف وكاونتر صغير."
        },
        {
          "en": "On the opening day they offered free tea and small tastes, and the street was full of curious people.",
          "ar": "يوم الافتتاح قدموا شاي ببلاش ودوقات صغيرة، والشارع كان مليان ناس فضولية."
        },
        {
          "en": "Rania stood behind the counter smiling, and Hassan wrote orders and learned every regular customer's favourite dish.",
          "ar": "رانيا وقفت ورا الكاونتر مبتسمة، وحسن كتب الطلبات واتعلم الطبق المفضل لكل زبون دائم."
        },
        {
          "en": "Their children helped on weekends by washing vegetables and putting labels on boxes, and they felt proud.",
          "ar": "عيالهم ساعدوا في الويك إند بغسل الخضار ولزق الملصقات على العلب، وحسوا بفخر."
        },
        {
          "en": "Not every day was easy, because prices sometimes rose and a fridge once broke on a hot night.",
          "ar": "مش كل يوم كان سهل، عشان الأسعار ساعات كانت بتزيد وتلاجة مرة باظت في ليلة حر."
        },
        {
          "en": "They lost some food that night, but they learned to check machines and keep a small emergency fund.",
          "ar": "خسروا شوية أكل الليلة دي، بس اتعلموا يطمنوا على الأجهزة ويخلوا مبلغ صغير للطوارئ."
        },
        {
          "en": "A year later Hassan left the clothes shop completely and worked full time in their own small business.",
          "ar": "بعد سنة حسن ساب محل الهدوم خالص واشتغل وقت كامل في مشروعهم الصغير."
        },
        {
          "en": "They were not rich, but they paid their bills, saved a little, and decided their own hours.",
          "ar": "ماكانوش أغنيا، بس دفعوا فواتيرهم وحوشوا شوية وقرروا ساعات شغلهم بنفسهم."
        },
        {
          "en": "Rania said the secret was simple food, honest prices, and treating every customer like a dear guest.",
          "ar": "رانيا قالت السر أكل بسيط وأسعار صادقة ومعاملة كل زبون كأنه ضيف عزيز."
        },
        {
          "en": "Hassan agreed and added that patience and careful numbers were as important as good cooking every day.",
          "ar": "حسن وافق وزوّد إن الصبر والأرقام الحريصة مهمين زي الطبخ الكويس كل يوم."
        },
        {
          "en": "Their small idea became a real business because they started carefully and never stopped learning from mistakes.",
          "ar": "فكرتهم الصغيرة بقت مشروع حقيقي عشان بدأوا بحرص وعمرهم ما بطلوا يتعلموا من الغلطات."
        },
        {
          "en": "Happy customers wrote kind reviews online, and new people came because they trusted those honest words.",
          "ar": "زباين مبسوطين كتبوا تقييمات طيبة على النت، وناس جديدة جت عشان وثقت في الكلام الصادق ده."
        },
        {
          "en": "They trained a young assistant carefully and paid her fairly for every hour she worked with them.",
          "ar": "دربوا مساعدة شابة بحرص ودفعوا لها بعدل عن كل ساعة اشتغلتها معاهم."
        },
        {
          "en": "Their menu changed with the seasons, so food stayed fresh, tasty, and cheaper for everyone involved.",
          "ar": "قايمة أكلهم اتغيرت مع المواسم، فالأكل فضل طازة ولذيذ وأرخص لكل الناس."
        },
        {
          "en": "Hassan took a short accounting course online to understand taxes, bills, and profit more clearly each month.",
          "ar": "حسن خد كورس محاسبة قصير أونلاين عشان يفهم الضرايب والفواتير والربح بوضوح أكتر كل شهر."
        },
        {
          "en": "Rania kept her recipes in a notebook so the taste stayed the same every single time.",
          "ar": "رانيا خلّت وصفاتها في كشكول عشان الطعم يفضل نفسه كل مرة."
        },
        {
          "en": "Every morning Rania opened the shop, smelled the fresh herbs, and smiled at the future they were building.",
          "ar": "كل صبح رانيا كانت بتفتح المحل وتشم الأعشاب الطازة وتبتسم للمستقبل اللي بيبنوه."
        }
      ],
      "keyWords": [
        {
          "en": "customer",
          "ar": "زبون"
        },
        {
          "en": "order",
          "ar": "طلب"
        },
        {
          "en": "ingredients",
          "ar": "مكونات"
        },
        {
          "en": "deliver",
          "ar": "يوصل"
        },
        {
          "en": "oven",
          "ar": "فرن"
        },
        {
          "en": "rent",
          "ar": "يأجر"
        },
        {
          "en": "quality",
          "ar": "جودة"
        },
        {
          "en": "save",
          "ar": "يحوش"
        }
      ],
      "question": {
        "q": "Where did Hassan and Rania start their business?",
        "qAr": "حسن ورانيا بدأوا مشروعهم فين؟",
        "options": [
          "In a big restaurant",
          "At home",
          "In a hotel"
        ],
        "answer": 1
      }
    },
    {
      "id": "the-wedding-invitation",
      "number": 25,
      "level": "A1+",
      "title": "The Wedding Invitation",
      "titleAr": "دعوة الفرح",
      "icon": "💌",
      "summaryAr": "نادية بتجيلها دعوة فرح صاحبتها القديمة وبتجهز هدية وفستان وذكريات حلوة.",
      "minutes": 7,
      "grammarIds": [
        "past-simple",
        "would-like",
        "comparatives"
      ],
      "sentences": [
        {
          "en": "One morning Nadia found a beautiful white envelope in her mailbox, with her name written in gold letters.",
          "ar": "في صبح نادية لقت ظرف أبيض جميل في صندوق بريدها، واسمها مكتوب بحروف دهبي."
        },
        {
          "en": "Inside was a wedding invitation from her old school friend Heba, who she did not see for three years.",
          "ar": "جواه كانت دعوة فرح من صاحبتها القديمة في المدرسة هبة، اللي ماشافتهاش من تلات سنين."
        },
        {
          "en": "Heba was going to marry a kind engineer called Tarek, and the wedding was in a garden hall.",
          "ar": "هبة كانت هتتجوز مهندس طيب اسمه طارق، والفرح كان في قاعة بجنينة."
        },
        {
          "en": "Nadia smiled at the invitation and remembered how she and Heba shared secrets and sandwiches at school.",
          "ar": "نادية ابتسمت للدعوة وافتكرت إزاي هي وهبة كانوا بيشاركوا الأسرار والسندويتشات في المدرسة."
        },
        {
          "en": "They lost contact when Heba moved to another city for work and Nadia became busy with her family.",
          "ar": "قطعوا الاتصال لما هبة نقلت مدينة تانية للشغل ونادية انشغلت بعيلتها."
        },
        {
          "en": "Nadia called Heba at once, and they talked for an hour like they were still sixteen years old.",
          "ar": "نادية اتصلت بهبة على طول، واتكلموا ساعة كأنهم لسه عندهم ستاشر سنة."
        },
        {
          "en": "Heba said she would love Nadia to come, and she asked about Nadia's husband and little daughter.",
          "ar": "هبة قالت إنها تحب نادية تيجي أوي، وسألت عن جوز نادية وبنتها الصغيرة."
        },
        {
          "en": "After the call Nadia looked in her wardrobe and found that her best dress was too tight now.",
          "ar": "بعد المكالمة نادية بصت في دولابها ولقت إن أحسن فستان عندها بقى ضيق دلوقتي."
        },
        {
          "en": "She laughed at herself in the mirror and decided to buy a new dress that was comfortable and pretty.",
          "ar": "ضحكت على نفسها في المراية وقررت تشتري فستان جديد مريح وجميل."
        },
        {
          "en": "On Saturday she went shopping with her sister, and they visited four shops in the busy city centre.",
          "ar": "يوم السبت راحت تتسوق مع أختها، وزاروا أربع محلات في وسط المدينة الزحمة."
        },
        {
          "en": "The first dress was beautiful but very expensive, and the second one was cheap but not her colour.",
          "ar": "أول فستان كان جميل بس غالي أوي، والتاني كان رخيص بس مش لونها."
        },
        {
          "en": "In the third shop she found a dark blue dress that fit her well and made her eyes shine.",
          "ar": "في المحل التالت لقت فستان أزرق غامق مقاسه مظبوط عليها وخلّى عينيها تلمع."
        },
        {
          "en": "Her sister said it was more elegant than the others, and the price was fair for such good cloth.",
          "ar": "أختها قالت إنه أشيك من الباقيين، والسعر كان عادل لقماش كويس كده."
        },
        {
          "en": "Nadia bought the dress and simple silver shoes that she could dance in without hurting her feet.",
          "ar": "نادية اشترت الفستان وجزمة فضي بسيطة تقدر ترقص بيها من غير ما رجلها توجعها."
        },
        {
          "en": "Next she thought about a gift, because she wanted something useful and personal for Heba and Tarek.",
          "ar": "بعد كده فكرت في هدية، عشان كانت عايزة حاجة مفيدة وشخصية لهبة وطارق."
        },
        {
          "en": "She did not want to give only money, so she chose a set of nice cups and a photo album.",
          "ar": "ماكانتش عايزة تدي فلوس بس، فاختارت طقم فناجين حلو وألبوم صور."
        },
        {
          "en": "In the album she put old school photos of her and Heba, with funny notes under each picture.",
          "ar": "في الألبوم حطت صور مدرسة قديمة ليها هي وهبة، مع ملاحظات مضحكة تحت كل صورة."
        },
        {
          "en": "Her husband helped her wrap the gift in gold paper and tie it with a blue ribbon.",
          "ar": "جوزها ساعدها تلف الهدية في ورق دهبي وتربطها بشريطة زرقا."
        },
        {
          "en": "During the week Nadia practised dancing in the living room while her daughter clapped and laughed with joy.",
          "ar": "طول الأسبوع نادية اتدربت على الرقص في أوضة المعيشة وبنتها سقفت وضحكت من الفرحة."
        },
        {
          "en": "She also booked a hairdresser for the wedding day, because she wanted to feel special and relaxed.",
          "ar": "كمان حجزت كوافير ليوم الفرح، عشان كانت عايزة تحس إنها مميزة ومرتاحة."
        },
        {
          "en": "On the wedding evening the garden hall was full of flowers, soft lights, and happy music from a band.",
          "ar": "ليلة الفرح قاعة الجنينة كانت مليانة ورد ونور هادي ومزيكا مبهجة من فرقة."
        },
        {
          "en": "Nadia arrived with her husband and saw old school friends that she did not meet for many years.",
          "ar": "نادية وصلت مع جوزها وشافت صحاب مدرسة قدام ماقابلتهمش من سنين كتير."
        },
        {
          "en": "They hugged, took photos, and promised to meet again soon instead of waiting for another wedding invitation.",
          "ar": "حضنوا بعض واتصوروا ووعدوا يتقابلوا تاني قريب بدل ما يستنوا دعوة فرح تانية."
        },
        {
          "en": "When Heba entered in her white dress, everybody stood up and clapped, and Nadia had tears in her eyes.",
          "ar": "لما هبة دخلت بفستانها الأبيض، كل الناس وقفوا وسقفوا، ونادية دموعها نزلت."
        },
        {
          "en": "Heba looked nervous and happy at the same time, and Tarek held her hand with great care.",
          "ar": "هبة كانت باينة متوترة ومبسوطة في نفس الوقت، وطارق مسك إيدها بحرص كبير."
        },
        {
          "en": "The food was delicious, with grilled meat, salads, and a huge cake with white and pink flowers.",
          "ar": "الأكل كان لذيذ، بلحمة مشوية وسلطات وتورتة ضخمة بورد أبيض وبينك."
        },
        {
          "en": "Nadia danced with her old friends until her feet hurt, and her new shoes were a good choice.",
          "ar": "نادية رقصت مع صحابها القدام لحد ما رجلها وجعتها، وجزمتها الجديدة كانت اختيار كويس."
        },
        {
          "en": "Later Heba opened the photo album and laughed and cried when she saw their young school faces.",
          "ar": "بعد كده هبة فتحت ألبوم الصور وضحكت وعيطت لما شافت وشوشهم الصغيرة في المدرسة."
        },
        {
          "en": "She hugged Nadia and said the gift was more precious than anything expensive from a big shop.",
          "ar": "حضنت نادية وقالت الهدية أغلى من أي حاجة غالية من محل كبير."
        },
        {
          "en": "They talked about their lives honestly, about work, children, tiredness, and the dreams they still had.",
          "ar": "اتكلموا عن حياتهم بصراحة، عن الشغل والعيال والتعب والأحلام اللي لسه عندهم."
        },
        {
          "en": "Heba said marriage was a new beginning, and she hoped their friendship would grow stronger with time.",
          "ar": "هبة قالت الجواز بداية جديدة، وتمنت صداقتهم تكبر وتبقى أقوى مع الوقت."
        },
        {
          "en": "At midnight Nadia and her husband said goodbye and drove home under a sky full of stars.",
          "ar": "نص الليل نادية وجوزها سلّموا وساقوا للبيت تحت سما مليانة نجوم."
        },
        {
          "en": "Her daughter was sleeping at her grandmother's house, so the flat was quiet and peaceful that night.",
          "ar": "بنتها كانت نايمة عند جدتها، فالشقة كانت هادية وسلمية الليلة دي."
        },
        {
          "en": "Nadia put the invitation on her fridge door, next to her daughter's drawings and a family photo.",
          "ar": "نادية حطت الدعوة على باب التلاجة، جنب رسومات بنتها وصورة عائلية."
        },
        {
          "en": "She wanted to remember that old friendships needed care, calls, and time, not only special occasions.",
          "ar": "كانت عايزة تفتكر إن الصداقات القديمة محتاجة اهتمام ومكالمات ووقت، مش بس مناسبات خاصة."
        },
        {
          "en": "The next week she invited Heba and Tarek for dinner at her home after their honeymoon trip.",
          "ar": "الأسبوع اللي بعده عزمت هبة وطارق على العشا في بيتها بعد رحلة شهر العسل."
        },
        {
          "en": "She cooked Heba's favourite dish from school days and bought the same sweets they loved as girls.",
          "ar": "طبخت أكلة هبة المفضلة من أيام المدرسة واشترت نفس الحلويات اللي حبوها وهم بنات."
        },
        {
          "en": "Heba sent Nadia beautiful wedding photos, and Nadia chose one for a frame in her living room.",
          "ar": "هبة بعتت لنادية صور فرح جميلة، ونادية اختارت واحدة لبرواز في أوضة معيشتها."
        },
        {
          "en": "Her little daughter loved the blue dress and asked to wear a similar one when she grew.",
          "ar": "بنتها الصغيرة حبت الفستان الأزرق وطلبت تلبس واحد شبهه لما تكبر."
        },
        {
          "en": "Nadia and her school friends started a small group chat and shared news every week together.",
          "ar": "نادية وصحاب مدرستها بدأوا جروب محادثة صغير وشاركوا الأخبار كل أسبوع مع بعض."
        },
        {
          "en": "They planned a picnic in spring, with children, sandwiches, music, and no phones for one whole afternoon.",
          "ar": "خططوا لنزهة في الربيع، بعيال وسندويتشات ومزيكا ومن غير تليفونات عصر كامل."
        },
        {
          "en": "Nadia felt grateful that one invitation could open a door she thought was closed forever.",
          "ar": "نادية حسّت بامتنان إن دعوة واحدة تقدر تفتح باب كانت فاكراه اتقفل للأبد."
        },
        {
          "en": "The wedding invitation gave Nadia a beautiful night, but it also gave her back a dear old friend.",
          "ar": "دعوة الفرح ادت نادية ليلة جميلة، بس كمان رجعت لها صاحبة قديمة عزيزة."
        }
      ],
      "keyWords": [
        {
          "en": "invitation",
          "ar": "دعوة"
        },
        {
          "en": "envelope",
          "ar": "ظرف"
        },
        {
          "en": "bride",
          "ar": "عروسة"
        },
        {
          "en": "gift",
          "ar": "هدية"
        },
        {
          "en": "elegant",
          "ar": "أنيق"
        },
        {
          "en": "album",
          "ar": "ألبوم"
        },
        {
          "en": "honeymoon",
          "ar": "شهر عسل"
        },
        {
          "en": "occasion",
          "ar": "مناسبة"
        }
      ],
      "question": {
        "q": "What gift did Nadia give Heba?",
        "qAr": "نادية ادت هبة هدية إيه؟",
        "options": [
          "Only money",
          "Cups and a photo album",
          "A blue dress"
        ],
        "answer": 1
      }
    },
    {
      "id": "at-the-pharmacy",
      "number": 26,
      "level": "A1+",
      "title": "At the Pharmacy",
      "titleAr": "في الصيدلية",
      "icon": "💊",
      "summaryAr": "سامي بيروح الصيدلية عشان تعبان وبيتعلم يسأل عن الدوا وياخده صح.",
      "minutes": 7,
      "grammarIds": [
        "have-got",
        "imperatives",
        "quantifiers"
      ],
      "sentences": [
        {
          "en": "Samir woke up on Monday morning with a bad headache, a sore throat, and a heavy feeling in his body.",
          "ar": "سمير صحي صباح الاتنين بصداع وحش وزور واجعه وإحساس تقيل في جسمه."
        },
        {
          "en": "He had a lot of work at the office, but he could not concentrate on anything that morning.",
          "ar": "كان عنده شغل كتير في المكتب، بس ماكانش قادر يركز في أي حاجة الصبح ده."
        },
        {
          "en": "His wife put her hand on his forehead and said that he had a fever and needed rest.",
          "ar": "مراته حطت إيدها على جبهته وقالت إن عنده سخونية ومحتاج راحة."
        },
        {
          "en": "Samir called his manager, explained that he was ill, and promised to send his urgent work later.",
          "ar": "سمير اتصل بمديره وشرح إنه تعبان ووعد يبعت شغله العاجل بعدين."
        },
        {
          "en": "Then he put on a warm jacket and walked slowly to the pharmacy at the end of his street.",
          "ar": "بعدين لبس جاكيت تقيل ومشي براحة للصيدلية اللي في آخر شارعه."
        },
        {
          "en": "The pharmacy was bright and clean, with shelves of medicine, vitamins, soap, and baby things everywhere.",
          "ar": "الصيدلية كانت منورة ونضيفة، برفوف دوا وفيتامينات وصابون وحاجات أطفال في كل حتة."
        },
        {
          "en": "A young pharmacist called Rana smiled and asked him how she could help him that morning.",
          "ar": "صيدلانية شابة اسمها رنا ابتسمت وسألته إزاي تقدر تساعده الصبح ده."
        },
        {
          "en": "Samir told her about his headache, his sore throat, and the fever he felt since the night.",
          "ar": "سمير حكى لها عن صداعه وزوره الواجعه والسخونية اللي حس بيها من الليل."
        },
        {
          "en": "Rana asked careful questions about his age, other illnesses, and any medicine he already took at home.",
          "ar": "رنا سألت أسئلة حريصة عن سنه وأمراض تانية وأي دوا خده أصلًا في البيت."
        },
        {
          "en": "She also asked if he had any allergy, because some medicines were dangerous for some people.",
          "ar": "كمان سألت لو عنده أي حساسية، عشان أدوية معينة خطيرة على ناس معينة."
        },
        {
          "en": "Samir said he had no allergy, but strong medicine sometimes hurt his stomach when it was empty.",
          "ar": "سمير قال ماعندوش حساسية، بس الدوا التقيل ساعات بيوجع معدته وهي فاضية."
        },
        {
          "en": "Rana measured his temperature with a small thermometer and said it was higher than normal that day.",
          "ar": "رنا قاست حرارته بترمومتر صغير وقالت إنها أعلى من الطبيعي اليوم ده."
        },
        {
          "en": "She gave him medicine for fever and pain and a spray for his sore throat and cough.",
          "ar": "ادته دوا للسخونية والألم وبخاخ لزوره الواجعه وكحته."
        },
        {
          "en": "She explained clearly that he must take one pill every eight hours, after eating some food.",
          "ar": "شرحت بوضوح إنه لازم ياخد حباية كل تمن ساعات، بعد ما ياكل شوية أكل."
        },
        {
          "en": "She told him not to take more than three pills a day, even if the pain felt strong.",
          "ar": "قالت له ماياخدش أكتر من تلات حبايات في اليوم، حتى لو الألم حسه قوي."
        },
        {
          "en": "Samir asked if he needed antibiotics, because his brother always took them for a sore throat.",
          "ar": "سمير سأل لو محتاج مضاد حيوي، عشان أخوه دايمًا بياخده لوجع الزور."
        },
        {
          "en": "Rana said antibiotics were not for every illness and a doctor must decide when they were necessary.",
          "ar": "رنا قالت المضاد الحيوي مش لكل مرض ودكتور لازم يقرر إمتى يبقى ضروري."
        },
        {
          "en": "She advised him to drink a lot of water, rest in bed, and eat light soup.",
          "ar": "نصحته يشرب مية كتير ويرتاح في السرير وياكل شوربة خفيفة."
        },
        {
          "en": "She also said honey with warm lemon could help his throat feel better during the day.",
          "ar": "كمان قالت العسل بالليمون الدافي ممكن يساعد زوره يحس أحسن طول اليوم."
        },
        {
          "en": "Samir asked about vitamins, because a colleague told him they gave energy to tired people very quickly.",
          "ar": "سمير سأل عن الفيتامينات، عشان زميل قاله إنها بتدي طاقة للناس التعبانة بسرعة أوي."
        },
        {
          "en": "Rana smiled and said vitamins could help some people, but sleep and good food were more important.",
          "ar": "رنا ابتسمت وقالت الفيتامينات ممكن تساعد ناس معينة، بس النوم والأكل الكويس أهم."
        },
        {
          "en": "He bought the medicine, some tissues, and a thermometer for his home, and paid at the counter.",
          "ar": "اشترى الدوا وشوية مناديل وترمومتر لبيته، ودفع عند الكاونتر."
        },
        {
          "en": "Rana put everything in a small bag and wrote the instructions on the box in big letters.",
          "ar": "رنا حطت كل حاجة في كيس صغير وكتبت التعليمات على العلبة بحروف كبيرة."
        },
        {
          "en": "She told him to come back or see a doctor if the fever stayed high for two days.",
          "ar": "قالت له يرجع أو يشوف دكتور لو السخونية فضلت عالية يومين."
        },
        {
          "en": "Samir thanked her and walked home slowly, enjoying the fresh air but feeling weak in his legs.",
          "ar": "سمير شكرها ومشي للبيت براحة، مستمتع بالهوا النضيف بس حاسس بضعف في رجليه."
        },
        {
          "en": "At home his wife made him vegetable soup and he took the first pill after eating a little.",
          "ar": "في البيت مراته عملت له شوربة خضار وخد أول حباية بعد ما أكل شوية."
        },
        {
          "en": "He slept for three hours and woke up with less pain in his head and throat.",
          "ar": "نام تلات ساعات وصحي بألم أقل في راسه وزوره."
        },
        {
          "en": "In the evening he drank warm lemon with honey and watched a quiet film with his wife.",
          "ar": "بالليل شرب ليمون دافي بعسل واتفرج على فيلم هادي مع مراته."
        },
        {
          "en": "He did not check his work emails, because his manager told him health came before any urgent report.",
          "ar": "مابصش على إيميلات شغله، عشان مديره قاله الصحة قبل أي تقرير عاجل."
        },
        {
          "en": "The next day his temperature was normal, but he still felt tired and stayed home to rest.",
          "ar": "تاني يوم حرارته كانت طبيعية، بس لسه حس بتعب وقعد في البيت يرتاح."
        },
        {
          "en": "He called the pharmacy to thank Rana and ask if he should finish all the pills.",
          "ar": "اتصل بالصيدلية يشكر رنا ويسأل لو لازم يخلص كل الحبايات."
        },
        {
          "en": "She said he could stop the pain medicine when he felt better, but he must follow the instructions.",
          "ar": "قالت يقدر يوقف دوا الألم لما يحس أحسن، بس لازم يمشي على التعليمات."
        },
        {
          "en": "On Wednesday Samir returned to work slowly and told his colleagues about Rana's careful advice and kindness.",
          "ar": "يوم الأربع سمير رجع الشغل براحة وحكى لزمايله عن نصيحة رنا الحريصة وطيبتها."
        },
        {
          "en": "He understood that taking medicine correctly was as important as choosing the right medicine for an illness.",
          "ar": "فهم إن أخذ الدوا صح مهم زي اختيار الدوا الصح للمرض."
        },
        {
          "en": "He also learned not to ask for antibiotics without a doctor, even when he wanted a quick cure.",
          "ar": "كمان اتعلم مايطلبش مضاد حيوي من غير دكتور، حتى وهو عايز علاج سريع."
        },
        {
          "en": "From that day he kept a small medicine box at home with a thermometer, tissues, and basic pills.",
          "ar": "من اليوم ده خلّى علبة دوا صغيرة في البيت فيها ترمومتر ومناديل وحبايات أساسية."
        },
        {
          "en": "He wrote the dates on the boxes and threw away old medicine safely at the pharmacy.",
          "ar": "كتب التواريخ على العلب ورمى الدوا القديم بأمان في الصيدلية."
        },
        {
          "en": "When his wife caught a cold later, Samir knew how to help her rest and recover.",
          "ar": "لما مراته خدت برد بعد كده، سمير عرف إزاي يساعدها ترتاح وتخف."
        },
        {
          "en": "He checked medicine dates every few months and never kept pills without their original boxes nearby.",
          "ar": "كان بيطمن على تواريخ الدوا كل كام شهر وعمره ما خلّى حبايات من غير علبها الأصلية جنبها."
        },
        {
          "en": "Rana remembered him when he visited again and asked warmly about his health and his family.",
          "ar": "رنا افتكرته لما زار تاني وسألت بود عن صحته وعيلته."
        },
        {
          "en": "He also began walking after dinner, because gentle exercise helped his body fight illness and stress.",
          "ar": "كمان بدأ يمشي بعد العشا، عشان الرياضة الخفيفة ساعدت جسمه يحارب المرض والتوتر."
        },
        {
          "en": "Good sleep, clean water, and honest advice became his simple rules for staying healthy every season.",
          "ar": "النوم الكويس والمية النضيفة والنصيحة الصادقة بقوا قواعده البسيطة يفضل صحي كل موسم."
        },
        {
          "en": "Being ill was unpleasant, but good advice, rest, and patience helped Samir feel strong and healthy again.",
          "ar": "المرض كان مزعج، بس النصيحة الكويسة والراحة والصبر ساعدوا سمير يحس بقوة وصحة تاني."
        }
      ],
      "keyWords": [
        {
          "en": "pharmacist",
          "ar": "صيدلاني"
        },
        {
          "en": "fever",
          "ar": "سخونية"
        },
        {
          "en": "sore throat",
          "ar": "وجع زور"
        },
        {
          "en": "pill",
          "ar": "حباية"
        },
        {
          "en": "allergy",
          "ar": "حساسية"
        },
        {
          "en": "thermometer",
          "ar": "ترمومتر"
        },
        {
          "en": "instructions",
          "ar": "تعليمات"
        },
        {
          "en": "antibiotic",
          "ar": "مضاد حيوي"
        }
      ],
      "question": {
        "q": "How often must Samir take a pill?",
        "qAr": "سمير لازم ياخد حباية كل قد إيه؟",
        "options": [
          "Every hour",
          "Every eight hours",
          "Once a week"
        ],
        "answer": 1
      }
    },
    {
      "id": "the-helpful-stranger",
      "number": 27,
      "level": "A1+",
      "title": "The Helpful Stranger",
      "titleAr": "الغريب اللي ساعد",
      "icon": "🤝",
      "summaryAr": "فاطمة بتضيع في مدينة جديدة وغريب طيب بيساعدها توصل بأمان.",
      "minutes": 7,
      "grammarIds": [
        "past-simple",
        "prepositions",
        "can-could"
      ],
      "sentences": [
        {
          "en": "Fatma travelled to a new city for a job interview and arrived at the station early in the morning.",
          "ar": "فاطمة سافرت مدينة جديدة عشان مقابلة شغل ووصلت المحطة بدري الصبح."
        },
        {
          "en": "She had the company address on her phone, but the battery died as soon as she left the train.",
          "ar": "كان معاها عنوان الشركة على تليفونها، بس البطارية خلصت أول ما نزلت من القطر."
        },
        {
          "en": "She looked around the busy station and felt nervous because she did not know the streets at all.",
          "ar": "بصت حواليها في المحطة الزحمة وحسّت بتوتر عشان ماكانتش عارفة الشوارع خالص."
        },
        {
          "en": "Her interview was at ten o'clock, and she had only forty minutes to find the office building.",
          "ar": "مقابلتها كانت الساعة عشرة، وكان معاها أربعين دقيقة بس تلاقي مبنى المكتب."
        },
        {
          "en": "She asked a taxi driver, but he wanted a very high price because he saw she was a visitor.",
          "ar": "سألت سواق تاكسي، بس طلب سعر عالي أوي عشان شافها زائرة."
        },
        {
          "en": "Fatma walked to a small cafe and asked if she could charge her phone for a few minutes.",
          "ar": "فاطمة راحت كافيه صغير وسألت لو تقدر تشحن تليفونها كام دقيقة."
        },
        {
          "en": "The waiter was busy and said no, so she left with her bag and her worry growing.",
          "ar": "الجرسون كان مشغول وقال لأ، فمشيت بشنطتها وقلقها بيكبر."
        },
        {
          "en": "Outside, an old man with a kind face noticed her tears and asked if she needed help.",
          "ar": "بره، راجل عجوز بوش طيب لاحظ دموعها وسأل لو محتاجة مساعدة."
        },
        {
          "en": "Fatma explained her problem quickly, and he listened carefully without interrupting her nervous words at all.",
          "ar": "فاطمة شرحت مشكلتها بسرعة، وهو سمع بحرص من غير ما يقاطع كلامها المتوتر خالص."
        },
        {
          "en": "He said he knew the street well because his daughter worked in a bank near that office.",
          "ar": "قال إنه عارف الشارع كويس عشان بنته بتشتغل في بنك جنب المكتب ده."
        },
        {
          "en": "He offered to walk with her to the bus stop and show her exactly which bus to take.",
          "ar": "عرض يمشي معاها لموقف الأتوبيس ويوريها بالظبط تاخد أنهي أتوبيس."
        },
        {
          "en": "Fatma hesitated for a moment, because her mother always told her to be careful with strangers.",
          "ar": "فاطمة اترددت لحظة، عشان أمها دايمًا قالتلها تخلي بالها من الغربا."
        },
        {
          "en": "But the station was full of people, the man kept a polite distance, and she decided to accept.",
          "ar": "بس المحطة كانت مليانة ناس، والراجل خلّى مسافة محترمة، فقررت تقبل."
        },
        {
          "en": "He told her his name was Uncle Mahmoud and that he was a retired teacher from the city.",
          "ar": "قالها اسمه عم محمود وإنه مدرس متقاعد من المدينة."
        },
        {
          "en": "On the way he pointed at famous buildings and told her short stories about the old streets.",
          "ar": "في الطريق شاور على مباني مشهورة وحكى لها حكايات قصيرة عن الشوارع القديمة."
        },
        {
          "en": "He also lent her his phone so she could call the company and explain she was coming.",
          "ar": "كمان سلّفها تليفونه عشان تتصل بالشركة وتشرح إنها جاية."
        },
        {
          "en": "The company secretary thanked her for calling and said they would wait a few extra minutes.",
          "ar": "سكرتيرة الشركة شكرتها على الاتصال وقالت هيستنوا كام دقيقة زيادة."
        },
        {
          "en": "Fatma felt calmer at once, and Uncle Mahmoud bought her a bottle of water from a kiosk.",
          "ar": "فاطمة حسّت بهدوء على طول، وعم محمود اشترى لها إزازة مية من كشك."
        },
        {
          "en": "At the bus stop he showed her the route map and explained where she must get off.",
          "ar": "عند موقف الأتوبيس ورّاها خريطة الخط وشرح تنزل فين بالظبط."
        },
        {
          "en": "He wrote the street name and building number on a small paper and gave it to her.",
          "ar": "كتب اسم الشارع ورقم المبنى على ورقة صغيرة واداها لها."
        },
        {
          "en": "When the bus arrived, he spoke to the driver and asked him to tell Fatma her stop.",
          "ar": "لما الأتوبيس وصل، اتكلم مع السواق وطلب منه يقول لفاطمة على محطتها."
        },
        {
          "en": "Fatma thanked him many times and tried to give him money, but he refused with a warm smile.",
          "ar": "فاطمة شكرته مرات كتير وحاولت تديله فلوس، بس رفض بابتسامة دافية."
        },
        {
          "en": "He said someone once helped his daughter in a strange city, and kindness must travel between people.",
          "ar": "قال إن حد مرة ساعد بنته في مدينة غريبة، وإن الطيبة لازم تسافر بين الناس."
        },
        {
          "en": "On the bus Fatma looked at the paper and repeated the street name quietly to herself.",
          "ar": "في الأتوبيس فاطمة بصت على الورقة وكررت اسم الشارع بهدوء لنفسها."
        },
        {
          "en": "The driver called her stop clearly, and she got off in front of a tall glass building.",
          "ar": "السواق نادى محطتها بوضوح، ونزلت قدام مبنى إزاز عالي."
        },
        {
          "en": "She arrived five minutes before the interview, washed her face, and took a deep breath in the hall.",
          "ar": "وصلت قبل المقابلة بخمس دقايق وغسلت وشها وخدت نفس عميق في الطرقة."
        },
        {
          "en": "The interview went well because she was calm, honest, and prepared with good answers about her experience.",
          "ar": "المقابلة مشيت كويس عشان كانت هادية وصادقة وجاهزة بإجابات كويسة عن خبرتها."
        },
        {
          "en": "The manager said they would call her in a week, and she left the building feeling hopeful.",
          "ar": "المدير قال هيتصلوا بيها في أسبوع، وطلعت من المبنى حاسة بأمل."
        },
        {
          "en": "Outside she charged her phone in a cafe and sent a message to her mother about everything.",
          "ar": "بره شحنت تليفونها في كافيه وبعتت رسالة لأمها عن كل حاجة."
        },
        {
          "en": "She also walked back to the station area, hoping to see Uncle Mahmoud and thank him again.",
          "ar": "كمان رجعت مشي لمنطقة المحطة، على أمل تشوف عم محمود وتشكره تاني."
        },
        {
          "en": "He was not there, but the kiosk seller remembered him and said he came every morning.",
          "ar": "ماكانش هناك، بس بياع الكشك افتكره وقال إنه بييجي كل صبح."
        },
        {
          "en": "Fatma bought a box of sweets and left it with the seller with a thank-you note inside.",
          "ar": "فاطمة اشترت علبة حلويات وسابتها مع البياع وجواها ورقة شكر."
        },
        {
          "en": "A week later the company called and offered her the job with a good salary and training.",
          "ar": "بعد أسبوع الشركة اتصلت وعرضت عليها الشغل بمرتب كويس وتدريب."
        },
        {
          "en": "Fatma moved to the new city and slowly learned its streets, markets, and friendly neighbourhoods with time.",
          "ar": "فاطمة نقلت المدينة الجديدة واتعلمت بشويش شوارعها وأسواقها وأحيائها الودودة مع الوقت."
        },
        {
          "en": "One morning she saw a young visitor crying at the station because she lost her bag.",
          "ar": "في صبح شافت زائرة شابة بتعيط في المحطة عشان ضيعت شنطتها."
        },
        {
          "en": "Fatma remembered Uncle Mahmoud, approached carefully, and asked the girl if she needed any help.",
          "ar": "فاطمة افتكرت عم محمود وقربت بحرص وسألت البنت لو محتاجة أي مساعدة."
        },
        {
          "en": "She helped her call her family and find the station office where lost things were kept safely.",
          "ar": "ساعدتها تتصل بعيلتها وتلاقي مكتب المحطة اللي الحاجات الضايعة بتتحفظ فيه بأمان."
        },
        {
          "en": "Fatma kept Uncle Mahmoud's small paper in her wallet as a reminder of that difficult morning.",
          "ar": "فاطمة خلّت ورقة عم محمود الصغيرة في محفظتها كتذكرة بالصبح الصعب ده."
        },
        {
          "en": "She learned the city map slowly and soon gave directions to visitors with confidence and a smile.",
          "ar": "اتعلمت خريطة المدينة بشويش وقريب بقت تدي اتجاهات للزوار بثقة وابتسامة."
        },
        {
          "en": "At her new job she welcomed nervous visitors kindly, because she remembered feeling lost and afraid herself.",
          "ar": "في شغلها الجديد رحبت بالزوار المتوترين بلطف، عشان افتكرت إحساسها بالتوهان والخوف بنفسها."
        },
        {
          "en": "The kiosk seller later told her Uncle Mahmoud received the sweets and smiled for a long time.",
          "ar": "بياع الكشك بعدين قالها عم محمود استلم الحلويات وابتسم وقت طويل."
        },
        {
          "en": "She hoped to meet him again one morning and tell him how his kindness changed everything.",
          "ar": "تمنت تقابله تاني في صبح وتقوله إزاي طيبته غيرت كل حاجة."
        },
        {
          "en": "That day Fatma understood that a stranger's kindness can change a life and must be passed on.",
          "ar": "اليوم ده فاطمة فهمت إن طيبة غريب ممكن تغير حياة ولازم تتنقل لغيرها."
        }
      ],
      "keyWords": [
        {
          "en": "stranger",
          "ar": "غريب"
        },
        {
          "en": "interview",
          "ar": "مقابلة"
        },
        {
          "en": "battery",
          "ar": "بطارية"
        },
        {
          "en": "retired",
          "ar": "متقاعد"
        },
        {
          "en": "kindness",
          "ar": "طيبة"
        },
        {
          "en": "route",
          "ar": "خط سير"
        },
        {
          "en": "hesitate",
          "ar": "يتردد"
        },
        {
          "en": "visitor",
          "ar": "زائر"
        }
      ],
      "question": {
        "q": "How did Uncle Mahmoud help Fatma?",
        "qAr": "عم محمود ساعد فاطمة إزاي؟",
        "options": [
          "He gave her a job",
          "He showed her the bus and lent his phone",
          "He drove her in his car"
        ],
        "answer": 1
      }
    },
    {
      "id": "a-garden-on-the-roof",
      "number": 28,
      "level": "A1+",
      "title": "A Garden on the Roof",
      "titleAr": "جنينة على السطح",
      "icon": "🌱",
      "summaryAr": "سكان عمارة بيحولوا سطحهم الفاضي لجنينة خضرا بتجمعهم كلهم.",
      "minutes": 7,
      "grammarIds": [
        "there-is-are",
        "present-simple",
        "comparatives"
      ],
      "sentences": [
        {
          "en": "The roof of an old building in the city was empty for years, full of dust and broken chairs.",
          "ar": "سطح عمارة قديمة في المدينة كان فاضي لسنين، مليان تراب وكراسي مكسورة."
        },
        {
          "en": "One spring morning, a young woman called Salma looked at the roof and imagined a green garden there.",
          "ar": "في صبح ربيع، ست شابة اسمها سلمى بصت على السطح وتخيلت جنينة خضرا هناك."
        },
        {
          "en": "She lived on the top floor with her husband and baby, and she missed trees and fresh air.",
          "ar": "كانت ساكنة في آخر دور مع جوزها وطفلها، وكان وحشها الشجر والهوا النضيف."
        },
        {
          "en": "She knocked on her neighbours' doors and asked if they wanted to make a garden together on the roof.",
          "ar": "خبطت على أبواب جيرانها وسألت لو عايزين يعملوا جنينة مع بعض على السطح."
        },
        {
          "en": "Some neighbours laughed and said the roof was too hot, too dirty, and too small for plants.",
          "ar": "جيران ضحكوا وقالوا السطح حر أوي ووسخ أوي وصغير أوي على الزرع."
        },
        {
          "en": "But an old widow, Mrs Nawal, loved the idea and said she had seeds from her village.",
          "ar": "بس أرملة عجوزة، الست نوال، حبت الفكرة وقالت معاها بذور من قريتها."
        },
        {
          "en": "A teenage boy called Youssef offered to help carry soil and water because he was strong and free.",
          "ar": "ولد مراهق اسمه يوسف عرض يساعد يشيل تراب ومية عشان قوي وفاضي."
        },
        {
          "en": "They first asked the building owner for permission, and he agreed if they kept the roof clean.",
          "ar": "الأول طلبوا إذن صاحب العمارة، ووافق لو خلّوا السطح نضيف."
        },
        {
          "en": "On the first Friday, ten neighbours cleaned the roof together and threw away old broken things safely.",
          "ar": "أول جمعة، عشر جيران نضفوا السطح مع بعض ورموا الحاجات القديمة المكسورة بأمان."
        },
        {
          "en": "They found old pots, wooden boxes, and plastic buckets that they could use for planting vegetables and herbs.",
          "ar": "لقوا قصاري قديمة وصناديق خشب وجرادل بلاستيك يقدروا يستخدموها لزراعة خضار وأعشاب."
        },
        {
          "en": "Each family gave a little money, and Salma bought soil, seeds, and a long hose for water.",
          "ar": "كل عيلة ادت فلوس قليلة، وسلمى اشترت تراب وبذور وخرطوم طويل للمية."
        },
        {
          "en": "Mrs Nawal taught them when to plant tomatoes, mint, basil, peppers, and beans in the warm sun.",
          "ar": "الست نوال علمتهم إمتى يزرعوا طماطم ونعناع وريحان وفلفل وفاصوليا في الشمس الدافية."
        },
        {
          "en": "She said plants needed patience, because nothing good grew in one day or without daily care.",
          "ar": "قالت الزرع محتاج صبر، عشان مافيش حاجة كويسة بتكبر في يوم أو من غير رعاية يومية."
        },
        {
          "en": "They made a simple schedule, and each family watered the plants on different mornings of the week.",
          "ar": "عملوا جدول بسيط، وكل عيلة سقت الزرع في صباحات مختلفة من الأسبوع."
        },
        {
          "en": "Youssef painted the boxes in bright colours and wrote the name of each plant on small wooden signs.",
          "ar": "يوسف دهن الصناديق بألوان مبهجة وكتب اسم كل نبتة على علامات خشب صغيرة."
        },
        {
          "en": "Children from the building came to watch the first green leaves appear, and they were very excited.",
          "ar": "عيال العمارة جم يتفرجوا على أول ورق أخضر يظهر، وكانوا متحمسين أوي."
        },
        {
          "en": "Salma's baby sat in the shade while she watered mint and sang quiet songs to him.",
          "ar": "طفل سلمى قعد في الضل وهي بتسقي النعناع وتغني له أغاني هادية."
        },
        {
          "en": "The roof became cooler than before because the plants and shade cloth protected it from strong sun.",
          "ar": "السطح بقى أبرد من قبل عشان الزرع وقماش الضل حموه من الشمس القوية."
        },
        {
          "en": "Neighbours who never spoke before began to meet on the roof and share tea and stories.",
          "ar": "جيران عمرهم ما اتكلموا قبل كده بدأوا يتقابلوا على السطح ويشاركوا شاي وحكايات."
        },
        {
          "en": "One man fixed a broken bench, and a woman brought cushions so old people could sit comfortably.",
          "ar": "راجل صلح دكة مكسورة، وست جابت مخدات عشان الكبار يقدروا يقعدوا براحة."
        },
        {
          "en": "In summer the tomatoes grew red and sweet, and the mint smelled wonderful in the evening air.",
          "ar": "في الصيف الطماطم كبرت حمرا وحلوة، والنعناع ريحته كانت رائعة في هوا الليل."
        },
        {
          "en": "They shared the vegetables fairly, and each family took a small basket home every Friday evening.",
          "ar": "قسموا الخضار بعدل، وكل عيلة خدت سلة صغيرة للبيت كل جمعة بالليل."
        },
        {
          "en": "Mrs Nawal made tea with fresh mint and said it tasted better than any tea from a shop.",
          "ar": "الست نوال عملت شاي بنعناع طازة وقالت طعمه أحلى من أي شاي من محل."
        },
        {
          "en": "Not everything was perfect, because insects ate some leaves and a strong wind broke two pots.",
          "ar": "مش كل حاجة كانت كاملة، عشان الحشرات كلت ورق شوية وريح قوية كسرت قصريتين."
        },
        {
          "en": "They learned to protect plants with nets and to move pots away from the roof edge.",
          "ar": "اتعلموا يحموا الزرع بشبك وينقلوا القصاري بعيد عن حافة السطح."
        },
        {
          "en": "A neighbour who first laughed at the idea later brought lemon seeds and asked to join them.",
          "ar": "جار ضحك على الفكرة في الأول بعدين جاب بذور ليمون وطلب ينضم ليهم."
        },
        {
          "en": "Salma welcomed him warmly, because a garden, like a building, needed everybody's hands and hearts together.",
          "ar": "سلمى رحبت بيه بود، عشان الجنينة، زي العمارة، محتاجة إيدين وقلوب الكل مع بعض."
        },
        {
          "en": "In autumn they planted garlic and onions and planned flowers for the next spring season together.",
          "ar": "في الخريف زرعوا توم وبصل وخططوا لورد لموسم الربيع الجاي مع بعض."
        },
        {
          "en": "The children learned where food came from and stopped wasting vegetables at lunch and dinner at home.",
          "ar": "العيال اتعلموا الأكل بييجي منين وبطلوا يهدروا الخضار على الغدا والعشا في البيت."
        },
        {
          "en": "Youssef took photos of the garden and made a small page online to show other buildings their work.",
          "ar": "يوسف صور الجنينة وعمل صفحة صغيرة على النت يوري عمارات تانية شغلهم."
        },
        {
          "en": "People from nearby streets visited and asked questions about soil, water, seeds, and the cost of everything.",
          "ar": "ناس من شوارع قريبة زاروا وسألوا عن التراب والمية والبذور وتكلفة كل حاجة."
        },
        {
          "en": "Salma told them the garden cost little money but gave the building friendship, shade, and fresh food.",
          "ar": "سلمى قالتلهم الجنينة كلفت فلوس قليلة بس ادت العمارة صداقة وضل وأكل طازة."
        },
        {
          "en": "On winter evenings they sometimes sat on the roof with blankets and looked at the city lights.",
          "ar": "في ليالي الشتا ساعات قعدوا على السطح ببطاطين وبصوا على أنوار المدينة."
        },
        {
          "en": "The garden was quieter in winter, but the mint and garlic still grew slowly under the grey sky.",
          "ar": "الجنينة كانت أهدى في الشتا، بس النعناع والتوم لسه بيكبروا بشويش تحت السما الرمادي."
        },
        {
          "en": "Mrs Nawal said the roof garden reminded her of her village and made her feel less lonely.",
          "ar": "الست نوال قالت جنينة السطح فكرتها بقريتها وخلتها تحس بوحدة أقل."
        },
        {
          "en": "Salma understood that a small green place could change how neighbours felt about their whole building.",
          "ar": "سلمى فهمت إن حتة خضرا صغيرة ممكن تغير إحساس الجيران بعمارتهم كلها."
        },
        {
          "en": "Every morning she carried her baby to the roof, watered the plants, and breathed the fresh air.",
          "ar": "كل صبح كانت بتشيل طفلها للسطح وتسقي الزرع وتتنفس الهوا النضيف."
        },
        {
          "en": "They put a barrel under a pipe to collect rain water for the plants in dry weeks.",
          "ar": "حطوا برميل تحت ماسورة يجمعوا مية مطر للزرع في الأسابيع الناشفة."
        },
        {
          "en": "Kitchen vegetable waste became compost in a closed box, and the soil grew richer every month.",
          "ar": "مخلفات خضار المطبخ بقت سماد في صندوق مقفول، والتراب بقى أغنى كل شهر."
        },
        {
          "en": "Small birds began visiting the roof in the morning, and children watched them quietly from the bench.",
          "ar": "عصافير صغيرة بدأت تزور السطح الصبح، والعيال اتفرجوا عليها بهدوء من الدكة."
        },
        {
          "en": "A teacher from a nearby school brought her class to learn about plants, water, and patience.",
          "ar": "مدرسة من مدرسة قريبة جابت فصلها يتعلم عن الزرع والمية والصبر."
        },
        {
          "en": "They saved seeds from their best tomatoes in envelopes for the next year's garden on the roof.",
          "ar": "حفظوا بذور من أحسن طماطمهم في ظروف لجنينة السنة الجاية على السطح."
        },
        {
          "en": "The empty roof became the heart of the building, greener and kinder than anyone imagined at first.",
          "ar": "السطح الفاضي بقى قلب العمارة، أخضر وأطيب مما أي حد تخيل في الأول."
        }
      ],
      "keyWords": [
        {
          "en": "roof",
          "ar": "سطح"
        },
        {
          "en": "seeds",
          "ar": "بذور"
        },
        {
          "en": "soil",
          "ar": "تراب زرع"
        },
        {
          "en": "water (verb)",
          "ar": "يسقي"
        },
        {
          "en": "shade",
          "ar": "ضل"
        },
        {
          "en": "neighbour",
          "ar": "جار"
        },
        {
          "en": "schedule",
          "ar": "جدول"
        },
        {
          "en": "harvest",
          "ar": "محصول"
        }
      ],
      "question": {
        "q": "Who taught the neighbours about planting?",
        "qAr": "مين علم الجيران الزراعة؟",
        "options": [
          "Salma's baby",
          "Mrs Nawal",
          "The building owner"
        ],
        "answer": 1
      }
    },
    {
      "id": "the-price-of-tomatoes",
      "number": 29,
      "level": "A1+",
      "title": "The Price of Tomatoes",
      "titleAr": "سعر الطماطم",
      "icon": "🍅",
      "summaryAr": "أم أحمد بتلاحظ غلا الطماطم وبتتعلم تشتري بذكاء وتطبخ بمرونة.",
      "minutes": 7,
      "grammarIds": [
        "comparatives",
        "quantifiers",
        "present-simple"
      ],
      "sentences": [
        {
          "en": "Every Saturday morning, Umm Ahmed went to the market with her cloth bag and a careful shopping list.",
          "ar": "كل سبت الصبح، أم أحمد كانت بتروح السوق بشنطتها القماش وقايمة شراء حريصة."
        },
        {
          "en": "She was a retired teacher with a small pension, so she counted every pound before she spent it.",
          "ar": "كانت مدرسة متقاعدة بمعاش صغير، فكانت بتحسب كل جنيه قبل ما تصرفه."
        },
        {
          "en": "That Saturday she stopped at the tomato seller and stared at the price with open, surprised eyes.",
          "ar": "السبت ده وقفت عند بياع الطماطم وبصت على السعر بعينين مفتوحة ومتفاجئة."
        },
        {
          "en": "Tomatoes cost twice as much as last month, and the seller shrugged when she asked him why.",
          "ar": "الطماطم كانت بضعف سعر الشهر اللي فات، والبياع هز كتفه لما سألته ليه."
        },
        {
          "en": "He said rain damaged many farms, transport was expensive, and good tomatoes were fewer this season.",
          "ar": "قال المطر بوّظ مزارع كتير، والنقل غالي، والطماطم الكويسة أقل الموسم ده."
        },
        {
          "en": "Umm Ahmed needed tomatoes for sauce, salad, and her grandchildren's favourite rice dish on Sunday afternoon.",
          "ar": "أم أحمد كانت محتاجة طماطم للصلصة والسلطة وطبق الرز المفضل لأحفادها عصر الحد."
        },
        {
          "en": "She bought only half a kilo instead of two kilos and thought about other vegetables for cooking.",
          "ar": "اشترت نص كيلو بس بدل اتنين كيلو وفكرت في خضار تاني للطبخ."
        },
        {
          "en": "At the next stall, carrots and potatoes were cheaper, and the seller gave her extra parsley for free.",
          "ar": "عند الفرشة اللي بعدها، الجزر والبطاطس كانوا أرخص، والبياع اداها بقدونس زيادة ببلاش."
        },
        {
          "en": "She bought lentils, onions, and cabbage, because they were filling, healthy, and kind to her small budget.",
          "ar": "اشترت عدس وبصل وكرنب، عشان بيشبعوا وصحيين ولطاف على ميزانيتها الصغيرة."
        },
        {
          "en": "An old friend at the market complained that everything was expensive and salaries never grew enough.",
          "ar": "صاحبة قديمة في السوق اشتكت إن كل حاجة غالية والمرتبات عمرها ما بتكبر كفاية."
        },
        {
          "en": "They talked while choosing vegetables slowly, comparing prices at three stalls before buying anything at all.",
          "ar": "اتكلموا وهم بيختاروا الخضار براحة، بيقارنوا الأسعار عند تلات فرشات قبل ما يشتروا أي حاجة خالص."
        },
        {
          "en": "Umm Ahmed learned long ago that the first price was rarely the best price in the market.",
          "ar": "أم أحمد اتعلمت من زمان إن أول سعر نادرًا ما بيبقى أحسن سعر في السوق."
        },
        {
          "en": "She asked politely for a better price when she bought a lot, and sellers often respected her manner.",
          "ar": "كانت بتطلب بلطف سعر أحسن لما تشتري كتير، والبياعين غالبًا احترموا أسلوبها."
        },
        {
          "en": "At home she washed the vegetables and planned the week's meals on a paper on her fridge.",
          "ar": "في البيت غسلت الخضار وخططت وجبات الأسبوع على ورقة على تلاجتها."
        },
        {
          "en": "She decided to cook lentil soup on Monday, cabbage rolls on Tuesday, and potato stew on Wednesday.",
          "ar": "قررت تطبخ شوربة عدس الاتنين ومحشي كرنب التلات وبطاطس مطبوخة الأربع."
        },
        {
          "en": "For Sunday she kept the few tomatoes for a small sauce with much onion, garlic, and herbs.",
          "ar": "ليوم الحد خلّت الطماطم القليلة لصلصة صغيرة ببصل كتير وتوم وأعشاب."
        },
        {
          "en": "Her daughter visited in the afternoon and asked why there were so few tomatoes in the kitchen.",
          "ar": "بنتها زارتها العصر وسألت ليه فيه طماطم قليلة أوي في المطبخ."
        },
        {
          "en": "Umm Ahmed explained the price and showed her the meal plan with pride and a little humour.",
          "ar": "أم أحمد شرحت السعر وورّتها خطة الوجبات بفخر وشوية هزار."
        },
        {
          "en": "Her daughter said young people often bought without thinking and wasted food at the end of the week.",
          "ar": "بنتها قالت الشباب غالبًا بيشتروا من غير تفكير وبيهدروا الأكل في آخر الأسبوع."
        },
        {
          "en": "They cooked together that evening, and the lentil soup smelled rich with cumin, lemon, and fried onions.",
          "ar": "طبخوا مع بعض الليلة دي، وشوربة العدس ريحتها كانت غنية بالكمون والليمون والبصل المحمر."
        },
        {
          "en": "The grandchildren ate happily and did not miss tomatoes at all in the warm, tasty soup.",
          "ar": "الأحفاد كلوا مبسوطين وماحسوش بغياب الطماطم خالص في الشوربة الدافية اللذيذة."
        },
        {
          "en": "During the week Umm Ahmed watched prices carefully and wrote them in a small notebook each Saturday.",
          "ar": "طول الأسبوع أم أحمد تابعت الأسعار بحرص وكتبتها في كشكول صغير كل سبت."
        },
        {
          "en": "She noticed some vegetables became cheaper in their season, while others rose when weather was bad.",
          "ar": "لاحظت خضار معين بيبقى أرخص في موسمه، وخضار تاني بيغلى لما الجو يبقى وحش."
        },
        {
          "en": "She bought extra onions when they were cheap and stored them in a cool, dark corner.",
          "ar": "اشترت بصل زيادة لما كان رخيص وخزنته في ركن بارد وضلمة."
        },
        {
          "en": "She also froze chopped herbs and some tomato sauce in small boxes for busy or expensive weeks.",
          "ar": "كمان جمدت أعشاب متقطعة وشوية صلصة طماطم في علب صغيرة لأسابيع مشغولة أو غالية."
        },
        {
          "en": "Her neighbour asked for her secret, and she laughed and said it was only planning and patience.",
          "ar": "جارتها سألتها عن سرها، فضحكت وقالت هو بس تخطيط وصبر."
        },
        {
          "en": "She shared her notebook prices with neighbours, and they began telling each other about good stalls.",
          "ar": "شاركت أسعار كشكولها مع الجيران، وبدأوا يقولوا لبعض عن الفرشات الكويسة."
        },
        {
          "en": "One neighbour found cheaper eggs, another found good cheese, and together they saved money every week.",
          "ar": "جارة لقت بيض أرخص، وتانية لقت جبنة كويسة، ومع بعض وفروا فلوس كل أسبوع."
        },
        {
          "en": "Umm Ahmed also stopped buying things she did not need, even when sellers called them special offers.",
          "ar": "أم أحمد كمان بطلت تشتري حاجات مش محتاجاها، حتى لما البياعين سمّوها عروض خاصة."
        },
        {
          "en": "She asked herself before buying if she would use it this week and if it was healthy.",
          "ar": "كانت بتسأل نفسها قبل الشراء لو هتستخدمه الأسبوع ده ولو هو صحي."
        },
        {
          "en": "After a month, tomato prices fell a little, and she bought a kilo with a satisfied smile.",
          "ar": "بعد شهر، أسعار الطماطم نزلت شوية، واشترت كيلو بابتسامة راضية."
        },
        {
          "en": "She made a big salad for her family and remembered how worried she felt that first Saturday.",
          "ar": "عملت سلطة كبيرة لعيلتها وافتكرت قد إيه كانت قلقانة أول سبت ده."
        },
        {
          "en": "The expensive tomatoes taught her family to cook with seasons, waste less, and help each other shop.",
          "ar": "الطماطم الغالية علمت عيلتها تطبخ مع المواسم وتهدر أقل وتساعد بعض في الشراء."
        },
        {
          "en": "Her daughter started her own price notebook and meal plan, and her food waste became much smaller.",
          "ar": "بنتها بدأت كشكول أسعارها وخطة وجباتها، وهدر أكلها بقى أقل بكتير."
        },
        {
          "en": "Umm Ahmed felt proud, because wisdom about money was a gift she could give her children.",
          "ar": "أم أحمد حسّت بفخر، عشان الحكمة في الفلوس هدية تقدر تديها لعيالها."
        },
        {
          "en": "She still loved tomatoes, but she knew a good meal did not need expensive ingredients every day.",
          "ar": "لسه كانت بتحب الطماطم، بس عرفت إن وجبة كويسة مش محتاجة مكونات غالية كل يوم."
        },
        {
          "en": "Every Saturday she walked to the market slowly, greeted the sellers, and chose food with care.",
          "ar": "كل سبت كانت بتمشي للسوق براحة وتسلم على البياعين وتختار الأكل بحرص."
        },
        {
          "en": "She planted two tomato plants in pots on her balcony and watered them with her grandchildren.",
          "ar": "زرعت نبتتين طماطم في قصاري على بلكونتها وسقتهم مع أحفادها."
        },
        {
          "en": "The children watched the green fruit turn red slowly and learned that food needed time and care.",
          "ar": "العيال اتفرجوا على الثمر الأخضر بيحمر بشويش واتعلموا إن الأكل محتاج وقت واهتمام."
        },
        {
          "en": "Her lentil soup recipe travelled to many neighbours, each adding their own favourite spices and herbs.",
          "ar": "وصفة شوربة عدسها سافرت لجيران كتير، كل واحد زوّد بهاراته وأعشابه المفضلة."
        },
        {
          "en": "The tomato seller became her friend and always told her honestly when prices would fall soon.",
          "ar": "بياع الطماطم بقى صاحبها ودايمًا قالها بصراحة إمتى الأسعار هتنزل قريب."
        },
        {
          "en": "After a year her notebook showed her the seasons clearly, like a small map of the market.",
          "ar": "بعد سنة كشكولها ورّاها المواسم بوضوح، زي خريطة صغيرة للسوق."
        },
        {
          "en": "Her bag was not always full, but her table was warm, healthy, and full of family love.",
          "ar": "شنطتها ماكانتش دايمًا مليانة، بس سفرتها كانت دافية وصحية ومليانة حب عائلي."
        }
      ],
      "keyWords": [
        {
          "en": "market",
          "ar": "سوق"
        },
        {
          "en": "price",
          "ar": "سعر"
        },
        {
          "en": "pension",
          "ar": "معاش"
        },
        {
          "en": "budget",
          "ar": "ميزانية"
        },
        {
          "en": "season",
          "ar": "موسم"
        },
        {
          "en": "waste",
          "ar": "يهدر"
        },
        {
          "en": "compare",
          "ar": "يقارن"
        },
        {
          "en": "store",
          "ar": "يخزن"
        }
      ],
      "question": {
        "q": "Why were tomatoes expensive?",
        "qAr": "ليه الطماطم كانت غالية؟",
        "options": [
          "Rain damaged farms and transport was expensive",
          "Nobody liked tomatoes",
          "The market was closed"
        ],
        "answer": 0
      }
    },
    {
      "id": "an-english-course-online",
      "number": 30,
      "level": "A1+",
      "title": "An English Course Online",
      "titleAr": "كورس إنجليزي أونلاين",
      "icon": "💻",
      "summaryAr": "كريم بياخد كورس إنجليزي أونلاين وبيطور لغته خطوة خطوة كل يوم.",
      "minutes": 6,
      "grammarIds": [
        "present-continuous",
        "going-to",
        "frequency-adverbs"
      ],
      "sentences": [
        {
          "en": "Karim worked as a receptionist in a hotel, and many guests spoke English with him every day.",
          "ar": "كريم كان بيشتغل موظف استقبال في فندق، وضيوف كتير كانوا بيتكلموا إنجليزي معاه كل يوم."
        },
        {
          "en": "He understood simple words, but he often felt shy and answered with very short, nervous sentences.",
          "ar": "كان بيفهم كلمات بسيطة، بس غالبًا بيحس بخجل ويرد بجمل قصيرة أوي ومتوترة."
        },
        {
          "en": "One day a guest asked about buses, museums, and breakfast times, and Karim could not explain clearly.",
          "ar": "في يوم ضيف سأل عن الأتوبيسات والمتاحف ومواعيد الفطار، وكريم ماقدرش يشرح بوضوح."
        },
        {
          "en": "His manager was kind but said better English would help Karim get a better position and salary.",
          "ar": "مديره كان طيب بس قال إنجليزي أحسن هيساعد كريم ياخد منصب ومرتب أحسن."
        },
        {
          "en": "That evening Karim searched online for English courses and compared prices, times, and teachers' reviews carefully.",
          "ar": "الليلة دي كريم دور على النت على كورسات إنجليزي وقارن الأسعار والمواعيد وآراء الناس في المدرسين بحرص."
        },
        {
          "en": "He found a course with live lessons three evenings a week and recordings he could watch later.",
          "ar": "لقي كورس بحصص مباشرة تلات ليالي في الأسبوع وتسجيلات يقدر يتفرج عليها بعدين."
        },
        {
          "en": "The price was fair, and the first lesson was free, so he decided to try it.",
          "ar": "السعر كان عادل، وأول حصة كانت ببلاش، فقرر يجربه."
        },
        {
          "en": "He bought a cheap notebook and headphones and cleared a small corner of his room for studying.",
          "ar": "اشترى كشكول رخيص وسماعات ونضف ركن صغير في أوضته للمذاكرة."
        },
        {
          "en": "In the first lesson the teacher, Miss Laura, welcomed students from many countries with a warm smile.",
          "ar": "في أول حصة المدرسة، مس لورا، رحبت بطلبة من بلاد كتير بابتسامة دافية."
        },
        {
          "en": "She asked each student to introduce themselves and say why they were learning English this year.",
          "ar": "طلبت من كل طالب يقدم نفسه ويقول ليه بيتعلم إنجليزي السنة دي."
        },
        {
          "en": "Karim's heart beat fast, but he said his name, his job, and his dream in simple English.",
          "ar": "قلب كريم دق بسرعة، بس قال اسمه وشغله وحلمه بإنجليزي بسيط."
        },
        {
          "en": "Miss Laura praised his clear words and corrected one small mistake in a kind, gentle way.",
          "ar": "مس لورا مدحت كلماته الواضحة وصلحت غلطة صغيرة واحدة بطريقة طيبة ولطيفة."
        },
        {
          "en": "The lessons were about real life, like hotels, travel, shopping, health, and talking about past experiences.",
          "ar": "الحصص كانت عن الحياة الحقيقية، زي الفنادق والسفر والتسوق والصحة والكلام عن تجارب فاتت."
        },
        {
          "en": "Karim learned useful phrases for guests, like asking about rooms, keys, towels, and late breakfast times.",
          "ar": "كريم اتعلم عبارات مفيدة للضيوف، زي السؤال عن الأوض والمفاتيح والفوط ومواعيد الفطار المتأخر."
        },
        {
          "en": "He wrote new words in his notebook with Arabic meanings and example sentences from his own work.",
          "ar": "كتب كلمات جديدة في كشكوله بمعاني عربي وجمل أمثلة من شغله نفسه."
        },
        {
          "en": "Every morning he reviewed ten words on the bus and listened to short English recordings with headphones.",
          "ar": "كل صبح كان بيراجع عشر كلمات في الأتوبيس ويسمع تسجيلات إنجليزي قصيرة بالسماعات."
        },
        {
          "en": "At work he practised greeting guests in English and was surprised when they answered with friendly smiles.",
          "ar": "في الشغل اتدرب يحيي الضيوف بالإنجليزي واتفاجئ لما ردوا بابتسامات ودودة."
        },
        {
          "en": "Some guests spoke very fast, so he learned to say politely that he needed slower English, please.",
          "ar": "ضيوف معينين اتكلموا بسرعة أوي، فاتعلم يقول بلطف إنه محتاج إنجليزي أبطأ، لو سمحت."
        },
        {
          "en": "His colleagues noticed his progress and asked him to help them with difficult English phone calls.",
          "ar": "زمايله لاحظوا تقدمه وطلبوا منه يساعدهم في مكالمات تليفون إنجليزي صعبة."
        },
        {
          "en": "In the online class he made friends with students from Brazil, Turkey, and Vietnam through group activities.",
          "ar": "في الكلاس الأونلاين عمل صحاب مع طلبة من البرازيل وتركيا وفيتنام من خلال أنشطة جماعية."
        },
        {
          "en": "They practised speaking in small rooms online and laughed together when they made funny mistakes in English.",
          "ar": "اتدربوا على الكلام في أوض صغيرة أونلاين وضحكوا مع بعض لما عملوا غلطات مضحكة في الإنجليزي."
        },
        {
          "en": "Miss Laura always said mistakes were signs of learning, not reasons to feel shy or stop.",
          "ar": "مس لورا دايمًا قالت الغلطات علامات تعلم، مش أسباب للخجل أو الوقوف."
        },
        {
          "en": "Karim sometimes felt tired after work and wanted to skip the lesson and sleep early instead.",
          "ar": "كريم ساعات حس بتعب بعد الشغل وكان عايز يفوت الحصة وينام بدري بدلها."
        },
        {
          "en": "On those evenings he remembered his dream and joined the lesson, even if he only listened quietly.",
          "ar": "في الليالي دي افتكر حلمه ودخل الحصة، حتى لو بس سمع بهدوء."
        },
        {
          "en": "He kept a simple calendar and marked every study day with a green star in his notebook.",
          "ar": "خلّى تقويم بسيط وعلّم كل يوم مذاكرة بنجمة خضرا في كشكوله."
        },
        {
          "en": "After two months he could explain hotel services, give directions, and solve small problems in English.",
          "ar": "بعد شهرين بقى يقدر يشرح خدمات الفندق ويدي اتجاهات ويحل مشاكل صغيرة بالإنجليزي."
        },
        {
          "en": "A guest wrote a kind review mentioning Karim by name, and his manager showed it to everyone.",
          "ar": "ضيف كتب تقييم طيب ذكر كريم بالاسم، ومديره ورّاه لكل الناس."
        },
        {
          "en": "Karim felt proud but knew he still had much to learn about grammar and listening skills.",
          "ar": "كريم حس بفخر بس عرف لسه عنده كتير يتعلمه عن القواعد ومهارات السمع."
        },
        {
          "en": "He started watching English films with subtitles and wrote down phrases he heard and liked.",
          "ar": "بدأ يتفرج على أفلام إنجليزي بترجمة ويكتب عبارات سمعها وحبها."
        },
        {
          "en": "He also read short English stories on his phone during breaks instead of only checking social media.",
          "ar": "كمان قرا قصص إنجليزي قصيرة على تليفونه في الاستراحات بدل ما يبص بس على السوشيال ميديا."
        },
        {
          "en": "At the end of the course there was a speaking test with Miss Laura and another teacher.",
          "ar": "في آخر الكورس كان فيه امتحان كلام مع مس لورا ومدرس تاني."
        },
        {
          "en": "Karim talked about his job, his family, and his plans to travel and study more English.",
          "ar": "كريم اتكلم عن شغله وعيلته وخططه يسافر ويدرس إنجليزي أكتر."
        },
        {
          "en": "He made some mistakes, but he spoke for ten minutes without stopping or switching to Arabic.",
          "ar": "عمل غلطات شوية، بس اتكلم عشر دقايق من غير ما يقف أو يبدل للعربي."
        },
        {
          "en": "Miss Laura gave him a certificate online and said his confidence grew more than his grammar.",
          "ar": "مس لورا ادته شهادة أونلاين وقالت ثقته كبرت أكتر من قواعده."
        },
        {
          "en": "His manager offered him a better position at the front desk with more responsibility and pay.",
          "ar": "مديره عرض عليه منصب أحسن في مكتب الاستقبال بمسؤولية وأجر أكتر."
        },
        {
          "en": "Karim thanked his manager and immediately signed up for the next level of the online course.",
          "ar": "كريم شكر مديره وسجل على طول في المستوى اللي بعده من الكورس الأونلاين."
        },
        {
          "en": "He told his younger brother that learning a language needed daily practice, patience, and courage to speak.",
          "ar": "قال لأخوه الصغير إن تعلم لغة محتاج تدريب يومي وصبر وشجاعة للكلام."
        },
        {
          "en": "He joined a free speaking club online and talked with learners from different countries every Sunday morning.",
          "ar": "انضم لنادي كلام مجاني أونلاين واتكلم مع متعلمين من بلاد مختلفة كل حد الصبح."
        },
        {
          "en": "He helped his younger brother with homework and taught him phrases for school and future work.",
          "ar": "ساعد أخوه الصغير في الواجب وعلمه عبارات للمدرسة وشغل المستقبل."
        },
        {
          "en": "One evening he had a long, friendly conversation with a guest about history, food, and travel dreams.",
          "ar": "في ليلة عمل محادثة طويلة وودودة مع ضيف عن التاريخ والأكل وأحلام السفر."
        },
        {
          "en": "He dreamed of visiting London one day and using his English in real streets and museums.",
          "ar": "حلم يزور لندن في يوم ويستخدم إنجليزيته في شوارع ومتاحف حقيقية."
        },
        {
          "en": "Until then, he practised a little every day and celebrated every small step forward with pride.",
          "ar": "لحد وقتها، اتدرب شوية كل يوم واحتفل بكل خطوة صغيرة لقدام بفخر."
        },
        {
          "en": "Every evening he still opened his notebook, reviewed his stars, and smiled at how far he came.",
          "ar": "كل ليلة لسه بيفتح كشكوله ويراجع نجومه ويبتسم لقد إيه وصل."
        }
      ],
      "keyWords": [
        {
          "en": "course",
          "ar": "كورس"
        },
        {
          "en": "lesson",
          "ar": "حصة"
        },
        {
          "en": "guest",
          "ar": "ضيف"
        },
        {
          "en": "shy",
          "ar": "خجول"
        },
        {
          "en": "confidence",
          "ar": "ثقة"
        },
        {
          "en": "certificate",
          "ar": "شهادة"
        },
        {
          "en": "review",
          "ar": "يراجع"
        },
        {
          "en": "subtitle",
          "ar": "ترجمة على الشاشة"
        }
      ],
      "question": {
        "q": "Why did Karim take the English course?",
        "qAr": "ليه كريم خد كورس الإنجليزي؟",
        "options": [
          "To help guests and get a better job",
          "To become a teacher",
          "To travel immediately"
        ],
        "answer": 0
      }
    },
    {
      "id": "the-apartment-with-no-water",
      "number": 31,
      "level": "A2",
      "title": "The Apartment with No Water",
      "titleAr": "الشقة اللي مافيهاش مية",
      "icon": "🚰",
      "summaryAr": "سامح بيصحى يلاقي المية مقطوعة وبيحاول يحل المشكلة مع الجيران.",
      "minutes": 8,
      "grammarIds": [
        "past-simple",
        "going-to",
        "comparatives"
      ],
      "sentences": [
        {
          "en": "Sameh woke up early on Monday morning because he had an important meeting at his office in the centre of the city.",
          "ar": "سامح صحي بدري يوم الاتنين الصبح عشان كان عنده اجتماع مهم في مكتبه في وسط البلد."
        },
        {
          "en": "He went into the bathroom, turned on the tap, and waited for the water, but nothing came out at all.",
          "ar": "دخل الحمام وفتح الحنفية واستنى المية، بس مفيش حاجة نزلت خالص."
        },
        {
          "en": "He tried the kitchen tap and then the shower, but every tap in the small apartment was completely dry.",
          "ar": "جرب حنفية المطبخ وبعدين الدش، بس كل الحنفيات في الشقة الصغيرة كانت ناشفة خالص."
        },
        {
          "en": "At first he thought the problem was only in his flat, so he knocked on his neighbour's door to ask her.",
          "ar": "في الأول افتكر إن المشكلة في شقته بس، فخبط على باب جارته عشان يسألها."
        },
        {
          "en": "Mrs Nadia opened the door with a bucket in her hand and said that her water stopped during the night too.",
          "ar": "مدام نادية فتحت الباب وهي ماسكة جردل في إيدها وقالت إن المية عندها قطعت بالليل هي كمان."
        },
        {
          "en": "Soon other neighbours came into the hall, and everyone was angry because nobody could wash, cook, or make tea.",
          "ar": "بعد شوية جيران تانيين طلعوا في الطرقة، وكل الناس كانت متضايقة عشان محدش قدر يغسل أو يطبخ أو يعمل شاي."
        },
        {
          "en": "Sameh called the building manager, but the man did not answer his phone, and his office was still closed.",
          "ar": "سامح اتصل بمدير العمارة، بس الراجل ماردش على تليفونه، والمكتب بتاعه كان لسه مقفول."
        },
        {
          "en": "An old man from the fourth floor said that workers were fixing a broken pipe at the end of their street.",
          "ar": "راجل كبير من الدور الرابع قال إن العمال بيصلحوا ماسورة مكسورة في آخر الشارع بتاعهم."
        },
        {
          "en": "Sameh looked from the balcony and saw three workers, a big hole, and a lot of mud near the pavement.",
          "ar": "سامح بص من البلكونة وشاف تلات عمال وحفرة كبيرة وطين كتير جنب الرصيف."
        },
        {
          "en": "He was going to be late for work, so he washed his face with a bottle of mineral water.",
          "ar": "هو كان هيتأخر على الشغل، فغسل وشه بإزازة مية معدنية."
        },
        {
          "en": "It was colder and more expensive than normal water, but it was better than going to the meeting without washing.",
          "ar": "كانت أبرد وأغلى من المية العادية، بس كانت أحسن من إنه يروح الاجتماع من غير ما يغسل."
        },
        {
          "en": "His wife Laila was staying with her mother that week, so he sent her a message about the problem.",
          "ar": "مراته ليلى كانت قاعدة عند مامتها الأسبوع ده، فبعت لها رسالة عن المشكلة."
        },
        {
          "en": "She replied quickly and told him that there were two big bottles of water under the kitchen table.",
          "ar": "ردت بسرعة وقالت له إن في إزازتين مية كبار تحت ترابيزة المطبخ."
        },
        {
          "en": "He found them behind a box of rice and used a little water to make a cup of coffee.",
          "ar": "لقاهم ورا صندوق رز واستخدم شوية مية صغيرين عشان يعمل فنجان قهوة."
        },
        {
          "en": "Before he left, he filled a pot and a bucket because he did not know when the water would return.",
          "ar": "قبل ما يمشي، ملأ حلة وجردل عشان ماكانش عارف المية هترجع إمتى."
        },
        {
          "en": "On the stairs he met Mrs Nadia again, and she was carrying heavy bottles from the shop downstairs.",
          "ar": "على السلم قابل مدام نادية تاني، وكانت شايلة إزايز تقيلة من المحل اللي تحت."
        },
        {
          "en": "He helped her carry the bottles to her door, although his bag was already heavy with papers and a laptop.",
          "ar": "ساعدها تشيل الإزايز لحد بابها، مع إن شنطته كانت تقيلة أصلاً بالورق واللابتوب."
        },
        {
          "en": "She thanked him and gave him a small bottle for the road, which he accepted with a tired smile.",
          "ar": "شكرته وادته إزازة صغيرة للطريق، وهو خدها بابتسامة تعبانة."
        },
        {
          "en": "At the office, his manager understood the problem because the same thing happened in her building last month.",
          "ar": "في المكتب، مديرته فهمت المشكلة عشان نفس الحاجة حصلت في العمارة بتاعتها الشهر اللي فات."
        },
        {
          "en": "The meeting started twenty minutes late, but Sameh presented his plan well and answered all the difficult questions.",
          "ar": "الاجتماع بدأ متأخر عشرين دقيقة، بس سامح قدم خطته كويس وجاوب على كل الأسئلة الصعبة."
        },
        {
          "en": "During lunch, he called Mrs Nadia to ask if the workers finished fixing the pipe in the street.",
          "ar": "وقت الغدا، اتصل بمدام نادية عشان يسألها إذا كان العمال خلصوا تصليح الماسورة في الشارع."
        },
        {
          "en": "She said the hole was bigger than before and the workers were going to stay until the evening.",
          "ar": "قالت إن الحفرة بقت أكبر من قبل كده وإن العمال هيقعدوا لحد بالليل."
        },
        {
          "en": "Sameh bought more bottled water on his way home, but the shop was almost empty because everyone needed water.",
          "ar": "سامح اشترى مية معدنية أكتر وهو راجع البيت، بس المحل كان فاضي تقريباً عشان كل الناس كانت محتاجة مية."
        },
        {
          "en": "The shopkeeper said people bought water all day, and the next delivery was going to arrive tomorrow morning.",
          "ar": "صاحب المحل قال إن الناس اشترت مية طول اليوم، وإن الطلبية الجاية هتوصل بكرة الصبح."
        },
        {
          "en": "When Sameh reached his building, the stairs were dark and dirty, and children were playing near the empty buckets.",
          "ar": "لما سامح وصل العمارة بتاعته، السلم كان ضلمة ووسخ، والأطفال كانوا بيلعبوا جنب الجرادل الفاضية."
        },
        {
          "en": "He cooked a simple dinner of eggs and bread because he could not wash rice, vegetables, or many dishes.",
          "ar": "طبخ عشا بسيط بيض وعيش عشان ماقدرش يغسل رز أو خضار أو أطباق كتير."
        },
        {
          "en": "After dinner, he sat on the balcony and watched the workers under a bright light in the quiet street.",
          "ar": "بعد العشا، قعد في البلكونة واتفرج على العمال تحت نور قوي في الشارع الهادي."
        },
        {
          "en": "One worker shouted that they found the broken part, and the neighbours began to clap from their windows.",
          "ar": "عامل صرخ وقال إنهم لقوا الجزء المكسور، والجيران بدأوا يسقفوا من الشبابيك بتاعتهم."
        },
        {
          "en": "An hour later, Sameh heard a strange noise in the bathroom and ran to open the tap quickly.",
          "ar": "بعد ساعة، سامح سمع صوت غريب في الحمام وجري عشان يفتح الحنفية بسرعة."
        },
        {
          "en": "Brown water came out first, then it became cleaner and stronger, and he laughed with relief and happiness.",
          "ar": "نزلت مية بني في الأول، وبعدين بقت أنضف وأقوى، وهو ضحك من الراحة والسعادة."
        },
        {
          "en": "He filled every bottle, pot, and bucket in the apartment because he wanted to be ready next time.",
          "ar": "ملأ كل إزازة وحلة وجردل في الشقة عشان كان عايز يبقى جاهز المرة الجاية."
        },
        {
          "en": "Then he took a long hot shower, washed the dishes, and cleaned the kitchen floor before going to bed.",
          "ar": "وبعدين خد دش سخن طويل، وغسل الأطباق، ونضف أرضية المطبخ قبل ما ينام."
        },
        {
          "en": "The next morning, Laila came home and was surprised to see so many full bottles near the door.",
          "ar": "تاني يوم الصبح، ليلى رجعت البيت واتعجبت لما شافت إزايز مليانة كتير جنب الباب."
        },
        {
          "en": "Sameh told her the whole story, and she said their apartment was smaller but life there was never boring.",
          "ar": "سامح حكى لها الحكاية كلها، وهي قالت إن شقتهم أصغر بس الحياة فيها عمرها ما كانت مملة."
        },
        {
          "en": "In the following days, the neighbours talked more often on the stairs and shared news about repairs, prices, and family life in the building.",
          "ar": "في الأيام اللي بعدها، الجيران اتكلموا أكتر على السلم وشاركوا أخبار عن التصليحات والأسعار وحياة العيلة في العمارة."
        },
        {
          "en": "Mrs Nadia invited Sameh and Laila for tea, and she told them stories about the street when she was a young woman.",
          "ar": "مدام نادية عزمت سامح وليلى على شاي، وحكت لهم حكايات عن الشارع وهي ست صغيرة."
        },
        {
          "en": "They learned that the building was older than they thought and that many families lived there for decades.",
          "ar": "عرفوا إن العمارة أقدم مما افتكروا وإن عائلات كتير عاشت فيها لعقود."
        },
        {
          "en": "Sameh also bought a small water filter for the kitchen because he wanted cleaner water for drinking and cooking every day.",
          "ar": "سامح اشترى كمان فلتر مية صغير للمطبخ عشان كان عايز مية أنضف للشرب والطبخ كل يوم."
        },
        {
          "en": "Laila made a list of emergency things for their home, including candles, batteries, medicine, and a torch for dark nights.",
          "ar": "ليلى عملت قايمة بحاجات الطوارئ لبيتهم، فيها شمع وبطاريات ودوا وكشاف لليالي الضلمة."
        },
        {
          "en": "They laughed about how one difficult day taught them lessons that comfortable weeks never taught them before.",
          "ar": "ضحكوا على إزاي يوم صعب واحد علمهم دروس أسابيع مريحة عمرها ما علمتها لهم قبل كده."
        },
        {
          "en": "At work, Sameh told his colleagues to keep bottled water at home, and some of them thanked him later.",
          "ar": "في الشغل، سامح قال لزمايله يخلوا مية معدنية في البيت، وبعضهم شكروه بعدين."
        },
        {
          "en": "When the manager finally called to apologise, Sameh asked him to inform residents earlier during future repairs.",
          "ar": "لما المدير أخيراً اتصل يعتذر، سامح طلب منه يبلغ السكان بدري في التصليحات الجاية."
        },
        {
          "en": "The manager promised to put notices on the door and send messages before cutting water or electricity again.",
          "ar": "المدير وعد يحط إعلانات على الباب ويبعت رسايل قبل ما يقطع المية أو الكهربا تاني."
        },
        {
          "en": "Life in a city apartment, they agreed, depends on water, electricity, and good relationships with the people around you.",
          "ar": "الحياة في شقة في المدينة، اتفقوا، بتعتمد على المية والكهربا وعلاقات كويسة مع الناس حواليك."
        },
        {
          "en": "A problem shared with neighbours often feels smaller than a problem faced completely alone at home.",
          "ar": "مشكلة بتتشارك مع الجيران غالباً بتحس أصغر من مشكلة بتواجهها لوحدك خالص في البيت."
        },
        {
          "en": "From that day, they always kept extra water at home, and they became closer to their kind neighbours.",
          "ar": "من اليوم ده، بقوا دايماً يخلوا مية زيادة في البيت، وبقوا أقرب لجيرانهم الطيبين."
        }
      ],
      "keyWords": [
        {
          "en": "tap",
          "ar": "حنفية"
        },
        {
          "en": "bucket",
          "ar": "جردل"
        },
        {
          "en": "pipe",
          "ar": "ماسورة"
        },
        {
          "en": "neighbour",
          "ar": "جار"
        },
        {
          "en": "bottled water",
          "ar": "مية معدنية"
        },
        {
          "en": "broken",
          "ar": "مكسور"
        },
        {
          "en": "mud",
          "ar": "طين"
        },
        {
          "en": "relief",
          "ar": "راحة"
        }
      ],
      "question": {
        "q": "Why did Sameh wash his face with bottled water?",
        "qAr": "ليه سامح غسل وشه بمية معدنية؟",
        "options": [
          "There was no water in the apartment",
          "The water was too hot",
          "He liked bottled water more"
        ],
        "answer": 0
      }
    },
    {
      "id": "a-promotion-at-work",
      "number": 32,
      "level": "A2",
      "title": "A Promotion at Work",
      "titleAr": "ترقية في الشغل",
      "icon": "💼",
      "summaryAr": "منى بتشتغل بجد وبتاخد ترقية، بس لازم تتعلم تقود فريق جديد.",
      "minutes": 8,
      "grammarIds": [
        "past-simple",
        "comparatives",
        "going-to"
      ],
      "sentences": [
        {
          "en": "Mona worked in the accounts department of a medium-sized company, and she had been there for almost six years without a serious change in her job.",
          "ar": "منى كانت بتشتغل في قسم الحسابات في شركة متوسطة، وكانت هناك من حوالي ست سنين من غير تغيير مهم في شغلها."
        },
        {
          "en": "She arrived earlier than most of her colleagues, checked every invoice carefully, and helped new employees whenever they had a problem with the computer system.",
          "ar": "كانت بتوصل بدري عن أغلب زمايلها، وتراجع كل فاتورة بعناية، وتساعد الموظفين الجداد كل ما تحصل لهم مشكلة في نظام الكمبيوتر."
        },
        {
          "en": "Although she liked her work, she sometimes felt tired because her salary was lower than the cost of rent, food, and transport in the city.",
          "ar": "مع إنها كانت بتحب شغلها، كانت ساعات بتحس بالتعب عشان مرتبها كان أقل من تكلفة الإيجار والأكل والمواصلات في المدينة."
        },
        {
          "en": "One Tuesday morning, her manager Mr Adel asked her to come to his office after the weekly meeting with the sales team.",
          "ar": "يوم التلات الصبح، مديرها أستاذ عادل طلب منها تيجي مكتبه بعد الاجتماع الأسبوعي مع فريق المبيعات."
        },
        {
          "en": "Mona was nervous because she thought she made a mistake in an important report that she sent to him the day before.",
          "ar": "منى كانت قلقانة عشان افتكرت إنها عملت غلطة في تقرير مهم بعتته له اليوم اللي قبله."
        },
        {
          "en": "She knocked on the door, sat down quietly, and waited while he finished a short phone call with a customer.",
          "ar": "خبطت على الباب وقعدت بهدوء واستنت وهو بيخلص مكالمة قصيرة مع عميل."
        },
        {
          "en": "Mr Adel smiled and said that the directors were very happy with her work during the last difficult year.",
          "ar": "أستاذ عادل ابتسم وقال إن المديرين مبسوطين جداً من شغلها خلال السنة الصعبة اللي فاتت."
        },
        {
          "en": "He explained that the company was going to open a bigger office and needed a new team leader for accounts.",
          "ar": "شرح إن الشركة هتفتح مكتب أكبر ومحتاجة قائد فريق جديد للحسابات."
        },
        {
          "en": "Then he offered Mona the promotion, with a higher salary, a small office, and responsibility for five other employees.",
          "ar": "وبعدين عرض على منى الترقية، بمرتب أعلى ومكتب صغير ومسؤولية عن خمس موظفين تانيين."
        },
        {
          "en": "For a moment she could not speak, because she wanted the job but she was also afraid of the new responsibility.",
          "ar": "للحظة ماقدرتش تتكلم، عشان كانت عايزة الشغل بس كانت خايفة كمان من المسؤولية الجديدة."
        },
        {
          "en": "She asked if she could think about the offer and give him her answer the next morning after talking to her family.",
          "ar": "سألت إذا كانت تقدر تفكر في العرض وتديله ردها تاني يوم الصبح بعد ما تتكلم مع أهلها."
        },
        {
          "en": "At home, her husband Karim cooked dinner and listened carefully while she told him everything about the meeting and the offer.",
          "ar": "في البيت، جوزها كريم طبخ العشا وسمعها بعناية وهي بتحكي له كل حاجة عن الاجتماع والعرض."
        },
        {
          "en": "He said the job was going to be harder, but it was also a chance that she worked for many years.",
          "ar": "قال إن الشغل هيبقى أصعب، بس دي كمان فرصة هي اشتغلت عشانها سنين كتير."
        },
        {
          "en": "Her mother was proud and told her that women in their family were always stronger than they believed at first.",
          "ar": "مامتها كانت فخورة وقالت لها إن الستات في عيلتهم دايماً أقوى مما بيفتكروا في الأول."
        },
        {
          "en": "That night Mona slept badly because she kept thinking about meetings, reports, deadlines, and the people she was going to lead.",
          "ar": "الليلة دي منى نامت وحش عشان فضلت تفكر في الاجتماعات والتقارير والمواعيد النهائية والناس اللي هتقودهم."
        },
        {
          "en": "The next morning she accepted the promotion and signed the new contract in Mr Adel's office before lunch.",
          "ar": "تاني يوم الصبح قبلت الترقية ومضت العقد الجديد في مكتب أستاذ عادل قبل الغدا."
        },
        {
          "en": "Her colleagues brought cake and juice to celebrate, and some of them said they were happy that a kind person got the job.",
          "ar": "زمايلها جابوا كيك وعصير عشان يحتفلوا، وبعضهم قالوا إنهم مبسوطين إن شخص طيب خد الشغل."
        },
        {
          "en": "However, one older colleague, Hassan, was quiet because he wanted the promotion himself and felt disappointed and a little jealous.",
          "ar": "لكن زميل أكبر منها اسمه حسن كان ساكت عشان كان عايز الترقية لنفسه وحس بخيبة أمل وغيرة شوية."
        },
        {
          "en": "Mona noticed his feelings and decided to speak to him privately instead of ignoring the problem or complaining to the manager.",
          "ar": "منى لاحظت مشاعره وقررت تتكلم معاه على انفراد بدل ما تتجاهل المشكلة أو تشتكي للمدير."
        },
        {
          "en": "She told him that she needed his experience and asked him to help her understand the older files and difficult customers.",
          "ar": "قالت له إنها محتاجة خبرته وطلبت منه يساعدها تفهم الملفات القديمة والعملاء الصعبين."
        },
        {
          "en": "Hassan was surprised by her honesty, and after a few days he began to help her more than before.",
          "ar": "حسن اتعجب من صراحتها، وبعد كام يوم بدأ يساعدها أكتر من قبل كده."
        },
        {
          "en": "The first week as team leader was busier than she expected, with long meetings and questions from everyone in the department.",
          "ar": "أول أسبوع كقائدة فريق كان مشغول أكتر مما توقعت، باجتماعات طويلة وأسئلة من كل الناس في القسم."
        },
        {
          "en": "She made a clear plan for each day, wrote the most important tasks first, and checked the team's work before the evening.",
          "ar": "عملت خطة واضحة لكل يوم، وكتبت أهم المهام الأول، وراجعت شغل الفريق قبل بالليل."
        },
        {
          "en": "When a young employee made a mistake in a payment, Mona did not shout; she explained the problem calmly and fixed it with him.",
          "ar": "لما موظف صغير عمل غلطة في دفعة، منى مازعقتش؛ شرحت المشكلة بهدوء وصلحتها معاه."
        },
        {
          "en": "She remembered how nervous she felt when she started, so she wanted her team to learn without fear.",
          "ar": "افتكرت قد إيه كانت قلقانة لما بدأت، فكانت عايزة فريقها يتعلم من غير خوف."
        },
        {
          "en": "At the end of the month, the department finished all its reports earlier than the other departments in the company.",
          "ar": "في آخر الشهر، القسم خلص كل تقاريره بدري عن الأقسام التانية في الشركة."
        },
        {
          "en": "Mr Adel thanked Mona in front of everyone and said her team was more organised and faster than before.",
          "ar": "أستاذ عادل شكر منى قدام كل الناس وقال إن فريقها بقى منظم أكتر وأسرع من قبل كده."
        },
        {
          "en": "With her higher salary, Mona and Karim were going to save money for a better apartment near her mother's house.",
          "ar": "بمرتبها الأعلى، منى وكريم كانوا هيحوشوا فلوس عشان شقة أحسن قريبة من بيت مامتها."
        },
        {
          "en": "They also planned a short holiday by the sea because they did not travel together for more than two years.",
          "ar": "كمان خططوا لإجازة قصيرة على البحر عشان ماسافروش مع بعض من أكتر من سنتين."
        },
        {
          "en": "Mona bought a new notebook for work and wrote her goals on the first page in clear blue ink.",
          "ar": "منى اشترت نوتة جديدة للشغل وكتبت أهدافها في أول صفحة بحبر أزرق واضح."
        },
        {
          "en": "She wanted to learn better English, improve her computer skills, and become a fair and confident manager for her team.",
          "ar": "كانت عايزة تتعلم إنجليزي أحسن، وتطور مهارات الكمبيوتر، وتبقى مديرة عادلة وواثقة لفريقها."
        },
        {
          "en": "Sometimes the job was still stressful, especially when customers called late or reports had to be finished very quickly.",
          "ar": "ساعات الشغل كان لسه ضاغط، خصوصاً لما العملاء يتصلوا متأخر أو التقارير لازم تخلص بسرعة جداً."
        },
        {
          "en": "But Mona learned to ask for help, rest at the weekend, and not take every problem home with her.",
          "ar": "بس منى اتعلمت تطلب المساعدة، وترتاح في الويك إند، وماتاخدش كل مشكلة معاها البيت."
        },
        {
          "en": "Six months later, Hassan told her that she was the best team leader he worked with in the company.",
          "ar": "بعد ست شهور، حسن قال لها إنها أحسن قائدة فريق اشتغل معاها في الشركة."
        },
        {
          "en": "She also started a short training course online because she wanted to understand budgets and planning more deeply.",
          "ar": "بدأت كمان كورس تدريبي قصير أونلاين عشان كانت عايزة تفهم الميزانيات والتخطيط بعمق أكتر."
        },
        {
          "en": "Karim helped more at home during busy weeks, cooking dinner and cleaning while she finished important reports.",
          "ar": "كريم ساعد أكتر في البيت في الأسابيع المشغولة، وطبخ العشا ونضف وهي بتخلص تقارير مهمة."
        },
        {
          "en": "Mona learned that success at work is easier when family members support each other with patience and respect.",
          "ar": "منى اتعلمت إن النجاح في الشغل أسهل لما أفراد العيلة يدعموا بعض بصبر واحترام."
        },
        {
          "en": "She kept a small plant on her office desk to remind herself to breathe and stay calm.",
          "ar": "خلت نبتة صغيرة على مكتبها عشان تفكر نفسها تتنفس وتفضل هادية."
        },
        {
          "en": "New employees often came to her first because she listened carefully before she gave them an answer.",
          "ar": "الموظفين الجداد غالباً كانوا بييجوا لها الأول عشان كانت بتسمع بعناية قبل ما تديهم إجابة."
        },
        {
          "en": "By the end of the year, she felt ready for even bigger responsibilities in the future.",
          "ar": "على آخر السنة، حست إنها جاهزة لمسؤوليات أكبر حتى في المستقبل."
        },
        {
          "en": "She thanked Mr Adel for trusting her and promised to keep learning every month.",
          "ar": "شكرت أستاذ عادل على ثقته فيها ووعدت تكمل تتعلم كل شهر."
        },
        {
          "en": "Her story showed colleagues that quiet hard work is noticed, even when it takes time.",
          "ar": "حكايتها بينت للزملاء إن الشغل الجاد الهادي بيتلاحظ، حتى لو خد وقت."
        },
        {
          "en": "Mona smiled and thought that a promotion is not only more money; it is also trust, responsibility, and a chance to grow.",
          "ar": "منى ابتسمت وفكرت إن الترقية مش بس فلوس أكتر؛ دي كمان ثقة ومسؤولية وفرصة عشان تكبر."
        }
      ],
      "keyWords": [
        {
          "en": "promotion",
          "ar": "ترقية"
        },
        {
          "en": "salary",
          "ar": "مرتب"
        },
        {
          "en": "manager",
          "ar": "مدير"
        },
        {
          "en": "colleague",
          "ar": "زميل"
        },
        {
          "en": "responsibility",
          "ar": "مسؤولية"
        },
        {
          "en": "deadline",
          "ar": "موعد نهائي"
        },
        {
          "en": "invoice",
          "ar": "فاتورة"
        },
        {
          "en": "team leader",
          "ar": "قائد فريق"
        }
      ],
      "question": {
        "q": "Why was Hassan quiet at first?",
        "qAr": "ليه حسن كان ساكت في الأول؟",
        "options": [
          "He wanted the promotion himself",
          "He was ill",
          "He did not know Mona"
        ],
        "answer": 0
      }
    },
    {
      "id": "the-long-road-home",
      "number": 33,
      "level": "A2",
      "title": "The Long Road Home",
      "titleAr": "الطريق الطويل للبيت",
      "icon": "🛣️",
      "summaryAr": "عمر بيسافر بالعربية لبلده وبيقابل ناس ومواقف في الطريق الطويل.",
      "minutes": 8,
      "grammarIds": [
        "past-simple",
        "past-questions",
        "comparatives"
      ],
      "sentences": [
        {
          "en": "Omar lived in a big city for ten years, but his parents still lived in a small village near the river where he was born.",
          "ar": "عمر عاش في مدينة كبيرة عشر سنين، بس أهله لسه عايشين في قرية صغيرة جنب النهر اللي اتولد فيه."
        },
        {
          "en": "Every year he promised to visit them more often, but work, traffic, and money always made the journey difficult for him.",
          "ar": "كل سنة كان بيوعد يزورهم أكتر، بس الشغل والزحمة والفلوس دايماً خلت السفر صعب عليه."
        },
        {
          "en": "One spring, his mother called and said his father was ill and wanted to see all his children at home.",
          "ar": "في ربيع من السنين، مامته اتصلت وقالت إن باباه تعبان وعايز يشوف كل ولاده في البيت."
        },
        {
          "en": "Omar immediately asked his manager for three days off, packed a small bag, and checked his old car before the long drive.",
          "ar": "عمر على طول طلب من مديره تلات أيام إجازة، وحضر شنطة صغيرة، وشيك على عربيته القديمة قبل السفر الطويل."
        },
        {
          "en": "He left the city before sunrise because the roads were quieter and the air was cooler in the early morning.",
          "ar": "مشي من المدينة قبل الشروق عشان الطرق كانت أهدى والهوا كان أبرد في الصبح بدري."
        },
        {
          "en": "The city lights became smaller behind him, and soon he was driving between green fields, small houses, and tall palm trees.",
          "ar": "أنوار المدينة بقت أصغر وراه، وبعد شوية كان سايق بين حقول خضرا وبيوت صغيرة ونخل طويل."
        },
        {
          "en": "He stopped at a petrol station to buy coffee and asked the worker if the road ahead was clear and safe.",
          "ar": "وقف في بنزينة عشان يشتري قهوة وسأل العامل إذا كان الطريق قدام فاضي وآمن."
        },
        {
          "en": "The worker said there was road work near the next town, so the journey was going to take longer than usual.",
          "ar": "العامل قال إن في تصليحات في الطريق جنب البلد الجاية، فالسفر هياخد وقت أطول من العادي."
        },
        {
          "en": "Omar thanked him, bought sandwiches for later, and continued driving while listening to old songs on the radio.",
          "ar": "عمر شكره واشترى ساندويتشات لبعدين وكمل سواقة وهو بيسمع أغاني قديمة في الراديو."
        },
        {
          "en": "After two hours, he saw an elderly woman standing beside a broken bicycle with a heavy bag of vegetables on the ground.",
          "ar": "بعد ساعتين، شاف ست كبيرة واقفة جنب عجلة مكسورة وشنطة خضار تقيلة على الأرض."
        },
        {
          "en": "He stopped the car, asked where she was going, and offered to take her to the next village on his way.",
          "ar": "وقف العربية وسألها رايحة فين وعرض يوصلها للقرية الجاية في طريقه."
        },
        {
          "en": "She smiled and said her son usually helped her, but that day he was working in a factory far away.",
          "ar": "ابتسمت وقالت إن ابنها عادة بيساعدها، بس اليوم ده كان شغال في مصنع بعيد."
        },
        {
          "en": "During the short drive, she told Omar stories about her village, her grandchildren, and the price of tomatoes at the market.",
          "ar": "في المشوار القصير، حكت لعمر حكايات عن قريتها وأحفادها وسعر الطماطم في السوق."
        },
        {
          "en": "When they arrived, she gave him fresh bread and oranges and wished his father a quick and complete recovery.",
          "ar": "لما وصلوا، ادته عيش طازة وبرتقال وتمنت لباباه شفاء سريع وكامل."
        },
        {
          "en": "Omar continued, but near the town the traffic became slower because workers were repairing a bridge over a narrow canal.",
          "ar": "عمر كمل، بس جنب البلد الزحمة بقت أبطأ عشان العمال كانوا بيصلحوا كوبري فوق ترعة ضيقة."
        },
        {
          "en": "Cars waited in a long line under the hot sun, and drivers sounded their horns although nobody could move faster.",
          "ar": "العربيات استنت في طابور طويل تحت الشمس الحامية، والسواقين ضربوا كلاكسات مع إن محدش قدر يتحرك أسرع."
        },
        {
          "en": "He opened the window, drank some water, and thought about his childhood in the village with his brothers and sister.",
          "ar": "فتح الشباك وشرب شوية مية وفكر في طفولته في القرية مع إخواته وأخته."
        },
        {
          "en": "He remembered swimming in the river, riding bicycles to school, and eating his mother's food after a long day outside.",
          "ar": "افتكر العوم في النهر وركوب العجل للمدرسة وأكل أكل مامته بعد يوم طويل بره."
        },
        {
          "en": "Those memories were warmer and simpler than his busy adult life, with its meetings, bills, and crowded trains every morning.",
          "ar": "الذكريات دي كانت أدفى وأبسط من حياته المشغولة كراجل كبير، باجتماعاتها وفواتيرها وقطاراتها الزحمة كل صبح."
        },
        {
          "en": "At noon he stopped at a small restaurant where truck drivers were eating rice, grilled chicken, and salad at wooden tables.",
          "ar": "الضهر وقف في مطعم صغير سواقين النقل كانوا بياكلوا فيه رز وفراخ مشوية وسلطة على ترابيزات خشب."
        },
        {
          "en": "The owner asked Omar where he came from and whether he was travelling for work or to see his family.",
          "ar": "صاحب المطعم سأل عمر هو جاي منين وإذا كان مسافر شغل ولا عشان يشوف أهله."
        },
        {
          "en": "When Omar explained, the owner gave him extra soup for free and said family was more important than everything else.",
          "ar": "لما عمر شرح، صاحب المطعم اداله شوربة زيادة ببلاش وقال إن العيلة أهم من كل حاجة تانية."
        },
        {
          "en": "After lunch, dark clouds covered the sky and heavy rain began to fall on the road and the fields.",
          "ar": "بعد الغدا، سحاب غامق غطى السما ومطر تقيل بدأ ينزل على الطريق والحقول."
        },
        {
          "en": "Omar drove more slowly because the road was wet and he could not see the cars in front clearly.",
          "ar": "عمر ساق أبطأ عشان الطريق كان مبلول وماقدرش يشوف العربيات اللي قدامه بوضوح."
        },
        {
          "en": "For a while he thought about stopping at a hotel, but he wanted to reach his parents before night.",
          "ar": "لفترة فكر يقف في فندق، بس كان عايز يوصل لأهله قبل الليل."
        },
        {
          "en": "The rain stopped after an hour, and a bright rainbow appeared over the wet green fields beside the road.",
          "ar": "المطر وقف بعد ساعة، وقوس قزح منور ظهر فوق الحقول الخضرا المبلولة جنب الطريق."
        },
        {
          "en": "He called his mother and told her he was closer now, so she did not need to worry about him.",
          "ar": "اتصل بمامته وقال لها إنه بقى أقرب دلوقتي، فمش محتاجة تقلق عليه."
        },
        {
          "en": "She said his sister arrived earlier by train and his brother was going to come with his children in the evening.",
          "ar": "قالت إن أخته وصلت بدري بالقطر وإن أخوه هييجي مع ولاده بالليل."
        },
        {
          "en": "As the sun went down, Omar finally saw the familiar mosque, the old school, and the narrow street of his village.",
          "ar": "مع غروب الشمس، عمر أخيراً شاف الجامع المألوف والمدرسة القديمة والشارع الضيق بتاع قريته."
        },
        {
          "en": "Children were playing football near the houses, and neighbours waved when they recognised his car and his face.",
          "ar": "الأطفال كانوا بيلعبوا كورة جنب البيوت، والجيران شاوروا لما عرفوا عربيته ووشه."
        },
        {
          "en": "His mother opened the door before he knocked, hugged him tightly, and cried a little because she missed him so much.",
          "ar": "مامته فتحت الباب قبل ما يخبط، وحضنته جامد، وعيطت شوية عشان وحشها جداً."
        },
        {
          "en": "His father was sitting in bed, thinner and weaker than before, but his eyes became bright when Omar entered the room.",
          "ar": "باباه كان قاعد في السرير، أنحف وأضعف من قبل كده، بس عينيه نورت لما عمر دخل الأوضة."
        },
        {
          "en": "Omar held his father's hand and said he was sorry that he stayed away for such a long time.",
          "ar": "عمر مسك إيد باباه وقال إنه آسف إنه فضل بعيد كل الوقت الطويل ده."
        },
        {
          "en": "His father smiled and said a son is never far when he carries his family in his heart.",
          "ar": "باباه ابتسم وقال إن الابن عمره ما بيبقى بعيد لما بيحمل عيلته في قلبه."
        },
        {
          "en": "That evening the whole family ate together, laughed about old stories, and took photographs in front of the house.",
          "ar": "الليلة دي العيلة كلها أكلت مع بعض، وضحكت على حكايات قديمة، واتصورت قدام البيت."
        },
        {
          "en": "The road home was long and tiring, but Omar understood that some journeys are more important than arriving quickly.",
          "ar": "طريق البيت كان طويل ومتعب، بس عمر فهم إن في سفريات أهم من الوصول بسرعة."
        },
        {
          "en": "Before he returned to the city, he promised to visit every month and to call his parents every week.",
          "ar": "قبل ما يرجع المدينة، وعد يزور كل شهر ويتصل بأهله كل أسبوع."
        },
        {
          "en": "He also repaired the old bicycle in the yard so his father could see it clean and ready again.",
          "ar": "صلح كمان العجلة القديمة في الحوش عشان أبوه يقدر يشوفها نضيفة وجاهزة تاني."
        },
        {
          "en": "His mother cooked his favourite food and refused to let him help in the kitchen that day.",
          "ar": "مامته طبخت أكله المفضل ورفضت تخليه يساعد في المطبخ اليوم ده."
        },
        {
          "en": "In the evening, neighbours visited with fruit and asked about his life in the big city.",
          "ar": "بالليل، الجيران زاروا بفاكهة وسألوا عن حياته في المدينة الكبيرة."
        },
        {
          "en": "Omar realised he missed simple conversations where people had time to listen to each other fully.",
          "ar": "عمر أدرك إنه وحشته المحادثات البسيطة اللي الناس فيها عندها وقت تسمع بعض بالكامل."
        },
        {
          "en": "When he drove back, the road felt shorter because his heart was lighter than before.",
          "ar": "لما ساق راجع، الطريق حسه أقصر عشان قلبه كان أخف من قبل كده."
        },
        {
          "en": "He kept a photograph of the family dinner on his phone and looked at it often.",
          "ar": "احتفظ بصورة عشا العيلة على تليفونه وكان بيبص لها كتير."
        },
        {
          "en": "Distance, he learned, should never become an excuse for forgetting the people who raised you.",
          "ar": "البعد، اتعلم، عمره ما لازم يبقى عذر لنسيان الناس اللي ربوك."
        },
        {
          "en": "This time, he knew he was going to keep his promise because home was not just a place, but people.",
          "ar": "المرة دي، كان عارف إنه هيوفي بوعده عشان البيت مش بس مكان، لكنه ناس."
        }
      ],
      "keyWords": [
        {
          "en": "journey",
          "ar": "سفر"
        },
        {
          "en": "village",
          "ar": "قرية"
        },
        {
          "en": "traffic",
          "ar": "زحمة"
        },
        {
          "en": "bridge",
          "ar": "كوبري"
        },
        {
          "en": "elderly",
          "ar": "كبير في السن"
        },
        {
          "en": "recovery",
          "ar": "شفاء"
        },
        {
          "en": "rainbow",
          "ar": "قوس قزح"
        },
        {
          "en": "promise",
          "ar": "وعد"
        }
      ],
      "question": {
        "q": "Why did Omar travel to the village?",
        "qAr": "ليه عمر سافر القرية؟",
        "options": [
          "His father was ill",
          "He had a new job there",
          "He wanted a holiday"
        ],
        "answer": 0
      }
    },
    {
      "id": "saving-for-a-motorcycle",
      "number": 34,
      "level": "A2",
      "title": "Saving for a Motorcycle",
      "titleAr": "التحويش عشان موتوسيكل",
      "icon": "🏍️",
      "summaryAr": "ياسر بيحوش من مرتبه وشغل إضافي عشان يشتري موتوسيكل.",
      "minutes": 8,
      "grammarIds": [
        "going-to",
        "comparatives",
        "quantifiers"
      ],
      "sentences": [
        {
          "en": "Yasser was twenty-six years old and worked as a delivery driver for a pharmacy in a busy part of the city.",
          "ar": "ياسر كان عنده ستة وعشرين سنة واشتغل سواق توصيل لصيدلية في حتة زحمة في المدينة."
        },
        {
          "en": "He used the pharmacy's old bicycle for short trips, but longer journeys took too much time and made him very tired.",
          "ar": "كان بيستخدم عجلة الصيدلية القديمة للمشاوير القصيرة، بس المشاوير الأطول كانت بتاخد وقت كتير وتتعبه جداً."
        },
        {
          "en": "Every day he saw men on motorcycles moving quickly through traffic, and he dreamed of buying one for himself.",
          "ar": "كل يوم كان بيشوف رجالة على موتوسيكلات بيتحركوا بسرعة في الزحمة، وكان بيحلم يشتري واحد لنفسه."
        },
        {
          "en": "A good used motorcycle was expensive, however, and his monthly salary was not much more than his rent and food.",
          "ar": "بس الموتوسيكل المستعمل الكويس كان غالي، ومرتبه الشهري ماكانش أكتر بكتير من إيجاره وأكله."
        },
        {
          "en": "His friend Ahmed told him to stop dreaming and start saving a small amount of money every single week.",
          "ar": "صاحبه أحمد قال له يبطل يحلم ويبدأ يحوش مبلغ صغير من الفلوس كل أسبوع."
        },
        {
          "en": "Yasser opened a notebook and wrote his income, his rent, his food, his phone bill, and his transport costs.",
          "ar": "ياسر فتح نوتة وكتب دخله وإيجاره وأكله وفاتورة تليفونه وتكاليف مواصلاته."
        },
        {
          "en": "He was surprised because he spent a lot of money on coffee, snacks, and games with friends at the weekend.",
          "ar": "اتعجب عشان كان بيصرف فلوس كتير على القهوة والتسالي والألعاب مع صحابه في الويك إند."
        },
        {
          "en": "He decided to make coffee at home, cook more meals himself, and meet his friends in cheaper places.",
          "ar": "قرر يعمل القهوة في البيت، ويطبخ أكلات أكتر بنفسه، ويقابل صحابه في أماكن أرخص."
        },
        {
          "en": "He also asked the pharmacy manager for extra evening work when other drivers were ill or on holiday.",
          "ar": "كمان طلب من مدير الصيدلية شغل إضافي بالليل لما سواقين تانيين يكونوا تعبانين أو في إجازة."
        },
        {
          "en": "The manager agreed because Yasser was honest, careful with medicine, and always polite to customers at their doors.",
          "ar": "المدير وافق عشان ياسر كان أمين وحريص على الدوا ودايماً مؤدب مع العملاء على أبوابهم."
        },
        {
          "en": "Every Friday, Yasser put some money in an envelope and wrote the date and amount on the outside.",
          "ar": "كل جمعة، ياسر كان بيحط شوية فلوس في ظرف ويكتب التاريخ والمبلغ على بره."
        },
        {
          "en": "Some weeks he saved a lot, and some weeks he saved only a little because he had to help his mother.",
          "ar": "أسابيع كان بيحوش كتير، وأسابيع كان بيحوش قليل بس عشان كان لازم يساعد مامته."
        },
        {
          "en": "His mother needed medicine for her back, and Yasser never wanted her to wait or suffer in pain.",
          "ar": "مامته كانت محتاجة دوا لضهرها، وياسر عمره ما كان عايزها تستنى أو تتألم."
        },
        {
          "en": "When he felt tired of saving, he looked at photographs of motorcycles and reminded himself why he started.",
          "ar": "لما كان بيحس إنه تعب من التحويش، كان بيبص على صور الموتوسيكلات ويفكر نفسه هو بدأ ليه."
        },
        {
          "en": "Ahmed took him to a market where sellers offered many used motorcycles, some shiny and some very old.",
          "ar": "أحمد خده لسوق البايعين فيه عرضوا موتوسيكلات مستعملة كتير، بعضها بيلمع وبعضها قديم جداً."
        },
        {
          "en": "Yasser learned to check the engine, the tyres, the brakes, and the papers before he talked about the price.",
          "ar": "ياسر اتعلم يشيك على الموتور والكاوتش والفرامل والورق قبل ما يتكلم عن السعر."
        },
        {
          "en": "One seller offered a beautiful red motorcycle, but it was much more expensive than Yasser could afford at that time.",
          "ar": "بايع عرض موتوسيكل أحمر جميل، بس كان أغلى بكتير مما ياسر يقدر عليه وقتها."
        },
        {
          "en": "Another motorcycle was cheaper, but its engine made a strange noise and its owner did not have complete papers.",
          "ar": "موتوسيكل تاني كان أرخص، بس موتوره كان بيعمل صوت غريب وصاحبه ماكانش معاه ورق كامل."
        },
        {
          "en": "Yasser walked away, although it was difficult, because he did not want to waste the money he saved slowly.",
          "ar": "ياسر مشي، مع إن ده كان صعب، عشان ماكانش عايز يضيع الفلوس اللي حوشها ببطء."
        },
        {
          "en": "After four months, he had half the money, and he felt prouder than he expected at the beginning.",
          "ar": "بعد أربع شهور، كان معاه نص الفلوس، وحس بفخر أكتر مما توقع في البداية."
        },
        {
          "en": "He celebrated with a simple dinner at home instead of an expensive restaurant with his friends that night.",
          "ar": "احتفل بعشا بسيط في البيت بدل مطعم غالي مع صحابه الليلة دي."
        },
        {
          "en": "Then his phone broke, and he had to choose between a new phone and continuing to save for the motorcycle.",
          "ar": "وبعدين تليفونه اتكسر، وكان لازم يختار بين تليفون جديد وإنه يكمل تحويش للموتوسيكل."
        },
        {
          "en": "He bought a cheaper used phone because his dream was more important than having the newest model.",
          "ar": "اشترى تليفون مستعمل أرخص عشان حلمه كان أهم من إنه يبقى معاه أحدث موديل."
        },
        {
          "en": "In winter, delivery work increased because many people were ill and ordered medicine to their homes in the evening.",
          "ar": "في الشتا، شغل التوصيل زاد عشان ناس كتير كانت تعبانة وطلبت دوا لبيوتها بالليل."
        },
        {
          "en": "Yasser worked longer hours, wore a warm jacket, and saved more money than in the previous months.",
          "ar": "ياسر اشتغل ساعات أطول، ولبس جاكيت دافي، وحوش فلوس أكتر من الشهور اللي قبلها."
        },
        {
          "en": "Sometimes rain made the roads dangerous, so he rode his bicycle slowly and arrived home late and wet.",
          "ar": "ساعات المطر خلى الطرق خطيرة، فكان بيركب عجلته ببطء ويوصل البيت متأخر ومبلول."
        },
        {
          "en": "His mother made hot soup for him and said she was proud of his patience and hard work.",
          "ar": "مامته عملت له شوربة سخنة وقالت إنها فخورة بصبره وشغله الجاد."
        },
        {
          "en": "By spring, Yasser almost had enough money, so Ahmed helped him search online for a safe and honest seller.",
          "ar": "على الربيع، ياسر كان تقريباً معاه فلوس كفاية، فأحمد ساعده يدور أونلاين على بايع آمن وأمين."
        },
        {
          "en": "They found a blue motorcycle owned by a teacher who was moving abroad and needed to sell it quickly.",
          "ar": "لقوا موتوسيكل أزرق بتاع مدرس كان مسافر بره ومحتاج يبيعه بسرعة."
        },
        {
          "en": "The teacher kept all the service papers, changed the oil regularly, and never drove the motorcycle very fast.",
          "ar": "المدرس احتفظ بكل ورق الصيانة، وغير الزيت بانتظام، وعمره ما ساق الموتوسيكل بسرعة جداً."
        },
        {
          "en": "Yasser tested it on a quiet street and felt nervous and excited at the same time.",
          "ar": "ياسر جربه في شارع هادي وحس بقلق وحماس في نفس الوقت."
        },
        {
          "en": "The engine sounded smooth, the brakes were strong, and the price was lower than similar motorcycles at the market.",
          "ar": "الموتور صوته كان ناعم، والفرامل كانت قوية، والسعر كان أقل من موتوسيكلات شبهه في السوق."
        },
        {
          "en": "He paid the teacher, signed the papers, and bought a good helmet before he rode home.",
          "ar": "دفع للمدرس، ومضى الورق، واشترى خوذة كويسة قبل ما يركب ويرجع البيت."
        },
        {
          "en": "His mother waited at the door, smiled, and took a photograph of him sitting proudly on the motorcycle.",
          "ar": "مامته استنت على الباب، وابتسمت، وصورته وهو قاعد بفخر على الموتوسيكل."
        },
        {
          "en": "The next day, deliveries were faster and easier, and Yasser could accept more work from the pharmacy.",
          "ar": "تاني يوم، التوصيل بقى أسرع وأسهل، وياسر قدر يقبل شغل أكتر من الصيدلية."
        },
        {
          "en": "He still saved a little money every week for petrol, repairs, insurance, and his mother's medicine.",
          "ar": "لسه كان بيحوش شوية فلوس كل أسبوع للبنزين والتصليحات والتأمين ودوا مامته."
        },
        {
          "en": "Ahmed laughed and asked what he was going to save for next, a car or a bigger apartment.",
          "ar": "أحمد ضحك وسأله هيحوش لإيه بعد كده، عربية ولا شقة أكبر."
        },
        {
          "en": "Yasser said first he was going to enjoy the road, help his family, and keep learning how to save.",
          "ar": "ياسر قال الأول هيستمتع بالطريق، ويساعد عيلته، ويكمل يتعلم إزاي يحوش."
        },
        {
          "en": "He also joined a safety course because riding fast without training can be dangerous for everyone.",
          "ar": "انضم كمان لكورس سلامة عشان السواقة بسرعة من غير تدريب ممكن تبقى خطيرة على كل الناس."
        },
        {
          "en": "Ahmed taught him how to clean the chain and check the oil every two weeks.",
          "ar": "أحمد علمه إزاي ينضف الجنزير ويشيك على الزيت كل أسبوعين."
        },
        {
          "en": "Customers began to ask for Yasser by name because he arrived quickly and with a smile.",
          "ar": "العملاء بدأوا يطلبوا ياسر بالاسم عشان كان بيوصل بسرعة وبابتسامة."
        },
        {
          "en": "His income became a little higher, and he could help his mother more comfortably each month.",
          "ar": "دخله بقى أعلى شوية، وقدر يساعد مامته براحة أكتر كل شهر."
        },
        {
          "en": "He never forgot the envelope method and continued writing his weekly savings in his notebook.",
          "ar": "عمره ما نسي طريقة الظرف وكمل يكتب تحويشه الأسبوعي في نوتته."
        },
        {
          "en": "Small amounts, saved regularly, had changed his work and his confidence more than he expected.",
          "ar": "مبالغ صغيرة، اتحوشت بانتظام، غيرت شغله وثقته أكتر مما توقع."
        },
        {
          "en": "He rode carefully every day because his mother and his future depended on his safety.",
          "ar": "ساق بحذر كل يوم عشان مامته ومستقبله كانوا معتمدين على سلامته."
        },
        {
          "en": "Dreams, he told Ahmed, need a plan, patience, and small actions repeated every week.",
          "ar": "الأحلام، قال لأحمد، محتاجة خطة وصبر وأفعال صغيرة بتتكرر كل أسبوع."
        },
        {
          "en": "Without those things, a dream stays only a picture in your head.",
          "ar": "من غير الحاجات دي، الحلم بيفضل صورة بس في دماغك."
        },
        {
          "en": "The motorcycle was not new or expensive, but to Yasser it was proof that patience can turn dreams into reality.",
          "ar": "الموتوسيكل ماكانش جديد ولا غالي، بس بالنسبة لياسر كان دليل إن الصبر يقدر يحول الأحلام لحقيقة."
        }
      ],
      "keyWords": [
        {
          "en": "save",
          "ar": "يحوش"
        },
        {
          "en": "motorcycle",
          "ar": "موتوسيكل"
        },
        {
          "en": "salary",
          "ar": "مرتب"
        },
        {
          "en": "envelope",
          "ar": "ظرف"
        },
        {
          "en": "engine",
          "ar": "موتور"
        },
        {
          "en": "brakes",
          "ar": "فرامل"
        },
        {
          "en": "helmet",
          "ar": "خوذة"
        },
        {
          "en": "patience",
          "ar": "صبر"
        }
      ],
      "question": {
        "q": "How did Yasser save money?",
        "qAr": "ياسر حوش فلوس إزاي؟",
        "options": [
          "He spent less and worked extra hours",
          "He borrowed from a bank",
          "He sold his house"
        ],
        "answer": 0
      }
    },
    {
      "id": "the-old-photograph",
      "number": 35,
      "level": "A2",
      "title": "The Old Photograph",
      "titleAr": "الصورة القديمة",
      "icon": "📸",
      "summaryAr": "سارة بتلاقي صورة قديمة لجدتها وبتكتشف حكاية عيلتها.",
      "minutes": 8,
      "grammarIds": [
        "past-simple",
        "past-questions",
        "possessives"
      ],
      "sentences": [
        {
          "en": "Sara was helping her mother clean her grandmother's old house because the family was going to sell it in the summer.",
          "ar": "سارة كانت بتساعد مامتها تنضف بيت جدتها القديم عشان العيلة كانت هتبيعه في الصيف."
        },
        {
          "en": "The house was full of boxes, old clothes, kitchen things, and furniture that nobody used for many years.",
          "ar": "البيت كان مليان صناديق وهدوم قديمة وحاجات مطبخ وأثاث محدش استخدمه من سنين كتير."
        },
        {
          "en": "In a wooden drawer, Sara found a small metal box with letters, coins, and a black-and-white photograph inside it.",
          "ar": "في درج خشب، سارة لقت علبة معدن صغيرة فيها جوابات وعملات وصورة أبيض وأسود جواها."
        },
        {
          "en": "The photograph showed a young woman in a long dress standing beside a tall man near the sea.",
          "ar": "الصورة كانت مبينة ست صغيرة لابسة فستان طويل واقفة جنب راجل طويل جنب البحر."
        },
        {
          "en": "Sara recognised her grandmother's smile, but she did not know the man or the place in the photograph.",
          "ar": "سارة عرفت ابتسامة جدتها، بس ماعرفتش الراجل ولا المكان اللي في الصورة."
        },
        {
          "en": "On the back of the photograph, someone wrote a date and two names in beautiful blue handwriting.",
          "ar": "على ضهر الصورة، حد كتب تاريخ واسمين بخط أزرق جميل."
        },
        {
          "en": "She took the photograph to her mother and asked who the man was and when the picture was taken.",
          "ar": "خدت الصورة لمامتها وسألتها الراجل ده مين والصورة اتاخدت إمتى."
        },
        {
          "en": "Her mother looked at it for a long time and said she never saw that photograph before in her life.",
          "ar": "مامتها بصت لها وقت طويل وقالت إنها عمرها ما شافت الصورة دي قبل كده في حياتها."
        },
        {
          "en": "The man's name was not her grandfather's name, and that made Sara even more curious about the story.",
          "ar": "اسم الراجل ماكانش اسم جدها، وده خلى سارة فضولية أكتر عن الحكاية."
        },
        {
          "en": "That evening, Sara visited her grandmother in her small apartment and brought the photograph in her bag.",
          "ar": "الليلة دي، سارة زارت جدتها في شقتها الصغيرة وجابت الصورة في شنطتها."
        },
        {
          "en": "Her grandmother was making tea when Sara arrived, and the apartment smelled of mint and fresh bread.",
          "ar": "جدتها كانت بتعمل شاي لما سارة وصلت، والشقة كانت ريحتها نعناع وعيش طازة."
        },
        {
          "en": "When Sara showed her the photograph, the old woman's hands began to shake a little.",
          "ar": "لما سارة وريتها الصورة، إيدين الست الكبيرة بدأت ترتعش شوية."
        },
        {
          "en": "She sat down slowly and said, 'I thought this photograph was lost more than fifty years ago.'",
          "ar": "قعدت ببطء وقالت: «أنا افتكرت الصورة دي ضاعت من أكتر من خمسين سنة»."
        },
        {
          "en": "Then she told Sara that the man was called Kamal and he was her first love when she was young.",
          "ar": "وبعدين قالت لسارة إن الراجل كان اسمه كمال وإنه كان حبها الأول وهي صغيرة."
        },
        {
          "en": "They met at a bookshop where Kamal worked, and they talked about poetry, music, and their dreams for the future.",
          "ar": "اتقابلوا في مكتبة كمال كان شغال فيها، واتكلموا عن الشعر والمزيكا وأحلامهم للمستقبل."
        },
        {
          "en": "Every Friday they walked near the sea, drank tea in a small cafe, and planned to marry one day.",
          "ar": "كل جمعة كانوا بيمشوا جنب البحر، ويشربوا شاي في قهوة صغيرة، ويخططوا يتجوزوا في يوم من الأيام."
        },
        {
          "en": "But Kamal's family moved to another country for work, and in those days travel and phone calls were difficult and expensive.",
          "ar": "بس عيلة كمال نقلت لبلد تانية عشان الشغل، وفي الأيام دي السفر والمكالمات كانت صعبة وغالية."
        },
        {
          "en": "They wrote letters for a year, but the letters became fewer and finally stopped without a clear goodbye.",
          "ar": "كتبوا جوابات لبعض سنة، بس الجوابات بقت أقل وفي الآخر وقفت من غير وداع واضح."
        },
        {
          "en": "Sara's grandmother waited, cried, and then slowly built a new life with the man who became Sara's grandfather.",
          "ar": "جدة سارة استنت وعيطت وبعدين ببطء بنت حياة جديدة مع الراجل اللي بقى جد سارة."
        },
        {
          "en": "She said her marriage was happy and full of respect, children, work, and many good memories together.",
          "ar": "قالت إن جوازها كان سعيد ومليان احترام وأطفال وشغل وذكريات حلوة كتير مع بعض."
        },
        {
          "en": "But she never forgot Kamal completely, because first love is a part of a person's story forever.",
          "ar": "بس عمرها ما نسيت كمال خالص، عشان الحب الأول جزء من حكاية الإنسان للأبد."
        },
        {
          "en": "Sara asked if her grandfather knew about Kamal and the photograph in the metal box.",
          "ar": "سارة سألت إذا كان جدها يعرف عن كمال والصورة اللي في العلبة المعدن."
        },
        {
          "en": "Her grandmother smiled and said he knew, and he was kind enough not to be jealous of the past.",
          "ar": "جدتها ابتسمت وقالت إنه كان يعرف، وكان طيب كفاية إنه مايغيرش من الماضي."
        },
        {
          "en": "He even kept the box safe for her when they moved house many years after their wedding.",
          "ar": "هو حتى احتفظ بالعلبة بأمان عشانها لما نقلوا بيت بعد جوازهم بسنين كتير."
        },
        {
          "en": "Sara felt surprised and moved because she always thought old people had simple and quiet lives.",
          "ar": "سارة حست بالدهشة والتأثر عشان دايماً افتكرت إن الناس الكبار حياتهم بسيطة وهادية."
        },
        {
          "en": "Now she understood that her grandmother was once a young woman with dreams, fears, and difficult choices.",
          "ar": "دلوقتي فهمت إن جدتها كانت في يوم ست صغيرة عندها أحلام ومخاوف واختيارات صعبة."
        },
        {
          "en": "They drank tea together and looked at the other letters and small things from the metal box.",
          "ar": "شربوا شاي مع بعض وبصوا على الجوابات التانية والحاجات الصغيرة اللي من العلبة المعدن."
        },
        {
          "en": "One letter from Kamal said he hoped she would be happy, even if life took them to different places.",
          "ar": "جواب من كمال قال إنه بيتمنى تبقى سعيدة، حتى لو الحياة خدتهم لأماكن مختلفة."
        },
        {
          "en": "Her grandmother read the letter aloud, and her voice was calm, sad, and grateful at the same time.",
          "ar": "جدتها قرت الجواب بصوت عالي، وصوتها كان هادي وحزين وممتن في نفس الوقت."
        },
        {
          "en": "Sara asked permission to copy the photograph so the family could keep the story for future children.",
          "ar": "سارة طلبت إذن تنسخ الصورة عشان العيلة تقدر تحتفظ بالحكاية للأطفال في المستقبل."
        },
        {
          "en": "Her grandmother agreed but asked her to tell the story with kindness and respect for everyone in it.",
          "ar": "جدتها وافقت بس طلبت منها تحكي الحكاية بلطف واحترام لكل اللي فيها."
        },
        {
          "en": "A week later, Sara printed a clear copy and put it in a nice frame for her grandmother's wall.",
          "ar": "بعد أسبوع، سارة طبعت نسخة واضحة وحطتها في برواز حلو لحيطة جدتها."
        },
        {
          "en": "The old woman placed it beside photographs of her husband, children, and grandchildren in the living room.",
          "ar": "الست الكبيرة حطتها جنب صور جوزها وولادها وأحفادها في أوضة المعيشة."
        },
        {
          "en": "Visitors sometimes asked about the young couple by the sea, and she smiled before she answered them.",
          "ar": "الزوار ساعات كانوا بيسألوا عن الاتنين الصغيرين جنب البحر، وهي كانت بتبتسم قبل ما ترد عليهم."
        },
        {
          "en": "Sara began asking her grandmother more questions about her youth, her work, and the city in the old days.",
          "ar": "سارة بدأت تسأل جدتها أسئلة أكتر عن شبابها وشغلها والمدينة في الأيام القديمة."
        },
        {
          "en": "She wrote the answers in a notebook because she did not want these family stories to disappear.",
          "ar": "كتبت الإجابات في نوتة عشان ماكانتش عايزة حكايات العيلة دي تختفي."
        },
        {
          "en": "The old photograph taught Sara that every family has hidden chapters, and listening is a way of loving people.",
          "ar": "الصورة القديمة علمت سارة إن كل عيلة عندها فصول مخفية، وإن السمع طريقة لحب الناس."
        },
        {
          "en": "Sara also scanned the letters so the originals could stay safe in the metal box.",
          "ar": "سارة عملت كمان نسخ إلكترونية للجوابات عشان الأصل يقدر يفضل بأمان في العلبة المعدن."
        },
        {
          "en": "Her mother listened to the story and cried because she finally understood her own mother's youth.",
          "ar": "مامتها سمعت الحكاية وعيطت عشان أخيراً فهمت شباب مامتها."
        },
        {
          "en": "They decided to record the grandmother's voice telling stories for children who were not born yet.",
          "ar": "قرروا يسجلوا صوت الجدة وهي بتحكي حكايات لأطفال لسه ماتولدوش."
        },
        {
          "en": "Every Sunday, Sara brought cake and asked a new question about the past.",
          "ar": "كل حد، سارة كانت بتجيب كيك وتسأل سؤال جديد عن الماضي."
        },
        {
          "en": "She learned about old schools, cinemas, weddings, and neighbours whose names she never heard before.",
          "ar": "عرفت عن مدارس قديمة وسينمات وأفراح وجيران أسماؤهم عمرها ما سمعتها قبل كده."
        },
        {
          "en": "The notebook became thicker, and Sara felt closer to her family with every page.",
          "ar": "النوتة بقت أتخن، وسارة حست إنها أقرب لعيلتها مع كل صفحة."
        },
        {
          "en": "Her grandmother enjoyed the visits and sometimes dressed up as if she were young again.",
          "ar": "جدتها استمتعت بالزيارات وساعات لبست حلو كأنها صغيرة تاني."
        },
        {
          "en": "Love, Sara understood, can be quiet and loyal, but it can also be brave and unforgettable.",
          "ar": "الحب، سارة فهمت، ممكن يبقى هادي ومخلص، بس ممكن يبقى شجاع ومايتنسيش كمان."
        },
        {
          "en": "She promised her grandmother that the family's stories would not be forgotten after her.",
          "ar": "وعدت جدتها إن حكايات العيلة مش هتتنسى بعدها."
        },
        {
          "en": "Old photographs, she realised, are doors to lives we think we already know.",
          "ar": "الصور القديمة، أدركت، أبواب لحيوات إحنا فاكرين إننا عارفينها أصلاً."
        },
        {
          "en": "Behind every face there is love, loss, courage, and choices that shaped a family.",
          "ar": "ورا كل وش في حب وخسارة وشجاعة واختيارات شكلت عيلة."
        },
        {
          "en": "And she would always be grateful for one small photograph found in an old wooden drawer on a cleaning day.",
          "ar": "وهتفضل دايماً ممتنة لصورة صغيرة واحدة لقتها في درج خشب قديم في يوم تنضيف."
        },
        {
          "en": "When she looked at her grandmother now, she saw not only an old woman, but a whole life.",
          "ar": "لما بصت لجدتها دلوقتي، شافت مش بس ست كبيرة، لكن حياة كاملة."
        }
      ],
      "keyWords": [
        {
          "en": "photograph",
          "ar": "صورة"
        },
        {
          "en": "drawer",
          "ar": "درج"
        },
        {
          "en": "grandmother",
          "ar": "جدة"
        },
        {
          "en": "letter",
          "ar": "جواب"
        },
        {
          "en": "curious",
          "ar": "فضولي"
        },
        {
          "en": "memory",
          "ar": "ذكرى"
        },
        {
          "en": "frame",
          "ar": "برواز"
        },
        {
          "en": "respect",
          "ar": "احترام"
        }
      ],
      "question": {
        "q": "Who was the man in the photograph?",
        "qAr": "الراجل اللي في الصورة كان مين؟",
        "options": [
          "Her grandmother's first love",
          "Sara's father",
          "A famous singer"
        ],
        "answer": 0
      }
    },
    {
      "id": "a-difficult-customer",
      "number": 36,
      "level": "A2",
      "title": "A Difficult Customer",
      "titleAr": "عميل صعب",
      "icon": "🛍️",
      "summaryAr": "نور بتتعامل بهدوء مع عميل غضبان في المحل وبتحل المشكلة.",
      "minutes": 8,
      "grammarIds": [
        "past-simple",
        "can-could",
        "comparatives"
      ],
      "sentences": [
        {
          "en": "Nour worked in a clothes shop in a shopping centre, and she usually enjoyed helping customers choose shirts, dresses, and shoes.",
          "ar": "نور اشتغلت في محل هدوم في مول، وعادة كانت بتستمتع بمساعدة العملاء يختاروا قمصان وفساتين وجزم."
        },
        {
          "en": "Most customers were polite and patient, but some days were harder than others, especially during sales and holidays.",
          "ar": "أغلب العملاء كانوا مؤدبين وصبورين، بس أيام كانت أصعب من غيرها، خصوصاً وقت التخفيضات والإجازات."
        },
        {
          "en": "One Saturday afternoon, the shop was crowded, the music was loud, and the air conditioning was not working well.",
          "ar": "يوم سبت بعد الضهر، المحل كان زحمة، والمزيكا كانت عالية، والتكييف ماكانش شغال كويس."
        },
        {
          "en": "Nour was folding sweaters near the entrance when a man entered quickly and walked straight to the counter.",
          "ar": "نور كانت بتطبق بلوفرات جنب المدخل لما راجل دخل بسرعة ومشي على طول للكاونتر."
        },
        {
          "en": "He carried a blue jacket in a plastic bag and his face showed that he was very angry.",
          "ar": "كان شايل جاكيت أزرق في كيس بلاستيك ووشه كان مبين إنه غضبان جداً."
        },
        {
          "en": "He said he bought the jacket yesterday, but the zip broke the first time he wore it at home.",
          "ar": "قال إنه اشترى الجاكيت إمبارح، بس السوستة اتكسرت أول مرة لبسه في البيت."
        },
        {
          "en": "Nour apologised and asked if he had the receipt, so she could check the date and price.",
          "ar": "نور اعتذرت وسألت إذا كان معاه الإيصال، عشان تقدر تشيك على التاريخ والسعر."
        },
        {
          "en": "The man said he lost the receipt and asked why she did not simply give him his money back.",
          "ar": "الراجل قال إنه ضيع الإيصال وسأل ليه هي مابتديلوش فلوسه وخلاص."
        },
        {
          "en": "His voice became louder, and other customers stopped shopping and looked at them with curiosity and discomfort.",
          "ar": "صوته بقى أعلى، وعملاء تانيين وقفوا تسوق وبصوا لهم بفضول وعدم راحة."
        },
        {
          "en": "Nour felt her heart beat faster, but she took a deep breath and kept her voice calm and clear.",
          "ar": "نور حست قلبها بيدق أسرع، بس خدت نفس عميق وخلت صوتها هادي وواضح."
        },
        {
          "en": "She explained that the shop could repair the jacket, exchange it, or check the payment on the computer.",
          "ar": "شرحت إن المحل يقدر يصلح الجاكيت، أو يبدله، أو يشيك على الدفع على الكمبيوتر."
        },
        {
          "en": "The man said he did not want a repair because he needed the jacket for a trip tomorrow.",
          "ar": "الراجل قال إنه مش عايز تصليح عشان محتاج الجاكيت لسفر بكرة."
        },
        {
          "en": "He also said the shop sold bad quality clothes and he was going to tell all his friends.",
          "ar": "قال كمان إن المحل بيبيع هدوم جودتها وحشة وإنه هيقول لكل صحابه."
        },
        {
          "en": "Nour listened without interrupting, nodded, and repeated his problem to show that she understood his anger.",
          "ar": "نور سمعت من غير ما تقاطع، وهزت راسها، وكررت مشكلته عشان تبين إنها فاهمة غضبه."
        },
        {
          "en": "Then she asked for his card details from the payment, but not the secret number, to find the sale.",
          "ar": "وبعدين طلبت بيانات الكارت بتاعه من الدفع، بس مش الرقم السري، عشان تلاقي عملية البيع."
        },
        {
          "en": "At first he refused, but when she explained the reason politely, he gave her the last four numbers.",
          "ar": "في الأول رفض، بس لما شرحت السبب بأدب، اداها آخر أربع أرقام."
        },
        {
          "en": "Nour searched the computer and found the jacket, the price, and the exact time of the purchase yesterday.",
          "ar": "نور دورت على الكمبيوتر ولقت الجاكيت والسعر والوقت بالظبط بتاع الشراء إمبارح."
        },
        {
          "en": "She offered him a new jacket in the same size, or a different colour if he preferred it.",
          "ar": "عرضت عليه جاكيت جديد بنفس المقاس، أو لون مختلف لو فضله."
        },
        {
          "en": "The man tried the new jacket in front of the mirror and checked the zip several times carefully.",
          "ar": "الراجل جرب الجاكيت الجديد قدام المراية وشيك على السوستة كذا مرة بعناية."
        },
        {
          "en": "This zip worked smoothly, and the jacket looked better on him than the first one, according to his wife.",
          "ar": "السوستة دي اشتغلت بنعومة، والجاكيت شكله كان أحسن عليه من الأول، على كلام مراته."
        },
        {
          "en": "His wife arrived at that moment, smiled at Nour, and said her husband was stressed about their trip.",
          "ar": "مراته وصلت في اللحظة دي، وابتسمت لنور، وقالت إن جوزها متوتر بسبب سفرهم."
        },
        {
          "en": "The man became quieter and apologised for shouting, although he still looked a little embarrassed and tired.",
          "ar": "الراجل بقى أهدى واعتذر عن الزعيق، مع إنه لسه شكله مكسوف وتعبان شوية."
        },
        {
          "en": "Nour said she understood and wished them a safe and happy trip with their family.",
          "ar": "نور قالت إنها فاهمة وتمنت لهم سفر آمن وسعيد مع عيلتهم."
        },
        {
          "en": "She put the new jacket in a clean bag and added a small card with the shop's phone number.",
          "ar": "حطت الجاكيت الجديد في كيس نضيف وحطت كارت صغير برقم تليفون المحل."
        },
        {
          "en": "After they left, her colleague Salma said Nour handled the situation better than the manager usually did.",
          "ar": "بعد ما مشيوا، زميلتها سلمى قالت إن نور اتعاملت مع الموقف أحسن مما المدير عادة بيعمل."
        },
        {
          "en": "Nour laughed weakly and drank some water because her hands were still shaking a little.",
          "ar": "نور ضحكت بضعف وشربت شوية مية عشان إيديها لسه كانت بتترعش شوية."
        },
        {
          "en": "Later, the manager heard the story from another customer and thanked Nour in front of the team.",
          "ar": "بعدين، المدير سمع الحكاية من عميل تاني وشكر نور قدام الفريق."
        },
        {
          "en": "He said good service is not only selling clothes; it is solving problems with patience and respect.",
          "ar": "قال إن الخدمة الكويسة مش بس بيع هدوم؛ دي حل مشاكل بصبر واحترام."
        },
        {
          "en": "That evening, Nour told her sister about the difficult customer and how nervous she felt at first.",
          "ar": "الليلة دي، نور حكت لأختها عن العميل الصعب وقد إيه حست بقلق في الأول."
        },
        {
          "en": "Her sister asked how she stayed calm when the man was shouting in front of everyone.",
          "ar": "أختها سألتها إزاي فضلت هادية لما الراجل كان بيزعق قدام كل الناس."
        },
        {
          "en": "Nour said she remembered that angry people often have other problems that we cannot see.",
          "ar": "نور قالت إنها افتكرت إن الناس الغضبانة غالباً عندها مشاكل تانية إحنا مش شايفينها."
        },
        {
          "en": "She also knew shouting back would make the problem bigger and the shop less comfortable for everyone.",
          "ar": "كانت عارفة كمان إن الزعيق بالمقابل هيخلي المشكلة أكبر والمحل أقل راحة لكل الناس."
        },
        {
          "en": "A week later, the same man returned with his wife and bought a scarf as a gift.",
          "ar": "بعد أسبوع، نفس الراجل رجع مع مراته واشترى إيشارب كهدية."
        },
        {
          "en": "He smiled at Nour and said the jacket was perfect during their cold trip to the mountains.",
          "ar": "ابتسم لنور وقال إن الجاكيت كان مثالي في سفرهم البارد للجبال."
        },
        {
          "en": "Nour was surprised and happy because a difficult moment became a good memory for all of them.",
          "ar": "نور اتعجبت وفرحت عشان لحظة صعبة بقت ذكرى حلوة ليهم كلهم."
        },
        {
          "en": "From that day, she felt more confident at work and helped new employees learn how to listen first.",
          "ar": "من اليوم ده، حست بثقة أكتر في الشغل وساعدت الموظفين الجداد يتعلموا يسمعوا الأول."
        },
        {
          "en": "She wrote a short note for the team about listening, checking payments, and offering clear choices to customers.",
          "ar": "كتبت ملاحظة قصيرة للفريق عن السمع وتشييك الدفع وعرض اختيارات واضحة للعملاء."
        },
        {
          "en": "The manager used her note in training for new employees during the following month.",
          "ar": "المدير استخدم ملاحظتها في تدريب الموظفين الجداد خلال الشهر اللي بعده."
        },
        {
          "en": "Nour still felt nervous with angry customers, but she trusted herself more than before.",
          "ar": "نور لسه كانت بتحس بقلق مع العملاء الغضبانين، بس وثقت في نفسها أكتر من قبل كده."
        },
        {
          "en": "She learned to drink water, breathe slowly, and remember that the problem was not personal.",
          "ar": "اتعلمت تشرب مية وتتنفس ببطء وتفتكر إن المشكلة مش شخصية."
        },
        {
          "en": "Her colleague Salma began copying her calm style when customers complained about sizes or prices.",
          "ar": "زميلتها سلمى بدأت تقلد أسلوبها الهادي لما العملاء اشتكوا من المقاسات أو الأسعار."
        },
        {
          "en": "Together they made the shop a friendlier place, even on the busiest Saturday afternoons.",
          "ar": "مع بعض خلوا المحل مكان ودود أكتر، حتى في أزحم أيام السبت بعد الضهر."
        },
        {
          "en": "Nour's sister said she should become a trainer one day because she explained things clearly.",
          "ar": "أخت نور قالت إنها لازم تبقى مدربة في يوم من الأيام عشان بتشرح الحاجات بوضوح."
        },
        {
          "en": "Nour smiled at the idea and kept it in her mind for the future.",
          "ar": "نور ابتسمت للفكرة وخلتها في بالها للمستقبل."
        },
        {
          "en": "Good service, she believed, begins with respect for people on both sides of the counter.",
          "ar": "الخدمة الكويسة، هي آمنت، بتبدأ باحترام الناس على ناحيتين الكاونتر."
        },
        {
          "en": "That belief helped her enjoy her work again after many difficult and tiring days.",
          "ar": "الإيمان ده ساعدها تستمتع بشغلها تاني بعد أيام صعبة ومتعبة كتير."
        },
        {
          "en": "She went home that night feeling proud of her patience and her professional behaviour.",
          "ar": "رجعت البيت الليلة دي حاسة بفخر بصبرها وسلوكها المهني."
        },
        {
          "en": "Respect, she learned, can change an angry stranger into a grateful and loyal customer.",
          "ar": "الاحترام، اتعلمت، يقدر يغير غريب غضبان لعميل ممتن ومخلص."
        },
        {
          "en": "That lesson stayed with her in every job she did afterwards.",
          "ar": "الدرس ده فضل معاها في كل شغل عملته بعد كده."
        },
        {
          "en": "Calm listening, clear choices, and honest help can solve problems that shouting only makes worse for everyone involved.",
          "ar": "السمع الهادي والاختيارات الواضحة والمساعدة الأمينة يقدروا يحلوا مشاكل الزعيق بيخليها أسوأ بس لكل اللي فيها."
        },
        {
          "en": "She learned that calm words can be stronger than loud voices, even in a crowded shop.",
          "ar": "اتعلمت إن الكلمات الهادية ممكن تبقى أقوى من الأصوات العالية، حتى في محل زحمة."
        }
      ],
      "keyWords": [
        {
          "en": "customer",
          "ar": "عميل"
        },
        {
          "en": "receipt",
          "ar": "إيصال"
        },
        {
          "en": "zip",
          "ar": "سوستة"
        },
        {
          "en": "exchange",
          "ar": "يبدل"
        },
        {
          "en": "apologise",
          "ar": "يعتذر"
        },
        {
          "en": "crowded",
          "ar": "زحمة"
        },
        {
          "en": "calm",
          "ar": "هادي"
        },
        {
          "en": "quality",
          "ar": "جودة"
        }
      ],
      "question": {
        "q": "How did Nour solve the problem?",
        "qAr": "نور حلت المشكلة إزاي؟",
        "options": [
          "She found the sale and exchanged the jacket",
          "She called the police",
          "She closed the shop"
        ],
        "answer": 0
      }
    },
    {
      "id": "the-flooded-street",
      "number": 37,
      "level": "A2",
      "title": "The Flooded Street",
      "titleAr": "الشارع الغرقان",
      "icon": "🌧️",
      "summaryAr": "المطر بيغرق الشارع والجيران بيساعدوا بعض لحد ما المية تنزل.",
      "minutes": 8,
      "grammarIds": [
        "past-simple",
        "present-continuous",
        "comparatives"
      ],
      "sentences": [
        {
          "en": "Rain fell heavily all night in the neighbourhood, and by morning the street outside Hana's building looked like a small river.",
          "ar": "المطر نزل تقيل طول الليل في الحي، وعلى الصبح الشارع بره عمارة هنا بقى شكله زي نهر صغير."
        },
        {
          "en": "Hana looked from her balcony and saw cars moving slowly through brown water that covered their wheels.",
          "ar": "هنا بصت من البلكونة وشافت عربيات بتتحرك ببطء في مية بني مغطية عجلاتها."
        },
        {
          "en": "Shop owners were putting sandbags in front of their doors to stop the water from entering their shops.",
          "ar": "أصحاب المحلات كانوا بيحطوا أكياس رمل قدام أبوابهم عشان يمنعوا المية تدخل محلاتهم."
        },
        {
          "en": "Children stood at windows and laughed, but adults looked worried because they had to go to work and school.",
          "ar": "الأطفال وقفوا عند الشبابيك وضحكوا، بس الكبار شكلهم كان قلقان عشان لازم يروحوا الشغل والمدرسة."
        },
        {
          "en": "Hana worked at a clinic and her shift was starting at nine, so she could not simply stay at home.",
          "ar": "هنا اشتغلت في عيادة وشيفتها كان بيبدأ الساعة تسعة، فماقدرتش تقعد في البيت وخلاص."
        },
        {
          "en": "She put on old shoes, rolled up her trousers, and took an umbrella and a plastic bag for her phone.",
          "ar": "لبست جزمة قديمة، وشمرت بنطلونها، وخدت شمسية وكيس بلاستيك لتليفونها."
        },
        {
          "en": "Downstairs, the entrance of the building was already wet, and the guard was sweeping water towards the street.",
          "ar": "تحت، مدخل العمارة كان مبلول أصلاً، والبواب كان بيكنس المية ناحية الشارع."
        },
        {
          "en": "He warned her that the corner near the bakery was deeper than the rest of the street.",
          "ar": "حذرها إن الناصية جنب المخبز أعمق من باقي الشارع."
        },
        {
          "en": "Hana walked carefully along the pavement, holding the wall, while buses splashed dirty water beside her.",
          "ar": "هنا مشيت بحذر على الرصيف، ماسكة الحيطة، والأتوبيسات كانت بتطرطش مية وسخة جنبها."
        },
        {
          "en": "An old woman with shopping bags stood at the corner, afraid to cross the flooded road alone.",
          "ar": "ست كبيرة معاها أكياس تسوق وقفت على الناصية، خايفة تعدي الطريق الغرقان لوحدها."
        },
        {
          "en": "Hana took one of her bags, held her arm, and they crossed slowly together through the cold water.",
          "ar": "هنا خدت كيس من أكياسها، ومسكت دراعها، وعدوا ببطء مع بعض في المية الباردة."
        },
        {
          "en": "The woman thanked her and said young people today were kinder than many people believed.",
          "ar": "الست شكرتها وقالت إن الشباب النهاردة أطيب مما ناس كتير بتفتكر."
        },
        {
          "en": "At the bus stop, many people were waiting, but no buses came because the main road was closed.",
          "ar": "عند محطة الأتوبيس، ناس كتير كانت مستنية، بس مفيش أتوبيسات جت عشان الطريق الرئيسي كان مقفول."
        },
        {
          "en": "A man said a tree fell across the road and workers were cutting it into pieces.",
          "ar": "راجل قال إن شجرة وقعت على الطريق والعمال كانوا بيقطعوها حتت."
        },
        {
          "en": "Hana called the clinic and explained that she was going to be late because of the flood.",
          "ar": "هنا اتصلت بالعيادة وشرحت إنها هتتأخر بسبب الفيضان."
        },
        {
          "en": "Her manager understood and said several nurses and patients had the same problem that morning.",
          "ar": "مديرها فهم وقال إن ممرضات ومرضى كتير عندهم نفس المشكلة الصبح ده."
        },
        {
          "en": "She decided to walk to the metro station, although it was farther than the bus stop.",
          "ar": "قررت تمشي لمحطة المترو، مع إنها كانت أبعد من محطة الأتوبيس."
        },
        {
          "en": "On the way, she saw neighbours helping a driver push his car out of deep water.",
          "ar": "في الطريق، شافت جيران بيساعدوا سواق يزق عربيته بره المية العميقة."
        },
        {
          "en": "The driver was wet and embarrassed, but everyone laughed when the car finally started again.",
          "ar": "السواق كان مبلول ومكسوف، بس كل الناس ضحكت لما العربية أخيراً دارت تاني."
        },
        {
          "en": "A bakery owner gave free bread to workers who were cleaning the drains in the street.",
          "ar": "صاحب مخبز ادى عيش ببلاش للعمال اللي كانوا بينضفوا البالوعات في الشارع."
        },
        {
          "en": "The drains were blocked with plastic bags, leaves, and rubbish that people threw on the ground.",
          "ar": "البالوعات كانت مسدودة بأكياس بلاستيك وورق شجر وزبالة الناس رمتها على الأرض."
        },
        {
          "en": "Hana thought the flood was worse because the street was dirty and nobody cleaned it regularly.",
          "ar": "هنا فكرت إن الفيضان كان أسوأ عشان الشارع كان وسخ ومحدش بينضفه بانتظام."
        },
        {
          "en": "At the metro, her shoes were completely wet and her trousers were dirty up to her knees.",
          "ar": "عند المترو، جزمتها كانت مبلولة خالص وبنطلونها كان وسخ لحد ركبها."
        },
        {
          "en": "She bought socks from a small shop near the station and changed them quickly in a corner.",
          "ar": "اشترت شرابات من محل صغير جنب المحطة وغيرتهم بسرعة في ركن."
        },
        {
          "en": "The train was crowded and slower than usual, but at least it was dry and warm inside.",
          "ar": "القطر كان زحمة وأبطأ من العادي، بس على الأقل كان ناشف ودافي من جوه."
        },
        {
          "en": "When she arrived at the clinic, patients were waiting and the waiting room smelled of wet coats.",
          "ar": "لما وصلت العيادة، المرضى كانوا مستنيين وأوضة الانتظار ريحتها بالطوهات مبلولة."
        },
        {
          "en": "She worked all day helping people with colds, small injuries, and worries about their flooded homes.",
          "ar": "اشتغلت طول اليوم تساعد ناس عندهم برد وإصابات صغيرة وقلق على بيوتهم الغرقانة."
        },
        {
          "en": "In the afternoon, the rain stopped and weak sunlight appeared between the grey clouds.",
          "ar": "بعد الضهر، المطر وقف وشمس ضعيفة ظهرت بين السحاب الرمادي."
        },
        {
          "en": "On her way home, the water in her street was lower, and workers were washing mud from the pavement.",
          "ar": "وهي راجعة البيت، المية في شارعها كانت أقل، والعمال كانوا بيغسلوا الطين من الرصيف."
        },
        {
          "en": "Shop owners opened their doors again and checked if the water damaged their goods.",
          "ar": "أصحاب المحلات فتحوا أبوابهم تاني وشيكوا إذا كانت المية بوظت بضاعتهم."
        },
        {
          "en": "The bakery lost some flour, but the owner said it could have been much worse.",
          "ar": "المخبز خسر شوية دقيق، بس صاحبه قال إن الموضوع كان ممكن يبقى أسوأ بكتير."
        },
        {
          "en": "Neighbours brought brooms and buckets and cleaned the entrance of Hana's building together.",
          "ar": "الجيران جابوا مقشات وجرادل ونضفوا مدخل عمارة هنا مع بعض."
        },
        {
          "en": "Someone made tea for everyone, and children helped by carrying small bags of rubbish.",
          "ar": "حد عمل شاي لكل الناس، والأطفال ساعدوا بشيل أكياس زبالة صغيرة."
        },
        {
          "en": "Hana felt tired but proud because the street became friendlier after a difficult day.",
          "ar": "هنا حست بالتعب بس بالفخر عشان الشارع بقى ودود أكتر بعد يوم صعب."
        },
        {
          "en": "That night, she wrote in her notebook that cities need clean drains and kind neighbours.",
          "ar": "الليلة دي، كتبت في نوتتها إن المدن محتاجة بالوعات نضيفة وجيران طيبين."
        },
        {
          "en": "The next week, residents met and agreed to clean the street together every month.",
          "ar": "الأسبوع اللي بعده، السكان اتقابلوا واتفقوا ينضفوا الشارع مع بعض كل شهر."
        },
        {
          "en": "They also asked the local council to repair the broken drains before the next winter rain.",
          "ar": "طلبوا كمان من المجلس المحلي يصلح البالوعات المكسورة قبل مطر الشتا الجاي."
        },
        {
          "en": "Hana bought stronger shoes and kept a spare pair of socks in her work bag.",
          "ar": "هنا اشترت جزمة أقوى وخلت جوز شرابات احتياطي في شنطة شغلها."
        },
        {
          "en": "She also talked to neighbours about not throwing plastic bags and bottles in the street.",
          "ar": "اتكلمت كمان مع الجيران عن عدم رمي الأكياس البلاستيك والإزايز في الشارع."
        },
        {
          "en": "Some people agreed immediately, while others needed time to change their old habits.",
          "ar": "ناس وافقت على طول، وناس تانية احتاجت وقت تغير عاداتها القديمة."
        },
        {
          "en": "Children made colourful posters asking everyone to keep the street clean and safe.",
          "ar": "الأطفال عملوا بوسترات ملونة بتطلب من كل الناس تخلي الشارع نضيف وآمن."
        },
        {
          "en": "The posters were placed near the bakery, the school, and the entrance of each building.",
          "ar": "البوسترات اتحطت جنب المخبز والمدرسة ومدخل كل عمارة."
        },
        {
          "en": "When it rained again in winter, the water moved faster through the cleaned drains.",
          "ar": "لما مطرت تاني في الشتا، المية اتحركت أسرع في البالوعات النضيفة."
        },
        {
          "en": "The street still got wet, but it did not become a river like before.",
          "ar": "الشارع لسه اتبل، بس مابقاش نهر زي قبل كده."
        },
        {
          "en": "Neighbours felt proud because their small actions made a real difference for everyone.",
          "ar": "الجيران حسوا بالفخر عشان أفعالهم الصغيرة عملت فرق حقيقي لكل الناس."
        },
        {
          "en": "Hana arrived at work on time that day and smiled at the memory.",
          "ar": "هنا وصلت الشغل في معادها اليوم ده وابتسمت للذكرى."
        },
        {
          "en": "She understood that caring for a street is also caring for the people in it.",
          "ar": "فهمت إن الاهتمام بشارع هو كمان اهتمام بالناس اللي فيه."
        },
        {
          "en": "A clean neighbourhood, she thought, begins with one person who decides to help.",
          "ar": "حي نضيف، هي فكرت، بيبدأ بشخص واحد يقرر يساعد."
        },
        {
          "en": "The flooded street became a story neighbours told new residents every winter.",
          "ar": "الشارع الغرقان بقى حكاية الجيران بيحكوها للسكان الجداد كل شتا."
        },
        {
          "en": "It reminded everyone that preparation and kindness matter when weather becomes difficult.",
          "ar": "فكرت كل الناس إن الاستعداد والطيبة مهمين لما الطقس يبقى صعب."
        },
        {
          "en": "Hana smiled whenever she crossed that corner on dry, sunny mornings.",
          "ar": "هنا ابتسمت كل ما عدت الناصية دي في صباحات ناشفة ومشمسة."
        },
        {
          "en": "She never forgot the old woman, the workers, or the shared tea.",
          "ar": "عمرها ما نسيت الست الكبيرة ولا العمال ولا الشاي المشترك."
        },
        {
          "en": "Cities are built of streets and buildings, but they are held together by neighbours who help each other in difficult weather and ordinary days alike.",
          "ar": "المدن بتتبني من شوارع ومباني، بس بتتماسك بجيران بيساعدوا بعض في الطقس الصعب والأيام العادية على حد سواء."
        },
        {
          "en": "Hana kept her old shoes near the door, ready for another rainy day in the city.",
          "ar": "هنا خلت جزمتها القديمة جنب الباب، جاهزة ليوم مطر تاني في المدينة."
        }
      ],
      "keyWords": [
        {
          "en": "flood",
          "ar": "فيضان"
        },
        {
          "en": "drain",
          "ar": "بالوعة"
        },
        {
          "en": "pavement",
          "ar": "رصيف"
        },
        {
          "en": "sandbag",
          "ar": "كيس رمل"
        },
        {
          "en": "mud",
          "ar": "طين"
        },
        {
          "en": "umbrella",
          "ar": "شمسية"
        },
        {
          "en": "neighbour",
          "ar": "جار"
        },
        {
          "en": "blocked",
          "ar": "مسدود"
        }
      ],
      "question": {
        "q": "Why was the flooding worse?",
        "qAr": "ليه الفيضان كان أسوأ؟",
        "options": [
          "The drains were blocked with rubbish",
          "There was no rain",
          "The street was new"
        ],
        "answer": 0
      }
    },
    {
      "id": "my-fathers-workshop",
      "number": 38,
      "level": "A2",
      "title": "My Father's Workshop",
      "titleAr": "ورشة أبويا",
      "icon": "🔨",
      "summaryAr": "طارق بيرجع ورشة أبوه النجار وبيتعلم قيمة الشغل بالإيد.",
      "minutes": 8,
      "grammarIds": [
        "past-simple",
        "possessives",
        "comparatives"
      ],
      "sentences": [
        {
          "en": "Tarek grew up above his father's carpentry workshop, in a small apartment that always smelled of wood and coffee.",
          "ar": "طارق كبر فوق ورشة النجارة بتاعة أبوه، في شقة صغيرة دايماً ريحتها خشب وقهوة."
        },
        {
          "en": "As a child, he loved watching his father turn rough pieces of wood into tables, chairs, and doors.",
          "ar": "وهو طفل، كان بيحب يتفرج على أبوه وهو بيحول حتت خشب خشنة لترابيزات وكراسي وأبواب."
        },
        {
          "en": "His father's hands were strong and careful, and he measured everything twice before he cut it once.",
          "ar": "إيدين أبوه كانت قوية وحريصة، وكان بيقيس كل حاجة مرتين قبل ما يقطعها مرة واحدة."
        },
        {
          "en": "Customers came from all over the neighbourhood because his work was better and cheaper than factory furniture.",
          "ar": "العملاء كانوا بييجوا من كل الحي عشان شغله كان أحسن وأرخص من أثاث المصانع."
        },
        {
          "en": "When Tarek became a teenager, however, he felt embarrassed by the workshop and wanted a modern office job.",
          "ar": "لما طارق بقى مراهق، مع كده، حس بالإحراج من الورشة وكان عايز شغل مكتب حديث."
        },
        {
          "en": "He studied computers at university, moved to another city, and visited his parents only on holidays.",
          "ar": "درس كمبيوتر في الجامعة، ونقل لمدينة تانية، وكان بيزور أهله في الإجازات بس."
        },
        {
          "en": "His father never complained, but Tarek knew he was disappointed that his son did not learn carpentry.",
          "ar": "أبوه عمره ما اشتكى، بس طارق كان عارف إنه محبط إن ابنه ماتعلمش النجارة."
        },
        {
          "en": "Years passed, Tarek got a good job, married, and had a daughter who loved drawing and building things.",
          "ar": "السنين عدت، طارق خد شغل كويس، واتجوز، وبقى عنده بنت بتحب الرسم وبناء الحاجات."
        },
        {
          "en": "One winter, his father fell ill and could not work in the workshop for several weeks.",
          "ar": "في شتا من السنين، أبوه تعب وماقدرش يشتغل في الورشة كذا أسبوع."
        },
        {
          "en": "Tarek returned home to help his mother and to finish some orders that customers were waiting for.",
          "ar": "طارق رجع البيت عشان يساعد مامته ويخلص طلبات العملاء كانوا مستنيينها."
        },
        {
          "en": "He opened the workshop door and the familiar smell of wood brought back many childhood memories immediately.",
          "ar": "فتح باب الورشة وريحة الخشب المألوفة رجعت له ذكريات طفولة كتير على طول."
        },
        {
          "en": "Tools hung on the wall in the same places, and his father's notebook lay open on the bench.",
          "ar": "العدة كانت متعلقة على الحيطة في نفس الأماكن، ونوتة أبوه كانت مفتوحة على الترابيزة."
        },
        {
          "en": "In the notebook, his father wrote customers' names, measurements, prices, and small notes about their families.",
          "ar": "في النوتة، أبوه كتب أسماء العملاء والمقاسات والأسعار وملاحظات صغيرة عن عائلاتهم."
        },
        {
          "en": "Tarek realised the workshop was not only a business; it was a place where people trusted his father.",
          "ar": "طارق أدرك إن الورشة ماكانتش بس بيزنس؛ دي كانت مكان الناس بتثق فيه في أبوه."
        },
        {
          "en": "His first job was repairing a broken chair for an elderly neighbour who lived alone upstairs.",
          "ar": "أول شغلانة له كانت تصليح كرسي مكسور لجارة كبيرة عايشة لوحدها فوق."
        },
        {
          "en": "He worked slowly, made mistakes, and had to start one part again because he cut it too short.",
          "ar": "اشتغل ببطء، وعمل غلطات، وكان لازم يبدأ جزء من جديد عشان قطعه قصير زيادة."
        },
        {
          "en": "His father watched from a chair near the door and gave advice without taking the tools from him.",
          "ar": "أبوه اتفرج من كرسي جنب الباب وادى نصايح من غير ما ياخد العدة منه."
        },
        {
          "en": "He said patience was more important than speed, and good wood needed respect and time.",
          "ar": "قال إن الصبر أهم من السرعة، وإن الخشب الكويس محتاج احترام ووقت."
        },
        {
          "en": "When the chair was finished, the neighbour sat on it, smiled, and paid Tarek with thanks and oranges.",
          "ar": "لما الكرسي خلص، الجارة قعدت عليه، وابتسمت، ودفعت لطارق مع الشكر والبرتقال."
        },
        {
          "en": "Tarek felt a quiet pride that was different from finishing a report on a computer screen.",
          "ar": "طارق حس بفخر هادي مختلف عن إنه يخلص تقرير على شاشة كمبيوتر."
        },
        {
          "en": "Over the next days, he repaired a table, made shelves for a young couple, and fixed a door.",
          "ar": "في الأيام اللي بعدها، صلح ترابيزة، وعمل أرفف لاتنين صغيرين متجوزين، وصلح باب."
        },
        {
          "en": "His hands hurt at first, and his back was tired, but he slept deeply every night.",
          "ar": "إيديه وجعته في الأول، وضهره كان تعبان، بس كان بينام بعمق كل ليلة."
        },
        {
          "en": "His daughter visited at the weekend and asked if she could make a small wooden box.",
          "ar": "بنته زارت في الويك إند وسألت إذا كانت تقدر تعمل علبة خشب صغيرة."
        },
        {
          "en": "Tarek and his father taught her together, one holding the wood and the other explaining each step.",
          "ar": "طارق وأبوه علموها مع بعض، واحد ماسك الخشب والتاني بيشرح كل خطوة."
        },
        {
          "en": "She painted the box blue and put her pencils and favourite stones inside it proudly.",
          "ar": "دهنت العلبة أزرق وحطت أقلامها وحجارتها المفضلة جواها بفخر."
        },
        {
          "en": "Watching them, Tarek understood that skills and stories pass from one generation to another through time together.",
          "ar": "وهو بيتفرج عليهم، طارق فهم إن المهارات والحكايات بتعدي من جيل لجيل من خلال الوقت مع بعض."
        },
        {
          "en": "His father became stronger and returned to work, but he moved more slowly than before.",
          "ar": "أبوه بقى أقوى ورجع الشغل، بس كان بيتحرك أبطأ من قبل كده."
        },
        {
          "en": "Tarek helped him organise the workshop, label the tools, and put heavy wood in safer places.",
          "ar": "طارق ساعده ينظم الورشة، ويحط علامات على العدة، ويحط الخشب التقيل في أماكن أكثر أماناً."
        },
        {
          "en": "He also created a simple page online so new customers could see photographs of his father's work.",
          "ar": "عمل كمان صفحة بسيطة أونلاين عشان عملاء جداد يقدروا يشوفوا صور شغل أبوه."
        },
        {
          "en": "Soon younger customers ordered handmade shelves and desks because they wanted furniture that lasted longer.",
          "ar": "بعد شوية عملاء أصغر طلبوا أرفف ومكاتب معمولة بالإيد عشان كانوا عايزين أثاث يعيش أطول."
        },
        {
          "en": "Tarek did not leave his office job, but he came to the workshop every Saturday to help.",
          "ar": "طارق ماسابش شغل المكتب، بس كان بييجي الورشة كل سبت عشان يساعد."
        },
        {
          "en": "He learned to make a simple stool, then a bookcase, and finally a table for his own home.",
          "ar": "اتعلم يعمل كرسي صغير بسيط، وبعدين مكتبة، وفي الآخر ترابيزة لبيته."
        },
        {
          "en": "His wife said the table was not perfect, but it was warmer than anything from a shop.",
          "ar": "مراته قالت إن الترابيزة مش مثالية، بس أدفى من أي حاجة من محل."
        },
        {
          "en": "His father laughed and said perfect furniture has no story, but handmade furniture remembers its maker.",
          "ar": "أبوه ضحك وقال إن الأثاث المثالي مالهوش حكاية، بس الأثاث المعمول بالإيد بيفتكر اللي عمله."
        },
        {
          "en": "Tarek no longer felt embarrassed by the workshop; he felt grateful for everything it taught him.",
          "ar": "طارق مابقاش يحس بالإحراج من الورشة؛ حس بالامتنان لكل حاجة علمتها له."
        },
        {
          "en": "He understood that modern work and traditional skills can live together in one person's life.",
          "ar": "فهم إن الشغل الحديث والمهارات التقليدية يقدروا يعيشوا مع بعض في حياة شخص واحد."
        },
        {
          "en": "One day, he hoped his daughter would remember the smell of wood and her grandfather's patient hands.",
          "ar": "في يوم من الأيام، كان بيتمنى بنته تفتكر ريحة الخشب وإيدين جدها الصبورة."
        },
        {
          "en": "He photographed old tools and wrote their names so his daughter could learn them later.",
          "ar": "صور العدة القديمة وكتب أسماءها عشان بنته تقدر تتعلمها بعدين."
        },
        {
          "en": "His father enjoyed teaching again and felt useful and respected by younger customers.",
          "ar": "أبوه استمتع بالتعليم تاني وحس إنه مفيد ومحترم من العملاء الأصغر."
        },
        {
          "en": "They repaired a bench for the street where elderly neighbours could rest in the shade.",
          "ar": "صلحوا دكة للشارع الجيران الكبار يقدروا يرتاحوا عليها في الضل."
        },
        {
          "en": "People thanked them and brought tea while they worked outside the workshop door.",
          "ar": "الناس شكرتهم وجابت شاي وهم شغالين بره باب الورشة."
        },
        {
          "en": "Tarek realised a workshop can serve a neighbourhood in ways money cannot measure.",
          "ar": "طارق أدرك إن ورشة تقدر تخدم حي بطرق الفلوس ماتقدرش تقيسها."
        },
        {
          "en": "He began keeping Saturdays free, even when office work tried to fill his weekend.",
          "ar": "بدأ يخلي أيام السبت فاضية، حتى لما شغل المكتب حاول يملى الويك إند بتاعه."
        },
        {
          "en": "His daughter asked for more wood and colours for her next small project.",
          "ar": "بنته طلبت خشب وألوان أكتر لمشروعها الصغير الجاي."
        },
        {
          "en": "His father promised to teach her how to make a bird house in spring.",
          "ar": "أبوه وعد يعلمها إزاي تعمل بيت عصافير في الربيع."
        },
        {
          "en": "Three generations laughed together in the workshop, surrounded by wood, tools, and warm light.",
          "ar": "تلات أجيال ضحكوا مع بعض في الورشة، حواليهم خشب وعدة ونور دافي."
        },
        {
          "en": "Tarek knew those moments were more valuable than any promotion or salary increase.",
          "ar": "طارق عرف إن اللحظات دي أغلى من أي ترقية أو زيادة مرتب."
        },
        {
          "en": "He kept his father's notebook safe and added his own notes beside the old ones.",
          "ar": "احتفظ بنوتة أبوه بأمان وضافت ملاحظاته الخاصة جنب القديمة."
        },
        {
          "en": "Each order now carried two generations of care, skill, and honest work.",
          "ar": "كل طلب دلوقتي شال جيلين من الاهتمام والمهارة والشغل الأمين."
        },
        {
          "en": "The sound of tools in the morning became music to his ears.",
          "ar": "صوت العدة الصبح بقى مزيكا لودانه."
        },
        {
          "en": "He finally felt at home in both his worlds.",
          "ar": "أخيراً حس إنه في بيته في عالمه الاتنين."
        },
        {
          "en": "His father's workshop taught him that honest work with your hands can build furniture, trust, family memories, and a life you are proud to remember.",
          "ar": "ورشة أبوه علمته إن الشغل الأمين بإيديك يقدر يبني أثاث وثقة وذكريات عيلة وحياة تفتخر تفتكرها."
        },
        {
          "en": "That lesson stayed with him every Saturday morning.",
          "ar": "الدرس ده فضل معاه كل يوم سبت الصبح."
        },
        {
          "en": "The workshop remained small and old, but to Tarek it became the heart of his family.",
          "ar": "الورشة فضلت صغيرة وقديمة، بس بالنسبة لطارق بقت قلب عيلته."
        }
      ],
      "keyWords": [
        {
          "en": "workshop",
          "ar": "ورشة"
        },
        {
          "en": "carpentry",
          "ar": "نجارة"
        },
        {
          "en": "wood",
          "ar": "خشب"
        },
        {
          "en": "tools",
          "ar": "عدة"
        },
        {
          "en": "measure",
          "ar": "يقيس"
        },
        {
          "en": "furniture",
          "ar": "أثاث"
        },
        {
          "en": "handmade",
          "ar": "معمول بالإيد"
        },
        {
          "en": "generation",
          "ar": "جيل"
        }
      ],
      "question": {
        "q": "Why did Tarek return home?",
        "qAr": "ليه طارق رجع البيت؟",
        "options": [
          "His father was ill",
          "He lost his job",
          "He wanted to sell the workshop"
        ],
        "answer": 0
      }
    },
    {
      "id": "a-trip-to-the-mountains",
      "number": 39,
      "level": "A2",
      "title": "A Trip to the Mountains",
      "titleAr": "رحلة للجبال",
      "icon": "⛰️",
      "summaryAr": "أصحاب بيطلعوا رحلة للجبال وبيتعلموا يخططوا ويستمتعوا بالطبيعة.",
      "minutes": 8,
      "grammarIds": [
        "going-to",
        "past-simple",
        "present-continuous"
      ],
      "sentences": [
        {
          "en": "Karim and his friends worked in the same office and spent most days sitting in front of computer screens.",
          "ar": "كريم وصحابه اشتغلوا في نفس المكتب وقضوا أغلب الأيام قاعدين قدام شاشات كمبيوتر."
        },
        {
          "en": "They were tired of traffic, noise, and meetings, so they planned a weekend trip to the mountains.",
          "ar": "كانوا تعبانين من الزحمة والدوشة والاجتماعات، فخططوا لرحلة ويك إند للجبال."
        },
        {
          "en": "Salma found a small house near a village where visitors could walk, cook, and sleep under quiet skies.",
          "ar": "سلمى لقت بيت صغير جنب قرية الزوار يقدروا يمشوا ويطبخوا ويناموا فيه تحت سما هادية."
        },
        {
          "en": "They were going to leave early on Friday, drive for three hours, and return on Sunday evening.",
          "ar": "كانوا هيمشوا بدري يوم الجمعة، ويسوقوا تلات ساعات، ويرجعوا يوم الحد بالليل."
        },
        {
          "en": "Each person had a job: Omar was driving, Salma was booking the house, and Karim was preparing food.",
          "ar": "كل شخص كان له شغلانة: عمر هيسوق، وسلمى هتحجز البيت، وكريم هيحضر الأكل."
        },
        {
          "en": "Their friend Dina was bringing games, a camera, and a first aid kit for small accidents.",
          "ar": "صاحبتهم دينا كانت جايبة ألعاب وكاميرا وشنطة إسعافات أولية للحوادث الصغيرة."
        },
        {
          "en": "On Friday morning, they packed warm clothes, comfortable shoes, water bottles, bread, cheese, fruit, and tea.",
          "ar": "يوم الجمعة الصبح، حضروا هدوم دافية وجزم مريحة وإزايز مية وعيش وجبنة وفاكهة وشاي."
        },
        {
          "en": "The road became narrower and higher as they left the city and entered green hills and rocky land.",
          "ar": "الطريق بقى أضيق وأعلى وهم بيخرجوا من المدينة ويدخلوا تلال خضرا وأرض صخرية."
        },
        {
          "en": "The air through the car windows was cooler and cleaner than the air near their office.",
          "ar": "الهوا من شبابيك العربية كان أبرد وأنضف من الهوا جنب مكتبهم."
        },
        {
          "en": "They stopped at a viewpoint to take photographs of valleys, villages, and clouds below them.",
          "ar": "وقفوا عند نقطة مشاهدة عشان يصوروا الوديان والقرى والسحاب تحتهم."
        },
        {
          "en": "Salma said the mountains looked peaceful, but she was also a little afraid of the high road.",
          "ar": "سلمى قالت إن الجبال شكلها هادي، بس كانت خايفة شوية كمان من الطريق العالي."
        },
        {
          "en": "Omar drove slowly and carefully, especially around corners where they could not see other cars.",
          "ar": "عمر ساق ببطء وبحذر، خصوصاً حوالين الملفات اللي ماقدروش يشوفوا فيها عربيات تانية."
        },
        {
          "en": "They arrived at the house at noon and met the owner, an old man with a kind smile.",
          "ar": "وصلوا البيت الضهر وقابلوا صاحبه، راجل كبير بابتسامة طيبة."
        },
        {
          "en": "He showed them the rooms, the kitchen, and a terrace with a beautiful view of the mountains.",
          "ar": "وراهم الأوض والمطبخ وتراس بإطلالة جميلة على الجبال."
        },
        {
          "en": "He warned them that mountain weather can change quickly, so they should carry jackets and water.",
          "ar": "حذرهم إن طقس الجبال ممكن يتغير بسرعة، فلازم يشيلوا جواكت ومية."
        },
        {
          "en": "After lunch, they walked on an easy path through pine trees and small wild flowers.",
          "ar": "بعد الغدا، مشيوا في طريق سهل بين شجر صنوبر وورد بري صغير."
        },
        {
          "en": "Birds were singing, and they could hear a stream running somewhere below the path.",
          "ar": "العصافير كانت بتغني، وقدروا يسمعوا جدول بيجري في حتة تحت الطريق."
        },
        {
          "en": "Karim, who usually checked his phone every minute, discovered there was no signal in the forest.",
          "ar": "كريم، اللي عادة كان بيشيك على تليفونه كل دقيقة، اكتشف إن مفيش شبكة في الغابة."
        },
        {
          "en": "At first he felt nervous, but soon he began to enjoy looking at trees instead of messages.",
          "ar": "في الأول حس بقلق، بس بعد شوية بدأ يستمتع ببصه على الشجر بدل الرسايل."
        },
        {
          "en": "Dina took photographs of her friends laughing, resting on rocks, and drinking tea from metal cups.",
          "ar": "دينا صورت صحابها وهم بيضحكوا ويرتاحوا على الصخور ويشربوا شاي من كوبايات معدن."
        },
        {
          "en": "They returned before sunset because the path was going to become dark and difficult to follow.",
          "ar": "رجعوا قبل الغروب عشان الطريق كان هيبقى ضلمة وصعب يتبعوه."
        },
        {
          "en": "That evening they cooked pasta and salad together and ate on the terrace under bright stars.",
          "ar": "الليلة دي طبخوا مكرونة وسلطة مع بعض وأكلوا في التراس تحت نجوم منورة."
        },
        {
          "en": "The sky had more stars than they ever saw in the city, and nobody wanted to go inside.",
          "ar": "السما كان فيها نجوم أكتر مما شافوا في المدينة أبداً، ومحدش كان عايز يدخل جوه."
        },
        {
          "en": "They talked about their childhoods, their jobs, and the things they wanted to change in their lives.",
          "ar": "اتكلموا عن طفولتهم وشغلهم والحاجات اللي عايزين يغيروها في حياتهم."
        },
        {
          "en": "Salma said she was going to exercise more and spend less time worrying about small problems.",
          "ar": "سلمى قالت إنها هتلعب رياضة أكتر وتقضي وقت أقل في القلق على مشاكل صغيرة."
        },
        {
          "en": "Omar wanted to visit his parents more often, and Dina planned to learn photography properly.",
          "ar": "عمر كان عايز يزور أهله أكتر، ودينا خططت تتعلم التصوير بجد."
        },
        {
          "en": "The next morning, clouds covered the mountains and light rain began to fall on the terrace.",
          "ar": "تاني يوم الصبح، السحاب غطى الجبال ومطر خفيف بدأ ينزل على التراس."
        },
        {
          "en": "They changed their plan and visited the village market instead of climbing to the highest point.",
          "ar": "غيروا خطتهم وزاروا سوق القرية بدل ما يطلعوا لأعلى نقطة."
        },
        {
          "en": "At the market, farmers sold honey, cheese, olives, herbs, and handmade baskets at wooden stalls.",
          "ar": "في السوق، الفلاحين باعوا عسل وجبنة وزيتون وأعشاب وسلال معمولة بالإيد على أكشاك خشب."
        },
        {
          "en": "Karim bought honey for his mother, and Salma chose a basket for her kitchen at home.",
          "ar": "كريم اشترى عسل لمامته، وسلمى اختارت سلة لمطبخها في البيت."
        },
        {
          "en": "They drank hot tea with a shopkeeper who told them stories about winter snow in the village.",
          "ar": "شربوا شاي سخن مع صاحب محل حكى لهم حكايات عن تلج الشتا في القرية."
        },
        {
          "en": "In the afternoon the sun returned, so they walked to a small waterfall near the village.",
          "ar": "بعد الضهر الشمس رجعت، فمشيوا لشلال صغير جنب القرية."
        },
        {
          "en": "The water was cold and clear, and children from the village were playing near the rocks.",
          "ar": "المية كانت باردة وصافية، وأطفال القرية كانوا بيلعبوا جنب الصخور."
        },
        {
          "en": "Karim slipped on a wet stone and hurt his ankle a little, but Dina had bandages in her bag.",
          "ar": "كريم اتزحلق على حجر مبلول واتعور في كاحله شوية، بس دينا كان معاها رباط في شنطتها."
        },
        {
          "en": "He rested while his friends helped him walk back slowly to the house before dinner.",
          "ar": "ارتاح وصحابه ساعدوه يمشي راجع ببطء للبيت قبل العشا."
        },
        {
          "en": "On Sunday, they cleaned the house, thanked the owner, and promised to return in spring.",
          "ar": "يوم الحد، نضفوا البيت، وشكروا صاحبه، ووعدوا يرجعوا في الربيع."
        },
        {
          "en": "Driving home, they felt tired but calmer and closer than before the trip.",
          "ar": "وهم سايقين راجعين، حسوا بالتعب بس أهدى وأقرب من قبل الرحلة."
        },
        {
          "en": "The mountains taught them that rest is not laziness; it is necessary for a healthy life.",
          "ar": "الجبال علمتهم إن الراحة مش كسل؛ دي ضرورية لحياة صحية."
        },
        {
          "en": "They created a shared album online and chose their favourite photographs from the trip.",
          "ar": "عملوا ألبوم مشترك أونلاين واختاروا صورهم المفضلة من الرحلة."
        },
        {
          "en": "Salma printed one photograph for the office wall near their desks.",
          "ar": "سلمى طبعت صورة لحيطة المكتب جنب مكاتبهم."
        },
        {
          "en": "When work became stressful, they looked at it and remembered the quiet mountains.",
          "ar": "لما الشغل بقى ضاغط، كانوا بيبصوا لها ويفتكروا الجبال الهادية."
        },
        {
          "en": "Karim started walking in a park every morning before going to the office.",
          "ar": "كريم بدأ يمشي في جنينة كل صبح قبل ما يروح المكتب."
        },
        {
          "en": "Dina joined a photography class and practised taking pictures of nature at weekends.",
          "ar": "دينا انضمت لفصل تصوير واتدربت تصور الطبيعة في الويك إند."
        },
        {
          "en": "Omar called his parents that week and visited them with honey from the market.",
          "ar": "عمر اتصل بأهله الأسبوع ده وزارهم بعسل من السوق."
        },
        {
          "en": "Their small promises from the mountains slowly became real changes in daily life.",
          "ar": "وعودهم الصغيرة من الجبال ببطء بقت تغييرات حقيقية في الحياة اليومية."
        },
        {
          "en": "They planned another trip, this time to a lake, for the following spring.",
          "ar": "خططوا لرحلة تانية، المرة دي لبحيرة، للربيع اللي بعده."
        },
        {
          "en": "This time they were going to invite two more friends from work.",
          "ar": "المرة دي كانوا هيعزموا اتنين صحاب كمان من الشغل."
        },
        {
          "en": "Friendship, they learned, grows stronger when people share time, food, and beautiful places.",
          "ar": "الصداقة، اتعلموا، بتقوى لما الناس تشارك وقت وأكل وأماكن جميلة."
        },
        {
          "en": "They returned to work with clearer minds and kinder attitudes towards each other.",
          "ar": "رجعوا الشغل بعقول أوضح ومواقف أطيب ناحية بعض."
        },
        {
          "en": "Nature, they agreed, is medicine that busy city people often forget to take.",
          "ar": "الطبيعة، اتفقوا، دوا ناس المدينة المشغولين غالباً بينسوا ياخدوه."
        },
        {
          "en": "A short trip can change a whole season if you let it.",
          "ar": "رحلة قصيرة تقدر تغير موسم كامل لو سبتها."
        },
        {
          "en": "They were already counting the days until their next adventure together.",
          "ar": "كانوا بيعدوا الأيام أصلاً لحد مغامرتهم الجاية مع بعض."
        },
        {
          "en": "They promised each other that busy work would never again take away all their time for friendship, nature, rest, and simple happiness together.",
          "ar": "وعدوا بعض إن الشغل المشغول عمره ما هياخد كل وقتهم للصداقة والطبيعة والراحة والسعادة البسيطة مع بعض تاني."
        },
        {
          "en": "The mountains stayed in their hearts long after the car returned to the noisy city streets.",
          "ar": "الجبال فضلت في قلوبهم وقت طويل بعد ما العربية رجعت لشوارع المدينة الدوشة."
        },
        {
          "en": "Back at work on Monday, Karim kept a photograph of the mountains on his desk.",
          "ar": "رجوعاً للشغل يوم الاتنين، كريم خلى صورة الجبال على مكتبه."
        }
      ],
      "keyWords": [
        {
          "en": "mountains",
          "ar": "جبال"
        },
        {
          "en": "valley",
          "ar": "وادي"
        },
        {
          "en": "path",
          "ar": "طريق"
        },
        {
          "en": "waterfall",
          "ar": "شلال"
        },
        {
          "en": "terrace",
          "ar": "تراس"
        },
        {
          "en": "signal",
          "ar": "شبكة"
        },
        {
          "en": "ankle",
          "ar": "كاحل"
        },
        {
          "en": "stars",
          "ar": "نجوم"
        }
      ],
      "question": {
        "q": "Why did they change their plan on Saturday morning?",
        "qAr": "ليه غيروا خطتهم يوم السبت الصبح؟",
        "options": [
          "It was raining",
          "The house was closed",
          "Omar was ill"
        ],
        "answer": 0
      }
    },
    {
      "id": "the-secret-recipe",
      "number": 40,
      "level": "A2",
      "title": "The Secret Recipe",
      "titleAr": "الوصفة السرية",
      "icon": "🍲",
      "summaryAr": "ليلى بتحاول تعرف وصفة جدتها السرية وبتكتشف إن السر في الحب والصبر.",
      "minutes": 8,
      "grammarIds": [
        "past-simple",
        "quantifiers",
        "imperatives"
      ],
      "sentences": [
        {
          "en": "Laila loved cooking, but nobody in her family cooked lentil soup like her grandmother, who lived in the same building.",
          "ar": "ليلى كانت بتحب الطبخ، بس محدش في عيلتها طبخ شوربة عدس زي جدتها، اللي عاشت في نفس العمارة."
        },
        {
          "en": "The soup was warm, rich, and full of flavour, with a special taste that Laila could never copy at home.",
          "ar": "الشوربة كانت دافية وغنية ومليانة نكهة، بطعم مميز ليلى عمرها ما قدرت تقلده في البيت."
        },
        {
          "en": "Every winter, her grandmother made a big pot and sent bowls to neighbours who were ill or alone.",
          "ar": "كل شتا، جدتها كانت بتعمل حلة كبيرة وتبعت أطباق للجيران التعبانين أو اللي لوحدهم."
        },
        {
          "en": "People asked for the recipe many times, but the old woman only smiled and said, 'A little of this, a little of that.'",
          "ar": "الناس طلبوا الوصفة كتير، بس الست الكبيرة كانت بتبتسم بس وتقول: «شوية من ده، وشوية من ده»."
        },
        {
          "en": "Laila decided to watch her grandmother carefully one Friday and write every step in her notebook.",
          "ar": "ليلى قررت تتفرج على جدتها بعناية يوم جمعة وتكتب كل خطوة في نوتتها."
        },
        {
          "en": "She arrived early with fresh bread, lemons, and onions from the market near their building.",
          "ar": "وصلت بدري بعيش طازة وليمون وبصل من السوق جنب عمارتهم."
        },
        {
          "en": "Her grandmother washed the lentils, checked them for small stones, and put them in water to soak.",
          "ar": "جدتها غسلت العدس، وشيكت عليه من الحجارة الصغيرة، وحطته في مية يتنقع."
        },
        {
          "en": "Then she cut onions, garlic, carrots, and potatoes into small pieces with a sharp old knife.",
          "ar": "وبعدين قطعت بصل وتوم وجزر وبطاطس حتت صغيرة بسكينة قديمة حامية."
        },
        {
          "en": "Laila wrote the amounts, but her grandmother used her hands and eyes instead of cups and spoons.",
          "ar": "ليلى كتبت المقادير، بس جدتها استخدمت إيديها وعينيها بدل الكوبايات والمعالق."
        },
        {
          "en": "She heated oil in a heavy pot and cooked the onions slowly until they became soft and golden.",
          "ar": "سخنت زيت في حلة تقيلة وطبخت البصل ببطء لحد ما بقى طري ودهبي."
        },
        {
          "en": "The kitchen filled with a warm smell, and neighbours knocked to ask what she was cooking.",
          "ar": "المطبخ اتملى بريحة دافية، والجيران خبطوا يسألوا هي بتطبخ إيه."
        },
        {
          "en": "Her grandmother added garlic, cumin, turmeric, salt, and a little black pepper to the pot.",
          "ar": "جدتها ضافت توم وكمون وكركم وملح وشوية فلفل أسود للحلة."
        },
        {
          "en": "Laila asked how much cumin she used, but the answer was only 'enough, not too much.'",
          "ar": "ليلى سألت استخدمت كمون قد إيه، بس الإجابة كانت «كفاية، مش كتير» بس."
        },
        {
          "en": "Then she added lentils, vegetables, and hot water, and let everything cook on a low fire.",
          "ar": "وبعدين ضافت العدس والخضار ومية سخنة، وخلت كل حاجة تستوي على نار هادية."
        },
        {
          "en": "While the soup cooked, they drank tea and talked about Laila's work and her plans for the future.",
          "ar": "والشوربة بتستوي، شربوا شاي واتكلموا عن شغل ليلى وخططها للمستقبل."
        },
        {
          "en": "Her grandmother said good food needs time, and people who hurry often lose the best flavour.",
          "ar": "جدتها قالت إن الأكل الكويس محتاج وقت، وإن الناس المستعجلة غالباً بتخسر أحسن نكهة."
        },
        {
          "en": "After forty minutes, she blended the soup until it became smooth, then returned it to the pot.",
          "ar": "بعد أربعين دقيقة، ضربت الشوربة لحد ما بقت ناعمة، وبعدين رجعتها للحلة."
        },
        {
          "en": "In a small pan, she fried garlic and coriander in butter and poured it over the soup.",
          "ar": "في طاسة صغيرة، قلت توم وكزبرة في زبدة وصبتها فوق الشوربة."
        },
        {
          "en": "The sound and smell were wonderful, and Laila finally understood one important part of the secret.",
          "ar": "الصوت والريحة كانوا رائعين، وليلى أخيراً فهمت جزء مهم من السر."
        },
        {
          "en": "Her grandmother tasted the soup, added lemon juice, and nodded with satisfaction.",
          "ar": "جدتها داقت الشوربة، وضافت عصير ليمون، وهزت راسها برضا."
        },
        {
          "en": "Laila wrote everything again at home and cooked the soup for her husband the next day.",
          "ar": "ليلى كتبت كل حاجة تاني في البيت وطبخت الشوربة لجوزها تاني يوم."
        },
        {
          "en": "It was good, but it was not exactly the same as her grandmother's soup.",
          "ar": "كانت كويسة، بس ماكانتش بالظبط زي شوربة جدتها."
        },
        {
          "en": "She tried again with more cumin, then with less salt, then with more carrots.",
          "ar": "جربت تاني بكمون أكتر، وبعدين بملح أقل، وبعدين بجزر أكتر."
        },
        {
          "en": "Each time the soup improved, but something small was still missing from the flavour.",
          "ar": "كل مرة الشوربة اتحسنت، بس حاجة صغيرة لسه كانت ناقصة من النكهة."
        },
        {
          "en": "Frustrated, she visited her grandmother and asked directly about the secret ingredient.",
          "ar": "وهي محبطة، زارت جدتها وسألت مباشرة عن المكون السري."
        },
        {
          "en": "The old woman laughed and opened a small tin that contained dried mint and a little cinnamon.",
          "ar": "الست الكبيرة ضحكت وفتحت علبة صغيرة فيها نعناع ناشف وشوية قرفة."
        },
        {
          "en": "She said she added only a pinch at the end, but that was not the whole secret.",
          "ar": "قالت إنها بتضيف رشة بس في الآخر، بس ده ماكانش السر كله."
        },
        {
          "en": "The real secret was cooking for people she loved and thinking about them while she worked.",
          "ar": "السر الحقيقي كان الطبخ لناس بتحبهم والتفكير فيهم وهي شغالة."
        },
        {
          "en": "Laila was quiet because she expected a spice, not a lesson about love and patience.",
          "ar": "ليلى سكتت عشان توقعت بهار، مش درس عن الحب والصبر."
        },
        {
          "en": "Her grandmother took her hand and said recipes are only maps; the cook must walk the road.",
          "ar": "جدتها خدت إيدها وقالت إن الوصفات خرايط بس؛ الطباخ لازم يمشي الطريق."
        },
        {
          "en": "That winter, Laila cooked soup every Friday and sent bowls to neighbours in her building.",
          "ar": "الشتا ده، ليلى طبخت شوربة كل جمعة وبعتت أطباق للجيران في عمارتها."
        },
        {
          "en": "She learned when to add salt, how long to cook onions, and how to taste carefully.",
          "ar": "اتعلمت إمتى تضيف ملح، وقد إيه تطبخ البصل، وإزاي تدوق بعناية."
        },
        {
          "en": "Slowly, her soup became richer and closer to her grandmother's, although it had her own touch.",
          "ar": "ببطء، شوربتها بقت أغنى وأقرب لشوربة جدتها، مع إن كان ليها لمستها الخاصة."
        },
        {
          "en": "One day her grandmother tasted it, smiled, and said, 'Now you know the secret.'",
          "ar": "يوم من الأيام جدتها داقتها، وابتسمت، وقالت: «دلوقتي عرفتي السر»."
        },
        {
          "en": "Laila wrote the recipe in a beautiful notebook and left space for her own notes.",
          "ar": "ليلى كتبت الوصفة في نوتة جميلة وسابت مكان لملاحظاتها الخاصة."
        },
        {
          "en": "She planned to teach her daughter one day, not only the ingredients, but also the patience.",
          "ar": "خططت تعلم بنتها في يوم من الأيام، مش المكونات بس، لكن الصبر كمان."
        },
        {
          "en": "In her family, the secret recipe became a story about care, time, and sharing food.",
          "ar": "في عيلتها، الوصفة السرية بقت حكاية عن الاهتمام والوقت ومشاركة الأكل."
        },
        {
          "en": "She bought a heavy pot like her grandmother's because it cooked soup more slowly and evenly.",
          "ar": "اشترت حلة تقيلة زي بتاعة جدتها عشان بتطبخ الشوربة أبطأ وبالتساوي أكتر."
        },
        {
          "en": "Her husband learned to cut onions and wash lentils so they could cook together.",
          "ar": "جوزها اتعلم يقطع بصل ويغسل عدس عشان يقدروا يطبخوا مع بعض."
        },
        {
          "en": "Cooking together became their favourite Friday habit during the cold winter months.",
          "ar": "الطبخ مع بعض بقى عادتهم المفضلة يوم الجمعة في شهور الشتا الباردة."
        },
        {
          "en": "Neighbours began asking Laila for soup when they were ill, just as they asked her grandmother.",
          "ar": "الجيران بدأوا يطلبوا من ليلى شوربة لما يكونوا تعبانين، زي ما كانوا بيطلبوا من جدتها."
        },
        {
          "en": "She always sent extra bread and a kind note with each bowl.",
          "ar": "دايماً كانت بتبعت عيش زيادة وملاحظة طيبة مع كل طبق."
        },
        {
          "en": "Her grandmother watched proudly and sometimes tasted the soup to check the salt.",
          "ar": "جدتها اتفرجت بفخر وساعات داقت الشوربة عشان تشيك على الملح."
        },
        {
          "en": "Laila added her own touch with roasted carrots, and her grandmother approved with a smile.",
          "ar": "ليلى ضافت لمستها الخاصة بجزر مشوي، وجدتها وافقت بابتسامة."
        },
        {
          "en": "The recipe changed a little, but its heart stayed exactly the same.",
          "ar": "الوصفة اتغيرت شوية، بس قلبها فضل زي ما هو بالظبط."
        },
        {
          "en": "Family traditions, Laila understood, live when each generation adds love and care.",
          "ar": "تقاليد العيلة، ليلى فهمت، بتعيش لما كل جيل يضيف حب واهتمام."
        },
        {
          "en": "She kept the notebook in her kitchen, near the spices and the lemons.",
          "ar": "خلت النوتة في مطبخها، جنب البهارات والليمون."
        },
        {
          "en": "Every page reminded her that simple food can carry a whole family's history.",
          "ar": "كل صفحة فكرتها إن أكل بسيط يقدر يشيل تاريخ عيلة كاملة."
        },
        {
          "en": "When her daughter was old enough, Laila would cook beside her, just as her grandmother did.",
          "ar": "لما بنتها تكبر كفاية، ليلى هتطبخ جنبها، زي ما جدتها عملت بالظبط."
        },
        {
          "en": "She would teach her to taste, wait, share, and cook with a warm heart.",
          "ar": "هتعلمها تدوق وتستنى وتشارك وتطبخ بقلب دافي."
        },
        {
          "en": "Some recipes are written on paper, but the best ones are written in memory.",
          "ar": "وصفات بتتكتب على ورق، بس أحسنها بيتكتب في الذاكرة."
        },
        {
          "en": "That is why her grandmother's soup would live for many generations.",
          "ar": "عشان كده شوربة جدتها هتعيش لأجيال كتير."
        },
        {
          "en": "Every winter, the smell of lentils, garlic, and lemon in her kitchen would bring her grandmother's love back to the whole family table.",
          "ar": "كل شتا، ريحة العدس والتوم والليمون في مطبخها هترجع حب جدتها لترابيزة العيلة كلها."
        },
        {
          "en": "And Laila would smile, taste the soup carefully, and add a little more love.",
          "ar": "وليلى هتبتسم وتدوق الشوربة بعناية وتضيف حب أكتر شوية."
        },
        {
          "en": "And every bowl of soup reminded Laila that love can be tasted, even if it cannot be measured.",
          "ar": "وكل طبق شوربة فكر ليلى إن الحب ممكن يتداق، حتى لو مايتقاسش."
        }
      ],
      "keyWords": [
        {
          "en": "recipe",
          "ar": "وصفة"
        },
        {
          "en": "lentils",
          "ar": "عدس"
        },
        {
          "en": "ingredient",
          "ar": "مكون"
        },
        {
          "en": "cumin",
          "ar": "كمون"
        },
        {
          "en": "pinch",
          "ar": "رشة"
        },
        {
          "en": "flavour",
          "ar": "نكهة"
        },
        {
          "en": "blend",
          "ar": "يضرب في الخلاط"
        },
        {
          "en": "patience",
          "ar": "صبر"
        }
      ],
      "question": {
        "q": "What was the real secret of the soup?",
        "qAr": "إيه كان السر الحقيقي للشوربة؟",
        "options": [
          "Cooking with love and patience",
          "A very expensive spice",
          "Cooking it very quickly"
        ],
        "answer": 0
      }
    },
    {
      "id": "renting-a-shop",
      "number": 41,
      "level": "A2",
      "title": "Renting a Shop",
      "titleAr": "تأجير محل",
      "icon": "🏪",
      "summaryAr": "سامي بيحلم يفتح محل صغير، بس الإيجار والمصاريف بيخلوا القرار صعب.",
      "minutes": 9,
      "grammarIds": [
        "past-simple",
        "going-to",
        "comparatives"
      ],
      "sentences": [
        {
          "en": "Sami had worked in a small clothes shop for six years, and he knew the customers and their habits very well.",
          "ar": "سامي اشتغل في محل هدوم صغير لمدة ست سنين، وكان عارف الزباين وعاداتهم كويس أوي."
        },
        {
          "en": "Every morning he opened the door, cleaned the floor, and put new shirts and trousers in the window.",
          "ar": "كل يوم الصبح كان بيفتح الباب، وينضف الأرضية، ويحط قمصان وبنطلونات جديدة في الفاترينة."
        },
        {
          "en": "His boss was a kind man, but the salary was low and Sami wanted a better future for his family.",
          "ar": "مديره كان راجل طيب، بس المرتب كان قليل وسامي كان عايز مستقبل أحسن لعيلته."
        },
        {
          "en": "He and his wife, Dina, saved a little money every month, even when food and rent became more expensive.",
          "ar": "هو ومراته دينا كانوا بيحوشوا فلوس قليلة كل شهر، حتى لما الأكل والإيجار بقوا أغلى."
        },
        {
          "en": "One evening Dina said, “Maybe it is time to open a shop of our own.”",
          "ar": "في ليلة دينا قالت: «يمكن جه الوقت نفتح محل بتاعنا إحنا»."
        },
        {
          "en": "Sami smiled, but inside he felt afraid, because a new business could fail and take all their savings.",
          "ar": "سامي ابتسم، بس من جواه كان خايف، عشان أي مشروع جديد ممكن يفشل وياخد كل تحويشهم."
        },
        {
          "en": "For weeks he looked at empty shops in busy streets near the market and the bus station.",
          "ar": "لأسابيع فضل يدور على محلات فاضية في شوارع زحمة قريبة من السوق ومحطة الأتوبيس."
        },
        {
          "en": "Some shops were big and beautiful, but their rent was higher than Sami and Dina could pay.",
          "ar": "بعض المحلات كانت كبيرة وجميلة، بس إيجارها كان أعلى من اللي سامي ودينا يقدروا يدفعوه."
        },
        {
          "en": "Others were cheap, but they were in quiet streets where few people walked during the day.",
          "ar": "محلات تانية كانت رخيصة، بس كانت في شوارع هادية ناس قليلة بتمشي فيها بالنهار."
        },
        {
          "en": "Then, on a rainy Thursday, he saw a small empty shop between a bakery and a pharmacy.",
          "ar": "وبعدين، في يوم خميس ممطر، شاف محل صغير فاضي بين مخبز وصيدلية."
        },
        {
          "en": "The window was dirty and the paint was old, but many people passed the door every hour.",
          "ar": "الفاترينة كانت وسخة والدهان كان قديم، بس ناس كتير كانت بتعدي قدام الباب كل ساعة."
        },
        {
          "en": "A paper on the glass gave a phone number, so Sami called the owner immediately.",
          "ar": "كان فيه ورقة على الإزاز عليها رقم تليفون، فسامي كلم صاحب المحل على طول."
        },
        {
          "en": "The owner, Mr. Adel, met him the next morning and opened the heavy metal door.",
          "ar": "صاحب المحل، الأستاذ عادل، قابله تاني يوم الصبح وفتح الباب الحديد التقيل."
        },
        {
          "en": "Inside, the shop was smaller than Sami expected, but it had good light and a useful back room.",
          "ar": "من جوه، المحل كان أصغر مما سامي توقع، بس نوره كان كويس وفيه أوضة خلفية مفيدة."
        },
        {
          "en": "Mr. Adel asked for a monthly rent that was fair, but he also wanted two months of money in advance.",
          "ar": "الأستاذ عادل طلب إيجار شهري معقول، بس كمان كان عايز مقدم شهرين."
        },
        {
          "en": "He explained that the contract would last for three years and that the rent would not change during that time.",
          "ar": "شرح إن العقد هيبقى لمدة تلات سنين وإن الإيجار مش هيتغير في الفترة دي."
        },
        {
          "en": "Sami listened carefully and wrote every number in a small notebook that he carried in his pocket.",
          "ar": "سامي سمع باهتمام وكتب كل رقم في نوتة صغيرة كان شايلها في جيبه."
        },
        {
          "en": "That night he and Dina sat at the kitchen table and calculated the cost of shelves, clothes, electricity, and taxes.",
          "ar": "في الليلة دي قعد هو ودينا على ترابيزة المطبخ وحسبوا تكلفة الأرفف والهدوم والكهربا والضرايب."
        },
        {
          "en": "The total was larger than their savings, and for a moment both of them became silent.",
          "ar": "المجموع كان أكبر من تحويشهم، ولحظة كده الاتنين سكتوا."
        },
        {
          "en": "Dina finally said that they could buy fewer clothes at first and add more when the shop earned money.",
          "ar": "دينا قالت في الآخر إنهم ممكن يشتروا هدوم أقل في الأول ويزودوا لما المحل يكسب فلوس."
        },
        {
          "en": "Sami also decided to paint the walls himself and to buy used shelves from a friend.",
          "ar": "سامي كمان قرر يدهن الحيطان بنفسه ويشتري أرفف مستعملة من صاحب ليه."
        },
        {
          "en": "Before signing anything, he visited the street at different times to count the people and watch the other shops.",
          "ar": "قبل ما يمضي على أي حاجة، زار الشارع في أوقات مختلفة عشان يعد الناس ويتفرج على المحلات التانية."
        },
        {
          "en": "In the morning, workers bought bread and medicine, and in the evening families walked slowly past the windows.",
          "ar": "الصبح العمال كانوا بيشتروا عيش ودواء، وبالليل العائلات كانت بتمشي على مهلها قدام الفاترينات."
        },
        {
          "en": "A shoe shop nearby was always busy, but there was no clothes shop on the same street.",
          "ar": "محل جزم قريب كان دايمًا زحمة، بس ماكانش فيه محل هدوم في نفس الشارع."
        },
        {
          "en": "Sami asked the baker about the area, and the baker said that customers were friendly and loyal.",
          "ar": "سامي سأل الخباز عن المنطقة، والخباز قال إن الزباين لطاف وبيفضلوا ييجوا على طول."
        },
        {
          "en": "However, the baker warned him that winter was quiet and that he needed money for slow months.",
          "ar": "بس الخباز حذره إن الشتا بيبقى هادي وإنه محتاج فلوس للشهور البطيئة."
        },
        {
          "en": "Sami thanked him and went home with a clearer picture of both the chance and the danger.",
          "ar": "سامي شكره ورجع البيت وصورة الفرصة والخطر بقت أوضح عنده."
        },
        {
          "en": "The next day he called Mr. Adel and asked if he could pay the advance in two parts.",
          "ar": "تاني يوم كلم الأستاذ عادل وسأله لو يقدر يدفع المقدم على جزأين."
        },
        {
          "en": "Mr. Adel thought for a while and then agreed, because he liked Sami’s honesty and serious plans.",
          "ar": "الأستاذ عادل فكر شوية وبعدين وافق، عشان عجبته أمانة سامي وخططه الجدية."
        },
        {
          "en": "They read the contract together slowly, and Sami asked questions about repairs, water, and the sign above the door.",
          "ar": "قروا العقد مع بعض على مهلهم، وسامي سأل أسئلة عن التصليحات والمية واليافطة اللي فوق الباب."
        },
        {
          "en": "When he finally signed his name, his hand shook a little, but he also felt proud.",
          "ar": "لما أخيرًا مضى باسمه، إيده اترعشت شوية، بس كمان حس بالفخر."
        },
        {
          "en": "For the next two weeks, Sami worked in his old job during the day and prepared the new shop at night.",
          "ar": "في الأسبوعين اللي بعد كده، سامي اشتغل في شغله القديم بالنهار وجهز المحل الجديد بالليل."
        },
        {
          "en": "Dina chose simple colors for the walls and helped him arrange the shelves in a practical way.",
          "ar": "دينا اختارت ألوان بسيطة للحيطان وساعدته يرتب الأرفف بطريقة عملية."
        },
        {
          "en": "Their young son drew a picture of the shop and asked if he could work there on Fridays.",
          "ar": "ابنهم الصغير رسم صورة للمحل وسأل لو يقدر يشتغل هناك يوم الجمعة."
        },
        {
          "en": "Sami bought shirts, dresses, and trousers from a wholesaler who gave him a good price for a first order.",
          "ar": "سامي اشترى قمصان وفساتين وبنطلونات من تاجر جملة اداله سعر كويس على أول طلبية."
        },
        {
          "en": "He did not buy expensive clothes, because his customers needed good quality at a price they could afford.",
          "ar": "ماشتراش هدوم غالية، عشان زباينه كانوا محتاجين جودة كويسة بسعر يقدروا عليه."
        },
        {
          "en": "On the opening day, Dina put flowers near the door and Sami offered tea to the first visitors.",
          "ar": "يوم الافتتاح، دينا حطت ورد جنب الباب وسامي قدم شاي لأول زوار."
        },
        {
          "en": "Some people only looked, but several customers bought clothes and promised to tell their neighbors about the shop.",
          "ar": "بعض الناس اتفرجت بس، بس زباين كتير اشتروا هدوم ووعدوا يقولوا لجيرانهم عن المحل."
        },
        {
          "en": "At the end of the day, the money in the box was not much, yet it was more than Sami expected.",
          "ar": "في آخر اليوم، الفلوس اللي في الصندوق ماكانتش كتير، بس كانت أكتر مما سامي توقع."
        },
        {
          "en": "The first month was difficult, and there were days when he sold almost nothing at all.",
          "ar": "أول شهر كان صعب، وكان فيه أيام ماباعش فيها تقريبًا أي حاجة خالص."
        },
        {
          "en": "When he felt worried, Dina reminded him that a good reputation grows slowly, like a tree.",
          "ar": "لما كان بيقلق، دينا كانت بتفكره إن السمعة الكويسة بتكبر على مهلها، زي الشجرة."
        },
        {
          "en": "Sami learned which sizes people wanted and which colors stayed on the shelves for too long.",
          "ar": "سامي اتعلم الناس عايزة مقاسات إيه وأنهي ألوان بتفضل على الأرفف وقت طويل أوي."
        },
        {
          "en": "He began to order smaller amounts more often, so his money was not sleeping in clothes nobody wanted.",
          "ar": "بدأ يطلب كميات أصغر على فترات أقرب، عشان فلوسه ماتنامش في هدوم محدش عايزها."
        },
        {
          "en": "He also put clear prices on every item, because customers trusted a shop that did not hide anything.",
          "ar": "كمان حط أسعار واضحة على كل حاجة، عشان الزباين بتثق في المحل اللي مش بيخبي حاجة."
        },
        {
          "en": "By the third month, regular customers greeted him by name and sometimes brought their friends with them.",
          "ar": "على الشهر التالت، الزباين الدايمين بقوا يسلموا عليه باسمه وساعات يجيبوا أصحابهم معاهم."
        },
        {
          "en": "The baker and the pharmacist sent people to him, and he did the same for their businesses.",
          "ar": "الخباز والصيدلي كانوا بيبعتوا الناس ليه، وهو كان بيعمل نفس الحاجة لمحلاتهم."
        },
        {
          "en": "When winter came, sales became slower, but Sami had saved enough to pay the rent without borrowing.",
          "ar": "لما الشتا جه، المبيعات بقت أبطأ، بس سامي كان محوش كفاية يدفع الإيجار من غير ما يستلف."
        },
        {
          "en": "He used the quiet days to repair the window display and to plan a small sale for spring.",
          "ar": "استغل الأيام الهادية عشان يصلح عرض الفاترينة ويخطط لتخفيض صغير للربيع."
        },
        {
          "en": "One year after signing the contract, Sami and Dina sat again at the same kitchen table.",
          "ar": "بعد سنة من مضي العقد، سامي ودينا قعدوا تاني على نفس ترابيزة المطبخ."
        },
        {
          "en": "This time the numbers were better, and they could finally pay themselves a regular salary.",
          "ar": "المرة دي الأرقام كانت أحسن، وأخيرًا قدروا يدفعوا لنفسهم مرتب منتظم."
        },
        {
          "en": "Sami said that renting the shop had been the scariest decision of his life, but also the best.",
          "ar": "سامي قال إن تأجير المحل كان أخوف قرار في حياته، بس كمان كان أحسن قرار."
        },
        {
          "en": "Dina laughed and answered that courage was not the absence of fear, but careful work despite it.",
          "ar": "دينا ضحكت وردت إن الشجاعة مش غياب الخوف، لكن الشغل بحرص رغم وجوده."
        },
        {
          "en": "They decided to stay in the small shop for another year before thinking about a bigger place.",
          "ar": "قرروا يفضلوا في المحل الصغير سنة كمان قبل ما يفكروا في مكان أكبر."
        },
        {
          "en": "Sami still opened the door every morning with the same key, but now the future behind it belonged to his family.",
          "ar": "سامي لسه بيفتح الباب كل يوم الصبح بنفس المفتاح، بس دلوقتي المستقبل اللي وراه بقى بتاع عيلته."
        }
      ],
      "keyWords": [
        {
          "en": "rent",
          "ar": "إيجار"
        },
        {
          "en": "contract",
          "ar": "عقد"
        },
        {
          "en": "advance",
          "ar": "مقدم"
        },
        {
          "en": "savings",
          "ar": "تحويش"
        },
        {
          "en": "customer",
          "ar": "زبون"
        },
        {
          "en": "wholesaler",
          "ar": "تاجر جملة"
        },
        {
          "en": "reputation",
          "ar": "سمعة"
        },
        {
          "en": "salary",
          "ar": "مرتب"
        }
      ],
      "question": {
        "q": "Why did Sami choose the small shop near the bakery?",
        "qAr": "ليه سامي اختار المحل الصغير اللي جنب المخبز؟",
        "options": [
          "Many people passed it and there was no other clothes shop on the street.",
          "It was the biggest shop in the city.",
          "His boss owned it and gave it to him for free."
        ],
        "answer": 0
      }
    },
    {
      "id": "the-night-the-lights-went-out",
      "number": 42,
      "level": "A2",
      "title": "The Night the Lights Went Out",
      "titleAr": "الليلة اللي النور قطع فيها",
      "icon": "🕯️",
      "summaryAr": "انقطاع النور في ليلة شتا بيجمع جيران عمارة واحدة حوالين بعض لأول مرة.",
      "minutes": 8,
      "grammarIds": [
        "past-simple",
        "there-is-are",
        "conjunctions"
      ],
      "sentences": [
        {
          "en": "It was a cold Friday evening in January, and rain had been falling on the city since the afternoon.",
          "ar": "كانت ليلة جمعة باردة في يناير، والمطر كان نازل على المدينة من بعد الضهر."
        },
        {
          "en": "In a tall building near the river, families were cooking dinner, watching television, and preparing for the weekend.",
          "ar": "في عمارة عالية قريبة من النهر، العائلات كانت بتطبخ العشا، وتتفرج على التلفزيون، وتجهز لآخر الأسبوع."
        },
        {
          "en": "Mona, a nurse who lived on the fifth floor, had just returned home after a long day at the hospital.",
          "ar": "منى، ممرضة ساكنة في الدور الخامس، كانت لسه راجعة البيت بعد يوم طويل في المستشفى."
        },
        {
          "en": "She put water on the stove for tea and changed into warm clothes while her cat slept near the heater.",
          "ar": "حطت مية على البوتاجاز عشان الشاي وغيرت هدوم دافية، وقطتها نايمة جنب الدفاية."
        },
        {
          "en": "Downstairs, an old man named Hassan was reading the newspaper with a strong lamp beside his chair.",
          "ar": "تحت، راجل كبير اسمه حسن كان بيقرا الجورنال ولمبة قوية جنب الكرسي بتاعه."
        },
        {
          "en": "On the third floor, two young brothers were playing a computer game and arguing about who was winning.",
          "ar": "في الدور التالت، أخوين صغيرين كانوا بيلعبوا لعبة كمبيوتر وبيتخانقوا مين اللي كسبان."
        },
        {
          "en": "Suddenly, at exactly seven o’clock, every light in the building went out at the same moment.",
          "ar": "فجأة، الساعة سبعة بالظبط، كل نور في العمارة قطع في نفس اللحظة."
        },
        {
          "en": "The televisions became silent, the lift stopped between floors, and the street outside turned completely dark.",
          "ar": "التلفزيونات سكتت، والأسانسير وقف بين الأدوار، والشارع بره بقى ضلمة خالص."
        },
        {
          "en": "For a few seconds nobody moved, because everyone believed the electricity would return immediately.",
          "ar": "لثواني قليلة محدش اتحرك، عشان الكل افتكر إن الكهربا هترجع على طول."
        },
        {
          "en": "Then Mona heard a small child crying in the flat opposite hers, and a woman calling for help.",
          "ar": "وبعدين منى سمعت طفل صغير بيعيط في الشقة اللي قدامها، وست بتنادي على مساعدة."
        },
        {
          "en": "She found a torch in a kitchen drawer and opened her door carefully into the black corridor.",
          "ar": "لقت كشاف في درج المطبخ وفتحت بابها بحرص على الطرقة الضلمة."
        },
        {
          "en": "Her neighbor, Salwa, was holding her baby and trying to find candles with her free hand.",
          "ar": "جارتها سلوى كانت شايلة ابنها الرضيع وبتحاول تلاقي شمع بإيدها الفاضية."
        },
        {
          "en": "Mona helped her light two candles and placed them safely away from the curtains and the baby’s blanket.",
          "ar": "منى ساعدتها تولع شمعتين وحطتهم في مكان أمان بعيد عن الستاير وبطانية الطفل."
        },
        {
          "en": "Soon other doors opened, and faces appeared in the weak light of phones and small lamps.",
          "ar": "بعد شوية أبواب تانية اتفتحت، ووشوش ظهرت في نور الموبايلات واللمبات الصغيرة الضعيف."
        },
        {
          "en": "People who had lived beside each other for years realized that they hardly knew each other’s names.",
          "ar": "الناس اللي عاشوا جنب بعض سنين اكتشفوا إنهم بالكاد عارفين أسامي بعض."
        },
        {
          "en": "Mr. Hassan came slowly up the stairs with a big torch and asked if anyone needed medicine or water.",
          "ar": "الأستاذ حسن طلع السلم على مهله بكشاف كبير وسأل لو حد محتاج دواء أو مية."
        },
        {
          "en": "He had lived in the building for thirty years and remembered a similar night when he was a young man.",
          "ar": "كان عايش في العمارة من تلاتين سنة وافتكر ليلة شبه دي لما كان شاب صغير."
        },
        {
          "en": "A student named Karim checked the news on his phone and learned that the whole district had lost electricity.",
          "ar": "طالب اسمه كريم شاف الأخبار على موبايله وعرف إن الحي كله الكهربا قطعت عنه."
        },
        {
          "en": "The company said that a damaged cable under the wet street was the reason for the problem.",
          "ar": "الشركة قالت إن كابل تالف تحت الشارع المبلول كان سبب المشكلة."
        },
        {
          "en": "Workers were already there, but nobody could say whether the repair would take one hour or five.",
          "ar": "العمال كانوا هناك فعلًا، بس محدش قدر يقول التصليح هياخد ساعة ولا خمسة."
        },
        {
          "en": "The two young brothers were disappointed because their game had ended just before the final level.",
          "ar": "الأخوين الصغيرين كانوا متضايقين عشان لعبتهم خلصت قبل المرحلة الأخيرة على طول."
        },
        {
          "en": "Their mother told them to stop complaining and to help carry blankets to the old woman on the sixth floor.",
          "ar": "أمهم قالتلهم يبطلوا شكوى ويساعدوا في شيل بطاطين للست الكبيرة اللي في الدور السادس."
        },
        {
          "en": "Without the lift, climbing the stairs was hard for her, and her flat was becoming colder every minute.",
          "ar": "من غير الأسانسير، طلوع السلم كان صعب عليها، وشقتها كانت بتبرد أكتر كل دقيقة."
        },
        {
          "en": "Mona and Karim visited every floor together and made a list of people who might need special help.",
          "ar": "منى وكريم لفوا على كل دور مع بعض وعملوا قايمة بالناس اللي ممكن تحتاج مساعدة خاصة."
        },
        {
          "en": "They found a man whose medicine had to stay cold, so they moved it into a box with ice from a neighbor.",
          "ar": "لقوا راجل دواه لازم يفضل ساقع، فنقلوه لعلبة فيها تلج من عند جار."
        },
        {
          "en": "They also found a girl who was afraid of the dark and sat with her until her father returned home.",
          "ar": "كمان لقوا بنت خايفة من الضلمة وقعدوا معاها لحد ما أبوها رجع البيت."
        },
        {
          "en": "In the entrance hall, someone suggested that everyone should bring food downstairs and eat together by candlelight.",
          "ar": "في مدخل العمارة، حد اقترح إن الكل ينزل أكل تحت وياكلوا مع بعض على نور الشمع."
        },
        {
          "en": "At first people laughed at the idea, but then Salwa arrived with bread, cheese, and a pot of hot soup.",
          "ar": "في الأول الناس ضحكت على الفكرة، بس بعدين سلوى جت بعيش وجبنة وحلة شوربة سخنة."
        },
        {
          "en": "Mr. Hassan brought oranges and dates, and the brothers carried chairs from their flat for the older neighbors.",
          "ar": "الأستاذ حسن جاب برتقال وبلح، والأخوين شالوا كراسي من شقتهم للجيران الكبار."
        },
        {
          "en": "Soon the cold entrance became warm with voices, jokes, and the smell of food from many different kitchens.",
          "ar": "بعد شوية المدخل البارد بقى دافي بالأصوات والنكت وريحة أكل من مطابخ كتير مختلفة."
        },
        {
          "en": "Mona discovered that Karim studied engineering and that he had moved to the city only six months earlier.",
          "ar": "منى اكتشفت إن كريم بيدرس هندسة وإنه نقل للمدينة من ست شهور بس."
        },
        {
          "en": "Salwa learned that Mr. Hassan had once been a music teacher and still played the piano every morning.",
          "ar": "سلوى عرفت إن الأستاذ حسن كان زمان مدرس موسيقى ولسه بيعزف بيانو كل يوم الصبح."
        },
        {
          "en": "The brothers asked him many questions, and he told them stories about the street before the tall buildings arrived.",
          "ar": "الأخوين سألوه أسئلة كتير، وهو حكالهم حكايات عن الشارع قبل ما العمارات العالية تتبني."
        },
        {
          "en": "He described small gardens, a cinema with red seats, and a baker who gave free bread to poor children.",
          "ar": "وصف جناين صغيرة، وسينما بكراسي حمرا، وخباز كان بيدي عيش ببلاش للأطفال الفقرا."
        },
        {
          "en": "Everyone listened quietly, because in the candlelight the old stories felt close and alive.",
          "ar": "الكل سمع بهدوء، عشان على نور الشمع الحكايات القديمة حسستهم إنها قريبة وعايشة."
        },
        {
          "en": "Outside, the rain became softer, and the workers’ lights moved slowly along the wet street.",
          "ar": "بره، المطر بقى أخف، وأنوار العمال اتحركت على مهلها في الشارع المبلول."
        },
        {
          "en": "A policeman knocked on the door to ask if the building needed anything, and he stayed for a cup of tea.",
          "ar": "ظابط شرطة خبط على الباب عشان يسأل لو العمارة محتاجة حاجة، وقعد يشرب كوباية شاي."
        },
        {
          "en": "He told them that other buildings were doing the same thing and that the dark streets felt strangely friendly.",
          "ar": "قالهم إن عمارات تانية بتعمل نفس الحاجة وإن الشوارع الضلمة حاسسها ودودة بشكل غريب."
        },
        {
          "en": "At nine o’clock, Karim’s phone battery died, and for once nobody reached for a screen.",
          "ar": "الساعة تسعة، بطارية موبايل كريم خلصت، ولأول مرة محدش مد إيده على شاشة."
        },
        {
          "en": "Instead, the children invented a shadow game on the wall, and the adults guessed the shapes of animals.",
          "ar": "بدل كده، الأطفال اخترعوا لعبة ضل على الحيطة، والكبار خمنوا أشكال الحيوانات."
        },
        {
          "en": "Mona looked around the room and thought that the building had never felt so much like a home.",
          "ar": "منى بصت حوالين الأوضة وفكرت إن العمارة عمرها ما حست إنها بيت زي دلوقتي."
        },
        {
          "en": "Usually everyone hurried past each other with a quick greeting and a closed door.",
          "ar": "عادة الكل كان بيعدي جنب بعض بسرعة بسلام سريع وباب مقفول."
        },
        {
          "en": "That night, however, they shared food, fears, memories, and plans as if they were one large family.",
          "ar": "لكن الليلة دي، شاركوا الأكل والمخاوف والذكريات والخطط كأنهم عيلة واحدة كبيرة."
        },
        {
          "en": "Near midnight, a soft sound came from the walls, and the lamps in the hall suddenly became bright again.",
          "ar": "قرب نص الليل، صوت هادي جه من الحيطان، ولمبات المدخل فجأة نورت تاني."
        },
        {
          "en": "People cheered, the lift began to move, and televisions in several flats started speaking at the same time.",
          "ar": "الناس هللت، والأسانسير بدأ يتحرك، وتلفزيونات في شقق كتير بدأت تتكلم في نفس الوقت."
        },
        {
          "en": "For a moment everyone stood still, almost sorry that the strange and warm evening had ended.",
          "ar": "لحظة كده الكل وقف مكانه، تقريبًا زعلان إن الليلة الغريبة والدافية خلصت."
        },
        {
          "en": "They cleaned the hall together, returned the chairs, and promised not to wait for another blackout to meet.",
          "ar": "نضفوا المدخل مع بعض، ورجعوا الكراسي، ووعدوا مايستنوش قطع نور تاني عشان يتقابلوا."
        },
        {
          "en": "Mr. Hassan suggested a shared dinner in the hall on the first Friday of every month.",
          "ar": "الأستاذ حسن اقترح عشا جماعي في المدخل أول جمعة من كل شهر."
        },
        {
          "en": "Salwa immediately offered to cook, and Karim promised to fix the broken light above the main door.",
          "ar": "سلوى على طول عرضت تطبخ، وكريم وعد يصلح اللمبة البايظة اللي فوق الباب الرئيسي."
        },
        {
          "en": "Mona went back to her flat, made the tea she had wanted hours earlier, and sat beside her cat.",
          "ar": "منى رجعت شقتها، وعملت الشاي اللي كانت عايزاه من ساعات، وقعدت جنب قطتها."
        },
        {
          "en": "The city outside was bright again, but she kept one candle burning on the table until she went to bed.",
          "ar": "المدينة بره نورت تاني، بس هي سابت شمعة واحدة مولعة على الترابيزة لحد ما راحت تنام."
        },
        {
          "en": "She wanted to remember that sometimes people find each other only when the usual lights disappear.",
          "ar": "كانت عايزة تفتكر إن ساعات الناس بتلاقي بعض بس لما الأنوار المعتادة تختفي."
        }
      ],
      "keyWords": [
        {
          "en": "electricity",
          "ar": "كهربا"
        },
        {
          "en": "torch",
          "ar": "كشاف"
        },
        {
          "en": "candle",
          "ar": "شمعة"
        },
        {
          "en": "neighbor",
          "ar": "جار"
        },
        {
          "en": "corridor",
          "ar": "طرقة"
        },
        {
          "en": "blackout",
          "ar": "انقطاع النور"
        },
        {
          "en": "blanket",
          "ar": "بطانية"
        },
        {
          "en": "district",
          "ar": "حي"
        }
      ],
      "question": {
        "q": "What did the neighbors do during the blackout?",
        "qAr": "الجيران عملوا إيه وقت قطع النور؟",
        "options": [
          "They stayed alone in their flats all night.",
          "They shared food and helped each other in the hall.",
          "They left the building and went to a hotel."
        ],
        "answer": 1
      }
    },
    {
      "id": "the-man-who-sold-his-car",
      "number": 43,
      "level": "B1",
      "title": "The Man Who Sold His Car",
      "titleAr": "الراجل اللي باع عربيته",
      "icon": "🚗",
      "summaryAr": "قرار بيع العربية بيغير حياة عمر وعلاقته بعيلته وبالمدينة اللي عايش فيها.",
      "minutes": 10,
      "grammarIds": [
        "past-simple",
        "comparatives",
        "conjunctions"
      ],
      "sentences": [
        {
          "en": "For almost fifteen years, Omar’s blue car had been part of his identity, almost like a member of the family.",
          "ar": "لحوالي خمستاشر سنة، عربية عمر الزرقا كانت جزء من هويته، تقريبًا زي فرد من العيلة."
        },
        {
          "en": "He had bought it with his first serious salary, when he was twenty-eight and newly married to his wife, Heba.",
          "ar": "اشتراها بأول مرتب جدي ليه، لما كان عنده تمانية وعشرين سنة ولسه متجوز مراته هبة جديد."
        },
        {
          "en": "In those early years, they drove to the sea every summer and filled the back seat with bags, food, and music.",
          "ar": "في السنين الأولى دي، كانوا بيسافروا للبحر كل صيف ويمّلوا الكنبة اللي ورا شنط وأكل ومزيكا."
        },
        {
          "en": "Later, the car carried their children to school, took Omar’s mother to the doctor, and waited outside weddings and funerals.",
          "ar": "بعد كده، العربية وصلت عيالهم للمدرسة، وخدت أم عمر للدكتور، واستنت بره أفراح وجنازات."
        },
        {
          "en": "Whenever Omar sat behind the wheel, he felt independent, capable, and in control of his own time.",
          "ar": "كل ما عمر يقعد ورا الدركسيون، كان بيحس إنه مستقل وقادر ومتحكم في وقته."
        },
        {
          "en": "But as the years passed, the car grew older, and keeping it alive became more expensive every month.",
          "ar": "بس مع مرور السنين، العربية كبرت، والحفاظ عليها شغالة بقى أغلى كل شهر."
        },
        {
          "en": "The engine made a strange noise in winter, the air conditioning failed in summer, and small repairs never seemed to end.",
          "ar": "الموتور كان بيعمل صوت غريب في الشتا، والتكييف كان بيبوظ في الصيف، والتصليحات الصغيرة عمرها ما كانت بتخلص."
        },
        {
          "en": "Omar knew the mechanic by his first name, and the mechanic knew exactly how Omar liked his tea.",
          "ar": "عمر كان عارف الميكانيكي باسمه الأول، والميكانيكي كان عارف بالظبط عمر بيحب الشاي بتاعه إزاي."
        },
        {
          "en": "At the same time, traffic in the city became slower, parking became harder, and fuel prices kept rising.",
          "ar": "في نفس الوقت، المرور في المدينة بقى أبطأ، والركنة بقت أصعب، وأسعار البنزين فضلت تزيد."
        },
        {
          "en": "A journey that once took twenty minutes could now take an hour, especially on rainy evenings.",
          "ar": "مشوار كان بياخد عشرين دقيقة زمان بقى ممكن ياخد ساعة، خصوصًا في الليالي الممطرة."
        },
        {
          "en": "Omar often arrived at work tired and angry, although he had done nothing except sit and press pedals.",
          "ar": "عمر كان بيوصل الشغل تعبان ومتعصب كتير، رغم إنه ماعملش حاجة غير إنه قعد وداس على دواسات."
        },
        {
          "en": "One morning, while he was stuck behind a bus, he watched a young woman ride past him on a bicycle.",
          "ar": "في صباح يوم، وهو محبوس ورا أتوبيس، شاف ست شابة معدية جنبه بعجلة."
        },
        {
          "en": "She was smiling, her bag was on her back, and within a minute she had disappeared around the corner.",
          "ar": "كانت مبتسمة، وشنطتها على ضهرها، وفي دقيقة اختفت حوالين الناصية."
        },
        {
          "en": "Omar looked at the long line of cars and asked himself a question that surprised him: why do I still own this?",
          "ar": "عمر بص لطابور العربيات الطويل وسأل نفسه سؤال فاجئه: أنا ليه لسه عندي العربية دي؟"
        },
        {
          "en": "That evening he discussed the idea with Heba, expecting her to laugh or immediately refuse.",
          "ar": "في الليلة دي ناقش الفكرة مع هبة، متوقع إنها تضحك أو ترفض على طول."
        },
        {
          "en": "Instead, she opened a notebook and began calculating what the car really cost them each year.",
          "ar": "بدل كده، فتحت نوتة وبدأت تحسب العربية بتكلفهم قد إيه فعلًا كل سنة."
        },
        {
          "en": "They added fuel, insurance, repairs, parking, washing, and the money they lost when Omar was late.",
          "ar": "جمعوا البنزين والتأمين والتصليحات والركنة والغسيل والفلوس اللي بيخسروها لما عمر يتأخر."
        },
        {
          "en": "The final number was shocking, almost equal to three months of Omar’s salary.",
          "ar": "الرقم النهائي كان صادم، تقريبًا قد مرتب عمر تلات شهور."
        },
        {
          "en": "Heba pointed out that the metro station was ten minutes from their home and that his office was near another station.",
          "ar": "هبة لفتت نظره إن محطة المترو على بعد عشر دقايق من بيتهم وإن مكتبه قريب من محطة تانية."
        },
        {
          "en": "Their children were older now, and most of their activities were within walking distance of the house.",
          "ar": "عيالهم كبروا دلوقتي، وأغلب أنشطتهم كانت على مسافة مشي من البيت."
        },
        {
          "en": "For longer journeys, they could rent a car, take a train, or share a ride with friends.",
          "ar": "للمشاوير الطويلة، يقدروا يأجروا عربية، أو يركبوا قطر، أو يشاركوا مشوار مع أصحابهم."
        },
        {
          "en": "Omar agreed with every argument, yet the thought of selling the car still felt like losing a friend.",
          "ar": "عمر وافق على كل حجة، بس فكرة بيع العربية لسه حسسته إنه بيخسر صاحب."
        },
        {
          "en": "He remembered teaching his daughter to drive in an empty parking area, both of them laughing at her first mistakes.",
          "ar": "افتكر وهو بيعلم بنته السواقة في مكان ركنة فاضي، والاتنين بيضحكوا على أول غلطاتها."
        },
        {
          "en": "He remembered the night his son was born, when he drove through empty streets with his heart beating fast.",
          "ar": "افتكر ليلة ما ابنه اتولد، لما ساق في شوارع فاضية وقلبه بيدق بسرعة."
        },
        {
          "en": "A car, he realized, is never only metal and wheels; it collects the stories of the people who use it.",
          "ar": "العربية، زي ما أدرك، عمرها ما بتبقى بس معدن وعجل؛ هي بتجمع حكايات الناس اللي بيستخدموها."
        },
        {
          "en": "Still, he decided to try an experiment before making a final decision about the car.",
          "ar": "ومع كده، قرر يجرب تجربة قبل ما ياخد قرار نهائي بخصوص العربية."
        },
        {
          "en": "For one month, he would leave the car parked and use the metro, buses, and his own feet instead.",
          "ar": "لمدة شهر، هيسيب العربية مركونة ويستخدم المترو والأتوبيسات ورجليه بدل كده."
        },
        {
          "en": "The first week was uncomfortable, because he had forgotten how to plan journeys without a private car.",
          "ar": "أول أسبوع كان مش مريح، عشان كان ناسي إزاي يخطط مشاوير من غير عربية خاصة."
        },
        {
          "en": "He left home too late once, stood in a crowded train, and arrived at a meeting with wet shoes.",
          "ar": "خرج من البيت متأخر أوي مرة، ووقف في قطر زحمة، ووصل اجتماع بجزمة مبلولة."
        },
        {
          "en": "But slowly he learned the rhythm of the city in a way he had never noticed from behind glass.",
          "ar": "بس على مهله اتعلم إيقاع المدينة بطريقة عمره ما لاحظها من ورا الإزاز."
        },
        {
          "en": "On the metro he read books that had waited on his shelf for years, and he listened to whole albums without interruption.",
          "ar": "في المترو قرا كتب كانت مستنية على الرف بتاعه سنين، وسمع ألبومات كاملة من غير مقاطعة."
        },
        {
          "en": "Walking to the station, he discovered a small bakery, a bookshop, and a garden he had driven past a thousand times.",
          "ar": "وهو ماشي للمحطة، اكتشف مخبز صغير، ومحل كتب، وجنينة كان عدى جنبها بالعربية ألف مرة."
        },
        {
          "en": "He began to greet the newspaper seller in the morning and to recognize other regular passengers on his train.",
          "ar": "بدأ يسلم على بياع الجرايد الصبح ويعرف ركاب دايمين تانيين في القطر بتاعه."
        },
        {
          "en": "His body felt better, too, because the daily walk gave him exercise without needing a gym membership.",
          "ar": "جسمه حس إنه أحسن كمان، عشان المشي اليومي اداله رياضة من غير ما يحتاج اشتراك جيم."
        },
        {
          "en": "At home, he was calmer in the evening, since traffic no longer decided the mood of his whole day.",
          "ar": "في البيت، بقى أهدى بالليل، عشان المرور مابقاش يقرر مزاج يومه كله."
        },
        {
          "en": "Heba noticed the change before he did and said that he had become more patient with everyone.",
          "ar": "هبة لاحظت التغيير قبله وقالت إنه بقى صبور أكتر مع الكل."
        },
        {
          "en": "There were still difficult moments, especially when they needed to carry heavy shopping or visit relatives far away.",
          "ar": "لسه كان فيه لحظات صعبة، خصوصًا لما يحتاجوا يشيلوا طلبات تقيلة أو يزوروا قرايب بعيد."
        },
        {
          "en": "On those days they ordered a taxi, and Omar was surprised by how simple and sometimes cheaper it was.",
          "ar": "في الأيام دي كانوا بيطلبوا تاكسي، وعمر اتفاجئ قد إيه الموضوع بسيط وساعات أرخص."
        },
        {
          "en": "When the month ended, the blue car was covered in dust, and its battery had become weak.",
          "ar": "لما الشهر خلص، العربية الزرقا كانت متغطية تراب، وبطاريتها بقت ضعيفة."
        },
        {
          "en": "Omar cleaned it carefully, took photographs, and wrote an honest advertisement describing both its strengths and its problems.",
          "ar": "عمر نضفها بحرص، وخد صور، وكتب إعلان صادق بيوصف مميزاتها ومشاكلها."
        },
        {
          "en": "Several people called, but many wanted a much lower price than the car was truly worth.",
          "ar": "ناس كتير كلمته، بس كتير منهم كانوا عايزين سعر أقل بكتير من قيمة العربية الحقيقية."
        },
        {
          "en": "Then a young teacher named Samir came to see it with his father on a Saturday afternoon.",
          "ar": "وبعدين مدرس شاب اسمه سمير جه يشوفها مع أبوه بعد ضهر يوم سبت."
        },
        {
          "en": "Samir had just got a job in a village outside the city, where buses were rare and unreliable.",
          "ar": "سمير كان لسه جايله شغل في قرية بره المدينة، حيث الأتوبيسات نادرة ومش مضمونة."
        },
        {
          "en": "He listened to the engine, asked sensible questions, and clearly needed the car more than Omar did.",
          "ar": "سمع صوت الموتور، وسأل أسئلة معقولة، وكان واضح إنه محتاج العربية أكتر من عمر."
        },
        {
          "en": "Omar told him about every repair and even gave him the mechanic’s number, written on a small card.",
          "ar": "عمر قاله على كل تصليح وحتى اداله رقم الميكانيكي، مكتوب على كارت صغير."
        },
        {
          "en": "They agreed on a fair price, signed the papers, and shook hands beside the car in the quiet street.",
          "ar": "اتفقوا على سعر عادل، ومضوا الورق، وسلموا على بعض جنب العربية في الشارع الهادي."
        },
        {
          "en": "As Samir drove away, Omar stood watching until the blue car turned the corner and disappeared.",
          "ar": "وهو سمير ماشي بالعربية، عمر وقف يتفرج لحد ما العربية الزرقا لفت الناصية واختفت."
        },
        {
          "en": "He felt a real sadness, but underneath it there was also a surprising sense of freedom.",
          "ar": "حس بحزن حقيقي، بس تحته كان فيه كمان إحساس مفاجئ بالحرية."
        },
        {
          "en": "With part of the money, the family repaired their kitchen, which they had postponed for years.",
          "ar": "بجزء من الفلوس، العيلة صلحت مطبخها، اللي كانوا مأجلينه سنين."
        },
        {
          "en": "With another part, Omar bought good walking shoes, a bicycle, and a yearly metro card for himself.",
          "ar": "بجزء تاني، عمر اشترى جزمة مشي كويسة، وعجلة، واشتراك مترو سنوي لنفسه."
        },
        {
          "en": "The rest went into savings for their children’s education, which gave both parents a quieter mind.",
          "ar": "الباقي راح للتحويش لتعليم عيالهم، وده ادى الأب والأم راحة بال أكتر."
        },
        {
          "en": "Friends teased him at first and asked whether he had become too old or too poor to drive.",
          "ar": "أصحابه هزروا معاه في الأول وسألوه لو بقى كبير أوي أو فقير أوي على السواقة."
        },
        {
          "en": "Omar only laughed and invited them to walk with him to the new bakery he had discovered.",
          "ar": "عمر ضحك بس وعزمهم يمشوا معاه للمخبز الجديد اللي اكتشفه."
        },
        {
          "en": "Some of them later admitted that they were thinking about doing exactly the same thing.",
          "ar": "بعضهم بعد كده اعترفوا إنهم بيفكروا يعملوا نفس الحاجة بالظبط."
        },
        {
          "en": "A year later, Samir sent Omar a photograph of the blue car parked in front of his school.",
          "ar": "بعد سنة، سمير بعت لعمر صورة العربية الزرقا مركونة قدام مدرسته."
        },
        {
          "en": "In the message he wrote that the car had carried books, students, and once even a wedding cake.",
          "ar": "في الرسالة كتب إن العربية شالت كتب، وطلبة، ومرة حتى تورتة فرح."
        },
        {
          "en": "Omar showed the picture to Heba and smiled, happy that the old car was still collecting new stories.",
          "ar": "عمر ورى الصورة لهبة وابتسم، مبسوط إن العربية القديمة لسه بتجمع حكايات جديدة."
        },
        {
          "en": "He had sold his car, but he had not lost the memories, and his life had become lighter without it.",
          "ar": "هو باع عربيته، بس ماخسرش الذكريات، وحياته بقت أخف من غيرها."
        }
      ],
      "keyWords": [
        {
          "en": "engine",
          "ar": "موتور"
        },
        {
          "en": "traffic",
          "ar": "مرور"
        },
        {
          "en": "parking",
          "ar": "ركنة"
        },
        {
          "en": "insurance",
          "ar": "تأمين"
        },
        {
          "en": "fuel",
          "ar": "بنزين"
        },
        {
          "en": "experiment",
          "ar": "تجربة"
        },
        {
          "en": "advertisement",
          "ar": "إعلان"
        },
        {
          "en": "freedom",
          "ar": "حرية"
        }
      ],
      "question": {
        "q": "Why did Omar finally sell his car?",
        "qAr": "ليه عمر باع عربيته في الآخر؟",
        "options": [
          "Because it was stolen and then found.",
          "Because a month without it showed him a cheaper, calmer life.",
          "Because Heba refused to ride in it."
        ],
        "answer": 1
      }
    },
    {
      "id": "a-second-chance",
      "number": 44,
      "level": "B1",
      "title": "A Second Chance",
      "titleAr": "فرصة تانية",
      "icon": "🌱",
      "summaryAr": "بعد ما خسر شغله وسمعته، كريم بيحاول يبني حياته من الأول بصدق وصبر.",
      "minutes": 9,
      "grammarIds": [
        "past-simple",
        "past-questions",
        "conjunctions"
      ],
      "sentences": [
        {
          "en": "Karim had once been the manager everyone trusted, the man who arrived early and stayed until the last problem was solved.",
          "ar": "كريم كان زمان المدير اللي الكل بيثق فيه، الراجل اللي بييجي بدري ويفضل لحد ما آخر مشكلة تتحل."
        },
        {
          "en": "He worked for a company that sold building materials, and for ten years his career moved steadily upward.",
          "ar": "اشتغل في شركة بتبيع مواد بناء، ولمدة عشر سنين حياته المهنية كانت بتطلع لفوق بثبات."
        },
        {
          "en": "Then, during a difficult year, he made a decision that he would regret for a long time.",
          "ar": "وبعدين، في سنة صعبة، خد قرار هيفضل ندمان عليه وقت طويل."
        },
        {
          "en": "A large client was late with payment, salaries were due, and Karim feared that the company would lose important workers.",
          "ar": "عميل كبير اتأخر في الدفع، والمرتبات كان معادها جه، وكريم خاف إن الشركة تخسر عمال مهمين."
        },
        {
          "en": "Instead of telling his director the truth, he moved money from one account to another and changed a date on a report.",
          "ar": "بدل ما يقول لمديره الحقيقة، نقل فلوس من حساب لحساب وغير تاريخ في تقرير."
        },
        {
          "en": "He told himself it was only temporary, a small lie that would protect everyone until the client paid.",
          "ar": "قال لنفسه إن ده مؤقت بس، كذبة صغيرة هتحمي الكل لحد ما العميل يدفع."
        },
        {
          "en": "But the client did not pay, the numbers stopped matching, and an accountant discovered the changed report.",
          "ar": "بس العميل مادفعش، والأرقام مابقتش متطابقة، ومحاسب اكتشف التقرير المتغير."
        },
        {
          "en": "When the director called Karim into his office, Karim understood from his face that there was no escape.",
          "ar": "لما المدير نادى كريم لمكتبه، كريم فهم من وشه إن مافيش هروب."
        },
        {
          "en": "He admitted everything immediately, because continuing to lie would only make the damage worse.",
          "ar": "اعترف بكل حاجة على طول، عشان الاستمرار في الكذب كان هيخلي الضرر أسوأ بس."
        },
        {
          "en": "The company did not call the police, since no money had entered Karim’s own pocket.",
          "ar": "الشركة ماكلمتش الشرطة، عشان مافيش فلوس دخلت جيب كريم نفسه."
        },
        {
          "en": "However, he lost his job that same day and was told never to use the company as a reference.",
          "ar": "بس هو خسر شغله في نفس اليوم واتقاله عمره ما يستخدم الشركة كمرجع ليه."
        },
        {
          "en": "Walking home with a box of personal things, he felt smaller with every step he took.",
          "ar": "وهو ماشي للبيت بعلبة حاجاته الشخصية، حس إنه بيصغر مع كل خطوة بياخدها."
        },
        {
          "en": "His wife, Rana, listened in silence while he told her the whole story at the kitchen table.",
          "ar": "مراته رنا سمعت في صمت وهو بيحكيلها الحكاية كلها على ترابيزة المطبخ."
        },
        {
          "en": "She was angry, not only about the money problems ahead, but because he had carried the fear alone.",
          "ar": "كانت متعصبة، مش بس عشان مشاكل الفلوس اللي جاية، لكن عشان هو شال الخوف لوحده."
        },
        {
          "en": "“A lie to protect people is still a lie,” she said, and Karim had no answer.",
          "ar": "«الكذبة عشان تحمي الناس لسه كذبة»، قالت، وكريم ماكانش عنده رد."
        },
        {
          "en": "For weeks he applied for jobs similar to his old one, but interviews always ended when employers asked about his last position.",
          "ar": "لأسابيع قدم على شغلانات شبه شغلانته القديمة، بس المقابلات دايمًا كانت بتخلص لما أصحاب الشغل يسألوا عن آخر وظيفة ليه."
        },
        {
          "en": "He could have invented a nicer story, yet he had promised himself that honesty would begin immediately.",
          "ar": "كان ممكن يخترع حكاية أحلى، بس هو وعد نفسه إن الصدق هيبدأ على طول."
        },
        {
          "en": "Some managers respected his honesty but still chose another candidate with a clean record.",
          "ar": "بعض المديرين احترموا صدقه بس لسه اختاروا مرشح تاني بسجل نضيف."
        },
        {
          "en": "Others simply stopped calling, and the silence hurt almost as much as a direct refusal.",
          "ar": "ناس تانية ببساطة بطلوا يكلموه، والصمت وجعه تقريبًا قد الرفض المباشر."
        },
        {
          "en": "Their savings became smaller, and Karim began to wake before dawn with worry sitting heavily on his chest.",
          "ar": "تحويشهم بقى أصغر، وكريم بدأ يصحى قبل الفجر والقلق قاعد تقيل على صدره."
        },
        {
          "en": "One day his old neighbor, Uncle Mahmoud, asked him to help repair the storage room behind his small grocery shop.",
          "ar": "في يوم جاره القديم، عم محمود، طلب منه يساعد في تصليح أوضة التخزين ورا محل البقالة الصغير بتاعه."
        },
        {
          "en": "The work was simple and physical: moving boxes, fixing shelves, and cleaning years of dust from the floor.",
          "ar": "الشغل كان بسيط وبدني: نقل علب، وتصليح أرفف، وتنضيف تراب سنين من الأرضية."
        },
        {
          "en": "Karim accepted gratefully, although the payment was little and the work was far below his old position.",
          "ar": "كريم قبل بامتنان، رغم إن الأجر كان قليل والشغل كان أقل بكتير من منصبه القديم."
        },
        {
          "en": "While they worked, Uncle Mahmoud spoke about his own mistakes as a young man and how long trust takes to rebuild.",
          "ar": "وهما بيشتغلوا، عم محمود اتكلم عن غلطاته وهو شاب وإن الثقة بتاخد وقت قد إيه عشان تتبني تاني."
        },
        {
          "en": "“People forgive slowly,” he said, “but they watch carefully, and honest work is never wasted.”",
          "ar": "«الناس بتسامح على مهلها»، قال، «بس بتراقب بحرص، والشغل الصادق عمره ما بيضيع»."
        },
        {
          "en": "After the storage room, other shop owners in the street began asking Karim for help with accounts and deliveries.",
          "ar": "بعد أوضة التخزين، أصحاب محلات تانيين في الشارع بدأوا يطلبوا من كريم مساعدة في الحسابات والتوصيلات."
        },
        {
          "en": "He created simple notebooks for them, explained every number, and never touched cash without a written record.",
          "ar": "عملهم نوتات بسيطة، وشرح كل رقم، وعمره ما لمس فلوس من غير سجل مكتوب."
        },
        {
          "en": "His careful system saved a bakery from losing money on flour and helped a pharmacy understand its real costs.",
          "ar": "نظامه الحريص أنقذ مخبز من خسارة فلوس في الدقيق وساعد صيدلية تفهم تكاليفها الحقيقية."
        },
        {
          "en": "Word travelled slowly through the neighborhood, carried by people who had seen his work with their own eyes.",
          "ar": "الكلام انتشر على مهله في الحي، شايلينه ناس شافوا شغله بعينيهم."
        },
        {
          "en": "Karim also volunteered at a community center, teaching young people basic computer skills and how to write a CV.",
          "ar": "كريم كمان اتطوع في مركز مجتمعي، بيعلم الشباب مهارات كمبيوتر أساسية وإزاي يكتبوا سيرة ذاتية."
        },
        {
          "en": "One of his students was a shy girl who had failed her exams and believed her future was already finished.",
          "ar": "واحدة من طالباته كانت بنت خجولة سقطت في امتحاناتها وافتكرت إن مستقبلها خلص خلاص."
        },
        {
          "en": "Karim told her, carefully and honestly, that a failure can be a chapter without becoming the whole book.",
          "ar": "كريم قالها، بحرص وصدق، إن الفشل ممكن يبقى فصل من غير ما يبقى الكتاب كله."
        },
        {
          "en": "Helping others did not erase his shame, but it reminded him that he still had something useful to give.",
          "ar": "مساعدة الناس مامسحتش خجله، بس فكرته إنه لسه عنده حاجة مفيدة يقدمها."
        },
        {
          "en": "At home, Rana returned to part-time work, and together they made a strict budget for the family.",
          "ar": "في البيت، رنا رجعت لشغل جزئي، ومع بعض عملوا ميزانية صارمة للعيلة."
        },
        {
          "en": "They sold the second car, cancelled subscriptions they did not need, and learned to enjoy simpler weekends.",
          "ar": "باعوا العربية التانية، ولغوا اشتراكات مش محتاجينها، واتعلموا يستمتعوا بآخر أسبوع أبسط."
        },
        {
          "en": "Their teenage son was embarrassed at first, until Karim explained the truth to him in an age-appropriate way.",
          "ar": "ابنهم المراهق كان مكسوف في الأول، لحد ما كريم شرحله الحقيقة بطريقة مناسبة لسنه."
        },
        {
          "en": "The boy asked difficult questions, and Karim answered them without hiding behind excuses or blaming other people.",
          "ar": "الولد سأل أسئلة صعبة، وكريم جاوب عليها من غير ما يستخبى ورا أعذار أو يلوم ناس تانية."
        },
        {
          "en": "That conversation, painful as it was, brought father and son closer than they had been in years.",
          "ar": "المحادثة دي، رغم إنها كانت مؤلمة، قربت الأب وابنه أكتر مما كانوا من سنين."
        },
        {
          "en": "Six months after losing his job, Karim received a call from a small construction company in another district.",
          "ar": "بعد ست شهور من خسارة شغله، كريم جاله تليفون من شركة مقاولات صغيرة في حي تاني."
        },
        {
          "en": "The owner, Mrs. Salim, had heard about his work for the local shops and wanted to meet him.",
          "ar": "صاحبة الشركة، مدام سليم، سمعت عن شغله للمحلات المحلية وكانت عايزة تقابله."
        },
        {
          "en": "During the interview, she asked directly why he had left his previous company.",
          "ar": "في المقابلة، سألته بشكل مباشر ليه ساب شركته اللي قبل كده."
        },
        {
          "en": "Karim told the complete story, including the fear, the lie, and what he had learned since then.",
          "ar": "كريم حكى الحكاية كاملة، بما فيها الخوف، والكذبة، واللي اتعلمه من وقتها."
        },
        {
          "en": "He expected the meeting to end, but Mrs. Salim leaned back and studied him for a long moment.",
          "ar": "توقع إن المقابلة تخلص، بس مدام سليم رجعت بضهرها وفضلت تبصله لحظة طويلة."
        },
        {
          "en": "She said that many people make mistakes, but few describe them without trying to look innocent.",
          "ar": "قالت إن ناس كتير بتعمل غلطات، بس قليلين بيوصفوها من غير ما يحاولوا يبانوا أبرياء."
        },
        {
          "en": "She offered him a modest position managing supplies, with clear rules and regular checks on every account.",
          "ar": "عرضت عليه وظيفة متواضعة يدير فيها الإمدادات، بقواعد واضحة ومراجعات منتظمة على كل حساب."
        },
        {
          "en": "The salary was lower than before, and the title was smaller, but to Karim it felt like oxygen.",
          "ar": "المرتب كان أقل من قبل كده، والمسمى كان أصغر، بس بالنسبة لكريم حس إنه أكسجين."
        },
        {
          "en": "He accepted immediately and promised that any problem, however small, would be reported the same day.",
          "ar": "قبل على طول ووعد إن أي مشكلة، مهما كانت صغيرة، هتتبلغ في نفس اليوم."
        },
        {
          "en": "In his first months, he was almost too careful, checking invoices three times before signing anything.",
          "ar": "في أول شهور ليه، كان حريص زيادة تقريبًا، بيراجع الفواتير تلات مرات قبل ما يمضي على أي حاجة."
        },
        {
          "en": "His colleagues teased him gently, but they also began to trust his numbers completely.",
          "ar": "زمايله هزروا معاه بلطف، بس كمان بدأوا يثقوا في أرقامه تمامًا."
        },
        {
          "en": "When a supplier offered him a personal gift in exchange for a larger order, Karim refused and informed Mrs. Salim.",
          "ar": "لما مورد عرض عليه هدية شخصية مقابل طلبية أكبر، كريم رفض وبلغ مدام سليم."
        },
        {
          "en": "She thanked him publicly at a staff meeting, and he felt his face grow warm with unexpected pride.",
          "ar": "شكرته علنًا في اجتماع موظفين، وحس وشه بيسخن بفخر ماكانش متوقعه."
        },
        {
          "en": "Slowly, his responsibilities grew, not because he asked for promotion, but because his work earned it.",
          "ar": "على مهلها، مسؤولياته كبرت، مش عشان طلب ترقية، لكن عشان شغله استحقها."
        },
        {
          "en": "Two years later, he was training new employees and teaching them that bad news must travel faster than good news.",
          "ar": "بعد سنتين، كان بيدرب موظفين جداد ويعلمهم إن الأخبار الوحشة لازم تسافر أسرع من الأخبار الحلوة."
        },
        {
          "en": "He often said that hiding a problem is like hiding smoke; the fire only grows in the dark.",
          "ar": "كان بيقول كتير إن تخبية مشكلة زي تخبية دخان؛ النار بتكبر بس في الضلمة."
        },
        {
          "en": "At home, life was not richer than before, but it was calmer, closer, and more honest.",
          "ar": "في البيت، الحياة ماكانتش أغنى من قبل كده، بس كانت أهدى، وأقرب، وأصدق."
        },
        {
          "en": "Rana once asked him whether he would erase that terrible year if he could.",
          "ar": "رنا مرة سألته لو يقدر يمسح السنة الرهيبة دي لو يقدر."
        },
        {
          "en": "Karim thought for a while and answered that he would erase the lie, but not the lessons that followed.",
          "ar": "كريم فكر شوية وجاوب إنه كان هيمسح الكذبة، بس مش الدروس اللي جت بعدها."
        },
        {
          "en": "A second chance, he had learned, is not given in one moment; it is built quietly, day after day.",
          "ar": "فرصة تانية، زي ما اتعلم، مش بتتاخد في لحظة واحدة؛ هي بتتبني بهدوء، يوم ورا يوم."
        }
      ],
      "keyWords": [
        {
          "en": "career",
          "ar": "حياة مهنية"
        },
        {
          "en": "account",
          "ar": "حساب"
        },
        {
          "en": "director",
          "ar": "مدير"
        },
        {
          "en": "honesty",
          "ar": "صدق"
        },
        {
          "en": "budget",
          "ar": "ميزانية"
        },
        {
          "en": "supplier",
          "ar": "مورد"
        },
        {
          "en": "invoice",
          "ar": "فاتورة"
        },
        {
          "en": "promotion",
          "ar": "ترقية"
        }
      ],
      "question": {
        "q": "How did Karim rebuild trust after losing his job?",
        "qAr": "كريم بنى الثقة تاني إزاي بعد ما خسر شغله؟",
        "options": [
          "By hiding his mistake from everyone.",
          "By doing honest small jobs and telling the truth about his past.",
          "By moving to another country immediately."
        ],
        "answer": 1
      }
    },
    {
      "id": "the-village-bakery",
      "number": 45,
      "level": "B1",
      "title": "The Village Bakery",
      "titleAr": "مخبز القرية",
      "icon": "🍞",
      "summaryAr": "مخبز قديم في قرية صغيرة بيبقى قلب المكان وبيواجه خطر القفل.",
      "minutes": 9,
      "grammarIds": [
        "present-simple",
        "past-simple",
        "superlatives"
      ],
      "sentences": [
        {
          "en": "In the village of Kafr El Nour, the day did not really begin until the bakery opened its wooden shutters.",
          "ar": "في قرية كفر النور، اليوم ماكانش بيبدأ فعلًا غير لما المخبز يفتح الشبابيك الخشب بتاعته."
        },
        {
          "en": "Long before sunrise, the smell of warm bread travelled through the narrow streets and reached even the houses near the fields.",
          "ar": "قبل الشروق بكتير، ريحة العيش السخن كانت بتسافر في الشوارع الضيقة وتوصل حتى للبيوت اللي جنب الغيطان."
        },
        {
          "en": "The bakery belonged to Hajja Fatma, a widow in her seventies with strong hands and a memory sharper than any notebook.",
          "ar": "المخبز كان بتاع الحاجة فاطمة، أرملة في السبعينات بإيدين قوية وذاكرة أحدّ من أي نوتة."
        },
        {
          "en": "She knew who liked dark bread, who needed soft rolls for bad teeth, and who always forgot to bring money on Mondays.",
          "ar": "كانت عارفة مين بيحب العيش الغامق، ومين محتاج عيش طري عشان سنانه وحشة، ومين دايمًا بينسى يجيب فلوس يوم الاتنين."
        },
        {
          "en": "Her late husband had built the oven forty years earlier, using bricks that still held the heat perfectly.",
          "ar": "جوزها الله يرحمه بنى الفرن من أربعين سنة، مستخدم طوب لسه بيحتفظ بالحرارة بشكل مثالي."
        },
        {
          "en": "Every morning Fatma woke at three, washed, prayed, and walked to the bakery under a sky full of stars.",
          "ar": "كل يوم الصبح فاطمة كانت بتصحى الساعة تلاتة، وتتوضى، وتصلي، وتمشي للمخبز تحت سما مليانة نجوم."
        },
        {
          "en": "Her grandson Youssef, who was twenty-three, helped her mix the dough and carry the heavy sacks of flour.",
          "ar": "حفيدها يوسف، اللي كان عنده تلاتة وعشرين سنة، كان بيساعدها تعجن العجينة وتشيل شكاير الدقيق التقيلة."
        },
        {
          "en": "Youssef loved his grandmother, but he secretly dreamed of a job in the city with a computer and clean shoes.",
          "ar": "يوسف كان بيحب جدته، بس في سره كان بيحلم بشغل في المدينة بكمبيوتر وجزمة نضيفة."
        },
        {
          "en": "He was embarrassed by the flour on his clothes when his old school friends visited the village in summer.",
          "ar": "كان بيبقى مكسوف من الدقيق اللي على هدومه لما أصحابه بتوع المدرسة القدام يزوروا القرية في الصيف."
        },
        {
          "en": "Fatma noticed everything, of course, but she waited patiently for him to speak about his wishes himself.",
          "ar": "فاطمة كانت ملاحظة كل حاجة، طبعًا، بس استنت بصبر إنه يتكلم عن رغباته بنفسه."
        },
        {
          "en": "The bakery was more than a shop; it was the village’s living room, news office, and sometimes its court.",
          "ar": "المخبز كان أكتر من محل؛ كان أوضة معيشة القرية، ومكتب أخبارها، وساعات محكمتها."
        },
        {
          "en": "Farmers discussed the price of onions while waiting, and mothers exchanged advice about babies and school fees.",
          "ar": "الفلاحين كانوا بيناقشوا سعر البصل وهما مستنيين، والأمهات كانوا بيتبادلوا نصايح عن الأطفال ومصاريف المدرسة."
        },
        {
          "en": "If two neighbors argued over water or land, Fatma often settled the matter with tea and firm common sense.",
          "ar": "لو جارين اتخانقوا على مية أو أرض، فاطمة ساعات كانت بتحل الموضوع بشاي وحكمة حاسمة."
        },
        {
          "en": "Children pressed their faces to the warm window in winter and received the smallest broken roll for free.",
          "ar": "الأطفال كانوا بيلزقوا وشوشهم في الشباك الدافي في الشتا وياخدوا أصغر رغيف مكسور ببلاش."
        },
        {
          "en": "No one in the village could remember a wedding, funeral, or feast without bread from Fatma’s oven.",
          "ar": "محدش في القرية كان يقدر يفتكر فرح، أو جنازة، أو وليمة من غير عيش من فرن فاطمة."
        },
        {
          "en": "Then, one spring, a large company opened a modern supermarket on the main road outside the village.",
          "ar": "وبعدين، في ربيع، شركة كبيرة فتحت سوبر ماركت عصري على الطريق الرئيسي بره القرية."
        },
        {
          "en": "It sold bread in plastic bags, cheaper than Fatma’s, together with cheese, soap, phones, and bright sweets.",
          "ar": "كان بيبيع عيش في أكياس بلاستيك، أرخص من عيش فاطمة، مع جبنة وصابون وموبايلات وحلويات ملونة."
        },
        {
          "en": "Young families began driving there on Fridays, and the queue outside the bakery became shorter each week.",
          "ar": "العائلات الشابة بدأت تسوق لهناك يوم الجمعة، والطابور قدام المخبز بقى أقصر كل أسبوع."
        },
        {
          "en": "At the same time, the price of flour and gas rose, squeezing Fatma’s small profit from both sides.",
          "ar": "في نفس الوقت، سعر الدقيق والغاز زاد، وضغط على ربح فاطمة الصغير من الناحيتين."
        },
        {
          "en": "Youssef calculated the numbers one evening and realized that the bakery was now losing money.",
          "ar": "يوسف حسب الأرقام في ليلة واكتشف إن المخبز دلوقتي بيخسر فلوس."
        },
        {
          "en": "He suggested raising prices, but Fatma shook her head and thought of the poorest families in the village.",
          "ar": "اقترح يرفعوا الأسعار، بس فاطمة هزت راسها وفكرت في أفقر عائلات القرية."
        },
        {
          "en": "“Bread is not a luxury,” she said. “If people cannot buy it, we have failed before we begin.”",
          "ar": "«العيش مش رفاهية»، قالت. «لو الناس مش قادرة تشتريه، إحنا فشلنا قبل ما نبدأ»."
        },
        {
          "en": "For the first time, she spoke seriously about closing the bakery and selling the building.",
          "ar": "لأول مرة، اتكلمت بجدية عن قفل المخبز وبيع المبنى."
        },
        {
          "en": "The news spread through the village faster than the morning smell of bread ever had.",
          "ar": "الخبر انتشر في القرية أسرع من ريحة العيش الصباحية ما انتشرت عمرها."
        },
        {
          "en": "Old Hajj Salem arrived with his stick and asked whether the village was supposed to eat plastic now.",
          "ar": "الحاج سالم الكبير جه بعصايته وسأل لو القرية المفروض تاكل بلاستيك دلوقتي."
        },
        {
          "en": "A schoolteacher named Nour offered to organize a meeting in the bakery after the evening prayer.",
          "ar": "مدرسة اسمها نور عرضت تنظم اجتماع في المخبز بعد صلاة العشا."
        },
        {
          "en": "Almost forty people came, filling the small space between the oven, the shelves, and the sacks of flour.",
          "ar": "حوالي أربعين شخص جم، وملوا المكان الصغير بين الفرن والأرفف وشكاير الدقيق."
        },
        {
          "en": "Fatma listened while people described what the bakery meant to them, and her eyes filled with tears.",
          "ar": "فاطمة سمعت والناس بيوصفوا المخبز يعني إيه ليهم، وعينيها اتملت دموع."
        },
        {
          "en": "But kind words alone could not pay for flour, so the meeting turned to practical ideas.",
          "ar": "بس الكلام الطيب لوحده ماكانش يقدر يدفع تمن الدقيق، فالاجتماع اتحول لأفكار عملية."
        },
        {
          "en": "Nour suggested that the bakery should also sell homemade cheese, eggs, honey, and jam from village families.",
          "ar": "نور اقترحت إن المخبز يبيع كمان جبنة بيتي، وبيض، وعسل، ومربى من عائلات القرية."
        },
        {
          "en": "In that way, farmers would earn more, and customers could buy several things in one place.",
          "ar": "بالطريقة دي، الفلاحين هيكسبوا أكتر، والزباين يقدروا يشتروا حاجات كتير من مكان واحد."
        },
        {
          "en": "Youssef, surprising himself, proposed a small café corner with two tables and tea for people waiting.",
          "ar": "يوسف، مفاجئ نفسه، اقترح ركن قهوة صغير بترابيزتين وشاي للناس المستنية."
        },
        {
          "en": "He also offered to use his phone to take orders and to deliver bread to elderly people by bicycle.",
          "ar": "كمان عرض يستخدم موبايله ياخد طلبات ويوصل عيش للناس الكبيرة بالعجلة."
        },
        {
          "en": "A young mother asked for whole-grain bread and small cakes for children’s birthdays, which the supermarket did not make well.",
          "ar": "أم شابة طلبت عيش أسمر وكعك صغير لأعياد ميلاد الأطفال، اللي السوبر ماركت ماكانش بيعمله كويس."
        },
        {
          "en": "Fatma’s hands, everyone agreed, could make things that a factory would never understand.",
          "ar": "إيدين فاطمة، الكل اتفق، تقدر تعمل حاجات مصنع عمره ما هيفهمها."
        },
        {
          "en": "The village carpenter promised to build shelves and tables without payment, asking only for bread for a month.",
          "ar": "نجار القرية وعد يبني أرفف وترابيزات من غير أجر، طالب بس عيش لمدة شهر."
        },
        {
          "en": "The electrician repaired the old lights, and the painter offered to refresh the faded sign above the door.",
          "ar": "الكهربائي صلح الأنوار القديمة، والنقاش عرض يجدد اليافطة الباهتة اللي فوق الباب."
        },
        {
          "en": "Within two weeks, the bakery looked both older and newer: the same oven, but bright shelves full of local food.",
          "ar": "في أسبوعين، المخبز بقى شكله أقدم وأجدد في نفس الوقت: نفس الفرن، بس أرفف منورة مليانة أكل محلي."
        },
        {
          "en": "Youssef painted the menu on a board and wrote, in large letters, “Bread from our village, for our village.”",
          "ar": "يوسف رسم المنيو على لوحة وكتب، بحروف كبيرة، «عيش من قريتنا، لقريتنا»."
        },
        {
          "en": "On the first Friday, the queue returned, and this time people stayed to drink tea and talk.",
          "ar": "أول جمعة، الطابور رجع، والمرة دي الناس فضلت تشرب شاي وتتكلم."
        },
        {
          "en": "The supermarket was still cheaper for some things, but it could not offer Fatma’s memory or Nour’s honey.",
          "ar": "السوبر ماركت لسه كان أرخص في حاجات، بس ماكانش يقدر يقدم ذاكرة فاطمة أو عسل نور."
        },
        {
          "en": "Gradually the numbers improved, not dramatically, but enough to keep the oven burning every morning.",
          "ar": "على مهلها الأرقام اتحسنت، مش بشكل ضخم، بس كفاية تخلي الفرن شغال كل يوم الصبح."
        },
        {
          "en": "Youssef began learning accounting online at night and discovered that business could be as interesting as any city job.",
          "ar": "يوسف بدأ يتعلم محاسبة أونلاين بالليل واكتشف إن التجارة ممكن تبقى مثيرة زي أي شغل في المدينة."
        },
        {
          "en": "He designed a simple page for the bakery, and orders started arriving from the next village as well.",
          "ar": "صمم صفحة بسيطة للمخبز، والطلبات بدأت تيجي من القرية اللي جنبهم كمان."
        },
        {
          "en": "Fatma teased him that his clean computer had finally found honest work among the flour sacks.",
          "ar": "فاطمة هزرت معاه إن كمبيوتره النضيف أخيرًا لقى شغل شريف بين شكاير الدقيق."
        },
        {
          "en": "One evening she gave him the old recipe notebook, written in her husband’s careful handwriting.",
          "ar": "في ليلة ادته نوتة الوصفات القديمة، مكتوبة بخط جوزها الحريص."
        },
        {
          "en": "“I am not giving you the bakery,” she warned. “I am lending it to you, and I will be watching.”",
          "ar": "«أنا مش بديك المخبز»، حذرته. «أنا بسلفهولك، وهفضل مراقبة»."
        },
        {
          "en": "Youssef laughed and promised that the first loaf every morning would still be hers to taste.",
          "ar": "يوسف ضحك ووعد إن أول رغيف كل يوم الصبح هيفضل بتاعها تدوقه."
        },
        {
          "en": "Months passed, and the bakery became the center of a small network of village producers.",
          "ar": "شهور عدت، والمخبز بقى مركز شبكة صغيرة من منتجين القرية."
        },
        {
          "en": "Women who made jam at home now earned their own money, and farmers planned crops with the bakery in mind.",
          "ar": "الستات اللي كانوا بيعملوا مربى في البيت بقوا بيكسبوا فلوسهم الخاصة، والفلاحين خططوا محاصيلهم والمخبز في بالهم."
        },
        {
          "en": "When the supermarket manager visited one day, Fatma offered him tea and a warm roll without any bitterness.",
          "ar": "لما مدير السوبر ماركت زارهم في يوم، فاطمة قدمتله شاي ورغيف سخن من غير أي مرارة."
        },
        {
          "en": "He admitted, a little shyly, that his own children preferred her bread to the bread in his shop.",
          "ar": "اعترف، بخجل شوية، إن عياله نفسهم بيفضلوا عيشها على العيش اللي في محله."
        },
        {
          "en": "Fatma smiled and said there was room in the world for both, as long as each remembered whom it served.",
          "ar": "فاطمة ابتسمت وقالت إن فيه مكان في الدنيا للاتنين، طول ما كل واحد فاكر هو بيخدم مين."
        },
        {
          "en": "The village still begins its day with that smell, drifting over the fields before the sun is fully up.",
          "ar": "القرية لسه بتبدأ يومها بالريحة دي، منتشرة فوق الغيطان قبل ما الشمس تطلع على الآخر."
        },
        {
          "en": "And Youssef, with flour on his shoes, no longer feels embarrassed at all.",
          "ar": "ويوسف، والدقيق على جزمته، مابقاش بيحس بالإحراج خالص."
        }
      ],
      "keyWords": [
        {
          "en": "bakery",
          "ar": "مخبز"
        },
        {
          "en": "oven",
          "ar": "فرن"
        },
        {
          "en": "dough",
          "ar": "عجينة"
        },
        {
          "en": "flour",
          "ar": "دقيق"
        },
        {
          "en": "queue",
          "ar": "طابور"
        },
        {
          "en": "supermarket",
          "ar": "سوبر ماركت"
        },
        {
          "en": "profit",
          "ar": "ربح"
        },
        {
          "en": "recipe",
          "ar": "وصفة"
        }
      ],
      "question": {
        "q": "How did the village save the bakery?",
        "qAr": "القرية أنقذت المخبز إزاي؟",
        "options": [
          "By closing the supermarket by force.",
          "By adding local products, a café corner, and deliveries.",
          "By raising bread prices very high."
        ],
        "answer": 1
      }
    },
    {
      "id": "working-abroad",
      "number": 46,
      "level": "B1",
      "title": "Working Abroad",
      "titleAr": "الشغل بره البلد",
      "icon": "✈️",
      "summaryAr": "أحمد بيسافر يشتغل بره عشان مستقبل عيلته، وبيكتشف تمن الغربة الحقيقي.",
      "minutes": 9,
      "grammarIds": [
        "present-continuous",
        "going-to",
        "question-words"
      ],
      "sentences": [
        {
          "en": "When Ahmed received the job offer from a construction company in the Gulf, he read the email three times.",
          "ar": "لما أحمد جاله عرض الشغل من شركة مقاولات في الخليج، قرا الإيميل تلات مرات."
        },
        {
          "en": "The salary was almost four times what he earned at home, and the contract included housing and medical insurance.",
          "ar": "المرتب كان تقريبًا أربع أضعاف اللي بيكسبه في بلده، والعقد كان شامل سكن وتأمين طبي."
        },
        {
          "en": "He and his wife, Sara, had been dreaming of buying a small flat instead of paying rent forever.",
          "ar": "هو ومراته سارة كانوا بيحلموا يشتروا شقة صغيرة بدل ما يدفعوا إيجار على طول."
        },
        {
          "en": "Their daughter was five, their son was two, and Ahmed wanted to give them schools better than his own.",
          "ar": "بنتهم كان عندها خمس سنين، وابنهم سنتين، وأحمد كان عايز يديهم مدارس أحسن من مدارسه."
        },
        {
          "en": "Yet the contract was for three years, and family housing was not included during the first year.",
          "ar": "بس العقد كان لمدة تلات سنين، وسكن العيلة ماكانش شامل في أول سنة."
        },
        {
          "en": "That night Sara asked the question they were both avoiding: “What will this do to us?”",
          "ar": "في الليلة دي سارة سألت السؤال اللي الاتنين كانوا بيهربوا منه: «ده هيعمل فينا إيه؟»"
        },
        {
          "en": "They talked until two in the morning, listing hopes on one side of a page and fears on the other.",
          "ar": "اتكلموا لحد الساعة اتنين بالليل، وكتبوا الآمال على ناحية من الصفحة والمخاوف على الناحية التانية."
        },
        {
          "en": "Ahmed’s mother cried when she heard the news, then immediately began packing food he could not possibly take.",
          "ar": "أم أحمد عيطت لما سمعت الخبر، وبعدين على طول بدأت تحضر أكل هو مستحيل يقدر ياخده."
        },
        {
          "en": "His friends congratulated him with envy and jokes, calling him “the rich man” before he had earned anything.",
          "ar": "أصحابه باركوله بحسد وهزار، وسموه «الراجل الغني» قبل ما يكسب أي حاجة."
        },
        {
          "en": "At the airport, his daughter held his leg and asked why his suitcase was bigger than she was.",
          "ar": "في المطار، بنته مسكت رجله وسألت ليه شنطته أكبر منها."
        },
        {
          "en": "Ahmed promised to call every evening and to bring her a red bicycle when he returned.",
          "ar": "أحمد وعد يكلمها كل ليلة ويجيبلها عجلة حمرا لما يرجع."
        },
        {
          "en": "He smiled through the departure gate, but as soon as the family disappeared, he sat down and covered his face.",
          "ar": "ابتسم وهو بيعدي بوابة المغادرة، بس أول ما العيلة اختفت، قعد وغطى وشه."
        },
        {
          "en": "The new city was clean, bright, and extremely hot, with wide roads and buildings that seemed to touch the clouds.",
          "ar": "المدينة الجديدة كانت نضيفة، ومنورة، وحارة جدًا، بشوارع واسعة ومباني شكلها بيلمس السحاب."
        },
        {
          "en": "Ahmed shared a flat with three other engineers, each from a different country and each missing a different home.",
          "ar": "أحمد شارك شقة مع تلات مهندسين تانيين، كل واحد من بلد مختلفة وكل واحد وحشاه بلد مختلفة."
        },
        {
          "en": "Work began before sunrise to avoid the worst heat, and the site was loud with machines and shouted instructions.",
          "ar": "الشغل كان بيبدأ قبل الشروق عشان يتجنبوا أسوأ حر، والموقع كان صوته عالي بالمعدات والتعليمات اللي بتتقال بزعيق."
        },
        {
          "en": "Ahmed was good at his job, and his manager quickly noticed his calm way of solving problems.",
          "ar": "أحمد كان شاطر في شغله، ومديره لاحظ بسرعة طريقته الهادية في حل المشاكل."
        },
        {
          "en": "Within months he was responsible for a team of workers who spoke four languages between them.",
          "ar": "في شهور بقى مسؤول عن فريق عمال بيتكلموا أربع لغات بينهم."
        },
        {
          "en": "He learned to give instructions with drawings, gestures, and a few words in each man’s language.",
          "ar": "اتعلم يدي تعليمات برسومات، وإشارات، وكام كلمة بلغة كل راجل."
        },
        {
          "en": "The money arrived exactly on time, and Ahmed sent most of it home at the beginning of every month.",
          "ar": "الفلوس كانت بتوصل في معادها بالظبط، وأحمد كان بيبعت أغلبها البيت في أول كل شهر."
        },
        {
          "en": "Sara paid debts, repaired her parents’ roof, and began saving for the flat they had imagined.",
          "ar": "سارة سدت ديون، وصلحت سقف بيت أهلها، وبدأت تحوش للشقة اللي تخيلوها."
        },
        {
          "en": "On video calls, the children showed him drawings, lost teeth, and new words they had learned.",
          "ar": "في مكالمات الفيديو، الأطفال كانوا بيوروه رسومات، وسنان وقعت، وكلمات جديدة اتعلموها."
        },
        {
          "en": "Ahmed laughed and clapped through the screen, but after hanging up, the flat always felt very quiet.",
          "ar": "أحمد كان بيضحك ويسقف من ورا الشاشة، بس بعد ما يقفل، الشقة دايمًا كانت بتحس إنها هادية أوي."
        },
        {
          "en": "He missed ordinary things most: Sara’s tea, his mother’s soup, and the noise of his own street.",
          "ar": "كان وحشاه الحاجات العادية أكتر حاجة: شاي سارة، وشوربة أمه، ودوشة شارعه."
        },
        {
          "en": "Sometimes he cooked familiar food with his flatmates, and the kitchen filled with competing smells and stories.",
          "ar": "ساعات كان بيطبخ أكل مألوف مع زمايله في الشقة، والمطبخ يتملى روايح وحكايات متنافسة."
        },
        {
          "en": "They became a strange small family, celebrating birthdays and comforting whoever received bad news from home.",
          "ar": "بقوا عيلة صغيرة غريبة، بيحتفلوا بأعياد الميلاد ويواسوا اللي يجيله خبر وحش من بلده."
        },
        {
          "en": "When one flatmate’s father died, the others collected money for his ticket and sat with him until his flight.",
          "ar": "لما أبو واحد من زمايله مات، الباقيين جمعوا فلوس لتذكرته وقعدوا معاه لحد طيارته."
        },
        {
          "en": "Ahmed understood then that working abroad is a shared condition, not just a personal adventure.",
          "ar": "أحمد فهم وقتها إن الشغل بره حالة مشتركة، مش مجرد مغامرة شخصية."
        },
        {
          "en": "At home, Sara was carrying responsibilities that had once belonged to both of them.",
          "ar": "في البيت، سارة كانت شايلة مسؤوليات كانت زمان بتاعة الاتنين."
        },
        {
          "en": "She dealt with plumbers, school meetings, sick children, and relatives who asked when Ahmed was “finally” returning.",
          "ar": "اتعاملت مع سباكين، واجتماعات مدارس، وأطفال عيانين، وقرايب بيسألوا أحمد راجع «أخيرًا» إمتى."
        },
        {
          "en": "Some nights she felt proud of her independence, and other nights she felt angry at a screen instead of a husband.",
          "ar": "ليالي كانت بتحس بالفخر باستقلالها، وليالي تانية كانت بتحس بالغضب من شاشة بدل جوز."
        },
        {
          "en": "They learned to speak honestly on calls, even when the truth was uncomfortable or made them both cry.",
          "ar": "اتعلموا يتكلموا بصراحة في المكالمات، حتى لما الحقيقة تبقى مش مريحة أو تخلي الاتنين يعيطوا."
        },
        {
          "en": "Ahmed visited home after eleven months, carrying gifts and feeling nervous like a guest in his own house.",
          "ar": "أحمد زار البيت بعد حداشر شهر، شايل هدايا وحاسس بتوتر زي ضيف في بيته."
        },
        {
          "en": "His son hid behind Sara at first, because the man from the screen was suddenly real and very tall.",
          "ar": "ابنه استخبى ورا سارة في الأول، عشان الراجل اللي من الشاشة فجأة بقى حقيقي وطويل أوي."
        },
        {
          "en": "By the second day the boy was climbing on him, but Ahmed had already felt the small wound of that first moment.",
          "ar": "على تاني يوم الولد كان بيطلع عليه، بس أحمد كان حس فعلًا بالجرح الصغير بتاع اللحظة الأولى دي."
        },
        {
          "en": "The holiday passed in visits, meals, and repairs, and suddenly it was time to leave again.",
          "ar": "الأجازة عدت في زيارات، وأكل، وتصليحات، وفجأة جه وقت السفر تاني."
        },
        {
          "en": "At the airport his daughter did not cry this time; she simply asked him to keep his promises.",
          "ar": "في المطار بنته ماعيطتش المرة دي؛ ببساطة طلبت منه يوفي بوعوده."
        },
        {
          "en": "During the second year, the company offered Ahmed a promotion if he extended his contract for two more years.",
          "ar": "في السنة التانية، الشركة عرضت على أحمد ترقية لو مدد عقده سنتين كمان."
        },
        {
          "en": "The extra money could buy a bigger flat and pay for private school until the children finished.",
          "ar": "الفلوس الزيادة ممكن تشتري شقة أكبر وتدفع مدرسة خاصة لحد ما الأطفال يخلصوا."
        },
        {
          "en": "Ahmed wanted to accept immediately, but Sara asked him to think about what “enough” really meant.",
          "ar": "أحمد كان عايز يقبل على طول، بس سارة طلبت منه يفكر «كفاية» معناها إيه فعلًا."
        },
        {
          "en": "They had already reached their original goal, and every extra year had a price that money could not measure.",
          "ar": "هما وصلوا فعلًا لهدفهم الأصلي، وكل سنة زيادة كان ليها تمن الفلوس ماتقدرش تقيسه."
        },
        {
          "en": "His mother was getting older, his daughter was learning to read, and his son was starting school without him.",
          "ar": "أمه كانت بتكبر، وبنته كانت بتتعلم تقرا، وابنه كان بيبدأ مدرسة من غيره."
        },
        {
          "en": "Ahmed spoke to his manager and negotiated a different plan instead of a longer absence.",
          "ar": "أحمد اتكلم مع مديره واتفق على خطة مختلفة بدل غياب أطول."
        },
        {
          "en": "He would finish the third year, train a replacement, and then work for the company’s new office at home.",
          "ar": "هيخلص السنة التالتة، ويدرب بديل، وبعدين يشتغل في مكتب الشركة الجديد في بلده."
        },
        {
          "en": "The salary at home would be lower, but still better than before because of his foreign experience.",
          "ar": "المرتب في بلده هيبقى أقل، بس لسه أحسن من قبل كده عشان خبرته بره."
        },
        {
          "en": "His manager respected the decision, saying that a man who knows his priorities is easy to trust.",
          "ar": "مديره احترم القرار، وقال إن الراجل اللي عارف أولوياته سهل تثق فيه."
        },
        {
          "en": "In his final months abroad, Ahmed saved carefully and avoided the expensive habits of some colleagues.",
          "ar": "في شهوره الأخيرة بره، أحمد حوش بحرص وتجنب العادات الغالية بتاعة بعض زمايله."
        },
        {
          "en": "He had seen men earn fortunes and return with nothing except stories about restaurants and cars.",
          "ar": "شاف رجالة كسبوا ثروات ورجعوا من غير حاجة غير حكايات عن مطاعم وعربيات."
        },
        {
          "en": "He was determined that his years away would become a home, education, and security, not just memories.",
          "ar": "كان مصمم إن سنينه بعيد تبقى بيت، وتعليم، وأمان، مش مجرد ذكريات."
        },
        {
          "en": "When he finally returned, Sara and the children were waiting with a handmade sign at the airport.",
          "ar": "لما رجع أخيرًا، سارة والأطفال كانوا مستنيين بيافطة معمولة في البيت في المطار."
        },
        {
          "en": "His daughter ran to him first, and this time his son followed without hiding behind anyone.",
          "ar": "بنته جريت عليه الأول، والمرة دي ابنه مشي وراها من غير ما يستخبى ورا حد."
        },
        {
          "en": "The new flat was small but sunny, and Ahmed painted the children’s room himself over one long weekend.",
          "ar": "الشقة الجديدة كانت صغيرة بس مشمسة، وأحمد دهن أوضة الأطفال بنفسه في آخر أسبوع طويل."
        },
        {
          "en": "He still missed his flatmates and the strange city, and sometimes he missed the salary too.",
          "ar": "لسه كان وحشاه زمايله في الشقة والمدينة الغريبة، وساعات كان وحشاه المرتب كمان."
        },
        {
          "en": "But when his daughter read him a story at night, he knew exactly what his decision had bought.",
          "ar": "بس لما بنته قرتله حكاية بالليل، عرف بالظبط قراره اشترى إيه."
        },
        {
          "en": "He kept a photograph of his flatmates on his desk, a reminder that distance had also given him friendships.",
          "ar": "خلّى صورة زمايله في الشقة على مكتبه، تذكير إن البعد اداله صداقات كمان."
        },
        {
          "en": "Working abroad had given his family a future, and coming home had given that future a father inside it.",
          "ar": "الشغل بره ادى عيلته مستقبل، والرجوع للبيت ادى المستقبل ده أب جواه."
        }
      ],
      "keyWords": [
        {
          "en": "contract",
          "ar": "عقد"
        },
        {
          "en": "salary",
          "ar": "مرتب"
        },
        {
          "en": "insurance",
          "ar": "تأمين"
        },
        {
          "en": "departure",
          "ar": "مغادرة"
        },
        {
          "en": "promotion",
          "ar": "ترقية"
        },
        {
          "en": "experience",
          "ar": "خبرة"
        },
        {
          "en": "priority",
          "ar": "أولوية"
        },
        {
          "en": "security",
          "ar": "أمان"
        }
      ],
      "question": {
        "q": "Why did Ahmed refuse to extend his contract?",
        "qAr": "ليه أحمد رفض يمدد عقده؟",
        "options": [
          "He had reached his goal and wanted to be with his family.",
          "The company had closed down.",
          "He disliked all his colleagues."
        ],
        "answer": 0
      }
    },
    {
      "id": "the-last-letter",
      "number": 47,
      "level": "B1",
      "title": "The Last Letter",
      "titleAr": "الجواب الأخير",
      "icon": "✉️",
      "summaryAr": "جواب قديم بيظهر بعد سنين وبيغير فهم ليلى لعلاقة أمها وأبوها.",
      "minutes": 9,
      "grammarIds": [
        "past-simple",
        "possessives",
        "conjunctions"
      ],
      "sentences": [
        {
          "en": "After her mother died, Layla spent three weeks clearing the small flat where she had grown up.",
          "ar": "بعد ما أمها ماتت، ليلى قضت تلات أسابيع تفضي الشقة الصغيرة اللي كبرت فيها."
        },
        {
          "en": "Every drawer contained a life: buttons, photographs, medicine boxes, and notebooks filled with shopping lists.",
          "ar": "كل درج كان فيه حياة: زراير، وصور، وعلب دواء، ونوتات مليانة قوايم طلبات."
        },
        {
          "en": "Layla worked slowly, because throwing away an object sometimes felt like throwing away a memory.",
          "ar": "ليلى اشتغلت على مهلها، عشان رمي حاجة ساعات كان بيحسسها إنها بترمي ذكرى."
        },
        {
          "en": "Her father had died when she was twelve, and her mother had raised her alone with quiet determination.",
          "ar": "أبوها مات وهي عندها اتناشر سنة، وأمها ربتها لوحدها بعزيمة هادية."
        },
        {
          "en": "People described her mother as strong, practical, and not very romantic, a woman who trusted actions more than words.",
          "ar": "الناس وصفوا أمها إنها قوية، وعملية، ومش رومانسية أوي، ست بتثق في الأفعال أكتر من الكلام."
        },
        {
          "en": "Layla had accepted that description for years, although she sometimes wished her mother had spoken more about feelings.",
          "ar": "ليلى قبلت الوصف ده سنين، رغم إنها ساعات كانت تتمنى أمها اتكلمت أكتر عن المشاعر."
        },
        {
          "en": "On the last day, while moving an old sewing box, she heard something slide inside its wooden base.",
          "ar": "في آخر يوم، وهي بتحرك علبة خياطة قديمة، سمعت حاجة بتتزحلق جوه قاعدتها الخشب."
        },
        {
          "en": "Beneath a false bottom lay a bundle of letters tied with a faded blue ribbon.",
          "ar": "تحت قاعدة مخفية كان فيه رزمة جوابات مربوطة بشريطة زرقا باهتة."
        },
        {
          "en": "Layla sat on the floor among the boxes and untied the ribbon with trembling fingers.",
          "ar": "ليلى قعدت على الأرض بين العلب وفكت الشريطة بصوابع بتترعش."
        },
        {
          "en": "The letters were from her father to her mother, written during the two years he worked in another city.",
          "ar": "الجوابات كانت من أبوها لأمها، مكتوبة في السنتين اللي اشتغل فيهم في مدينة تانية."
        },
        {
          "en": "Layla had known about that period only as a difficult time when money was scarce and visits were rare.",
          "ar": "ليلى كانت عارفة الفترة دي بس كوقت صعب لما الفلوس كانت قليلة والزيارات نادرة."
        },
        {
          "en": "The first letter began simply: “My dear Samira, the room is cold, but your last message warmed it.”",
          "ar": "أول جواب بدأ ببساطة: «عزيزتي سميرة، الأوضة باردة، بس رسالتك الأخيرة دفتها»."
        },
        {
          "en": "Layla laughed through sudden tears, because she had never imagined her serious father writing such a sentence.",
          "ar": "ليلى ضحكت وسط دموع مفاجئة، عشان عمرها ما تخيلت أبوها الجدي بيكتب جملة زي دي."
        },
        {
          "en": "Letter after letter described his work, his loneliness, and his pride in the wife who managed everything at home.",
          "ar": "جواب ورا جواب وصف شغله، ووحدته، وفخره بالزوجة اللي كانت بتدير كل حاجة في البيت."
        },
        {
          "en": "He asked about Layla’s school, her cough, her drawings, and whether she still feared thunderstorms.",
          "ar": "سأل عن مدرسة ليلى، وكحتها، ورسوماتها، ولو لسه بتخاف من العواصف الرعدية."
        },
        {
          "en": "He apologized for missing her birthday and promised that the separation would build them a better life.",
          "ar": "اعتذر عن غيابه عن عيد ميلادها ووعد إن الفراق هيبنيلهم حياة أحسن."
        },
        {
          "en": "Between the practical news were small, tender details that Layla read again and again.",
          "ar": "بين الأخبار العملية كان فيه تفاصيل صغيرة وحنينة ليلى قرتها مرة ورا مرة."
        },
        {
          "en": "He remembered the exact way Samira laughed, the song she hummed while cooking, and the dress she wore on their first meeting.",
          "ar": "افتكر بالظبط طريقة ضحك سميرة، والأغنية اللي كانت بتدندنها وهي بتطبخ، والفستان اللي لبسته في أول مقابلة ليهم."
        },
        {
          "en": "Layla realized that her parents’ marriage had contained a private language she had never been invited to hear.",
          "ar": "ليلى أدركت إن جواز أهلها كان فيه لغة خاصة عمرها ما اتعزمت تسمعها."
        },
        {
          "en": "Children, she thought, often see their parents as functions—mother, father, provider—rather than as complete people.",
          "ar": "الأطفال، فكرت، ساعات بيشوفوا أهلهم كوظايف—أم، أب، عائل—بدل ما يشوفوهم ناس كاملين."
        },
        {
          "en": "At the bottom of the bundle was one envelope that looked different from all the others.",
          "ar": "في آخر الرزمة كان فيه ظرف شكله مختلف عن كل الباقيين."
        },
        {
          "en": "It was addressed in her mother’s handwriting, sealed, and marked with a date only one month before her death.",
          "ar": "كان مكتوب عليه بخط أمها، ومقفول، ومتعلم بتاريخ قبل موتها بشهر واحد بس."
        },
        {
          "en": "On the back, in small letters, Samira had written: “For Layla, when she finds the others.”",
          "ar": "على الضهر، بحروف صغيرة، سميرة كتبت: «لليلى، لما تلاقي الباقيين»."
        },
        {
          "en": "Layla held the envelope for a long time before she could bring herself to open it.",
          "ar": "ليلى مسكت الظرف وقت طويل قبل ما تقدر تفتحه."
        },
        {
          "en": "Inside were three pages, written slowly, with several words crossed out and rewritten more carefully.",
          "ar": "جوه كان فيه تلات صفحات، مكتوبين على مهل، وكلمات كتير متشطب عليها ومكتوبة تاني بحرص أكتر."
        },
        {
          "en": "Her mother began by saying that she had never been good at speaking about love while looking at a face.",
          "ar": "أمها بدأت تقول إنها عمرها ما كانت شاطرة في الكلام عن الحب وهي باصة في وش حد."
        },
        {
          "en": "Writing, she explained, had always been easier, because paper does not interrupt or become embarrassed.",
          "ar": "الكتابة، شرحت، دايمًا كانت أسهل، عشان الورق مش بيقاطع ولا بيتكسف."
        },
        {
          "en": "She described meeting Layla’s father at a bus stop during a rainstorm when both of them were young and poor.",
          "ar": "وصفت مقابلة أبو ليلى عند محطة أتوبيس في عاصفة مطر لما الاتنين كانوا شباب وفقرا."
        },
        {
          "en": "He had given her his umbrella and walked beside her getting wet, pretending not to notice at all.",
          "ar": "اداها الشمسية بتاعته ومشي جنبها وهو بيتبل، عامل نفسه مش واخد باله خالص."
        },
        {
          "en": "“I knew that day,” she wrote, “that kindness would matter more than excitement in a long life.”",
          "ar": "«عرفت اليوم ده»، كتبت، «إن الطيبة هتبقى أهم من الإثارة في حياة طويلة»."
        },
        {
          "en": "She wrote about their arguments, too, because she did not want Layla to inherit a perfect, false story.",
          "ar": "كتبت عن خناقاتهم كمان، عشان ماكانتش عايزة ليلى تورث حكاية كاملة وكدابة."
        },
        {
          "en": "They had disagreed about money, relatives, and how strictly to raise their daughter.",
          "ar": "اختلفوا على الفلوس، والقرايب، ومدى الشدة في تربية بنتهم."
        },
        {
          "en": "Once, after a terrible quarrel, her father slept at his brother’s house for two nights.",
          "ar": "مرة، بعد خناقة رهيبة، أبوها نام عند أخوه ليلتين."
        },
        {
          "en": "He returned with bread, an apology, and a leaking tap that he immediately began to repair.",
          "ar": "رجع بعيش، واعتذار، وحنفية بتسرب بدأ يصلحها على طول."
        },
        {
          "en": "“That was our love,” Samira wrote. “Not flowers every week, but returning, repairing, and staying.”",
          "ar": "«ده كان حبنا»، سميرة كتبت. «مش ورد كل أسبوع، لكن رجوع، وتصليح، وبقاء»."
        },
        {
          "en": "She explained why she had kept the letters hidden, even from Layla, for so many years.",
          "ar": "شرحت ليه خلت الجوابات مخفية، حتى عن ليلى، سنين كتير كده."
        },
        {
          "en": "After her husband’s death, reading them had been her private way of visiting him without disturbing anyone.",
          "ar": "بعد موت جوزها، قرايتهم كانت طريقتها الخاصة تزوره من غير ما تزعج حد."
        },
        {
          "en": "She feared that if others read them too soon, the words would become ordinary family property.",
          "ar": "خافت لو ناس تانية قروهم بدري أوي، الكلمات تبقى ملك عيلة عادي."
        },
        {
          "en": "But near the end of her life, she decided that Layla deserved to know the woman behind the mother.",
          "ar": "بس قرب آخر حياتها، قررت إن ليلى تستحق تعرف الست اللي ورا الأم."
        },
        {
          "en": "The letter asked Layla not to judge her own marriage by dramatic moments, but by daily kindness.",
          "ar": "الجواب طلب من ليلى ماتحكمش على جوازها بلحظات درامية، لكن بالطيبة اليومية."
        },
        {
          "en": "Layla had been married for six years and, in recent months, she and her husband had become polite strangers.",
          "ar": "ليلى كانت متجوزة من ست سنين، وفي الشهور الأخيرة، هي وجوزها بقوا غربا مهذبين."
        },
        {
          "en": "Work, children, and tiredness had filled their days, leaving little room for tenderness or real conversation.",
          "ar": "الشغل، والأطفال، والتعب ملوا أيامهم، وسابوا مكان قليل للحنية أو الكلام الحقيقي."
        },
        {
          "en": "Her mother, without knowing the details, seemed to be speaking directly into that quiet distance.",
          "ar": "أمها، من غير ما تعرف التفاصيل، شكلها كانت بتتكلم مباشرة في المسافة الهادية دي."
        },
        {
          "en": "“Do not wait for a crisis to say the important things,” Samira wrote near the end.",
          "ar": "«ماتستنيش أزمة عشان تقولي الحاجات المهمة»، سميرة كتبت قرب الآخر."
        },
        {
          "en": "“Say them while you are making tea, while you are well, while there is still ordinary time.”",
          "ar": "«قوليهم وإنتي بتعملي شاي، وإنتي كويسة، ولسه فيه وقت عادي»."
        },
        {
          "en": "The final lines thanked Layla for being the best part of a life that had not always been easy.",
          "ar": "السطور الأخيرة شكرت ليلى إنها أحسن جزء في حياة ماكانتش دايمًا سهلة."
        },
        {
          "en": "She asked her daughter to keep one letter, give copies to the grandchildren one day, and burn none of them.",
          "ar": "طلبت من بنتها تحتفظ بجواب واحد، وتدي نسخ للأحفاد في يوم، وماتحرقش أي واحد فيهم."
        },
        {
          "en": "Layla finished reading as the evening light turned the empty flat gold.",
          "ar": "ليلى خلصت قراية ونور المغرب بيحول الشقة الفاضية لدهبي."
        },
        {
          "en": "She called her husband, not to discuss boxes or keys, but simply to tell him she missed him.",
          "ar": "كلمت جوزها، مش عشان تناقش علب أو مفاتيح، لكن ببساطة تقوله إنه وحشها."
        },
        {
          "en": "There was a surprised silence, and then he said that he had been missing her for months without knowing how to begin.",
          "ar": "كان فيه صمت متفاجئ، وبعدين قال إنها وحشاه من شهور من غير ما يعرف يبدأ إزاي."
        },
        {
          "en": "That night they talked after the children slept, honestly and without the phones that usually stood between them.",
          "ar": "في الليلة دي اتكلموا بعد ما الأطفال ناموا، بصراحة ومن غير الموبايلات اللي عادة بتقف بينهم."
        },
        {
          "en": "Nothing was solved in one evening, but something closed had begun, carefully, to open again.",
          "ar": "مافيش حاجة اتحلت في ليلة واحدة، بس حاجة مقفولة بدأت، بحرص، تفتح تاني."
        },
        {
          "en": "Layla placed her mother’s letter in a frame, not on the wall, but inside a drawer she opens often.",
          "ar": "ليلى حطت جواب أمها في برواز، مش على الحيطة، لكن جوه درج بتفتحه كتير."
        },
        {
          "en": "She wanted the words close to daily life, where her mother had always believed love really lived.",
          "ar": "كانت عايزة الكلمات قريبة من الحياة اليومية، حيث أمها دايمًا آمنت إن الحب عايش فعلًا."
        },
        {
          "en": "She also began writing short notes to her own children, ordinary messages they might value when they were older.",
          "ar": "كمان بدأت تكتب ملاحظات قصيرة لعيالها، رسايل عادية ممكن يقدروها لما يكبروا."
        },
        {
          "en": "Some notes thanked them for small kindnesses, and others simply recorded what the family had eaten and laughed about.",
          "ar": "بعض الملاحظات شكرتهم على لطف صغير، وتانية ببساطة سجلت العيلة أكلت إيه وضحكت على إيه."
        },
        {
          "en": "Layla understood that a family archive is built not only from great events, but from attention paid every day.",
          "ar": "ليلى فهمت إن أرشيف العيلة بيتبني مش بس من أحداث كبيرة، لكن من اهتمام بيتدفع كل يوم."
        },
        {
          "en": "Sometimes, when she makes tea, she remembers the umbrella, the leaking tap, and the instruction to speak in ordinary time.",
          "ar": "ساعات، وهي بتعمل شاي، بتفتكر الشمسية، والحنفية اللي بتسرب، والتعليمة إنها تتكلم في الوقت العادي."
        }
      ],
      "keyWords": [
        {
          "en": "drawer",
          "ar": "درج"
        },
        {
          "en": "envelope",
          "ar": "ظرف"
        },
        {
          "en": "ribbon",
          "ar": "شريطة"
        },
        {
          "en": "separation",
          "ar": "فراق"
        },
        {
          "en": "quarrel",
          "ar": "خناقة"
        },
        {
          "en": "kindness",
          "ar": "طيبة"
        },
        {
          "en": "tender",
          "ar": "حنين"
        },
        {
          "en": "ordinary",
          "ar": "عادي"
        }
      ],
      "question": {
        "q": "What did Layla learn from her mother’s last letter?",
        "qAr": "ليلى اتعلمت إيه من جواب أمها الأخير؟",
        "options": [
          "That love lives in daily kindness and should be spoken in ordinary time.",
          "That her parents never argued.",
          "That letters should always be burned."
        ],
        "answer": 0
      }
    },
    {
      "id": "a-business-that-almost-failed",
      "number": 48,
      "level": "B1",
      "title": "A Business That Almost Failed",
      "titleAr": "مشروع كان هيقفل",
      "icon": "📉",
      "summaryAr": "شركة صغيرة للهدايا بتقرب من الإفلاس وبتتنقذ بقرارات صعبة وصادقة.",
      "minutes": 9,
      "grammarIds": [
        "past-simple",
        "quantifiers",
        "comparatives"
      ],
      "sentences": [
        {
          "en": "When Nabil and his sister Rania started their gift company, everyone told them it was a beautiful idea.",
          "ar": "لما نبيل وأخته رانيا بدأوا شركة الهدايا بتاعتهم، الكل قالهم إنها فكرة جميلة."
        },
        {
          "en": "They sold boxes of local products—honey, olive oil, handmade soap, and sweets—for weddings and company celebrations.",
          "ar": "كانوا بيبيعوا علب منتجات محلية—عسل، وزيت زتون، وصابون يدوي، وحلويات—للأفراح واحتفالات الشركات."
        },
        {
          "en": "Rania designed the boxes with great taste, and Nabil visited offices to persuade managers to place orders.",
          "ar": "رانيا صممت العلب بذوق كبير، ونبيل زار مكاتب عشان يقنع المديرين يعملوا طلبات."
        },
        {
          "en": "In the first year, orders grew quickly, and the small warehouse they rented was always full of activity.",
          "ar": "في أول سنة، الطلبات كبرت بسرعة، والمخزن الصغير اللي أجروه كان دايمًا مليان نشاط."
        },
        {
          "en": "They hired six workers, bought a delivery van, and began dreaming of a second branch in another city.",
          "ar": "وظفوا ست عمال، واشتروا عربية توصيل، وبدأوا يحلموا بفرع تاني في مدينة تانية."
        },
        {
          "en": "Success, however, made them careless in ways they did not notice at the time.",
          "ar": "النجاح، بس، خلاهم مهملين بطرق ماخدوش بالهم منها وقتها."
        },
        {
          "en": "They accepted every order, even small ones far away that cost more to deliver than they earned.",
          "ar": "قبلوا كل طلب، حتى الطلبات الصغيرة البعيدة اللي توصيلها بيكلف أكتر مما بتكسب."
        },
        {
          "en": "They bought large quantities of packaging because it looked elegant, without calculating how long it would sit in storage.",
          "ar": "اشتروا كميات كبيرة من مواد التغليف عشان شكلها أنيق، من غير ما يحسبوا هتفضل في المخزن قد إيه."
        },
        {
          "en": "Nabil offered generous discounts to important clients, sometimes before checking whether the company could afford them.",
          "ar": "نبيل قدم خصومات كبيرة لعملا مهمين، ساعات قبل ما يتأكد لو الشركة تقدر تتحملها."
        },
        {
          "en": "Rania kept creating new box designs, although some sold only a few units each month.",
          "ar": "رانيا فضلت تعمل تصميمات علب جديدة، رغم إن بعضها كان بيبيع وحدات قليلة بس كل شهر."
        },
        {
          "en": "Neither of them liked looking closely at the accounts, so they left that task to an accountant they rarely met.",
          "ar": "محدش فيهم كان بيحب يبص على الحسابات بدقة، فسيبوا المهمة دي لمحاسب نادرًا ما قابلوه."
        },
        {
          "en": "As long as money entered the bank, they assumed the business was healthy and growing.",
          "ar": "طول ما الفلوس بتدخل البنك، افتكروا إن المشروع صحي وبيكبر."
        },
        {
          "en": "Then a large hotel chain, their biggest client, cancelled its yearly order because of its own financial problems.",
          "ar": "وبعدين سلسلة فنادق كبيرة، أكبر عميل عندهم، لغت طلبها السنوي عشان مشاكلها المالية الخاصة."
        },
        {
          "en": "In the same month, the price of glass jars and cardboard rose sharply, and two suppliers demanded payment in advance.",
          "ar": "في نفس الشهر، سعر البرطمانات الإزاز والكرتون زاد جامد، وموردين اتنين طلبوا الدفع مقدمًا."
        },
        {
          "en": "Suddenly the company owed money to suppliers, to the landlord, and to the bank that had financed the van.",
          "ar": "فجأة الشركة بقى عليها فلوس لموردين، ولصاحب المكان، وللبنك اللي مول العربية."
        },
        {
          "en": "Nabil opened the accounts properly for the first time in months and felt physically sick.",
          "ar": "نبيل فتح الحسابات صح لأول مرة من شهور وحس إنه تعبان جسديًا."
        },
        {
          "en": "They had been losing money on almost a third of their orders without realizing it.",
          "ar": "كانوا بيخسروا فلوس في تقريبًا تلت طلباتهم من غير ما يدركوا."
        },
        {
          "en": "That night the brother and sister argued fiercely, each blaming the other for the choices that led there.",
          "ar": "في الليلة دي الأخ والأخت اتخانقوا جامد، كل واحد بيلوم التاني على الاختيارات اللي وصلتهم هناك."
        },
        {
          "en": "Rania accused Nabil of chasing big clients, and Nabil accused Rania of loving beauty more than profit.",
          "ar": "رانيا اتهمت نبيل إنه بيجري ورا عملا كبار، ونبيل اتهم رانيا إنها بتحب الجمال أكتر من الربح."
        },
        {
          "en": "After an hour of shouting, they sat in silence among the elegant boxes that suddenly looked like evidence.",
          "ar": "بعد ساعة زعيق، قعدوا في صمت بين العلب الأنيقة اللي فجأة شكلها بقى زي أدلة."
        },
        {
          "en": "Their mother, who had invested her small savings in the company, asked them one simple question.",
          "ar": "أمهم، اللي استثمرت تحويشها الصغير في الشركة، سألتهم سؤال بسيط واحد."
        },
        {
          "en": "“Do you want to save the business,” she said, “or do you want to win the argument?”",
          "ar": "«عايزين تنقذوا المشروع»، قالت، «ولا عايزين تكسبوا الخناقة؟»"
        },
        {
          "en": "The next morning they made a list of everything they owed and called each supplier personally.",
          "ar": "تاني يوم الصبح عملوا قايمة بكل اللي عليهم وكلموا كل مورد شخصيًا."
        },
        {
          "en": "Instead of hiding or making false promises, they explained the situation and proposed a realistic payment plan.",
          "ar": "بدل ما يستخبوا أو يعملوا وعود كدابة، شرحوا الوضع واقترحوا خطة دفع واقعية."
        },
        {
          "en": "Some suppliers were angry, but most respected the honesty and agreed to wait longer.",
          "ar": "بعض الموردين كانوا متعصبين، بس أغلبهم احترموا الصدق ووافقوا يستنوا أكتر."
        },
        {
          "en": "One small honey producer said she would rather be paid slowly than lose a good partner forever.",
          "ar": "منتجة عسل صغيرة قالت إنها تفضل تتقاضى على مهلها بدل ما تخسر شريك كويس للأبد."
        },
        {
          "en": "Then Nabil and Rania examined every product and asked a painful question: does this actually make money?",
          "ar": "وبعدين نبيل ورانيا فحصوا كل منتج وسألوا سؤال مؤلم: ده بيكسب فلوس فعلًا؟"
        },
        {
          "en": "They stopped half of their designs, including Rania’s favorite, which was beautiful but far too expensive to produce.",
          "ar": "وقفوا نص تصميماتهم، بما فيها المفضلة عند رانيا، اللي كانت جميلة بس غالية أوي في إنتاجها."
        },
        {
          "en": "They set a minimum order for distant deliveries and began charging honestly for transport.",
          "ar": "حطوا حد أدنى للطلب للتوصيلات البعيدة وبدأوا يحاسبوا على النقل بصدق."
        },
        {
          "en": "Discounts now required both signatures and a clear calculation written on the order form.",
          "ar": "الخصومات دلوقتي بقت محتاجة توقيعين وحساب واضح مكتوب على استمارة الطلب."
        },
        {
          "en": "The hardest conversation was with their six workers, whose salaries the company could no longer fully guarantee.",
          "ar": "أصعب محادثة كانت مع عمالهم الستة، اللي الشركة مابقتش تقدر تضمن مرتباتهم بالكامل."
        },
        {
          "en": "Nabil told them the truth, offered reduced hours instead of sudden dismissal, and promised weekly updates.",
          "ar": "نبيل قالهم الحقيقة، وعرض ساعات أقل بدل فصل مفاجئ، ووعد بتحديثات أسبوعية."
        },
        {
          "en": "Two workers left for other jobs, and the siblings helped them with references and final payments.",
          "ar": "عاملين مشيوا لشغلانات تانية، والأخوات ساعدوهم بمراجع ودفعات أخيرة."
        },
        {
          "en": "The remaining four stayed, partly from loyalty and partly because they believed the rescue plan could work.",
          "ar": "الأربعة الباقيين فضلوا، جزئيًا من الولاء وجزئيًا عشان آمنوا إن خطة الإنقاذ ممكن تنجح."
        },
        {
          "en": "Rania redesigned the main box using cheaper local materials without making it look poor or careless.",
          "ar": "رانيا أعادت تصميم العلبة الرئيسية مستخدمة مواد محلية أرخص من غير ما تخلي شكلها فقير أو مهمل."
        },
        {
          "en": "She discovered that customers cared more about the story of the producers than about imported ribbon.",
          "ar": "اكتشفت إن الزباين بيهتموا بحكاية المنتجين أكتر من الشريطة المستوردة."
        },
        {
          "en": "They began including a small card in each box introducing the farmer or maker behind every product.",
          "ar": "بدأوا يحطوا كارت صغير في كل علبة بيقدم الفلاح أو الصانع اللي ورا كل منتج."
        },
        {
          "en": "Nabil, meanwhile, stopped chasing only huge clients and visited small offices, clinics, and schools.",
          "ar": "نبيل، في نفس الوقت، بطل يجري ورا العملا الضخمين بس وزار مكاتب صغيرة، وعيادات، ومدارس."
        },
        {
          "en": "Smaller clients paid faster, complained less, and often returned several times a year.",
          "ar": "العملا الأصغر كانوا بيدفعوا أسرع، وبيشتكوا أقل، وساعات بيرجعوا كذا مرة في السنة."
        },
        {
          "en": "The siblings also learned to read their numbers every Friday, together, with tea and no phones.",
          "ar": "الأخوات كمان اتعلموا يقروا أرقامهم كل يوم جمعة، مع بعض، بشاي ومن غير موبايلات."
        },
        {
          "en": "At first those meetings were tense, because every number seemed to accuse somebody of a mistake.",
          "ar": "في الأول الاجتماعات دي كانت متوترة، عشان كل رقم شكله بيتهم حد بغلطة."
        },
        {
          "en": "Gradually they became a habit of care, like checking the health of a person you love.",
          "ar": "على مهلها بقت عادة اهتمام، زي ما تتطمن على صحة شخص بتحبه."
        },
        {
          "en": "Six months later, the company was smaller, but it was no longer losing money.",
          "ar": "بعد ست شهور، الشركة بقت أصغر، بس مابقتش بتخسر فلوس."
        },
        {
          "en": "They had paid half their debts, kept their best suppliers, and rebuilt trust with their workers.",
          "ar": "سدوا نص ديونهم، وحافظوا على أحسن موردينهم، وبنوا الثقة تاني مع عمالهم."
        },
        {
          "en": "A wedding planner who had heard their story began recommending them precisely because they were honest about limits.",
          "ar": "منظمة أفراح سمعت حكايتهم بدأت ترشحهم بالظبط عشان كانوا صادقين بخصوص حدودهم."
        },
        {
          "en": "When she asked for an impossible delivery date, they refused politely and suggested a realistic alternative.",
          "ar": "لما طلبت معاد توصيل مستحيل، رفضوا بأدب واقترحوا بديل واقعي."
        },
        {
          "en": "She later told them that this refusal was the reason she trusted them with her biggest clients.",
          "ar": "بعد كده قالتلهم إن الرفض ده كان سبب ثقتها فيهم مع أكبر عملائها."
        },
        {
          "en": "By the end of the second year, they hired back one of the workers who had left.",
          "ar": "على آخر السنة التانية، رجعوا وظفوا واحد من العمال اللي مشيوا."
        },
        {
          "en": "They did not open a second branch, and they no longer dreamed of growing at any cost.",
          "ar": "مافتحوش فرع تاني، ومابقوش يحلموا بالنمو بأي تمن."
        },
        {
          "en": "Instead, they built a reserve fund, enough to survive three quiet months without panic.",
          "ar": "بدل كده، بنوا صندوق احتياطي، كفاية يعدي تلات شهور هادية من غير ذعر."
        },
        {
          "en": "Rania kept one expensive design for special orders only, priced honestly for the work it required.",
          "ar": "رانيا خلت تصميم غالي واحد للطلبات الخاصة بس، متسعر بصدق على الشغل اللي بيحتاجه."
        },
        {
          "en": "Nabil still visits clients, but now he carries a calculator as proudly as he carries samples.",
          "ar": "نبيل لسه بيزور عملا، بس دلوقتي شايل آلة حاسبة بفخر زي ما شايل عينات."
        },
        {
          "en": "Their mother received her savings back with a small profit and a box designed only for her.",
          "ar": "أمهم استلمت تحويشها تاني بربح صغير وعلبة مصممة ليها بس."
        },
        {
          "en": "Inside was a card that said, “Thank you for asking the right question at the right time.”",
          "ar": "جوه كان فيه كارت بيقول: «شكرًا إنك سألتي السؤال الصح في الوقت الصح»."
        },
        {
          "en": "The business had almost failed, but failure had taught them what success had hidden.",
          "ar": "المشروع كان هيقفل، بس الفشل علمهم اللي النجاح خباه."
        },
        {
          "en": "They also created a simple emergency rule: no large purchase could be made without checking the reserve fund first.",
          "ar": "كمان عملوا قاعدة طوارئ بسيطة: مافيش شراء كبير يتعمل من غير مراجعة صندوق الاحتياطي الأول."
        },
        {
          "en": "New workers were told the story of the crisis during training, not as shame, but as a useful warning.",
          "ar": "العمال الجداد اتحكالهم حكاية الأزمة في التدريب، مش كخجل، لكن كتحذير مفيد."
        },
        {
          "en": "Rania said that a business, like a person, becomes trustworthy when it learns from the moment it nearly fell.",
          "ar": "رانيا قالت إن المشروع، زي الإنسان، بيبقى جدير بالثقة لما يتعلم من اللحظة اللي كان هيقع فيها."
        },
        {
          "en": "Nabil agreed, and added that survival was not the end of the story, but the beginning of a wiser one.",
          "ar": "نبيل وافق، وزود إن النجاة ماكانتش آخر الحكاية، لكن بداية حكاية أحكم."
        },
        {
          "en": "A beautiful idea, they learned, survives only when somebody is willing to look at the numbers with love and courage.",
          "ar": "فكرة جميلة، اتعلموا، بتعيش بس لما حد يبقى مستعد يبص على الأرقام بحب وشجاعة."
        }
      ],
      "keyWords": [
        {
          "en": "warehouse",
          "ar": "مخزن"
        },
        {
          "en": "supplier",
          "ar": "مورد"
        },
        {
          "en": "discount",
          "ar": "خصم"
        },
        {
          "en": "debt",
          "ar": "دين"
        },
        {
          "en": "accountant",
          "ar": "محاسب"
        },
        {
          "en": "packaging",
          "ar": "تغليف"
        },
        {
          "en": "reserve",
          "ar": "احتياطي"
        },
        {
          "en": "client",
          "ar": "عميل"
        }
      ],
      "question": {
        "q": "What mainly saved the business?",
        "qAr": "إيه اللي أنقذ المشروع أساسًا؟",
        "options": [
          "Borrowing more money without a plan.",
          "Honest talks with suppliers and cutting unprofitable products.",
          "Opening many new branches quickly."
        ],
        "answer": 1
      }
    },
    {
      "id": "the-house-by-the-sea",
      "number": 49,
      "level": "B1",
      "title": "The House by the Sea",
      "titleAr": "البيت اللي جنب البحر",
      "icon": "🌊",
      "summaryAr": "بيت قديم على البحر بيجمع إخوات متباعدين وبيفتح باب للمصالحة.",
      "minutes": 9,
      "grammarIds": [
        "past-simple",
        "there-is-are",
        "prepositions"
      ],
      "sentences": [
        {
          "en": "The house stood at the end of a sandy road, where the village gave up and the sea took over.",
          "ar": "البيت كان واقف في آخر طريق رملي، حيث القرية بتستسلم والبحر بياخد مكانه."
        },
        {
          "en": "Its blue shutters were faded, its garden was full of wild mint, and its roof leaked in exactly two places.",
          "ar": "شبابيكه الزرقا كانت باهتة، وجنينته كانت مليانة نعناع بري، وسقفه كان بيسرب في مكانين بالظبط."
        },
        {
          "en": "For forty summers, the Haddad family had gathered there, escaping the heat and noise of the city.",
          "ar": "لأربعين صيف، عيلة حداد كانت بتتجمع هناك، هربانة من حر ودوشة المدينة."
        },
        {
          "en": "Grandmother Salma ruled the house with a wooden spoon, a loud laugh, and strict rules about wet feet.",
          "ar": "الجدة سلمى كانت بتحكم البيت بمعلقة خشب، وضحكة عالية، وقواعد صارمة بخصوص الرجلين المبلولة."
        },
        {
          "en": "After she died, the house passed to her three children, who lived in different cities and rarely met.",
          "ar": "بعد ما ماتت، البيت راح لعيالها التلاتة، اللي عاشوا في مدن مختلفة ونادرًا ما اتقابلوا."
        },
        {
          "en": "Tarek, the eldest, was a doctor who believed every problem could be solved with a schedule.",
          "ar": "طارق، الكبير، كان دكتور بيؤمن إن كل مشكلة ممكن تتحل بجدول."
        },
        {
          "en": "Maha, the middle sister, was an artist who had not spoken to Tarek properly in almost five years.",
          "ar": "مها، الأخت الوسطانية، كانت فنانة ماكلمتش طارق كويس من حوالي خمس سنين."
        },
        {
          "en": "Their younger brother, Fadi, avoided conflict by agreeing with everyone and then doing nothing at all.",
          "ar": "أخوهم الصغير، فادي، كان بيهرب من الصراع بالموافقة على الكل وبعدين مايعملش حاجة خالص."
        },
        {
          "en": "The argument between Tarek and Maha had begun over their mother’s care during her final illness.",
          "ar": "الخناقة بين طارق ومها بدأت على رعاية أمهم في مرضها الأخير."
        },
        {
          "en": "Tarek had paid for nurses and medicine, while Maha had lived with Salma and cared for her daily.",
          "ar": "طارق دفع للممرضات والدواء، بينما مها عاشت مع سلمى واعتنت بيها يوميًا."
        },
        {
          "en": "Each believed the other had done the easier part, and grief turned that belief into bitterness.",
          "ar": "كل واحد افتكر إن التاني عمل الجزء الأسهل، والحزن حول الاعتقاد ده لمرارة."
        },
        {
          "en": "For years the house sat empty, visited only by a neighbor who opened the windows and checked the roof.",
          "ar": "لسنين البيت فضل فاضي، بيزوره بس جار بيفتح الشبابيك ويتطمن على السقف."
        },
        {
          "en": "Then a property developer offered the family a large amount of money for the land.",
          "ar": "وبعدين مطور عقاري عرض على العيلة مبلغ كبير مقابل الأرض."
        },
        {
          "en": "He planned to demolish the house and build luxury apartments with a swimming pool and private beach.",
          "ar": "كان بيخطط يهد البيت ويبني شقق فاخرة بحمام سباحة وشاطئ خاص."
        },
        {
          "en": "Tarek thought selling was sensible, since none of them had time to maintain an old house.",
          "ar": "طارق فكر إن البيع معقول، عشان محدش فيهم عنده وقت يصون بيت قديم."
        },
        {
          "en": "Maha was horrified, calling the house the last place where their mother still seemed present.",
          "ar": "مها اترعبت، وسمت البيت آخر مكان أمهم لسه شكلها حاضرة فيه."
        },
        {
          "en": "Fadi, as usual, said both views had merit and hoped the problem would solve itself.",
          "ar": "فادي، كالعادة، قال إن الرأيين ليهم قيمة وأمل إن المشكلة تحل نفسها."
        },
        {
          "en": "A lawyer informed them that all three signatures were required, so they had to meet and decide together.",
          "ar": "محامي بلغهم إن التلات توقيعات مطلوبة، فكان لازم يتقابلوا ويقرروا مع بعض."
        },
        {
          "en": "They agreed, reluctantly, to spend one weekend at the house before making any final decision.",
          "ar": "اتفقوا، على مضض، يقضوا آخر أسبوع واحد في البيت قبل ما ياخدوا أي قرار نهائي."
        },
        {
          "en": "Tarek arrived first with labeled bags, cleaning products, and a printed list of repairs.",
          "ar": "طارق وصل الأول بشنط متعلمة، ومنتجات تنضيف، وقايمة مطبوعة بالتصليحات."
        },
        {
          "en": "Maha arrived with paints, a guitar, and a stubborn expression that warned everyone not to start.",
          "ar": "مها وصلت بدهانات، وجيتار، وتعبير عنيد بيحذر الكل مايبدأوش."
        },
        {
          "en": "Fadi arrived late with too much food, hoping that grilled fish could prevent a family war.",
          "ar": "فادي وصل متأخر بأكل كتير أوي، آمل إن السمك المشوي يقدر يمنع حرب عائلية."
        },
        {
          "en": "The house smelled of salt, dust, and the dried herbs Salma had hung in the kitchen years ago.",
          "ar": "البيت كانت ريحته ملح، وتراب، والأعشاب المجففة اللي سلمى علقتها في المطبخ من سنين."
        },
        {
          "en": "In the living room, photographs covered one wall: weddings, babies, picnics, and Salma laughing in a red scarf.",
          "ar": "في أوضة المعيشة، الصور غطت حيطة واحدة: أفراح، وأطفال، ونزهات، وسلمى بتضحك بإيشارب أحمر."
        },
        {
          "en": "The three siblings stood before the wall in silence, each finding a younger version of themselves.",
          "ar": "الإخوات التلاتة وقفوا قدام الحيطة في صمت، كل واحد بيلاقي نسخة أصغر من نفسه."
        },
        {
          "en": "That evening they cooked together, awkwardly at first, dividing tasks as they had done as children.",
          "ar": "في الليلة دي طبخوا مع بعض، بحرج في الأول، وقسموا المهام زي ما كانوا بيعملوا وهما أطفال."
        },
        {
          "en": "Tarek chopped onions with surgical precision, Maha seasoned without measuring, and Fadi burned the bread slightly.",
          "ar": "طارق قطع البصل بدقة جراحية، ومها تبلت من غير قياس، وفادي حرق العيش شوية."
        },
        {
          "en": "When Maha laughed at the burned bread, Tarek realized he had missed that sound more than he admitted.",
          "ar": "لما مها ضحكت على العيش المحروق، طارق أدرك إن الصوت ده وحشه أكتر مما اعترف."
        },
        {
          "en": "After dinner, the developer’s offer lay on the table between them like an unwelcome guest.",
          "ar": "بعد العشا، عرض المطور كان على الترابيزة بينهم زي ضيف مش مرحب بيه."
        },
        {
          "en": "Tarek presented the numbers calmly: repairs, taxes, insurance, and the value of the land.",
          "ar": "طارق قدم الأرقام بهدوء: تصليحات، وضرايب، وتأمين، وقيمة الأرض."
        },
        {
          "en": "Maha answered that some things lose their value precisely when you put a price on them.",
          "ar": "مها ردت إن بعض الحاجات بتفقد قيمتها بالظبط لما تحط عليها سعر."
        },
        {
          "en": "Voices rose, old accusations returned, and Fadi quietly left to walk along the dark beach.",
          "ar": "الأصوات عليت، والاتهامات القديمة رجعت، وفادي مشي بهدوء يتمشى على الشاطئ الضلمة."
        },
        {
          "en": "He returned an hour later with wet shoes and a decision he had avoided for years.",
          "ar": "رجع بعد ساعة بجزمة مبلولة وقرار هرب منه سنين."
        },
        {
          "en": "“I have been silent because I wanted peace,” he said, “but my silence helped nobody.”",
          "ar": "«أنا كنت ساكت عشان كنت عايز سلام»، قال، «بس سكوتي ماساعدش حد»."
        },
        {
          "en": "He told Tarek that paying bills had been necessary but not the same as being present.",
          "ar": "قال لطارق إن دفع الفواتير كان ضروري بس مش زي الحضور."
        },
        {
          "en": "He told Maha that her care had been heroic, but that refusing all help had made her resentful.",
          "ar": "قال لمها إن رعايتها كانت بطولية، بس رفض كل مساعدة خلاها مليانة استياء."
        },
        {
          "en": "Both siblings stared at him, shocked less by the words than by the fact that Fadi had spoken them.",
          "ar": "الإخوات الاتنين بصوا ليه، مصدومين مش من الكلام قد ما من حقيقة إن فادي قاله."
        },
        {
          "en": "Then, slowly, the real conversation began, the one they should have had beside their mother’s bed.",
          "ar": "وبعدين، على مهلها، المحادثة الحقيقية بدأت، اللي كان المفروض يعملوها جنب سرير أمهم."
        },
        {
          "en": "Tarek admitted that hospitals had taught him to fix things, and he had not known how to simply sit with dying.",
          "ar": "طارق اعترف إن المستشفيات علمته يصلح الحاجات، وإنه ماكانش عارف إزاي يقعد بس مع الموت."
        },
        {
          "en": "Maha admitted that she had guarded her mother jealously, because being needed gave her grief a purpose.",
          "ar": "مها اعترفت إنها حمت أمها بغيرة، عشان كونها مطلوبة ادى حزنها هدف."
        },
        {
          "en": "They cried, not elegantly, and the sea outside continued its patient work against the shore.",
          "ar": "عيطوا، مش بأناقة، والبحر بره كمل شغله الصبور ضد الشاطئ."
        },
        {
          "en": "No decision about the house was made that night, but something more important had been repaired.",
          "ar": "مافيش قرار بخصوص البيت اتاخد الليلة دي، بس حاجة أهم اتصلحت."
        },
        {
          "en": "The next morning they walked through the house together, room by room, with fresh eyes.",
          "ar": "تاني يوم الصبح مشيوا في البيت مع بعض، أوضة أوضة، بعيون جديدة."
        },
        {
          "en": "The roof needed work, the kitchen was old, but the bones of the house were strong.",
          "ar": "السقف كان محتاج شغل، والمطبخ كان قديم، بس هيكل البيت كان قوي."
        },
        {
          "en": "Maha proposed turning the house into a small summer place for artists and writers, rented at modest prices.",
          "ar": "مها اقترحت تحويل البيت لمكان صيفي صغير للفنانين والكتاب، يتأجر بأسعار متواضعة."
        },
        {
          "en": "Tarek, to everyone’s surprise, began calculating how such a plan could cover taxes and repairs.",
          "ar": "طارق، لمفاجأة الكل، بدأ يحسب خطة زي دي ممكن تغطي الضرايب والتصليحات إزاي."
        },
        {
          "en": "Fadi offered to manage bookings, finally choosing a role instead of avoiding one.",
          "ar": "فادي عرض يدير الحجوزات، أخيرًا بيختار دور بدل ما يهرب منه."
        },
        {
          "en": "They would keep three weeks every summer for the family, when children and grandchildren could gather again.",
          "ar": "هيحتفظوا بتلات أسابيع كل صيف للعيلة، لما الأطفال والأحفاد يقدروا يتجمعوا تاني."
        },
        {
          "en": "The developer was politely refused, and Tarek himself made the call without any bitterness.",
          "ar": "المطور اترفض بأدب، وطارق نفسه عمل المكالمة من غير أي مرارة."
        },
        {
          "en": "Over the following months, repairs proceeded slowly, funded by rent from the first guests.",
          "ar": "على الشهور اللي بعد كده، التصليحات مشيت على مهلها، ممولة من إيجار أول ضيوف."
        },
        {
          "en": "A poet finished a book in Salma’s old room, and a painter left a canvas of the blue shutters as payment.",
          "ar": "شاعر خلص كتاب في أوضة سلمى القديمة، ورسام ساب لوحة للشبابيك الزرقا كدفع."
        },
        {
          "en": "Neighbors who had feared luxury apartments began bringing vegetables, fish, and news to the house again.",
          "ar": "الجيران اللي خافوا من الشقق الفاخرة بدأوا يجيبوا خضار، وسمك، وأخبار للبيت تاني."
        },
        {
          "en": "In August, the whole family gathered for the first time in years, filling the garden with tables and noise.",
          "ar": "في أغسطس، العيلة كلها اتجمعت لأول مرة من سنين، وملت الجنينة ترابيزات ودوشة."
        },
        {
          "en": "Maha hung a new photograph on the wall: three middle-aged siblings, arms around each other, laughing.",
          "ar": "مها علقت صورة جديدة على الحيطة: تلات إخوات في منتصف العمر، دراعاتهم حوالين بعض، بيضحكوا."
        },
        {
          "en": "Tarek looked at it and said their mother would have approved of the house, and probably of them too.",
          "ar": "طارق بص ليها وقال إن أمهم كانت هتوافق على البيت، وغالبًا عليهم هما كمان."
        },
        {
          "en": "In winter, when guests were few, the siblings took turns checking the house and sending each other photographs.",
          "ar": "في الشتا، لما الضيوف كانوا قليلين، الإخوات تناوبوا يتطمنوا على البيت ويبعتوا لبعض صور."
        },
        {
          "en": "The old neighbor who had guarded it for years now received rent-free weekends there with his grandchildren.",
          "ar": "الجار القديم اللي حرسه سنين بقى بياخد آخر أسبوع ببلاش هناك مع أحفاده."
        },
        {
          "en": "Maha painted the garden wall with small blue waves, and Tarek pretended to object before helping her finish.",
          "ar": "مها دهنت حيطة الجنينة بموجات زرقا صغيرة، وطارق عمل نفسه معترض قبل ما يساعدها تخلص."
        },
        {
          "en": "Fadi kept the booking notebook carefully, proving to everyone, including himself, that he could be relied upon.",
          "ar": "فادي حافظ على نوتة الحجوزات بحرص، مثبت للكل، بما فيهم نفسه، إنه ممكن يعتمد عليه."
        },
        {
          "en": "The roof still leaks in one place, but now somebody always knows, and somebody always comes to fix it.",
          "ar": "السقف لسه بيسرب في مكان واحد، بس دلوقتي حد دايمًا عارف، وحد دايمًا بييجي يصلحه."
        }
      ],
      "keyWords": [
        {
          "en": "shutters",
          "ar": "شبابيك"
        },
        {
          "en": "developer",
          "ar": "مطور عقاري"
        },
        {
          "en": "demolish",
          "ar": "يهد"
        },
        {
          "en": "grief",
          "ar": "حزن"
        },
        {
          "en": "bitterness",
          "ar": "مرارة"
        },
        {
          "en": "lawyer",
          "ar": "محامي"
        },
        {
          "en": "shore",
          "ar": "شاطئ"
        },
        {
          "en": "canvas",
          "ar": "لوحة"
        }
      ],
      "question": {
        "q": "What did the siblings decide to do with the house?",
        "qAr": "الإخوات قرروا يعملوا إيه بالبيت؟",
        "options": [
          "Sell it to the developer.",
          "Keep it and rent it modestly to artists and writers.",
          "Leave it empty forever."
        ],
        "answer": 1
      }
    },
    {
      "id": "learning-english-at-forty",
      "number": 50,
      "level": "B1",
      "title": "Learning English at Forty",
      "titleAr": "تعلم الإنجليزي في الأربعين",
      "icon": "📚",
      "summaryAr": "في سن الأربعين، هالة بتبدأ تتعلم إنجليزي وبتكتشف إن العمر مش عائق.",
      "minutes": 9,
      "grammarIds": [
        "present-simple",
        "can-could",
        "frequency-adverbs"
      ],
      "sentences": [
        {
          "en": "On her fortieth birthday, Hala received flowers, a cake, and a question she could not stop thinking about.",
          "ar": "في عيد ميلادها الأربعين، هالة جالها ورد، وتورتة، وسؤال ماقدرتش تبطل تفكير فيه."
        },
        {
          "en": "Her teenage daughter, who was preparing for an English exam, asked why Hala had never learned the language properly.",
          "ar": "بنتها المراهقة، اللي كانت بتجهز لامتحان إنجليزي، سألت ليه هالة عمرها ما اتعلمت اللغة كويس."
        },
        {
          "en": "Hala laughed and gave the usual answers: school was bad, work was busy, and children took all her time.",
          "ar": "هالة ضحكت وادت الإجابات المعتادة: المدرسة كانت وحشة، والشغل كان زحمة، والأطفال خدوا كل وقتها."
        },
        {
          "en": "All of that was true, but underneath there was another truth she rarely admitted, even to herself.",
          "ar": "كل ده كان صح، بس تحته كان فيه حقيقة تانية نادرًا ما اعترفت بيها، حتى لنفسها."
        },
        {
          "en": "At school she had been ashamed of her pronunciation, and classmates had laughed when she read aloud.",
          "ar": "في المدرسة كانت مكسوفة من نطقها، وزمايلها ضحكوا لما قرت بصوت عالي."
        },
        {
          "en": "Since then, English had felt like a door marked “for other people”: younger, smarter, braver people.",
          "ar": "من وقتها، الإنجليزي حسسها إنه باب مكتوب عليه «لناس تانية»: ناس أصغر، وأذكى، وأشجع."
        },
        {
          "en": "Yet her job at a logistics company was changing, and more emails and meetings now arrived in English.",
          "ar": "بس شغلها في شركة لوجستيات كان بيتغير، وإيميلات واجتماعات أكتر دلوقتي بتيجي بالإنجليزي."
        },
        {
          "en": "She understood fragments, guessed the rest, and felt her confidence shrink whenever a foreign client called.",
          "ar": "كانت بتفهم أجزاء، وتخمن الباقي، وتحس ثقتها بتصغر كل ما عميل أجنبي يكلمها."
        },
        {
          "en": "Younger colleagues, some half her age, spoke easily and were chosen for projects she knew she could lead.",
          "ar": "زمايل أصغر، بعضهم نص سنها، كانوا بيتكلموا بسهولة وبيتختاروا لمشاريع هي عارفة إنها تقدر تقودها."
        },
        {
          "en": "That birthday night, after the guests left, Hala searched for English courses for adults on her phone.",
          "ar": "ليلة عيد الميلاد دي، بعد ما الضيوف مشيوا، هالة دورت على كورسات إنجليزي للكبار على موبايلها."
        },
        {
          "en": "She found a small evening class near her home, taught by a teacher who specialized in “late beginners.”",
          "ar": "لقت فصل مسائي صغير قريب من بيتها، بيدرسه مدرس متخصص في «المبتدئين المتأخرين»."
        },
        {
          "en": "The phrase made her smile, because it suggested that beginning late was still beginning.",
          "ar": "العبارة خلتها تبتسم، عشان اقترحت إن البداية المتأخرة لسه بداية."
        },
        {
          "en": "Before she could change her mind, she registered and paid for the first month.",
          "ar": "قبل ما تغير رأيها، سجلت ودفعت أول شهر."
        },
        {
          "en": "On the first evening, she almost turned back at the classroom door, certain everyone would be twenty.",
          "ar": "أول ليلة، تقريبًا رجعت عند باب الفصل، متأكدة إن الكل هيبقى عنده عشرين سنة."
        },
        {
          "en": "Inside she found a taxi driver, a grandmother, two nurses, a shop owner, and a retired engineer.",
          "ar": "جوه لقت سواق تاكسي، وجدة، وممرضتين، وصاحب محل، ومهندس متقاعد."
        },
        {
          "en": "The youngest student was thirty-five, and the oldest was sixty-eight and preparing to visit her son abroad.",
          "ar": "أصغر طالب كان عنده خمسة وتلاتين سنة، وأكبرهم كان عندها تمانية وستين وبتجهز تزور ابنها بره."
        },
        {
          "en": "Their teacher, Mr. Farouk, began not with grammar rules, but with a question in simple English.",
          "ar": "مدرسهم، الأستاذ فاروق، بدأ مش بقواعد نحو، لكن بسؤال بإنجليزي بسيط."
        },
        {
          "en": "“Why are you here?” he asked, and he waited patiently while each person built an answer.",
          "ar": "«إنتوا هنا ليه؟» سأل، واستنى بصبر وكل شخص بيبني إجابة."
        },
        {
          "en": "Hala said, slowly, “I am here because I am tired of being afraid.”",
          "ar": "هالة قالت، على مهلها، «أنا هنا عشان تعبت من الخوف»."
        },
        {
          "en": "The class applauded, not because the sentence was perfect, but because everyone understood it completely.",
          "ar": "الفصل سقف، مش عشان الجملة كانت كاملة، لكن عشان الكل فهمها تمامًا."
        },
        {
          "en": "Mr. Farouk explained that adults learn differently from children, and that this was not a disadvantage.",
          "ar": "الأستاذ فاروق شرح إن الكبار بيتعلموا بشكل مختلف عن الأطفال، وإن ده مش عيب."
        },
        {
          "en": "Adults, he said, have reasons, experience, and discipline, if they can defeat embarrassment.",
          "ar": "الكبار، قال، عندهم أسباب، وخبرة، وانضباط، لو قدروا يهزموا الإحراج."
        },
        {
          "en": "He forbade laughing at mistakes and required everyone to speak in every lesson, however briefly.",
          "ar": "منع الضحك على الغلطات وطلب من الكل يتكلم في كل درس، مهما كان باختصار."
        },
        {
          "en": "Hala began a daily routine that fit into the cracks of her busy life.",
          "ar": "هالة بدأت روتين يومي يناسب شقوق حياتها الزحمة."
        },
        {
          "en": "She listened to short English recordings while cooking and repeated sentences while walking to the bus.",
          "ar": "سمعت تسجيلات إنجليزي قصيرة وهي بتطبخ وكررت جمل وهي ماشية للأتوبيس."
        },
        {
          "en": "She labeled objects in her kitchen with sticky notes, to her family’s amusement and occasional confusion.",
          "ar": "علمت الحاجات في مطبخها بملاحظات لاصقة، لتسلية عيلتها وحيرتهم ساعات."
        },
        {
          "en": "Her daughter became her secret coach, correcting pronunciation gently and celebrating small victories.",
          "ar": "بنتها بقت مدربتها السرية، بتصحح النطق بلطف وبتحتفل بانتصارات صغيرة."
        },
        {
          "en": "In return, Hala helped her daughter with history essays, and the exchange made them closer.",
          "ar": "في المقابل، هالة ساعدت بنتها في مقالات التاريخ، والتبادل قربهم أكتر."
        },
        {
          "en": "Progress was real but uneven, and some weeks Hala felt she was forgetting faster than learning.",
          "ar": "التقدم كان حقيقي بس مش متساوي، وأسابيع هالة حست إنها بتنسى أسرع مما بتتعلم."
        },
        {
          "en": "Verb tenses tangled in her head, and listening to fast speakers still felt like chasing a train.",
          "ar": "أزمنة الأفعال اتلخبطت في دماغها، وسماع المتكلمين السريعين لسه حسسها إنها بتجري ورا قطر."
        },
        {
          "en": "Once, in class, she froze completely while describing her job and wanted to disappear.",
          "ar": "مرة، في الفصل، اتجمدت تمامًا وهي بتوصف شغلها وعايزة تختفي."
        },
        {
          "en": "Mr. Farouk simply waited, then offered the first word, and the sentence slowly returned to her.",
          "ar": "الأستاذ فاروق ببساطة استنى، وبعدين قدم أول كلمة، والجملة رجعتلها على مهلها."
        },
        {
          "en": "“Freezing is not failing,” he told the class. “It is your brain searching for a new road.”",
          "ar": "«التجمد مش فشل»، قال للفصل. «ده مخك بيدور على طريق جديد»."
        },
        {
          "en": "Hala wrote that sentence in her notebook and read it whenever frustration visited her.",
          "ar": "هالة كتبت الجملة دي في نوتتها وقرتها كل ما الإحباط يزورها."
        },
        {
          "en": "After three months, she answered a work email in English without asking a colleague to check it first.",
          "ar": "بعد تلات شهور، ردت على إيميل شغل بالإنجليزي من غير ما تطلب من زميل يراجعه الأول."
        },
        {
          "en": "The email was short and contained one small mistake, but the client understood and replied warmly.",
          "ar": "الإيميل كان قصير وفيه غلطة صغيرة واحدة، بس العميل فهم ورد بود."
        },
        {
          "en": "Hala printed it and kept it in her drawer, like a certificate nobody else would understand.",
          "ar": "هالة طبعته وخلته في درجها، زي شهادة محدش تاني هيفهمها."
        },
        {
          "en": "Her manager noticed her growing confidence and invited her to join a call with a supplier abroad.",
          "ar": "مديرها لاحظ ثقتها اللي بتكبر وعزمها تنضم لمكالمة مع مورد بره."
        },
        {
          "en": "Hala prepared for two days, writing key phrases and practicing possible questions with her daughter.",
          "ar": "هالة جهزت ليومين، وكتبت عبارات أساسية واتدربت على أسئلة محتملة مع بنتها."
        },
        {
          "en": "During the call she understood most of the discussion and asked two clear questions herself.",
          "ar": "في المكالمة فهمت أغلب النقاش وسألت سؤالين واضحين بنفسها."
        },
        {
          "en": "When the supplier said, “Good point, Hala,” she had to stop herself from smiling too widely.",
          "ar": "لما المورد قال، «نقطة كويسة يا هالة»، اضطرت تمنع نفسها تبتسم جامد أوي."
        },
        {
          "en": "That evening she told her class, and the grandmother hugged her as if she had won a medal.",
          "ar": "في الليلة دي قالت لفصلها، والجدة حضنتها كأنها كسبت ميدالية."
        },
        {
          "en": "The class had become more than lessons; it was a group of adults proving something to themselves together.",
          "ar": "الفصل بقى أكتر من دروس؛ كان مجموعة كبار بيثبتوا حاجة لنفسهم مع بعض."
        },
        {
          "en": "They shared job news, family stories, and strategies for remembering words that refused to stay.",
          "ar": "شاركوا أخبار الشغل، وحكايات العيلة، واستراتيجيات لتذكر كلمات رفضت تفضل."
        },
        {
          "en": "The taxi driver practiced with foreign passengers, and the shop owner rewrote his signs in two languages.",
          "ar": "سواق التاكسي اتدرب مع ركاب أجانب، وصاحب المحل كتب يافطاته تاني بلغتين."
        },
        {
          "en": "At the end of the year, Mr. Farouk organized a small presentation evening for families and friends.",
          "ar": "في آخر السنة، الأستاذ فاروق نظم ليلة عرض صغيرة للعائلات والأصحاب."
        },
        {
          "en": "Each student had to speak for three minutes in English about a subject they loved.",
          "ar": "كل طالب كان لازم يتكلم تلات دقايق بالإنجليزي عن موضوع بيحبه."
        },
        {
          "en": "Hala chose to talk about her grandmother’s cooking and the recipes she was writing down before they disappeared.",
          "ar": "هالة اختارت تتكلم عن طبخ جدتها والوصفات اللي بتكتبها قبل ما تختفي."
        },
        {
          "en": "She practiced until the words felt like her own, not like a costume borrowed for the evening.",
          "ar": "اتدربت لحد ما الكلمات حست إنها بتاعتها، مش زي لبس مستعار لليلة."
        },
        {
          "en": "On the night, her hands shook, her daughter filmed, and her husband held their younger son on his lap.",
          "ar": "في الليلة، إيديها اترعشت، وبنتها صورت، وجوزها شال ابنهم الصغير على حجره."
        },
        {
          "en": "Hala spoke slowly, made two mistakes, corrected one herself, and finished to warm applause.",
          "ar": "هالة اتكلمت على مهلها، وعملت غلطتين، وصلحت واحدة بنفسها، وخلصت على تصفيق حار."
        },
        {
          "en": "Afterwards her daughter whispered, “You see? The door was never locked. It was just heavy.”",
          "ar": "بعد كده بنتها همست، «شفتي؟ الباب عمره ما كان مقفول. كان تقيل بس»."
        },
        {
          "en": "Hala continued studying, not because she expected perfection, but because each month opened a little more world.",
          "ar": "هالة كملت مذاكرة، مش عشان توقعت الكمال، لكن عشان كل شهر بيفتح عالم أكتر شوية."
        },
        {
          "en": "She read simple novels, watched films with English subtitles, and planned a trip she once would have feared.",
          "ar": "قرت روايات بسيطة، واتفرجت على أفلام بترجمة إنجليزي، وخططت لرحلة كانت زمان هتخاف منها."
        },
        {
          "en": "At forty-one, she was promoted to lead a small team dealing with international clients.",
          "ar": "في واحد وأربعين، اترقت تقود فريق صغير بيتعامل مع عملا دوليين."
        },
        {
          "en": "When a new employee, aged forty-five, confessed embarrassment about his English, Hala smiled with recognition.",
          "ar": "لما موظف جديد، عنده خمسة وأربعين سنة، اعترف بإحراجه من إنجليزيته، هالة ابتسمت بمعرفة."
        },
        {
          "en": "She also joined an online conversation group where adults from several countries practiced speaking every Sunday morning.",
          "ar": "كمان انضمت لمجموعة محادثة أونلاين كبار من بلاد كتير بيتدربوا على الكلام كل يوم حد الصبح."
        },
        {
          "en": "Their accents were different, their mistakes were many, and their encouragement for each other was completely sincere.",
          "ar": "لهجاتهم كانت مختلفة، وغلطاتهم كانت كتير، وتشجيعهم لبعض كان صادق تمامًا."
        },
        {
          "en": "Hala kept a list of moments English had given her: a joke understood, a client helped, a song finally clear.",
          "ar": "هالة خلت قايمة بلحظات الإنجليزي ادهالها: نكتة اتفهمت، وعميل اتساعد، وأغنية أخيرًا بقت واضحة."
        },
        {
          "en": "The list grew longer each month, and on difficult days she read it instead of counting her mistakes.",
          "ar": "القايمة كبرت كل شهر، وفي الأيام الصعبة كانت بتقراها بدل ما تعد غلطاتها."
        },
        {
          "en": "“Start where you are,” she told him. “The best time was years ago. The second-best time is this week.”",
          "ar": "«ابدأ من حيث إنت»، قالته. «أحسن وقت كان من سنين. تاني أحسن وقت هو الأسبوع ده»."
        }
      ],
      "keyWords": [
        {
          "en": "pronunciation",
          "ar": "نطق"
        },
        {
          "en": "embarrassment",
          "ar": "إحراج"
        },
        {
          "en": "confidence",
          "ar": "ثقة"
        },
        {
          "en": "colleague",
          "ar": "زميل"
        },
        {
          "en": "supplier",
          "ar": "مورد"
        },
        {
          "en": "presentation",
          "ar": "عرض"
        },
        {
          "en": "recipe",
          "ar": "وصفة"
        },
        {
          "en": "promotion",
          "ar": "ترقية"
        }
      ],
      "question": {
        "q": "What helped Hala most in learning English at forty?",
        "qAr": "إيه اللي ساعد هالة أكتر في تعلم الإنجليزي في الأربعين؟",
        "options": [
          "Waiting until she felt no embarrassment.",
          "A supportive adult class and a daily routine.",
          "Studying only grammar rules alone."
        ],
        "answer": 1
      }
    }
  ]
};

#!/usr/bin/env python3
"""Generate bundled A1 course data (data.js) for A1 English Stories.
English first; Arabic is help underneath every line.
20 grammar units x 5 stories = exactly 100 stories.
Each unit has hand-written sentence patterns for its grammar rule and
5 coherent plot seeds (place/activity/object/problem/ending), so every
story practises the rule of its unit with varied characters and settings.
"""
import json, os

# name, arabic, pronoun, possessive, city, city_ar, job, job_ar, hobby, hobby_ar,
# friend, friend_ar, gender verb forms: lives, likes, goes, wants, has, is_happy
CH = [
 ("Youssef","يوسف","He","His","Cairo","القاهرة","student","طالب","football","كرة القدم","Omar","عمر","يعيش","يحب","يذهب","يريد","عنده"),
 ("Sara","سارة","She","Her","Alexandria","الإسكندرية","teacher","معلمة","reading","القراءة","Mona","منى","تعيش","تحب","تذهب","تريد","عندها"),
 ("Omar","عمر","He","His","Giza","الجيزة","driver","سائق","music","الموسيقى","Youssef","يوسف","يعيش","يحب","يذهب","يريد","عنده"),
 ("Mona","منى","She","Her","Mansoura","المنصورة","doctor","طبيبة","cooking","الطبخ","Sara","سارة","تعيش","تحب","تذهب","تريد","عندها"),
 ("Ali","علي","He","His","Luxor","الأقصر","cook","طباخ","swimming","السباحة","Karim","كريم","يعيش","يحب","يذهب","يريد","عنده"),
 ("Nour","نور","She","Her","Aswan","أسوان","artist","فنانة","drawing","الرسم","Layla","ليلى","تعيش","تحب","تذهب","تريد","عندها"),
 ("Karim","كريم","He","His","Tanta","طنطا","farmer","مزارع","fishing","الصيد","Ali","علي","يعيش","يحب","يذهب","يريد","عنده"),
 ("Layla","ليلى","She","Her","Ismailia","الإسماعيلية","nurse","ممرضة","singing","الغناء","Nour","نور","تعيش","تحب","تذهب","تريد","عندها"),
 ("Hassan","حسن","He","His","Zagazig","الزقازيق","shopkeeper","صاحب محل","cycling","ركوب الدراجة","Tarek","طارق","يعيش","يحب","يذهب","يريد","عنده"),
 ("Mariam","مريم","She","Her","Port Said","بورسعيد","engineer","مهندسة","photography","التصوير","Hana","هنا","تعيش","تحب","تذهب","تريد","عندها"),
]
def C(i):
    c=CH[i%len(CH)]
    keys=["name","ar","pro","poss","city","city_ar","job","job_ar","hobby","hobby_ar","friend","friend_ar","v_lives","v_likes","v_goes","v_wants","v_has"]
    d=dict(zip(keys,c)); d["pro_ar"]="هو" if d["pro"]=="He" else "هي"
    d["poss_ar"]="ـه" if d["pro"]=="He" else "ـها"
    return d

# ---------------- Grammar units ----------------
# title, icon, color, rule_en, rule_ar, form[(en,ar)], examples[(en,ar)], mistake(en,ar), exercise(q_en,q_ar,options,answer,why_en,why_ar)
UNITS=[
("Be: I am, You are","👋","#7c5cff","Use am with I, is with he/she/it, and are with you/we/they.","استخدم am مع I، وis مع he/she/it، وare مع you/we/they.",
 [("I am a student.","أنا طالب."),("She is happy.","هي سعيدة."),("They are friends.","هم أصدقاء.")],
 [("I am Youssef.","أنا يوسف."),("He is a teacher.","هو معلم."),("We are at home.","نحن في البيت.")],
 ("I is happy. ✗ → I am happy. ✓","لا تقل I is، قل I am."),
 ("She ___ a doctor.","هي ___ طبيبة.",["am","is","are"],1,"Use is with she.","نستخدم is مع she.")),
("A, An, The","🍎","#ff7a59","Use a before a consonant sound, an before a vowel sound, and the for a known thing.","استخدم a قبل صوت ساكن، وan قبل صوت متحرك، وthe لشيء معروف.",
 [("a book","كتاب"),("an apple","تفاحة"),("the sun","الشمس")],
 [("I have a pen.","عندي قلم."),("She eats an orange.","هي تأكل برتقالة."),("The cat is small.","القطة صغيرة.")],
 ("an book ✗ → a book ✓","لا تقل an book، قل a book."),
 ("I see ___ elephant.","أرى ___ فيلًا.",["a","an","the"],1,"Elephant starts with a vowel sound, so use an.","كلمة elephant تبدأ بصوت متحرك، فنستخدم an.")),
("Plurals and Numbers","🔢","#00a6a6","Add -s or -es for most plurals. Some words are special: child → children.","أضف -s أو -es لمعظم الجمع. وبعض الكلمات خاصة مثل child تصبح children.",
 [("one book → two books","كتاب واحد ← كتابان"),("one box → three boxes","صندوق واحد ← ثلاثة صناديق"),("one child → two children","طفل واحد ← طفلان")],
 [("I have two cats.","عندي قطتان."),("There are five chairs.","يوجد خمسة كراسٍ."),("She has ten books.","عندها عشرة كتب.")],
 ("two book ✗ → two books ✓","بعد العدد نستخدم الجمع."),
 ("I have three ___ .","عندي ثلاثة ___ .",["pen","pens","a pen"],1,"After three, use the plural pens.","بعد three نستخدم الجمع pens.")),
("This, That, These, Those","👉","#f2a900","This/these are near. That/those are far. This/that are singular; these/those are plural.","this وthese للقريب، وthat وthose للبعيد. this وthat للمفرد، وthese وthose للجمع.",
 [("This is my bag.","هذه حقيبتي."),("That is your house.","ذلك بيتك."),("These are my shoes.","هذه أحذيتي.")],
 [("This book is new.","هذا الكتاب جديد."),("Those birds are small.","تلك الطيور صغيرة."),("That car is red.","تلك السيارة حمراء.")],
 ("These is my book. ✗ → This is my book. ✓","للمفرد القريب نستخدم this."),
 ("___ are my friends. (near)","___ أصدقائي. (قريب)",["This","These","That"],1,"Friends is plural and near, so use these.","friends جمع وقريب، فنستخدم these.")),
("My, Your, His, Her","🎒","#e05299","Possessive words show who owns something: my, your, his, her, our, their. Use 's for a person: Sara's bag.","كلمات الملكية توضح صاحب الشيء. ونستخدم 's مع الشخص مثل Sara's bag.",
 [("my name","اسمي"),("her bag","حقيبتها"),("Omar's car","سيارة عمر")],
 [("This is my house.","هذا بيتي."),("His sister is kind.","أخته طيبة."),("Sara's book is blue.","كتاب سارة أزرق.")],
 ("Me name is Ali. ✗ → My name is Ali. ✓","قل my وليس me قبل الاسم."),
 ("___ name is Mona. (I)","___ اسمي منى.",["Me","My","I"],1,"Use my before name.","نستخدم my قبل name.")),
("Present Simple: Routines","☀️","#2f9e44","Use the present simple for routines and facts. Add -s with he/she/it: He plays.","استخدم المضارع البسيط للروتين والحقائق. وأضف -s مع he/she/it.",
 [("I get up at seven.","أستيقظ في السابعة."),("She goes to school.","هي تذهب إلى المدرسة."),("They play football.","هم يلعبون كرة القدم.")],
 [("He drinks tea every day.","هو يشرب الشاي كل يوم."),("We live in Cairo.","نحن نعيش في القاهرة."),("The sun rises in the morning.","تشرق الشمس في الصباح.")],
 ("She go to school. ✗ → She goes to school. ✓","مع she نضيف es إلى go."),
 ("He ___ football on Friday.","هو ___ كرة القدم يوم الجمعة.",["play","plays","playing"],1,"Add -s with he.","نضيف -s مع he.")),
("Always, Usually, Sometimes","🕐","#5f6caf","Frequency words tell us how often: always, usually, often, sometimes, never. Put them before the main verb.","كلمات التكرار تخبرنا كم مرة يحدث الشيء، وتأتي قبل الفعل الأساسي.",
 [("I always brush my teeth.","أغسل أسناني دائمًا."),("She usually walks to work.","هي عادة تمشي إلى العمل."),("We never drink coffee at night.","نحن لا نشرب القهوة ليلًا أبدًا.")],
 [("He often reads at night.","هو غالبًا يقرأ ليلًا."),("I sometimes cook rice.","أحيانًا أطبخ الأرز."),("They always help me.","هم دائمًا يساعدونني.")],
 ("I drink always tea. ✗ → I always drink tea. ✓","كلمة always تأتي قبل الفعل."),
 ("She ___ late. (never)","هي ___ متأخرة. (أبدًا)",["is never","never is","never"],0,"With be, frequency comes after be: is never.","مع be تأتي كلمة التكرار بعدها.")),
("Questions: Do and Does","❓","#8e44ad","Use Do with I/you/we/they and Does with he/she/it. The main verb has no -s after does.","استخدم Do مع I/you/we/they وDoes مع he/she/it. والفعل بعد does بدون -s.",
 [("Do you like tea?","هل تحب الشاي؟"),("Does she live here?","هل تعيش هنا؟"),("I do not know.","أنا لا أعرف.")],
 [("Do they play tennis?","هل يلعبون التنس؟"),("He does not like fish.","هو لا يحب السمك."),("Where do you work?","أين تعمل؟")],
 ("Does she likes tea? ✗ → Does she like tea? ✓","بعد does يأتي الفعل بدون s."),
 ("___ he speak English?","___ هو يتكلم الإنجليزية؟",["Do","Does","Is"],1,"Use does with he.","نستخدم does مع he.")),
("Have Got, Has Got","🧸","#d35400","Use have got with I/you/we/they and has got with he/she/it for things and family.","استخدم have got مع I/you/we/they وhas got مع he/she/it للأشياء والعائلة.",
 [("I have got a bike.","عندي دراجة."),("She has got long hair.","شعرها طويل."),("Have you got a pen?","هل عندك قلم؟")],
 [("We have got a big house.","عندنا بيت كبير."),("He has got two brothers.","عنده أخوان."),("They have not got a car.","ليس عندهم سيارة.")],
 ("She have got a cat. ✗ → She has got a cat. ✓","مع she نستخدم has."),
 ("He ___ got blue eyes.","___ عينان زرقاوان.",["have","has","is"],1,"Use has got with he.","نستخدم has got مع he.")),
("Can and Can't","💪","#16a085","Can shows ability. Can't shows no ability. After can, use the verb without to.","can تعني القدرة، وcan't تعني عدم القدرة. وبعد can يأتي الفعل بدون to.",
 [("I can swim.","أستطيع السباحة."),("She can't drive.","هي لا تستطيع القيادة."),("Can you help me?","هل تستطيع مساعدتي؟")],
 [("Birds can fly.","الطيور تستطيع الطيران."),("He can speak Arabic.","هو يستطيع التكلم بالعربية."),("We can't come today.","لا نستطيع المجيء اليوم.")],
 ("I can to swim. ✗ → I can swim. ✓","بعد can لا نستخدم to."),
 ("She ___ sing very well.","هي ___ الغناء جيدًا جدًا.",["can","cans","to can"],0,"Use can + verb.","نستخدم can ثم الفعل.")),
("There Is, There Are","🏠","#2980b9","Use there is for one thing and there are for many things.","استخدم there is لشيء واحد وthere are لأشياء كثيرة.",
 [("There is a park near my house.","يوجد متنزه قرب بيتي."),("There are three rooms.","يوجد ثلاث غرف."),("Is there a bank here?","هل يوجد بنك هنا؟")],
 [("There is milk in the fridge.","يوجد حليب في الثلاجة."),("There are many people.","يوجد ناس كثيرون."),("There is not a school here.","لا توجد مدرسة هنا.")],
 ("There is three books. ✗ → There are three books. ✓","مع الجمع نستخدم there are."),
 ("___ two cats in the garden.","___ قطتان في الحديقة.",["There is","There are","It is"],1,"Two cats is plural, so use there are.","قطتان جمع، فنستخدم there are.")),
("Prepositions of Place","📍","#c0392b","In, on, under, next to, behind, in front of, between and near tell us where things are.","حروف الجر للمكان تخبرنا أين توجد الأشياء.",
 [("The book is on the table.","الكتاب على الطاولة."),("The cat is under the chair.","القطة تحت الكرسي."),("The bank is next to the shop.","البنك بجوار المحل.")],
 [("She is in the kitchen.","هي في المطبخ."),("The car is in front of the house.","السيارة أمام البيت."),("My bag is behind the door.","حقيبتي خلف الباب.")],
 ("The book is in the table. ✗ → on the table ✓","الكتاب على الطاولة، فنستخدم on."),
 ("The keys are ___ my bag. (inside)","المفاتيح ___ حقيبتي. (بالداخل)",["in","on","under"],0,"Inside means in.","بالداخل تعني in.")),
("At, On, In: Time","📅","#7d3c98","At for times, on for days and dates, in for months, years and parts of the day.","at للوقت، وon للأيام والتواريخ، وin للشهور والسنوات وأجزاء اليوم.",
 [("at seven o'clock","في الساعة السابعة"),("on Monday","يوم الاثنين"),("in June / in the morning","في يونيو / في الصباح")],
 [("The lesson is at nine.","الدرس في التاسعة."),("We travel on Friday.","نسافر يوم الجمعة."),("She was born in 2010.","وُلدت في عام 2010.")],
 ("in Monday ✗ → on Monday ✓","مع الأيام نستخدم on."),
 ("My birthday is ___ May.","عيد ميلادي ___ مايو.",["at","on","in"],2,"Use in with months.","نستخدم in مع الشهور.")),
("Present Continuous: Now","🏃","#1abc9c","Use am/is/are + verb-ing for things happening now.","استخدم am/is/are ثم الفعل مع ing للأشياء التي تحدث الآن.",
 [("I am reading now.","أنا أقرأ الآن."),("She is cooking lunch.","هي تطبخ الغداء."),("They are playing outside.","هم يلعبون بالخارج.")],
 [("Look! It is raining.","انظر! إنها تمطر."),("He is not sleeping.","هو لا ينام."),("Are you listening?","هل تستمع؟")],
 ("She cooking now. ✗ → She is cooking now. ✓","لا تنسَ is قبل الفعل مع ing."),
 ("We ___ English now.","نحن ___ الإنجليزية الآن.",["learn","are learning","learns"],1,"Now needs are + verb-ing.","كلمة now تحتاج are مع ing.")),
("Past Simple: Was, Were","⏳","#935116","Was is the past of am/is. Were is the past of are.","was هي الماضي من am/is، وwere هي الماضي من are.",
 [("I was at home yesterday.","كنت في البيت أمس."),("She was happy.","كانت سعيدة."),("They were at school.","كانوا في المدرسة.")],
 [("He was tired last night.","كان متعبًا الليلة الماضية."),("We were not late.","لم نكن متأخرين."),("Was the film good?","هل كان الفيلم جيدًا؟")],
 ("They was happy. ✗ → They were happy. ✓","مع they نستخدم were."),
 ("You ___ at the park yesterday.","أنت ___ في المتنزه أمس.",["was","were","are"],1,"Use were with you in the past.","نستخدم were مع you في الماضي.")),
("Past Simple: Regular Verbs","🚶","#6c3483","Add -ed for regular past verbs: walk → walked, play → played, watch → watched.","أضف -ed للأفعال المنتظمة في الماضي.",
 [("We walked to school.","مشينا إلى المدرسة."),("She played tennis yesterday.","لعبت التنس أمس."),("They watched a film.","شاهدوا فيلمًا.")],
 [("I cooked dinner last night.","طبخت العشاء الليلة الماضية."),("He visited his friend.","زار صديقه."),("Did you like it?","هل أعجبك؟")],
 ("Yesterday I walk home. ✗ → I walked home. ✓","مع yesterday نستخدم الماضي."),
 ("She ___ her room yesterday.","هي ___ غرفتها أمس.",["clean","cleaned","cleans"],1,"Yesterday needs the past: cleaned.","أمس تحتاج الماضي cleaned.")),
("Past Simple: Irregular Verbs","🦁","#b03a2e","Some past verbs are special: go → went, see → saw, eat → ate, buy → bought, have → had.","بعض أفعال الماضي خاصة وليست مع ed.",
 [("We went to the zoo.","ذهبنا إلى حديقة الحيوان."),("She saw a lion.","رأت أسدًا."),("I ate an apple.","أكلت تفاحة.")],
 [("He bought a new shirt.","اشترى قميصًا جديدًا."),("They had a good day.","قضوا يومًا جميلًا."),("Did you go out?","هل خرجت؟")],
 ("I goed home. ✗ → I went home. ✓","الماضي من go هو went."),
 ("Yesterday we ___ to the beach.","أمس ___ إلى الشاطئ.",["go","went","goes"],1,"The past of go is went.","الماضي من go هو went.")),
("Going To: Plans","✈️","#2471a3","Use am/is/are + going to + verb for future plans.","استخدم am/is/are ثم going to ثم الفعل لخطط المستقبل.",
 [("I am going to travel tomorrow.","سأسافر غدًا."),("She is going to study tonight.","ستذاكر الليلة."),("We are going to play football.","سنلعب كرة القدم.")],
 [("He is going to buy a bike.","سيشتري دراجة."),("Are you going to come?","هل ستأتي؟"),("They are not going to work today.","لن يعملوا اليوم.")],
 ("I going to travel. ✗ → I am going to travel. ✓","لا تنسَ am قبل going to."),
 ("She ___ visit her grandmother tomorrow.","هي ___ زيارة جدتها غدًا.",["is going to","go to","going"],0,"Use is going to + verb for a plan.","نستخدم is going to ثم الفعل للخطة.")),
("Comparatives and Superlatives","🐘","#ca6f1e","Add -er than for comparing two things, and the -est for the top one. Good → better → best.","أضف er مع than لمقارنة شيئين، وthe مع est للأفضل أو الأكبر.",
 [("A horse is bigger than a cat.","الحصان أكبر من القطة."),("This is the tallest building.","هذا أطول مبنى."),("Today is better than yesterday.","اليوم أفضل من أمس.")],
 [("She is younger than me.","هي أصغر مني."),("This book is more interesting.","هذا الكتاب أكثر إثارة للاهتمام."),("He is the fastest runner.","هو أسرع عدّاء.")],
 ("more bigger ✗ → bigger ✓","لا نستخدم more مع bigger."),
 ("An elephant is ___ than a mouse.","الفيل ___ من الفأر.",["big","bigger","biggest"],1,"Comparing two things needs bigger than.","مقارنة شيئين تحتاج bigger than.")),
("Some, Any, Much, Many","🛒","#148f77","Some in positive sentences, any in questions and negatives. Many for countable, much for uncountable.","some في الجمل المثبتة وany في الأسئلة والنفي. many للمعدود وmuch لغير المعدود.",
 [("I have some rice.","عندي بعض الأرز."),("Do you have any water?","هل عندك ماء؟"),("How many books? How much milk?","كم كتابًا؟ كم من الحليب؟")],
 [("She wants some tea.","هي تريد بعض الشاي."),("There isn't any bread.","لا يوجد خبز."),("We need many chairs.","نحتاج كراسي كثيرة.")],
 ("How much books? ✗ → How many books? ✓","الكتب معدودة، فنستخدم many."),
 ("How ___ milk do you want?","كم ___ من الحليب تريد؟",["many","much","some"],1,"Milk is uncountable, so use much.","الحليب غير معدود، فنستخدم much.")),
]

# ---------------- Story seeds: 20 units x 5 ----------------
# t,title_ar, place(prep phrase),place_ar, object,object_ar, act(base),act(3rd),act_ar(noun),
# extra,extra_ar, time,time_ar
SEEDS=[
#1 be
[("A New Friend","صديق جديد","at the park","في الحديقة","a red ball","كرة حمراء","play with a ball","plays with a ball","اللعب بالكرة","a kind smile","ابتسامة طيبة","in the morning","في الصباح"),
("Happy at School","سعيد في المدرسة","at school","في المدرسة","a blue bag","حقيبة زرقاء","read a story","reads a story","قراءة قصة","a new book","كتاب جديد","in the morning","في الصباح"),
("A Day in the City","يوم في المدينة","in the city","في المدينة","a tall building","مبنى طويل","walk in the street","walks in the street","المشي في الشارع","a busy market","سوق مزدحم","in the afternoon","بعد الظهر"),
("At Home Today","في البيت اليوم","at home","في البيت","a small cat","قطة صغيرة","drink tea","drinks tea","شرب الشاي","a warm room","غرفة دافئة","in the evening","في المساء"),
("The Kind Teacher","المعلمة الطيبة","in the classroom","في الفصل","a white board","سبورة بيضاء","write new words","writes new words","كتابة كلمات جديدة","happy students","طلاب سعداء","in the morning","في الصباح")],
#2 articles
[("An Apple for Lunch","تفاحة للغداء","at the market","في السوق","an apple","تفاحة","eat an apple","eats an apple","أكل تفاحة","a banana","موزة","at lunch","وقت الغداء"),
("A Book and an Egg","كتاب وبيضة","at home","في البيت","a book","كتاب","read a book","reads a book","قراءة كتاب","an egg","بيضة","in the morning","في الصباح"),
("The Sun and a Bird","الشمس وطائر","in the garden","في الحديقة","a bird","طائر","watch a bird","watches a bird","مشاهدة طائر","the sun","الشمس","in the morning","في الصباح"),
("An Orange Umbrella","مظلة برتقالية","in the street","في الشارع","an umbrella","مظلة","carry an umbrella","carries an umbrella","حمل مظلة","the rain","المطر","in the afternoon","بعد الظهر"),
("A Dog and an Ice Cream","كلب وآيس كريم","at the park","في الحديقة","a dog","كلب","eat an ice cream","eats an ice cream","أكل آيس كريم","the ice cream","الآيس كريم","in the evening","في المساء")],
#3 plurals numbers
[("Two Cats, Three Books","قطتان وثلاثة كتب","at home","في البيت","two cats","قطتان","count books","counts books","عدّ الكتب","three books","ثلاثة كتب","in the evening","في المساء"),
("Five Apples","خمس تفاحات","at the market","في السوق","five apples","خمس تفاحات","buy apples","buys apples","شراء التفاح","four oranges","أربع برتقالات","in the morning","في الصباح"),
("Ten Pencils","عشرة أقلام","at school","في المدرسة","ten pencils","عشرة أقلام","share pencils","shares pencils","مشاركة الأقلام","six notebooks","ستة دفاتر","in the morning","في الصباح"),
("Children in the Park","أطفال في الحديقة","at the park","في الحديقة","eight children","ثمانية أطفال","play games","plays games","لعب الألعاب","seven balls","سبع كرات","in the afternoon","بعد الظهر"),
("Boxes of Toys","صناديق ألعاب","in the shop","في المحل","three boxes","ثلاثة صناديق","open boxes","opens boxes","فتح الصناديق","nine toys","تسع ألعاب","in the afternoon","بعد الظهر")],
#4 this that
[("This Bag, That House","هذه الحقيبة وذلك البيت","in the street","في الشارع","this bag","هذه الحقيبة","carry this bag","carries this bag","حمل هذه الحقيبة","that house","ذلك البيت","in the morning","في الصباح"),
("These Shoes","هذه الأحذية","at the shop","في المحل","these shoes","هذه الأحذية","try these shoes","tries these shoes","تجربة هذه الأحذية","those shoes","تلك الأحذية","in the afternoon","بعد الظهر"),
("That Tall Tree","تلك الشجرة الطويلة","at the park","في الحديقة","this flower","هذه الزهرة","look at this flower","looks at this flower","النظر إلى هذه الزهرة","that tall tree","تلك الشجرة الطويلة","in the morning","في الصباح"),
("These Books, Those Pens","هذه الكتب وتلك الأقلام","in the classroom","في الفصل","these books","هذه الكتب","read these books","reads these books","قراءة هذه الكتب","those pens","تلك الأقلام","in the morning","في الصباح"),
("This Cake Is Sweet","هذه الكعكة حلوة","at the bakery","في المخبز","this cake","هذه الكعكة","taste this cake","tastes this cake","تذوق هذه الكعكة","that bread","ذلك الخبز","in the evening","في المساء")],
#5 possessives
[("My Sister's Room","غرفة أختي","at home","في البيت","a pink bed","سرير وردي","clean the room","cleans the room","تنظيف الغرفة","her toys","ألعابها","in the morning","في الصباح"),
("His New Bike","دراجته الجديدة","in the street","في الشارع","a new bike","دراجة جديدة","ride a bike","rides a bike","ركوب الدراجة","his helmet","خوذته","in the afternoon","بعد الظهر"),
("Our Teacher's Book","كتاب معلمنا","at school","في المدرسة","a big book","كتاب كبير","open the book","opens the book","فتح الكتاب","our classroom","فصلنا","in the morning","في الصباح"),
("Her Mother's Garden","حديقة أمها","in the garden","في الحديقة","red roses","ورود حمراء","water the roses","waters the roses","سقي الورود","her mother","أمها","in the evening","في المساء"),
("Their Family Car","سيارة عائلتهم","on the road","على الطريق","a family car","سيارة عائلية","drive the car","drives the car","قيادة السيارة","their bags","حقائبهم","in the morning","في الصباح")],
#6 present simple
[("Every Morning","كل صباح","at home","في البيت","a cup of tea","كوب شاي","get up early","gets up early","الاستيقاظ مبكرًا","a healthy breakfast","فطور صحي","at six o'clock","في السادسة"),
("The Busy Baker","الخباز المشغول","at the bakery","في المخبز","fresh bread","خبز طازج","make bread","makes bread","صنع الخبز","happy customers","زبائن سعداء","at five o'clock","في الخامسة"),
("School Days","أيام المدرسة","at school","في المدرسة","an English book","كتاب إنجليزية","study English","studies English","دراسة الإنجليزية","new words","كلمات جديدة","at eight o'clock","في الثامنة"),
("The Farmer's Day","يوم المزارع","on the farm","في المزرعة","green vegetables","خضروات خضراء","work on the farm","works on the farm","العمل في المزرعة","fresh milk","حليب طازج","at sunrise","عند الشروق"),
("Evening Walk","مشي المساء","near the river","قرب النهر","a quiet path","طريق هادئ","walk near the river","walks near the river","المشي قرب النهر","cool air","هواء لطيف","in the evening","في المساء")],
#7 frequency
[("Always on Time","دائمًا في الوقت","at the station","في المحطة","a train ticket","تذكرة قطار","take the train","takes the train","ركوب القطار","a small bag","حقيبة صغيرة","in the morning","في الصباح"),
("Tea Every Day","شاي كل يوم","at home","في البيت","hot tea","شاي ساخن","drink tea","drinks tea","شرب الشاي","a good book","كتاب جيد","in the evening","في المساء"),
("Never Late","لا يتأخر أبدًا","at work","في العمل","a blue shirt","قميص أزرق","start work early","starts work early","بدء العمل مبكرًا","a kind boss","مدير طيب","at nine o'clock","في التاسعة"),
("Sometimes Pizza","بيتزا أحيانًا","at a restaurant","في مطعم","a cheese pizza","بيتزا بالجبن","eat pizza","eats pizza","أكل البيتزا","a cold drink","مشروب بارد","on Friday","يوم الجمعة"),
("Usually by Bus","عادة بالحافلة","at the bus stop","في موقف الحافلة","a bus card","بطاقة حافلة","take the bus","takes the bus","ركوب الحافلة","music","الموسيقى","in the morning","في الصباح")],
#8 do does
[("Do You Like Fish?","هل تحب السمك؟","at a restaurant","في مطعم","grilled fish","سمك مشوي","eat fish","eats fish","أكل السمك","rice","الأرز","at lunch","وقت الغداء"),
("Does She Speak English?","هل تتكلم الإنجليزية؟","at school","في المدرسة","English words","كلمات إنجليزية","speak English","speaks English","التكلم بالإنجليزية","new friends","أصدقاء جدد","in class","في الحصة"),
("Where Do You Live?","أين تعيش؟","in a small town","في بلدة صغيرة","a small house","بيت صغير","live in a small town","lives in a small town","العيش في بلدة صغيرة","a garden","حديقة","every day","كل يوم"),
("He Does Not Like Coffee","هو لا يحب القهوة","at a café","في مقهى","orange juice","عصير برتقال","drink juice","drinks juice","شرب العصير","a small cake","كعكة صغيرة","in the afternoon","بعد الظهر"),
("What Do They Play?","ماذا يلعبون؟","at the club","في النادي","a football","كرة قدم","play football","plays football","لعب كرة القدم","a big field","ملعب كبير","on Saturday","يوم السبت")],
#9 have got
[("A Big Family","عائلة كبيرة","at home","في البيت","two brothers","أخوان","play with family","plays with family","اللعب مع العائلة","one sister","أخت واحدة","in the evening","في المساء"),
("Long Hair, Blue Eyes","شعر طويل وعينان زرقاوان","at school","في المدرسة","long hair","شعر طويل","brush hair","brushes hair","تمشيط الشعر","blue eyes","عينان زرقاوان","in the morning","في الصباح"),
("A Red Bike","دراجة حمراء","in the park","في الحديقة","a red bike","دراجة حمراء","ride a bike","rides a bike","ركوب الدراجة","a helmet","خوذة","in the afternoon","بعد الظهر"),
("A House with a Garden","بيت مع حديقة","in the village","في القرية","a big garden","حديقة كبيرة","water flowers","waters flowers","سقي الزهور","three rooms","ثلاث غرف","in the morning","في الصباح"),
("No Car, Many Books","لا سيارة وكتب كثيرة","at home","في البيت","many books","كتب كثيرة","read books","reads books","قراءة الكتب","a small desk","مكتب صغير","at night","في الليل")],
#10 can
[("She Can Swim","هي تستطيع السباحة","at the pool","في المسبح","blue water","ماء أزرق","swim fast","swims fast","السباحة بسرعة","a towel","منشفة","in the morning","في الصباح"),
("Can You Help Me?","هل تستطيع مساعدتي؟","at the market","في السوق","heavy bags","حقائب ثقيلة","carry bags","carries bags","حمل الحقائب","kind people","ناس طيبون","in the afternoon","بعد الظهر"),
("The Bird Can Fly","الطائر يستطيع الطيران","in the garden","في الحديقة","a small bird","طائر صغير","watch birds","watches birds","مشاهدة الطيور","a tall tree","شجرة طويلة","in the morning","في الصباح"),
("He Can't Drive Yet","هو لا يستطيع القيادة بعد","in the street","في الشارع","a driving lesson","درس قيادة","take lessons","takes lessons","أخذ الدروس","a teacher","معلم","on Monday","يوم الاثنين"),
("We Can Cook","نستطيع الطبخ","in the kitchen","في المطبخ","a big pot","قدر كبير","cook soup","cooks soup","طبخ الحساء","fresh vegetables","خضروات طازجة","in the evening","في المساء")],
#11 there is/are
[("A Park Near Home","حديقة قرب البيت","near home","قرب البيت","a park","حديقة","walk in the park","walks in the park","المشي في الحديقة","many trees","أشجار كثيرة","in the evening","في المساء"),
("Three Rooms","ثلاث غرف","at home","في البيت","three rooms","ثلاث غرف","clean the rooms","cleans the rooms","تنظيف الغرف","a kitchen","مطبخ","in the morning","في الصباح"),
("Is There a Bank?","هل يوجد بنك؟","in the town","في البلدة","a bank","بنك","look for a bank","looks for a bank","البحث عن بنك","a post office","مكتب بريد","in the afternoon","بعد الظهر"),
("Milk in the Fridge","حليب في الثلاجة","in the kitchen","في المطبخ","milk","حليب","drink milk","drinks milk","شرب الحليب","eggs","بيض","in the morning","في الصباح"),
("Many People at the Market","ناس كثيرون في السوق","at the market","في السوق","many people","ناس كثيرون","buy fruit","buys fruit","شراء الفاكهة","fresh bread","خبز طازج","on Friday","يوم الجمعة")],
#12 prepositions place
[("The Cat Under the Chair","القطة تحت الكرسي","at home","في البيت","a small cat","قطة صغيرة","look for the cat","looks for the cat","البحث عن القطة","a chair","كرسي","in the evening","في المساء"),
("Keys in the Bag","مفاتيح في الحقيبة","at the door","عند الباب","the keys","المفاتيح","find the keys","finds the keys","إيجاد المفاتيح","a bag","حقيبة","in the morning","في الصباح"),
("Next to the Bank","بجوار البنك","in the town","في البلدة","a small shop","محل صغير","buy bread","buys bread","شراء الخبز","the bank","البنك","in the afternoon","بعد الظهر"),
("Behind the Door","خلف الباب","at home","في البيت","an umbrella","مظلة","take the umbrella","takes the umbrella","أخذ المظلة","the door","الباب","in the morning","في الصباح"),
("Between Two Trees","بين شجرتين","at the park","في الحديقة","a bench","مقعد","sit on the bench","sits on the bench","الجلوس على المقعد","two trees","شجرتان","in the evening","في المساء")],
#13 time prepositions
[("Lesson at Nine","درس في التاسعة","at school","في المدرسة","an English lesson","درس إنجليزية","study English","studies English","دراسة الإنجليزية","a notebook","دفتر","at nine o'clock","في التاسعة"),
("Travel on Friday","سفر يوم الجمعة","at the station","في المحطة","a train","قطار","take the train","takes the train","ركوب القطار","a suitcase","حقيبة سفر","on Friday","يوم الجمعة"),
("Birthday in May","عيد ميلاد في مايو","at home","في البيت","a birthday cake","كعكة عيد ميلاد","eat cake","eats cake","أكل الكعكة","balloons","بالونات","in May","في مايو"),
("Morning in the Garden","صباح في الحديقة","in the garden","في الحديقة","hot tea","شاي ساخن","drink tea","drinks tea","شرب الشاي","birds","طيور","in the morning","في الصباح"),
("A Film at Night","فيلم في الليل","at the cinema","في السينما","a funny film","فيلم مضحك","watch a film","watches a film","مشاهدة فيلم","popcorn","فشار","at night","في الليل")],
#14 present continuous
[("Cooking Lunch Now","طبخ الغداء الآن","in the kitchen","في المطبخ","rice and chicken","أرز ودجاج","cook lunch","cooks lunch","طبخ الغداء","a salad","سلطة","now","الآن"),
("Rain Today","مطر اليوم","at home","في البيت","rain","مطر","watch the rain","watches the rain","مشاهدة المطر","hot soup","حساء ساخن","today","اليوم"),
("Playing Outside","اللعب بالخارج","at the park","في الحديقة","a football","كرة قدم","play football","plays football","لعب كرة القدم","friends","أصدقاء","now","الآن"),
("Reading a Story","قراءة قصة","in the library","في المكتبة","a story book","كتاب قصص","read a story","reads a story","قراءة قصة","quiet people","ناس هادئون","now","الآن"),
("Working in the Garden","العمل في الحديقة","in the garden","في الحديقة","flowers","زهور","water flowers","waters flowers","سقي الزهور","a hat","قبعة","today","اليوم")],
#15 was were
[("At Home Yesterday","في البيت أمس","at home","في البيت","a warm blanket","بطانية دافئة","rest at home","rests at home","الراحة في البيت","hot tea","شاي ساخن","yesterday","أمس"),
("A Happy Trip","رحلة سعيدة","at the beach","على الشاطئ","the sea","البحر","swim in the sea","swims in the sea","السباحة في البحر","sand","رمل","last summer","الصيف الماضي"),
("Tired Last Night","متعب الليلة الماضية","at work","في العمل","many papers","أوراق كثيرة","finish work","finishes work","إنهاء العمل","a cup of coffee","كوب قهوة","last night","الليلة الماضية"),
("The Film Was Good","كان الفيلم جيدًا","at the cinema","في السينما","a good film","فيلم جيد","watch a film","watches a film","مشاهدة فيلم","popcorn","فشار","last Friday","الجمعة الماضية"),
("Not Late","لم يكن متأخرًا","at school","في المدرسة","a school bag","حقيبة مدرسة","arrive early","arrives early","الوصول مبكرًا","friends","أصدقاء","yesterday morning","صباح أمس")],
#16 past regular
[("Walked to School","مشى إلى المدرسة","at school","في المدرسة","a school bag","حقيبة مدرسة","walk to school","walks to school","المشي إلى المدرسة","friends","أصدقاء","yesterday","أمس"),
("Played Tennis","لعب التنس","at the club","في النادي","a tennis ball","كرة تنس","play tennis","plays tennis","لعب التنس","a racket","مضرب","last Saturday","السبت الماضي"),
("Cooked Dinner","طبخ العشاء","in the kitchen","في المطبخ","a big dinner","عشاء كبير","cook dinner","cooks dinner","طبخ العشاء","salad","سلطة","last night","الليلة الماضية"),
("Visited Grandmother","زار الجدة","at grandmother's house","في بيت الجدة","a small gift","هدية صغيرة","visit grandmother","visits grandmother","زيارة الجدة","tea and cake","شاي وكعكة","last Friday","الجمعة الماضية"),
("Watched a Film","شاهد فيلمًا","at home","في البيت","a funny film","فيلم مضحك","watch a film","watches a film","مشاهدة فيلم","popcorn","فشار","last night","الليلة الماضية")],
#17 past irregular
[("Went to the Zoo","ذهب إلى حديقة الحيوان","at the zoo","في حديقة الحيوان","a lion","أسد","see animals","sees animals","رؤية الحيوانات","an elephant","فيل","last week","الأسبوع الماضي"),
("Bought a Shirt","اشترى قميصًا","at the shop","في المحل","a blue shirt","قميص أزرق","buy a shirt","buys a shirt","شراء قميص","new shoes","أحذية جديدة","yesterday","أمس"),
("Ate Pizza","أكل بيتزا","at a restaurant","في مطعم","a cheese pizza","بيتزا بالجبن","eat pizza","eats pizza","أكل البيتزا","juice","عصير","last night","الليلة الماضية"),
("Saw the Sea","رأى البحر","at the beach","على الشاطئ","the sea","البحر","swim in the sea","swims in the sea","السباحة في البحر","a boat","قارب","last summer","الصيف الماضي"),
("Had a Good Day","قضى يومًا جميلًا","at the park","في الحديقة","a picnic","نزهة","have a picnic","has a picnic","القيام بنزهة","sandwiches","سندويشات","last Sunday","الأحد الماضي")],
#18 going to
[("Trip Tomorrow","رحلة غدًا","at the station","في المحطة","a suitcase","حقيبة سفر","travel by train","travels by train","السفر بالقطار","a ticket","تذكرة","tomorrow","غدًا"),
("Study Tonight","مذاكرة الليلة","at home","في البيت","an English book","كتاب إنجليزية","study English","studies English","دراسة الإنجليزية","new words","كلمات جديدة","tonight","الليلة"),
("A New Bike","دراجة جديدة","at the bike shop","في محل الدراجات","a new bike","دراجة جديدة","buy a bike","buys a bike","شراء دراجة","a helmet","خوذة","next week","الأسبوع القادم"),
("Football on Saturday","كرة قدم يوم السبت","at the club","في النادي","a football","كرة قدم","play football","plays football","لعب كرة القدم","friends","أصدقاء","on Saturday","يوم السبت"),
("Visit Grandmother","زيارة الجدة","at grandmother's house","في بيت الجدة","flowers","زهور","visit grandmother","visits grandmother","زيارة الجدة","a cake","كعكة","tomorrow","غدًا")],
#19 comparatives
[("Bigger Than a Cat","أكبر من قطة","at the farm","في المزرعة","a horse","حصان","ride a horse","rides a horse","ركوب الحصان","a cat","قطة","in the morning","في الصباح"),
("The Tallest Building","أطول مبنى","in the city","في المدينة","a tall building","مبنى طويل","look at buildings","looks at buildings","النظر إلى المباني","small houses","بيوت صغيرة","in the afternoon","بعد الظهر"),
("Faster Runner","عدّاء أسرع","at the club","في النادي","running shoes","أحذية جري","run fast","runs fast","الجري بسرعة","a medal","ميدالية","on Friday","يوم الجمعة"),
("A Better Day","يوم أفضل","at the park","في الحديقة","sunshine","ضوء الشمس","walk in the park","walks in the park","المشي في الحديقة","flowers","زهور","today","اليوم"),
("The Sweetest Cake","أحلى كعكة","at the bakery","في المخبز","a sweet cake","كعكة حلوة","taste cakes","tastes cakes","تذوق الكعك","bread","خبز","in the evening","في المساء")],
#20 some any much many
[("Some Rice, Please","بعض الأرز من فضلك","at a restaurant","في مطعم","some rice","بعض الأرز","order rice","orders rice","طلب الأرز","chicken","دجاج","at lunch","وقت الغداء"),
("Any Water?","هل يوجد ماء؟","at home","في البيت","water","ماء","drink water","drinks water","شرب الماء","a glass","كوب","in the afternoon","بعد الظهر"),
("How Many Books?","كم كتابًا؟","at the bookshop","في مكتبة الكتب","many books","كتب كثيرة","buy books","buys books","شراء الكتب","a notebook","دفتر","in the morning","في الصباح"),
("How Much Milk?","كم من الحليب؟","at the market","في السوق","milk","حليب","buy milk","buys milk","شراء الحليب","bread","خبز","in the morning","في الصباح"),
("No Bread Today","لا خبز اليوم","at the bakery","في المخبز","bread","خبز","look for bread","looks for bread","البحث عن الخبز","cakes","كعك","in the evening","في المساء")],
]

def S(t):
    k=["t","ta","p","pa","o","oa","a","a3","aa","x","xa","tm","tma"]
    return dict(zip(k,t))
def cap(x): return x[0].upper()+x[1:]

# Each pattern: 7 sentences practising the unit rule, then question + correct answer + pool
def pat1(c,s): return ([
 (f"This is {c['name']}.",f"{'هذا' if c['pro']=='He' else 'هذه'} {c['ar']}."),
 (f"{c['pro']} is a {c['job']}.",f"{c['pro_ar']} {c['job_ar']}."),
 (f"{c['pro']} is from {c['city']}.",f"{c['pro_ar']} من {c['city_ar']}."),
 (f"Today {c['name']} is {s['p']} {s['tm']}.",f"اليوم {c['ar']} {s['pa']} {s['tma']}."),
 (f"{c['poss']} friend {c['friend']} is here too.",f"صديق{c['poss_ar']} {c['friend_ar']} هنا أيضًا."),
 ("They are happy together.","هما سعيدان معًا."),
 (f"It is a good day, and {s['x']} is near them.",f"إنه يوم جميل، و{s['xa']} بالقرب منهما."),
],f"Where is {c['name']} today?",f"أين {c['ar']} اليوم؟",s['p'],'place')
def pat2(c,s): return ([
 (f"{c['name']} is {s['p']} {s['tm']}.",f"{c['ar']} {s['pa']} {s['tma']}."),
 (f"{c['pro']} sees {s['o']}.",f"{c['pro_ar']} يرى {s['oa']}." if c['pro']=='He' else f"{c['pro_ar']} ترى {s['oa']}."),
 (f"{cap(s['o'])} is very nice.",f"{cap(s['oa'])} جميلة جدًا."),
 (f"{c['friend']} is with {c['name']}.",f"{c['friend_ar']} مع {c['ar']}."),
 (f"They look at {s['x']}.",f"هما ينظران إلى {s['xa']}."),
 (f"{c['name']} smiles and says, \"What a good day!\"",f"{c['ar']} يبتسم ويقول: يا له من يوم جميل!" if c['pro']=='He' else f"{c['ar']} تبتسم وتقول: يا له من يوم جميل!"),
 ("It is a small, happy moment.","إنها لحظة صغيرة وسعيدة."),
],f"What does {c['name']} see?",f"ماذا يرى {c['ar']}؟" if c['pro']=='He' else f"ماذا ترى {c['ar']}؟",s['o'],'object')
def pat3(c,s): return ([
 (f"{c['name']} is {s['p']} {s['tm']}.",f"{c['ar']} {s['pa']} {s['tma']}."),
 (f"{c['pro']} can see {s['o']}.",f"{c['pro_ar']} يستطيع رؤية {s['oa']}." if c['pro']=='He' else f"{c['pro_ar']} تستطيع رؤية {s['oa']}."),
 (f"There are also {s['x']} here.",f"يوجد هنا أيضًا {s['xa']}."),
 (f"{c['name']} counts them one by one.",f"{c['ar']} يعدّها واحدًا واحدًا." if c['pro']=='He' else f"{c['ar']} تعدّها واحدًا واحدًا."),
 (f"{c['friend']} counts with {c['name']}.",f"{c['friend_ar']} يعدّ مع {c['ar']}."),
 ("One, two, three — the numbers are easy!","واحد، اثنان، ثلاثة — الأرقام سهلة!"),
 ("They laugh and count again.","هما يضحكان ويعدّان مرة أخرى."),
],f"What can {c['name']} see?",f"ماذا يستطيع {c['ar']} أن يرى؟" if c['pro']=='He' else f"ماذا تستطيع {c['ar']} أن ترى؟",s['o'],'object')
def pat4(c,s): return ([
 (f"{c['name']} is {s['p']} {s['tm']}.",f"{c['ar']} {s['pa']} {s['tma']}."),
 (f"\"Look at {s['o']},\" says {c['name']}.",f"يقول {c['ar']}: انظر إلى {s['oa']}." if c['pro']=='He' else f"تقول {c['ar']}: انظر إلى {s['oa']}."),
 (f"{cap(s['x'])} is far from them.",f"{cap(s['xa'])} بعيد عنهما."),
 (f"{c['friend']} asks, \"Is this yours?\"",f"يسأل {c['friend_ar']}: هل هذا لك؟"),
 (f"\"Yes, this is mine, and that is yours,\" says {c['name']}.",f"يقول {c['ar']}: نعم، هذا لي، وذلك لك." if c['pro']=='He' else f"تقول {c['ar']}: نعم، هذا لي، وذلك لك."),
 ("These things are near, and those things are far.","هذه الأشياء قريبة، وتلك الأشياء بعيدة."),
 ("Now they know this and that very well.","الآن هما يعرفان this وthat جيدًا."),
],f"Where is {c['name']}?",f"أين {c['ar']}؟",s['p'],'place')
def pat5(c,s): return ([
 (f"{c['name']} is {s['p']} {s['tm']}.",f"{c['ar']} {s['pa']} {s['tma']}."),
 (f"This is {c['poss'].lower()} favourite place.",f"هذا مكانه المفضل." if c['pro']=='He' else "هذا مكانها المفضل."),
 (f"{c['poss']} friend {c['friend']} is here.",f"صديقه {c['friend_ar']} هنا." if c['pro']=='He' else f"صديقتها {c['friend_ar']} هنا."),
 (f"{c['friend']}'s smile is kind and warm.",f"ابتسامة {c['friend_ar']} طيبة ودافئة."),
 (f"They look at {s['o']} together.",f"هما ينظران معًا إلى {s['oa']}."),
 (f"\"Our day is good,\" says {c['name']}.",f"يقول {c['ar']}: يومنا جميل." if c['pro']=='He' else f"تقول {c['ar']}: يومنا جميل."),
 ("Their hearts are happy.","قلباهما سعيدان."),
],f"Who is with {c['name']}?",f"من مع {c['ar']}؟",c['friend'],'friend')
def pat6(c,s): return ([
 (f"{c['name']} gets up {s['tm']}.",f"{c['ar']} يستيقظ {s['tma']}." if c['pro']=='He' else f"{c['ar']} تستيقظ {s['tma']}."),
 (f"{c['pro']} {s['a3']} every day.",f"{c['pro_ar']} {s['aa']} كل يوم."),
 (f"Then {c['pro'].lower()} goes {s['p']}.",f"ثم {c['v_goes']} {s['pa']}."),
 (f"{c['pro']} likes {s['o']}.",f"{c['pro_ar']} {c['v_likes']} {s['oa']}."),
 (f"{c['friend']} meets {c['name']} there.",f"{c['friend_ar']} يقابل {c['ar']} هناك."),
 (f"They talk about {c['hobby']} and smile.",f"هما يتحدثان عن {c['hobby_ar']} ويبتسمان."),
 (f"In the evening, {c['name']} rests at home.",f"في المساء، {c['ar']} يرتاح في البيت." if c['pro']=='He' else f"في المساء، {c['ar']} ترتاح في البيت."),
],f"What does {c['name']} do every day?",f"ماذا يفعل {c['ar']} كل يوم؟" if c['pro']=='He' else f"ماذا تفعل {c['ar']} كل يوم؟",s['a'],'act')
def pat7(c,s): return ([
 (f"{c['name']} is {s['p']} {s['tm']}.",f"{c['ar']} {s['pa']} {s['tma']}."),
 (f"{c['pro']} always {s['a3']} with care.",f"{c['pro_ar']} دائمًا {s['aa']} بعناية."),
 (f"{c['pro']} usually smiles at people.",f"{c['pro_ar']} عادة يبتسم للناس." if c['pro']=='He' else f"{c['pro_ar']} عادة تبتسم للناس."),
 (f"Sometimes {c['friend']} comes too.",f"أحيانًا يأتي {c['friend_ar']} أيضًا."),
 (f"They often talk about {s['o']}.",f"هما غالبًا يتحدثان عن {s['oa']}."),
 (f"{c['name']} is never rude to anyone.",f"{c['ar']} لا يكون وقحًا مع أحد أبدًا." if c['pro']=='He' else f"{c['ar']} لا تكون وقحة مع أحد أبدًا."),
 ("It is always a kind, calm day.","إنه دائمًا يوم طيب وهادئ."),
],f"How often does {c['name']} smile at people?",f"كم مرة يبتسم {c['ar']} للناس؟" if c['pro']=='He' else f"كم مرة تبتسم {c['ar']} للناس؟","usually",'freq')
def pat8(c,s): return ([
 (f"{c['friend']} asks, \"Do you like {s['o']}?\"",f"يسأل {c['friend_ar']}: هل تحب {s['oa']}؟"),
 (f"\"Yes, I do,\" says {c['name']}.",f"يقول {c['ar']}: نعم، أحبه." if c['pro']=='He' else f"تقول {c['ar']}: نعم، أحبه."),
 (f"\"Does {c['friend']} like it too?\" asks {c['name']}.",f"يسأل {c['ar']}: هل يحبه {c['friend_ar']} أيضًا؟" if c['pro']=='He' else f"تسأل {c['ar']}: هل يحبه {c['friend_ar']} أيضًا؟"),
 ("\"Yes, and we do not like to wait!\"","نعم، ونحن لا نحب الانتظار!"),
 (f"They are {s['p']} {s['tm']}.",f"هما {s['pa']} {s['tma']}."),
 (f"{c['name']} does not forget {s['x']}.",f"{c['ar']} لا ينسى {s['xa']}." if c['pro']=='He' else f"{c['ar']} لا تنسى {s['xa']}."),
 ("Questions are easy with do and does.","الأسئلة سهلة مع do وdoes."),
],f"Do they like {s['o']}?",f"هل يحبان {s['oa']}؟","Yes, they do",'yesno')
def pat9(c,s): return ([
 (f"{c['name']} has got {s['o']}.",f"{c['v_has']} {c['ar']} {s['oa']}."),
 (f"{c['pro']} is {s['p']} {s['tm']}.",f"{c['pro_ar']} {s['pa']} {s['tma']}."),
 (f"{c['friend']} has got {s['x']}.",f"عند {c['friend_ar']} {s['xa']}."),
 ("\"Have you got a bag?\" asks "+c['friend']+".",f"يسأل {c['friend_ar']}: هل عندك حقيبة؟"),
 (f"\"Yes, I have got a small bag,\" says {c['name']}.",f"يقول {c['ar']}: نعم، عندي حقيبة صغيرة." if c['pro']=='He' else f"تقول {c['ar']}: نعم، عندي حقيبة صغيرة."),
 ("They have not got any problems today.","ليس عندهما أي مشاكل اليوم."),
 ("They are happy with what they have got.","هما سعيدان بما عندهما."),
],f"What has {c['name']} got?",f"ماذا عند {c['ar']}؟",s['o'],'object')
def pat10(c,s): return ([
 (f"{c['name']} can {s['a']} very well.",f"{c['ar']} يستطيع {s['aa']} جيدًا جدًا." if c['pro']=='He' else f"{c['ar']} تستطيع {s['aa']} جيدًا جدًا."),
 (f"{c['pro']} is {s['p']} {s['tm']}.",f"{c['pro_ar']} {s['pa']} {s['tma']}."),
 (f"\"Can you help me?\" asks {c['friend']}.",f"يسأل {c['friend_ar']}: هل تستطيع مساعدتي؟"),
 (f"\"Yes, I can,\" says {c['name']} with a smile.",f"يقول {c['ar']} بابتسامة: نعم، أستطيع." if c['pro']=='He' else f"تقول {c['ar']} بابتسامة: نعم، أستطيع."),
 (f"{c['friend']} can't do it alone, but together they can.",f"{c['friend_ar']} لا يستطيع فعل ذلك وحده، لكن معًا يستطيعان."),
 (f"They look at {s['o']} and {s['x']}.",f"هما ينظران إلى {s['oa']} و{s['xa']}."),
 ("With a friend, hard things can be easy.","مع صديق، الأشياء الصعبة يمكن أن تكون سهلة."),
],f"What can {c['name']} do very well?",f"ماذا يستطيع {c['ar']} أن يفعل جيدًا؟" if c['pro']=='He' else f"ماذا تستطيع {c['ar']} أن تفعل جيدًا؟",s['a'],'act')
def pat11(c,s): return ([
 (f"{c['name']} is {s['p']} {s['tm']}.",f"{c['ar']} {s['pa']} {s['tma']}."),
 (f"There is {s['o']} here.",f"يوجد هنا {s['oa']}."),
 (f"There are also {s['x']} near them.",f"يوجد أيضًا {s['xa']} بالقرب منهما."),
 (f"\"Is there a quiet place?\" asks {c['friend']}.",f"يسأل {c['friend_ar']}: هل يوجد مكان هادئ؟"),
 (f"\"Yes, there is,\" says {c['name']}.",f"يقول {c['ar']}: نعم، يوجد." if c['pro']=='He' else f"تقول {c['ar']}: نعم، يوجد."),
 ("There is not any noise today.","لا يوجد أي ضوضاء اليوم."),
 ("It is a calm and happy place.","إنه مكان هادئ وسعيد."),
],f"What is there here?",f"ماذا يوجد هنا؟",s['o'],'object')
def pat12(c,s): return ([
 (f"{c['name']} is {s['p']} {s['tm']}.",f"{c['ar']} {s['pa']} {s['tma']}."),
 (f"\"Where is {s['o']}?\" asks {c['friend']}.",f"يسأل {c['friend_ar']}: أين {s['oa']}؟"),
 (f"\"It is near {s['x']},\" says {c['name']}.",f"يقول {c['ar']}: إنه قرب {s['xa']}." if c['pro']=='He' else f"تقول {c['ar']}: إنه قرب {s['xa']}."),
 ("They look in, on, and under things.","هما ينظران في الأشياء وعليها وتحتها."),
 (f"At last, {c['name']} finds it next to the door.",f"أخيرًا، {c['ar']} يجده بجوار الباب." if c['pro']=='He' else f"أخيرًا، {c['ar']} تجده بجوار الباب."),
 ("\"Great!\" says "+c['friend']+" with a big smile.",f"يقول {c['friend_ar']} بابتسامة كبيرة: رائع!"),
 ("Now everything is in its place.","الآن كل شيء في مكانه."),
],f"Where does {c['name']} find it?",f"أين يجده {c['ar']}؟" if c['pro']=='He' else f"أين تجده {c['ar']}؟","next to the door",'where')
def pat13(c,s): return ([
 (f"{c['name']} has a plan {s['tm']}.",f"عند {c['ar']} خطة {s['tma']}."),
 (f"{c['pro']} goes {s['p']} with {c['friend']}.",f"{c['pro_ar']} {c['v_goes']} {s['pa']} مع {c['friend_ar']}."),
 (f"They look at {s['o']} together.",f"هما ينظران معًا إلى {s['oa']}."),
 (f"{c['name']} is never late.",f"{c['ar']} لا يتأخر أبدًا." if c['pro']=='He' else f"{c['ar']} لا تتأخر أبدًا."),
 ("\"What time is it?\" asks "+c['friend']+".",f"يسأل {c['friend_ar']}: كم الساعة؟"),
 (f"\"It is time for {s['x']},\" says {c['name']}.",f"يقول {c['ar']}: حان وقت {s['xa']}." if c['pro']=='He' else f"تقول {c['ar']}: حان وقت {s['xa']}."),
 ("At, on, and in help them every day.","at وon وin تساعدانهما كل يوم."),
],f"When does {c['name']} have a plan?",f"متى عند {c['ar']} خطة؟",s['tm'],'time')
def pat14(c,s): return ([
 (f"Look! {c['name']} is {s['p']} now.",f"انظر! {c['ar']} {s['pa']} الآن."),
 (f"{c['pro']} is busy with {s['o']}.",f"{c['pro_ar']} مشغول بـ{s['oa']}." if c['pro']=='He' else f"{c['pro_ar']} مشغولة بـ{s['oa']}."),
 (f"{c['friend']} is helping {c['name']} today.",f"{c['friend_ar']} يساعد {c['ar']} اليوم."),
 ("They are smiling and working together.","هما يبتسمان ويعملان معًا."),
 (f"\"Are you tired?\" asks {c['friend']}.",f"يسأل {c['friend_ar']}: هل أنت متعب؟"),
 (f"\"No, I am enjoying it,\" says {c['name']}.",f"يقول {c['ar']}: لا، أنا مستمتع." if c['pro']=='He' else f"تقول {c['ar']}: لا، أنا مستمتعة."),
 (f"Now they are looking at {s['x']} and resting.",f"الآن هما ينظران إلى {s['xa']} ويستريحان."),
],f"Who is helping {c['name']}?",f"من يساعد {c['ar']}؟",c['friend'],'friend')
def pat15(c,s): return ([
 (f"Yesterday was a special day for {c['name']}.",f"أمس كان يومًا خاصًا لـ{c['ar']}."),
 (f"{c['pro']} was {s['p']} {s['tm']}.",f"{c['pro_ar']} كان {s['pa']} {s['tma']}." if c['pro']=='He' else f"{c['pro_ar']} كانت {s['pa']} {s['tma']}."),
 (f"{c['friend']} was there too.",f"{c['friend_ar']} كان هناك أيضًا."),
 (f"They were happy with {s['o']}.",f"كانا سعيدين بـ{s['oa']}."),
 (f"The weather was good, and they saw {s['x']} near them.",f"كان الطقس جيدًا، ورأيا {s['xa']} بالقرب منهما."),
 ("They were not tired at all.","لم يكونا متعبين أبدًا."),
 ("It was a day to remember.","كان يومًا لا يُنسى."),
],f"Where was {c['name']}?",f"أين كان {c['ar']}؟" if c['pro']=='He' else f"أين كانت {c['ar']}؟",s['p'],'place')
def pat16(c,s): return ([
 (f"{c['name']} had a busy day {s['tm']}.",f"كان عند {c['ar']} يوم مزدحم {s['tma']}."),
 (f"First, {c['pro'].lower()} went {s['p']}.",f"أولًا، ذهب {s['pa']}." if c['pro']=='He' else f"أولًا، ذهبت {s['pa']}."),
 (f"Then {c['pro'].lower()} enjoyed {s['o']} with {c['friend']}.",f"ثم استمتع بـ{s['oa']} مع {c['friend_ar']}." if c['pro']=='He' else f"ثم استمتعت بـ{s['oa']} مع {c['friend_ar']}."),
 ("They laughed and talked for a long time.","ضحكا وتحدثا لوقت طويل."),
 (f"Later, they rested and looked at {s['x']}.",f"لاحقًا، استراحا ونظرا إلى {s['xa']}."),
 (f"\"Did you like today?\" asked {c['friend']}.",f"سأل {c['friend_ar']}: هل أعجبك اليوم؟"),
 (f"\"Yes, I loved it,\" answered {c['name']}.",f"أجاب {c['ar']}: نعم، أحببته." if c['pro']=='He' else f"أجابت {c['ar']}: نعم، أحببته."),
],f"Who was with {c['name']}?",f"من كان مع {c['ar']}؟",c['friend'],'friend')
def pat17(c,s): return ([
 (f"{c['name']} went {s['p']} {s['tm']}.",f"ذهب {c['ar']} {s['pa']} {s['tma']}." if c['pro']=='He' else f"ذهبت {c['ar']} {s['pa']} {s['tma']}."),
 (f"{c['pro']} saw {s['o']} there.",f"{c['pro_ar']} رأى {s['oa']} هناك." if c['pro']=='He' else f"{c['pro_ar']} رأت {s['oa']} هناك."),
 (f"{c['friend']} came with {c['name']}.",f"جاء {c['friend_ar']} مع {c['ar']}."),
 (f"They had {s['x']} and felt happy.",f"كان عندهما {s['xa']} وشعرا بالسعادة."),
 ("\"Did you have fun?\" asked "+c['friend']+".",f"سأل {c['friend_ar']}: هل استمتعت؟"),
 (f"\"Yes! It was great,\" said {c['name']}.",f"قال {c['ar']}: نعم! كان رائعًا." if c['pro']=='He' else f"قالت {c['ar']}: نعم! كان رائعًا."),
 ("They went home with big smiles.","ذهبا إلى البيت بابتسامات كبيرة."),
],f"What did {c['name']} see?",f"ماذا رأى {c['ar']}؟" if c['pro']=='He' else f"ماذا رأت {c['ar']}؟",s['o'],'object')
def pat18(c,s): return ([
 (f"{c['name']} has a plan for {s['tm']}.",f"عند {c['ar']} خطة لـ{s['tma']}."),
 (f"{c['pro']} is going to go {s['p']}.",f"{c['pro_ar']} سيذهب {s['pa']}." if c['pro']=='He' else f"{c['pro_ar']} ستذهب {s['pa']}."),
 (f"{c['friend']} is going to come too.",f"{c['friend_ar']} سيأتي أيضًا."),
 (f"They are going to enjoy {s['o']}.",f"هما سيستمتعان بـ{s['oa']}."),
 (f"\"Are you going to bring {s['x']}?\" asks {c['friend']}.",f"يسأل {c['friend_ar']}: هل ستجلب {s['xa']}؟"),
 (f"\"Yes, I am,\" says {c['name']}.",f"يقول {c['ar']}: نعم." if c['pro']=='He' else f"تقول {c['ar']}: نعم."),
 ("It is going to be a wonderful day.","سيكون يومًا رائعًا."),
],f"Where is {c['name']} going to go?",f"أين سيذهب {c['ar']}؟" if c['pro']=='He' else f"أين ستذهب {c['ar']}؟",s['p'],'place')
def pat19(c,s): return ([
 (f"{c['name']} is {s['p']} {s['tm']}.",f"{c['ar']} {s['pa']} {s['tma']}."),
 (f"{cap(s['o'])} is bigger than {s['x']}.",f"{cap(s['oa'])} أكبر من {s['xa']}."),
 (f"\"Which is the best?\" asks {c['friend']}.",f"يسأل {c['friend_ar']}: أيهما الأفضل؟"),
 (f"\"This one is better, and that one is the best,\" says {c['name']}.",f"يقول {c['ar']}: هذا أفضل، وذلك هو الأفضل." if c['pro']=='He' else f"تقول {c['ar']}: هذا أفضل، وذلك هو الأفضل."),
 ("They compare small, big, and the biggest.","هما يقارنان الصغير والكبير والأكبر."),
 (f"{c['name']} is happier than yesterday.",f"{c['ar']} أسعد من أمس."),
 ("Comparing things is fun and easy.","مقارنة الأشياء ممتعة وسهلة."),
],f"What is bigger?",f"ما الأكبر؟",s['o'],'object')
def pat20(c,s): return ([
 (f"{c['name']} is {s['p']} {s['tm']}.",f"{c['ar']} {s['pa']} {s['tma']}."),
 (f"\"I would like {s['o']}, please,\" says {c['name']}.",f"يقول {c['ar']}: أود {s['oa']} من فضلك." if c['pro']=='He' else f"تقول {c['ar']}: أود {s['oa']} من فضلك."),
 (f"\"Do you want any {s['x']}?\" asks {c['friend']}.",f"يسأل {c['friend_ar']}: هل تريد أي {s['xa']}؟"),
 ("\"Yes, some, please. Not much,\" answers "+c['name']+".",f"يجيب {c['ar']}: نعم، بعضًا من فضلك. ليس كثيرًا." if c['pro']=='He' else f"تجيب {c['ar']}: نعم، بعضًا من فضلك. ليس كثيرًا."),
 ("\"How many do you need?\"","كم تحتاج؟"),
 ("\"Just a few. Thank you very much!\"","القليل فقط. شكرًا جزيلًا!"),
 ("They smile and enjoy their day.","هما يبتسمان ويستمتعان بيومهما."),
],f"What would {c['name']} like?",f"ماذا يود {c['ar']}؟" if c['pro']=='He' else f"ماذا تود {c['ar']}؟",s['o'],'object')
PATTERNS=[pat1,pat2,pat3,pat4,pat5,pat6,pat7,pat8,pat9,pat10,pat11,pat12,pat13,pat14,pat15,pat16,pat17,pat18,pat19,pat20]

# ---------------- Vocabulary ----------------
VOCAB_RAW=[
("Greetings","👋","hello=مرحبًا|hi=أهلًا|good morning=صباح الخير|good afternoon=طاب يومك|good evening=مساء الخير|good night=تصبح على خير|please=من فضلك|thank you=شكرًا لك|sorry=آسف|excuse me=عذرًا|goodbye=إلى اللقاء|see you=أراك لاحقًا"),
("Numbers","🔢","one=واحد|two=اثنان|three=ثلاثة|four=أربعة|five=خمسة|six=ستة|seven=سبعة|eight=ثمانية|nine=تسعة|ten=عشرة|twenty=عشرون|one hundred=مائة"),
("Time","🕐","today=اليوم|tomorrow=غدًا|yesterday=أمس|morning=صباح|afternoon=بعد الظهر|evening=مساء|night=ليل|hour=ساعة|minute=دقيقة|week=أسبوع|month=شهر|year=سنة"),
("Days and Months","📅","Monday=الاثنين|Tuesday=الثلاثاء|Wednesday=الأربعاء|Thursday=الخميس|Friday=الجمعة|Saturday=السبت|Sunday=الأحد|January=يناير|March=مارس|June=يونيو|September=سبتمبر|December=ديسمبر"),
("Colors","🎨","red=أحمر|blue=أزرق|green=أخضر|yellow=أصفر|black=أسود|white=أبيض|orange=برتقالي|pink=وردي|purple=بنفسجي|brown=بني|grey=رمادي|gold=ذهبي"),
("Family","👨‍👩‍👧","mother=أم|father=أب|sister=أخت|brother=أخ|grandmother=جدة|grandfather=جد|son=ابن|daughter=ابنة|husband=زوج|wife=زوجة|baby=طفل رضيع|family=عائلة"),
("Body","🧍","head=رأس|hair=شعر|eye=عين|ear=أذن|nose=أنف|mouth=فم|hand=يد|arm=ذراع|leg=ساق|foot=قدم|back=ظهر|heart=قلب"),
("Clothes","👕","shirt=قميص|dress=فستان|trousers=بنطلون|skirt=تنورة|shoes=أحذية|hat=قبعة|coat=معطف|jacket=سترة|bag=حقيبة|watch=ساعة يد|glasses=نظارة|scarf=وشاح"),
("Food and Drink","🍞","bread=خبز|rice=أرز|chicken=دجاج|fish=سمك|egg=بيضة|cheese=جبن|apple=تفاحة|banana=موزة|water=ماء|milk=حليب|tea=شاي|coffee=قهوة"),
("Home","🏠","house=بيت|room=غرفة|kitchen=مطبخ|bathroom=حمام|bedroom=غرفة نوم|door=باب|window=نافذة|table=طاولة|chair=كرسي|bed=سرير|garden=حديقة|key=مفتاح"),
("School","🎒","school=مدرسة|teacher=معلم|student=طالب|book=كتاب|pen=قلم|pencil=قلم رصاص|notebook=دفتر|lesson=درس|question=سؤال|answer=إجابة|classroom=فصل|homework=واجب منزلي"),
("Jobs","💼","doctor=طبيب|nurse=ممرضة|driver=سائق|cook=طباخ|farmer=مزارع|artist=فنان|engineer=مهندس|shopkeeper=صاحب محل|police officer=ضابط شرطة|writer=كاتب|singer=مغنٍ|footballer=لاعب كرة قدم"),
("Town and Places","🏙️","town=بلدة|city=مدينة|village=قرية|shop=محل|market=سوق|bank=بنك|hospital=مستشفى|park=حديقة عامة|station=محطة|airport=مطار|restaurant=مطعم|library=مكتبة"),
("Transport","🚌","car=سيارة|bus=حافلة|train=قطار|plane=طائرة|bike=دراجة|boat=قارب|taxi=سيارة أجرة|road=طريق|street=شارع|bridge=جسر|ticket=تذكرة|journey=رحلة"),
("Weather","🌦️","sunny=مشمس|rainy=ممطر|cloudy=غائم|windy=عاصف|hot=حار|cold=بارد|warm=دافئ|cool=لطيف البرودة|snow=ثلج|rain=مطر|sun=شمس|sky=سماء"),
("Animals","🐶","dog=كلب|cat=قطة|bird=طائر|fish=سمكة|horse=حصان|cow=بقرة|sheep=خروف|duck=بطة|lion=أسد|elephant=فيل|monkey=قرد|rabbit=أرنب"),
("Hobbies and Sports","⚽","football=كرة القدم|tennis=تنس|swimming=سباحة|reading=قراءة|drawing=رسم|music=موسيقى|cooking=طبخ|fishing=صيد|cycling=ركوب الدراجة|singing=غناء|dancing=رقص|photography=تصوير"),
("Shopping and Money","🛒","money=مال|price=سعر|cheap=رخيص|expensive=غالٍ|buy=يشتري|sell=يبيع|pay=يدفع|shop=محل|bag=حقيبة|size=مقاس|small=صغير|big=كبير"),
("Health","🏥","doctor=طبيب|hospital=مستشفى|medicine=دواء|headache=صداع|toothache=ألم أسنان|tired=متعب|sick=مريض|healthy=صحي|pain=ألم|fever=حمى|rest=راحة|better=أفضل"),
("Daily Routines","🌅","get up=يستيقظ|wash=يغسل|eat breakfast=يتناول الفطور|go to work=يذهب إلى العمل|study=يذاكر|cook=يطبخ|clean=ينظف|walk=يمشي|read=يقرأ|watch TV=يشاهد التلفاز|sleep=ينام|wake up=يستيقظ"),
("Feelings","😊","happy=سعيد|sad=حزين|tired=متعب|hungry=جائع|thirsty=عطشان|angry=غاضب|afraid=خائف|kind=طيب|funny=مضحك|busy=مشغول|ready=جاهز|proud=فخور"),
("Countries and Languages","🌍","Egypt=مصر|Arabic=العربية|English=الإنجليزية|France=فرنسا|French=الفرنسية|Italy=إيطاليا|Italian=الإيطالية|Spain=إسبانيا|Spanish=الإسبانية|America=أمريكا|England=إنجلترا|language=لغة"),
("Nature","🌳","tree=شجرة|flower=زهرة|river=نهر|sea=بحر|beach=شاطئ|mountain=جبل|grass=عشب|leaf=ورقة شجر|stone=حجر|cloud=سحابة|moon=قمر|star=نجمة"),
("Useful Verbs","🏃","go=يذهب|come=يأتي|eat=يأكل|drink=يشرب|read=يقرأ|write=يكتب|speak=يتكلم|listen=يستمع|play=يلعب|work=يعمل|live=يعيش|love=يحب"),
]
VOCAB=[{"title":t,"icon":i,"words":[{"en":w.split("=")[0],"ar":w.split("=")[1]} for w in raw.split("|")]} for t,i,raw in VOCAB_RAW]

PHRASES=[
("Meeting People","🤝",[("Hello! What is your name?","مرحبًا! ما اسمك؟"),("My name is Youssef.","اسمي يوسف."),("Where are you from?","من أين أنت؟"),("I am from Egypt.","أنا من مصر."),("Nice to meet you.","سعيد بلقائك."),("Nice to meet you too.","وأنا سعيد بلقائك أيضًا.")]),
("At a Café","☕",[("Good morning!","صباح الخير!"),("I would like a tea, please.","أود شايًا من فضلك."),("With sugar or without sugar?","بسكر أم بدون سكر؟"),("With a little sugar, please.","بقليل من السكر من فضلك."),("Anything else?","أي شيء آخر؟"),("No, thank you. How much is it?","لا، شكرًا. كم سعره؟")]),
("Shopping","🛍️",[("Excuse me, how much is this shirt?","عذرًا، كم سعر هذا القميص؟"),("It is two hundred pounds.","سعره مائتا جنيه."),("Do you have a smaller size?","هل عندك مقاس أصغر؟"),("Yes, here you are.","نعم، تفضل."),("I will take it, please.","سآخذه من فضلك."),("Thank you very much!","شكرًا جزيلًا!")]),
("Asking the Way","🧭",[("Excuse me, where is the station?","عذرًا، أين المحطة؟"),("Go straight, then turn left.","اذهب مستقيمًا، ثم انعطف يسارًا."),("Is it far from here?","هل هو بعيد من هنا؟"),("No, it is near the bank.","لا، إنه قرب البنك."),("Thank you for your help.","شكرًا لمساعدتك."),("You are welcome.","على الرحب والسعة.")]),
("At the Doctor","🩺",[("Good morning, doctor.","صباح الخير يا دكتور."),("I have a headache.","عندي صداع."),("Since when?","منذ متى؟"),("Since yesterday.","منذ أمس."),("Take this medicine and rest.","خذ هذا الدواء واسترح."),("Thank you, doctor.","شكرًا يا دكتور.")]),
("On the Phone","📱",[("Hello, this is Sara.","مرحبًا، أنا سارة."),("Hi Sara! How are you?","أهلًا سارة! كيف حالك؟"),("I am fine, thank you.","أنا بخير، شكرًا."),("Can we meet tomorrow?","هل يمكن أن نتقابل غدًا؟"),("Yes, at five o'clock.","نعم، في الخامسة."),("Great! See you tomorrow.","رائع! أراك غدًا.")]),
("At School","🏫",[("Good morning, teacher.","صباح الخير يا معلم."),("Open your books, please.","افتحوا كتبكم من فضلكم."),("I do not understand.","أنا لا أفهم."),("Can you repeat that, please?","هل يمكنك تكرار ذلك من فضلك؟"),("Of course. Listen carefully.","بالطبع. استمع جيدًا."),("Now I understand. Thank you!","الآن فهمت. شكرًا!")]),
("Making Plans","🗓️",[("What are you going to do on Friday?","ماذا ستفعل يوم الجمعة؟"),("I am going to visit my family.","سأزور عائلتي."),("Would you like to come with me?","هل تود المجيء معي؟"),("Yes, I would love to.","نعم، أود ذلك كثيرًا."),("We can meet at ten.","يمكن أن نتقابل في العاشرة."),("Perfect! See you then.","ممتاز! أراك حينها.")]),
]
PRON=[
("Alphabet A–Z","🔤",[("A B C D E F G","الحروف من A إلى G"),("H I J K L M N","الحروف من H إلى N"),("O P Q R S T","الحروف من O إلى T"),("U V W X Y Z","الحروف من U إلى Z")]),
("Short Vowels","🗣️",[("cat, bag, map","صوت a القصير"),("bed, pen, ten","صوت e القصير"),("fish, milk, sit","صوت i القصير"),("hot, dog, box","صوت o القصير"),("cup, bus, sun","صوت u القصير")]),
("Long Sounds","🎵",[("cake, name, day","صوت a الطويل"),("tree, see, tea","صوت ee الطويل"),("bike, five, time","صوت i الطويل"),("home, nose, go","صوت o الطويل"),("blue, music, you","صوت u الطويل")]),
("Tricky Sounds","👂",[("think, three, thank you","صوت th الخفيف"),("this, that, mother","صوت th الثقيل"),("ship, fish, shop","صوت sh"),("chair, cheese, lunch","صوت ch"),("sing, king, morning","صوت ng")]),
("Word Stress","💪",[("TEAcher, STUdent, DOCtor","النبر على المقطع الأول"),("baNAna, poTAto, toMAto","النبر على المقطع الثاني"),("PHOto, PHOtograph","النبر يتغير مع الكلمة"),("I LOVE English.","النبر على الكلمة المهمة")]),
]

def build():
    units=[]; stories=[]; sid=0
    pools={"place":[],"object":[],"act":[],"time":[],"friend":[],"freq":["always","usually","sometimes"],"yesno":["Yes, they do","No, they don't","Yes, they are"],"where":["next to the door","under the table","in the bag"]}
    for ui,seeds in enumerate(SEEDS):
        for t in seeds:
            s=S(t); pools["place"].append(s["p"]); pools["object"].append(s["o"]); pools["act"].append(s["a"]); pools["time"].append(s["tm"])
    pools["friend"]=[c[0] for c in CH]
    for ui,(u,seeds) in enumerate(zip(UNITS,SEEDS)):
        title,icon,color,rule,rule_ar,form,examples,mistake,ex=u
        units.append({"id":ui+1,"title":title,"icon":icon,"color":color,"rule":rule,"ruleAr":rule_ar,
          "form":[{"en":a,"ar":b} for a,b in form],"examples":[{"en":a,"ar":b} for a,b in examples],
          "mistake":{"en":mistake[0],"ar":mistake[1]},
          "exercise":{"q":ex[0],"qAr":ex[1],"options":ex[2],"answer":ex[3],"why":ex[4],"whyAr":ex[5]}})
        for si,t in enumerate(seeds):
            sid+=1; s=S(t); c=C(ui*2+si)
            sentences,q,q_ar,correct,pool=PATTERNS[ui](c,s)
            # distractors: deterministic picks from pool, different from correct
            cand=[x for x in dict.fromkeys(pools[pool]) if x!=correct]
            d1=cand[(sid*3)%len(cand)]; d2=cand[(sid*7+1)%len(cand)]
            if d2==d1: d2=cand[(sid*7+2)%len(cand)]
            opts=[correct,d1,d2]; rot=sid%3; opts=opts[rot:]+opts[:rot]
            stories.append({"id":sid,"unit":ui+1,"unitTitle":title,"title":s["t"],"titleAr":s["ta"],
              "icon":icon,"color":color,
              "sentences":[{"en":a,"ar":b} for a,b in sentences],
              "focus":[1,3,5],
              "keyWords":[{"en":s["o"],"ar":s["oa"]},{"en":s["x"],"ar":s["xa"]},{"en":s["a"],"ar":s["aa"]}],
              "question":{"q":q,"qAr":q_ar,"options":opts,"answer":opts.index(correct)}})
    data={"units":units,"stories":stories,"vocab":VOCAB,
      "phrases":[{"title":t,"icon":i,"lines":[{"en":a,"ar":b} for a,b in lines]} for t,i,lines in PHRASES],
      "pron":[{"title":t,"icon":i,"lines":[{"en":a,"ar":b} for a,b in lines]} for t,i,lines in PRON]}
    # validation
    assert len(units)==20, len(units)
    assert len(stories)==100, len(stories)
    for st in stories:
        assert st["unitTitle"] and 6<=len(st["sentences"])<=8, st
        assert all(x["en"].strip() and x["ar"].strip() for x in st["sentences"]), st
        assert st["question"]["q"] and len(st["question"]["options"])==3, st
    # Split into two files so each stays small enough to upload via the GitHub API.
    www=os.path.join(os.path.dirname(__file__),"..","app","src","main","assets","www")
    os.makedirs(www,exist_ok=True)
    part1={"units":units,"stories":stories[:50]}
    rest={k:v for k,v in data.items() if k not in ("units","stories")}
    out=os.path.join(www,"data.js")
    with open(out,"w",encoding="utf-8") as f:
        f.write("window.DATA="+json.dumps(part1,ensure_ascii=False,separators=(",",":"))+";\n")
    out2=os.path.join(www,"data2.js")
    with open(out2,"w",encoding="utf-8") as f:
        f.write("window.DATA.stories.push(..."+json.dumps(stories[50:],ensure_ascii=False,separators=(",",":"))+");")
        f.write("Object.assign(window.DATA,"+json.dumps(rest,ensure_ascii=False,separators=(",",":"))+");\n")
    print(f"units={len(units)} stories={len(stories)} vocab_topics={len(VOCAB)} words={sum(len(v['words']) for v in VOCAB)} phrases={len(PHRASES)} pron={len(PRON)}")
    print("wrote",os.path.normpath(out),os.path.getsize(out),"bytes and",os.path.normpath(out2),os.path.getsize(out2),"bytes")
if __name__=="__main__": build()

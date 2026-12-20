/* Курс 2 — Яна. Швейное производство, ткани, оборудование, дизайн одежды, профессиональное общение. */
window.COURSES = window.COURSES || {};

COURSES.wife = {
  id: "wife",
  name: "Яна",
  greetName: "Яна",
  emoji: "🧵",
  tagline: "Швейное производство · ткани · дизайн одежды",
  goals: [
    "Бытовое общение",
    "Общение на швейном производстве",
    "Ткани, материалы, оборудование и технологии пошива",
    "Терминология дизайна одежды",
    "Профессиональное общение"
  ],
  months: [
    {
      id: "m1",
      num: 1,
      title: "Месяц 1. Мастерская, ткани и дизайн",
      subtitle: "База общения, материалы, оборудование и термины дизайна",
      goal: "К концу месяца вы описываете ткань, называете швейное оборудование и операции, обсуждаете эскиз и посадку изделия.",
      weeks: [
        {
          id: "m1w1",
          num: 1,
          title: "Неделя 1. Мастерская и рабочий день",
          focus: "Present Simple, there is/are, 14 слов о мастерской",
          plan: [
            { d: "Пн", t: "Словарь недели: 14 слов + произношение", m: 20 },
            { d: "Вт", t: "Грамматика: Present Simple + there is/are", m: 20 },
            { d: "Ср", t: "Диалог 1 «Утро в мастерской» + роль", m: 20 },
            { d: "Чт", t: "Аудирование + диалог 2", m: 20 },
            { d: "Пт", t: "Проверка недели (8 заданий)", m: 15 },
            { d: "Сб", t: "Повторение слов", m: 10 },
            { d: "Вс", t: "Отдых: подкаст о моде на английском", m: 15 }
          ],
          vocab: [
            { en: "workshop", ipa: "/ˈwɜːkʃɒp/", ru: "мастерская, цех", ex: "The workshop is on the second floor.", exRu: "Мастерская на втором этаже.", tag: "мастерская" },
            { en: "seamstress", ipa: "/ˈsiːmstrəs/", ru: "швея", ex: "She is an experienced seamstress.", exRu: "Она опытная швея.", tag: "мастерская" },
            { en: "shift", ipa: "/ʃɪft/", ru: "смена", ex: "My shift starts at nine.", exRu: "Моя смена начинается в девять.", tag: "мастерская" },
            { en: "fabric", ipa: "/ˈfæbrɪk/", ru: "ткань", ex: "This fabric is very soft.", exRu: "Эта ткань очень мягкая.", tag: "ткани" },
            { en: "thread", ipa: "/θred/", ru: "нитка", ex: "The thread colour must match the fabric.", exRu: "Цвет нитки должен совпадать с тканью.", tag: "мастерская" },
            { en: "needle", ipa: "/ˈniːdl/", ru: "игла", ex: "Change the needle before you start.", exRu: "Замените иглу перед началом работы.", tag: "оборудование" },
            { en: "sewing machine", ipa: "/ˈsəʊɪŋ məˌʃiːn/", ru: "швейная машина", ex: "The sewing machine is very quiet.", exRu: "Швейная машина очень тихая.", tag: "оборудование" },
            { en: "stitch", ipa: "/stɪtʃ/", ru: "стежок; строчить", ex: "The stitch is too long.", exRu: "Стежок слишком длинный.", tag: "мастерская" },
            { en: "measure", ipa: "/ˈmeʒə/", ru: "измерять", ex: "Measure the length first.", exRu: "Сначала измерьте длину.", tag: "мастерская" },
            { en: "pattern", ipa: "/ˈpætn/", ru: "выкройка", ex: "Cut the pattern from paper.", exRu: "Вырежьте выкройку из бумаги.", tag: "мастерская" },
            { en: "cut", ipa: "/kʌt/", ru: "резать, кроить", ex: "Cut the fabric along the line.", exRu: "Разрежьте ткань по линии.", tag: "мастерская" },
            { en: "iron", ipa: "/ˈaɪən/", ru: "утюг; гладить", ex: "Iron the seam flat.", exRu: "Заутюжьте шов.", tag: "мастерская" },
            { en: "hem", ipa: "/hem/", ru: "подгибка, подол", ex: "The hem is two centimetres wide.", exRu: "Подгибка шириной два сантиметра.", tag: "мастерская" },
            { en: "sample", ipa: "/ˈsɑːmpl/", ru: "образец", ex: "We made the first sample.", exRu: "Мы сделали первый образец.", tag: "мастерская" }
          ],
          grammar: [
            {
              title: "Present Simple — что делаем каждый день",
              text: "I sew dresses. / She sews dresses.\nI don't work on Sunday. / He doesn't cut fabric.\nDo you make samples? / Does she use an overlock?\n\nВ 3-м лице (he / she / it) к глаголу добавляется -s: sew → sews, cut → cuts.",
              table: {
                head: ["", "Утверждение", "Отрицание", "Вопрос"],
                rows: [
                  ["I / you / we / they", "sew", "don't sew", "Do ... sew?"],
                  ["he / she / it", "sews", "doesn't sew", "Does ... sew?"]
                ]
              },
              tip: "Маркеры: every day, usually, always, often, sometimes, never."
            },
            {
              title: "There is / There are и предлоги места",
              text: "There is a cutting table in the workshop. (ед. ч.)\nThere are three sewing machines. (мн. ч.)\n\nThe scissors are on the table. / The thread is next to the machine. / The box is under the table. / The pattern is in the drawer.",
              tip: "on — на, in — в, under — под, next to — рядом с, between — между."
            }
          ],
          dialogues: [
            {
              title: "Утро в мастерской",
              scene: "Вы начинаете смену, старший мастер Анна даёт задания.",
              lines: [
                { who: "A", en: "Good morning. Here is your work for today.", ru: "Доброе утро. Вот ваша работа на сегодня." },
                { who: "B", en: "Morning. What do I sew first?", ru: "Доброе утро. Что я шью первым?" },
                { who: "A", en: "First, finish the blue dresses. There are ten of them.", ru: "Сначала закончите синие платья. Их десять." },
                { who: "B", en: "Where is the fabric?", ru: "Где ткань?" },
                { who: "A", en: "It is on the cutting table. Use grey thread.", ru: "Она на раскройном столе. Используйте серую нитку." },
                { who: "B", en: "Okay. Do we have a sample for this dress?", ru: "Хорошо. У нас есть образец этого платья?" },
                { who: "A", en: "Yes, the sample is next to the machine.", ru: "Да, образец рядом с машиной." },
                { who: "B", en: "Perfect. I'll start right now.", ru: "Отлично. Начну прямо сейчас." }
              ],
              note: "Here is your... / Where is...? / It is on... — базовые рабочие фразы."
            },
            {
              title: "Прошу помочь с машиной",
              scene: "Машина плохо строчит, вы обращаетесь к коллеге.",
              lines: [
                { who: "A", en: "Excuse me, can you help me?", ru: "Извините, можете мне помочь?" },
                { who: "B", en: "Sure. What's the problem?", ru: "Конечно. В чём проблема?" },
                { who: "A", en: "The stitches are too loose.", ru: "Стежки слишком слабые." },
                { who: "B", en: "Let me see. Maybe the thread tension is wrong.", ru: "Дайте посмотрю. Возможно, неправильное натяжение нити." },
                { who: "A", en: "Should I change the needle?", ru: "Мне поменять иглу?" },
                { who: "B", en: "No, the needle is new. Just adjust the tension.", ru: "Нет, игла новая. Просто отрегулируйте натяжение." },
                { who: "A", en: "Okay, I'll try. Thank you!", ru: "Хорошо, попробую. Спасибо!" }
              ],
              note: "Can you help me? / What's the problem? / Let me see. — спасают в любой ситуации."
            }
          ],
          listening: [
            {
              id: "wife-m1-w1-l1",
              title: "Задание от старшего мастера",
              note: "Слушайте и запишите, что нужно сделать.",
              script: [
                { en: "Hi, it's Anna. Tomorrow we start a new order.", ru: "Привет, это Анна. Завтра мы начинаем новый заказ." },
                { en: "Please cut twenty metres of blue fabric.", ru: "Пожалуйста, раскроите двадцать метров синей ткани." },
                { en: "Use white thread and a new needle.", ru: "Используйте белую нитку и новую иглу." },
                { en: "The first sample is due on Friday.", ru: "Первый образец нужен к пятнице." }
              ],
              qs: [
                { q: "How much fabric should she cut?", options: ["Ten metres", "Twelve metres", "Twenty metres"], a: 2, explain: "cut twenty metres of blue fabric." },
                { q: "When is the first sample needed?", options: ["On Monday", "On Friday", "Tomorrow"], a: 1, explain: "The first sample is due on Friday." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "She ___ in a small workshop.", options: ["work", "works", "working"], a: 1, tag: "Present Simple", explain: "She → works." },
            { type: "gap", q: "I ___ (to sew) dresses every day.", a: "sew", tag: "Present Simple", explain: "I + глагол без -s." },
            { type: "choice", q: "There ___ three sewing machines in the room.", options: ["is", "are", "have"], a: 1, tag: "there is/are", explain: "three machines → There are." },
            { type: "gap", q: "The scissors are ___ the table. (на)", a: "on", tag: "Предлоги", explain: "on the table." },
            { type: "choice", q: "___ she cut the fabric by hand?", options: ["Do", "Does", "Is"], a: 1, tag: "Вопросы", explain: "she → Does." },
            { type: "gap", q: "The colour of the ___ must match the fabric. (нитка)", a: "thread", tag: "Лексика", explain: "thread — нитка." },
            { type: "choice", q: "The sample is ___ the machine.", options: ["next to", "next", "near to"], a: 0, tag: "Предлоги", explain: "next to — рядом с." },
            { type: "translate", q: "Где выкройка?", a: "Where is the pattern?", accept: ["where's the pattern"], tag: "Перевод", explain: "Where is...?" }
          ]
        },
        {
          id: "m1w2",
          num: 2,
          title: "Неделя 2. Ткани и материалы",
          focus: "Прилагательные, some/any, much/many, 14 слов о тканях",
          plan: [
            { d: "Пн", t: "Словарь: виды тканей и волокон", m: 20 },
            { d: "Вт", t: "Грамматика: порядок прилагательных, much/many", m: 20 },
            { d: "Ср", t: "Диалог 1 «У поставщика тканей» + роль", m: 20 },
            { d: "Чт", t: "Аудирование: поставка ткани", m: 15 },
            { d: "Пт", t: "Диалог 2 «Описываем ткань дизайнеру» + тест", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "cotton", ipa: "/ˈkɒtn/", ru: "хлопок", ex: "This shirt is made of cotton.", exRu: "Эта рубашка из хлопка.", tag: "ткани" },
            { en: "linen", ipa: "/ˈlɪnɪn/", ru: "лён", ex: "Linen is cool in summer.", exRu: "Лён прохладный летом.", tag: "ткани" },
            { en: "wool", ipa: "/wʊl/", ru: "шерсть", ex: "Wool keeps you warm.", exRu: "Шерсть согревает.", tag: "ткани" },
            { en: "silk", ipa: "/sɪlk/", ru: "шёлк", ex: "Silk is smooth and shiny.", exRu: "Шёлк гладкий и блестящий.", tag: "ткани" },
            { en: "polyester", ipa: "/ˌpɒliˈestə/", ru: "полиэстер", ex: "Polyester is cheap and strong.", exRu: "Полиэстер дешёвый и прочный.", tag: "ткани" },
            { en: "jersey", ipa: "/ˈdʒɜːzi/", ru: "трикотаж, джерси", ex: "Jersey stretches well.", exRu: "Трикотаж хорошо тянется.", tag: "ткани" },
            { en: "denim", ipa: "/ˈdenɪm/", ru: "деним, джинсовая ткань", ex: "Denim is used for jeans.", exRu: "Деним используют для джинсов.", tag: "ткани" },
            { en: "lining", ipa: "/ˈlaɪnɪŋ/", ru: "подкладка", ex: "The coat has a warm lining.", exRu: "У пальто тёплая подкладка.", tag: "ткани" },
            { en: "interfacing", ipa: "/ˈɪntəfeɪsɪŋ/", ru: "прокладочный материал", ex: "Use interfacing for the collar.", exRu: "Используйте прокладку для воротника.", tag: "ткани" },
            { en: "stretch", ipa: "/stretʃ/", ru: "растяжимость; тянуться", ex: "This fabric has good stretch.", exRu: "У этой ткани хорошая растяжимость.", tag: "ткани" },
            { en: "weight", ipa: "/weɪt/", ru: "вес, плотность", ex: "The weight is 200 grams per square metre.", exRu: "Плотность — 200 граммов на квадратный метр.", tag: "ткани" },
            { en: "weave", ipa: "/wiːv/", ru: "переплетение", ex: "It has a loose weave.", exRu: "У неё рыхлое переплетение.", tag: "ткани" },
            { en: "dye", ipa: "/daɪ/", ru: "красить; краситель", ex: "This fabric is easy to dye.", exRu: "Эта ткань легко красится.", tag: "ткани" },
            { en: "shrink", ipa: "/ʃrɪŋk/", ru: "садиться (о ткани)", ex: "Cotton can shrink after washing.", exRu: "Хлопок может сесть после стирки.", tag: "ткани" }
          ],
          grammar: [
            {
              title: "Прилагательные: порядок и описание",
              text: "Мнение → размер → цвет → материал → существительное.\n\nA beautiful long blue silk dress.\nA soft light cotton fabric.\n\nМатериал ставим ближе к существительному: a cotton shirt, a wool coat.",
              tip: "Скажите о своей ткани: It is soft, light and natural."
            },
            {
              title: "some / any, much / many, a lot of",
              text: "some — в утверждениях: We have some silk.\nany — в вопросах и отрицаниях: Do you have any linen? / We don't have any wool.\n\nmuch + неисчисляемые: much fabric? / How much cotton do we need?\nmany + исчисляемые: many buttons? / How many metres do you need?\na lot of — и там, и там: a lot of work, a lot of dresses.",
              table: {
                head: ["", "Неисчисляемые", "Исчисляемые"],
                rows: [
                  ["Сколько?", "How much fabric?", "How many buttons?"],
                  ["Много", "much / a lot of", "many / a lot of"],
                  ["Немного", "a little", "a few"]
                ]
              },
              tip: "fabric, cotton, thread, silk — неисчисляемые (без артикля a и без -s)."
            }
          ],
          dialogues: [
            {
              title: "У поставщика тканей",
              scene: "Вы выбираете ткань для нового заказа.",
              lines: [
                { who: "A", en: "Good morning. Can I help you?", ru: "Доброе утро. Могу я вам помочь?" },
                { who: "B", en: "Yes, I'm looking for a light fabric for summer dresses.", ru: "Да, я ищу лёгкую ткань для летних платьев." },
                { who: "A", en: "How about this linen? It is natural and breathable.", ru: "Как насчёт этого льна? Он натуральный и дышащий." },
                { who: "B", en: "It feels nice. Does it shrink after washing?", ru: "Приятный на ощупь. Он садится после стирки?" },
                { who: "A", en: "A little, so wash it in cold water.", ru: "Немного, поэтому стирайте в холодной воде." },
                { who: "B", en: "How much does it cost per metre?", ru: "Сколько он стоит за метр?" },
                { who: "A", en: "Twelve euros per metre. How many metres do you need?", ru: "Двенадцать евро за метр. Сколько метров вам нужно?" },
                { who: "B", en: "Thirty metres, please. Do you have it in white?", ru: "Тридцать метров, пожалуйста. Есть в белом цвете?" }
              ],
              note: "I'm looking for... — «я ищу...» — главная фраза для магазина и поставщика."
            },
            {
              title: "Описываем ткань дизайнеру",
              scene: "Дизайнер спрашивает о свойствах материала.",
              lines: [
                { who: "A", en: "Tell me about this jersey. What is it like?", ru: "Расскажите об этом трикотаже. Какой он?" },
                { who: "B", en: "It is soft, stretchy and easy to sew.", ru: "Он мягкий, эластичный и лёгкий в пошиве." },
                { who: "A", en: "Does it keep its shape?", ru: "Он держит форму?" },
                { who: "B", en: "Yes, it does. It has good stretch and it doesn't shrink.", ru: "Да. У него хорошая растяжимость, и он не садится." },
                { who: "A", en: "Great. Is there a matching thread?", ru: "Отлично. Есть подходящая нитка?" },
                { who: "B", en: "Yes, we have thread in ten colours.", ru: "Да, у нас есть нитки десяти цветов." },
                { who: "A", en: "Perfect. Let's use it for the new collection.", ru: "Идеально. Используем его для новой коллекции." }
              ],
              note: "What is it like? — «какой он?»; It is soft and stretchy — простое описание."
            }
          ],
          listening: [
            {
              id: "wife-m1-w2-l1",
              title: "Поставка ткани",
              note: "Слушайте и определите, что привезли и когда.",
              script: [
                { en: "Hello, this is Maria from the fabric supplier.", ru: "Здравствуйте, это Мария от поставщика тканей." },
                { en: "Your order of cotton and lining is ready.", ru: "Ваш заказ хлопка и подкладки готов." },
                { en: "We will deliver it on Thursday morning.", ru: "Мы доставим его в четверг утром." },
                { en: "Please check the quantity when the boxes arrive.", ru: "Пожалуйста, проверьте количество, когда прибудут коробки." }
              ],
              qs: [
                { q: "What fabrics are in the order?", options: ["Silk and wool", "Cotton and lining", "Linen and denim"], a: 1, explain: "Your order of cotton and lining is ready." },
                { q: "When will they deliver it?", options: ["On Tuesday", "On Thursday morning", "On Friday evening"], a: 1, explain: "We will deliver it on Thursday morning." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "This dress is made ___ silk.", options: ["of", "from", "in"], a: 0, tag: "Предлоги", explain: "made of silk." },
            { type: "gap", q: "How ___ metres of fabric do you need?", a: "many", tag: "much/many", explain: "metres — исчисляемое → many." },
            { type: "choice", q: "How ___ cotton do we have?", options: ["many", "much", "a lot"], a: 1, tag: "much/many", explain: "cotton — неисчисляемое → much." },
            { type: "gap", q: "We don't have ___ wool. (any/some)", a: "any", tag: "some/any", explain: "Отрицание → any." },
            { type: "choice", q: "Choose the correct order:", options: ["a blue soft cotton fabric", "a soft blue cotton fabric", "a cotton soft blue fabric"], a: 1, tag: "Прилагательные", explain: "Мнение → цвет → материал." },
            { type: "gap", q: "Cotton can ___ after washing. (сесть)", a: "shrink", tag: "Лексика", explain: "shrink — садиться." },
            { type: "choice", q: "Denim is a very ___ fabric.", options: ["durable", "durability", "durably"], a: 0, tag: "Лексика", explain: "durable — прочный." },
            { type: "translate", q: "У этой ткани хорошая растяжимость.", a: "This fabric has good stretch.", accept: ["this fabric stretches well"], tag: "Перевод", explain: "have good stretch." }
          ]
        },
        {
          id: "m1w3",
          num: 3,
          title: "Неделя 3. Оборудование и операции пошива",
          focus: "Повелительное наклонение, can, 14 слов об оборудовании",
          plan: [
            { d: "Пн", t: "Словарь: машины, лапки, операции", m: 20 },
            { d: "Вт", t: "Грамматика: инструкции и порядок действий", m: 20 },
            { d: "Ср", t: "Диалог 1 «Неполадка с оверлоком»", m: 20 },
            { d: "Чт", t: "Аудирование: звонок механику", m: 15 },
            { d: "Пт", t: "Диалог 2 «Инструктируем новую коллегу» + тест", m: 25 },
            { d: "Сб", t: "Повторение + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "overlock", ipa: "/ˈəʊvəlɒk/", ru: "оверлок, обмёточная машина", ex: "The overlock finishes the edges.", exRu: "Оверлок обрабатывает края.", tag: "оборудование" },
            { en: "coverstitch", ipa: "/ˈkʌvəstɪtʃ/", ru: "распошивальная машина", ex: "Use the coverstitch for the hem.", exRu: "Используйте распошивальную машину для подгибки.", tag: "оборудование" },
            { en: "buttonhole", ipa: "/ˈbʌtnhəʊl/", ru: "петля", ex: "Sew four buttonholes on the front.", exRu: "Прострочите четыре петли на полочке.", tag: "операции" },
            { en: "zipper foot", ipa: "/ˈzɪpə fʊt/", ru: "лапка для молнии", ex: "Attach the zipper foot.", exRu: "Прикрепите лапку для молнии.", tag: "оборудование" },
            { en: "bobbin", ipa: "/ˈbɒbɪn/", ru: "шпулька", ex: "The bobbin is empty.", exRu: "Шпулька пустая.", tag: "оборудование" },
            { en: "tension", ipa: "/ˈtenʃn/", ru: "натяжение", ex: "Adjust the thread tension.", exRu: "Отрегулируйте натяжение нити.", tag: "оборудование" },
            { en: "stitch length", ipa: "/ˈstɪtʃ leŋθ/", ru: "длина стежка", ex: "Set the stitch length to 2.5.", exRu: "Установите длину стежка 2,5.", tag: "оборудование" },
            { en: "presser foot", ipa: "/ˈpresə fʊt/", ru: "лапка", ex: "Lower the presser foot.", exRu: "Опустите лапку.", tag: "оборудование" },
            { en: "steamer", ipa: "/ˈstiːmə/", ru: "отпариватель", ex: "Use the steamer on the seams.", exRu: "Обработайте швы отпаривателем.", tag: "оборудование" },
            { en: "cutter", ipa: "/ˈkʌtə/", ru: "раскройный нож, закройщик", ex: "The cutter is very sharp.", exRu: "Раскройный нож очень острый.", tag: "оборудование" },
            { en: "maintenance", ipa: "/ˈmeɪntənəns/", ru: "обслуживание", ex: "Regular maintenance keeps machines running.", exRu: "Регулярное обслуживание поддерживает машины в работе.", tag: "оборудование" },
            { en: "jam", ipa: "/dʒæm/", ru: "застревать, заедать", ex: "The fabric jammed under the foot.", exRu: "Ткань застряла под лапкой.", tag: "оборудование" },
            { en: "oil", ipa: "/ɔɪl/", ru: "масло; смазывать", ex: "Oil the machine once a week.", exRu: "Смазывайте машину раз в неделю.", tag: "оборудование" },
            { en: "spare part", ipa: "/ˌspeə ˈpɑːt/", ru: "запасная часть", ex: "We ordered a spare part.", exRu: "Мы заказали запасную часть.", tag: "оборудование" }
          ],
          grammar: [
            {
              title: "Повелительное наклонение — инструкции",
              text: "Cut the fabric along the line.\nDon't pull the fabric.\nLower the presser foot.\n\nВежливая просьба: Please check the tension. / Could you check the tension?",
              tip: "Инструкция = глагол в начале фразы без подлежащего."
            },
            {
              title: "Порядок действий: first, then, after that, finally",
              text: "First, cut the fabric.\nThen, sew the side seams.\nAfter that, attach the zipper.\nFinally, iron the dress.\n\nВопрос: What do I do first? / What's next?",
              tip: "Расскажите порядок пошива юбки из 4 шагов — вслух, с these words."
            }
          ],
          dialogues: [
            {
              title: "Неполадка с оверлоком",
              scene: "Оверлок пропускает стежки, вы звоните механику.",
              lines: [
                { who: "A", en: "Hello, it's Elena from the sewing workshop. Our overlock has a problem.", ru: "Здравствуйте, это Елена из швейной мастерской. У нашего оверлока проблема." },
                { who: "B", en: "What's wrong with it?", ru: "Что с ним?" },
                { who: "A", en: "It skips stitches and the thread breaks all the time.", ru: "Он пропускает стежки, и нитка постоянно рвётся." },
                { who: "B", en: "Did you change the needle?", ru: "Вы меняли иглу?" },
                { who: "A", en: "No, we didn't.", ru: "Нет, не меняли." },
                { who: "B", en: "Please change the needle and check the tension first.", ru: "Пожалуйста, сначала поменяйте иглу и проверьте натяжение." },
                { who: "A", en: "Okay. If it doesn't help, can you come tomorrow?", ru: "Хорошо. Если не поможет, вы можете приехать завтра?" },
                { who: "B", en: "Yes, I'm available tomorrow morning.", ru: "Да, я свободен завтра утром." }
              ],
              note: "If it doesn't help — «если не поможет». Очень полезная фраза."
            },
            {
              title: "Инструктируем новую коллегу",
              scene: "Вы показываете, как сшить простую юбку.",
              lines: [
                { who: "A", en: "Can you show me how to make this skirt?", ru: "Можете показать, как сшить эту юбку?" },
                { who: "B", en: "Sure. First, cut the fabric using this pattern.", ru: "Конечно. Сначала раскроите ткань по этой выкройке." },
                { who: "A", en: "What's next?", ru: "Что дальше?" },
                { who: "B", en: "Then sew the side seams and finish the edges with the overlock.", ru: "Затем стачайте боковые швы и обработайте края на оверлоке." },
                { who: "A", en: "Should I attach the zipper now?", ru: "Мне сейчас пришить молнию?" },
                { who: "B", en: "Yes. Use the zipper foot and set the stitch length to 2.5.", ru: "Да. Используйте лапку для молнии и поставьте длину стежка 2,5." },
                { who: "A", en: "And finally?", ru: "И наконец?" },
                { who: "B", en: "Press the hem, then iron the skirt. Great job!", ru: "Заутюжьте подгибку, затем отутюжьте юбку. Отличная работа!" }
              ],
              note: "First → Then → After that → Finally: каркас любой инструкции."
            }
          ],
          listening: [
            {
              id: "wife-m1-w3-l1",
              title: "Звонок механику",
              note: "Слушайте и определите проблему и время визита.",
              script: [
                { en: "Hi, this is Victor, the mechanic.", ru: "Здравствуйте, это Виктор, механик." },
                { en: "I can come to your workshop on Wednesday afternoon.", ru: "Я могу приехать в вашу мастерскую в среду днём." },
                { en: "Please do not use the overlock until I check it.", ru: "Пожалуйста, не используйте оверлок, пока я его не проверю." },
                { en: "And write down the machine model and serial number.", ru: "И запишите модель машины и серийный номер." }
              ],
              qs: [
                { q: "When will the mechanic come?", options: ["On Wednesday afternoon", "On Wednesday morning", "On Thursday"], a: 0, explain: "on Wednesday afternoon." },
                { q: "What should they write down?", options: ["The fabric weight", "The machine model and serial number", "The thread colour"], a: 1, explain: "the machine model and serial number." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ the presser foot before you sew.", options: ["Lower", "Lowers", "Lowering"], a: 0, tag: "Повелительное", explain: "Инструкция → глагол в начале." },
            { type: "gap", q: "First, cut the fabric. ___ , sew the seams. (Затем)", a: "then", tag: "Порядок", explain: "Then — затем." },
            { type: "choice", q: "Don't ___ the fabric while sewing.", options: ["pull", "pulls", "pulling"], a: 0, tag: "Повелительное", explain: "Don't + начальная форма." },
            { type: "gap", q: "The ___ is empty, so the machine can't sew. (шпулька)", a: "bobbin", tag: "Лексика", explain: "bobbin — шпулька." },
            { type: "choice", q: "The overlock ___ the edges of the fabric.", options: ["finish", "finishes", "finishing"], a: 1, tag: "Present Simple", explain: "The overlock → finishes." },
            { type: "gap", q: "Adjust the thread ___ . (натяжение)", a: "tension", tag: "Лексика", explain: "tension — натяжение." },
            { type: "translate", q: "Установите длину стежка 2,5.", a: "Set the stitch length to 2.5.", accept: ["set stitch length to 2.5", "set the stitch length to two point five"], tag: "Перевод", explain: "set ... to ..." },
            { type: "choice", q: "The fabric ___ under the foot, so I stopped the machine.", options: ["jam", "jammed", "jamming"], a: 1, tag: "Past Simple", explain: "Прошлое → jammed." }
          ]
        },
        {
          id: "m1w4",
          num: 4,
          title: "Неделя 4. Терминология дизайна одежды",
          focus: "Описание изделия, сравнительная степень, 14 терминов дизайна",
          plan: [
            { d: "Пн", t: "Словарь: детали одежды и силуэт", m: 20 },
            { d: "Вт", t: "Грамматика: описываем изделие, сравнения", m: 20 },
            { d: "Ср", t: "Диалог 1 «Обсуждаем эскиз»", m: 20 },
            { d: "Чт", t: "Аудирование: техническое задание дизайнера", m: 15 },
            { d: "Пт", t: "Диалог 2 «Отзыв о пробном образце» + тест", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Подготовка к экзамену", m: 20 }
          ],
          vocab: [
            { en: "silhouette", ipa: "/ˌsɪluˈet/", ru: "силуэт", ex: "This dress has a fitted silhouette.", exRu: "У этого платья приталенный силуэт.", tag: "дизайн" },
            { en: "neckline", ipa: "/ˈneklaɪn/", ru: "вырез горловины", ex: "The neckline is V-shaped.", exRu: "Вырез горловины V-образный.", tag: "дизайн" },
            { en: "sleeve", ipa: "/sliːv/", ru: "рукав", ex: "The sleeves are long and loose.", exRu: "Рукава длинные и свободные.", tag: "дизайн" },
            { en: "cuff", ipa: "/kʌf/", ru: "манжета", ex: "Add a button to the cuff.", exRu: "Добавьте пуговицу на манжету.", tag: "дизайн" },
            { en: "collar", ipa: "/ˈkɒlə/", ru: "воротник", ex: "The collar is too stiff.", exRu: "Воротник слишком жёсткий.", tag: "дизайн" },
            { en: "waistline", ipa: "/ˈweɪstlaɪn/", ru: "линия талии", ex: "The waistline is too high.", exRu: "Линия талии слишком высокая.", tag: "дизайн" },
            { en: "dart", ipa: "/dɑːt/", ru: "вытачка", ex: "Sew a dart at the back.", exRu: "Прострочите вытачку на спинке.", tag: "дизайн" },
            { en: "pleat", ipa: "/pliːt/", ru: "складка", ex: "The skirt has deep pleats.", exRu: "У юбки глубокие складки.", tag: "дизайн" },
            { en: "gathering", ipa: "/ˈɡæðərɪŋ/", ru: "сборка, сборки", ex: "Gathering at the waist adds volume.", exRu: "Сборки на талии добавляют объём.", tag: "дизайн" },
            { en: "seam allowance", ipa: "/ˈsiːm əˌlaʊəns/", ru: "припуск на шов", ex: "The seam allowance is one centimetre.", exRu: "Припуск на шов — один сантиметр.", tag: "дизайн" },
            { en: "fitting", ipa: "/ˈfɪtɪŋ/", ru: "примерка", ex: "The fitting is on Thursday.", exRu: "Примерка в четверг.", tag: "дизайн" },
            { en: "sketch", ipa: "/sketʃ/", ru: "эскиз", ex: "The designer sent a new sketch.", exRu: "Дизайнер прислал новый эскиз.", tag: "дизайн" },
            { en: "trim", ipa: "/trɪm/", ru: "отделка", ex: "Lace trim makes it elegant.", exRu: "Кружевная отделка делает его элегантным.", tag: "дизайн" },
            { en: "hemline", ipa: "/ˈhemlaɪn/", ru: "линия низа", ex: "The hemline is above the knee.", exRu: "Линия низа выше колена.", tag: "дизайн" }
          ],
          grammar: [
            {
              title: "Описание изделия: it has / it looks / it is made of",
              text: "It has a V-neck and long sleeves.\nIt looks modern and elegant.\nIt is made of soft cotton.\nThe skirt is too long. / The sleeves are too tight.",
              tip: "Описывайте изделие по схеме: силуэт → детали → материал → посадка."
            },
            {
              title: "Сравнительная и превосходная степень",
              text: "short → shorter → the shortest\nlong → longer → the longest\nelegant → more elegant → the most elegant\n\ngood → better → the best; bad → worse → the worst\n\nThis skirt is longer than that one. / This is the most comfortable dress.",
              tip: "too = слишком, enough = достаточно: too tight, not wide enough."
            }
          ],
          dialogues: [
            {
              title: "Обсуждаем эскиз",
              scene: "Дизайнер показывает эскиз платья.",
              lines: [
                { who: "A", en: "What do you think of this sketch?", ru: "Что вы думаете об этом эскизе?" },
                { who: "B", en: "I like it. It has a fitted silhouette and a V-neckline.", ru: "Мне нравится. У него приталенный силуэт и V-образный вырез." },
                { who: "A", en: "Yes, and I want a pleated skirt.", ru: "Да, и я хочу юбку в складку." },
                { who: "B", en: "Good idea. Shall we add a belt at the waistline?", ru: "Хорошая идея. Добавим пояс на линии талии?" },
                { who: "A", en: "Maybe. What fabric do you recommend?", ru: "Может быть. Какую ткань вы рекомендуете?" },
                { who: "B", en: "A medium-weight crepe. It is softer and more elegant than cotton.", ru: "Креп средней плотности. Он мягче и элегантнее хлопка." },
                { who: "A", en: "Great. When can we make a sample?", ru: "Отлично. Когда мы можем сделать образец?" },
                { who: "B", en: "I'll make the pattern and we can sew it by Friday.", ru: "Я сделаю выкройку, и мы сможем сшить его к пятнице." }
              ],
              note: "What do you think of...? — «что вы думаете о...?»"
            },
            {
              title: "Отзыв о пробном образце",
              scene: "Дизайнер примеряет образец, вы обсуждаете правки.",
              lines: [
                { who: "A", en: "The dress looks beautiful, but the waist is too loose.", ru: "Платье выглядит красиво, но талия слишком свободная." },
                { who: "B", en: "Should I take it in at the sides?", ru: "Мне ушить его по бокам?" },
                { who: "A", en: "Yes, two centimetres on each side. And the sleeves are a bit long.", ru: "Да, по два сантиметра с каждой стороны. И рукава немного длинные." },
                { who: "B", en: "Okay, I'll shorten the sleeves. What about the collar?", ru: "Хорошо, я укорочу рукава. А что с воротником?" },
                { who: "A", en: "The collar is too stiff. Use softer interfacing.", ru: "Воротник слишком жёсткий. Используйте более мягкую прокладку." },
                { who: "B", en: "Understood. I'll fix everything before the fitting.", ru: "Понятно. Я всё исправлю до примерки." },
                { who: "A", en: "Thank you. The fabric and the trim are perfect.", ru: "Спасибо. Ткань и отделка идеальны." }
              ],
              note: "take in — ушить, let out — расширить, shorten — укоротить."
            }
          ],
          listening: [
            {
              id: "wife-m1-w4-l1",
              title: "Техническое задание дизайнера",
              note: "Слушайте и запишите три требования.",
              script: [
                { en: "We need a summer dress with a fitted silhouette and a round neckline.", ru: "Нам нужно летнее платье приталенного силуэта с круглым вырезом." },
                { en: "The sleeves should be short and loose.", ru: "Рукава должны быть короткими и свободными." },
                { en: "Use light cotton with a small floral print.", ru: "Используйте лёгкий хлопок с мелким цветочным принтом." },
                { en: "The hemline should be just above the knee.", ru: "Линия низа должна быть чуть выше колена." }
              ],
              qs: [
                { q: "What silhouette does the designer want?", options: ["Loose", "Fitted", "Straight"], a: 1, explain: "a fitted silhouette." },
                { q: "What fabric should be used?", options: ["Light cotton with a floral print", "Denim", "Wool"], a: 0, explain: "light cotton with a small floral print." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "This dress is ___ than the blue one.", options: ["elegant", "more elegant", "most elegant"], a: 1, tag: "Сравнения", explain: "Длинное прилагательное → more elegant." },
            { type: "gap", q: "It is the ___ (good) sample in the collection.", a: "best", tag: "Сравнения", explain: "good → the best." },
            { type: "choice", q: "The sleeves are too ___ .", options: ["long", "length", "longer"], a: 0, tag: "Лексика", explain: "too long — слишком длинные." },
            { type: "gap", q: "The V-shaped ___ looks very modern. (вырез)", a: "neckline", tag: "Лексика", explain: "neckline." },
            { type: "choice", q: "The skirt has deep ___ .", options: ["pleat", "pleats", "pleated"], a: 1, tag: "Лексика", explain: "deep pleats — глубокие складки." },
            { type: "gap", q: "The dress is ___ of silk. (изготовлено)", a: "made", tag: "Предлоги", explain: "made of silk." },
            { type: "translate", q: "Талия слишком свободная. Нужно ушить по бокам.", a: "The waist is too loose. We need to take it in at the sides.", accept: ["the waist is too loose we need to take it in at the sides", "the waist is too loose i need to take it in at the sides"], tag: "Перевод", explain: "take in — ушить." },
            { type: "choice", q: "The collar is ___ stiff.", options: ["too", "enough", "very much"], a: 0, tag: "Лексика", explain: "too stiff — слишком жёсткий." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 1",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки попадут в раздел «Повторение».",
        items: [
          { type: "choice", q: "She ___ beautiful dresses.", options: ["sew", "sews", "sewing"], a: 1, tag: "Present Simple", explain: "She → sews." },
          { type: "gap", q: "There ___ two overlock machines in the workshop.", a: "are", tag: "there is/are", explain: "two machines → are." },
          { type: "choice", q: "The thread is ___ the table.", options: ["on", "at", "of"], a: 0, tag: "Предлоги", explain: "on the table." },
          { type: "translate", q: "Где ножницы?", a: "Where are the scissors?", accept: ["where are the scissors"], tag: "Перевод", explain: "scissors — множественное число." },
          { type: "choice", q: "This shirt is made ___ cotton.", options: ["of", "from", "in"], a: 0, tag: "Предлоги", explain: "made of cotton." },
          { type: "gap", q: "How ___ fabric do we need? (много)", a: "much", tag: "much/many", explain: "fabric — неисчисляемое → much." },
          { type: "choice", q: "Do you have ___ silk in blue?", options: ["some", "any", "much of"], a: 1, tag: "some/any", explain: "Вопрос → any." },
          { type: "choice", q: "Choose the correct order:", options: ["a long soft wool coat", "a soft long wool coat", "a wool soft long coat"], a: 1, tag: "Прилагательные", explain: "Мнение → размер → материал." },
          { type: "gap", q: "Cotton can ___ after washing. (сесть)", a: "shrink", tag: "Лексика", explain: "shrink." },
          { type: "choice", q: "___ the presser foot before you start.", options: ["Lower", "Lowers", "Lowering"], a: 0, tag: "Повелительное", explain: "Инструкция → глагол в начале." },
          { type: "gap", q: "Adjust the thread ___ . (натяжение)", a: "tension", tag: "Лексика", explain: "tension." },
          { type: "choice", q: "The overlock ___ the edges of the fabric.", options: ["finish", "finishes", "finishing"], a: 1, tag: "Present Simple", explain: "The overlock → finishes." },
          { type: "choice", q: "This dress is ___ than the cotton one.", options: ["more elegant", "elegant", "most elegant"], a: 0, tag: "Сравнения", explain: "more elegant." },
          { type: "gap", q: "The V-shaped ___ looks modern. (вырез горловины)", a: "neckline", tag: "Лексика", explain: "neckline." },
          { type: "translate", q: "Рукава слишком длинные. Укоротите их, пожалуйста.", a: "The sleeves are too long. Please shorten them.", accept: ["the sleeves are too long please shorten them", "the sleeves are too long shorten them please"], tag: "Перевод", explain: "shorten — укоротить." }
        ]
      },
      tips: [
        "Называйте каждую вещь в мастерской по-английски: fabric, thread, needle, seam — язык войдёт в привычку.",
        "Описывайте вслух то, что шьёте: It has ... / It is made of ... / It looks ...",
        "Термины учите парами: глагол + существительное (cut the fabric, sew the seam, press the hem)."
      ]
    },
    {
      id: "m2",
      num: 2,
      title: "Месяц 2. Производство, качество и общение с заказчиком",
      subtitle: "Сроки, контроль качества, мерки и примерка, звонки и письма",
      goal: "К концу месяца вы обсуждаете сроки заказа, описываете дефекты, снимаете мерки, ведёте вежливый разговор с заказчиком и поставщиком.",
      weeks: [
        {
          id: "m2w1",
          num: 1,
          title: "Неделя 1. Производственный процесс и сроки",
          focus: "Present Continuous vs Present Simple, be going to, 14 слов о заказах",
          plan: [
            { d: "Пн", t: "Словарь: заказ, партия, сроки", m: 20 },
            { d: "Вт", t: "Грамматика: Present Continuous и планы", m: 20 },
            { d: "Ср", t: "Диалог 1 «Планируем заказ»", m: 20 },
            { d: "Чт", t: "Аудирование: сообщение о задержке", m: 15 },
            { d: "Пт", t: "Диалог 2 «Звонок о задержке» + тест", m: 25 },
            { d: "Сб", t: "Повторение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "order", ipa: "/ˈɔːdə/", ru: "заказ", ex: "We received a new order.", exRu: "Мы получили новый заказ.", tag: "производство" },
            { en: "batch", ipa: "/bætʃ/", ru: "партия", ex: "The first batch is ready.", exRu: "Первая партия готова.", tag: "производство" },
            { en: "quantity", ipa: "/ˈkwɒntəti/", ru: "количество", ex: "What quantity do you need?", exRu: "Какое количество вам нужно?", tag: "производство" },
            { en: "lead time", ipa: "/ˈliːd taɪm/", ru: "срок выполнения", ex: "The lead time is two weeks.", exRu: "Срок выполнения — две недели.", tag: "производство" },
            { en: "production line", ipa: "/prəˈdʌkʃn laɪn/", ru: "производственная линия", ex: "The production line is full.", exRu: "Производственная линия загружена.", tag: "производство" },
            { en: "schedule", ipa: "/ˈʃedjuːl/", ru: "график", ex: "The schedule is tight.", exRu: "График плотный.", tag: "производство" },
            { en: "deliver", ipa: "/dɪˈlɪvə/", ru: "доставлять", ex: "We deliver on Friday.", exRu: "Мы доставляем в пятницу.", tag: "производство" },
            { en: "delay", ipa: "/dɪˈleɪ/", ru: "задержка", ex: "There is a delay in cutting.", exRu: "Есть задержка с раскроем.", tag: "производство" },
            { en: "capacity", ipa: "/kəˈpæsəti/", ru: "производительность", ex: "Our capacity is 500 pieces a week.", exRu: "Наша производительность — 500 изделий в неделю.", tag: "производство" },
            { en: "workload", ipa: "/ˈwɜːkləʊd/", ru: "загрузка", ex: "The workload is very high this month.", exRu: "В этом месяце очень высокая загрузка.", tag: "производство" },
            { en: "priority", ipa: "/praɪˈɒrəti/", ru: "приоритет", ex: "This order is a priority.", exRu: "Этот заказ — приоритетный.", tag: "производство" },
            { en: "confirm", ipa: "/kənˈfɜːm/", ru: "подтверждать", ex: "Please confirm the quantity.", exRu: "Пожалуйста, подтвердите количество.", tag: "производство" },
            { en: "dispatch", ipa: "/dɪˈspætʃ/", ru: "отправлять", ex: "We dispatch the goods on Monday.", exRu: "Мы отправляем товар в понедельник.", tag: "производство" },
            { en: "packing", ipa: "/ˈpækɪŋ/", ru: "упаковка", ex: "Packing takes one day.", exRu: "Упаковка занимает один день.", tag: "производство" }
          ],
          grammar: [
            {
              title: "Present Continuous — сейчас и в этот период",
              text: "I am sewing a dress now. / She is cutting the fabric.\nWe are working on a big order this week.\n\nВопрос: Are you busy? — Yes, I'm cutting a batch.\n\nСравните: I sew every day (Present Simple) — I am sewing now (Present Continuous).",
              table: {
                head: ["", "Present Simple", "Present Continuous"],
                rows: [
                  ["Привычка", "I sew every day.", "—"],
                  ["Сейчас", "—", "I am sewing now."],
                  ["Маркеры", "usually, every day", "now, at the moment, this week"]
                ]
              },
              tip: "Глаголы состояния (know, need, like) обычно не ставят в Continuous."
            },
            {
              title: "Планы: be going to и Present Continuous",
              text: "We are going to finish the batch tomorrow.\nWe are delivering the order on Friday.\n\nВопрос о планах: When are you going to start? / What are you doing tomorrow?"
            }
          ],
          dialogues: [
            {
              title: "Планируем заказ",
              scene: "Обсуждение нового заказа на 300 платьев.",
              lines: [
                { who: "A", en: "We have a new order for three hundred dresses.", ru: "У нас новый заказ на триста платьев." },
                { who: "B", en: "What is the lead time?", ru: "Какой срок выполнения?" },
                { who: "A", en: "The client needs them in four weeks.", ru: "Клиенту они нужны через четыре недели." },
                { who: "B", en: "That's tight. Our production line is full this week.", ru: "Это плотно. Наша линия загружена на этой неделе." },
                { who: "A", en: "Can we start cutting on Monday?", ru: "Можем начать раскрой в понедельник?" },
                { who: "B", en: "Yes. We are going to cut the first batch on Monday and sew it by Wednesday.", ru: "Да. Мы раскроим первую партию в понедельник и сошьём её к среде." },
                { who: "A", en: "Good. How many pieces can you finish per day?", ru: "Хорошо. Сколько изделий вы можете закончить в день?" },
                { who: "B", en: "About twenty-five pieces a day with two seamstresses.", ru: "Около двадцати пяти изделий в день с двумя швеями." }
              ],
              note: "be going to — для планов, Present Simple — для графиков и расписаний."
            },
            {
              title: "Звонок о задержке",
              scene: "Клиент звонит, чтобы уточнить срок.",
              lines: [
                { who: "A", en: "Hello, I'm calling about our order. Is it on schedule?", ru: "Здравствуйте, я звоню по поводу нашего заказа. Он по графику?" },
                { who: "B", en: "Unfortunately, there is a small delay in cutting.", ru: "К сожалению, есть небольшая задержка с раскроем." },
                { who: "A", en: "How long will it take?", ru: "Сколько это займёт?" },
                { who: "B", en: "We are going to finish the batch by Friday, two days later than planned.", ru: "Мы закончим партию к пятнице, на два дня позже плана." },
                { who: "A", en: "Will that affect the delivery?", ru: "Это повлияет на доставку?" },
                { who: "B", en: "No. We are dispatching the order on Monday as agreed.", ru: "Нет. Мы отправим заказ в понедельник, как договаривались." },
                { who: "A", en: "Okay. Please keep me updated.", ru: "Хорошо. Держите меня в курсе." }
              ],
              note: "I'm calling about... — вежливое начало делового звонка."
            }
          ],
          listening: [
            {
              id: "wife-m2-w1-l1",
              title: "Сообщение о задержке",
              note: "Слушайте и определите новую дату и причину.",
              script: [
                { en: "Hi, this is Olga from the production team.", ru: "Привет, это Ольга из производственной команды." },
                { en: "The blue fabric arrived late, so we are cutting the second batch tomorrow.", ru: "Синяя ткань пришла поздно, поэтому мы кроим вторую партию завтра." },
                { en: "We are still going to finish the order by the twentieth of May.", ru: "Мы всё ещё планируем закончить заказ к двадцатому мая." },
                { en: "Please confirm that the new date works for you.", ru: "Пожалуйста, подтвердите, что новая дата вам подходит." }
              ],
              qs: [
                { q: "Why is the batch delayed?", options: ["The fabric arrived late", "The machine broke down", "There are not enough workers"], a: 0, explain: "The blue fabric arrived late." },
                { q: "When will the order be finished?", options: ["By the second of May", "By the twentieth of May", "Tomorrow"], a: 1, explain: "by the twentieth of May." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "Look! She ___ the fabric now.", options: ["cuts", "is cutting", "cut"], a: 1, tag: "Present Continuous", explain: "now → is cutting." },
            { type: "gap", q: "We usually ___ (to finish) work at six.", a: "finish", tag: "Present Simple", explain: "usually → Present Simple." },
            { type: "choice", q: "We ___ going to deliver the order on Friday.", options: ["is", "are", "do"], a: 1, tag: "Future", explain: "We are going to..." },
            { type: "gap", q: "The ___ time for this order is three weeks. (срок выполнения)", a: "lead", tag: "Лексика", explain: "lead time." },
            { type: "choice", q: "There is a ___ in packing, so delivery is late.", options: ["delay", "delayed", "delaying"], a: 0, tag: "Лексика", explain: "a delay — задержка." },
            { type: "gap", q: "Our ___ is 500 pieces a week. (производительность)", a: "capacity", tag: "Лексика", explain: "capacity." },
            { type: "translate", q: "Этот заказ — приоритетный.", a: "This order is a priority.", accept: ["this order is priority"], tag: "Перевод", explain: "a priority." },
            { type: "choice", q: "What ___ you doing tomorrow?", options: ["are", "do", "is"], a: 0, tag: "Вопросы", explain: "What are you doing...?" }
          ]
        },
        {
          id: "m2w2",
          num: 2,
          title: "Неделя 2. Контроль качества и дефекты",
          focus: "Past Simple Passive, because/so, 14 слов о качестве",
          plan: [
            { d: "Пн", t: "Словарь: дефекты и контроль", m: 20 },
            { d: "Вт", t: "Грамматика: Past Simple Passive", m: 20 },
            { d: "Ср", t: "Диалог 1 «Отчёт о контроле качества»", m: 20 },
            { d: "Чт", t: "Аудирование: сообщение инспектора", m: 15 },
            { d: "Пт", t: "Диалог 2 «Обсуждаем переделку» + тест", m: 25 },
            { d: "Сб", t: "Повторение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "quality control", ipa: "/ˈkwɒləti kənˈtrəʊl/", ru: "контроль качества", ex: "Quality control checks every batch.", exRu: "Контроль качества проверяет каждую партию.", tag: "качество" },
            { en: "inspect", ipa: "/ɪnˈspekt/", ru: "осматривать, проверять", ex: "We inspect every garment.", exRu: "Мы проверяем каждое изделие.", tag: "качество" },
            { en: "defect", ipa: "/ˈdiːfekt/", ru: "дефект", ex: "We found three defects in the batch.", exRu: "Мы нашли три дефекта в партии.", tag: "качество" },
            { en: "flaw", ipa: "/flɔː/", ru: "изъян", ex: "There is a flaw in the fabric.", exRu: "В ткани есть изъян.", tag: "качество" },
            { en: "stain", ipa: "/steɪn/", ru: "пятно", ex: "There is an oil stain on the sleeve.", exRu: "На рукаве масляное пятно.", tag: "качество" },
            { en: "hole", ipa: "/həʊl/", ru: "дырка", ex: "The inspector found a small hole.", exRu: "Инспектор нашёл маленькую дырку.", tag: "качество" },
            { en: "loose thread", ipa: "/ˌluːs ˈθred/", ru: "висящая нитка", ex: "Trim all loose threads.", exRu: "Обрежьте все висящие нитки.", tag: "качество" },
            { en: "puckering", ipa: "/ˈpʌkərɪŋ/", ru: "стягивание шва, посадка", ex: "The seam has puckering.", exRu: "На шве есть посадка.", tag: "качество" },
            { en: "measurement error", ipa: "/ˈmeʒəmənt ˌerə/", ru: "ошибка в измерениях", ex: "The dress was made with a measurement error.", exRu: "Платье сшили с ошибкой в измерениях.", tag: "качество" },
            { en: "rework", ipa: "/ˌriːˈwɜːk/", ru: "переделка", ex: "The skirt needs rework.", exRu: "Юбка требует переделки.", tag: "качество" },
            { en: "reject", ipa: "/rɪˈdʒekt/", ru: "забраковать", ex: "We rejected two pieces.", exRu: "Мы забраковали два изделия.", tag: "качество" },
            { en: "approve", ipa: "/əˈpruːv/", ru: "утвердить, принять", ex: "The sample was approved.", exRu: "Образец был утверждён.", tag: "качество" },
            { en: "tolerance", ipa: "/ˈtɒlərəns/", ru: "допуск", ex: "The tolerance is plus or minus two millimetres.", exRu: "Допуск — плюс-минус два миллиметра.", tag: "качество" },
            { en: "standard", ipa: "/ˈstændəd/", ru: "стандарт", ex: "This seam meets our standard.", exRu: "Этот шов соответствует нашему стандарту.", tag: "качество" }
          ],
          grammar: [
            {
              title: "Past Simple Passive — что было сделано",
              text: "was / were + третья форма глагола (V3).\n\nThe dress was made in Italy. / The samples were checked yesterday.\nThe batch wasn't approved. / Were the measurements checked?\n\nНеправильные формы: make → made, find → found, sew → sewn, cut → cut, send → sent.",
              table: {
                head: ["Актив", "Пассив"],
                rows: [
                  ["We checked the batch.", "The batch was checked."],
                  ["They made the sample.", "The sample was made."],
                  ["She sewed the hem.", "The hem was sewn."]
                ]
              },
              tip: "В отчёте о качестве пассив звучит профессиональнее: The seam was checked, not I checked."
            },
            {
              title: "because и so — причина и следствие",
              text: "The order was delayed because the fabric arrived late.\nThe fabric arrived late, so the order was delayed.\n\nThe seam was reworked because it had puckering.",
              tip: "because + причина; so + следствие. Не используйте их вместе в одном предложении."
            }
          ],
          dialogues: [
            {
              title: "Отчёт о контроле качества",
              scene: "Инспектор рассказывает о результатах проверки партии.",
              lines: [
                { who: "A", en: "How was the final inspection?", ru: "Как прошла финальная проверка?" },
                { who: "B", en: "We checked one hundred dresses. Five pieces were rejected.", ru: "Мы проверили сто платьев. Пять изделий забракованы." },
                { who: "A", en: "What were the defects?", ru: "Какие были дефекты?" },
                { who: "B", en: "Three had loose threads and two had a stain on the sleeve.", ru: "У трёх были висящие нитки, а у двух — пятно на рукаве." },
                { who: "A", en: "Why weren't they cleaned?", ru: "Почему их не почистили?" },
                { who: "B", en: "The stain was found after ironing, so the pieces were put aside.", ru: "Пятно обнаружили после глажки, поэтому изделия отложили." },
                { who: "A", en: "Can they be reworked?", ru: "Их можно переделать?" },
                { who: "B", en: "The loose threads were trimmed. The stained sleeves will be replaced.", ru: "Висящие нитки обрезали. Испачканные рукава заменят." }
              ],
              note: "Пассив: were checked, were rejected, was found, were trimmed — идеально для отчёта."
            },
            {
              title: "Обсуждаем переделку",
              scene: "Клиент недоволен посадкой образца.",
              lines: [
                { who: "A", en: "We inspected the sample and found a problem with the fit.", ru: "Мы осмотрели образец и нашли проблему с посадкой." },
                { who: "B", en: "What exactly is wrong?", ru: "Что именно не так?" },
                { who: "A", en: "The waist is too loose and the hem is uneven.", ru: "Талия слишком свободная, а низ неровный." },
                { who: "B", en: "I'm sorry about that. The sample was sewn by a new seamstress.", ru: "Извините за это. Образец шила новая швея." },
                { who: "A", en: "Can you fix it by Friday?", ru: "Можете исправить это к пятнице?" },
                { who: "B", en: "Yes, we'll take in the waist and redo the hem. It will be ready on Thursday.", ru: "Да, мы ушьём талию и переделаем низ. Будет готово в четверг." },
                { who: "A", en: "Okay, but please check it again before you send it.", ru: "Хорошо, но проверьте ещё раз перед отправкой." }
              ],
              note: "Извинение + причина + срок + гарантия = клиент успокаивается."
            }
          ],
          listening: [
            {
              id: "wife-m2-w2-l1",
              title: "Сообщение инспектора",
              note: "Слушайте и запишите дефекты и количество.",
              script: [
                { en: "Good afternoon. This is a quality report for batch number seven.", ru: "Добрый день. Это отчёт о качестве партии номер семь." },
                { en: "We inspected fifty shirts and found four defects.", ru: "Мы проверили пятьдесят рубашек и нашли четыре дефекта." },
                { en: "Two shirts had puckering on the seams and two had missing buttons.", ru: "На двух рубашках было стягивание швов, а на двух не хватало пуговиц." },
                { en: "All four pieces were sent for rework.", ru: "Все четыре изделия отправлены на переделку." }
              ],
              qs: [
                { q: "How many shirts were inspected?", options: ["Forty", "Fifty", "Fifteen"], a: 1, explain: "We inspected fifty shirts." },
                { q: "What were the defects?", options: ["Stains and holes", "Puckering and missing buttons", "Loose threads and stains"], a: 1, explain: "puckering on the seams and missing buttons." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The samples ___ checked yesterday.", options: ["was", "were", "are"], a: 1, tag: "Пассив", explain: "samples — множественное → were." },
            { type: "gap", q: "The dress ___ (to make) by a famous designer.", a: "was made", tag: "Пассив", explain: "was + made." },
            { type: "choice", q: "The order was delayed ___ the fabric arrived late.", options: ["so", "because", "that"], a: 1, tag: "Связки", explain: "because + причина." },
            { type: "gap", q: "There is an oil ___ on the sleeve. (пятно)", a: "stain", tag: "Лексика", explain: "stain." },
            { type: "choice", q: "Five pieces ___ rejected after inspection.", options: ["was", "were", "did"], a: 1, tag: "Пассив", explain: "pieces → were rejected." },
            { type: "gap", q: "The skirt needs ___ because the hem is uneven. (переделка)", a: "rework", tag: "Лексика", explain: "rework." },
            { type: "translate", q: "Образец был утверждён вчера.", a: "The sample was approved yesterday.", accept: ["the sample was approved yesterday"], tag: "Перевод", explain: "was approved." },
            { type: "choice", q: "The fabric arrived late, ___ we started cutting on Tuesday.", options: ["so", "because", "but"], a: 0, tag: "Связки", explain: "so — поэтому." }
          ]
        },
        {
          id: "m2w3",
          num: 3,
          title: "Неделя 3. Заказчик: мерки, примерка, правки",
          focus: "Вежливые просьбы, вопросы, 14 слов о мерках и посадке",
          plan: [
            { d: "Пн", t: "Словарь: мерки и правки", m: 20 },
            { d: "Вт", t: "Грамматика: вежливые просьбы и вопросы", m: 20 },
            { d: "Ср", t: "Диалог 1 «Снимаем мерки»", m: 20 },
            { d: "Чт", t: "Аудирование: запись клиента на примерку", m: 15 },
            { d: "Пт", t: "Диалог 2 «Примерка» + тест", m: 25 },
            { d: "Сб", t: "Повторение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "measurement", ipa: "/ˈmeʒəmənt/", ru: "мерка, измерение", ex: "Please write down the measurements.", exRu: "Пожалуйста, запишите мерки.", tag: "заказчик" },
            { en: "bust", ipa: "/bʌst/", ru: "обхват груди", ex: "The bust is ninety-two centimetres.", exRu: "Обхват груди — девяносто два сантиметра.", tag: "заказчик" },
            { en: "waist", ipa: "/weɪst/", ru: "талия, обхват талии", ex: "The waist is seventy centimetres.", exRu: "Талия — семьдесят сантиметров.", tag: "заказчик" },
            { en: "hips", ipa: "/hɪps/", ru: "бёдра, обхват бёдер", ex: "Measure the hips at the widest point.", exRu: "Измерьте бёдра в самом широком месте.", tag: "заказчик" },
            { en: "shoulder", ipa: "/ˈʃəʊldə/", ru: "плечо", ex: "The shoulder width is forty centimetres.", exRu: "Ширина плеч — сорок сантиметров.", tag: "заказчик" },
            { en: "length", ipa: "/leŋθ/", ru: "длина", ex: "The length is one hundred centimetres.", exRu: "Длина — сто сантиметров.", tag: "заказчик" },
            { en: "fitting", ipa: "/ˈfɪtɪŋ/", ru: "примерка", ex: "The fitting takes twenty minutes.", exRu: "Примерка занимает двадцать минут.", tag: "заказчик" },
            { en: "alteration", ipa: "/ˌɔːltəˈreɪʃn/", ru: "переделка, подгонка", ex: "The alterations will take two days.", exRu: "Подгонка займёт два дня.", tag: "заказчик" },
            { en: "take in", ipa: "/ˌteɪk ˈɪn/", ru: "ушить", ex: "We need to take in the waist.", exRu: "Нужно ушить талию.", tag: "заказчик" },
            { en: "let out", ipa: "/ˌlet ˈaʊt/", ru: "расширить", ex: "Can you let out the skirt?", exRu: "Можете расширить юбку?", tag: "заказчик" },
            { en: "adjust", ipa: "/əˈdʒʌst/", ru: "регулировать, поправлять", ex: "I'll adjust the hem.", exRu: "Я поправлю низ.", tag: "заказчик" },
            { en: "comfortable", ipa: "/ˈkʌmftəbl/", ru: "удобный", ex: "Is it comfortable?", exRu: "Вам удобно?", tag: "заказчик" },
            { en: "tight", ipa: "/taɪt/", ru: "узкий, тесный", ex: "The sleeves are too tight.", exRu: "Рукава слишком узкие.", tag: "заказчик" },
            { en: "loose", ipa: "/luːs/", ru: "свободный, широкий", ex: "The dress is too loose at the back.", exRu: "Платье слишком свободное в спине.", tag: "заказчик" }
          ],
          grammar: [
            {
              title: "Вежливые просьбы",
              text: "Could you stand straight, please?\nWould you mind taking off your jacket?\nCan I take your measurements?\nMay I ask you to raise your arms?\n\nОтвет на Would you mind...? — Not at all. / Of course not.",
              tip: "Could you...? звучит вежливее, чем Can you...?"
            },
            {
              title: "Вопросы о посадке",
              text: "How does it feel? — Как оно ощущается?\nIs it too tight around the shoulders?\nDoes it feel comfortable?\nWhere does it feel tight? — Где давит?\n\nОтветы: It feels a bit tight here. / It's perfect. / It's too loose at the waist."
            }
          ],
          dialogues: [
            {
              title: "Снимаем мерки",
              scene: "Вы снимаете мерки с клиентки.",
              lines: [
                { who: "A", en: "Good morning! Can I take your measurements for the dress?", ru: "Доброе утро! Можно снять с вас мерки для платья?" },
                { who: "B", en: "Yes, of course.", ru: "Да, конечно." },
                { who: "A", en: "Could you stand straight, please? Thank you.", ru: "Пожалуйста, встаньте прямо. Спасибо." },
                { who: "B", en: "Is this position okay?", ru: "Так нормально?" },
                { who: "A", en: "Perfect. Your bust is ninety-two, waist seventy and hips ninety-eight.", ru: "Отлично. Обхват груди девяносто два, талия семьдесят, бёдра девяносто восемь." },
                { who: "B", en: "What length would you recommend?", ru: "Какую длину вы порекомендуете?" },
                { who: "A", en: "For your height, I recommend a length of one hundred centimetres.", ru: "Для вашего роста я рекомендую длину сто сантиметров." },
                { who: "B", en: "Sounds good. When is the fitting?", ru: "Звучит хорошо. Когда примерка?" }
              ],
              note: "Спрашивайте разрешение: Can I...? Could you...? — это вежливо и профессионально."
            },
            {
              title: "Примерка",
              scene: "Клиентка на примерке, нужно внести правки.",
              lines: [
                { who: "A", en: "How does the dress feel?", ru: "Как вам платье?" },
                { who: "B", en: "It feels comfortable, but the waist is a little tight.", ru: "Оно удобное, но талия немного узкая." },
                { who: "A", en: "Let me see. Yes, I can let it out by two centimetres.", ru: "Дайте посмотрю. Да, я могу расширить её на два сантиметра." },
                { who: "B", en: "And the sleeves are a bit long.", ru: "И рукава немного длинные." },
                { who: "A", en: "No problem, I'll shorten them. How is the length of the skirt?", ru: "Без проблем, укорочу. Как длина юбки?" },
                { who: "B", en: "The length is perfect. But it's a bit loose at the back.", ru: "Длина идеальная. Но немного свободно в спине." },
                { who: "A", en: "I'll take it in at the back seam. When would you like to come for the final fitting?", ru: "Я ушью по среднему шву спинки. Когда вам удобно прийти на финальную примерку?" },
                { who: "B", en: "Could we do it on Thursday at five?", ru: "Можем в четверг в пять?" },
                { who: "A", en: "Thursday at five works. See you then!", ru: "Четверг в пять подходит. До встречи!" }
              ],
              note: "a little / a bit = немного. Смягчает любую проблему."
            }
          ],
          listening: [
            {
              id: "wife-m2-w3-l1",
              title: "Запись клиентки на примерку",
              note: "Слушайте и запишите дату, время и изделие.",
              script: [
                { en: "Hello, this is a message from Mrs Petrova.", ru: "Здравствуйте, это сообщение от госпожи Петровой." },
                { en: "I would like to book a fitting for my wedding dress.", ru: "Я хотела бы записаться на примерку свадебного платья." },
                { en: "Is Friday at four possible?", ru: "Возможно ли в пятницу в четыре?" },
                { en: "Please call me back to confirm. Thank you.", ru: "Пожалуйста, перезвоните, чтобы подтвердить. Спасибо." }
              ],
              qs: [
                { q: "What is the fitting for?", options: ["A summer dress", "A wedding dress", "A skirt"], a: 1, explain: "a fitting for my wedding dress." },
                { q: "When does she want to come?", options: ["Friday at four", "Thursday at five", "Friday at five"], a: 0, explain: "Friday at four." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ you stand straight, please?", options: ["Could", "Do", "Are"], a: 0, tag: "Просьбы", explain: "Could you...? — вежливая просьба." },
            { type: "gap", q: "The dress is too ___ at the waist, so we need to let it out. (узкое)", a: "tight", tag: "Лексика", explain: "tight — узкий." },
            { type: "choice", q: "Would you mind ___ off your jacket?", options: ["take", "taking", "to take"], a: 1, tag: "Просьбы", explain: "mind + глагол с -ing." },
            { type: "gap", q: "We need to ___ in the waist. (ушить)", a: "take", tag: "Лексика", explain: "take in — ушить." },
            { type: "choice", q: "How ___ it feel?", options: ["does", "do", "is"], a: 0, tag: "Вопросы", explain: "How does it feel?" },
            { type: "gap", q: "The dress is a bit ___ at the back. (свободное)", a: "loose", tag: "Лексика", explain: "loose — свободный." },
            { type: "translate", q: "Не могли бы вы встать прямо?", a: "Could you stand straight?", accept: ["could you please stand straight"], tag: "Перевод", explain: "Could you stand straight?" },
            { type: "choice", q: "The alterations ___ two days.", options: ["will take", "will takes", "taking"], a: 0, tag: "Future", explain: "will + инфинитив." }
          ]
        },
        {
          id: "m2w4",
          num: 4,
          title: "Неделя 4. Профессиональное общение: звонки, письма, поставщики",
          focus: "Формальные фразы, вежливые модальные глаголы, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: заказы, счета, выставки", m: 20 },
            { d: "Вт", t: "Грамматика: формальный стиль и вежливость", m: 20 },
            { d: "Ср", t: "Диалог 1 «Звонок поставщику»", m: 20 },
            { d: "Чт", t: "Аудирование: звонок о выставке", m: 15 },
            { d: "Пт", t: "Диалог 2 «Письмо-запрос» + тест недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 2", m: 30 }
          ],
          vocab: [
            { en: "enquiry", ipa: "/ɪnˈkwaɪəri/", ru: "запрос", ex: "Thank you for your enquiry.", exRu: "Спасибо за ваш запрос.", tag: "общение" },
            { en: "quotation", ipa: "/kwəʊˈteɪʃn/", ru: "коммерческое предложение", ex: "Please send us a quotation.", exRu: "Пожалуйста, пришлите нам предложение.", tag: "общение" },
            { en: "catalogue", ipa: "/ˈkætəlɒɡ/", ru: "каталог", ex: "Our new catalogue is ready.", exRu: "Наш новый каталог готов.", tag: "общение" },
            { en: "supplier", ipa: "/səˈplaɪə/", ru: "поставщик", ex: "We work with three suppliers.", exRu: "Мы работаем с тремя поставщиками.", tag: "общение" },
            { en: "payment terms", ipa: "/ˈpeɪmənt tɜːmz/", ru: "условия оплаты", ex: "What are your payment terms?", exRu: "Каковы ваши условия оплаты?", tag: "общение" },
            { en: "invoice", ipa: "/ˈɪnvɔɪs/", ru: "счёт-фактура", ex: "The invoice is attached.", exRu: "Счёт приложен.", tag: "общение" },
            { en: "shipment", ipa: "/ˈʃɪpmənt/", ru: "отгрузка", ex: "The shipment leaves on Monday.", exRu: "Отгрузка в понедельник.", tag: "общение" },
            { en: "trade fair", ipa: "/ˈtreɪd feə/", ru: "отраслевая выставка", ex: "We are exhibiting at a trade fair in Berlin.", exRu: "Мы участвуем в выставке в Берлине.", tag: "общение" },
            { en: "appointment", ipa: "/əˈpɔɪntmənt/", ru: "встреча, запись", ex: "Could I make an appointment?", exRu: "Могу я записаться на встречу?", tag: "общение" },
            { en: "follow up", ipa: "/ˌfɒləʊ ˈʌp/", ru: "напомнить о себе, уточнить", ex: "I'm calling to follow up on my email.", exRu: "Звоню уточнить по моему письму.", tag: "общение" },
            { en: "attach", ipa: "/əˈtætʃ/", ru: "прикреплять", ex: "I've attached our price list.", exRu: "Я прикрепила наш прайс-лист.", tag: "общение" },
            { en: "quality certificate", ipa: "/ˈkwɒləti səˈtɪfɪkət/", ru: "сертификат качества", ex: "Do you have a quality certificate?", exRu: "У вас есть сертификат качества?", tag: "общение" },
            { en: "sample order", ipa: "/ˈsɑːmpl ˌɔːdə/", ru: "пробный заказ", ex: "Let's start with a sample order.", exRu: "Давайте начнём с пробного заказа.", tag: "общение" },
            { en: "discount", ipa: "/ˈdɪskaʊnt/", ru: "скидка", ex: "We offer a discount for large orders.", exRu: "Мы предлагаем скидку на крупные заказы.", tag: "общение" }
          ],
          grammar: [
            {
              title: "Формальный стиль в письме",
              text: "Сокращения → полные формы: I'm → I am, we'll → we will, don't → do not.\n\nПросьба: Could you send...? / I would be grateful if you could...\nСообщение: Please find attached... / I am writing regarding...\nЗавершение: Best regards, / Kind regards, / Yours sincerely,",
              tip: "Тема письма: коротко и конкретно — Fabric order 245."
            },
            {
              title: "Вежливые модальные глаголы",
              text: "Could you send the catalogue? — Не могли бы вы...\nWould you like to see our samples? — Хотели бы вы...\nWe would be happy to offer a discount. — Мы были бы рады...\nMay I ask about the delivery date? — Могу я спросить...\n\nМодальные глаголы делают речь мягче и профессиональнее."
            }
          ],
          dialogues: [
            {
              title: "Звонок поставщику",
              scene: "Вы уточняете наличие ткани и сроки.",
              lines: [
                { who: "A", en: "Good morning, this is Elena from Style Workshop. May I speak to Mr Brown?", ru: "Доброе утро, это Елена из Style Workshop. Могу я поговорить с господином Брауном?" },
                { who: "B", en: "Speaking. How can I help you?", ru: "Слушаю. Чем могу помочь?" },
                { who: "A", en: "I'm calling about our fabric order. Is it ready for shipment?", ru: "Я звоню по поводу нашего заказа тканей. Он готов к отгрузке?" },
                { who: "B", en: "Yes, the order is packed. The shipment leaves on Wednesday.", ru: "Да, заказ упакован. Отгрузка в среду." },
                { who: "A", en: "Could you send us the invoice and the quality certificate?", ru: "Не могли бы вы прислать счёт и сертификат качества?" },
                { who: "B", en: "Of course. I'll attach them to an email today.", ru: "Конечно. Я прикреплю их к письму сегодня." },
                { who: "A", en: "Thank you. What are your payment terms for the next order?", ru: "Спасибо. Каковы ваши условия оплаты для следующего заказа?" },
                { who: "B", en: "Thirty percent in advance, the rest within thirty days.", ru: "Тридцать процентов предоплата, остальное в течение тридцати дней." }
              ],
              note: "Speaking. — «это я, слушаю» — стандартный ответ на звонок."
            },
            {
              title: "Письмо-запрос (читаем вслух)",
              scene: "Готовое письмо поставщику — прочитайте дважды.",
              lines: [
                { who: "A", en: "Subject: Enquiry about linen fabric", ru: "Тема: Запрос о льняной ткани" },
                { who: "A", en: "Dear Mr Brown,", ru: "Уважаемый господин Браун," },
                { who: "A", en: "I am writing regarding our new summer collection.", ru: "Пишу по поводу нашей новой летней коллекции." },
                { who: "A", en: "Could you send us a quotation for two hundred metres of white linen?", ru: "Не могли бы вы прислать предложение на двести метров белого льна?" },
                { who: "A", en: "Please find attached our quality requirements.", ru: "Прилагаем наши требования к качеству." },
                { who: "A", en: "We would also be grateful for fabric samples.", ru: "Будем также признательны за образцы ткани." },
                { who: "A", en: "I would be grateful if you could reply by Friday.", ru: "Буду признательна, если вы ответите до пятницы." },
                { who: "A", en: "Best regards, Elena Ivanova", ru: "С уважением, Елена Иванова" }
              ],
              note: "I would be grateful if you could... — самая вежливая формула просьбы в письме."
            }
          ],
          listening: [
            {
              id: "wife-m2-w4-l1",
              title: "Звонок о выставке",
              note: "Слушайте и запишите название, место и дату.",
              script: [
                { en: "Hello, this is Anna from Textile Expo.", ru: "Здравствуйте, это Анна из Textile Expo." },
                { en: "We are inviting your workshop to our trade fair in Istanbul.", ru: "Мы приглашаем вашу мастерскую на нашу выставку в Стамбуле." },
                { en: "The fair is on the twelfth and thirteenth of September.", ru: "Выставка пройдёт двенадцатого и тринадцатого сентября." },
                { en: "Could you confirm your participation by the first of August?", ru: "Не могли бы вы подтвердить участие до первого августа?" }
              ],
              qs: [
                { q: "Where is the trade fair?", options: ["In Berlin", "In Istanbul", "In Paris"], a: 1, explain: "our trade fair in Istanbul." },
                { q: "When is the fair?", options: ["12–13 September", "1–2 August", "12–13 August"], a: 0, explain: "on the twelfth and thirteenth of September." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I am writing ___ our fabric order.", options: ["regarding", "regard", "regards"], a: 0, tag: "Переписка", explain: "regarding — касательно." },
            { type: "gap", q: "Please find the price list ___ . (во вложении)", a: "attached", tag: "Переписка", explain: "Please find ... attached." },
            { type: "choice", q: "___ you send us a quotation?", options: ["Could", "Are", "Do"], a: 0, tag: "Просьбы", explain: "Could you...?" },
            { type: "gap", q: "The ___ leaves on Wednesday. (отгрузка)", a: "shipment", tag: "Лексика", explain: "shipment." },
            { type: "choice", q: "We offer a discount for large ___ .", options: ["order", "orders", "ordering"], a: 1, tag: "Лексика", explain: "large orders." },
            { type: "gap", q: "May I ___ to Mr Brown? (поговорить)", a: "speak", tag: "Лексика", explain: "May I speak to...?" },
            { type: "translate", q: "Не могли бы вы прислать сертификат качества?", a: "Could you send the quality certificate?", accept: ["could you send us the quality certificate", "could you send a quality certificate"], tag: "Перевод", explain: "quality certificate." },
            { type: "choice", q: "I would be ___ if you could reply by Friday.", options: ["grateful", "grate", "gratitude"], a: 0, tag: "Переписка", explain: "I would be grateful if..." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 2",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Результат сохранится в истории.",
        items: [
          { type: "choice", q: "Look! She ___ the second batch now.", options: ["cuts", "is cutting", "cut"], a: 1, tag: "Present Continuous", explain: "now → is cutting." },
          { type: "gap", q: "We usually ___ (to start) work at nine.", a: "start", tag: "Present Simple", explain: "usually → Present Simple." },
          { type: "choice", q: "We ___ going to deliver the order on Friday.", options: ["is", "are", "do"], a: 1, tag: "Future", explain: "We are going to..." },
          { type: "gap", q: "The ___ time is three weeks. (срок выполнения)", a: "lead", tag: "Лексика", explain: "lead time." },
          { type: "translate", q: "Есть небольшая задержка с раскроем.", a: "There is a small delay in cutting.", accept: ["there's a small delay in cutting"], tag: "Перевод", explain: "a delay in cutting." },
          { type: "choice", q: "The samples ___ checked yesterday.", options: ["was", "were", "are"], a: 1, tag: "Пассив", explain: "samples → were." },
          { type: "gap", q: "The dress ___ (to make) by a new seamstress.", a: "was made", tag: "Пассив", explain: "was made." },
          { type: "choice", q: "The order was delayed ___ the fabric arrived late.", options: ["so", "because", "that"], a: 1, tag: "Связки", explain: "because + причина." },
          { type: "gap", q: "There is an oil ___ on the sleeve. (пятно)", a: "stain", tag: "Лексика", explain: "stain." },
          { type: "choice", q: "___ you stand straight, please?", options: ["Could", "Do", "Are"], a: 0, tag: "Просьбы", explain: "Could you...?" },
          { type: "gap", q: "We need to ___ in the waist. (ушить)", a: "take", tag: "Лексика", explain: "take in." },
          { type: "choice", q: "Would you mind ___ off your jacket?", options: ["take", "taking", "to take"], a: 1, tag: "Просьбы", explain: "mind + -ing." },
          { type: "gap", q: "Please find the catalogue ___ . (во вложении)", a: "attached", tag: "Переписка", explain: "Please find ... attached." },
          { type: "choice", q: "I am writing ___ our new order.", options: ["regarding", "regard", "regards"], a: 0, tag: "Переписка", explain: "regarding." },
          { type: "translate", q: "Не могли бы вы прислать предложение на двести метров льна?", a: "Could you send a quotation for two hundred metres of linen?", accept: ["could you send us a quotation for two hundred metres of linen", "could you send a quote for 200 metres of linen", "could you send us a quotation for 200 meters of linen"], tag: "Перевод", explain: "a quotation for ..." }
        ]
      },
      tips: [
        "Учите термины через действие: не «overlock», а «finish the edges with the overlock».",
        "На примерке проговаривайте каждую правку по-английски: take in, let out, shorten, adjust.",
        "В письмах и звонках используйте Could you...? и I would be grateful if... — это звучит профессионально."
      ]
    },
    {
      id: "m3",
      num: 3,
      title: "Месяц 3. Ткани и материалы: свойства и уход",
      subtitle: "Волокна и состав, свойства ткани, уход и маркировка, выбор ткани под задачу клиента",
      goal: "К концу месяца вы объясняете, из чего сделана ткань и как её производить, сравниваете свойства (too / enough), даёте инструкции по уходу и подбираете материал под задачу клиента.",
      weeks: [
        {
          id: "m3w1",
          num: 1,
          title: "Неделя 1. Волокна: натуральные и синтетические",
          focus: "Present Simple Passive, made of / made from, 14 слов о волокнах",
          plan: [
            { d: "Пн", t: "Словарь: волокна, состав, сырьё", m: 20 },
            { d: "Вт", t: "Грамматика: Present Simple Passive, made of / from / by", m: 20 },
            { d: "Ср", t: "Диалог 1 «У поставщика на выставке» + роль", m: 20 },
            { d: "Чт", t: "Аудирование: описание коллекции тканей", m: 15 },
            { d: "Пт", t: "Диалог 2 «Покупатель спрашивает о составе» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "fibre", ipa: "/ˈfaɪbə/", ru: "волокно", ex: "Cotton fibre is soft and breathable.", exRu: "Хлопковое волокно мягкое и дышащее.", tag: "волокна" },
            { en: "natural", ipa: "/ˈnætʃrəl/", ru: "натуральный", ex: "Linen is a natural fabric.", exRu: "Лён — натуральная ткань.", tag: "волокна" },
            { en: "synthetic", ipa: "/sɪnˈθetɪk/", ru: "синтетический", ex: "Polyester is a synthetic fibre.", exRu: "Полиэстер — синтетическое волокно.", tag: "волокна" },
            { en: "artificial", ipa: "/ˌɑːtɪˈfɪʃl/", ru: "искусственный", ex: "Viscose is an artificial fibre.", exRu: "Вискоза — искусственное волокно.", tag: "волокна" },
            { en: "viscose", ipa: "/ˈvɪskəʊz/", ru: "вискоза", ex: "Viscose is made from wood pulp.", exRu: "Вискозу делают из древесной целлюлозы.", tag: "волокна" },
            { en: "elastane", ipa: "/ɪˈlæsteɪn/", ru: "эластан", ex: "Elastane gives the fabric stretch.", exRu: "Эластан придаёт ткани растяжимость.", tag: "волокна" },
            { en: "nylon", ipa: "/ˈnaɪlɒn/", ru: "нейлон", ex: "Nylon is strong and light.", exRu: "Нейлон прочный и лёгкий.", tag: "волокна" },
            { en: "bamboo", ipa: "/ˌbæmˈbuː/", ru: "бамбук", ex: "Bamboo fabric is soft and breathable.", exRu: "Бамбуковая ткань мягкая и дышащая.", tag: "волокна" },
            { en: "blend", ipa: "/blend/", ru: "смесовая ткань, смесь", ex: "This is a blend of wool and acrylic.", exRu: "Это смесь шерсти и акрила.", tag: "волокна" },
            { en: "breathable", ipa: "/ˈbriːðəbl/", ru: "дышащий", ex: "Cotton is breathable and comfortable.", exRu: "Хлопок дышащий и комфортный.", tag: "волокна" },
            { en: "moisture", ipa: "/ˈmɔɪstʃə/", ru: "влага", ex: "The fabric absorbs moisture well.", exRu: "Ткань хорошо впитывает влагу.", tag: "волокна" },
            { en: "raw material", ipa: "/ˌrɔː məˈtɪəriəl/", ru: "сырьё", ex: "Oil is the raw material for polyester.", exRu: "Нефть — сырьё для полиэстера.", tag: "волокна" },
            { en: "renewable", ipa: "/rɪˈnjuːəbl/", ru: "возобновляемый", ex: "Bamboo is a renewable resource.", exRu: "Бамбук — возобновляемый ресурс.", tag: "волокна" },
            { en: "silkworm", ipa: "/ˈsɪlkwɜːm/", ru: "шелкопряд", ex: "Silk is produced by silkworms.", exRu: "Шёлк производится шелкопрядами.", tag: "волокна" }
          ],
          grammar: [
            {
              title: "Present Simple Passive: is / are + V3",
              text: "Пассив нужен, когда важен процесс или факт, а не исполнитель.\nSilk is produced in China.\nNatural fibres are used for summer clothes.\nViscose is made from wood pulp.\n\nОтрицание: Cotton isn't grown in this region.\nВопрос: Is polyester made from oil? — Yes, it is.",
              table: {
                head: ["Актив", "Пассив"],
                rows: [
                  ["They produce silk in China.", "Silk is produced in China."],
                  ["People use cotton for shirts.", "Cotton is used for shirts."],
                  ["They make viscose from wood.", "Viscose is made from wood."]
                ]
              },
              tip: "V3 неправильных глаголов: make → made, grow → grown, weave → woven, produce → produced, use → used."
            },
            {
              title: "made of / made from / produced by",
              text: "made of — материал виден или не меняется: The shirt is made of cotton.\nmade from — сырьё переработано: Paper is made from wood. Plastic is made from oil.\nproduced by — кто или что производит: Silk is produced by silkworms. This fabric is produced by a small Italian mill.",
              tip: "Запомните пару: made of cotton (состав), made from wood (сырьё после переработки)."
            }
          ],
          dialogues: [
            {
              title: "У поставщика на выставке",
              scene: "Вы знакомитесь с новыми тканями на стенде поставщика.",
              lines: [
                { who: "A", en: "Good morning. Can I show you our new collection of sustainable fabrics?", ru: "Доброе утро. Могу я показать вам новую коллекцию экологичных тканей?" },
                { who: "B", en: "Yes, please. What is this soft grey fabric made of?", ru: "Да, пожалуйста. Из чего сделана эта мягкая серая ткань?" },
                { who: "A", en: "It's a blend of bamboo and cotton. Bamboo is a renewable raw material.", ru: "Это смесь бамбука и хлопка. Бамбук — возобновляемое сырьё." },
                { who: "B", en: "It feels lovely. Is it produced in Europe?", ru: "Приятная на ощупь. Её производят в Европе?" },
                { who: "A", en: "Yes, it's produced by a small mill in Portugal.", ru: "Да, её производит небольшая фабрика в Португалии." },
                { who: "B", en: "And what about this shiny fabric?", ru: "А эта блестящая ткань?" },
                { who: "A", en: "That's viscose. It's made from wood pulp and it drapes beautifully.", ru: "Это вискоза. Её делают из древесной целлюлозы, и она красиво драпируется." },
                { who: "B", en: "Great. Could I have a sample of both?", ru: "Отлично. Можно образец обеих тканей?" },
                { who: "A", en: "Of course. Here you are.", ru: "Конечно. Вот, пожалуйста." }
              ],
              note: "Пассив в описании тканей звучит естественно: is made of, is produced by."
            },
            {
              title: "Покупатель спрашивает о составе",
              scene: "Клиентка в магазине ткани выбирает материал для платья.",
              lines: [
                { who: "A", en: "Excuse me, what is this blue fabric made of?", ru: "Извините, из чего сделана эта синяя ткань?" },
                { who: "B", en: "It's made of pure linen. It's natural and very breathable.", ru: "Она из чистого льна. Натуральная и очень дышащая." },
                { who: "A", en: "Is it produced in Italy?", ru: "Её производят в Италии?" },
                { who: "B", en: "No, it's produced in Belarus. But the quality is excellent.", ru: "Нет, её производят в Беларуси. Но качество отличное." },
                { who: "A", en: "Does it shrink after washing?", ru: "Она садится после стирки?" },
                { who: "B", en: "A little. Linen is usually washed in warm water before cutting.", ru: "Немного. Лён обычно стирают в тёплой воде перед раскроем." },
                { who: "A", en: "And this white one? Is it synthetic?", ru: "А эта белая? Она синтетическая?" },
                { who: "B", en: "It's polyester. It's made from oil, but it's cheap, strong and easy to care for.", ru: "Это полиэстер. Его делают из нефти, но он дешёвый, прочный и простой в уходе." },
                { who: "A", en: "I think I'll take the linen. It's for a summer dress.", ru: "Пожалуй, возьму лён. Он для летнего платья." }
              ],
              note: "made of = из чего состоит; made from = из какого сырья сделано."
            }
          ],
          listening: [
            {
              id: "wife-m3-w1-l1",
              title: "Описание коллекции тканей",
              note: "Слушайте и запишите, где производят ткани и из чего сделана stretch-ткань.",
              script: [
                { en: "Our new collection includes three natural fabrics: cotton, linen and silk.", ru: "Наша новая коллекция включает три натуральные ткани: хлопок, лён и шёлк." },
                { en: "The cotton is grown in Turkey and woven in Portugal.", ru: "Хлопок выращивают в Турции, а ткут в Португалии." },
                { en: "The silk is produced in China and dyed with natural colours.", ru: "Шёлк производится в Китае и окрашивается натуральными красителями." },
                { en: "We also offer a stretch fabric which is made from recycled plastic bottles.", ru: "Мы также предлагаем тянущуюся ткань, которую делают из переработанных пластиковых бутылок." }
              ],
              qs: [
                { q: "Where is the cotton woven?", options: ["In Turkey", "In Portugal", "In China"], a: 1, explain: "The cotton is grown in Turkey and woven in Portugal." },
                { q: "What is the stretch fabric made from?", options: ["From natural silk", "From recycled plastic bottles", "From bamboo"], a: 1, explain: "made from recycled plastic bottles." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "Silk ___ by silkworms.", options: ["produce", "is produced", "produces"], a: 1, tag: "Пассив", explain: "is produced — Present Simple Passive." },
            { type: "gap", q: "Natural fibres ___ (to use) for summer clothes.", a: "are used", tag: "Пассив", explain: "fibres → are used." },
            { type: "choice", q: "Viscose is made ___ wood pulp.", options: ["of", "from", "by"], a: 1, tag: "made of/from", explain: "Сырьё переработано → made from." },
            { type: "gap", q: "This dress is made ___ cotton. (из)", a: "of", tag: "made of/from", explain: "made of cotton — материал виден." },
            { type: "choice", q: "Bamboo is a ___ resource.", options: ["renew", "renewable", "renewed"], a: 1, tag: "Лексика", explain: "renewable — возобновляемый." },
            { type: "gap", q: "The fabric absorbs ___ well. (влагу)", a: "moisture", tag: "Лексика", explain: "moisture — влага." },
            { type: "choice", q: "Cotton and linen are ___ fibres.", options: ["synthetic", "natural", "artificial"], a: 1, tag: "Лексика", explain: "natural — натуральные." },
            { type: "translate", q: "Шёлк производится в Китае.", a: "Silk is produced in China.", accept: ["silk is produced in china"], tag: "Перевод", explain: "is produced — производится." }
          ]
        },
        {
          id: "m3w2",
          num: 2,
          title: "Неделя 2. Свойства ткани: драпируемость, плотность, растяжимость",
          focus: "too / enough, It is / It has / It feels, 14 слов о свойствах",
          plan: [
            { d: "Пн", t: "Словарь: драпируемость, плотность, усадка, катышки", m: 20 },
            { d: "Вт", t: "Грамматика: too / enough, описание свойств", m: 20 },
            { d: "Ср", t: "Диалог 1 «Ткань для вечернего платья»", m: 20 },
            { d: "Чт", t: "Аудирование: характеристики ткани по телефону", m: 15 },
            { d: "Пт", t: "Диалог 2 «Ткань для спортивной коллекции» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "drape", ipa: "/dreɪp/", ru: "драпируемость; драпироваться", ex: "Silk drapes beautifully.", exRu: "Шёлк красиво драпируется.", tag: "свойства" },
            { en: "stiffness", ipa: "/ˈstɪfnəs/", ru: "жёсткость", ex: "Linen has some stiffness.", exRu: "У льна есть некоторая жёсткость.", tag: "свойства" },
            { en: "softness", ipa: "/ˈsɒftnəs/", ru: "мягкость", ex: "I love the softness of this jersey.", exRu: "Мне нравится мягкость этого трикотажа.", tag: "свойства" },
            { en: "thickness", ipa: "/ˈθɪknəs/", ru: "толщина", ex: "Check the thickness of the fabric.", exRu: "Проверьте толщину ткани.", tag: "свойства" },
            { en: "density", ipa: "/ˈdensəti/", ru: "плотность", ex: "The density is 180 grams per square metre.", exRu: "Плотность — 180 граммов на квадратный метр.", tag: "свойства" },
            { en: "elasticity", ipa: "/ˌiːlæˈstɪsəti/", ru: "эластичность", ex: "Elastane adds elasticity.", exRu: "Эластан добавляет эластичность.", tag: "свойства" },
            { en: "shrinkage", ipa: "/ˈʃrɪŋkɪdʒ/", ru: "усадка", ex: "Shrinkage is about three percent.", exRu: "Усадка — около трёх процентов.", tag: "свойства" },
            { en: "wrinkle", ipa: "/ˈrɪŋkl/", ru: "мяться; складка", ex: "Linen wrinkles easily.", exRu: "Лён легко мнётся.", tag: "свойства" },
            { en: "pilling", ipa: "/ˈpɪlɪŋ/", ru: "скатывание, катышки", ex: "Cheap knitwear often has pilling.", exRu: "Дешёвый трикотаж часто скатывается.", tag: "свойства" },
            { en: "breathability", ipa: "/ˌbriːðəˈbɪləti/", ru: "воздухопроницаемость", ex: "Breathability is important for sportswear.", exRu: "Воздухопроницаемость важна для спортивной одежды.", tag: "свойства" },
            { en: "opacity", ipa: "/əʊˈpæsəti/", ru: "непрозрачность", ex: "Check the opacity of white fabric.", exRu: "Проверьте непрозрачность белой ткани.", tag: "свойства" },
            { en: "smooth", ipa: "/smuːð/", ru: "гладкий", ex: "The satin finish is very smooth.", exRu: "Атласная поверхность очень гладкая.", tag: "свойства" },
            { en: "rough", ipa: "/rʌf/", ru: "шероховатый, грубый", ex: "Linen feels a bit rough at first.", exRu: "Лён поначалу кажется немного шероховатым.", tag: "свойства" },
            { en: "delicate", ipa: "/ˈdelɪkət/", ru: "деликатный, нежный", ex: "Silk is a delicate fabric.", exRu: "Шёлк — деликатная ткань.", tag: "свойства" }
          ],
          grammar: [
            {
              title: "too и enough",
              text: "too + прилагательное — «слишком»: This fabric is too thin for a winter coat.\nприлагательное + enough — «достаточно»: The fabric is soft enough for baby clothes.\nnot + прилагательное + enough — «недостаточно»: It isn't thick enough for trousers.\n\nС предлогом for: too stiff for a dress; not stretchy enough for sportswear.",
              table: {
                head: ["Конструкция", "Значение", "Пример"],
                rows: [
                  ["too + adj", "слишком", "too heavy for a summer dress"],
                  ["adj + enough", "достаточно", "warm enough for winter"],
                  ["not + adj + enough", "недостаточно", "not durable enough for jeans"]
                ]
              },
              tip: "Порядок слов: enough стоит ПОСЛЕ прилагательного: soft enough, а не enough soft."
            },
            {
              title: "It is ... / It has ... / It feels ...",
              text: "It is soft and light. (качество)\nIt has good drape and elasticity. (свойство-существительное)\nIt feels smooth and cool. (ощущение)\nIt doesn't wrinkle easily. (что не происходит)\n\nСвязки для описания: because (потому что), so (поэтому), but (но).",
              tip: "Описывайте ткань по схеме: It is ... / It has ... / It feels ... / It doesn't ... — четыре предложения, и характеристика готова."
            }
          ],
          dialogues: [
            {
              title: "Дизайнер выбирает ткань для вечернего платья",
              scene: "Обсуждение свойств тканей для новой модели.",
              lines: [
                { who: "A", en: "I need a fabric for an evening dress. It has to drape beautifully.", ru: "Мне нужна ткань для вечернего платья. Она должна красиво драпироваться." },
                { who: "B", en: "What about this silk crepe? It's very soft and it drapes well.", ru: "Как насчёт этого шёлкового крепа? Он очень мягкий и хорошо драпируется." },
                { who: "A", en: "Is it too delicate for sewing?", ru: "Он не слишком деликатный для пошива?" },
                { who: "B", en: "Not at all. It's light, but it's strong enough for a fitted dress.", ru: "Вовсе нет. Он лёгкий, но достаточно прочный для приталенного платья." },
                { who: "A", en: "And this satin?", ru: "А этот атлас?" },
                { who: "B", en: "The satin is smooth and shiny, but it's too stiff for this design.", ru: "Атлас гладкий и блестящий, но слишком жёсткий для этой модели." },
                { who: "A", en: "I see. Does the silk crepe wrinkle easily?", ru: "Понятно. Шёлковый креп легко мнётся?" },
                { who: "B", en: "A little, but it's not a problem for an evening dress.", ru: "Немного, но для вечернего платья это не проблема." }
              ],
              note: "too + прилагательное и прилагательное + enough — главные конструкции для выбора ткани."
            },
            {
              title: "Ткань для спортивной коллекции",
              scene: "Технолог и дизайнер обсуждают трикотаж.",
              lines: [
                { who: "A", en: "We need a fabric for leggings. What do you suggest?", ru: "Нам нужна ткань для леггинсов. Что вы предложите?" },
                { who: "B", en: "This jersey is a good option. It has high elasticity and it's breathable enough for sportswear.", ru: "Этот трикотаж — хороший вариант. У него высокая эластичность, и он достаточно дышащий для спорта." },
                { who: "A", en: "Does it have pilling?", ru: "Он скатывается?" },
                { who: "B", en: "Very little. The fabric is dense enough to keep its shape.", ru: "Очень мало. Ткань достаточно плотная, чтобы держать форму." },
                { who: "A", en: "Is the shrinkage a problem?", ru: "Усадка — проблема?" },
                { who: "B", en: "Shrinkage is about two percent, so it's acceptable.", ru: "Усадка около двух процентов, это приемлемо." },
                { who: "A", en: "And is it opaque enough?", ru: "И он достаточно непрозрачный?" },
                { who: "B", en: "Yes, the density is 240 grams per square metre. It's not too thin.", ru: "Да, плотность 240 граммов на квадратный метр. Он не слишком тонкий." },
                { who: "A", en: "Perfect. Let's order samples.", ru: "Отлично. Закажем образцы." }
              ],
              note: "dense enough, not too thin — так сравнивают свойства ткани."
            }
          ],
          listening: [
            {
              id: "wife-m3-w2-l1",
              title: "Характеристики ткани по телефону",
              note: "Слушайте и запишите плотность и усадку.",
              script: [
                { en: "I'm sending you the specification for the jersey fabric.", ru: "Я отправляю вам спецификацию на трикотажное полотно." },
                { en: "The density is 240 grams per square metre.", ru: "Плотность — 240 граммов на квадратный метр." },
                { en: "The elasticity is fifteen percent, and the shrinkage is about two percent.", ru: "Эластичность — пятнадцать процентов, усадка — около двух процентов." },
                { en: "The fabric is soft, breathable and opaque enough for leggings.", ru: "Ткань мягкая, дышащая и достаточно непрозрачная для леггинсов." }
              ],
              qs: [
                { q: "What is the density of the fabric?", options: ["215 grams per square metre", "240 grams per square metre", "250 grams per square metre"], a: 1, explain: "The density is 240 grams per square metre." },
                { q: "What is the shrinkage?", options: ["About 2%", "About 12%", "About 15%"], a: 0, explain: "the shrinkage is about two percent." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "This fabric is ___ thin for a winter coat.", options: ["enough", "too", "very"], a: 1, tag: "too/enough", explain: "too thin — слишком тонкая." },
            { type: "gap", q: "Is the fabric warm ___ for winter? (достаточно)", a: "enough", tag: "too/enough", explain: "warm enough — достаточно тёплая." },
            { type: "choice", q: "The fabric isn't thick ___ for trousers.", options: ["enough", "too", "much"], a: 0, tag: "too/enough", explain: "not thick enough — недостаточно плотная." },
            { type: "gap", q: "Silk has beautiful ___ . It falls softly. (драпируемость)", a: "drape", tag: "Лексика", explain: "drape — драпируемость." },
            { type: "choice", q: "Cheap knitwear often has ___ .", options: ["pill", "pilling", "pilled"], a: 1, tag: "Лексика", explain: "pilling — катышки." },
            { type: "gap", q: "Linen ___ easily, so iron it before wearing. (мнётся)", a: "wrinkles", tag: "Лексика", explain: "wrinkle — мяться." },
            { type: "translate", q: "Эта ткань достаточно мягкая для детской одежды.", a: "This fabric is soft enough for children's clothes.", accept: ["this fabric is soft enough for baby clothes", "this fabric is soft enough for kids clothes", "this fabric is soft enough for childrens clothes"], tag: "Перевод", explain: "soft enough for..." },
            { type: "choice", q: "It ___ smooth and cool.", options: ["feels", "feel", "feeling"], a: 0, tag: "Описание", explain: "It feels smooth — оно ощущается гладким." }
          ]
        },
        {
          id: "m3w3",
          num: 3,
          title: "Неделя 3. Уход за тканями и маркировка",
          focus: "Повелительное наклонение, must / mustn't / should, 14 слов об уходе",
          plan: [
            { d: "Пн", t: "Словарь: ярлык по уходу, стирка, глажка", m: 20 },
            { d: "Вт", t: "Грамматика: инструкции по уходу, must / mustn't / should", m: 20 },
            { d: "Ср", t: "Диалог 1 «Клиентка спрашивает об уходе»", m: 20 },
            { d: "Чт", t: "Аудирование: инструкция по стирке", m: 15 },
            { d: "Пт", t: "Диалог 2 «Инструктаж для новой сотрудницы» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "care label", ipa: "/ˈkeə ˌleɪbl/", ru: "ярлык по уходу", ex: "Always read the care label first.", exRu: "Всегда сначала читайте ярлык по уходу.", tag: "уход" },
            { en: "wash", ipa: "/wɒʃ/", ru: "стирать", ex: "Wash at thirty degrees.", exRu: "Стирать при тридцати градусах.", tag: "уход" },
            { en: "dry clean", ipa: "/ˌdraɪ ˈkliːn/", ru: "химчистка; чистить химически", ex: "Wool coats should be dry cleaned.", exRu: "Шерстяные пальто следует сдавать в химчистку.", tag: "уход" },
            { en: "bleach", ipa: "/bliːtʃ/", ru: "отбеливать", ex: "Do not bleach this fabric.", exRu: "Не отбеливайте эту ткань.", tag: "уход" },
            { en: "tumble dry", ipa: "/ˌtʌmbl ˈdraɪ/", ru: "сушить в барабане", ex: "Do not tumble dry silk.", exRu: "Не сушите шёлк в барабане.", tag: "уход" },
            { en: "steam", ipa: "/stiːm/", ru: "отпаривать", ex: "Steam the wool lightly.", exRu: "Слегка отпарьте шерсть.", tag: "уход" },
            { en: "temperature", ipa: "/ˈtemprətʃə/", ru: "температура", ex: "Use a low iron temperature.", exRu: "Используйте низкую температуру утюга.", tag: "уход" },
            { en: "detergent", ipa: "/dɪˈtɜːdʒənt/", ru: "моющее средство", ex: "Use a mild detergent.", exRu: "Используйте мягкое моющее средство.", tag: "уход" },
            { en: "hand wash", ipa: "/ˌhænd ˈwɒʃ/", ru: "ручная стирка", ex: "Hand wash the lace in cold water.", exRu: "Кружево стирайте вручную в холодной воде.", tag: "уход" },
            { en: "spin", ipa: "/spɪn/", ru: "отжим; отжимать", ex: "Set a low spin speed.", exRu: "Установите низкую скорость отжима.", tag: "уход" },
            { en: "fade", ipa: "/feɪd/", ru: "выцветать, линять", ex: "Dark denim may fade after washing.", exRu: "Тёмный деним может выцвести после стирки.", tag: "уход" },
            { en: "label", ipa: "/ˈleɪbl/", ru: "этикетка, ярлык", ex: "The composition is on the label.", exRu: "Состав указан на этикетке.", tag: "уход" },
            { en: "delicate cycle", ipa: "/ˈdelɪkət ˌsaɪkl/", ru: "деликатный режим", ex: "Use the delicate cycle for viscose.", exRu: "Для вискозы используйте деликатный режим.", tag: "уход" },
            { en: "dry flat", ipa: "/ˌdraɪ ˈflæt/", ru: "сушить горизонтально", ex: "Dry knitwear flat.", exRu: "Трикотаж сушите горизонтально.", tag: "уход" }
          ],
          grammar: [
            {
              title: "Повелительное наклонение: инструкции по уходу",
              text: "Wash at thirty degrees.\nUse a mild detergent.\nIron on low heat.\nDry the knitwear flat.\n\nОтрицание: Do not bleach. / Don't tumble dry. / Never wring the fabric.\n\nВежливая просьба: Please follow the care label.",
              tip: "На ярлыках и в инструкциях глагол стоит в начале: Wash, Do not bleach, Dry flat."
            },
            {
              title: "must / mustn't / should: правила и рекомендации",
              text: "must — строгое правило: You must follow the care label.\nmustn't — запрет: You mustn't use bleach on silk.\nshould — рекомендация: Wool should be dried flat.\nshouldn't — не стоит: Viscose shouldn't be washed in hot water.",
              table: {
                head: ["Форма", "Значение", "Пример"],
                rows: [
                  ["must", "строгое правило", "You must follow the care label."],
                  ["mustn't", "запрещено", "You mustn't use bleach on silk."],
                  ["should", "рекомендация", "Wool should be dried flat."],
                  ["shouldn't", "не стоит", "Viscose shouldn't be washed in hot water."]
                ]
              },
              tip: "После must / should — глагол без to: must follow, should dry."
            }
          ],
          dialogues: [
            {
              title: "Клиентка спрашивает об уходе",
              scene: "Вы продаёте платье и объясняете, как за ним ухаживать.",
              lines: [
                { who: "A", en: "Thank you for the dress! How should I wash it?", ru: "Спасибо за платье! Как мне его стирать?" },
                { who: "B", en: "Please read the care label first. It says: hand wash in cold water.", ru: "Пожалуйста, сначала прочитайте ярлык по уходу. Там написано: ручная стирка в холодной воде." },
                { who: "A", en: "Can I use the washing machine?", ru: "Можно использовать стиральную машину?" },
                { who: "B", en: "Only on the delicate cycle at thirty degrees. And do not bleach.", ru: "Только на деликатном режиме при тридцати градусах. И не отбеливайте." },
                { who: "A", en: "What about drying?", ru: "А сушка?" },
                { who: "B", en: "Do not tumble dry. Dry it flat in the shade.", ru: "Не сушите в барабане. Сушите горизонтально в тени." },
                { who: "A", en: "And how do I iron it?", ru: "А как его гладить?" },
                { who: "B", en: "Iron on low temperature or steam it lightly.", ru: "Гладьте при низкой температуре или слегка отпарьте." },
                { who: "A", en: "Thank you, that's very helpful.", ru: "Спасибо, это очень полезно." }
              ],
              note: "Инструкции по уходу — это повелительное наклонение: wash, do not bleach, iron, dry flat."
            },
            {
              title: "Инструктаж для новой сотрудницы",
              scene: "Старший мастер объясняет правила ухода за образцами.",
              lines: [
                { who: "A", en: "Before you start, let me explain the care rules for our samples.", ru: "Перед началом работы позвольте объяснить правила ухода за нашими образцами." },
                { who: "B", en: "Yes, please. What must I do with the silk samples?", ru: "Да, пожалуйста. Что мне нужно делать с шёлковыми образцами?" },
                { who: "A", en: "You must keep them in a dry place and you mustn't touch them with dirty hands.", ru: "Вы должны хранить их в сухом месте и не должны трогать грязными руками." },
                { who: "B", en: "I understand. Should I wash them after the fitting?", ru: "Понятно. Мне стирать их после примерки?" },
                { who: "A", en: "No, you shouldn't wash silk samples yourself. We dry clean them.", ru: "Нет, шёлковые образцы не стоит стирать самой. Мы сдаём их в химчистку." },
                { who: "B", en: "What about the knitted samples?", ru: "А вязаные образцы?" },
                { who: "A", en: "They must be dried flat. You mustn't hang them, or they will lose their shape.", ru: "Их нужно сушить горизонтально. Нельзя вешать, иначе они потеряют форму." },
                { who: "B", en: "Got it. I'll follow the rules.", ru: "Понятно. Я буду соблюдать правила." }
              ],
              note: "must / mustn't — строгие правила; should / shouldn't — рекомендации."
            }
          ],
          listening: [
            {
              id: "wife-m3-w3-l1",
              title: "Инструкция по стирке",
              note: "Слушайте и запишите, как стирать и что нельзя делать.",
              script: [
                { en: "Please read the care label before washing this garment.", ru: "Пожалуйста, прочитайте ярлык по уходу перед стиркой этого изделия." },
                { en: "Hand wash in cold water with a mild detergent.", ru: "Ручная стирка в холодной воде с мягким моющим средством." },
                { en: "Do not bleach and do not tumble dry.", ru: "Не отбеливать и не сушить в барабане." },
                { en: "Iron on low temperature and dry the dress flat in the shade.", ru: "Гладить при низкой температуре и сушить платье горизонтально в тени." }
              ],
              qs: [
                { q: "How should the garment be washed?", options: ["In a washing machine at 60 degrees", "Hand wash in cold water", "Dry clean only"], a: 1, explain: "Hand wash in cold water with a mild detergent." },
                { q: "What should you NOT do?", options: ["Iron on low temperature", "Tumble dry", "Use a mild detergent"], a: 1, explain: "Do not bleach and do not tumble dry." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ the care label before washing.", options: ["Read", "Reads", "Reading"], a: 0, tag: "Повелительное", explain: "Инструкция → глагол в начале: Read." },
            { type: "gap", q: "Do not ___ this fabric. It is white. (отбеливать)", a: "bleach", tag: "Лексика", explain: "bleach — отбеливать." },
            { type: "choice", q: "You ___ use bleach on silk. It will damage the fibres.", options: ["mustn't", "don't have to", "should"], a: 0, tag: "Модальные", explain: "Запрет → mustn't." },
            { type: "gap", q: "Wool coats ___ be dry cleaned. (следует)", a: "should", tag: "Модальные", explain: "Рекомендация → should." },
            { type: "choice", q: "Knitwear should be dried ___ .", options: ["flat", "flatly", "on a hanger"], a: 0, tag: "Лексика", explain: "dry flat — сушить горизонтально." },
            { type: "gap", q: "Use a mild ___ for delicate fabrics. (моющее средство)", a: "detergent", tag: "Лексика", explain: "detergent — моющее средство." },
            { type: "translate", q: "Не сушите шёлк в барабане.", a: "Do not tumble dry silk.", accept: ["don't tumble dry silk", "do not tumble dry silk"], tag: "Перевод", explain: "tumble dry — сушить в барабане." },
            { type: "choice", q: "Dark denim may ___ after washing.", options: ["fade", "fades", "fading"], a: 0, tag: "Лексика", explain: "may fade — может выцвести." }
          ]
        },
        {
          id: "m3w4",
          num: 4,
          title: "Неделя 4. Выбор ткани под задачу клиента",
          focus: "Relative clauses (who, which, that, where), лексика консультации, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: повод, сезон, бюджет, требования", m: 20 },
            { d: "Вт", t: "Грамматика: относительные местоимения who / which / that / where", m: 20 },
            { d: "Ср", t: "Диалог 1 «Консультация: платье на свадьбу»", m: 20 },
            { d: "Чт", t: "Аудирование: дизайнер ставит задачу", m: 15 },
            { d: "Пт", t: "Диалог 2 «Ткань для ребёнка» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 3", m: 30 }
          ],
          vocab: [
            { en: "purpose", ipa: "/ˈpɜːpəs/", ru: "назначение", ex: "What is the purpose of the garment?", exRu: "Каково назначение изделия?", tag: "консультация" },
            { en: "occasion", ipa: "/əˈkeɪʒn/", ru: "повод, случай", ex: "What is the occasion: a wedding or a party?", exRu: "Какой повод: свадьба или вечеринка?", tag: "консультация" },
            { en: "season", ipa: "/ˈsiːzn/", ru: "сезон", ex: "This fabric is perfect for the summer season.", exRu: "Эта ткань идеальна для летнего сезона.", tag: "консультация" },
            { en: "everyday", ipa: "/ˈevrideɪ/", ru: "повседневный (на каждый день)", ex: "We need a fabric for everyday wear.", exRu: "Нам нужна ткань для повседневной носки.", tag: "консультация" },
            { en: "formal", ipa: "/ˈfɔːml/", ru: "нарядный, официальный", ex: "This silk is suitable for formal dresses.", exRu: "Этот шёлк подходит для нарядных платьев.", tag: "консультация" },
            { en: "casual", ipa: "/ˈkæʒuəl/", ru: "повседневный, неформальный", ex: "Denim is a casual fabric.", exRu: "Деним — повседневная ткань.", tag: "консультация" },
            { en: "suitable", ipa: "/ˈsuːtəbl/", ru: "подходящий", ex: "This wool is suitable for a winter coat.", exRu: "Эта шерсть подходит для зимнего пальто.", tag: "консультация" },
            { en: "budget", ipa: "/ˈbʌdʒɪt/", ru: "бюджет", ex: "What is your budget per metre?", exRu: "Какой у вас бюджет за метр?", tag: "консультация" },
            { en: "durable", ipa: "/ˈdjʊərəbl/", ru: "прочный, долговечный", ex: "You need a durable fabric for children's clothes.", exRu: "Для детской одежды нужна прочная ткань.", tag: "консультация" },
            { en: "care", ipa: "/keə/", ru: "уход", ex: "Easy care is important for busy clients.", exRu: "Простой уход важен для занятых клиентов.", tag: "консультация" },
            { en: "allergy", ipa: "/ˈælədʒi/", ru: "аллергия", ex: "Some clients have an allergy to wool.", exRu: "У некоторых клиентов аллергия на шерсть.", tag: "консультация" },
            { en: "suggest", ipa: "/səˈdʒest/", ru: "предлагать", ex: "I suggest a cotton blend.", exRu: "Я предлагаю смесь с хлопком.", tag: "консультация" },
            { en: "requirement", ipa: "/rɪˈkwaɪəmənt/", ru: "требование", ex: "Let me check all your requirements.", exRu: "Позвольте уточнить все ваши требования.", tag: "консультация" },
            { en: "match", ipa: "/mætʃ/", ru: "подходить, сочетаться", ex: "We need a lining that matches the main fabric.", exRu: "Нам нужна подкладка, которая подходит к основной ткани.", tag: "консультация" }
          ],
          grammar: [
            {
              title: "Относительные местоимения: who, which, that, where",
              text: "who — о людях: This is the client who ordered a wedding dress.\nwhich — о предметах: We chose a fabric which drapes beautifully.\nthat — и о людях, и о предметах: Cotton is a material that breathes well.\nwhere — о месте: The workshop where I work is small.",
              table: {
                head: ["Местоимение", "О ком / о чём", "Пример"],
                rows: [
                  ["who", "люди", "the designer who created the collection"],
                  ["which", "предметы", "the fabric which stretches well"],
                  ["that", "люди и предметы", "the lining that matches the dress"],
                  ["where", "место", "the atelier where we sew samples"]
                ]
              },
              tip: "В разговорной речи which и that часто опускаются: The fabric (which) I recommend is linen."
            },
            {
              title: "Когда which / that можно опустить",
              text: "The fabric which I recommend is linen. = The fabric I recommend is linen.\nThis is the dress that she ordered. = This is the dress she ordered.\n\nНо если местоимение — подлежащее, опустить его нельзя:\nThe fabric that drapes well is silk. (нельзя: The fabric drapes well is silk)",
              tip: "Формула для консультации: I recommend a fabric that / which + глагол: I recommend a fabric that drapes softly and doesn't wrinkle."
            }
          ],
          dialogues: [
            {
              title: "Консультация: платье на свадьбу",
              scene: "Вы помогаете клиентке выбрать ткань под задачу.",
              lines: [
                { who: "A", en: "Good afternoon. I need a fabric for a wedding dress.", ru: "Добрый день. Мне нужна ткань для свадебного платья." },
                { who: "B", en: "Congratulations! What silhouette and season do you have in mind?", ru: "Поздравляю! Какой силуэт и сезон вы рассматриваете?" },
                { who: "A", en: "A fitted summer dress. And I'd like something that drapes softly.", ru: "Приталенное летнее платье. И мне хотелось бы что-то, что мягко драпируется." },
                { who: "B", en: "I suggest silk crepe or viscose. Both drape beautifully and they are light enough for summer.", ru: "Я предлагаю шёлковый креп или вискозу. Обе красиво драпируются и достаточно лёгкие для лета." },
                { who: "A", en: "I have sensitive skin, so I'd prefer a natural fabric that breathes.", ru: "У меня чувствительная кожа, поэтому я предпочла бы натуральную дышащую ткань." },
                { who: "B", en: "Then silk is the best choice. It's natural, breathable and very comfortable.", ru: "Тогда шёлк — лучший выбор. Он натуральный, дышащий и очень комфортный." },
                { who: "A", en: "What about the budget? Silk is quite expensive, isn't it?", ru: "А что с бюджетом? Шёлк довольно дорогой, не так ли?" },
                { who: "B", en: "It is, but we also have a silk and viscose blend which looks almost the same and costs less.", ru: "Да, но у нас есть смесь шёлка и вискозы, которая выглядит почти так же и стоит меньше." },
                { who: "A", en: "That sounds perfect. Let's look at the samples.", ru: "Звучит идеально. Давайте посмотрим образцы." }
              ],
              note: "that / which в речи помогают точно описать требование: a fabric that drapes, a dress that fits."
            },
            {
              title: "Ткань для ребёнка",
              scene: "Мама выбирает ткань для школьной формы.",
              lines: [
                { who: "A", en: "I'm looking for a fabric for my son's school trousers.", ru: "Я ищу ткань для школьных брюк сыну." },
                { who: "B", en: "What requirements do you have?", ru: "Какие у вас требования?" },
                { who: "A", en: "They must be durable and easy to care for. He's very active.", ru: "Они должны быть прочными и простыми в уходе. Он очень активный." },
                { who: "B", en: "I recommend this cotton and polyester blend. It's strong, it doesn't wrinkle easily and it's easy to wash.", ru: "Я рекомендую эту смесь хлопка и полиэстера. Она прочная, почти не мнётся и легко стирается." },
                { who: "A", en: "My son has an allergy to wool, is this fabric safe?", ru: "У сына аллергия на шерсть, эта ткань безопасна?" },
                { who: "B", en: "Yes, it contains no wool. It's cotton mixed with polyester, which is very gentle on the skin.", ru: "Да, в ней нет шерсти. Это хлопок с полиэстером, который очень бережен к коже." },
                { who: "A", en: "And what about the lining that matches it?", ru: "А подкладка, которая к ней подходит?" },
                { who: "B", en: "We have a light cotton lining that goes well with this fabric.", ru: "У нас есть лёгкая хлопковая подкладка, которая хорошо сочетается с этой тканью." },
                { who: "A", en: "Great, I'll take three metres.", ru: "Отлично, возьму три метра." }
              ],
              note: "Требования клиента → ткань, которая им соответствует: a fabric that / which ..."
            }
          ],
          listening: [
            {
              id: "wife-m3-w4-l1",
              title: "Дизайнер ставит задачу",
              note: "Слушайте и запишите требования к ткани и портрет клиента.",
              script: [
                { en: "For the new collection we need a fabric which is light and breathable.", ru: "Для новой коллекции нам нужна ткань, которая лёгкая и дышащая." },
                { en: "We are designing dresses for the summer season, so it must drape softly.", ru: "Мы создаём платья для летнего сезона, поэтому она должна мягко драпироваться." },
                { en: "Please choose a material that doesn't wrinkle easily and is easy to care for.", ru: "Пожалуйста, выберите материал, который почти не мнётся и прост в уходе." },
                { en: "The clients who buy this collection are young professionals with a limited budget.", ru: "Клиенты, которые покупают эту коллекцию, — молодые специалисты с ограниченным бюджетом." }
              ],
              qs: [
                { q: "What kind of fabric does the designer need?", options: ["Heavy and warm", "Light and breathable", "Stiff and shiny"], a: 1, explain: "a fabric which is light and breathable." },
                { q: "Who are the clients for this collection?", options: ["Young professionals with a limited budget", "Older clients who prefer formal wear", "Children"], a: 0, explain: "young professionals with a limited budget." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "This is the client ___ ordered a wedding dress.", options: ["which", "who", "where"], a: 1, tag: "Relative clauses", explain: "О людях → who." },
            { type: "gap", q: "We need a fabric ___ drapes beautifully. (который)", a: "that", accept: ["which"], tag: "Relative clauses", explain: "that / which — для предметов." },
            { type: "choice", q: "This is the workshop ___ we make samples.", options: ["which", "who", "where"], a: 2, tag: "Relative clauses", explain: "О месте → where." },
            { type: "gap", q: "A cotton blend is a material ___ breathes well and doesn't wrinkle. (который)", a: "that", accept: ["which"], tag: "Relative clauses", explain: "that / which — для предметов." },
            { type: "choice", q: "The lining is too heavy for a summer dress. It's not ___ enough.", options: ["light", "lighter", "lightly"], a: 0, tag: "too/enough", explain: "light enough — достаточно лёгкая." },
            { type: "gap", q: "This fabric is ___ expensive for our budget. (слишком)", a: "too", tag: "too/enough", explain: "too expensive — слишком дорогая." },
            { type: "translate", q: "Мне нужна ткань, которая хорошо драпируется.", a: "I need a fabric that drapes well.", accept: ["i need a fabric which drapes well", "i need a fabric that drapes beautifully"], tag: "Перевод", explain: "a fabric that drapes well." },
            { type: "choice", q: "This wool is ___ for a winter coat.", options: ["suit", "suitable", "suitably"], a: 1, tag: "Лексика", explain: "suitable for — подходящий для." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 3",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "Silk ___ by silkworms.", options: ["produce", "is produced", "produces"], a: 1, tag: "Пассив", explain: "is produced — Present Simple Passive." },
          { type: "gap", q: "Natural fibres ___ (to use) for summer clothes.", a: "are used", tag: "Пассив", explain: "fibres → are used." },
          { type: "choice", q: "Viscose is made ___ wood pulp.", options: ["of", "from", "by"], a: 1, tag: "made of/from", explain: "Сырьё переработано → made from." },
          { type: "gap", q: "This dress is made ___ cotton. (из)", a: "of", tag: "made of/from", explain: "made of cotton." },
          { type: "translate", q: "Шёлк производится в Китае.", a: "Silk is produced in China.", accept: ["silk is produced in china"], tag: "Перевод", explain: "is produced." },
          { type: "choice", q: "This fabric is ___ thin for a winter coat.", options: ["enough", "too", "very"], a: 1, tag: "too/enough", explain: "too thin — слишком тонкая." },
          { type: "gap", q: "Is the fabric warm ___ for winter? (достаточно)", a: "enough", tag: "too/enough", explain: "warm enough." },
          { type: "choice", q: "The fabric isn't thick ___ for trousers.", options: ["enough", "too", "much"], a: 0, tag: "too/enough", explain: "not thick enough." },
          { type: "gap", q: "Linen ___ easily, so iron it before wearing. (мнётся)", a: "wrinkles", tag: "Лексика", explain: "wrinkle — мяться." },
          { type: "choice", q: "You ___ use bleach on silk.", options: ["mustn't", "should", "don't have to"], a: 0, tag: "Модальные", explain: "Запрет → mustn't." },
          { type: "gap", q: "Do not ___ this fabric. (отбеливать)", a: "bleach", tag: "Лексика", explain: "bleach — отбеливать." },
          { type: "translate", q: "Не сушите шёлк в барабане.", a: "Do not tumble dry silk.", accept: ["don't tumble dry silk", "do not tumble dry silk"], tag: "Перевод", explain: "tumble dry." },
          { type: "choice", q: "This is the client ___ ordered a wedding dress.", options: ["which", "who", "where"], a: 1, tag: "Relative clauses", explain: "О людях → who." },
          { type: "gap", q: "We need a fabric ___ drapes beautifully. (который)", a: "that", accept: ["which"], tag: "Relative clauses", explain: "that / which." },
          { type: "choice", q: "This is the workshop ___ we make samples.", options: ["which", "who", "where"], a: 2, tag: "Relative clauses", explain: "О месте → where." }
        ]
      },
      tips: [
        "Состав ткани проговаривайте вслух по-английски: It is made of ... / It is produced in ...",
        "Описывая свойства, используйте пары: soft enough / too thin, breathable / too warm — так слова запоминаются быстрее.",
        "Инструкции по уходу — готовый тренажёр повелительного наклонения: проговаривайте ярлык каждого изделия вслух."
      ]
    },
    {
      id: "m4",
      num: 4,
      title: "Месяц 4. Оборудование и технологии пошива",
      subtitle: "Виды машин и их назначение, настройка, уход и профилактика, швы и обработка срезов",
      goal: "К концу месяца вы объясняете, для чего предназначена каждая машина и её узлы, настраиваете оборудование по шагам, планируете уход за ним и описываете виды швов и обработку срезов.",
      weeks: [
        {
          id: "m4w1",
          num: 1,
          title: "Неделя 1. Виды машин и их назначение",
          focus: "Present Simple Passive, is used for / is equipped with, 14 слов об оборудовании",
          plan: [
            { d: "Пн", t: "Словарь: виды машин, узлы и детали", m: 20 },
            { d: "Вт", t: "Грамматика: Present Simple Passive, is used for + V-ing", m: 20 },
            { d: "Ср", t: "Диалог 1 «Экскурсия по цеху»", m: 20 },
            { d: "Чт", t: "Аудирование: описание швейного участка", m: 15 },
            { d: "Пт", t: "Диалог 2 «Выбираем оборудование для нового участка» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "straight-stitch machine", ipa: "/ˌstreɪt ˈstɪtʃ məˌʃiːn/", ru: "прямострочная машина", ex: "A straight-stitch machine is used for basic seams.", exRu: "Прямострочная машина используется для основных швов.", tag: "оборудование" },
            { en: "embroidery machine", ipa: "/ɪmˈbrɔɪdəri məˌʃiːn/", ru: "вышивальная машина", ex: "An embroidery machine is used for decorative patterns.", exRu: "Вышивальная машина используется для декоративных узоров.", tag: "оборудование" },
            { en: "buttonhole machine", ipa: "/ˈbʌtnhəʊl məˌʃiːn/", ru: "петельная машина", ex: "A buttonhole machine makes buttonholes automatically.", exRu: "Петельная машина автоматически обмётывает петли.", tag: "оборудование" },
            { en: "blind stitch machine", ipa: "/ˌblaɪnd ˈstɪtʃ məˌʃiːn/", ru: "машина потайного стежка", ex: "A blind stitch machine is used for invisible hems.", exRu: "Машина потайного стежка используется для незаметной подгибки.", tag: "оборудование" },
            { en: "cutting machine", ipa: "/ˈkʌtɪŋ məˌʃiːn/", ru: "раскройная машина", ex: "The cutting machine cuts fabric in layers.", exRu: "Раскройная машина режет ткань слоями.", tag: "оборудование" },
            { en: "steam press", ipa: "/ˌstiːm ˈpres/", ru: "утюжильный пресс с паром", ex: "A steam press is used for finishing garments.", exRu: "Паровой пресс используется для финишной обработки изделий.", tag: "оборудование" },
            { en: "needle plate", ipa: "/ˈniːdl pleɪt/", ru: "игольная пластина", ex: "Check the needle plate for scratches.", exRu: "Проверьте игольную пластину на царапины.", tag: "детали" },
            { en: "feed dog", ipa: "/ˈfiːd dɒɡ/", ru: "рейка транспортера ткани", ex: "The feed dog moves the fabric forward.", exRu: "Рейка транспортера продвигает ткань вперёд.", tag: "детали" },
            { en: "bobbin case", ipa: "/ˈbɒbɪn keɪs/", ru: "шпульный колпачок", ex: "Insert the bobbin into the bobbin case.", exRu: "Вставьте шпульку в шпульный колпачок.", tag: "детали" },
            { en: "handwheel", ipa: "/ˈhændwiːl/", ru: "маховик, маховое колесо", ex: "Turn the handwheel towards you.", exRu: "Поверните маховик на себя.", tag: "детали" },
            { en: "thread guide", ipa: "/ˈθred ɡaɪd/", ru: "ниенаправитель", ex: "Pass the thread through the thread guides.", exRu: "Проведите нить через нитенаправители.", tag: "детали" },
            { en: "take-up lever", ipa: "/ˈteɪk ʌp ˌliːvə/", ru: "нитепритягиватель", ex: "The take-up lever controls the thread.", exRu: "Нитепритягиватель контролирует нить.", tag: "детали" },
            { en: "motor", ipa: "/ˈməʊtə/", ru: "двигатель, мотор", ex: "The motor is controlled by a pedal.", exRu: "Двигатель управляется педалью.", tag: "детали" },
            { en: "pedal", ipa: "/ˈpedl/", ru: "педаль", ex: "Press the pedal to start the machine.", exRu: "Нажмите на педаль, чтобы запустить машину.", tag: "детали" }
          ],
          grammar: [
            {
              title: "Present Simple Passive: для чего предназначена машина",
              text: "am / is / are + третья форма глагола (V3).\nA straight-stitch machine is used for basic seams.\nThe machines are checked every day.\nThe motor is controlled by a pedal.\nThe fabric is moved by the feed dog.\n\nВопрос: Is the machine serviced every month? — Yes, it is.",
              table: {
                head: ["Актив", "Пассив"],
                rows: [
                  ["The pedal controls the motor.", "The motor is controlled by a pedal."],
                  ["We check the machines every day.", "The machines are checked every day."],
                  ["Seamstresses use this machine for hems.", "This machine is used for hems."]
                ]
              },
              tip: "by показывает, чем или кем выполняется действие: controlled by a pedal, moved by the feed dog."
            },
            {
              title: "is used for + V-ing, is equipped with, is designed to",
              text: "A blind stitch machine is used for sewing invisible hems. = ... is used to sew invisible hems.\nThe overlock is equipped with a differential feed.\nThis machine is designed to sew heavy fabrics.\n\nПосле for — глагол с -ing, после to — начальная форма.",
              table: {
                head: ["Конструкция", "Пример", "Перевод"],
                rows: [
                  ["is used for + V-ing", "A cutting machine is used for cutting fabric in layers.", "используется для"],
                  ["is equipped with", "The machine is equipped with an automatic thread cutter.", "оснащена"],
                  ["is designed to + V", "This press is designed to finish wool coats.", "предназначена, чтобы"]
                ]
              },
              tip: "О каждой машине в цехе говорите одной фразой: It is used for ... / It is designed to ..."
            }
          ],
          dialogues: [
            {
              title: "Экскурсия по цеху",
              scene: "Старший мастер показывает новой сотруднице оборудование участка.",
              lines: [
                { who: "A", en: "Welcome to our workshop. Let me show you the equipment.", ru: "Добро пожаловать в наш цех. Позвольте показать вам оборудование." },
                { who: "B", en: "Thank you. What is this machine near the window?", ru: "Спасибо. Что это за машина у окна?" },
                { who: "A", en: "That's a straight-stitch machine. It is used for basic seams.", ru: "Это прямострочная машина. Она используется для основных швов." },
                { who: "B", en: "And what is the machine with four threads?", ru: "А что за машина с четырьмя нитями?" },
                { who: "A", en: "It's an overlock. It is used for finishing the edges of the fabric.", ru: "Это оверлок. Он используется для обработки краёв ткани." },
                { who: "B", en: "I see a large press at the end of the line.", ru: "В конце линии я вижу большой пресс." },
                { who: "A", en: "Yes, that's a steam press. It is used for finishing garments.", ru: "Да, это паровой пресс. Он используется для финишной обработки изделий." },
                { who: "B", en: "And where is the blind stitch machine used?", ru: "А где используется машина потайного стежка?" },
                { who: "A", en: "It is used for invisible hems on skirts and trousers. It is equipped with a special foot.", ru: "Она используется для незаметной подгибки юбок и брюк. Она оснащена специальной лапкой." }
              ],
              note: "Каждая машина описывается через назначение: is used for + V-ing."
            },
            {
              title: "Выбираем оборудование для нового участка",
              scene: "Технолог и руководитель обсуждают закупку машин для новой линии.",
              lines: [
                { who: "A", en: "We are opening a new line for shirts. What equipment do we need?", ru: "Мы открываем новую линию по пошиву рубашек. Какое оборудование нам нужно?" },
                { who: "B", en: "First, we need ten straight-stitch machines for the main seams.", ru: "Во-первых, нам нужны десять прямострочных машин для основных швов." },
                { who: "A", en: "Are buttonhole machines expensive?", ru: "Петельные машины дорогие?" },
                { who: "B", en: "They are, but buttonholes are made much faster by machine. I recommend two buttonhole machines.", ru: "Дорогие, но на машине петли делаются гораздо быстрее. Я рекомендую две петельные машины." },
                { who: "A", en: "And what about the finishing area?", ru: "А что насчёт участка финишной обработки?" },
                { who: "B", en: "A steam press is used for collars and cuffs, so we need at least one.", ru: "Паровой пресс используется для воротников и манжет, поэтому нужен как минимум один." },
                { who: "A", en: "Good. Can you send me the specifications?", ru: "Хорошо. Можете прислать спецификации?" },
                { who: "B", en: "Of course. I'll send them today.", ru: "Конечно. Отправлю сегодня." }
              ],
              note: "Пассив помогает говорить об оборудовании объективно: buttonholes are made by machine."
            }
          ],
          listening: [
            {
              id: "wife-m4-w1-l1",
              title: "Описание швейного участка",
              note: "Слушайте и запишите, для чего используется каждая машина.",
              script: [
                { en: "Our workshop has twelve straight-stitch machines and four overlocks.", ru: "В нашем цехе двенадцать прямострочных машин и четыре оверлока." },
                { en: "The overlocks are used for finishing the edges of the fabric.", ru: "Оверлоки используются для обработки краёв ткани." },
                { en: "A blind stitch machine is used for hems on skirts and trousers.", ru: "Машина потайного стежка используется для подгибки юбок и брюк." },
                { en: "All machines are serviced once a month by our technician.", ru: "Все машины раз в месяц обслуживает наш техник." }
              ],
              qs: [
                { q: "How many overlocks are there?", options: ["Two", "Four", "Twelve"], a: 1, explain: "four overlocks." },
                { q: "What is the blind stitch machine used for?", options: ["For buttonholes", "For hems on skirts and trousers", "For cutting fabric"], a: 1, explain: "used for hems on skirts and trousers." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "A straight-stitch machine ___ for basic seams.", options: ["uses", "is used", "is using"], a: 1, tag: "Пассив", explain: "is used — Present Simple Passive." },
            { type: "gap", q: "The machines ___ (to check) every day.", a: "are checked", tag: "Пассив", explain: "machines → are checked." },
            { type: "choice", q: "A blind stitch machine is used ___ sewing invisible hems.", options: ["to", "for", "by"], a: 1, tag: "Пассив", explain: "is used for + V-ing." },
            { type: "gap", q: "The motor is controlled ___ a pedal. (предлог)", a: "by", tag: "Пассив", explain: "is controlled by a pedal." },
            { type: "choice", q: "The fabric is moved forward by the ___ .", options: ["feed dog", "handwheel", "thread guide"], a: 0, tag: "Лексика", explain: "feed dog — рейка транспортера." },
            { type: "gap", q: "Insert the bobbin into the bobbin ___ . (колпачок)", a: "case", tag: "Лексика", explain: "bobbin case — шпульный колпачок." },
            { type: "translate", q: "Швейная машина управляется педалью.", a: "The sewing machine is controlled by a pedal.", accept: ["the sewing machine is controlled by a pedal"], tag: "Перевод", explain: "is controlled by — управляется чем-то." },
            { type: "choice", q: "A steam press ___ used for finishing garments.", options: ["is", "are", "does"], a: 0, tag: "Пассив", explain: "A steam press is used." }
          ]
        },
        {
          id: "m4w2",
          num: 2,
          title: "Неделя 2. Настройка машины: натяжение, стежок, лапки",
          focus: "Инструкции и последовательность, before / after + V-ing, 14 слов о настройке",
          plan: [
            { d: "Пн", t: "Словарь: натяжение, нити, лапки, пробная строчка", m: 20 },
            { d: "Вт", t: "Грамматика: First / Then / After that / Finally, before / after + V-ing", m: 20 },
            { d: "Ср", t: "Диалог 1 «Настраиваем машину перед сменой ткани»", m: 20 },
            { d: "Чт", t: "Аудирование: инструкция по настройке", m: 15 },
            { d: "Пт", t: "Диалог 2 «Машина пропускает стежки» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "adjust", ipa: "/əˈdʒʌst/", ru: "регулировать, настраивать", ex: "Adjust the thread tension before sewing.", exRu: "Отрегулируйте натяжение нити перед шитьём.", tag: "настройка" },
            { en: "tension dial", ipa: "/ˈtenʃn ˌdaɪəl/", ru: "регулятор натяжения", ex: "Turn the tension dial to four.", exRu: "Поверните регулятор натяжения на четыре.", tag: "настройка" },
            { en: "upper thread", ipa: "/ˌʌpə ˈθred/", ru: "верхняя нить", ex: "Check the path of the upper thread.", exRu: "Проверьте путь верхней нити.", tag: "настройка" },
            { en: "lower thread", ipa: "/ˌləʊə ˈθred/", ru: "нижняя нить", ex: "The lower thread comes from the bobbin.", exRu: "Нижняя нить идёт со шпульки.", tag: "настройка" },
            { en: "stitch sample", ipa: "/ˈstɪtʃ ˌsɑːmpl/", ru: "пробная строчка", ex: "Always sew a stitch sample on a scrap.", exRu: "Всегда делайте пробную строчку на лоскуте.", tag: "настройка" },
            { en: "scrap", ipa: "/skræp/", ru: "лоскут, обрезок", ex: "Test the stitch on a scrap of fabric.", exRu: "Проверьте стежок на лоскуте ткани.", tag: "настройка" },
            { en: "loose stitch", ipa: "/ˌluːs ˈstɪtʃ/", ru: "слабый стежок", ex: "Loose stitches mean the tension is too low.", exRu: "Слабые стежки означают, что натяжение слишком слабое.", tag: "настройка" },
            { en: "tight stitch", ipa: "/ˌtaɪt ˈstɪtʃ/", ru: "затянутый стежок", ex: "Tight stitches cause puckering.", exRu: "Затянутые стежки вызывают посадку ткани.", tag: "настройка" },
            { en: "buttonhole foot", ipa: "/ˈbʌtnhəʊl fʊt/", ru: "лапка для петель", ex: "Attach the buttonhole foot.", exRu: "Прикрепите лапку для петель.", tag: "настройка" },
            { en: "hemming foot", ipa: "/ˈhemɪŋ fʊt/", ru: "лапка для подгибки", ex: "A hemming foot helps you sew an even hem.", exRu: "Лапка для подгибки помогает сделать ровный низ.", tag: "настройка" },
            { en: "needle size", ipa: "/ˈniːdl saɪz/", ru: "размер иглы", ex: "Choose the needle size for the fabric weight.", exRu: "Подберите размер иглы под плотность ткани.", tag: "настройка" },
            { en: "speed", ipa: "/spiːd/", ru: "скорость", ex: "Reduce the speed when you sew corners.", exRu: "Снизьте скорость, когда шьёте углы.", tag: "настройка" },
            { en: "reverse", ipa: "/rɪˈvɜːs/", ru: "обратный ход; шить назад", ex: "Press the reverse button to secure the seam.", exRu: "Нажмите кнопку обратного хода, чтобы закрепить шов.", tag: "настройка" },
            { en: "thread breakage", ipa: "/ˈθred ˌbreɪkɪdʒ/", ru: "обрыв нити", ex: "Thread breakage is often caused by the wrong needle.", exRu: "Обрыв нити часто вызван неправильной иглой.", tag: "настройка" }
          ],
          grammar: [
            {
              title: "Инструкции и последовательность: First, Then, After that, Finally",
              text: "First, check the needle size.\nThen, thread the machine and set the tension dial.\nAfter that, sew a stitch sample on a scrap of fabric.\nFinally, adjust the tension if the stitches are loose.\n\nПолезные фразы: Make sure (that) the presser foot is down. / Be careful with the handwheel.",
              table: {
                head: ["Слово-связка", "Значение", "Пример"],
                rows: [
                  ["First, ...", "сначала", "First, check the needle size."],
                  ["Then, ...", "затем", "Then, thread the machine."],
                  ["After that, ...", "после этого", "After that, sew a stitch sample."],
                  ["Finally, ...", "наконец", "Finally, adjust the tension."]
                ]
              },
              tip: "Make sure (that) + предложение — «убедитесь, что...»: Make sure that the needle is sharp."
            },
            {
              title: "before / after + V-ing",
              text: "Before you start, test the tension. = Before starting, test the tension.\nAfter you change the needle, sew a sample. = After changing the needle, sew a sample.\n\nПосле предлогов before и after глагол получает окончание -ing: before sewing, after adjusting.",
              table: {
                head: ["before / after + существительное", "before / after + V-ing"],
                rows: [
                  ["before the shift", "before starting the machine"],
                  ["after the adjustment", "after adjusting the tension"]
                ]
              },
              tip: "Не смешивайте: after change — ошибка; after changing или after you change."
            }
          ],
          dialogues: [
            {
              title: "Настраиваем машину перед сменой ткани",
              scene: "Мастер объясняет швее, как перенастроить машину для плотной ткани.",
              lines: [
                { who: "A", en: "We are switching to denim. How should I set up the machine?", ru: "Мы переходим на деним. Как мне настроить машину?" },
                { who: "B", en: "First, change the needle to a larger size, sixteen.", ru: "Сначала поменяйте иглу на больший размер — шестнадцать." },
                { who: "A", en: "Okay. And what about the stitch length?", ru: "Хорошо. А что с длиной стежка?" },
                { who: "B", en: "Set the stitch length to three point five. Then, adjust the upper thread tension slightly.", ru: "Поставьте длину стежка три с половиной. Затем слегка отрегулируйте натяжение верхней нити." },
                { who: "A", en: "Should I change the presser foot too?", ru: "Лапку тоже менять?" },
                { who: "B", en: "Yes, attach the hemming foot for the bottom. After that, sew a stitch sample on a scrap of denim.", ru: "Да, прикрепите лапку для подгибки для низа. После этого сделайте пробную строчку на лоскуте денима." },
                { who: "A", en: "The stitches look tight. Is that okay?", ru: "Стежки выглядят затянутыми. Это нормально?" },
                { who: "B", en: "No, reduce the tension dial by one step. Finally, check the lower thread from the bobbin.", ru: "Нет, уменьшите натяжение на одно деление. Наконец, проверьте нижнюю нить со шпульки." },
                { who: "A", en: "Now the seam is perfect.", ru: "Теперь шов идеальный." }
              ],
              note: "Слова-связки First, Then, After that, Finally превращают инструкцию в понятный алгоритм."
            },
            {
              title: "Машина пропускает стежки: что проверить",
              scene: "Швея просит мастера помочь: машина пропускает стежки и рвёт нить.",
              lines: [
                { who: "A", en: "The machine skips stitches and the thread breaks all the time.", ru: "Машина пропускает стежки и постоянно рвёт нить." },
                { who: "B", en: "When did you last change the needle?", ru: "Когда вы последний раз меняли иглу?" },
                { who: "A", en: "A week ago, I think.", ru: "Кажется, неделю назад." },
                { who: "B", en: "Before doing anything else, replace the needle. A blunt needle causes skipped stitches.", ru: "Прежде чем что-то делать, замените иглу. Тупое остриё вызывает пропуск стежков." },
                { who: "A", en: "I'll change it now. And the thread breakage?", ru: "Сейчас поменяю. А обрыв нити?" },
                { who: "B", en: "Check the upper thread path. After threading the machine, pull the thread gently to test the tension.", ru: "Проверьте путь верхней нити. Заправив машину, потяните нить, чтобы проверить натяжение." },
                { who: "A", en: "Is the needle size correct for this fabric?", ru: "Размер иглы подходит для этой ткани?" },
                { who: "B", en: "Good question. For thin jersey, use a smaller needle and reduce the speed. Then sew a stitch sample.", ru: "Хороший вопрос. Для тонкого трикотажа возьмите иглу поменьше и снизьте скорость. Затем сделайте пробную строчку." },
                { who: "A", en: "I'll test it on a scrap right now.", ru: "Сейчас проверю на лоскуте." }
              ],
              note: "before doing anything else, after threading, on a scrap — готовые разговорные формулы."
            }
          ],
          listening: [
            {
              id: "wife-m4-w2-l1",
              title: "Инструкция по настройке машины",
              note: "Слушайте и запишите шаги настройки.",
              script: [
                { en: "Before you start sewing, check the needle size for your fabric.", ru: "Перед началом шитья проверьте размер иглы под вашу ткань." },
                { en: "Then, set the tension dial to four and the stitch length to two point five.", ru: "Затем установите регулятор натяжения на четыре, а длину стежка — на два с половиной." },
                { en: "After that, sew a stitch sample on a scrap of fabric.", ru: "После этого сделайте пробную строчку на лоскуте ткани." },
                { en: "Finally, if the stitches are loose, increase the upper thread tension slightly.", ru: "Наконец, если стежки слабые, слегка увеличьте натяжение верхней нити." }
              ],
              qs: [
                { q: "What stitch length is recommended?", options: ["2.5", "3.5", "4"], a: 0, explain: "the stitch length to two point five." },
                { q: "What should you do if the stitches are loose?", options: ["Reduce the speed", "Increase the upper thread tension slightly", "Change the bobbin"], a: 1, explain: "increase the upper thread tension slightly." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ , test the stitch on a scrap of fabric.", options: ["First", "One", "Once"], a: 0, tag: "Последовательность", explain: "First — сначала." },
            { type: "gap", q: "___ sure that the presser foot is down. (Убедитесь)", a: "make", tag: "Инструкции", explain: "Make sure (that)... — убедитесь, что..." },
            { type: "choice", q: "After ___ the needle, sew a stitch sample.", options: ["change", "changing", "changed"], a: 1, tag: "before/after", explain: "After + V-ing: after changing." },
            { type: "gap", q: "___ starting, check the upper thread. (Перед тем как)", a: "before", tag: "before/after", explain: "Before starting — перед началом." },
            { type: "choice", q: "Loose stitches mean the tension is too ___ .", options: ["high", "low", "tight"], a: 1, tag: "Лексика", explain: "Loose stitches → tension too low." },
            { type: "gap", q: "The stitch is too ___ and the fabric puckers. (затянутый)", a: "tight", tag: "Лексика", explain: "tight stitch — затянутый стежок." },
            { type: "translate", q: "Сначала отрегулируйте натяжение верхней нити.", a: "First, adjust the upper thread tension.", accept: ["first adjust the upper thread tension", "first adjust the tension of the upper thread"], tag: "Перевод", explain: "adjust the tension — отрегулировать натяжение." },
            { type: "choice", q: "Press the ___ button to secure the seam.", options: ["reverse", "speed", "tension"], a: 0, tag: "Лексика", explain: "reverse button — кнопка обратного хода." }
          ]
        },
        {
          id: "m4w3",
          num: 3,
          title: "Неделя 3. Уход и профилактика оборудования",
          focus: "Наречия частоты, need + V-ing / needs to be + V3, 14 слов об обслуживании",
          plan: [
            { d: "Пн", t: "Словарь: смазка, чистка, износ, поломки", m: 20 },
            { d: "Вт", t: "Грамматика: наречия частоты, need + V-ing / needs to be + V3", m: 20 },
            { d: "Ср", t: "Диалог 1 «Плановое обслуживание»", m: 20 },
            { d: "Чт", t: "Аудирование: график обслуживания", m: 15 },
            { d: "Пт", t: "Диалог 2 «Машина перегревается» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "preventive maintenance", ipa: "/prɪˌventɪv ˈmeɪntənəns/", ru: "профилактическое обслуживание", ex: "Preventive maintenance prevents breakdowns.", exRu: "Профилактическое обслуживание предотвращает поломки.", tag: "обслуживание" },
            { en: "lubrication", ipa: "/ˌluːbrɪˈkeɪʃn/", ru: "смазка", ex: "Regular lubrication is important for every machine.", exRu: "Регулярная смазка важна для каждой машины.", tag: "обслуживание" },
            { en: "lint", ipa: "/lɪnt/", ru: "пух, ворс", ex: "Clean the lint from the bobbin area.", exRu: "Удалите пух из зоны шпульки.", tag: "обслуживание" },
            { en: "dust", ipa: "/dʌst/", ru: "пыль", ex: "Remove dust with a soft brush.", exRu: "Удалите пыль мягкой щёткой.", tag: "обслуживание" },
            { en: "brush", ipa: "/brʌʃ/", ru: "щётка", ex: "Use a soft brush to clean the machine.", exRu: "Используйте мягкую щётку для чистки машины.", tag: "обслуживание" },
            { en: "worn", ipa: "/wɔːn/", ru: "изношенный", ex: "Replace worn parts before they cause problems.", exRu: "Заменяйте изношенные детали, пока они не вызвали проблем.", tag: "обслуживание" },
            { en: "breakdown", ipa: "/ˈbreɪkdaʊn/", ru: "поломка", ex: "A sudden breakdown stops the whole line.", exRu: "Внезапная поломка останавливает всю линию.", tag: "обслуживание" },
            { en: "logbook", ipa: "/ˈlɒɡbʊk/", ru: "журнал учёта", ex: "Write the service date in the logbook.", exRu: "Запишите дату обслуживания в журнал.", tag: "обслуживание" },
            { en: "service", ipa: "/ˈsɜːvɪs/", ru: "обслуживание; обслуживать", ex: "The machine is serviced twice a year.", exRu: "Машина обслуживается дважды в год.", tag: "обслуживание" },
            { en: "technician", ipa: "/tekˈnɪʃn/", ru: "техник, мастер", ex: "Call a technician if the problem continues.", exRu: "Вызовите техника, если проблема не исчезнет.", tag: "обслуживание" },
            { en: "belt", ipa: "/belt/", ru: "приводной ремень", ex: "Check the drive belt for wear.", exRu: "Проверьте приводной ремень на износ.", tag: "обслуживание" },
            { en: "filter", ipa: "/ˈfɪltə/", ru: "фильтр", ex: "Clean the air filter every week.", exRu: "Чистите воздушный фильтр каждую неделю.", tag: "обслуживание" },
            { en: "overheat", ipa: "/ˌəʊvəˈhiːt/", ru: "перегреваться", ex: "The motor may overheat if the vents are blocked.", exRu: "Двигатель может перегреться, если вентиляционные отверстия забиты.", tag: "обслуживание" },
            { en: "clean", ipa: "/kliːn/", ru: "чистить", ex: "Clean the machine after each shift.", exRu: "Чистите машину после каждой смены.", tag: "обслуживание" }
          ],
          grammar: [
            {
              title: "Наречия частоты и выражения с once / twice",
              text: "always → usually → often → sometimes → rarely → never\n\nМесто: перед смысловым глаголом, после to be.\nWe always clean the machine after work.\nThe machine is usually checked on Monday.\n\nВыражения частоты ставятся в конце предложения:\nevery day, once a week (раз в неделю), twice a month (дважды в месяц), three times a year (три раза в год).",
              table: {
                head: ["Как часто?", "Выражение", "Пример"],
                rows: [
                  ["каждый день", "every day", "Clean the filter every day."],
                  ["раз в неделю", "once a week", "Oil the machine once a week."],
                  ["дважды в месяц", "twice a month", "The belts are checked twice a month."],
                  ["3 раза в год", "three times a year", "It is serviced three times a year."]
                ]
              },
              tip: "once — один раз, twice — два раза, дальше: three times, four times..."
            },
            {
              title: "need + V-ing и need to be + V3",
              text: "The cutter needs sharpening. = The cutter needs to be sharpened.\nThe machine needs cleaning. = The machine needs to be cleaned.\nThe oil needs to be changed every month.\nThe needles need to be replaced.\n\nКонструкция «needs + V-ing» очень частая в разговоре об обслуживании.",
              table: {
                head: ["Активная форма", "Пассивная форма", "Перевод"],
                rows: [
                  ["The filter needs cleaning.", "The filter needs to be cleaned.", "Фильтр нужно почистить."],
                  ["The belt needs replacing.", "The belt needs to be replaced.", "Ремень нужно заменить."],
                  ["The motor needs checking.", "The motor needs to be checked.", "Двигатель нужно проверить."]
                ]
              },
              tip: "need + V-ing = «нуждается в том, чтобы его ...»: The machine needs oiling."
            }
          ],
          dialogues: [
            {
              title: "Плановое обслуживание",
              scene: "Мастер и механик обсуждают график ухода за оборудованием.",
              lines: [
                { who: "A", en: "How often do you service the sewing machines?", ru: "Как часто вы обслуживаете швейные машины?" },
                { who: "B", en: "We usually clean and oil them once a week. A full service is done twice a year.", ru: "Обычно мы чистим и смазываем их раз в неделю. Полное обслуживание делается дважды в год." },
                { who: "A", en: "And what needs to be checked every week?", ru: "А что нужно проверять каждую неделю?" },
                { who: "B", en: "The needle plate, the feed dog and the bobbin case need cleaning. The belt needs to be checked too.", ru: "Игольная пластина, рейка транспортера и шпульный колпачок нуждаются в чистке. Ремень тоже нужно проверить." },
                { who: "A", en: "What about the air filters?", ru: "А воздушные фильтры?" },
                { who: "B", en: "They get dusty quickly, so they are cleaned every week.", ru: "Они быстро забиваются пылью, поэтому их чистят каждую неделю." },
                { who: "A", en: "Do you write everything down?", ru: "Вы всё записываете?" },
                { who: "B", en: "Yes, every service is recorded in the logbook. Preventive maintenance really prevents breakdowns.", ru: "Да, каждое обслуживание фиксируется в журнале. Профилактика действительно предотвращает поломки." }
              ],
              note: "need + V-ing и need to be + V3 — два способа сказать одно и то же."
            },
            {
              title: "Машина перегревается",
              scene: "Швея жалуется, что машина перегревается и останавливается.",
              lines: [
                { who: "A", en: "The motor is overheating again. It stops every hour.", ru: "Двигатель опять перегревается. Он останавливается каждый час." },
                { who: "B", en: "When was the machine cleaned last time?", ru: "Когда машину последний раз чистили?" },
                { who: "A", en: "I don't remember. Maybe a month ago.", ru: "Не помню. Может, месяц назад." },
                { who: "B", en: "The air filter needs cleaning, and the vents need to be checked.", ru: "Воздушный фильтр нужно почистить, и вентиляционные отверстия нужно проверить." },
                { who: "A", en: "Can I clean it myself?", ru: "Я могу почистить сама?" },
                { who: "B", en: "Yes, but first switch off the machine. The dust needs to be removed with a soft brush.", ru: "Да, но сначала выключите машину. Пыль нужно удалить мягкой щёткой." },
                { who: "A", en: "Okay. Should I write it in the logbook?", ru: "Хорошо. Записать это в журнал?" },
                { who: "B", en: "Always. If it overheats again, call a technician.", ru: "Обязательно. Если снова перегреется, вызовите техника." }
              ],
              note: "needs cleaning, needs to be checked, needs to be removed — так говорят о том, что требует ухода."
            }
          ],
          listening: [
            {
              id: "wife-m4-w3-l1",
              title: "График обслуживания",
              note: "Слушайте и запишите, что и как часто обслуживается.",
              script: [
                { en: "Our preventive maintenance schedule is simple.", ru: "Наш график профилактического обслуживания прост." },
                { en: "The lint is removed from the bobbin area every day after the shift.", ru: "Пух из зоны шпульки удаляют каждый день после смены." },
                { en: "The machines are oiled once a week and the air filters are cleaned every Friday.", ru: "Машины смазывают раз в неделю, а воздушные фильтры чистят каждую пятницу." },
                { en: "A technician services all machines twice a year.", ru: "Техник обслуживает все машины дважды в год." }
              ],
              qs: [
                { q: "How often are the machines oiled?", options: ["Every day", "Once a week", "Twice a year"], a: 1, explain: "The machines are oiled once a week." },
                { q: "When are the air filters cleaned?", options: ["Every Friday", "Every Monday", "Once a month"], a: 0, explain: "the air filters are cleaned every Friday." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "We service the machine twice ___ year.", options: ["a", "the", "in"], a: 0, tag: "Частота", explain: "twice a year — дважды в год." },
            { type: "gap", q: "The oil needs to be ___ every month. (менять)", a: "changed", tag: "Конструкции", explain: "needs to be changed." },
            { type: "choice", q: "The cutter needs ___ before you use it.", options: ["sharpen", "sharpening", "sharpened"], a: 1, tag: "Конструкции", explain: "need + V-ing: needs sharpening." },
            { type: "gap", q: "Clean the ___ from the bobbin area every day. (пух, ворс)", a: "lint", tag: "Лексика", explain: "lint — пух, ворс." },
            { type: "choice", q: "Replace ___ parts before they cause a breakdown.", options: ["wear", "worn", "wearing"], a: 1, tag: "Лексика", explain: "worn parts — изношенные детали." },
            { type: "gap", q: "Regular ___ prevents breakdowns. (смазка)", a: "lubrication", tag: "Лексика", explain: "lubrication — смазка." },
            { type: "translate", q: "Записывайте дату обслуживания в журнал.", a: "Write the service date in the logbook.", accept: ["write the date of service in the logbook", "write the maintenance date in the logbook"], tag: "Перевод", explain: "logbook — журнал учёта." },
            { type: "choice", q: "The machine ___ serviced twice a year.", options: ["is", "are", "does"], a: 0, tag: "Пассив", explain: "is serviced — обслуживается." }
          ]
        },
        {
          id: "m4w4",
          num: 4,
          title: "Неделя 4. Виды швов и обработка срезов",
          focus: "Present Simple Passive, with / by, лексика швов, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: виды швов и обработка срезов", m: 20 },
            { d: "Вт", t: "Грамматика: пассив в описании технологии, with / by", m: 20 },
            { d: "Ср", t: "Диалог 1 «Технолог объясняет обработку бокового шва»", m: 20 },
            { d: "Чт", t: "Аудирование: описание обработки шва", m: 15 },
            { d: "Пт", t: "Диалог 2 «Контроль образца: шов стягивает» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 4", m: 30 }
          ],
          vocab: [
            { en: "seam", ipa: "/siːm/", ru: "шов", ex: "Press the seam flat after sewing.", exRu: "Заутюжьте шов после стачивания.", tag: "швы" },
            { en: "backstitch", ipa: "/ˈbækstɪtʃ/", ru: "закрепка, обратная строчка", ex: "Secure the seam with a backstitch.", exRu: "Закрепите шов обратной строчкой.", tag: "швы" },
            { en: "topstitch", ipa: "/ˈtɒpstɪtʃ/", ru: "отделочная строчка", ex: "Topstitch along the edge of the pocket.", exRu: "Проложите отделочную строчку по краю кармана.", tag: "швы" },
            { en: "French seam", ipa: "/ˌfrentʃ ˈsiːm/", ru: "французский (двойной) шов", ex: "A French seam hides the raw edges.", exRu: "Французский шов скрывает необработанные срезы.", tag: "швы" },
            { en: "flat-felled seam", ipa: "/ˌflæt feld ˈsiːm/", ru: "запошивочный (двойной) шов", ex: "A flat-felled seam is strong and durable.", exRu: "Запошивочный шов прочный и долговечный.", tag: "швы" },
            { en: "raw edge", ipa: "/ˌrɔː ˈedʒ/", ru: "необработанный срез", ex: "Raw edges must be finished.", exRu: "Необработанные срезы должны быть обработаны.", tag: "швы" },
            { en: "zigzag stitch", ipa: "/ˈzɪɡzæɡ stɪtʃ/", ru: "зигзагообразная строчка", ex: "Finish the raw edge with a zigzag stitch.", exRu: "Обработайте срез зигзагообразной строчкой.", tag: "швы" },
            { en: "rolled hem", ipa: "/ˌrəʊld ˈhem/", ru: "узкая подгибка (московский шов)", ex: "A rolled hem is used for light fabrics.", exRu: "Узкая подгибка используется для лёгких тканей.", tag: "швы" },
            { en: "bias binding", ipa: "/ˌbaɪəs ˈbaɪndɪŋ/", ru: "косая бейка", ex: "Finish the neckline with bias binding.", exRu: "Обработайте горловину косой бейкой.", tag: "швы" },
            { en: "facing", ipa: "/ˈfeɪsɪŋ/", ru: "обтачка", ex: "The neckline is finished with a facing.", exRu: "Горловина обработана обтачкой.", tag: "швы" },
            { en: "overlock stitch", ipa: "/ˈəʊvəlɒk stɪtʃ/", ru: "обмёточный шов", ex: "The edges are finished with an overlock stitch.", exRu: "Края обработаны обмёточным швом.", tag: "швы" },
            { en: "press open", ipa: "/ˌpres ˈəʊpən/", ru: "разутюживать (в раскрытую)", ex: "The seam is pressed open.", exRu: "Шов разутюживают.", tag: "швы" },
            { en: "stitch line", ipa: "/ˈstɪtʃ laɪn/", ru: "линия строчки", ex: "Sew exactly along the stitch line.", exRu: "Шейте точно по линии строчки.", tag: "швы" },
            { en: "seam finish", ipa: "/ˈsiːm ˌfɪnɪʃ/", ru: "обработка шва", ex: "A seam finish prevents fraying.", exRu: "Обработка шва предотвращает осыпание.", tag: "швы" }
          ],
          grammar: [
            {
              title: "Present Simple Passive в описании технологии",
              text: "The raw edges are finished with an overlock.\nThe seam is pressed open.\nThe neckline is finished with a facing.\nThe layers are joined with a flat-felled seam.\nThe seam is pressed open and topstitched. (два действия подряд)",
              table: {
                head: ["Актив", "Пассив"],
                rows: [
                  ["We finish the edges with an overlock.", "The edges are finished with an overlock."],
                  ["The seamstress presses the seam open.", "The seam is pressed open."],
                  ["We join the layers with a flat-felled seam.", "The layers are joined with a flat-felled seam."]
                ]
              },
              tip: "В технологии важно, ЧТО делают с изделием, а не кто: is pressed, are finished, is joined."
            },
            {
              title: "with и by: чем и кем",
              text: "with + инструмент, материал или способ: finished with an overlock, secured with a backstitch, finished with a facing.\nby + исполнитель или способ: sewn by hand, made by machine, designed by the technologist.\n\nСравните:\nThe edge is finished with a zigzag stitch. (чем обработан)\nThe sample is sewn by hand. (каким способом)",
              table: {
                head: ["Предлог", "Что обозначает", "Пример"],
                rows: [
                  ["with", "инструмент, материал, способ", "finished with bias binding"],
                  ["by", "исполнитель или способ", "sewn by hand"],
                  ["by", "исполнитель", "checked by the technologist"]
                ]
              },
              tip: "with a backstitch — чем закрепили; by hand — каким способом."
            }
          ],
          dialogues: [
            {
              title: "Технолог объясняет обработку бокового шва",
              scene: "На производстве обсуждают, как правильно обработать боковой шов платья.",
              lines: [
                { who: "A", en: "How is the side seam finished on this dress?", ru: "Как обрабатывается боковой шов на этом платье?" },
                { who: "B", en: "First, the panels are joined with a straight stitch. Then the seam is pressed open.", ru: "Сначала детали стачиваются прямой строчкой. Затем шов разутюживается." },
                { who: "A", en: "And how are the raw edges finished?", ru: "А как обрабатываются необработанные срезы?" },
                { who: "B", en: "They are finished with an overlock stitch, so the fabric doesn't fray.", ru: "Они обрабатываются обмёточным швом, чтобы ткань не осыпалась." },
                { who: "A", en: "Can we use a French seam instead? It looks cleaner.", ru: "Можем использовать французский шов? Он выглядит аккуратнее." },
                { who: "B", en: "For light fabrics, yes. A French seam hides the raw edges completely, and it is sewn by hand or by machine.", ru: "Для лёгких тканей — да. Французский шов полностью скрывает срезы, и его шьют вручную или на машине." },
                { who: "A", en: "And what is used for the hem?", ru: "А что используется для низа?" },
                { who: "B", en: "The hem is finished with a rolled hem on this model. It is secured with a backstitch at the ends.", ru: "На этой модели низ обработан узкой подгибкой. Она закрепляется обратной строчкой по краям." }
              ],
              note: "Пассив + with: is finished with an overlock, is secured with a backstitch."
            },
            {
              title: "Контроль образца: шов стягивает",
              scene: "Технолог проверяет образец и объясняет, как исправить дефект.",
              lines: [
                { who: "A", en: "This seam is puckering. What is the problem?", ru: "Этот шов стягивает. В чём проблема?" },
                { who: "B", en: "The tension is too tight, and the fabric is very light.", ru: "Слишком сильное натяжение, а ткань очень лёгкая." },
                { who: "A", en: "How can it be fixed?", ru: "Как это исправить?" },
                { who: "B", en: "The upper tension should be reduced. Also, a smaller needle size is used for light fabrics.", ru: "Нужно уменьшить натяжение верхней нити. Кроме того, для лёгких тканей используется игла меньшего размера." },
                { who: "A", en: "Should we use a French seam instead?", ru: "Может, использовать французский шов?" },
                { who: "B", en: "Yes, for this silk, a French seam is better. It is pressed after each stitch, and the finish is much cleaner.", ru: "Да, для этого шёлка французский шов лучше. Его заутюживают после каждой строчки, и обработка получается намного аккуратнее." },
                { who: "A", en: "And the stitch line — should it be shorter?", ru: "А линия строчки — её сделать короче?" },
                { who: "B", en: "No, keep the stitch line, just adjust the tension and sew a sample first.", ru: "Нет, линию строчки оставьте, просто отрегулируйте натяжение и сначала сделайте образец." }
              ],
              note: "is puckering, is fixed, is used, is pressed — пассив в обсуждении дефектов."
            }
          ],
          listening: [
            {
              id: "wife-m4-w4-l1",
              title: "Описание обработки шва",
              note: "Слушайте и запишите, как обрабатывается шов и низ.",
              script: [
                { en: "The side seam is sewn with a straight stitch and pressed open.", ru: "Боковой шов стачивается прямой строчкой и разутюживается." },
                { en: "The raw edges are finished with an overlock stitch.", ru: "Необработанные срезы обрабатываются обмёточным швом." },
                { en: "The hem is finished with a rolled hem, which is ideal for light fabrics.", ru: "Низ обработан узкой подгибкой, которая идеальна для лёгких тканей." },
                { en: "The neckline is finished with bias binding and secured with a backstitch.", ru: "Горловина обработана косой бейкой и закреплена обратной строчкой." }
              ],
              qs: [
                { q: "How are the raw edges finished?", options: ["With bias binding", "With an overlock stitch", "With a rolled hem"], a: 1, explain: "The raw edges are finished with an overlock stitch." },
                { q: "What is used for the neckline?", options: ["Bias binding", "A rolled hem", "A French seam"], a: 0, explain: "The neckline is finished with bias binding." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The raw edges ___ finished with an overlock.", options: ["is", "are", "do"], a: 1, tag: "Пассив", explain: "edges → are finished." },
            { type: "gap", q: "The seam is ___ open with an iron. (разутюжить)", a: "pressed", tag: "Пассив", explain: "is pressed open — разутюживается." },
            { type: "choice", q: "The neckline is finished ___ a facing.", options: ["with", "by", "on"], a: 0, tag: "with/by", explain: "with a facing — с помощью обтачки." },
            { type: "gap", q: "This dress is sewn ___ hand. (предлог)", a: "by", tag: "with/by", explain: "by hand — вручную." },
            { type: "choice", q: "A ___ seam hides the raw edges and is ideal for light fabrics.", options: ["French", "backstitch", "top"], a: 0, tag: "Лексика", explain: "French seam — французский шов." },
            { type: "gap", q: "Secure the seam with a ___ . (закрепка, обратная строчка)", a: "backstitch", tag: "Лексика", explain: "backstitch — обратная строчка." },
            { type: "translate", q: "Срезы обрабатываются оверлоком.", a: "The raw edges are finished with an overlock.", accept: ["the raw edges are finished with an overlock", "the raw edges are finished with an overlock stitch"], tag: "Перевод", explain: "are finished with — обрабатываются чем-то." },
            { type: "choice", q: "Sew exactly along the ___ line.", options: ["stitch", "stitching", "stitched"], a: 0, tag: "Лексика", explain: "stitch line — линия строчки." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 4",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "A straight-stitch machine ___ for basic seams.", options: ["uses", "is used", "is using"], a: 1, tag: "Пассив", explain: "is used — Present Simple Passive." },
          { type: "gap", q: "The machines ___ (to check) every day.", a: "are checked", tag: "Пассив", explain: "machines → are checked." },
          { type: "choice", q: "A blind stitch machine is used ___ sewing invisible hems.", options: ["to", "for", "by"], a: 1, tag: "Пассив", explain: "is used for + V-ing." },
          { type: "gap", q: "The motor is controlled ___ a pedal. (предлог)", a: "by", tag: "Пассив", explain: "is controlled by a pedal." },
          { type: "gap", q: "Insert the bobbin into the bobbin ___ . (колпачок)", a: "case", tag: "Лексика", explain: "bobbin case — шпульный колпачок." },
          { type: "choice", q: "___ , test the stitch on a scrap of fabric.", options: ["First", "One", "Once"], a: 0, tag: "Последовательность", explain: "First — сначала." },
          { type: "choice", q: "After ___ the needle, sew a stitch sample.", options: ["change", "changing", "changed"], a: 1, tag: "before/after", explain: "After + V-ing: after changing." },
          { type: "gap", q: "___ starting, check the upper thread. (Перед тем как)", a: "before", tag: "before/after", explain: "Before starting." },
          { type: "choice", q: "Loose stitches mean the tension is too ___ .", options: ["high", "low", "tight"], a: 1, tag: "Лексика", explain: "Loose stitches → tension too low." },
          { type: "gap", q: "Clean the ___ from the bobbin area every day. (пух, ворс)", a: "lint", tag: "Лексика", explain: "lint — пух, ворс." },
          { type: "choice", q: "The cutter needs ___ before you use it.", options: ["sharpen", "sharpening", "sharpened"], a: 1, tag: "Конструкции", explain: "need + V-ing: needs sharpening." },
          { type: "gap", q: "The oil needs to be ___ every month. (менять)", a: "changed", tag: "Конструкции", explain: "needs to be changed." },
          { type: "choice", q: "The raw edges ___ finished with an overlock.", options: ["is", "are", "do"], a: 1, tag: "Пассив", explain: "edges → are finished." },
          { type: "gap", q: "This dress is sewn ___ hand. (предлог)", a: "by", tag: "with/by", explain: "by hand — вручную." },
          { type: "translate", q: "Срезы обрабатываются оверлоком.", a: "The raw edges are finished with an overlock.", accept: ["the raw edges are finished with an overlock", "the raw edges are finished with an overlock stitch"], tag: "Перевод", explain: "are finished with." }
        ]
      },
      tips: [
        "О каждой машине в цехе говорите одной фразой: It is used for ... / It is designed to ...",
        "Перед сменой ткани проговаривайте шаги настройки вслух: First ..., Then ..., After that ..., Finally ...",
        "Заведите привычку проверять машину по-английски: What needs cleaning? What needs to be oiled?"
      ]
    },
    {
      id: "m5",
      num: 5,
      title: "Месяц 5. От лекала до готового изделия",
      subtitle: "Мерки и выкройка, раскрой ткани, пошив и сборка, влажно-тепловая обработка и финиш",
      goal: "К концу месяца вы объясняете, как построить выкройку и раскроить ткань, планируете сборку изделия, обсуждаете сроки готовности образца и правила влажно-тепловой обработки.",
      weeks: [
        {
          id: "m5w1",
          num: 1,
          title: "Неделя 1. Снятие мерок и построение выкройки",
          focus: "Повелительное наклонение, мягкие инструкции, 14 слов о выкройке",
          plan: [
            { d: "Пн", t: "Словарь: мерки, лекала, бумага для выкроек", m: 20 },
            { d: "Вт", t: "Грамматика: повелительное наклонение, Let's / Make sure", m: 20 },
            { d: "Ср", t: "Диалог 1 «Снимаем мерки и строим выкройку»", m: 20 },
            { d: "Чт", t: "Аудирование: инструкция по построению выкройки", m: 15 },
            { d: "Пт", t: "Диалог 2 «Базовая выкройка юбки» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "pattern paper", ipa: "/ˈpætn ˌpeɪpə/", ru: "бумага для выкроек", ex: "Draw the pattern on pattern paper.", exRu: "Начертите выкройку на бумаге для выкроек.", tag: "выкройка" },
            { en: "grading", ipa: "/ˈɡreɪdɪŋ/", ru: "градация лекал (размножение по размерам)", ex: "Grading means making the same pattern in different sizes.", exRu: "Градация — это построение одной выкройки в разных размерах.", tag: "выкройка" },
            { en: "ease", ipa: "/iːz/", ru: "прибавка на свободу облегания", ex: "Don't forget to add ease for movement.", exRu: "Не забудьте добавить прибавку на движение.", tag: "выкройка" },
            { en: "grainline", ipa: "/ˈɡreɪnlaɪn/", ru: "направление долевой нити", ex: "Mark the grainline on the pattern.", exRu: "Обозначьте на выкройке направление долевой нити.", tag: "выкройка" },
            { en: "notch", ipa: "/nɒtʃ/", ru: "надсечка, метка", ex: "Cut small notches to match the pieces.", exRu: "Сделайте небольшие надсечки для совмещения деталей.", tag: "выкройка" },
            { en: "measurement chart", ipa: "/ˈmeʒəmənt tʃɑːt/", ru: "таблица мерок", ex: "Fill in the measurement chart.", exRu: "Заполните таблицу мерок.", tag: "выкройка" },
            { en: "tape measure", ipa: "/ˈteɪp ˌmeʒə/", ru: "сантиметровая лента", ex: "Keep the tape measure parallel to the floor.", exRu: "Держите сантиметровую ленту параллельно полу.", tag: "выкройка" },
            { en: "technical drawing", ipa: "/ˌteknɪkl ˈdrɔːɪŋ/", ru: "технический рисунок", ex: "A technical drawing shows all seams and details.", exRu: "Технический рисунок показывает все швы и детали.", tag: "выкройка" },
            { en: "base size", ipa: "/ˌbeɪs ˈsaɪz/", ru: "базовый размер", ex: "The pattern is first built in the base size.", exRu: "Выкройка сначала строится в базовом размере.", tag: "выкройка" },
            { en: "true", ipa: "/truː/", ru: "выверять, выравнивать линии", ex: "True the armhole line after drafting.", exRu: "Выверьте линию проймы после построения.", tag: "выкройка" },
            { en: "armhole", ipa: "/ˈɑːmhəʊl/", ru: "пройма", ex: "Measure the armhole on the pattern.", exRu: "Измерьте пройму на выкройке.", tag: "выкройка" },
            { en: "back length", ipa: "/ˈbæk leŋθ/", ru: "длина спинки", ex: "Measure the back length from the neck to the waist.", exRu: "Измерьте длину спинки от шеи до талии.", tag: "выкройка" },
            { en: "hip line", ipa: "/ˈhɪp laɪn/", ru: "линия бёдер", ex: "Draw the hip line twenty centimetres below the waist.", exRu: "Проведите линию бёдер на двадцать сантиметров ниже талии.", tag: "выкройка" },
            { en: "draft", ipa: "/drɑːft/", ru: "строить чертёж, чертить", ex: "Draft the back panel first.", exRu: "Сначала постройте чертёж заднего полотнища.", tag: "выкройка" }
          ],
          grammar: [
            {
              title: "Повелительное наклонение: пошаговые инструкции",
              text: "Take the measurements with a tape measure.\nAdd ease for movement.\nDraw the back panel first.\nMark the grainline and the notches.\nTrue the armhole line.\n\nОтрицание: Do not forget to add ease. / Don't cut the paper before checking the fit.\nВежливая просьба: Please fill in the measurement chart.",
              table: {
                head: ["Тип", "Форма", "Пример"],
                rows: [
                  ["Инструкция", "глагол в начале", "Draft the back panel first."],
                  ["Запрет", "Don't / Do not + глагол", "Don't forget to add ease."],
                  ["Вежливая просьба", "Please + глагол", "Please measure the back length."]
                ]
              },
              tip: "В инструкциях глагол стоит в начале фразы без подлежащего: Mark..., Draw..., Add..."
            },
            {
              title: "Мягкие инструкции: Let's..., Make sure..., We need to...",
              text: "Let's take the measurements first. — Давайте сначала снимем мерки.\nMake sure (that) the tape measure is parallel to the floor. — Убедитесь, что лента параллельна полу.\nWe need to add ease for movement. — Нам нужно добавить прибавку.\nDon't forget to mark the notches. — Не забудьте отметить надсечки.",
              table: {
                head: ["Фраза", "Значение", "Пример"],
                rows: [
                  ["Let's + глагол", "давайте", "Let's check the measurement chart."],
                  ["Make sure (that) + предложение", "убедитесь, что", "Make sure that the lines are true."],
                  ["need to + глагол", "нужно", "We need to add ease."],
                  ["Don't forget to + глагол", "не забудьте", "Don't forget to mark the grainline."]
                ]
              },
              tip: "Make sure (that) — очень вежливый способ дать инструкцию клиенту или коллеге."
            }
          ],
          dialogues: [
            {
              title: "Снимаем мерки и строим выкройку",
              scene: "Технолог объясняет помощнице, как снять мерки и построить основу платья.",
              lines: [
                { who: "A", en: "Let's start with the measurements. Take the tape measure and measure the back length.", ru: "Начнём с мерок. Возьмите сантиметровую ленту и измерьте длину спинки." },
                { who: "B", en: "From the neck to the waist?", ru: "От шеи до талии?" },
                { who: "A", en: "Yes. Keep the tape measure parallel to the spine. Make sure the client stands straight.", ru: "Да. Держите ленту параллельно позвоночнику. Убедитесь, что клиентка стоит прямо." },
                { who: "B", en: "The back length is forty-one centimetres. What's next?", ru: "Длина спинки — сорок один сантиметр. Что дальше?" },
                { who: "A", en: "Measure the armhole and fill in the measurement chart. Then draft the back panel on pattern paper.", ru: "Измерьте пройму и заполните таблицу мерок. Затем постройте заднее полотнище на бумаге для выкроек." },
                { who: "B", en: "Should I add ease?", ru: "Мне добавить прибавку?" },
                { who: "A", en: "Yes, don't forget to add ease for movement. Draw the hip line twenty centimetres below the waist.", ru: "Да, не забудьте добавить прибавку на движение. Проведите линию бёдер на двадцать сантиметров ниже талии." },
                { who: "B", en: "And the grainline?", ru: "А долевая нить?" },
                { who: "A", en: "Mark the grainline along the centre back. Finally, true the armhole line and cut the notches.", ru: "Обозначьте долевую нить по середине спинки. Наконец, выверьте линию проймы и сделайте надсечки." }
              ],
              note: "Инструкции для построения выкройки — это цепочка повелительных предложений: Take..., Keep..., Mark..., True..."
            },
            {
              title: "Базовая выкройка юбки",
              scene: "Преподаватель объясняет студентке, как строится базовая выкройка.",
              lines: [
                { who: "A", en: "How do I start the skirt pattern?", ru: "С чего начать выкройку юбки?" },
                { who: "B", en: "First, build the pattern in the base size. Draw a rectangle using the hip measurement.", ru: "Сначала постройте выкройку в базовом размере. Начертите прямоугольник по мерке обхвата бёдер." },
                { who: "A", en: "Where do I draw the hip line?", ru: "Где провести линию бёдер?" },
                { who: "B", en: "Draw the hip line twenty centimetres below the waist line. Then mark the darts.", ru: "Проведите линию бёдер на двадцать сантиметров ниже линии талии. Затем наметьте вытачки." },
                { who: "A", en: "Do I need to add ease?", ru: "Нужно добавить прибавку?" },
                { who: "B", en: "Yes, add a little ease at the hips. Make sure the side seams have the same length.", ru: "Да, добавьте немного прибавки по бёдрам. Убедитесь, что боковые швы одинаковой длины." },
                { who: "A", en: "And how do I get other sizes?", ru: "А как получить другие размеры?" },
                { who: "B", en: "By grading. You move the lines according to the size chart. Finally, true all the lines.", ru: "С помощью градации. Вы сдвигаете линии по размерной таблице. Наконец, выверьте все линии." },
                { who: "A", en: "Now I understand how the pattern is built.", ru: "Теперь я понимаю, как строится выкройка." }
              ],
              note: "By grading — герундий после предлога by (способ): «с помощью градации»."
            }
          ],
          listening: [
            {
              id: "wife-m5-w1-l1",
              title: "Инструкция по построению выкройки",
              note: "Слушайте и запишите последовательность шагов.",
              script: [
                { en: "First, take all the measurements and fill in the measurement chart.", ru: "Сначала снимите все мерки и заполните таблицу мерок." },
                { en: "Draft the back panel on pattern paper and add ease for movement.", ru: "Постройте заднее полотнище на бумаге для выкроек и добавьте прибавку на движение." },
                { en: "Mark the grainline, the notches and the hip line.", ru: "Обозначьте долевую нить, надсечки и линию бёдер." },
                { en: "Finally, true the armhole line and check all measurements again.", ru: "Наконец, выверьте линию проймы и ещё раз проверьте все мерки." }
              ],
              qs: [
                { q: "What is drafted first?", options: ["The back panel", "The sleeve", "The collar"], a: 0, explain: "Draft the back panel on pattern paper." },
                { q: "What should you do after drafting?", options: ["Cut the fabric immediately", "True the armhole line and check the measurements", "Grade the pattern to all sizes"], a: 1, explain: "true the armhole line and check all measurements again." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ the grainline on the pattern.", options: ["Mark", "Marks", "Marking"], a: 0, tag: "Повелительное", explain: "Инструкция → глагол в начале: Mark." },
            { type: "gap", q: "Don't ___ to add ease for movement. (забывайте)", a: "forget", tag: "Повелительное", explain: "Don't forget to..." },
            { type: "choice", q: "___ the lines after drafting the pattern.", options: ["True", "Trues", "Trued"], a: 0, tag: "Повелительное", explain: "true — выверять линии; повелительное наклонение." },
            { type: "gap", q: "Fill in the ___ chart with all your measurements. (мерок)", a: "measurement", tag: "Лексика", explain: "measurement chart — таблица мерок." },
            { type: "choice", q: "The pattern is first built in the ___ size.", options: ["base", "basic", "basis"], a: 0, tag: "Лексика", explain: "base size — базовый размер." },
            { type: "gap", q: "Grading means making the same pattern in different ___ . (размеры)", a: "sizes", tag: "Лексика", explain: "grading — градация по размерам." },
            { type: "translate", q: "Не забудьте добавить прибавку на свободу облегания.", a: "Don't forget to add ease for movement.", accept: ["do not forget to add ease for movement", "don't forget to add ease", "don't forget to add ease for freedom of movement"], tag: "Перевод", explain: "Don't forget to + глагол." },
            { type: "choice", q: "Measure the ___ on the pattern before cutting.", options: ["armhole", "arm", "hole"], a: 0, tag: "Лексика", explain: "armhole — пройма." }
          ]
        },
        {
          id: "m5w2",
          num: 2,
          title: "Неделя 2. Раскрой ткани",
          focus: "Слова-связки последовательности, цель и результат, 14 слов о раскрое",
          plan: [
            { d: "Пн", t: "Словарь: раскройный стол, раскладка, кромка, ворс", m: 20 },
            { d: "Вт", t: "Грамматика: First / Then / After that / Finally; to, so that", m: 20 },
            { d: "Ср", t: "Диалог 1 «Раскрой новой партии»", m: 20 },
            { d: "Чт", t: "Аудирование: инструкция по раскрою", m: 15 },
            { d: "Пт", t: "Диалог 2 «Экономим ткань» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "cutting table", ipa: "/ˈkʌtɪŋ ˌteɪbl/", ru: "раскройный стол", ex: "Lay the fabric flat on the cutting table.", exRu: "Разложите ткань ровно на раскройном столе.", tag: "раскрой" },
            { en: "layout", ipa: "/ˈleɪaʊt/", ru: "раскладка (лекал)", ex: "Plan the layout before cutting.", exRu: "Спланируйте раскладку перед раскроем.", tag: "раскрой" },
            { en: "nap", ipa: "/næp/", ru: "ворс; направление ворса", ex: "Cut all pieces in the same direction of the nap.", exRu: "Кроите все детали в одном направлении ворса.", tag: "раскрой" },
            { en: "selvedge", ipa: "/ˈselvɪdʒ/", ru: "кромка ткани", ex: "Align the selvedges before you pin the pattern.", exRu: "Выровняйте кромки, прежде чем приколоть выкройку.", tag: "раскрой" },
            { en: "fold", ipa: "/fəʊld/", ru: "сгиб; складывать", ex: "Place the pattern piece on the fold.", exRu: "Положите деталь выкройки на сгиб.", tag: "раскрой" },
            { en: "pin", ipa: "/pɪn/", ru: "булавка; прикалывать", ex: "Pin the pattern to the fabric.", exRu: "Приколите выкройку к ткани.", tag: "раскрой" },
            { en: "weights", ipa: "/weɪts/", ru: "грузики для раскроя", ex: "Pattern weights hold the paper in place.", exRu: "Грузики удерживают бумагу на месте.", tag: "раскрой" },
            { en: "tailor's chalk", ipa: "/ˌteɪləz ˈtʃɔːk/", ru: "портновский мел", ex: "Mark the notches with tailor's chalk.", exRu: "Отметьте надсечки портновским мелом.", tag: "раскрой" },
            { en: "rotary cutter", ipa: "/ˌrəʊtəri ˈkʌtə/", ru: "дисковый нож", ex: "A rotary cutter works well on several layers.", exRu: "Дисковый нож хорошо работает с несколькими слоями.", tag: "раскрой" },
            { en: "shears", ipa: "/ʃɪəz/", ru: "портновские ножницы", ex: "Use sharp shears for heavy fabrics.", exRu: "Для плотных тканей используйте острые ножницы.", tag: "раскрой" },
            { en: "waste", ipa: "/weɪst/", ru: "отходы, обрезки", ex: "Try to reduce fabric waste.", exRu: "Постарайтесь сократить отходы ткани.", tag: "раскрой" },
            { en: "lay", ipa: "/leɪ/", ru: "раскладывать, настилать", ex: "Lay the pattern pieces close together.", exRu: "Раскладывайте детали выкройки близко друг к другу.", tag: "раскрой" },
            { en: "direction", ipa: "/dəˈrekʃn/", ru: "направление", ex: "Follow the direction of the grainline.", exRu: "Следуйте направлению долевой нити.", tag: "раскрой" },
            { en: "even", ipa: "/ˈiːvn/", ru: "ровный", ex: "Keep the edges even when cutting.", exRu: "Следите, чтобы края при раскрое были ровными.", tag: "раскрой" }
          ],
          grammar: [
            {
              title: "Слова-связки последовательности",
              text: "First, lay the fabric flat on the cutting table.\nThen, place the pattern pieces following the grainline.\nNext, pin the pattern or use weights.\nAfter that, mark the notches with tailor's chalk.\nFinally, cut the pieces with sharp shears.",
              table: {
                head: ["Связка", "Значение", "Пример"],
                rows: [
                  ["First / First of all", "сначала", "First, check the selvedges."],
                  ["Then / Next", "затем, потом", "Then, pin the pattern."],
                  ["After that", "после этого", "After that, mark the notches."],
                  ["Meanwhile", "тем временем", "Meanwhile, heat the iron."],
                  ["Finally", "наконец", "Finally, cut the pieces."]
                ]
              },
              tip: "После First, Then, After that, Finally ставится запятая, если дальше идёт всё предложение."
            },
            {
              title: "Цель и результат: to, so that, for",
              text: "Use weights so that the pattern doesn't move. (чтобы)\nCut the notches to mark the matching points. (чтобы)\nUse tailor's chalk for marking the fabric. (для)\nLay the pieces close together to reduce waste. (чтобы)\n\nso that + подлежащее + глагол; to + глагол; for + V-ing или существительное.",
              table: {
                head: ["Конструкция", "Что после неё", "Пример"],
                rows: [
                  ["to + глагол", "начальная форма", "Pin the pattern to hold it in place."],
                  ["so that + предложение", "подлежащее + глагол", "Use weights so that the paper doesn't move."],
                  ["for + V-ing / существительное", "герундий или сущ.", "Shears are used for cutting fabric."]
                ]
              },
              tip: "so that часто сопровождается can / can't / will / won't: so that the pattern won't move."
            }
          ],
          dialogues: [
            {
              title: "Раскрой новой партии",
              scene: "Мастер объясняет закройщице, как раскроить партию юбок.",
              lines: [
                { who: "A", en: "First, lay the fabric flat on the cutting table. Align the selvedges.", ru: "Сначала разложите ткань ровно на раскройном столе. Выровняйте кромки." },
                { who: "B", en: "Done. How should I place the pattern?", ru: "Готово. Как мне разложить выкройку?" },
                { who: "A", en: "Then, plan the layout. Cut all pieces in the same direction of the nap.", ru: "Затем спланируйте раскладку. Кроите все детали в одном направлении ворса." },
                { who: "B", en: "Should I pin the pattern or use weights?", ru: "Приколоть выкройку или использовать грузики?" },
                { who: "A", en: "Use weights for the paper pattern. If you pin, pin inside the seam allowance.", ru: "Используйте грузики для бумажной выкройки. Если прикалываете — только внутри припуска на шов." },
                { who: "B", en: "And how do I mark the notches?", ru: "А как отметить надсечки?" },
                { who: "A", en: "After that, mark the notches with tailor's chalk. Finally, cut the pieces with sharp shears.", ru: "После этого отметьте надсечки портновским мелом. Наконец, выкроите детали острыми ножницами." },
                { who: "B", en: "Can I use a rotary cutter?", ru: "Можно использовать дисковый нож?" },
                { who: "A", en: "Yes, for light fabrics. It works well on several layers.", ru: "Да, для лёгких тканей. Он хорошо работает с несколькими слоями." }
              ],
              note: "Раскрой — это цепочка First → Then → After that → Finally."
            },
            {
              title: "Экономим ткань",
              scene: "Технолог и закройщик обсуждают, как уменьшить отходы.",
              lines: [
                { who: "A", en: "This layout uses too much fabric. Can we reduce the waste?", ru: "При такой раскладке расходуется слишком много ткани. Можем сократить отходы?" },
                { who: "B", en: "Yes. Lay the pattern pieces closer together and turn the small pieces around.", ru: "Да. Разложите детали выкройки плотнее и разверните мелкие детали." },
                { who: "A", en: "Should the pieces stay in one direction?", ru: "Детали должны лежать в одном направлении?" },
                { who: "B", en: "Only for fabrics with nap. For plain cotton, you can turn them if the grainline stays correct.", ru: "Только для тканей с ворсом. Для обычного хлопка их можно повернуть, если направление долевой сохраняется." },
                { who: "A", en: "Why do we use pattern weights here?", ru: "Зачем здесь использовать грузики для выкройки?" },
                { who: "B", en: "So that the paper doesn't move while you cut with the rotary cutter.", ru: "Чтобы бумага не сдвигалась, пока вы режете дисковым ножом." },
                { who: "A", en: "And how do we make the edges even?", ru: "А как сделать края ровными?" },
                { who: "B", en: "Cut slowly along the pattern edge and keep the shears vertical. Check that the edges are even at the end.", ru: "Режьте медленно по краю выкройки и держите ножницы вертикально. В конце проверьте, что края ровные." }
              ],
              note: "so that the paper doesn't move — цель; to reduce waste — цель с инфинитивом."
            }
          ],
          listening: [
            {
              id: "wife-m5-w2-l1",
              title: "Инструкция по раскрою",
              note: "Слушайте и запишите порядок действий и направление ворса.",
              script: [
                { en: "First, lay the fabric on the cutting table and align the selvedges.", ru: "Сначала разложите ткань на раскройном столе и выровняйте кромки." },
                { en: "Then, place the pattern pieces so that the grainline follows the fabric direction.", ru: "Затем разложите детали выкройки так, чтобы долевая нить шла по направлению ткани." },
                { en: "For velvet, cut all the pieces in the same direction of the nap.", ru: "Для бархата кроите все детали в одном направлении ворса." },
                { en: "Finally, mark the notches with tailor's chalk and cut with sharp shears.", ru: "Наконец, отметьте надсечки портновским мелом и выкроите острыми ножницами." }
              ],
              qs: [
                { q: "What should be aligned first?", options: ["The notches", "The selvedges", "The weights"], a: 1, explain: "align the selvedges." },
                { q: "How should velvet be cut?", options: ["In the same direction of the nap", "In any direction", "With a rotary cutter only"], a: 0, explain: "cut all the pieces in the same direction of the nap." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ , lay the fabric flat on the cutting table.", options: ["First", "One", "Once"], a: 0, tag: "Последовательность", explain: "First — сначала." },
            { type: "gap", q: "___ that, pin the pattern to the fabric. (После)", a: "after", tag: "Последовательность", explain: "After that — после этого." },
            { type: "choice", q: "Cut all pieces in the same direction of the ___ .", options: ["nap", "naps", "napping"], a: 0, tag: "Лексика", explain: "direction of the nap — направление ворса." },
            { type: "gap", q: "Align the ___ before you pin the pattern. (кромки ткани)", a: "selvedges", accept: ["selvedge", "selvedges"], tag: "Лексика", explain: "selvedges — кромки ткани." },
            { type: "choice", q: "Place the pattern piece ___ the fold.", options: ["on", "in", "at"], a: 0, tag: "Лексика", explain: "on the fold — на сгиб." },
            { type: "gap", q: "Mark the notches with tailor's ___ . (мел)", a: "chalk", tag: "Лексика", explain: "tailor's chalk — портновский мел." },
            { type: "translate", q: "Используйте грузики, чтобы лекала не сдвигались.", a: "Use weights so that the pattern doesn't move.", accept: ["use weights so the pattern doesn't move", "use weights so that the patterns don't move", "use pattern weights so that the pattern doesn't move"], tag: "Перевод", explain: "so that + предложение." },
            { type: "choice", q: "Finally, check that the cut edges are ___ .", options: ["even", "evenly", "evenness"], a: 0, tag: "Лексика", explain: "even — ровный." }
          ]
        },
        {
          id: "m5w3",
          num: 3,
          title: "Неделя 3. Пошив и сборка изделия",
          focus: "Present Continuous для будущих договорённостей, 14 слов о сборке",
          plan: [
            { d: "Пн", t: "Словарь: детали изделия и операции сборки", m: 20 },
            { d: "Вт", t: "Грамматика: Present Continuous for future, be going to, Present Simple", m: 20 },
            { d: "Ср", t: "Диалог 1 «Планируем сборку образцов»", m: 20 },
            { d: "Чт", t: "Аудирование: план работы на неделю", m: 15 },
            { d: "Пт", t: "Диалог 2 «Созвон с заказчиком о сроках» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "assembly", ipa: "/əˈsembli/", ru: "сборка", ex: "Assembly starts after cutting.", exRu: "Сборка начинается после раскроя.", tag: "сборка" },
            { en: "assemble", ipa: "/əˈsembl/", ru: "собирать", ex: "The bodice is assembled first.", exRu: "Сначала собирается лиф.", tag: "сборка" },
            { en: "bodice", ipa: "/ˈbɒdɪs/", ru: "лиф (платья)", ex: "Sew the darts on the bodice.", exRu: "Стачайте вытачки на лифе.", tag: "сборка" },
            { en: "skirt", ipa: "/skɜːt/", ru: "юбка", ex: "Attach the skirt to the bodice.", exRu: "Притачайте юбку к лифу.", tag: "сборка" },
            { en: "shoulder seam", ipa: "/ˈʃəʊldə siːm/", ru: "плечевой шов", ex: "Sew the shoulder seams first.", exRu: "Сначала стачайте плечевые швы.", tag: "сборка" },
            { en: "side seam", ipa: "/ˈsaɪd siːm/", ru: "боковой шов", ex: "The side seams are sewn after the shoulder seams.", exRu: "Боковые швы стачиваются после плечевых.", tag: "сборка" },
            { en: "attach", ipa: "/əˈtætʃ/", ru: "притачивать, прикреплять", ex: "Attach the collar to the neckline.", exRu: "Притачайте воротник к горловине.", tag: "сборка" },
            { en: "gather", ipa: "/ˈɡæðə/", ru: "собирать в сборку", ex: "Gather the sleeve cap before setting it in.", exRu: "Соберите окат рукава в сборку перед втачиванием.", tag: "сборка" },
            { en: "baste", ipa: "/beɪst/", ru: "сметать, намётывать", ex: "Baste the zip before sewing it.", exRu: "Сметайте молнию перед тем, как её притачать.", tag: "сборка" },
            { en: "zip", ipa: "/zɪp/", ru: "застёжка-молния", ex: "Insert the zip into the back seam.", exRu: "Втачайте молнию в средний шов спинки.", tag: "сборка" },
            { en: "button", ipa: "/ˈbʌtn/", ru: "пуговица", ex: "Sew the buttons along the front.", exRu: "Пришейте пуговицы по борту.", tag: "сборка" },
            { en: "right side", ipa: "/ˌraɪt ˈsaɪd/", ru: "лицевая сторона", ex: "Place the pieces right side to right side.", exRu: "Сложите детали лицевой стороной к лицевой.", tag: "сборка" },
            { en: "waist seam", ipa: "/ˈweɪst siːm/", ru: "шов по линии талии", ex: "The waist seam joins the bodice and the skirt.", exRu: "Шов по талии соединяет лиф и юбку.", tag: "сборка" },
            { en: "try on", ipa: "/ˌtraɪ ˈɒn/", ru: "примерять", ex: "We are trying on the sample tomorrow.", exRu: "Завтра мы примеряем образец.", tag: "сборка" }
          ],
          grammar: [
            {
              title: "Present Continuous для будущих договорённостей",
              text: "We are cutting the first batch tomorrow.\nShe is trying on the sample on Friday at ten.\nWhat are you doing next week? — I'm assembling the bodices.\n\nThe fitting is taking place on Monday.\n\nИспользуем для конкретных планов на ближайшее будущее: tomorrow, next week, on Friday, at ten.",
              table: {
                head: ["Форма", "Когда используем", "Пример"],
                rows: [
                  ["Present Continuous", "договорённость на конкретное время", "We are cutting the batch on Monday."],
                  ["be going to", "намерение, план", "We are going to open a new line."],
                  ["Present Simple", "расписание, график", "The lesson starts at nine."]
                ]
              },
              tip: "В разговоре о планах почти всегда есть слово-подсказка: tomorrow, on Friday, next week, at five."
            },
            {
              title: "Вопросы и ответы о планах",
              text: "What are you doing tomorrow? — I'm sewing the samples.\nWhen are you finishing the bodice? — On Wednesday.\nAre you trying on the dress today? — Yes, I am. / No, I'm not.\nWho is cutting the fabric? — Sergey is.\n\nКраткие ответы: Yes, I am. / No, she isn't.",
              tip: "Сравните: What do you do every day? (привычка) — What are you doing tomorrow? (план)."
            }
          ],
          dialogues: [
            {
              title: "Планируем сборку образцов",
              scene: "Технолог и швея распределяют работу на неделю.",
              lines: [
                { who: "A", en: "What are you doing tomorrow morning?", ru: "Что вы делаете завтра утром?" },
                { who: "B", en: "I'm assembling the first bodice and sewing the shoulder seams.", ru: "Я собираю первый лиф и стачиваю плечевые швы." },
                { who: "A", en: "Good. When are you attaching the skirt?", ru: "Хорошо. Когда вы будете притачивать юбку?" },
                { who: "B", en: "On Wednesday. I'm basting the zip into the back seam on Tuesday afternoon.", ru: "В среду. Во вторник днём я намётываю молнию в средний шов спинки." },
                { who: "A", en: "And the buttons?", ru: "А пуговицы?" },
                { who: "B", en: "I'm sewing them on Thursday. Are we trying on the sample on Friday?", ru: "Я пришью их в четверг. Мы примеряем образец в пятницу?" },
                { who: "A", en: "Yes, we are. The designer is coming at two o'clock.", ru: "Да. Дизайнер приедет в два часа." },
                { who: "B", en: "Then I'll finish the hem on Thursday evening.", ru: "Тогда я закончу низ в четверг вечером." }
              ],
              note: "Договорённости на конкретные дни и время — Present Continuous: are doing, am assembling, is coming."
            },
            {
              title: "Созвон с заказчиком о сроках",
              scene: "Заказчик звонит и спрашивает, когда будет готов образец.",
              lines: [
                { who: "A", en: "Hello. I'm calling about our sample. When is it going to be ready?", ru: "Здравствуйте. Я звоню по поводу нашего образца. Когда он будет готов?" },
                { who: "B", en: "Good afternoon. We are finishing the assembly this week.", ru: "Добрый день. Мы заканчиваем сборку на этой неделе." },
                { who: "A", en: "When exactly are you trying it on?", ru: "Когда именно вы будете его примерять?" },
                { who: "B", en: "We are holding the first fitting on Friday at two o'clock.", ru: "Мы проводим первую примерку в пятницу в два часа." },
                { who: "A", en: "And when are you sending it to us?", ru: "А когда вы отправите его нам?" },
                { who: "B", en: "We are dispatching the sample on Monday morning by courier.", ru: "Мы отправляем образец в понедельник утром курьером." },
                { who: "A", en: "Perfect. Are you making any changes after the fitting?", ru: "Отлично. Вы будете вносить изменения после примерки?" },
                { who: "B", en: "Yes, we are making small alterations on Monday if needed, and then we are sending it.", ru: "Да, при необходимости мы внесём небольшие правки в понедельник, а затем отправим." },
                { who: "A", en: "Thank you. I'll wait for the photos.", ru: "Спасибо. Буду ждать фотографий." }
              ],
              note: "Present Continuous идеален для согласования сроков: are holding, are dispatching, are sending."
            }
          ],
          listening: [
            {
              id: "wife-m5-w3-l1",
              title: "План работы на неделю",
              note: "Слушайте и запишите, что и когда будет сделано.",
              script: [
                { en: "On Monday we are cutting the blue fabric for the new collection.", ru: "В понедельник мы кроим синюю ткань для новой коллекции." },
                { en: "On Tuesday and Wednesday we are assembling the bodices and attaching the skirts.", ru: "Во вторник и среду мы собираем лифы и притачиваем юбки." },
                { en: "The first fitting is taking place on Thursday at four.", ru: "Первая примерка проходит в четверг в четыре часа." },
                { en: "On Friday we are sewing the buttons and finishing the samples.", ru: "В пятницу мы пришиваем пуговицы и заканчиваем образцы." }
              ],
              qs: [
                { q: "What are they doing on Monday?", options: ["Cutting the blue fabric", "Sewing the buttons", "Holding the first fitting"], a: 0, explain: "On Monday we are cutting the blue fabric." },
                { q: "When is the first fitting?", options: ["On Wednesday", "On Thursday at four", "On Friday morning"], a: 1, explain: "The first fitting is taking place on Thursday at four." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "We ___ the bodice tomorrow morning.", options: ["are assembling", "assemble", "assembled"], a: 0, tag: "Future", explain: "Договорённость на завтра → Present Continuous: are assembling." },
            { type: "gap", q: "The fitting ___ (to take) place on Friday at ten. (запланирована)", a: "is taking", tag: "Future", explain: "is taking place — запланирована." },
            { type: "choice", q: "What ___ you doing next week?", options: ["are", "do", "will"], a: 0, tag: "Future", explain: "What are you doing...? — вопрос о планах." },
            { type: "gap", q: "She ___ (to sew) the samples on Monday. (запланировано)", a: "is sewing", tag: "Future", explain: "is sewing — договорённость." },
            { type: "choice", q: "Don't call me at five — I ___ the zip then.", options: ["am inserting", "insert", "inserted"], a: 0, tag: "Future", explain: "Действие в конкретный момент в будущем → Present Continuous." },
            { type: "gap", q: "Baste the zip before you ___ (to sew) it. (Present Simple)", a: "sew", tag: "Future", explain: "После before — Present Simple: before you sew." },
            { type: "translate", q: "Завтра мы собираем лиф.", a: "We are assembling the bodice tomorrow.", accept: ["tomorrow we are assembling the bodice", "we're assembling the bodice tomorrow", "we are assembling the bodice tomorrow"], tag: "Перевод", explain: "Present Continuous + tomorrow." },
            { type: "choice", q: "Place the pieces with the right sides ___ .", options: ["together", "each other", "both"], a: 0, tag: "Лексика", explain: "right sides together — лицевыми сторонами внутрь." }
          ]
        },
        {
          id: "m5w4",
          num: 4,
          title: "Неделя 4. Влажно-тепловая обработка и финиш",
          focus: "Пассив с by, by + V-ing, лексика ВТО, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: утюжка, проутюжильник, финиш, внешний вид", m: 20 },
            { d: "Вт", t: "Грамматика: пассив с by, by + V-ing", m: 20 },
            { d: "Ср", t: "Диалог 1 «Правила ВТО»", m: 20 },
            { d: "Чт", t: "Аудирование: правила влажно-тепловой обработки", m: 15 },
            { d: "Пт", t: "Диалог 2 «Финальный контроль перед упаковкой» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 5", m: 30 }
          ],
          vocab: [
            { en: "pressing", ipa: "/ˈpresɪŋ/", ru: "утюжка, влажно-тепловая обработка", ex: "Pressing is done after every sewing step.", exRu: "Утюжку делают после каждого этапа пошива.", tag: "ВТО" },
            { en: "pressing cloth", ipa: "/ˈpresɪŋ klɒθ/", ru: "проутюжильник", ex: "Use a pressing cloth to protect delicate fabrics.", exRu: "Используйте проутюжильник, чтобы защитить деликатные ткани.", tag: "ВТО" },
            { en: "seam roll", ipa: "/ˈsiːm rəʊl/", ru: "валик для утюжки швов", ex: "A seam roll helps press curved seams.", exRu: "Валик помогает отутюжить изогнутые швы.", tag: "ВТО" },
            { en: "sleeve board", ipa: "/ˈsliːv bɔːd/", ru: "рукавная доска (колодка)", ex: "Press the sleeve on a sleeve board.", exRu: "Утюжьте рукав на рукавной доске.", tag: "ВТО" },
            { en: "finish", ipa: "/ˈfɪnɪʃ/", ru: "отделка, финиш; отделывать", ex: "The finish gives the garment a professional look.", exRu: "Отделка придаёт изделию профессиональный вид.", tag: "ВТО" },
            { en: "hang", ipa: "/hæŋ/", ru: "вешать", ex: "Hang the garment for 24 hours before hemming.", exRu: "Повесьте изделие на 24 часа перед подшиванием низа.", tag: "ВТО" },
            { en: "crease", ipa: "/kriːs/", ru: "залом; заутюживать", ex: "Avoid creases on the right side.", exRu: "Избегайте заломов на лицевой стороне.", tag: "ВТО" },
            { en: "shine", ipa: "/ʃaɪn/", ru: "лоск (от переглаживания)", ex: "A pressing cloth prevents shine.", exRu: "Проутюжильник предотвращает появление лоска.", tag: "ВТО" },
            { en: "damp", ipa: "/dæmp/", ru: "влажный", ex: "Press wool through a damp cloth.", exRu: "Утюжьте шерсть через влажную ткань.", tag: "ВТО" },
            { en: "final inspection", ipa: "/ˌfaɪnl ɪnˈspekʃn/", ru: "финальный контроль", ex: "Every garment goes through a final inspection.", exRu: "Каждое изделие проходит финальный контроль.", tag: "ВТО" },
            { en: "thread trimming", ipa: "/ˈθred ˌtrɪmɪŋ/", ru: "обрезка ниток", ex: "Thread trimming is the last step before packing.", exRu: "Обрезка ниток — последний шаг перед упаковкой.", tag: "ВТО" },
            { en: "cool", ipa: "/kuːl/", ru: "охлаждать(ся)", ex: "Let the garment cool before moving it.", exRu: "Дайте изделию остыть, прежде чем перемещать его.", tag: "ВТО" },
            { en: "press", ipa: "/pres/", ru: "гладить, прессовать (утюгом)", ex: "Press each seam after sewing.", exRu: "Приутюживайте каждый шов после стачивания.", tag: "ВТО" },
            { en: "appearance", ipa: "/əˈpɪərəns/", ru: "внешний вид", ex: "Pressing improves the appearance of the garment.", exRu: "Утюжка улучшает внешний вид изделия.", tag: "ВТО" }
          ],
          grammar: [
            {
              title: "Пассив с by: кем или чем выполняется действие",
              text: "The seams are pressed by the seamstress after each step.\nThe garment is pressed by a steam press.\nThe finishing is done by hand.\nThe sample was made by our technologist.\n\nThe final inspection is carried out by the quality controller.",
              table: {
                head: ["Актив", "Пассив с by"],
                rows: [
                  ["The seamstress presses the seams.", "The seams are pressed by the seamstress."],
                  ["We carry out the final inspection.", "The final inspection is carried out by us."],
                  ["A steam press finishes the coat.", "The coat is finished by a steam press."]
                ]
              },
              tip: "by + исполнитель (by the seamstress) или инструмент (by a steam press); with + материал или инструмент (with a damp cloth)."
            },
            {
              title: "by + V-ing: как достигается результат",
              text: "Shine is prevented by using a pressing cloth.\nCreases are removed by steaming the garment.\nThe edges are finished by overlocking them.\nThe quality is improved by pressing every seam.\n\nКонструкция «by + V-ing» отвечает на вопрос «каким образом?».",
              table: {
                head: ["Результат", "Способ (by + V-ing)"],
                rows: [
                  ["Shine is prevented", "by using a pressing cloth."],
                  ["Curved seams are pressed easily", "by using a seam roll."],
                  ["The sample looks professional", "by trimming all loose threads."]
                ]
              },
              tip: "by + V-ing — «путём, с помощью чего-то»: by steaming, by pressing, by using."
            }
          ],
          dialogues: [
            {
              title: "Правила влажно-тепловой обработки",
              scene: "Технолог объясняет швее правила утюжки для новой коллекции.",
              lines: [
                { who: "A", en: "What are the pressing rules for this collection?", ru: "Какие правила утюжки для этой коллекции?" },
                { who: "B", en: "Every seam is pressed after sewing. The seams are pressed open by the seamstress, and the finishing is done by hand.", ru: "Каждый шов приутюживается после стачивания. Швы разутюживаются швеёй, а финишная обработка делается вручную." },
                { who: "A", en: "And how do we avoid shine on the wool coats?", ru: "А как избежать лоска на шерстяных пальто?" },
                { who: "B", en: "Shine is prevented by using a pressing cloth. Wool is pressed through a damp cloth.", ru: "Лоск предотвращается с помощью проутюжильника. Шерсть утюжат через влажную ткань." },
                { who: "A", en: "What about sleeves and curved seams?", ru: "А рукава и изогнутые швы?" },
                { who: "B", en: "Sleeves are pressed on a sleeve board, and curved seams are pressed on a seam roll.", ru: "Рукава утюжат на рукавной доске, а изогнутые швы — на валике." },
                { who: "A", en: "Should the garment be hung after pressing?", ru: "Изделие нужно вешать после утюжки?" },
                { who: "B", en: "Yes. Hang it for twenty-four hours before hemming, and let it cool before moving it.", ru: "Да. Повесьте его на двадцать четыре часа перед подшиванием низа и дайте остыть, прежде чем перемещать." }
              ],
              note: "Пассив с by: is pressed by the seamstress, is done by hand; by + V-ing: by using a pressing cloth."
            },
            {
              title: "Финальный контроль перед упаковкой",
              scene: "Вы и контролёр качества проверяете готовые платья.",
              lines: [
                { who: "A", en: "Is this batch ready for packing?", ru: "Эта партия готова к упаковке?" },
                { who: "B", en: "Not yet. The final inspection is carried out before packing.", ru: "Ещё нет. Финальный контроль проводится перед упаковкой." },
                { who: "A", en: "What exactly is checked?", ru: "Что именно проверяется?" },
                { who: "B", en: "The seams, the buttons and the hem. Loose threads are removed by thread trimming.", ru: "Швы, пуговицы и низ. Лишние нитки удаляются при обрезке." },
                { who: "A", en: "This dress has a small crease on the sleeve.", ru: "На этом платье небольшой залом на рукаве." },
                { who: "B", en: "Then it's steamed again. Creases are removed by steaming the garment.", ru: "Тогда его ещё раз отпаривают. Заломы устраняются отпариванием." },
                { who: "A", en: "And how is the appearance of the whole batch checked?", ru: "А как проверяется внешний вид всей партии?" },
                { who: "B", en: "Every fifth garment is inspected by the quality controller. The rest is checked by the team leader.", ru: "Каждое пятое изделие осматривает контролёр качества. Остальные проверяет бригадир." }
              ],
              note: "is carried out by, is inspected by, is checked by — пассив с исполнителем."
            }
          ],
          listening: [
            {
              id: "wife-m5-w4-l1",
              title: "Правила влажно-тепловой обработки",
              note: "Слушайте и запишите, как утюжат шерсть и как предотвратить лоск.",
              script: [
                { en: "Every seam is pressed by the seamstress after sewing.", ru: "Каждый шов приутюживается швеёй после стачивания." },
                { en: "Shine on wool is prevented by using a pressing cloth.", ru: "Лоск на шерсти предотвращается с помощью проутюжильника." },
                { en: "Sleeves are pressed on a sleeve board, and curved seams are pressed on a seam roll.", ru: "Рукава утюжат на рукавной доске, а изогнутые швы — на валике." },
                { en: "The final inspection is carried out by the quality controller before packing.", ru: "Финальный контроль проводится контролёром качества перед упаковкой." }
              ],
              qs: [
                { q: "How is shine on wool prevented?", options: ["By steaming the garment", "By using a pressing cloth", "By hanging the coat"], a: 1, explain: "prevented by using a pressing cloth." },
                { q: "Who carries out the final inspection?", options: ["The seamstress", "The quality controller", "The client"], a: 1, explain: "carried out by the quality controller." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The seams ___ pressed by the seamstress after each step.", options: ["is", "are", "do"], a: 1, tag: "Пассив", explain: "seams → are pressed." },
            { type: "gap", q: "The final inspection ___ (to do) by the quality controller. (выполняется)", a: "is done", tag: "Пассив", explain: "is done by — выполняется кем-то." },
            { type: "choice", q: "Wool is pressed ___ a damp cloth.", options: ["with", "by", "of"], a: 0, tag: "with/by", explain: "with a damp cloth — с помощью влажной ткани." },
            { type: "gap", q: "Shine is prevented by ___ (to use) a pressing cloth.", a: "using", tag: "Герундий", explain: "by + V-ing: by using." },
            { type: "choice", q: "The finish gives the garment a professional ___ .", options: ["look", "looking", "looked"], a: 0, tag: "Лексика", explain: "a professional look — профессиональный вид." },
            { type: "gap", q: "Sleeves are pressed on a ___ board. (рукавная)", a: "sleeve", tag: "Лексика", explain: "sleeve board — рукавная доска." },
            { type: "translate", q: "Образец был сшит нашей швеёй.", a: "The sample was sewn by our seamstress.", accept: ["the sample was sewn by our seamstress", "the sample was made by our seamstress"], tag: "Перевод", explain: "was sewn by — был сшит кем-то." },
            { type: "choice", q: "Let the garment ___ before you move it.", options: ["cool", "cooling", "cooled"], a: 0, tag: "Лексика", explain: "let + глагол: let it cool." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 5",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "___ the grainline on the pattern.", options: ["Mark", "Marks", "Marking"], a: 0, tag: "Повелительное", explain: "Инструкция → Mark." },
          { type: "gap", q: "Don't ___ to add ease for movement. (забывайте)", a: "forget", tag: "Повелительное", explain: "Don't forget to..." },
          { type: "gap", q: "Fill in the ___ chart with all your measurements. (мерок)", a: "measurement", tag: "Лексика", explain: "measurement chart." },
          { type: "translate", q: "Не забудьте добавить прибавку на свободу облегания.", a: "Don't forget to add ease for movement.", accept: ["do not forget to add ease for movement", "don't forget to add ease", "don't forget to add ease for freedom of movement"], tag: "Перевод", explain: "Don't forget to + глагол." },
          { type: "choice", q: "___ , lay the fabric flat on the cutting table.", options: ["First", "One", "Once"], a: 0, tag: "Последовательность", explain: "First — сначала." },
          { type: "gap", q: "___ that, pin the pattern to the fabric. (После)", a: "after", tag: "Последовательность", explain: "After that." },
          { type: "gap", q: "Align the ___ before you pin the pattern. (кромки ткани)", a: "selvedges", accept: ["selvedge", "selvedges"], tag: "Лексика", explain: "selvedges." },
          { type: "choice", q: "Cut all pieces in the same direction of the ___ .", options: ["nap", "naps", "napping"], a: 0, tag: "Лексика", explain: "direction of the nap." },
          { type: "choice", q: "We ___ the bodice tomorrow morning.", options: ["are assembling", "assemble", "assembled"], a: 0, tag: "Future", explain: "Договорённость → Present Continuous." },
          { type: "gap", q: "The fitting ___ (to take) place on Friday at ten. (запланирована)", a: "is taking", tag: "Future", explain: "is taking place." },
          { type: "choice", q: "What ___ you doing next week?", options: ["are", "do", "will"], a: 0, tag: "Future", explain: "What are you doing...?" },
          { type: "choice", q: "The seams ___ pressed by the seamstress after each step.", options: ["is", "are", "do"], a: 1, tag: "Пассив", explain: "seams → are pressed." },
          { type: "gap", q: "Shine is prevented by ___ (to use) a pressing cloth.", a: "using", tag: "Герундий", explain: "by + V-ing." },
          { type: "choice", q: "Wool is pressed ___ a damp cloth.", options: ["with", "by", "of"], a: 0, tag: "with/by", explain: "with a damp cloth." },
          { type: "translate", q: "Образец был сшит нашей швеёй.", a: "The sample was sewn by our seamstress.", accept: ["the sample was sewn by our seamstress", "the sample was made by our seamstress"], tag: "Перевод", explain: "was sewn by." }
        ]
      },
      tips: [
        "Проговаривайте каждый шаг построения выкройки и раскроя в повелительном наклонении: Take..., Add..., Mark..., Cut...",
        "Планируя работу, говорите в Present Continuous: On Monday we are cutting..., On Friday we are trying on...",
        "О правилах утюжки рассказывайте в пассиве: The seams are pressed..., Shine is prevented by using..."
      ]
    },
    {
      id: "m6",
      num: 6,
      title: "Месяц 6. Дизайн одежды: коллекция и тренды",
      subtitle: "Силуэты и детали, принты и цвета, фурнитура, сезонность коллекции, презентация эскизов",
      goal: "К концу месяца вы описываете силуэт и детали модели, обсуждаете принты, цвета и фурнитуру, планируете показ и выход коллекции по графику и уверенно презентуете эскизы.",
      weeks: [
        {
          id: "m6w1",
          num: 1,
          title: "Неделя 1. Силуэты, пропорции, детали",
          focus: "Describing: look / seem / appear, порядок прилагательных, 14 слов о дизайне",
          plan: [
            { d: "Пн", t: "Словарь: силуэты, детали, пропорции", m: 20 },
            { d: "Вт", t: "Грамматика: look / seem / appear, look like, порядок прилагательных", m: 20 },
            { d: "Ср", t: "Диалог 1 «Обсуждаем силуэты новой коллекции»", m: 20 },
            { d: "Чт", t: "Аудирование: описание моделей коллекции", m: 15 },
            { d: "Пт", t: "Диалог 2 «Описание модели для технического рисунка» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "proportion", ipa: "/prəˈpɔːʃn/", ru: "пропорция", ex: "The proportions of the jacket are well balanced.", exRu: "Пропорции жакета хорошо сбалансированы.", tag: "дизайн" },
            { en: "A-line", ipa: "/ˈeɪ laɪn/", ru: "силуэт А (трапеция)", ex: "An A-line skirt is flattering for many figures.", exRu: "Юбка-трапеция идёт многим фигурам.", tag: "силуэты" },
            { en: "oversized", ipa: "/ˌəʊvəˈsaɪzd/", ru: "оверсайз, свободный", ex: "Oversized coats are very trendy this season.", exRu: "Пальто оверсайз очень популярны в этом сезоне.", tag: "силуэты" },
            { en: "column", ipa: "/ˈkɒləm/", ru: "силуэт «колонна», прямой", ex: "The column silhouette is simple and elegant.", exRu: "Силуэт «колонна» простой и элегантный.", tag: "силуэты" },
            { en: "flared", ipa: "/fleəd/", ru: "расклешённый", ex: "Flared trousers are back in fashion.", exRu: "Расклешённые брюки снова в моде.", tag: "силуэты" },
            { en: "wrap", ipa: "/ræp/", ru: "запах (на одежде)", ex: "A wrap dress is comfortable and easy to wear.", exRu: "Платье с запахом удобно и легко носится.", tag: "силуэты" },
            { en: "peplum", ipa: "/ˈpepləm/", ru: "баска", ex: "A peplum highlights the waist.", exRu: "Баска подчёркивает талию.", tag: "детали" },
            { en: "asymmetric", ipa: "/ˌeɪsɪˈmetrɪk/", ru: "асимметричный", ex: "The dress has an asymmetric hem.", exRu: "У платья асимметричный низ.", tag: "детали" },
            { en: "cropped", ipa: "/krɒpt/", ru: "укороченный", ex: "Cropped jackets are popular in spring.", exRu: "Укороченные жакеты популярны весной.", tag: "детали" },
            { en: "high-waisted", ipa: "/ˌhaɪ ˈweɪstɪd/", ru: "с завышенной талией", ex: "High-waisted jeans suit many body types.", exRu: "Джинсы с завышенной талией идут многим.", tag: "детали" },
            { en: "lapel", ipa: "/ləˈpel/", ru: "лацкан", ex: "Wide lapels give the jacket a retro look.", exRu: "Широкие лацканы придают жакету ретро-вид.", tag: "детали" },
            { en: "volume", ipa: "/ˈvɒljuːm/", ru: "объём", ex: "The sleeves add volume to the shoulders.", exRu: "Рукава добавляют объём плечам.", tag: "дизайн" },
            { en: "balance", ipa: "/ˈbæləns/", ru: "баланс, равновесие", ex: "The designer achieved a perfect balance between volume and fit.", exRu: "Дизайнер добился идеального баланса между объёмом и посадкой.", tag: "дизайн" },
            { en: "detail", ipa: "/ˈdiːteɪl/", ru: "деталь", ex: "Pay attention to small details like buttons and stitching.", exRu: "Обратите внимание на мелкие детали: пуговицы, строчку.", tag: "дизайн" }
          ],
          grammar: [
            {
              title: "Описание: look / seem / appear",
              text: "look / seem / appear + прилагательное — выглядеть, казаться:\nThe dress looks elegant. The silhouette seems simple. The collection appears modern.\n\nlook like + существительное — выглядеть как:\nIt looks like a classic suit.\n\nlook + прилагательное + on — идти кому-то:\nThis colour looks great on you.",
              table: {
                head: ["Конструкция", "Пример", "Перевод"],
                rows: [
                  ["look / seem / appear + adj", "The jacket looks modern.", "выглядит современным"],
                  ["look like + noun", "It looks like a classic coat.", "выглядит как классическое пальто"],
                  ["look + adj + on somebody", "This shade looks lovely on you.", "этот оттенок вам идёт"]
                ]
              },
              tip: "seem и appear звучат мягче и объективнее, чем look: The design seems simple, but it is very complex."
            },
            {
              title: "Порядок прилагательных при описании модели",
              text: "Мнение → размер → форма → возраст → цвет → происхождение → материал → назначение.\n\na beautiful long fitted silk dress (красивое длинное приталенное шёлковое платье)\na stunning knee-length vintage black wool coat\n\nНа практике редко используют больше трёх прилагательных подряд.",
              table: {
                head: ["Прилагательное", "Категория", "Пример"],
                rows: [
                  ["beautiful", "мнение", "a beautiful dress"],
                  ["long", "размер", "a long dress"],
                  ["fitted", "форма", "a fitted dress"],
                  ["black", "цвет", "a black dress"],
                  ["silk", "материал", "a silk dress"]
                ]
              },
              tip: "Материал всегда стоит ближе всего к существительному: a silk dress, a wool coat."
            }
          ],
          dialogues: [
            {
              title: "Обсуждаем силуэты новой коллекции",
              scene: "Дизайнер и технолог обсуждают, какие силуэты войдут в коллекцию.",
              lines: [
                { who: "A", en: "What silhouettes are we using in the new collection?", ru: "Какие силуэты мы используем в новой коллекции?" },
                { who: "B", en: "I see three main shapes: an A-line skirt, an oversized coat and a column dress.", ru: "Я вижу три основные формы: юбка-трапеция, пальто оверсайз и платье-колонна." },
                { who: "A", en: "How does the oversized coat look with a flared skirt?", ru: "Как пальто оверсайз смотрится с расклешённой юбкой?" },
                { who: "B", en: "It looks very modern, but the proportions must be right. A cropped coat looks better with volume below.", ru: "Это выглядит очень современно, но пропорции должны быть точными. Укороченное пальто лучше смотрится с объёмом снизу." },
                { who: "A", en: "Good point. And what about the column dress?", ru: "Хорошее замечание. А что с платьем-колонной?" },
                { who: "B", en: "The column dress seems simple, but it is elegant. We can add an asymmetric hem or a wrap detail.", ru: "Платье-колонна кажется простым, но оно элегантное. Мы можем добавить асимметричный низ или деталь с запахом." },
                { who: "A", en: "I like the idea with the wrap detail. And a peplum on the jackets?", ru: "Мне нравится идея с запахом. А баска на жакетах?" },
                { who: "B", en: "Yes, a small peplum highlights the waist and creates a perfect balance.", ru: "Да, небольшая баска подчёркивает талию и создаёт идеальный баланс." }
              ],
              note: "Описывая модель, используйте look / seem + прилагательное: It looks modern. It seems simple."
            },
            {
              title: "Описание модели для технического рисунка",
              scene: "Дизайнер диктует помощнику описание жакета для технического рисунка.",
              lines: [
                { who: "A", en: "How would you describe the jacket for the technical drawing?", ru: "Как бы вы описали жакет для технического рисунка?" },
                { who: "B", en: "It is a cropped fitted jacket with wide lapels and a high-waisted belt.", ru: "Это укороченный приталенный жакет с широкими лацканами и поясом на завышенной талии." },
                { who: "A", en: "Are the shoulders strong?", ru: "Плечи выражены?" },
                { who: "B", en: "Yes, the sleeves add a little volume to the shoulders, and the back looks very clean.", ru: "Да, рукава добавляют немного объёма плечам, а спинка выглядит очень чисто." },
                { who: "A", en: "What about the fabric?", ru: "А ткань?" },
                { who: "B", en: "It is a long black wool coat fabric, so the jacket looks expensive and elegant.", ru: "Это длинноволокнистая чёрная шерстяная ткань для пальто, поэтому жакет выглядит дорого и элегантно." },
                { who: "A", en: "Any details on the pockets?", ru: "Какие-то детали на карманах?" },
                { who: "B", en: "Small buttons on the cuffs and a contrast stitch — these details make the design unique.", ru: "Маленькие пуговицы на манжетах и контрастная строчка — эти детали делают дизайн уникальным." }
              ],
              note: "Порядок прилагательных: a cropped fitted jacket (форма → посадка), a long black wool fabric (размер → цвет → материал)."
            }
          ],
          listening: [
            {
              id: "wife-m6-w1-l1",
              title: "Описание моделей коллекции",
              note: "Слушайте и запишите, какие силуэты и детали упоминаются.",
              script: [
                { en: "The first look is an oversized coat with wide lapels and dropped shoulders.", ru: "Первый образ — пальто оверсайз с широкими лацканами и спущенными плечами." },
                { en: "The second look is an A-line dress with a fitted bodice and a flared skirt.", ru: "Второй образ — платье-трапеция с приталенным лифом и расклешённой юбкой." },
                { en: "The third look is a column dress with an asymmetric hem and a wrap detail.", ru: "Третий образ — платье-колонна с асимметричным низом и деталью с запахом." },
                { en: "All the jackets in the collection are cropped and high-waisted, which makes the figure look taller.", ru: "Все жакеты в коллекции укороченные и с завышенной талией, что делает фигуру выше." }
              ],
              qs: [
                { q: "What does the first look include?", options: ["An oversized coat with wide lapels", "A column dress", "A cropped jacket"], a: 0, explain: "an oversized coat with wide lapels." },
                { q: "Which dress has an asymmetric hem?", options: ["The A-line dress", "The column dress", "The wrap dress"], a: 1, explain: "a column dress with an asymmetric hem." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The dress ___ elegant and modern.", options: ["looks", "look", "looking"], a: 0, tag: "Описание", explain: "The dress looks elegant — выглядит элегантным." },
            { type: "gap", q: "The silhouette ___ (to seem) simple at first. (кажется)", a: "seems", tag: "Описание", explain: "seem + прилагательное: seems simple." },
            { type: "choice", q: "It looks ___ a classic suit.", options: ["like", "as", "of"], a: 0, tag: "Описание", explain: "look like + существительное." },
            { type: "gap", q: "A dress with an extra flounce at the waist is called a ___ dress. (с баской)", a: "peplum", tag: "Лексика", explain: "peplum — баска." },
            { type: "choice", q: "Flared trousers are back ___ fashion.", options: ["in", "on", "to"], a: 0, tag: "Лексика", explain: "back in fashion — снова в моде." },
            { type: "gap", q: "An ___ hem is longer on one side. (асимметричный)", a: "asymmetric", tag: "Лексика", explain: "asymmetric — асимметричный." },
            { type: "translate", q: "Этот жакет выглядит современно и элегантно.", a: "This jacket looks modern and elegant.", accept: ["this jacket looks modern and elegant", "this blazer looks modern and elegant"], tag: "Перевод", explain: "look + прилагательное." },
            { type: "choice", q: "The designer achieved a perfect ___ between volume and fit.", options: ["balance", "balanced", "balancing"], a: 0, tag: "Лексика", explain: "balance — баланс." }
          ]
        },
        {
          id: "m6w2",
          num: 2,
          title: "Неделя 2. Принты, цвета, фурнитура",
          focus: "Сравнительная и превосходная степень, усилители сравнения, 14 слов о принтах и фурнитуре",
          plan: [
            { d: "Пн", t: "Словарь: принты, оттенки, фурнитура", m: 20 },
            { d: "Вт", t: "Грамматика: comparatives / superlatives, усилители, similar to", m: 20 },
            { d: "Ср", t: "Диалог 1 «Выбираем принт и цвет для коллекции»", m: 20 },
            { d: "Чт", t: "Аудирование: тренды сезона", m: 15 },
            { d: "Пт", t: "Диалог 2 «Фурнитура и аксессуары» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "print", ipa: "/prɪnt/", ru: "принт, печать; печатать", ex: "A floral print is perfect for summer dresses.", exRu: "Цветочный принт идеален для летних платьев.", tag: "принты" },
            { en: "striped", ipa: "/ˈstraɪpt/", ru: "полосатый", ex: "A striped shirt is a timeless classic.", exRu: "Полосатая рубашка — вечная классика.", tag: "принты" },
            { en: "floral", ipa: "/ˈflɔːrəl/", ru: "цветочный", ex: "Floral prints are the most popular this season.", exRu: "Цветочные принты в этом сезоне популярнее всего.", tag: "принты" },
            { en: "paisley", ipa: "/ˈpeɪzli/", ru: "узор «пейсли»", ex: "Paisley patterns never go out of style.", exRu: "Узор «пейсли» никогда не выходит из моды.", tag: "принты" },
            { en: "check", ipa: "/tʃek/", ru: "клетка (узор)", ex: "A check pattern looks great on coats.", exRu: "Клетка отлично смотрится на пальто.", tag: "принты" },
            { en: "polka dot", ipa: "/ˈpɒlkə dɒt/", ru: "горошек (узор)", ex: "Polka dot dresses are fun and feminine.", exRu: "Платья в горошек — весёлые и женственные.", tag: "принты" },
            { en: "shade", ipa: "/ʃeɪd/", ru: "оттенок", ex: "Soft pastel shades are trendy this spring.", exRu: "Мягкие пастельные оттенки в моде этой весной.", tag: "цвета" },
            { en: "pastel", ipa: "/ˈpæstl/", ru: "пастельный", ex: "Pastel colours create a gentle look.", exRu: "Пастельные цвета создают нежный образ.", tag: "цвета" },
            { en: "neutral", ipa: "/ˈnjuːtrəl/", ru: "нейтральный", ex: "Neutral tones are easy to combine.", exRu: "Нейтральные тона легко сочетать.", tag: "цвета" },
            { en: "monochrome", ipa: "/ˈmɒnəkrəʊm/", ru: "монохромный", ex: "A monochrome look is always elegant.", exRu: "Монохромный образ всегда элегантен.", tag: "цвета" },
            { en: "accessory", ipa: "/əkˈsesəri/", ru: "аксессуар", ex: "Pick accessories that match the shoes.", exRu: "Подбирайте аксессуары в тон обуви.", tag: "фурнитура" },
            { en: "hardware", ipa: "/ˈhɑːdweə/", ru: "фурнитура (металлическая)", ex: "Gold hardware makes the bag look luxurious.", exRu: "Золотая фурнитура придаёт сумке роскошный вид.", tag: "фурнитура" },
            { en: "buckle", ipa: "/ˈbʌkl/", ru: "пряжка", ex: "A large buckle is the main detail of the belt.", exRu: "Крупная пряжка — главная деталь ремня.", tag: "фурнитура" },
            { en: "embroidery", ipa: "/ɪmˈbrɔɪdəri/", ru: "вышивка", ex: "Embroidery adds a unique touch to the design.", exRu: "Вышивка придаёт дизайну особую изюминку.", tag: "фурнитура" }
          ],
          grammar: [
            {
              title: "Сравнительная и превосходная степень",
              text: "Короткие: bright → brighter → the brightest; soft → softer → the softest.\nДлинные: elegant → more elegant → the most elegant; popular → more popular → the most popular.\nИсключения: good → better → the best; bad → worse → the worst; far → further → the furthest.\n\nBright colours are more eye-catching than neutral ones.\nFloral prints are the most popular this season.\nSilk is as luxurious as velvet.",
              table: {
                head: ["Прилагательное", "Сравнительная", "Превосходная"],
                rows: [
                  ["soft", "softer", "the softest"],
                  ["eye-catching", "more eye-catching", "the most eye-catching"],
                  ["good", "better", "the best"],
                  ["bad", "worse", "the worst"]
                ]
              },
              tip: "the most popular, но the softest. Не говорите the most softest."
            },
            {
              title: "Усилители сравнения и similar to",
              text: "much / far / a lot + сравнительная степень: This design is far more original than the previous one.\nslightly / a bit + сравнительная степень: Pastel shades are a bit softer than bright ones.\nby far the best — безусловно лучший: It is by far the best colour for this dress.\none of the most ... — один из самых: It is one of the most original prints in the collection.\n\nsimilar to / the same as / different from: This print is similar to the one we used last year.",
              table: {
                head: ["Конструкция", "Пример"],
                rows: [
                  ["far / much + comparative", "This jacket is far more elegant than that one."],
                  ["a bit / slightly + comparative", "This shade is slightly darker."],
                  ["by far the best", "Silk is by far the best choice for an evening dress."],
                  ["similar to / different from", "This print is different from the classic floral."]
                ]
              },
              tip: "В описании коллекции чередуйте сравнения: This shade is softer than..., It is by far the most versatile print..."
            }
          ],
          dialogues: [
            {
              title: "Выбираем принт и цвет для коллекции",
              scene: "Дизайнер и арт-директор обсуждают принты и цветовую палитру.",
              lines: [
                { who: "A", en: "Which prints are we using for the spring collection?", ru: "Какие принты мы используем для весенней коллекции?" },
                { who: "B", en: "I think floral is the most popular choice, but it is not very original.", ru: "Я думаю, цветочный принт — самый популярный выбор, но он не очень оригинальный." },
                { who: "A", en: "What about paisley or polka dots?", ru: "А «пейсли» или горошек?" },
                { who: "B", en: "Paisley is far more original than floral. And polka dots are a bit more playful than stripes.", ru: "«Пейсли» гораздо оригинальнее цветочного. А горошек немного игривее полоски." },
                { who: "A", en: "Let's use paisley on the blouses and checks on the coats. What about colours?", ru: "Используем «пейсли» на блузах и клетку на пальто. А что с цветами?" },
                { who: "B", en: "Pastel shades are softer than bright ones, and they are by far the best for spring.", ru: "Пастельные оттенки мягче ярких, и для весны они безусловно лучшие." },
                { who: "A", en: "Should we add a neutral base?", ru: "Добавим нейтральную базу?" },
                { who: "B", en: "Yes, neutral tones are easier to combine. And a monochrome look with a check coat will be one of the most elegant in the collection.", ru: "Да, нейтральные тона легче сочетать. А монохромный образ с клетчатым пальто станет одним из самых элегантных в коллекции." }
              ],
              note: "Сравнения в действии: the most popular, far more original, a bit more playful, softer than, by far the best."
            },
            {
              title: "Фурнитура и аксессуары",
              scene: "Дизайнер и технолог подбирают фурнитуру к моделям.",
              lines: [
                { who: "A", en: "What hardware do you suggest for this coat?", ru: "Какую фурнитуру вы предложите для этого пальто?" },
                { who: "B", en: "Large gold buttons and a big buckle on the belt. Gold hardware makes the coat look more luxurious.", ru: "Крупные золотые пуговицы и большая пряжка на поясе. Золотая фурнитура делает пальто более роскошным." },
                { who: "A", en: "Is that too much for a daytime coat?", ru: "Это не слишком для дневного пальто?" },
                { who: "B", en: "Maybe slightly. Silver hardware is more subtle than gold.", ru: "Пожалуй, немного. Серебристая фурнитура сдержаннее золотой." },
                { who: "A", en: "Then let's use silver. And what about the blouses?", ru: "Тогда используем серебристую. А что с блузами?" },
                { who: "B", en: "The blouses are simple, so embroidery on the collar will add a unique touch.", ru: "Блузы простые, поэтому вышивка на воротнике придаст особую изюминку." },
                { who: "A", en: "Good idea. Which accessories should we show them with?", ru: "Хорошая идея. С какими аксессуарами их показывать?" },
                { who: "B", en: "Thin belts with small buckles and neutral bags. The accessories should be simpler than the clothes, not more eye-catching.", ru: "Тонкие ремни с маленькими пряжками и нейтральные сумки. Аксессуары должны быть проще одежды, а не ярче её." }
              ],
              note: "subtle — сдержанный; more subtle than, slightly, more luxurious — сравнения в живом разговоре."
            }
          ],
          listening: [
            {
              id: "wife-m6-w2-l1",
              title: "Тренды сезона",
              note: "Слушайте и запишите, какие принты и цвета в моде.",
              script: [
                { en: "This season, floral prints are more popular than geometric patterns.", ru: "В этом сезоне цветочные принты популярнее геометрических узоров." },
                { en: "Pastel shades are softer than bright colours and are by far the best choice for spring dresses.", ru: "Пастельные оттенки мягче ярких цветов и безусловно лучший выбор для весенних платьев." },
                { en: "Oversized silhouettes are back, and neutral tones are easier to combine than ever.", ru: "Силуэты оверсайз вернулись, а нейтральные тона сочетать проще, чем когда-либо." },
                { en: "Gold and silver hardware are both trendy, but silver looks more subtle on daytime clothes.", ru: "И золотая, и серебристая фурнитура в моде, но серебристая смотрится сдержаннее на дневной одежде." }
              ],
              qs: [
                { q: "Which prints are more popular this season?", options: ["Geometric patterns", "Floral prints", "Polka dots"], a: 1, explain: "floral prints are more popular than geometric patterns." },
                { q: "Why is silver hardware better for daytime clothes?", options: ["It is cheaper", "It looks more subtle", "It is more eye-catching"], a: 1, explain: "silver looks more subtle on daytime clothes." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "Bright colours are ___ eye-catching than neutral ones.", options: ["more", "most", "much"], a: 0, tag: "Сравнения", explain: "more eye-catching than — длинное прилагательное." },
            { type: "gap", q: "Floral prints are the ___ (popular) this season.", a: "most popular", tag: "Сравнения", explain: "the most popular — превосходная степень." },
            { type: "choice", q: "This shade is slightly ___ than that one.", options: ["dark", "darker", "darkest"], a: 1, tag: "Сравнения", explain: "slightly + сравнительная степень: darker." },
            { type: "gap", q: "It is by ___ the best colour for this dress. (усилитель)", a: "far", tag: "Сравнения", explain: "by far the best — безусловно лучший." },
            { type: "choice", q: "This print is similar ___ the one we used last year.", options: ["to", "as", "with"], a: 0, tag: "Сравнения", explain: "similar to." },
            { type: "gap", q: "A ___ dot dress is fun and feminine. (горошек)", a: "polka", tag: "Лексика", explain: "polka dot — горошек." },
            { type: "translate", q: "Золотая фурнитура делает сумку роскошной.", a: "Gold hardware makes the bag look luxurious.", accept: ["gold hardware makes the bag look luxurious", "the gold hardware makes the bag look luxurious"], tag: "Перевод", explain: "make something look + прилагательное." },
            { type: "choice", q: "Embroidery adds a unique ___ to the design.", options: ["touch", "touching", "touched"], a: 0, tag: "Лексика", explain: "add a unique touch — придавать особую изюминку." }
          ]
        },
        {
          id: "m6w3",
          num: 3,
          title: "Неделя 3. Коллекция и сезонность",
          focus: "Present Simple для расписаний и графиков, 14 слов о показе и коллекции",
          plan: [
            { d: "Пн", t: "Словарь: показ, подиум, байеры, лукбук", m: 20 },
            { d: "Вт", t: "Грамматика: Present Simple для расписаний, фразы is scheduled for / is due on", m: 20 },
            { d: "Ср", t: "Диалог 1 «Планируем показ коллекции»", m: 20 },
            { d: "Чт", t: "Аудирование: анонс показа", m: 15 },
            { d: "Пт", t: "Диалог 2 «Разговор с байером о сроках» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "collection", ipa: "/kəˈlekʃn/", ru: "коллекция", ex: "The spring collection includes thirty looks.", exRu: "Весенняя коллекция включает тридцать образов.", tag: "коллекция" },
            { en: "look", ipa: "/lʊk/", ru: "образ, комплект", ex: "The show opens with a white look.", exRu: "Показ открывается белым образом.", tag: "коллекция" },
            { en: "runway", ipa: "/ˈrʌnweɪ/", ru: "подиум", ex: "Models walk down the runway in the new collection.", exRu: "Модели выходят на подиум в новой коллекции.", tag: "коллекция" },
            { en: "fashion show", ipa: "/ˈfæʃn ʃəʊ/", ru: "показ мод", ex: "The fashion show starts at seven.", exRu: "Показ мод начинается в семь.", tag: "коллекция" },
            { en: "lookbook", ipa: "/ˈlʊkbʊk/", ru: "лукбук", ex: "We are preparing the lookbook for buyers.", exRu: "Мы готовим лукбук для байеров.", tag: "коллекция" },
            { en: "buyers", ipa: "/ˈbaɪəz/", ru: "байеры, закупщики", ex: "Buyers place orders after the show.", exRu: "Байеры размещают заказы после показа.", tag: "коллекция" },
            { en: "showroom", ipa: "/ˈʃəʊruːm/", ru: "шоурум", ex: "The samples are displayed in our showroom.", exRu: "Образцы выставлены в нашем шоуруме.", tag: "коллекция" },
            { en: "launch", ipa: "/lɔːntʃ/", ru: "запуск; запускать", ex: "The launch of the collection is planned for March.", exRu: "Запуск коллекции запланирован на март.", tag: "коллекция" },
            { en: "trend", ipa: "/trend/", ru: "тренд, тенденция", ex: "This silhouette follows the latest trend.", exRu: "Этот силуэт следует последнему тренду.", tag: "коллекция" },
            { en: "forecast", ipa: "/ˈfɔːkɑːst/", ru: "прогноз", ex: "The colour forecast for next season is already out.", exRu: "Прогноз цветов на следующий сезон уже вышел.", tag: "коллекция" },
            { en: "timeline", ipa: "/ˈtaɪmlaɪn/", ru: "график, сроки", ex: "The collection timeline is very tight.", exRu: "График работы над коллекцией очень плотный.", tag: "коллекция" },
            { en: "presentation", ipa: "/ˌpreznˈteɪʃn/", ru: "презентация", ex: "The presentation to buyers takes place on Thursday.", exRu: "Презентация для байеров проходит в четверг.", tag: "коллекция" },
            { en: "photo shoot", ipa: "/ˈfəʊtəʊ ʃuːt/", ru: "фотосессия", ex: "The photo shoot is scheduled for next Tuesday.", exRu: "Фотосессия назначена на следующий вторник.", tag: "коллекция" },
            { en: "release", ipa: "/rɪˈliːs/", ru: "выпуск, релиз", ex: "The release of the lookbook is set for Monday.", exRu: "Выпуск лукбука назначен на понедельник.", tag: "коллекция" }
          ],
          grammar: [
            {
              title: "Present Simple для расписаний, графиков и сезонов",
              text: "The fashion show starts at seven.\nThe presentation takes place on Thursday.\nThe photo shoot is on Tuesday.\nThe new season begins in September.\nThe deadline for samples is Friday.\n\nThe show opens at 7 p.m. and runs for forty minutes.",
              table: {
                head: ["Ситуация", "Время", "Пример"],
                rows: [
                  ["Расписание показа", "Present Simple", "The show starts at seven."],
                  ["График презентаций", "Present Simple", "The presentation takes place on Thursday."],
                  ["Сезонность", "Present Simple", "The new season begins in September."]
                ]
              },
              tip: "По расписанию — всегда Present Simple: starts, begins, takes place, opens. Не «is starting at seven», если речь о графике."
            },
            {
              title: "План, договорённость и расписание: в чём разница",
              text: "Расписание (Present Simple): The fashion show starts at seven.\nДоговорённость (Present Continuous): We are showing the collection to buyers on Thursday.\nНамерение (be going to): We are going to release the lookbook in May.\n\nПолезные фразы: is scheduled for, is set for, takes place on, is due on (по графику), is planned for.",
              table: {
                head: ["Форма", "Что выражает", "Пример"],
                rows: [
                  ["Present Simple", "расписание, график", "The show starts at seven."],
                  ["Present Continuous", "договорённость", "We are meeting the buyers on Thursday."],
                  ["be going to", "намерение", "We are going to launch the line in March."],
                  ["is scheduled for / is set for", "назначено на", "The photo shoot is scheduled for Tuesday."]
                ]
              },
              tip: "Сравните: The show starts at seven (так в программе) — We are starting the fitting at seven (мы договорились)."
            }
          ],
          dialogues: [
            {
              title: "Планируем показ коллекции",
              scene: "Дизайнер и продюсер показа обсуждают график.",
              lines: [
                { who: "A", en: "Let's check the timeline for the show. When does the fashion show start?", ru: "Давайте сверим график показа. Когда начинается показ мод?" },
                { who: "B", en: "According to the programme, it starts at seven and runs for forty minutes.", ru: "Согласно программе, он начинается в семь и длится сорок минут." },
                { who: "A", en: "And when is the presentation for buyers?", ru: "А когда презентация для байеров?" },
                { who: "B", en: "The presentation takes place on Thursday in our showroom. The lookbook is due on Wednesday.", ru: "Презентация проходит в четверг в нашем шоуруме. Лукбук должен быть готов в среду." },
                { who: "A", en: "Is the photo shoot scheduled yet?", ru: "Фотосессия уже назначена?" },
                { who: "B", en: "Yes, the photo shoot is set for next Tuesday. The release of the lookbook is planned for Monday.", ru: "Да, фотосессия назначена на следующий вторник. Выпуск лукбука запланирован на понедельник." },
                { who: "A", en: "When does the new season begin?", ru: "Когда начинается новый сезон?" },
                { who: "B", en: "The new season begins in September, so buyers place orders right after the show.", ru: "Новый сезон начинается в сентябре, поэтому байеры размещают заказы сразу после показа." },
                { who: "A", en: "Good. The timeline is tight, but we are on schedule.", ru: "Хорошо. График плотный, но мы идём по плану." }
              ],
              note: "Расписание — Present Simple: starts, runs, takes place, begins. Договорённости — Present Continuous: We are meeting..."
            },
            {
              title: "Разговор с байером о сроках",
              scene: "Байер спрашивает, когда можно увидеть коллекцию и получить образцы.",
              lines: [
                { who: "A", en: "I'd like to see the new collection. When is your showroom open for buyers?", ru: "Я хотела бы увидеть новую коллекцию. Когда ваш шоурум открыт для байеров?" },
                { who: "B", en: "The showroom opens on Thursday at ten, right after the presentation.", ru: "Шоурум открывается в четверг в десять, сразу после презентации." },
                { who: "A", en: "When does the fashion show start?", ru: "Когда начинается показ мод?" },
                { who: "B", en: "The show starts at seven in the evening. The doors open at six thirty.", ru: "Показ начинается в семь вечера. Двери открываются в шесть тридцать." },
                { who: "A", en: "And when can we get the samples for our store?", ru: "А когда мы сможем получить образцы для нашего магазина?" },
                { who: "B", en: "We are sending the first samples to buyers on Friday. The launch of the collection is planned for March.", ru: "Первые образцы мы отправляем байерам в пятницу. Запуск коллекции запланирован на март." },
                { who: "A", en: "Perfect. I'm going to place an order for twenty looks right after the show.", ru: "Отлично. Я собираюсь оформить заказ на двадцать образов сразу после показа." },
                { who: "B", en: "Great. The lookbook with all prices is due on Wednesday, so you will have it before the show.", ru: "Замечательно. Лукбук со всеми ценами должен быть готов в среду, так что он будет у вас до показа." }
              ],
              note: "Вопросы о расписании: When does the show start? When is the showroom open? When does the season begin?"
            }
          ],
          listening: [
            {
              id: "wife-m6-w3-l1",
              title: "Анонс показа",
              note: "Слушайте и запишите время и даты событий.",
              script: [
                { en: "The fashion show starts at seven in the evening and lasts forty minutes.", ru: "Показ мод начинается в семь вечера и длится сорок минут." },
                { en: "The showroom opens for buyers on Thursday at ten.", ru: "Шоурум открывается для байеров в четверг в десять." },
                { en: "The lookbook is released on Monday, and the presentation takes place on Thursday.", ru: "Лукбук выходит в понедельник, а презентация проходит в четверг." },
                { en: "The new season begins in September, and buyers place their orders after the show.", ru: "Новый сезон начинается в сентябре, и байеры размещают заказы после показа." }
              ],
              qs: [
                { q: "When does the fashion show start?", options: ["At six thirty", "At seven in the evening", "At ten in the morning"], a: 1, explain: "starts at seven in the evening." },
                { q: "When does the showroom open for buyers?", options: ["On Thursday at ten", "On Monday", "In September"], a: 0, explain: "The showroom opens for buyers on Thursday at ten." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "According to the programme, the fashion show ___ at seven.", options: ["starts", "starting", "start"], a: 0, tag: "Расписание", explain: "Расписание → Present Simple: starts." },
            { type: "gap", q: "The presentation ___ (to take) place on Thursday. (по расписанию)", a: "takes", tag: "Расписание", explain: "takes place — проходит (по расписанию)." },
            { type: "choice", q: "The samples are ___ on Friday. (по графику)", options: ["due", "due to", "duly"], a: 0, tag: "Лексика", explain: "be due on — быть по графику." },
            { type: "gap", q: "The release of the lookbook ___ (to be) set for Monday.", a: "is", tag: "Расписание", explain: "is set for — назначен на." },
            { type: "choice", q: "Buyers place orders right after the ___ .", options: ["show", "showing", "shown"], a: 0, tag: "Лексика", explain: "after the show — после показа." },
            { type: "gap", q: "The models walk down the ___ in the new collection. (подиум)", a: "runway", tag: "Лексика", explain: "runway — подиум." },
            { type: "translate", q: "Показ мод начинается в семь часов.", a: "The fashion show starts at seven o'clock.", accept: ["the fashion show starts at seven oclock", "the fashion show starts at 7 o'clock", "the fashion show starts at seven"], tag: "Перевод", explain: "starts at seven — расписание." },
            { type: "choice", q: "The colour ___ for next season is already out.", options: ["forecast", "forecasting", "forecasted"], a: 0, tag: "Лексика", explain: "colour forecast — прогноз цветов." }
          ]
        },
        {
          id: "m6w4",
          num: 4,
          title: "Неделя 4. Презентация эскизов",
          focus: "Linking words, фразы для презентации, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: мудборд, концепция, палитра, целевая аудитория", m: 20 },
            { d: "Вт", t: "Грамматика: связки (firstly, however, in addition, in conclusion), фразы презентации", m: 20 },
            { d: "Ср", t: "Диалог 1 «Презентация эскизов арт-директору»", m: 20 },
            { d: "Чт", t: "Аудирование: презентация коллекции", m: 15 },
            { d: "Пт", t: "Диалог 2 «Презентация коллекции байерам» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 6", m: 30 }
          ],
          vocab: [
            { en: "mood board", ipa: "/ˈmuːd bɔːd/", ru: "мудборд, доска настроения", ex: "Our mood board shows the colours and textures of the collection.", exRu: "Наш мудборд показывает цвета и фактуры коллекции.", tag: "презентация" },
            { en: "concept", ipa: "/ˈkɒnsept/", ru: "концепция", ex: "The concept of the collection is urban romance.", exRu: "Концепция коллекции — «городской романтизм».", tag: "презентация" },
            { en: "inspiration", ipa: "/ˌɪnspəˈreɪʃn/", ru: "вдохновение", ex: "Nature is my main inspiration.", exRu: "Природа — моё главное вдохновение.", tag: "презентация" },
            { en: "theme", ipa: "/θiːm/", ru: "тема", ex: "The theme of the new collection is the sea.", exRu: "Тема новой коллекции — море.", tag: "презентация" },
            { en: "fabric swatch", ipa: "/ˈfæbrɪk swɒtʃ/", ru: "образец ткани", ex: "Attach fabric swatches to the mood board.", exRu: "Прикрепите образцы ткани к мудборду.", tag: "презентация" },
            { en: "target audience", ipa: "/ˌtɑːɡɪt ˈɔːdiəns/", ru: "целевая аудитория", ex: "Our target audience is women aged twenty-five to forty.", exRu: "Наша целевая аудитория — женщины от двадцати пяти до сорока лет.", tag: "презентация" },
            { en: "highlight", ipa: "/ˈhaɪlaɪt/", ru: "выделить, подчеркнуть", ex: "I will highlight the key details of each look.", exRu: "Я выделю ключевые детали каждого образа.", tag: "презентация" },
            { en: "present", ipa: "/prɪˈzent/", ru: "представлять", ex: "Today I'm presenting the spring collection.", exRu: "Сегодня я представляю весеннюю коллекцию.", tag: "презентация" },
            { en: "slide", ipa: "/slaɪd/", ru: "слайд", ex: "The second slide shows the colour palette.", exRu: "Второй слайд показывает цветовую палитру.", tag: "презентация" },
            { en: "palette", ipa: "/ˈpælət/", ru: "палитра", ex: "The colour palette is based on pastel shades.", exRu: "Цветовая палитра построена на пастельных оттенках.", tag: "презентация" },
            { en: "feedback", ipa: "/ˈfiːdbæk/", ru: "обратная связь, отзыв", ex: "Thank you for your feedback.", exRu: "Спасибо за ваш отзыв.", tag: "презентация" },
            { en: "finalise", ipa: "/ˈfaɪnəlaɪz/", ru: "завершать, утверждать окончательно", ex: "We finalise the sketches on Friday.", exRu: "Мы окончательно утверждаем эскизы в пятницу.", tag: "презентация" },
            { en: "outline", ipa: "/ˈaʊtlaɪn/", ru: "план, структура; обозначить", ex: "First, I'll outline the concept of the collection.", exRu: "Сначала я обозначу концепцию коллекции.", tag: "презентация" },
            { en: "Q&A", ipa: "/ˌkjuː ən ˈeɪ/", ru: "вопросы и ответы", ex: "We'll finish with a short Q&A session.", exRu: "Мы закончим короткой сессией вопросов и ответов.", tag: "презентация" }
          ],
          grammar: [
            {
              title: "Связки для презентации",
              text: "Порядок: firstly, secondly, then, finally.\nДополнение: moreover, in addition, also.\nПротивопоставление: however, on the other hand.\nПример: for example, such as.\nРезультат: as a result, that's why.\nИтог: in conclusion, to sum up.\n\nFirstly, I'll present the concept. Secondly, I'll show the colour palette.\nThe collection is elegant; however, it is also practical.\nIn addition, all fabrics are natural.",
              table: {
                head: ["Функция", "Связки", "Пример"],
                rows: [
                  ["Порядок", "firstly, secondly, finally", "Firstly, let me outline the concept."],
                  ["Дополнение", "moreover, in addition", "In addition, all fabrics are natural."],
                  ["Контраст", "however, on the other hand", "However, the collection is also practical."],
                  ["Пример", "for example, such as", "Soft shades, such as mint and powder pink."],
                  ["Итог", "in conclusion, to sum up", "In conclusion, the collection combines comfort and elegance."]
                ]
              },
              tip: "После however, moreover и in conclusion ставится запятая. Однако внутри предложения — точка с запятой или запятая перед however."
            },
            {
              title: "Фразы для презентации коллекции",
              text: "Начало: Good morning, everyone. Today I'd like to present our new spring collection.\nТема: The theme of the collection is «City Garden».\nСтруктура: First, I'll outline the concept. Then, I'll show the colour palette and key silhouettes.\nАкцент: As you can see, the main focus is on natural fabrics.\nПереход: Let's move on to the next slide.\nИтог: To sum up, the collection combines comfort and elegance.\nВопросы: Thank you for your attention. I'm happy to answer any questions.",
              tip: "Презентация эскизов — это история: концепция → палитра → силуэты → ткани → вывод. Один слайд — одна мысль."
            }
          ],
          dialogues: [
            {
              title: "Презентация эскизов арт-директору",
              scene: "Вы показываете арт-директору эскизы новой коллекции.",
              lines: [
                { who: "A", en: "Are you ready to show me the sketches?", ru: "Вы готовы показать мне эскизы?" },
                { who: "B", en: "Yes. Today I'd like to present the concept of the collection. The theme is «Urban Garden».", ru: "Да. Сегодня я хотела бы представить концепцию коллекции. Тема — «Городской сад»." },
                { who: "A", en: "Interesting. What was your inspiration?", ru: "Интересно. Что вас вдохновило?" },
                { who: "B", en: "My inspiration was the contrast between city architecture and summer gardens. You can see it on the mood board with fabric swatches.", ru: "Меня вдохновил контраст между городской архитектурой и летними садами. Это видно на мудборде с образцами тканей." },
                { who: "A", en: "I see soft pastel shades. Is that the whole palette?", ru: "Я вижу мягкие пастельные оттенки. Это вся палитра?" },
                { who: "B", en: "Not exactly. Pastel shades are the base; however, we also use neutral tones for the coats.", ru: "Не совсем. Пастельные оттенки — основа; однако для пальто мы используем и нейтральные тона." },
                { who: "A", en: "What silhouettes are you highlighting?", ru: "Какие силуэты вы выделяете?" },
                { who: "B", en: "The main focus is on oversized coats and A-line skirts. In addition, the collection includes light wrap dresses for the target audience — women aged twenty-five to forty.", ru: "Главный акцент — на пальто оверсайз и юбках-трапециях. Кроме того, в коллекции есть лёгкие платья с запахом для целевой аудитории — женщин от двадцати пяти до сорока лет." },
                { who: "A", en: "Good. Let's finalise the sketches on Friday. Thank you for your feedback.", ru: "Хорошо. Утвердим эскизы в пятницу. Спасибо за презентацию." }
              ],
              note: "Связки в речи: however, in addition, the main focus is on, the target audience is."
            },
            {
              title: "Презентация коллекции байерам",
              scene: "Вы представляете коллекцию байерам в шоуруме.",
              lines: [
                { who: "A", en: "Good morning, everyone. Today I'd like to present our new spring collection.", ru: "Доброе утро всем. Сегодня я хотела бы представить нашу новую весеннюю коллекцию." },
                { who: "A", en: "Firstly, let me outline the concept. The theme is «Urban Garden», inspired by city parks in spring.", ru: "Во-первых, позвольте обозначить концепцию. Тема — «Городской сад», вдохновлённая весенними городскими парками." },
                { who: "A", en: "As you can see on this slide, the colour palette is based on pastel shades, such as mint, powder pink and soft lilac.", ru: "Как вы видите на этом слайде, цветовая палитра построена на пастельных оттенках, таких как мятный, пудрово-розовый и мягкий сиреневый." },
                { who: "B", en: "The colours are beautiful. What are the key silhouettes?", ru: "Цвета прекрасны. Какие ключевые силуэты?" },
                { who: "A", en: "The main focus is on A-line skirts and light wrap dresses. Moreover, we have three oversized coats in neutral tones.", ru: "Главный акцент — на юбках-трапециях и лёгких платьях с запахом. Кроме того, у нас есть три пальто оверсайз в нейтральных тонах." },
                { who: "B", en: "Are all the fabrics natural?", ru: "Все ткани натуральные?" },
                { who: "A", en: "In addition to cotton and linen, we use silk and viscose. However, every fabric is breathable and easy to care for.", ru: "Помимо хлопка и льна, мы используем шёлк и вискозу. Однако каждая ткань дышащая и простая в уходе." },
                { who: "B", en: "When can we see the samples?", ru: "Когда мы сможем увидеть образцы?" },
                { who: "A", en: "The samples will be in the showroom from Thursday. To sum up, the collection combines comfort, natural fabrics and an elegant silhouette. Thank you for your attention. I'm happy to answer any questions in our Q&A session.", ru: "Образцы будут в шоуруме с четверга. Подводя итог: коллекция сочетает комфорт, натуральные ткани и элегантный силуэт. Спасибо за внимание. Я с радостью отвечу на вопросы в нашей сессии вопросов и ответов." }
              ],
              note: "Структура презентации: firstly → as you can see → moreover → however → in addition → to sum up → Q&A."
            }
          ],
          listening: [
            {
              id: "wife-m6-w4-l1",
              title: "Презентация коллекции",
              note: "Слушайте и запишите тему коллекции, палитру и ключевые силуэты.",
              script: [
                { en: "Firstly, I'd like to outline the concept of the collection. The theme is «Northern Summer».", ru: "Во-первых, я хотела бы обозначить концепцию коллекции. Тема — «Северное лето»." },
                { en: "The colour palette is based on cool pastel shades, such as mint and pale blue.", ru: "Цветовая палитра построена на холодных пастельных оттенках, таких как мятный и бледно-голубой." },
                { en: "The main focus is on light wrap dresses and A-line skirts; however, we also offer oversized jackets.", ru: "Главный акцент — на лёгких платьях с запахом и юбках-трапециях; однако мы также предлагаем жакеты оверсайз." },
                { en: "In conclusion, the collection combines natural fabrics, comfort and an elegant silhouette.", ru: "В заключение: коллекция сочетает натуральные ткани, комфорт и элегантный силуэт." }
              ],
              qs: [
                { q: "What is the theme of the collection?", options: ["Urban Garden", "Northern Summer", "City Lights"], a: 1, explain: "The theme is «Northern Summer»." },
                { q: "What is the main focus of the collection?", options: ["Heavy coats and suits", "Light wrap dresses and A-line skirts", "Sportswear"], a: 1, explain: "light wrap dresses and A-line skirts." }
              ]
            }
          ],
          quiz: [
            { type: "gap", q: "___ , I'll present the concept of the collection. (Во-первых)", a: "firstly", accept: ["first"], tag: "Связки", explain: "Firstly — во-первых." },
            { type: "choice", q: "The collection is elegant; ___ , it is also practical.", options: ["however", "moreover", "as a result"], a: 0, tag: "Связки", explain: "however — однако (контраст)." },
            { type: "gap", q: "In ___ , all fabrics are natural. (Кроме того)", a: "addition", tag: "Связки", explain: "In addition — кроме того." },
            { type: "choice", q: "The palette is based on pastel shades, ___ soft pink and mint.", options: ["such as", "however", "that's why"], a: 0, tag: "Связки", explain: "such as — например, такие как." },
            { type: "gap", q: "In ___ , the collection combines comfort and elegance. (В заключение)", a: "conclusion", tag: "Связки", explain: "In conclusion — в заключение." },
            { type: "choice", q: "Nature is the main ___ of the collection.", options: ["inspiration", "inspire", "inspiring"], a: 0, tag: "Лексика", explain: "inspiration — вдохновение." },
            { type: "translate", q: "Прикрепите образцы ткани к мудборду.", a: "Attach fabric swatches to the mood board.", accept: ["attach the fabric swatches to the mood board", "attach fabric swatches to the mood board"], tag: "Перевод", explain: "fabric swatch — образец ткани." },
            { type: "choice", q: "Thank you for your ___ . We will take it into account.", options: ["feedback", "feed", "feeding"], a: 0, tag: "Лексика", explain: "feedback — обратная связь, отзыв." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 6",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "The dress ___ elegant and modern.", options: ["looks", "look", "looking"], a: 0, tag: "Описание", explain: "The dress looks elegant." },
          { type: "gap", q: "The silhouette ___ (to seem) simple at first. (кажется)", a: "seems", tag: "Описание", explain: "seems simple." },
          { type: "choice", q: "It looks ___ a classic suit.", options: ["like", "as", "of"], a: 0, tag: "Описание", explain: "look like + существительное." },
          { type: "gap", q: "A dress with an extra flounce at the waist is called a ___ dress. (с баской)", a: "peplum", tag: "Лексика", explain: "peplum — баска." },
          { type: "choice", q: "Bright colours are ___ eye-catching than neutral ones.", options: ["more", "most", "much"], a: 0, tag: "Сравнения", explain: "more eye-catching than." },
          { type: "gap", q: "Floral prints are the ___ (popular) this season.", a: "most popular", tag: "Сравнения", explain: "the most popular." },
          { type: "choice", q: "This shade is slightly ___ than that one.", options: ["dark", "darker", "darkest"], a: 1, tag: "Сравнения", explain: "slightly + сравнительная степень." },
          { type: "gap", q: "It is by ___ the best colour for this dress. (усилитель)", a: "far", tag: "Сравнения", explain: "by far the best." },
          { type: "choice", q: "This print is similar ___ the one we used last year.", options: ["to", "as", "with"], a: 0, tag: "Сравнения", explain: "similar to." },
          { type: "choice", q: "According to the programme, the fashion show ___ at seven.", options: ["starts", "starting", "start"], a: 0, tag: "Расписание", explain: "Расписание → Present Simple." },
          { type: "gap", q: "The presentation ___ (to take) place on Thursday. (по расписанию)", a: "takes", tag: "Расписание", explain: "takes place." },
          { type: "choice", q: "The samples are ___ on Friday. (по графику)", options: ["due", "due to", "duly"], a: 0, tag: "Лексика", explain: "be due on." },
          { type: "choice", q: "The collection is elegant; ___ , it is also practical.", options: ["however", "moreover", "as a result"], a: 0, tag: "Связки", explain: "however — однако." },
          { type: "gap", q: "In ___ , all fabrics are natural. (Кроме того)", a: "addition", tag: "Связки", explain: "In addition." },
          { type: "translate", q: "Прикрепите образцы ткани к мудборду.", a: "Attach fabric swatches to the mood board.", accept: ["attach the fabric swatches to the mood board", "attach fabric swatches to the mood board"], tag: "Перевод", explain: "fabric swatch — образец ткани." }
        ]
      },
      tips: [
        "Описывая модель, начинайте с look / seem: It looks elegant. The silhouette seems simple.",
        "Называйте принты и цвета точными словами: floral, paisley, polka dot, check, pastel, monochrome, neutral.",
        "Презентацию стройте по связкам: Firstly → As you can see → Moreover → However → In conclusion."
      ]
    },
    {
      id: "m7",
      num: 7,
      title: "Месяц 7. Индивидуальный заказчик: от идеи до примерки",
      subtitle: "Первая консультация, эскиз и ткани, примерка и правки, сдача заказа и обратная связь",
      goal: "К концу месяца вы проводите первую консультацию с клиентом, обсуждаете эскиз и ткани, вежливо работаете на примерке и сдаёте готовый заказ так, чтобы клиент вернулся.",
      weeks: [
        {
          id: "m7w1",
          num: 1,
          title: "Неделя 1. Первая консультация с клиентом",
          focus: "Question forms, вежливые вопросы, 14 слов о консультации",
          plan: [
            { d: "Пн", t: "Словарь: консультация, запрос, стиль, предпочтения", m: 20 },
            { d: "Вт", t: "Грамматика: типы вопросов и вежливые вопросы", m: 20 },
            { d: "Ср", t: "Диалог 1 «Первая консультация»", m: 20 },
            { d: "Чт", t: "Аудирование: запись клиентки на консультацию", m: 15 },
            { d: "Пт", t: "Диалог 2 «Клиент не знает, чего хочет» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "consultation", ipa: "/ˌkɒnslˈteɪʃn/", ru: "консультация", ex: "The first consultation is free of charge.", exRu: "Первая консультация бесплатна.", tag: "консультация" },
            { en: "client", ipa: "/ˈklaɪənt/", ru: "клиент", ex: "Every client has individual needs.", exRu: "У каждого клиента индивидуальные потребности.", tag: "консультация" },
            { en: "request", ipa: "/rɪˈkwest/", ru: "запрос, пожелание", ex: "Let me clarify your request.", exRu: "Позвольте уточнить ваш запрос.", tag: "консультация" },
            { en: "style", ipa: "/staɪl/", ru: "стиль", ex: "What style do you prefer: classic or modern?", exRu: "Какой стиль вы предпочитаете: классический или современный?", tag: "консультация" },
            { en: "taste", ipa: "/teɪst/", ru: "вкус", ex: "This dress matches your taste.", exRu: "Это платье соответствует вашему вкусу.", tag: "консультация" },
            { en: "wardrobe", ipa: "/ˈwɔːdrəʊb/", ru: "гардероб", ex: "Will this dress fit your existing wardrobe?", exRu: "Подойдёт ли это платье к вашему гардеробу?", tag: "консультация" },
            { en: "expectation", ipa: "/ˌekspekˈteɪʃn/", ru: "ожидание", ex: "Let's make sure the result meets your expectations.", exRu: "Давайте убедимся, что результат оправдает ваши ожидания.", tag: "консультация" },
            { en: "reference", ipa: "/ˈrefrəns/", ru: "пример, референс", ex: "Do you have any reference photos?", exRu: "У вас есть фото-референсы?", tag: "консультация" },
            { en: "lifestyle", ipa: "/ˈlaɪfstaɪl/", ru: "образ жизни", ex: "Tell me about your lifestyle: do you drive to work or walk?", exRu: "Расскажите о вашем образе жизни: вы ездите на работу на машине или ходите пешком?", tag: "консультация" },
            { en: "comfort", ipa: "/ˈkʌmfət/", ru: "комфорт, удобство", ex: "Comfort is as important as beauty.", exRu: "Комфорт так же важен, как красота.", tag: "консультация" },
            { en: "preference", ipa: "/ˈprefrəns/", ru: "предпочтение", ex: "Do you have any colour preferences?", exRu: "У вас есть предпочтения по цвету?", tag: "консультация" },
            { en: "garment", ipa: "/ˈɡɑːmənt/", ru: "изделие, предмет одежды", ex: "What garment are we making: a dress or a suit?", exRu: "Какое изделие мы шьём: платье или костюм?", tag: "консультация" },
            { en: "bespoke", ipa: "/bɪˈspəʊk/", ru: "индивидуальный пошив", ex: "We specialize in bespoke tailoring.", exRu: "Мы специализируемся на индивидуальном пошиве.", tag: "консультация" },
            { en: "tailoring", ipa: "/ˈteɪlərɪŋ/", ru: "пошив, портновское дело", ex: "Bespoke tailoring takes time and attention to detail.", exRu: "Индивидуальный пошив требует времени и внимания к деталям.", tag: "консультация" }
          ],
          grammar: [
            {
              title: "Типы вопросов на консультации",
              text: "Общий вопрос: Do you have any reference photos? — Yes, I do. / No, I don't.\nСпециальный вопрос: What style do you prefer? Where will you wear the dress?\nВопрос к подлежащему: Who is the dress for? (без do/does)\nВопрос с предлогом в конце: What are you going to wear it with? Who is it for?\nВопрос с have got: Have you got any ideas in mind?",
              table: {
                head: ["Тип", "Схема", "Пример"],
                rows: [
                  ["общий", "Do / Does / Are / Have + подлежащее ...?", "Do you have any colour preferences?"],
                  ["специальный", "Wh- + do / are + подлежащее + глагол?", "What style do you prefer?"],
                  ["с предлогом", "Wh- ... + предлог в конце", "Who is the dress for?"],
                  ["к подлежащему", "Who / What + глагол?", "Who is coming with you to the fitting?"]
                ]
              },
              tip: "Предлог в английском вопросе остаётся в конце: What are you going to wear it with? — С чем вы собираетесь это носить?"
            },
            {
              title: "Вежливые вопросы клиенту",
              text: "What did you have in mind? — Что вы имели в виду? (какая у вас идея)\nCould you tell me more about...? — Не могли бы вы рассказать подробнее о...\nMay I ask what budget you have in mind? — Можно спросить, на какой бюджет вы рассчитываете?\nHow would you describe your style? — Как бы вы описали свой стиль?\nWould you like it to be formal or casual? — Вы хотите формальный или повседневный вариант?\nDo you mind if I ask a few personal questions? — Вы не против, если я задам несколько личных вопросов?",
              tip: "На консультации 80% времени говорит клиент. Ваша задача — задавать открытые вопросы: What, How, Tell me about..."
            }
          ],
          dialogues: [
            {
              title: "Первая консультация",
              scene: "Клиентка пришла заказать платье на свадьбу. Вы задаёте вопросы.",
              lines: [
                { who: "A", en: "Good afternoon! Welcome to our atelier. What garment are we making for you?", ru: "Добрый день! Добро пожаловать в наше ателье. Какое изделие мы для вас шьём?" },
                { who: "B", en: "I need a dress for my sister's wedding. Something elegant but comfortable.", ru: "Мне нужно платье на свадьбу сестры. Элегантное, но удобное." },
                { who: "A", en: "Lovely occasion! What date is the wedding, and how much time do we have?", ru: "Прекрасный повод! Какая дата свадьбы и сколько у нас времени?" },
                { who: "B", en: "It's on the fifteenth of June. I know it's only six weeks away.", ru: "Она пятнадцатого июня. Я знаю, что осталось всего шесть недель." },
                { who: "A", en: "That's enough for bespoke tailoring if we start this week. What style do you prefer: classic or modern?", ru: "Этого достаточно для индивидуального пошива, если мы начнём на этой неделе. Какой стиль вы предпочитаете: классический или современный?" },
                { who: "B", en: "Something in between. I like simple lines, but I want a beautiful back detail.", ru: "Что-то среднее. Мне нравятся простые линии, но хочется красивую деталь на спинке." },
                { who: "A", en: "I see. Do you have any reference photos on your phone?", ru: "Понятно. У вас есть фото-референсы в телефоне?" },
                { who: "B", en: "Yes, here are two dresses I like.", ru: "Да, вот два платья, которые мне нравятся." },
                { who: "A", en: "Thank you. May I ask about your budget and colour preferences?", ru: "Спасибо. Можно спросить о вашем бюджете и предпочтениях по цвету?" },
                { who: "B", en: "My budget is around twenty-five thousand rubles, and I'd prefer soft green or dusty blue.", ru: "Мой бюджет — около двадцати пяти тысяч рублей, и я предпочла бы мягкий зелёный или пыльно-голубой." },
                { who: "A", en: "Perfect. Let's take your measurements now, and I'll make the first sketch by Friday.", ru: "Отлично. Давайте снимем мерки сейчас, а первый эскиз я сделаю к пятнице." }
              ],
              note: "Вопросы консультации: What garment...? What date...? What style...? Do you have...? May I ask...?"
            },
            {
              title: "Клиент не знает, чего хочет",
              scene: "Клиентка говорит: «Я не знаю, что хочу, просто хочу красиво». Вы помогаете определиться.",
              lines: [
                { who: "A", en: "I want something beautiful, but I don't know what exactly.", ru: "Я хочу что-то красивое, но не знаю, что именно." },
                { who: "B", en: "That's completely normal. What did you have in mind: a dress, a suit or a skirt?", ru: "Это совершенно нормально. Что вы имели в виду: платье, костюм или юбку?" },
                { who: "A", en: "Probably a dress. But I don't like anything too tight.", ru: "Наверное, платье. Но я не люблю слишком обтягивающее." },
                { who: "B", en: "Good to know. Tell me about your everyday lifestyle: do you drive to work or walk? Do you sit a lot?", ru: "Хорошо, что вы это сказали. Расскажите о повседневной жизни: вы ездите на работу или ходите пешком? Много ли сидите?" },
                { who: "A", en: "I walk a lot and I have two small children, so comfort is very important.", ru: "Я много хожу пешком и у меня двое маленьких детей, поэтому комфорт очень важен." },
                { who: "B", en: "Then comfort is as important as beauty. How would you describe your style: classic, romantic or sporty?", ru: "Тогда комфорт так же важен, как красота. Как бы вы описали свой стиль: классический, романтичный или спортивный?" },
                { who: "A", en: "I think romantic, but not too sweet.", ru: "Думаю, романтичный, но не слишком сладкий." },
                { who: "B", en: "I understand. Do you mind if I ask about the colours in your wardrobe? That will help us choose a colour that fits your existing clothes.", ru: "Понимаю. Вы не против, если я спрошу о цветах в вашем гардеробе? Это поможет выбрать цвет, который подойдёт к вашей одежде." },
                { who: "A", en: "Mostly neutral tones: beige, grey and navy.", ru: "В основном нейтральные тона: бежевый, серый и тёмно-синий." },
                { who: "B", en: "Great. Then I suggest a soft sage dress with a flowing skirt and a delicate belt. I'll show you two sketches on Thursday.", ru: "Отлично. Тогда я предлагаю платье мягкого шалфейного оттенка со струящейся юбкой и изящным поясом. В четверг покажу два эскиза." }
              ],
              note: "Открытые вопросы помогают клиенту сформулировать запрос: Tell me about..., How would you describe...?"
            }
          ],
          listening: [
            {
              id: "wife-m7-w1-l1",
              title: "Запись клиентки на консультацию",
              note: "Слушайте и запишите, что заказывает клиентка и на какую дату.",
              script: [
                { en: "Hello, I'd like to book a consultation for bespoke tailoring.", ru: "Здравствуйте, я хотела бы записаться на консультацию по индивидуальному пошиву." },
                { en: "I need a suit for a business trip in July.", ru: "Мне нужен костюм для деловой поездки в июле." },
                { en: "Could we meet on Saturday morning? I work on weekdays.", ru: "Мы могли бы встретиться в субботу утром? По будням я работаю." },
                { en: "I also have some reference photos and colour preferences.", ru: "У меня также есть фото-референсы и предпочтения по цвету." }
              ],
              qs: [
                { q: "What does the client need?", options: ["A wedding dress", "A suit for a business trip", "A summer skirt"], a: 1, explain: "I need a suit for a business trip in July." },
                { q: "When does she want to meet?", options: ["On Saturday morning", "On Friday evening", "On Monday afternoon"], a: 0, explain: "Could we meet on Saturday morning?" }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "What style ___ you prefer?", options: ["do", "are", "does"], a: 0, tag: "Вопросы", explain: "you → do: What style do you prefer?" },
            { type: "gap", q: "Who is the dress ___ ? (предлог)", a: "for", tag: "Вопросы", explain: "Who is the dress for? — Для кого платье?" },
            { type: "choice", q: "___ you got any reference photos?", options: ["Have", "Do", "Are"], a: 0, tag: "Вопросы", explain: "Have you got...? — У вас есть...?" },
            { type: "gap", q: "What are you going to wear it ___ ? (предлог)", a: "with", tag: "Вопросы", explain: "wear it with — носить с чем-то." },
            { type: "choice", q: "Could you tell me more about your ___ ? Do you drive or walk to work?", options: ["lifestyle", "live", "living"], a: 0, tag: "Лексика", explain: "lifestyle — образ жизни." },
            { type: "gap", q: "We specialize in ___ tailoring: every garment is made to measure. (индивидуальный пошив)", a: "bespoke", tag: "Лексика", explain: "bespoke tailoring — индивидуальный пошив." },
            { type: "translate", q: "Что вы имели в виду?", a: "What did you have in mind?", accept: ["what did you have in mind"], tag: "Перевод", explain: "have in mind — иметь в виду." },
            { type: "choice", q: "The result should meet your ___ .", options: ["expectations", "expect", "expecting"], a: 0, tag: "Лексика", explain: "meet expectations — оправдать ожидания." }
          ]
        },
        {
          id: "m7w2",
          num: 2,
          title: "Неделя 2. Обсуждение эскиза и ткани",
          focus: "would like / would prefer / would rather, 14 слов об эскизе и ткани",
          plan: [
            { d: "Пн", t: "Словарь: цветовая гамма, кружево, атлас, тюль, вырез", m: 20 },
            { d: "Вт", t: "Грамматика: would like, would prefer, would rather", m: 20 },
            { d: "Ср", t: "Диалог 1 «Обсуждаем эскиз платья»", m: 20 },
            { d: "Чт", t: "Аудирование: пожелания клиентки", m: 15 },
            { d: "Пт", t: "Диалог 2 «Выбираем ткань и отделку» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "colour scheme", ipa: "/ˈkʌlə skiːm/", ru: "цветовая гамма", ex: "The colour scheme should match your skin tone.", exRu: "Цветовая гамма должна подходить к тону вашей кожи.", tag: "эскиз" },
            { en: "flowing", ipa: "/ˈfləʊɪŋ/", ru: "струящийся, летящий", ex: "A flowing skirt moves beautifully when you walk.", exRu: "Струящаяся юбка красиво движется при ходьбе.", tag: "эскиз" },
            { en: "fitted", ipa: "/ˈfɪtɪd/", ru: "приталенный", ex: "I'd prefer a fitted bodice.", exRu: "Я бы предпочла приталенный лиф.", tag: "эскиз" },
            { en: "layer", ipa: "/ˈleɪə/", ru: "слой, ярус", ex: "A tulle layer under the skirt adds volume.", exRu: "Слой тюля под юбкой добавляет объём.", tag: "ткань" },
            { en: "applique", ipa: "/əˈpliːkeɪ/", ru: "аппликация", ex: "Floral applique on the bodice looks elegant.", exRu: "Цветочная аппликация на лифе выглядит элегантно.", tag: "отделка" },
            { en: "beadwork", ipa: "/ˈbiːdwɜːk/", ru: "бисерная вышивка, бисер", ex: "Beadwork on the neckline catches the light.", exRu: "Бисерная вышивка на вырезе ловит свет.", tag: "отделка" },
            { en: "lace", ipa: "/leɪs/", ru: "кружево", ex: "Lace sleeves are romantic and light.", exRu: "Кружевные рукава романтичны и легки.", tag: "ткань" },
            { en: "satin", ipa: "/ˈsætɪn/", ru: "атлас; атласный", ex: "Satin has a beautiful shine.", exRu: "У атласа красивый блеск.", tag: "ткань" },
            { en: "tulle", ipa: "/tjuːl/", ru: "тюль, фатиновая сетка", ex: "Tulle is perfect for a wedding dress.", exRu: "Тюль идеален для свадебного платья.", tag: "ткань" },
            { en: "crepe", ipa: "/kreɪp/", ru: "креп", ex: "Crepe drapes well and doesn't wrinkle easily.", exRu: "Креп хорошо драпируется и почти не мнётся.", tag: "ткань" },
            { en: "V-neck", ipa: "/ˈviː nek/", ru: "V-образный вырез", ex: "A V-neck makes the neck look longer.", exRu: "V-образный вырез визуально удлиняет шею.", tag: "эскиз" },
            { en: "bold", ipa: "/bəʊld/", ru: "смелый, яркий", ex: "If you want something bold, let's choose red lace.", exRu: "Если хотите что-то смелое, давайте выберем красное кружево.", tag: "эскиз" },
            { en: "detachable", ipa: "/dɪˈtætʃəbl/", ru: "съёмный", ex: "A detachable train is practical for dancing.", exRu: "Съёмный шлейф удобен для танцев.", tag: "эскиз" },
            { en: "train", ipa: "/treɪn/", ru: "шлейф", ex: "Would you like a long train on the dress?", exRu: "Вы хотите длинный шлейф у платья?", tag: "эскиз" }
          ],
          grammar: [
            {
              title: "would like / would prefer / would rather",
              text: "would like + существительное: I would like a fitted bodice with lace sleeves.\nwould like + to + глагол: I'd like to see the satin sample.\n\nprefer + существительное / V-ing: I prefer natural fabrics. / I prefer wearing natural fabrics.\nwould prefer A to B: I'd prefer a V-neck to a high neckline.\n\nwould rather + глагол (без to) + than: I'd rather have a detachable train than a long fixed one.",
              table: {
                head: ["Конструкция", "Пример", "Перевод"],
                rows: [
                  ["would like + noun", "I'd like a flowing skirt.", "Я бы хотела струящуюся юбку."],
                  ["would like + to V", "I'd like to try silk crepe.", "Я бы хотела попробовать шёлковый креп."],
                  ["would prefer A to B", "I'd prefer satin to crepe.", "Я бы предпочла атлас крепу."],
                  ["would rather + V ... than", "I'd rather choose lace than beadwork.", "Я бы лучше выбрала кружево, чем бисер."]
                ]
              },
              tip: "После would rather — глагол без to: I'd rather have... (не I'd rather to have)."
            },
            {
              title: "Мягкие предложения и уточнения",
              text: "Would you like...? — Хотите ли вы...? Would you like a detachable train?\nWould you prefer...? — Вы предпочли бы...? Would you prefer satin or crepe?\nWhat would you like...? — Что бы вы хотели...?\nMaybe you'd like to try... — Может быть, вы хотели бы примерить...\nI'd suggest... — Я бы предложила...",
              tip: "Вместо «You want...» или «You must...» говорите Would you like...? — это звучит как сервис, а не как давление."
            }
          ],
          dialogues: [
            {
              title: "Обсуждаем эскиз платья",
              scene: "Вы показываете клиентке два эскиза и уточняете детали.",
              lines: [
                { who: "A", en: "Here are two sketches. What do you think?", ru: "Вот два эскиза. Что вы думаете?" },
                { who: "B", en: "I like the first one. I'd like a fitted bodice with a V-neck and a flowing skirt.", ru: "Мне нравится первый. Я бы хотела приталенный лиф с V-образным вырезом и струящуюся юбку." },
                { who: "A", en: "Good choice. Would you like lace sleeves or long sleeves from the same fabric?", ru: "Хороший выбор. Вы хотите кружевные рукава или длинные рукава из той же ткани?" },
                { who: "B", en: "Lace sleeves, please. I'd prefer lace to plain fabric.", ru: "Кружевные, пожалуйста. Я бы предпочла кружево простой ткани." },
                { who: "A", en: "And what about the back? Would you like an open back?", ru: "А что со спинкой? Вы хотите открытую спинку?" },
                { who: "B", en: "Not too open. I'd rather have a modest back with a row of small buttons.", ru: "Не слишком открытую. Я бы лучше сделала скромную спинку с рядом маленьких пуговиц." },
                { who: "A", en: "I understand. Would you like a train?", ru: "Понимаю. Вы хотите шлейф?" },
                { who: "B", en: "Yes, but a detachable one, please. I'd like to dance at the wedding without stepping on it.", ru: "Да, но съёмный, пожалуйста. Я хочу танцевать на свадьбе и не наступать на него." },
                { who: "A", en: "Very practical. Maybe you'd like to see how the skirt moves? I'll bring a sample of crepe.", ru: "Очень практично. Может быть, вы хотите посмотреть, как движется юбка? Я принесу образец крепа." }
              ],
              note: "Пожелания клиента: I'd like..., I'd prefer... to..., I'd rather have... than..."
            },
            {
              title: "Выбираем ткань и отделку",
              scene: "Клиентка выбирает между атласом и крепом, обсуждаем отделку.",
              lines: [
                { who: "A", en: "Which fabric would you prefer: satin or crepe?", ru: "Какую ткань вы предпочли бы: атлас или креп?" },
                { who: "B", en: "I'm not sure. What's the difference?", ru: "Не уверена. В чём разница?" },
                { who: "A", en: "Satin is smooth and shiny, but it can be heavy. Crepe drapes beautifully and doesn't wrinkle easily.", ru: "Атлас гладкий и блестящий, но может быть тяжёлым. Креп красиво драпируется и почти не мнётся." },
                { who: "B", en: "I'd rather have something light. Let's choose crepe for the skirt. And for the bodice?", ru: "Я бы лучше выбрала что-то лёгкое. Давайте возьмём креп для юбки. А для лифа?" },
                { who: "A", en: "I'd suggest lace for the bodice and a tulle layer under the skirt to add volume.", ru: "Я бы предложила кружево для лифа и слой тюля под юбкой для объёма." },
                { who: "B", en: "Lovely. Would it look too simple? Maybe some beadwork on the neckline?", ru: "Прелестно. Не будет выглядеть слишком просто? Может, немного бисера на вырезе?" },
                { who: "A", en: "A little beadwork will catch the light and look elegant. Would you like floral applique on the skirt too?", ru: "Немного бисера будет ловить свет и выглядеть элегантно. Хотите ещё цветочную аппликацию на юбке?" },
                { who: "B", en: "No, I'd rather keep the skirt simple. What colour scheme do you recommend?", ru: "Нет, я бы лучше оставила юбку простой. Какую цветовую гамму вы порекомендуете?" },
                { who: "A", en: "Soft sage green with a neutral lining. It will match your wardrobe. Would you like to be bold and choose dusty blue instead?", ru: "Мягкий шалфейный с нейтральной подкладкой. Он подойдёт к вашему гардеробу. Хотите быть смелой и выбрать пыльно-голубой?" },
                { who: "B", en: "Sage green, please. I'd prefer a calm colour to a bright one.", ru: "Шалфейный, пожалуйста. Я бы предпочла спокойный цвет яркому." }
              ],
              note: "would prefer A to B, would rather + глагол, I'd suggest + V-ing — три главные конструкции обсуждения."
            }
          ],
          listening: [
            {
              id: "wife-m7-w2-l1",
              title: "Пожелания клиентки",
              note: "Слушайте и запишите, какие ткани и детали выбрала клиентка.",
              script: [
                { en: "I'd like a fitted bodice with lace sleeves and a V-neck.", ru: "Я бы хотела приталенный лиф с кружевными рукавами и V-образным вырезом." },
                { en: "I'd prefer crepe to satin because it is lighter and doesn't wrinkle easily.", ru: "Я бы предпочла креп атласу, потому что он легче и почти не мнётся." },
                { en: "I'd rather have a detachable train than a long fixed one.", ru: "Я бы лучше сделала съёмный шлейф, чем длинный несъёмный." },
                { en: "A little beadwork on the neckline would look elegant, but the skirt should stay simple.", ru: "Немного бисера на вырезе выглядело бы элегантно, но юбка должна остаться простой." }
              ],
              qs: [
                { q: "Which fabric did the client prefer?", options: ["Satin", "Crepe", "Tulle"], a: 1, explain: "I'd prefer crepe to satin." },
                { q: "What kind of train does she want?", options: ["A long fixed train", "A detachable train", "No train"], a: 1, explain: "I'd rather have a detachable train." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I ___ like a fitted bodice with lace sleeves.", options: ["would", "will", "do"], a: 0, tag: "would like", explain: "would like — я бы хотела." },
            { type: "gap", q: "I'd prefer a V-neck ___ a high neckline. (предлог сравнения)", a: "to", tag: "would prefer", explain: "prefer A to B." },
            { type: "choice", q: "I'd rather ___ a detachable train than a long fixed one.", options: ["have", "to have", "having"], a: 0, tag: "would rather", explain: "would rather + глагол без to." },
            { type: "gap", q: "I'd like ___ (see) the satin sample.", a: "to see", tag: "would like", explain: "would like + to + глагол." },
            { type: "choice", q: "A ___ skirt moves beautifully when you walk.", options: ["flowing", "flow", "flowed"], a: 0, tag: "Лексика", explain: "flowing — струящаяся." },
            { type: "gap", q: "___ is perfect for a wedding dress and adds volume under the skirt. (тюль)", a: "tulle", tag: "Лексика", explain: "tulle — тюль." },
            { type: "translate", q: "Я бы предпочла атлас крепу.", a: "I'd prefer satin to crepe.", accept: ["i would prefer satin to crepe", "i'd prefer satin to crepe", "i prefer satin to crepe"], tag: "Перевод", explain: "prefer A to B." },
            { type: "choice", q: "Beadwork on the neckline catches the ___ .", options: ["light", "lightning", "lightness"], a: 0, tag: "Лексика", explain: "catches the light — ловит свет." }
          ]
        },
        {
          id: "m7w3",
          num: 3,
          title: "Неделя 3. Примерка и правки",
          focus: "Polite requests, 14 слов о примерке и правках",
          plan: [
            { d: "Пн", t: "Словарь: укоротить, удлинить, заломы, осанка, обувь", m: 20 },
            { d: "Вт", t: "Грамматика: вежливые просьбы (Could you..., Would you mind...?)", m: 20 },
            { d: "Ср", t: "Диалог 1 «Примерка: платье почти готово»", m: 20 },
            { d: "Чт", t: "Аудирование: инструкции на примерке", m: 15 },
            { d: "Пт", t: "Диалог 2 «Финальная примерка и правки» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "shorten", ipa: "/ˈʃɔːtn/", ru: "укоротить", ex: "Could you shorten the sleeves by two centimetres?", exRu: "Не могли бы вы укоротить рукава на два сантиметра?", tag: "примерка" },
            { en: "lengthen", ipa: "/ˈleŋθən/", ru: "удлинить", ex: "We can lengthen the skirt with an extra ruffle.", exRu: "Мы можем удлинить юбку дополнительной оборкой.", tag: "примерка" },
            { en: "pinned", ipa: "/pɪnd/", ru: "сколотый булавками", ex: "The hem is pinned; check how it feels.", exRu: "Низ сколот булавками; проверьте, как он ощущается.", tag: "примерка" },
            { en: "gaping", ipa: "/ˈɡeɪpɪŋ/", ru: "расходящийся (о вырезе, борте)", ex: "The placket is gaping at the chest.", exRu: "Планка расходится на груди.", tag: "примерка" },
            { en: "pull", ipa: "/pʊl/", ru: "тянуть, натягиваться", ex: "The jacket pulls across the back.", exRu: "Жакет натягивается в области спины.", tag: "примерка" },
            { en: "bunch", ipa: "/bʌntʃ/", ru: "собираться в складки, топорщиться", ex: "The fabric bunches at the waist.", exRu: "Ткань собирается в складки на талии.", tag: "примерка" },
            { en: "posture", ipa: "/ˈpɒstʃə/", ru: "осанка", ex: "Your posture changes the fit, so stand naturally.", exRu: "Ваша осанка меняет посадку, поэтому стойте естественно.", tag: "примерка" },
            { en: "shoes", ipa: "/ʃuːz/", ru: "обувь", ex: "Please bring the shoes you will wear with the dress.", exRu: "Пожалуйста, принесите обувь, которую будете носить с платьем.", tag: "примерка" },
            { en: "mirror", ipa: "/ˈmɪrə/", ru: "зеркало", ex: "Take a look in the mirror and tell me how it feels.", exRu: "Посмотрите в зеркало и скажите, как оно ощущается.", tag: "примерка" },
            { en: "sit", ipa: "/sɪt/", ru: "садиться; сидеть (об одежде)", ex: "Sit down and check if it is comfortable to sit in.", exRu: "Сядьте и проверьте, удобно ли в нём сидеть.", tag: "примерка" },
            { en: "raise", ipa: "/reɪz/", ru: "поднять", ex: "Could you raise your arms? Does the sleeve pull?", exRu: "Не могли бы вы поднять руки? Рукав тянет?", tag: "примерка" },
            { en: "pin", ipa: "/pɪn/", ru: "булавка; скалывать", ex: "I'll pin the new hem line.", exRu: "Я сколю новую линию низа булавками.", tag: "примерка" },
            { en: "mark", ipa: "/mɑːk/", ru: "отмечать", ex: "Let me mark the changes with chalk.", exRu: "Позвольте отметить изменения мелом.", tag: "примерка" },
            { en: "turn", ipa: "/tɜːn/", ru: "повернуться", ex: "Could you turn around, please?", exRu: "Не могли бы вы повернуться, пожалуйста?", tag: "примерка" }
          ],
          grammar: [
            {
              title: "Вежливые просьбы: Could you...? Would you mind...?",
              text: "Could you + глагол: Could you stand straight, please?\nWould you mind + V-ing: Would you mind raising your arms?\nWould you mind if I + Past Simple: Would you mind if I pinned the hem here?\nI'd appreciate it if you could + глагол: I'd appreciate it if you could wear the shoes you plan to wear with the dress.\nDo you mind if I + Present Simple: Do you mind if I mark the changes with chalk?",
              table: {
                head: ["Просьба", "Пример", "Как ответить на «да»"],
                rows: [
                  ["Could you ...?", "Could you turn around, please?", "Of course. / Sure."],
                  ["Would you mind + V-ing?", "Would you mind standing still?", "Not at all. / Of course not."],
                  ["Would you mind if I + Past Simple?", "Would you mind if I pinned the hem here?", "No, not at all. Go ahead."],
                  ["Do you mind if I ...?", "Do you mind if I take a photo?", "No, go ahead."]
                ]
              },
              tip: "Ловушка: на «Would you mind...?» согласие звучит как «No, not at all» — «Нет, нисколько»."
            },
            {
              title: "Спрашиваем клиента о посадке",
              text: "How does it feel? — Как оно ощущается?\nDoes it pull across the back? — Тянет в спине?\nIs it comfortable to sit in? — Удобно ли в нём сидеть?\nWhat do you think of the length? — Что вы думаете о длине?\nDoes it feel too tight here? — Здесь не слишком узко?\nLet me pin it here. How is that? — Я сколю здесь. Как теперь?",
              tip: "Задавайте вопросы о посадке по-английски, даже если клиент говорит по-русски: так вы тренируете язык в реальной работе."
            }
          ],
          dialogues: [
            {
              title: "Примерка: платье почти готово",
              scene: "Клиентка на примерке. Платье сидит хорошо, но нужны небольшие правки.",
              lines: [
                { who: "A", en: "Welcome! The dress is almost ready. Would you mind standing in front of the mirror?", ru: "Добро пожаловать! Платье почти готово. Вы не против встать перед зеркалом?" },
                { who: "B", en: "Not at all. Oh, it's beautiful! But the sleeves seem a little long.", ru: "Вовсе нет. Ой, оно красивое! Но рукава, кажется, немного длинные." },
                { who: "A", en: "Let me see. Yes, you're right. Could you raise your arms, please? How does it feel at the shoulder?", ru: "Дайте посмотрю. Да, вы правы. Не могли бы вы поднять руки? Как оно ощущается в плече?" },
                { who: "B", en: "It pulls a little across the back when I raise my arms.", ru: "Немного тянет в спине, когда я поднимаю руки." },
                { who: "A", en: "I see. I'll let out the back seam a little. And I'll shorten the sleeves by two centimetres. Would you mind if I pinned them here?", ru: "Понятно. Я немного расширю средний шов спинки и укорочу рукава на два сантиметра. Вы не против, если я сколю их булавками здесь?" },
                { who: "B", en: "No, go ahead. And is it possible to make the waist a bit looser?", ru: "Нет, пожалуйста. А можно сделать талию немного свободнее?" },
                { who: "A", en: "Of course. Could you sit down for a moment? I want to check how the skirt behaves when you sit.", ru: "Конечно. Не могли бы вы присесть на минутку? Я хочу проверить, как ведёт себя юбка, когда вы сидите." },
                { who: "B", en: "It's comfortable, but it bunches a little at the waist.", ru: "Удобно, но немного собирается в складки на талии." },
                { who: "A", en: "Then I'll adjust the waist seam too. Let me mark the changes with chalk. Could you turn around, please?", ru: "Тогда я поправлю и шов по талии. Позвольте отметить изменения мелом. Не могли бы вы повернуться?" },
                { who: "B", en: "Of course. When will the dress be ready?", ru: "Конечно. Когда платье будет готово?" },
                { who: "A", en: "I'd appreciate it if you could come for the final fitting on Thursday at five. Please bring the shoes you will wear with the dress.", ru: "Буду признательна, если вы придёте на финальную примерку в четверг в пять. Пожалуйста, принесите обувь, которую будете носить с платьем." }
              ],
              note: "Would you mind + V-ing, Would you mind if I + Past, I'd appreciate it if you could... — три уровня вежливости."
            },
            {
              title: "Финальная примерка и правки",
              scene: "Финальная примерка: проверяем длину, вырез и осанку.",
              lines: [
                { who: "A", en: "Please put on the dress and the shoes you brought. Could you walk to the mirror?", ru: "Пожалуйста, наденьте платье и принесённую обувь. Не могли бы вы пройти к зеркалу?" },
                { who: "B", en: "The length is perfect with these shoes. But the neckline is gaping a little when I move.", ru: "Длина идеальна с этой обувью. Но вырез немного расходится, когда я двигаюсь." },
                { who: "A", en: "Would you mind if I added a small hidden button? Then it won't gape.", ru: "Вы не против, если я добавлю маленькую потайную кнопку? Тогда он не будет расходиться." },
                { who: "B", en: "Good idea. And the hem is pinned — is it even?", ru: "Хорошая идея. А низ сколот булавками — он ровный?" },
                { who: "A", en: "Let me check. Could you stand naturally, the way you usually stand? Your posture changes the line of the hem.", ru: "Дайте проверю. Не могли бы вы встать естественно, как обычно стоите? Ваша осанка меняет линию низа." },
                { who: "B", en: "Like this? I'm a little nervous, so I'm standing too straight.", ru: "Вот так? Я немного волнуюсь, поэтому стою слишком прямо." },
                { who: "A", en: "That's better. The hem is even now. Would you mind walking a few steps? Yes, it moves beautifully.", ru: "Так лучше. Теперь низ ровный. Не могли бы вы пройти несколько шагов? Да, оно красиво движется." },
                { who: "B", en: "I love it. What about the sleeves now?", ru: "Мне очень нравится. А что теперь с рукавами?" },
                { who: "A", en: "They are just right. I'll lengthen the train slightly and finish the hem. You can pick up the dress on Saturday.", ru: "Они в самый раз. Я немного удлиню шлейф и закончу низ. Забрать платье можно в субботу." }
              ],
              note: "Полезные вопросы на примерке: Could you walk...? Could you stand naturally? Would you mind if I...?"
            }
          ],
          listening: [
            {
              id: "wife-m7-w3-l1",
              title: "Инструкции на примерке",
              note: "Слушайте и запишите, что просит сделать портная и какие правки нужны.",
              script: [
                { en: "Would you mind standing straight and raising your arms?", ru: "Вы не против встать прямо и поднять руки?" },
                { en: "The sleeves pull a little, so I will lengthen them.", ru: "Рукава немного тянут, поэтому я их удлиню." },
                { en: "Please sit down and check if the skirt is comfortable.", ru: "Пожалуйста, сядьте и проверьте, удобна ли юбка." },
                { en: "I'll shorten the hem by two centimetres and pin it here.", ru: "Я укорочу низ на два сантиметра и скопю его здесь булавками." }
              ],
              qs: [
                { q: "What will the seamstress do with the sleeves?", options: ["Shorten them", "Lengthen them", "Change them for lace sleeves"], a: 1, explain: "The sleeves pull a little, so I will lengthen them." },
                { q: "What is wrong with the hem?", options: ["It is two centimetres too long", "It is gaping", "It is missing"], a: 0, explain: "I'll shorten the hem by two centimetres." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "Would you mind ___ your arms?", options: ["raising", "raise", "to raise"], a: 0, tag: "Просьбы", explain: "Would you mind + V-ing." },
            { type: "gap", q: "Would you mind if I ___ (to pin) the hem here? (Past Simple после if)", a: "pinned", tag: "Просьбы", explain: "Would you mind if I + Past Simple." },
            { type: "choice", q: "— Would you mind standing still? — ___ .", options: ["Not at all", "Yes, I would", "No, I would"], a: 0, tag: "Просьбы", explain: "Согласие: Not at all. / Of course not." },
            { type: "gap", q: "Could you ___ the sleeves by two centimetres? (укоротить)", a: "shorten", tag: "Лексика", explain: "shorten — укоротить." },
            { type: "choice", q: "The placket is ___ at the chest, so we need to add a button.", options: ["gaping", "gap", "gaped"], a: 0, tag: "Лексика", explain: "gaping — расходящийся." },
            { type: "gap", q: "The fabric ___ at the waist. (собираться в складки, to bunch, Present Simple)", a: "bunches", tag: "Лексика", explain: "bunch — собираться в складки." },
            { type: "translate", q: "Не могли бы вы принести обувь, которую планируете носить с платьем?", a: "Could you bring the shoes you plan to wear with the dress?", accept: ["could you bring the shoes you plan to wear with the dress", "could you bring the shoes you are going to wear with the dress", "could you bring the shoes that you plan to wear with the dress"], tag: "Перевод", explain: "Could you bring...?" },
            { type: "choice", q: "Please stand naturally and check your ___ in the mirror.", options: ["posture", "post", "posting"], a: 0, tag: "Лексика", explain: "posture — осанка." }
          ]
        },
        {
          id: "m7w4",
          num: 4,
          title: "Неделя 4. Сдача заказа и обратная связь",
          focus: "Present Perfect, Present Perfect vs Past Simple, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: отзыв, квитанция, чехол для одежды, сарафанное радио", m: 20 },
            { d: "Вт", t: "Грамматика: Present Perfect и его отличие от Past Simple", m: 20 },
            { d: "Ср", t: "Диалог 1 «Сдача заказа»", m: 20 },
            { d: "Чт", t: "Аудирование: звонок клиентке после сдачи заказа", m: 15 },
            { d: "Пт", t: "Диалог 2 «Обратная связь после получения заказа» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 7", m: 30 }
          ],
          vocab: [
            { en: "review", ipa: "/rɪˈvjuː/", ru: "отзыв", ex: "Would you leave us a review on our website?", exRu: "Оставите ли вы нам отзыв на нашем сайте?", tag: "заказ" },
            { en: "satisfied", ipa: "/ˈsætɪsfaɪd/", ru: "довольный", ex: "We hope you are satisfied with the result.", exRu: "Мы надеемся, вы довольны результатом.", tag: "заказ" },
            { en: "pick up", ipa: "/ˌpɪk ˈʌp/", ru: "забрать", ex: "You can pick the dress up on Friday.", exRu: "Вы можете забрать платье в пятницу.", tag: "заказ" },
            { en: "receipt", ipa: "/rɪˈsiːt/", ru: "квитанция, чек", ex: "Please keep the receipt.", exRu: "Пожалуйста, сохраните квитанцию.", tag: "заказ" },
            { en: "complimentary", ipa: "/ˌkɒmplɪˈmentri/", ru: "бесплатный, в подарок", ex: "We offer a complimentary garment bag.", exRu: "Мы дарим фирменный чехол для одежды.", tag: "заказ" },
            { en: "garment bag", ipa: "/ˈɡɑːmənt bæɡ/", ru: "чехол для одежды", ex: "The dress comes with a garment bag.", exRu: "Платье идёт в комплекте с чехлом для одежды.", tag: "заказ" },
            { en: "thank", ipa: "/θæŋk/", ru: "благодарить", ex: "I want to thank you for your trust.", exRu: "Я хочу поблагодарить вас за доверие.", tag: "заказ" },
            { en: "recommend", ipa: "/ˌrekəˈmend/", ru: "рекомендовать", ex: "I'll happily recommend you to my friends.", exRu: "Я с удовольствием порекомендую вас подругам.", tag: "заказ" },
            { en: "refer", ipa: "/rɪˈfɜː/", ru: "порекомендовать, направить", ex: "Thank you for referring your friends to us.", exRu: "Спасибо, что рекомендуете нас своим друзьям.", tag: "заказ" },
            { en: "loyalty", ipa: "/ˈlɔɪəlti/", ru: "лояльность, преданность", ex: "We value your loyalty and offer a discount for repeat orders.", exRu: "Мы ценим вашу преданность и даём скидку на повторные заказы.", tag: "заказ" },
            { en: "pleasure", ipa: "/ˈpleʒə/", ru: "удовольствие", ex: "It was a pleasure to work with you.", exRu: "Было приятно с вами работать.", tag: "заказ" },
            { en: "care instructions", ipa: "/ˈkeə ɪnˌstrʌkʃnz/", ru: "инструкция по уходу", ex: "We include care instructions with every order.", exRu: "Мы прилагаем инструкцию по уходу к каждому заказу.", tag: "заказ" },
            { en: "come back", ipa: "/ˌkʌm ˈbæk/", ru: "возвращаться", ex: "We hope you'll come back for your next order.", exRu: "Надеемся, вы вернётесь к нам за следующим заказом.", tag: "заказ" },
            { en: "word of mouth", ipa: "/ˌwɜːd əv ˈmaʊθ/", ru: "сарафанное радио", ex: "We grow thanks to word of mouth.", exRu: "Мы растём благодаря сарафанному радио.", tag: "заказ" }
          ],
          grammar: [
            {
              title: "Present Perfect: результат и опыт",
              text: "have / has + третья форма глагола (V3).\nI have finished your dress. It is ready.\nWe have checked every seam twice.\nThe client has just left a wonderful review.\nHave you received our care instructions?\n\nМаркеры: just, already, yet, ever, never, so far.",
              table: {
                head: ["", "Утверждение", "Отрицание", "Вопрос"],
                rows: [
                  ["I / you / we / they", "have checked", "haven't checked", "Have ... checked?"],
                  ["he / she / it", "has checked", "hasn't checked", "Has ... checked?"]
                ]
              },
              tip: "V3 неправильных глаголов: make → made, sew → sewn, send → sent, leave → left, bring → brought."
            },
            {
              title: "Present Perfect или Past Simple?",
              text: "Past Simple — конкретное время в прошлом: The fitting was on Tuesday. I finished the hem yesterday.\nPresent Perfect — результат сейчас или опыт без точной даты: I have already finished the hem. We have checked every seam twice.\n\nСравните:\nThe client paid for the order on Monday. (когда? в понедельник)\nThe client has paid for the order, so we can start. (результат сейчас)",
              table: {
                head: ["Маркеры", "Время", "Пример"],
                rows: [
                  ["yesterday, on Tuesday, last week", "Past Simple", "The fitting was on Tuesday."],
                  ["already, just, yet, ever, so far", "Present Perfect", "I have already finished the hem."]
                ]
              },
              tip: "Если есть точное время в прошлом — только Past Simple: I have finished it yesterday — ошибка."
            }
          ],
          dialogues: [
            {
              title: "Сдача заказа",
              scene: "Клиентка пришла забирать платье. Вы проверяете посадку и объясняете, что входит в заказ.",
              lines: [
                { who: "A", en: "Hello! I've come to pick up my dress.", ru: "Здравствуйте! Я пришла забрать своё платье." },
                { who: "B", en: "Good afternoon! I have finished your dress. Let's try it on one last time to make sure everything is perfect.", ru: "Добрый день! Я закончила ваше платье. Давайте примерим его в последний раз, чтобы убедиться, что всё идеально." },
                { who: "A", en: "It fits perfectly! You have done a wonderful job.", ru: "Оно сидит идеально! Вы проделали прекрасную работу." },
                { who: "B", en: "Thank you! We have checked every seam twice. Have you noticed the hidden button on the neckline?", ru: "Спасибо! Мы дважды проверили каждый шов. Вы заметили потайную кнопку на вырезе?" },
                { who: "A", en: "Yes, it's so neat. And the train is detachable, right?", ru: "Да, она такая аккуратная. И шлейф съёмный, верно?" },
                { who: "B", en: "That's right. Here is your receipt and a complimentary garment bag. We have also included care instructions — please read them before cleaning.", ru: "Верно. Вот ваша квитанция и фирменный чехол для одежды в подарок. Мы также приложили инструкцию по уходу — пожалуйста, прочитайте её перед чисткой." },
                { who: "A", en: "Thank you so much. I'm very satisfied with the result.", ru: "Большое спасибо. Я очень довольна результатом." },
                { who: "B", en: "It was a pleasure to work with you. Could I ask you a small favour? Would you leave us a review on our website?", ru: "Было приятно с вами работать. Можно попросить вас о небольшой услуге? Оставите ли вы нам отзыв на нашем сайте?" },
                { who: "A", en: "Of course! I'll also happily recommend you to my friends.", ru: "Конечно! Я также с удовольствием порекомендую вас подругам." },
                { who: "B", en: "Thank you for your trust. We hope you'll come back for your next order.", ru: "Спасибо за доверие. Надеемся, вы вернётесь к нам за следующим заказом." }
              ],
              note: "Present Perfect в сдаче заказа: I have finished, we have checked, have you noticed, we have included."
            },
            {
              title: "Обратная связь после получения заказа",
              scene: "Вы звоните клиентке через несколько дней после сдачи заказа.",
              lines: [
                { who: "A", en: "Hello, Mrs Petrova! This is Anna from the atelier. How are you? I'm calling to ask how you like the dress.", ru: "Здравствуйте, госпожа Петрова! Это Анна из ателье. Как вы? Я звоню узнать, как вам платье." },
                { who: "B", en: "Oh, hello! I've already worn it to the wedding, and everybody loved it!", ru: "О, здравствуйте! Я уже надела его на свадьбу, и все были в восторге!" },
                { who: "A", en: "That's wonderful to hear! Have you had any problems with the fit or the care?", ru: "Очень приятно слышать! Не было ли проблем с посадкой или уходом?" },
                { who: "B", en: "No, everything was perfect. The detachable train was so practical — I took it off for dancing.", ru: "Нет, всё было идеально. Съёмный шлейф оказался очень удобным — я сняла его для танцев." },
                { who: "A", en: "I'm glad. We have worked with many brides this season, and your dress is one of our favourite projects.", ru: "Я рада. В этом сезоне мы работали со многими невестами, и ваше платье — один из наших любимых проектов." },
                { who: "B", en: "I have already recommended you to two of my friends!", ru: "Я уже порекомендовала вас двум подругам!" },
                { who: "A", en: "Thank you so much! Word of mouth means a lot to us. Could you also leave a review on our website?", ru: "Большое спасибо! Сарафанное радио для нас очень важно. Не могли бы вы также оставить отзыв на нашем сайте?" },
                { who: "B", en: "Sure, I've just written it. Five stars!", ru: "Конечно, я только что его написала. Пять звёзд!" },
                { who: "A", en: "You are very kind. As a thank you, we'd like to offer you a ten percent discount on your next order.", ru: "Вы очень добры. В знак благодарности мы хотели бы предложить вам скидку десять процентов на следующий заказ." }
              ],
              note: "Present Perfect о результате: I've already worn it, I have recommended you, I've just written it."
            }
          ],
          listening: [
            {
              id: "wife-m7-w4-l1",
              title: "Звонок клиентке после сдачи заказа",
              note: "Слушайте и запишите, что клиентка говорит о платье и что предлагает ателье.",
              script: [
                { en: "I have already worn the dress to my sister's wedding, and it was perfect.", ru: "Я уже надела платье на свадьбу сестры, и оно было идеальным." },
                { en: "The detachable train was very practical, and the care instructions were helpful.", ru: "Съёмный шлейф был очень удобным, а инструкция по уходу — полезной." },
                { en: "I have recommended your atelier to two of my friends.", ru: "Я уже порекомендовала ваше ателье двум подругам." },
                { en: "The atelier has offered me a ten percent discount on my next order as a thank you.", ru: "Ателье предложило мне скидку десять процентов на следующий заказ в знак благодарности." }
              ],
              qs: [
                { q: "Where has the client already worn the dress?", options: ["To her sister's wedding", "To a business meeting", "To a birthday party"], a: 0, explain: "I have already worn the dress to my sister's wedding." },
                { q: "What has the client done?", options: ["Left a complaint", "Recommended the atelier to two friends", "Ordered a second dress"], a: 1, explain: "I have recommended your atelier to two of my friends." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I ___ your dress. It is ready.", options: ["have finished", "finish", "finishing"], a: 0, tag: "Present Perfect", explain: "Результат сейчас → Present Perfect: have finished." },
            { type: "gap", q: "We ___ (to check) every seam twice.", a: "have checked", tag: "Present Perfect", explain: "have checked — проверили (результат)." },
            { type: "choice", q: "The fitting ___ on Tuesday.", options: ["was", "has been", "is"], a: 0, tag: "Past Simple", explain: "Конкретное время в прошлом → Past Simple: was." },
            { type: "gap", q: "The client ___ (just / to leave) a wonderful review.", a: "has just left", tag: "Present Perfect", explain: "just + Present Perfect: has just left." },
            { type: "choice", q: "We hope you are ___ with the result.", options: ["satisfied", "satisfy", "satisfying"], a: 0, tag: "Лексика", explain: "be satisfied with — быть довольным." },
            { type: "gap", q: "You can ___ the dress up on Friday. (забрать)", a: "pick", tag: "Лексика", explain: "pick up — забрать." },
            { type: "translate", q: "Я с удовольствием порекомендую вас своим друзьям.", a: "I'll happily recommend you to my friends.", accept: ["i'll happily recommend you to my friends", "i will happily recommend you to my friends"], tag: "Перевод", explain: "recommend somebody to somebody." },
            { type: "choice", q: "We grow thanks to ___ of mouth.", options: ["word", "words", "wordy"], a: 0, tag: "Лексика", explain: "word of mouth — сарафанное радио." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 7",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "What style ___ you prefer?", options: ["do", "are", "does"], a: 0, tag: "Вопросы", explain: "What style do you prefer?" },
          { type: "gap", q: "Who is the dress ___ ? (предлог)", a: "for", tag: "Вопросы", explain: "Who is the dress for?" },
          { type: "choice", q: "___ you got any reference photos?", options: ["Have", "Do", "Are"], a: 0, tag: "Вопросы", explain: "Have you got...?" },
          { type: "gap", q: "We specialize in ___ tailoring. (индивидуальный пошив)", a: "bespoke", tag: "Лексика", explain: "bespoke tailoring." },
          { type: "translate", q: "Что вы имели в виду?", a: "What did you have in mind?", accept: ["what did you have in mind"], tag: "Перевод", explain: "have in mind." },
          { type: "choice", q: "I ___ like a fitted bodice with lace sleeves.", options: ["would", "will", "do"], a: 0, tag: "would like", explain: "would like." },
          { type: "gap", q: "I'd prefer a V-neck ___ a high neckline. (предлог сравнения)", a: "to", tag: "would prefer", explain: "prefer A to B." },
          { type: "choice", q: "I'd rather ___ a detachable train than a long fixed one.", options: ["have", "to have", "having"], a: 0, tag: "would rather", explain: "would rather + глагол без to." },
          { type: "gap", q: "___ is perfect for a wedding dress and adds volume under the skirt. (тюль)", a: "tulle", tag: "Лексика", explain: "tulle." },
          { type: "choice", q: "Would you mind ___ your arms?", options: ["raising", "raise", "to raise"], a: 0, tag: "Просьбы", explain: "Would you mind + V-ing." },
          { type: "gap", q: "Could you ___ the sleeves by two centimetres? (укоротить)", a: "shorten", tag: "Лексика", explain: "shorten." },
          { type: "gap", q: "Would you mind if I ___ (to pin) the hem here? (Past Simple после if)", a: "pinned", tag: "Просьбы", explain: "Would you mind if I + Past Simple." },
          { type: "choice", q: "I ___ your dress. It is ready.", options: ["have finished", "finish", "finishing"], a: 0, tag: "Present Perfect", explain: "Результат сейчас → Present Perfect." },
          { type: "choice", q: "The fitting ___ on Tuesday.", options: ["was", "has been", "is"], a: 0, tag: "Past Simple", explain: "Конкретное время → Past Simple." },
          { type: "gap", q: "The client ___ (just / to leave) a wonderful review.", a: "has just left", tag: "Present Perfect", explain: "has just left." }
        ]
      },
      tips: [
        "На консультации задавайте открытые вопросы: What style do you prefer? Tell me about your lifestyle. Do you have any reference photos?",
        "Пожелания клиента формулируйте через would: I'd like..., I'd prefer... to..., I'd rather have... than...",
        "На примерке просьбы звучат мягко: Could you...? Would you mind + V-ing? I'd appreciate it if you could..."
      ]
    },
    {
      id: "m8",
      num: 8,
      title: "Месяц 8. Переписка и звонки с поставщиками",
      subtitle: "Запрос цен и образцов, заказ и подтверждение, претензия по качеству ткани, счета и документы",
      goal: "К концу месяца вы пишете формальные письма поставщикам, подтверждаете заказ и сроки, предъявляете претензию по качеству ткани и разбираетесь со счетами, оплатой и документами.",
      weeks: [
        {
          id: "m8w1",
          num: 1,
          title: "Неделя 1. Запрос цен и образцов",
          focus: "Formal email phrases, структура письма-запроса, 14 слов о закупке тканей",
          plan: [
            { d: "Пн", t: "Словарь: прайс-лист, минимальный заказ, опт, наличие", m: 20 },
            { d: "Вт", t: "Грамматика: формальные фразы письма-запроса", m: 20 },
            { d: "Ср", t: "Диалог 1 «Пишем письмо-запрос поставщику»", m: 20 },
            { d: "Чт", t: "Аудирование: поставщик отвечает на запрос", m: 15 },
            { d: "Пт", t: "Диалог 2 «Звонок поставщику после письма» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "price list", ipa: "/ˈpraɪs lɪst/", ru: "прайс-лист", ex: "Could you send us your latest price list?", exRu: "Не могли бы вы прислать нам ваш последний прайс-лист?", tag: "закупка" },
            { en: "sample card", ipa: "/ˈsɑːmpl kɑːd/", ru: "карточка образцов", ex: "We would like to order a sample card of your fabrics.", exRu: "Мы хотели бы заказать карточку образцов ваших тканей.", tag: "закупка" },
            { en: "minimum order", ipa: "/ˌmɪnɪməm ˈɔːdə/", ru: "минимальный заказ", ex: "What is your minimum order quantity?", exRu: "Каков ваш минимальный объём заказа?", tag: "закупка" },
            { en: "wholesale", ipa: "/ˈhəʊlseɪl/", ru: "оптовый", ex: "Could you send us your wholesale prices?", exRu: "Не могли бы вы прислать нам оптовые цены?", tag: "закупка" },
            { en: "retail", ipa: "/ˈriːteɪl/", ru: "розничный", ex: "The retail price is not included in the quotation.", exRu: "Розничная цена не включена в предложение.", tag: "закупка" },
            { en: "availability", ipa: "/əˌveɪləˈbɪləti/", ru: "наличие", ex: "Could you confirm the availability of this fabric in navy blue?", exRu: "Не могли бы вы подтвердить наличие этой ткани в тёмно-синем цвете?", tag: "закупка" },
            { en: "stock", ipa: "/stɒk/", ru: "складской запас", ex: "Is this fabric in stock?", exRu: "Эта ткань есть на складе?", tag: "закупка" },
            { en: "bulk", ipa: "/bʌlk/", ru: "крупная партия, опт", ex: "Is there a discount for bulk orders?", exRu: "Есть ли скидка на крупные партии?", tag: "закупка" },
            { en: "exclusive", ipa: "/ɪkˈskluːsɪv/", ru: "эксклюзивный", ex: "We are looking for exclusive fabrics for our atelier.", exRu: "Мы ищем эксклюзивные ткани для нашего ателье.", tag: "закупка" },
            { en: "organic", ipa: "/ɔːˈɡænɪk/", ru: "органический", ex: "Do you have certified organic cotton?", exRu: "У вас есть сертифицированный органический хлопок?", tag: "закупка" },
            { en: "brand", ipa: "/brænd/", ru: "бренд, марка", ex: "Which brands do you represent?", exRu: "Какие бренды вы представляете?", tag: "закупка" },
            { en: "manufacturer", ipa: "/ˌmænjuˈfæktʃərə/", ru: "производитель", ex: "Is it possible to contact the manufacturer directly?", exRu: "Можно ли связаться с производителем напрямую?", tag: "закупка" },
            { en: "range", ipa: "/reɪndʒ/", ru: "ассортимент, линейка", ex: "We are interested in your new range of linen fabrics.", exRu: "Нас интересует ваша новая линейка льняных тканей.", tag: "закупка" },
            { en: "prompt", ipa: "/prɒmpt/", ru: "быстрый, оперативный", ex: "Thank you for your prompt reply.", exRu: "Спасибо за ваш оперативный ответ.", tag: "закупка" }
          ],
          grammar: [
            {
              title: "Formal email phrases: письмо-запрос поставщику",
              text: "Начало: I am writing on behalf of Style Atelier. / We are interested in your range of natural fabrics.\nПросьба: Could you please send us...? / We would be grateful if you could... / We would like to receive...\nУточнение: We are particularly interested in... / Please let us know whether... / Could you confirm...?\nЗавершение: We look forward to your prompt reply. / Thank you in advance for your assistance. / Kind regards,",
              table: {
                head: ["Неформально", "Формально"],
                rows: [
                  ["Hi, send me your prices.", "Could you please send us your price list?"],
                  ["I want to know the price.", "We would like to enquire about your prices."],
                  ["Do you have samples?", "We would be grateful if you could send us a sample card."],
                  ["Thanks, bye.", "Thank you in advance. Kind regards,"]
                ]
              },
              tip: "В формальном письме — без сокращений (I'm → I am), без сленга (ASAP) и с вежливыми оборотами: Could you please..., We would be grateful if..."
            },
            {
              title: "Структура письма-запроса",
              text: "Тема: Enquiry about linen fabrics – Style Atelier.\n1. Кто мы: I am writing on behalf of Style Atelier, a sewing workshop in Kazan.\n2. Что нас интересует: We are interested in your range of linen fabrics for our summer collection.\n3. Что просим: Could you please send us your wholesale price list and a sample card? Could you also confirm the minimum order and the availability in navy blue?\n4. Срок: We would appreciate a reply by Friday.\n5. Прощание: Thank you in advance. Kind regards, Elena Ivanova.",
              tip: "Чем конкретнее запрос, тем быстрее ответ: название ткани, цвет, объём, срок — всё в одном письме списком."
            }
          ],
          dialogues: [
            {
              title: "Пишем письмо-запрос поставщику",
              scene: "Вы составляете письмо поставщику льняных тканей и читаете его вслух.",
              lines: [
                { who: "A", en: "Subject: Enquiry about linen fabrics – Style Atelier.", ru: "Тема: Запрос о льняных тканях — Style Atelier." },
                { who: "A", en: "Dear Mr Brown,", ru: "Уважаемый господин Браун," },
                { who: "A", en: "I am writing on behalf of Style Atelier, a sewing workshop in Kazan.", ru: "Я пишу от имени Style Atelier, швейной мастерской в Казани." },
                { who: "A", en: "We are interested in your new range of linen fabrics for our summer collection.", ru: "Нас интересует ваша новая линейка льняных тканей для нашей летней коллекции." },
                { who: "B", en: "Good. Now ask for the documents.", ru: "Хорошо. Теперь попроси документы." },
                { who: "A", en: "Could you please send us your wholesale price list and a sample card of the linen range?", ru: "Не могли бы вы прислать нам оптовый прайс-лист и карточку образцов льняной линейки?" },
                { who: "B", en: "Add the questions about the order.", ru: "Добавь вопросы о заказе." },
                { who: "A", en: "We would also like to know your minimum order quantity and whether the white linen is in stock. Is there a discount for bulk orders?", ru: "Мы также хотели бы узнать минимальный объём заказа и есть ли белый лён на складе. Есть ли скидка на крупные партии?" },
                { who: "B", en: "Perfect. And finish with a deadline and a formal sign-off.", ru: "Отлично. И закончи сроком и формальной подписью." },
                { who: "A", en: "We would appreciate a prompt reply by Friday. Thank you in advance. Kind regards, Elena Ivanova.", ru: "Будем признательны за оперативный ответ до пятницы. Заранее спасибо. С уважением, Елена Иванова." }
              ],
              note: "Каркас запроса: кто мы → что нас интересует → что просим → срок → Kind regards."
            },
            {
              title: "Звонок поставщику после письма",
              scene: "Поставщик не ответил на письмо, вы звоните ему, чтобы уточнить цены и наличие.",
              lines: [
                { who: "A", en: "Good morning, this is Elena from Style Atelier. I sent you an enquiry about linen fabrics on Monday.", ru: "Доброе утро, это Елена из Style Atelier. В понедельник я отправила вам запрос о льняных тканях." },
                { who: "B", en: "Good morning! Yes, we have received your enquiry. I was just going to reply today.", ru: "Доброе утро! Да, мы получили ваш запрос. Я как раз собирался ответить сегодня." },
                { who: "A", en: "Great. Could you tell me your minimum order quantity for linen?", ru: "Отлично. Не могли бы вы сказать, каков ваш минимальный заказ на лён?" },
                { who: "B", en: "The minimum order is fifty metres per colour. We also offer wholesale prices from two hundred metres.", ru: "Минимальный заказ — пятьдесят метров на цвет. Мы также предлагаем оптовые цены от двухсот метров." },
                { who: "A", en: "Is the white linen in stock at the moment?", ru: "Белый лён сейчас есть на складе?" },
                { who: "B", en: "Yes, it is in stock. The navy blue linen is on backorder until June.", ru: "Да, он есть на складе. Тёмно-синий лён будет в наличии только в июне." },
                { who: "A", en: "I see. Is there a discount for bulk orders?", ru: "Понятно. Есть ли скидка на крупные партии?" },
                { who: "B", en: "Yes, five percent from three hundred metres. And could you send us your company details for the price list?", ru: "Да, пять процентов от трёхсот метров. И не могли бы вы прислать реквизиты вашей компании для прайс-листа?" },
                { who: "A", en: "Of course. I'll send them right after our call. Thank you for your prompt answer.", ru: "Конечно. Я пришлю их сразу после нашего разговора. Спасибо за оперативный ответ." }
              ],
              note: "В звонке используйте те же вежливые формулы: Could you tell me...? Could you send...? Thank you for your prompt answer."
            }
          ],
          listening: [
            {
              id: "wife-m8-w1-l1",
              title: "Поставщик отвечает на запрос",
              note: "Слушайте и запишите условия поставщика: минимальный заказ и скидку.",
              script: [
                { en: "Thank you for your enquiry about our linen range. We are pleased to send you our wholesale price list.", ru: "Спасибо за ваш запрос о нашей льняной линейке. Мы рады прислать вам оптовый прайс-лист." },
                { en: "The minimum order is fifty metres per colour, and the white and beige linen is in stock.", ru: "Минимальный заказ — пятьдесят метров на цвет, белый и бежевый лён есть на складе." },
                { en: "We offer a five percent discount for bulk orders from three hundred metres.", ru: "Мы предлагаем скидку пять процентов на крупные партии от трёхсот метров." },
                { en: "We would be grateful if you could confirm your interest by Friday.", ru: "Будем признательны, если вы подтвердите свою заинтересованность до пятницы." }
              ],
              qs: [
                { q: "What is the minimum order?", options: ["20 metres per colour", "50 metres per colour", "300 metres per colour"], a: 1, explain: "The minimum order is fifty metres per colour." },
                { q: "From how many metres is the bulk discount available?", options: ["From 200 metres", "From 300 metres", "From 500 metres"], a: 1, explain: "a five percent discount for bulk orders from three hundred metres." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I am writing to ___ about your range of linen fabrics.", options: ["enquire", "enquiry", "enquiring"], a: 0, tag: "Переписка", explain: "to enquire about — осведомиться о." },
            { type: "gap", q: "We would be ___ if you could send us your price list. (признательны)", a: "grateful", tag: "Переписка", explain: "We would be grateful if you could..." },
            { type: "choice", q: "What is your ___ order quantity?", options: ["minimum", "minor", "minimize"], a: 0, tag: "Лексика", explain: "minimum order — минимальный заказ." },
            { type: "gap", q: "Could you confirm the ___ of this fabric in navy blue? (наличие)", a: "availability", tag: "Лексика", explain: "availability — наличие." },
            { type: "choice", q: "Is there a discount for ___ orders?", options: ["bulk", "bulky", "bulked"], a: 0, tag: "Лексика", explain: "bulk orders — крупные партии." },
            { type: "gap", q: "We are looking for ___ fabrics that no other atelier has. (эксклюзивные)", a: "exclusive", tag: "Лексика", explain: "exclusive — эксклюзивные." },
            { type: "translate", q: "Не могли бы вы прислать нам карточку образцов?", a: "Could you please send us a sample card?", accept: ["could you please send us a sample card", "could you send us a sample card", "could you please send us your sample card"], tag: "Перевод", explain: "sample card — карточка образцов." },
            { type: "choice", q: "Thank you in advance for your ___ reply.", options: ["prompt", "promptly", "prompted"], a: 0, tag: "Лексика", explain: "prompt reply — оперативный ответ." }
          ]
        },
        {
          id: "m8w2",
          num: 2,
          title: "Неделя 2. Заказ и подтверждение",
          focus: "Future arrangements в переписке, 14 слов о заказе и поставке",
          plan: [
            { d: "Пн", t: "Словарь: заказ на закупку, счёт-проформа, предоплата, трекинг", m: 20 },
            { d: "Вт", t: "Грамматика: Future arrangements (Present Continuous, going to, will, Present Simple)", m: 20 },
            { d: "Ср", t: "Диалог 1 «Подтверждение заказа»", m: 20 },
            { d: "Чт", t: "Аудирование: подтверждение заказа по телефону", m: 15 },
            { d: "Пт", t: "Диалог 2 «Частичная отгрузка и товар под заказ» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "purchase order", ipa: "/ˈpɜːtʃəs ˌɔːdə/", ru: "заказ на закупку", ex: "Please find attached our purchase order number 458.", exRu: "В приложении — наш заказ на закупку номер 458.", tag: "заказ" },
            { en: "order confirmation", ipa: "/ˌɔːdə ˌkɒnfəˈmeɪʃn/", ru: "подтверждение заказа", ex: "We are waiting for the order confirmation from the supplier.", exRu: "Мы ждём подтверждения заказа от поставщика.", tag: "заказ" },
            { en: "proforma invoice", ipa: "/prəˌfɔːmə ˈɪnvɔɪs/", ru: "счёт-проформа", ex: "Could you issue a proforma invoice for the advance payment?", exRu: "Не могли бы вы выставить счёт-проформу для предоплаты?", tag: "заказ" },
            { en: "deposit", ipa: "/dɪˈpɒzɪt/", ru: "депозит, обеспечительный платёж", ex: "We are going to pay a thirty percent deposit.", exRu: "Мы собираемся внести депозит тридцать процентов.", tag: "заказ" },
            { en: "advance payment", ipa: "/ədˈvɑːns ˌpeɪmənt/", ru: "предоплата", ex: "The advance payment will be made on Monday.", exRu: "Предоплата будет внесена в понедельник.", tag: "заказ" },
            { en: "delivery date", ipa: "/dɪˈlɪvəri deɪt/", ru: "дата поставки", ex: "Could you confirm the delivery date?", exRu: "Не могли бы вы подтвердить дату поставки?", tag: "заказ" },
            { en: "partial shipment", ipa: "/ˌpɑːʃl ˈʃɪpmənt/", ru: "частичная отгрузка", ex: "Is a partial shipment possible?", exRu: "Возможна ли частичная отгрузка?", tag: "заказ" },
            { en: "backorder", ipa: "/ˈbækɔːdə/", ru: "отложенный заказ, товар под заказ", ex: "The navy linen is on backorder until June.", exRu: "Тёмно-синий лён будет в наличии только в июне.", tag: "заказ" },
            { en: "out of stock", ipa: "/ˌaʊt əv ˈstɒk/", ru: "нет в наличии", ex: "The white silk is out of stock at the moment.", exRu: "Белого шёлка сейчас нет в наличии.", tag: "заказ" },
            { en: "restock", ipa: "/ˌriːˈstɒk/", ru: "пополнить запас", ex: "The fabric will be restocked next week.", exRu: "Ткань поступит на склад на следующей неделе.", tag: "заказ" },
            { en: "turnaround", ipa: "/ˈtɜːnəraʊnd/", ru: "время выполнения заказа", ex: "The turnaround time for printing is ten days.", exRu: "Срок выполнения печати — десять дней.", tag: "заказ" },
            { en: "courier", ipa: "/ˈkʊriə/", ru: "курьер", ex: "We are sending the samples by courier today.", exRu: "Мы отправляем образцы курьером сегодня.", tag: "заказ" },
            { en: "tracking number", ipa: "/ˈtrækɪŋ ˌnʌmbə/", ru: "трекинг-номер", ex: "Could you send us the tracking number?", exRu: "Не могли бы вы прислать нам трекинг-номер?", tag: "заказ" },
            { en: "reserve", ipa: "/rɪˈzɜːv/", ru: "зарезервировать", ex: "Could you reserve twenty metres for us until Friday?", exRu: "Не могли бы вы зарезервировать двадцать метров для нас до пятницы?", tag: "заказ" }
          ],
          grammar: [
            {
              title: "Future arrangements в переписке с поставщиком",
              text: "Present Continuous — договорённость на конкретное время:\nWe are sending the purchase order today.\nThe supplier is delivering the first batch on Monday.\nAre you shipping the samples this week?\n\nbe going to — намерение:\nWe are going to pay the deposit on Friday.\n\nwill — обещание или решение сейчас:\nI'll send you the tracking number as soon as the parcel is collected.\n\nPresent Simple — расписание:\nThe courier collects parcels at 5 p.m. The new batch arrives on Monday.",
              table: {
                head: ["Форма", "Когда", "Пример"],
                rows: [
                  ["Present Continuous", "договорённость", "We are sending the order today."],
                  ["be going to", "намерение", "We are going to pay the deposit on Friday."],
                  ["will", "обещание", "I'll send you the tracking number."],
                  ["Present Simple", "расписание", "The courier collects parcels at 5 p.m."]
                ]
              },
              tip: "В подтверждении заказа Present Continuous звучит как конкретная договорённость: We are dispatching your order on Monday."
            },
            {
              title: "Подтверждение заказа: фразы письма",
              text: "Thank you for your order No. 458.\nWe are pleased to confirm your order for 150 metres of linen.\nWe are going to dispatch the goods on Monday.\nThe tracking number will be sent to you by email.\nPlease find attached the proforma invoice for the advance payment.\nThe advance payment should be made within five working days.\nWe look forward to your confirmation.",
              tip: "Подтверждение заказа — это короткое письмо: что заказано, когда отгрузим, что во вложении, к какому сроку оплата."
            }
          ],
          dialogues: [
            {
              title: "Подтверждение заказа",
              scene: "Поставщик присылает подтверждение заказа на льняные ткани. Вы читаете письмо и обсуждаете его.",
              lines: [
                { who: "A", en: "Subject: Order confirmation No. 458 – Style Atelier.", ru: "Тема: Подтверждение заказа № 458 — Style Atelier." },
                { who: "A", en: "Dear Ms Ivanova,", ru: "Уважаемая госпожа Иванова," },
                { who: "A", en: "Thank you for your purchase order. We are pleased to confirm your order for 150 metres of linen in three colours.", ru: "Спасибо за ваш заказ. Мы рады подтвердить заказ на 150 метров льна трёх цветов." },
                { who: "B", en: "Good. When are they going to dispatch the goods?", ru: "Хорошо. Когда они собираются отгрузить товар?" },
                { who: "A", en: "«We are dispatching the goods on Monday, and the tracking number will be sent to you by email.»", ru: "«Мы отгружаем товар в понедельник, а трекинг-номер будет отправлен вам по электронной почте»." },
                { who: "B", en: "And what about the payment?", ru: "А что с оплатой?" },
                { who: "A", en: "«Please find attached the proforma invoice for the advance payment. The advance payment should be made within five working days.»", ru: "«В приложении — счёт-проформа для предоплаты. Предоплата должна быть внесена в течение пяти рабочих дней»." },
                { who: "B", en: "So we are paying the deposit on Friday, right?", ru: "Значит, мы платим депозит в пятницу, верно?" },
                { who: "A", en: "Yes, we are going to pay it on Friday. And they are delivering the first batch on the 10th of June. The delivery date is confirmed.", ru: "Да, мы собираемся оплатить его в пятницу. А первую партию они доставляют 10 июня. Дата поставки подтверждена." }
              ],
              note: "Подтверждение заказа: are dispatching, will be sent, should be made — договорённость, обещание и обязанность."
            },
            {
              title: "Частичная отгрузка и товар под заказ",
              scene: "Часть тканей закончилась на складе. Вы звоните поставщику, чтобы договориться о частичной отгрузке.",
              lines: [
                { who: "A", en: "Good afternoon! I'm calling about our order 458. Is everything ready for dispatch?", ru: "Добрый день! Я звоню по поводу нашего заказа 458. Всё готово к отгрузке?" },
                { who: "B", en: "Almost. The white and beige linen is in stock, but the navy linen is out of stock at the moment.", ru: "Почти. Белый и бежевый лён есть на складе, но тёмно-синего льна сейчас нет в наличии." },
                { who: "A", en: "Oh no. When will it be restocked?", ru: "О нет. Когда он поступит на склад?" },
                { who: "B", en: "The navy linen is on backorder until the 5th of June. We are restocking it next week.", ru: "Тёмно-синий лён будет в наличии только 5 июня. Мы пополним запас на следующей неделе." },
                { who: "A", en: "We need the white and beige fabric earlier. Is a partial shipment possible?", ru: "Белая и бежевая ткань нужна нам раньше. Возможна ли частичная отгрузка?" },
                { who: "B", en: "Yes, of course. We are sending the white and beige linen by courier tomorrow, and I'll send you the tracking number in the evening.", ru: "Да, конечно. Мы отправляем белый и бежевый лён курьером завтра, а вечером я пришлю вам трекинг-номер." },
                { who: "A", en: "Great. And could you reserve the navy linen for us until the 5th of June?", ru: "Отлично. А не могли бы вы зарезервировать тёмно-синий лён для нас до 5 июня?" },
                { who: "B", en: "Certainly. I'll reserve twenty metres for you. The turnaround time for your printed fabric is ten days, so it will be ready by the 15th of June.", ru: "Конечно. Я зарезервирую для вас двадцать метров. Срок выполнения печати вашей ткани — десять дней, так что она будет готова к 15 июня." },
                { who: "A", en: "Thank you. Please confirm it by email.", ru: "Спасибо. Пожалуйста, подтвердите это письмом." }
              ],
              note: "Договорённости: are sending, are restocking, will be ready, I'll reserve — Present Continuous, will и расписание."
            }
          ],
          listening: [
            {
              id: "wife-m8-w2-l1",
              title: "Подтверждение заказа по телефону",
              note: "Слушайте и запишите, когда отгрузят заказ и когда нужно оплатить счёт.",
              script: [
                { en: "We are pleased to confirm your order for 150 metres of linen.", ru: "Мы рады подтвердить ваш заказ на 150 метров льна." },
                { en: "We are dispatching the goods on Monday and will send you the tracking number by email.", ru: "Мы отгружаем товар в понедельник и пришлём вам трекинг-номер по электронной почте." },
                { en: "The advance payment should be made within five working days after the proforma invoice is issued.", ru: "Предоплата должна быть внесена в течение пяти рабочих дней после выставления счёта-проформы." },
                { en: "The navy linen is out of stock, so it will be delivered as a partial shipment in June.", ru: "Тёмно-синий лён отсутствует на складе, поэтому он будет поставлен отдельной частичной отгрузкой в июне." }
              ],
              qs: [
                { q: "When are the goods dispatched?", options: ["On Monday", "On Friday", "In June"], a: 0, explain: "We are dispatching the goods on Monday." },
                { q: "What will happen with the navy linen?", options: ["It is cancelled", "It will be delivered as a partial shipment in June", "It will be replaced with beige linen"], a: 1, explain: "it will be delivered as a partial shipment in June." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "We ___ sending the purchase order today.", options: ["are", "is", "do"], a: 0, tag: "Future", explain: "Present Continuous для договорённости: are sending." },
            { type: "gap", q: "The supplier ___ (to deliver) the first batch on Monday. (договорённость)", a: "is delivering", tag: "Future", explain: "Present Continuous: is delivering." },
            { type: "choice", q: "We ___ going to pay the deposit on Friday.", options: ["are", "is", "will"], a: 0, tag: "Future", explain: "be going to: are going to pay." },
            { type: "gap", q: "The white silk is out ___ stock at the moment. (из)", a: "of", tag: "Лексика", explain: "out of stock — нет в наличии." },
            { type: "choice", q: "Could you ___ twenty metres for us until Friday?", options: ["reserve", "reserved", "reserving"], a: 0, tag: "Лексика", explain: "reserve — зарезервировать." },
            { type: "gap", q: "The ordered fabric is on ___ until June. (отложенный заказ)", a: "backorder", tag: "Лексика", explain: "on backorder — под заказ, временно отсутствует." },
            { type: "translate", q: "Не могли бы вы прислать нам трекинг-номер?", a: "Could you send us the tracking number?", accept: ["could you send us the tracking number", "could you send us the tracking number please", "could you please send us the tracking number"], tag: "Перевод", explain: "tracking number — трекинг-номер." },
            { type: "choice", q: "Please find attached our purchase ___ number 458.", options: ["order", "orders", "ordering"], a: 0, tag: "Лексика", explain: "purchase order — заказ на закупку." }
          ]
        },
        {
          id: "m8w3",
          num: 3,
          title: "Неделя 3. Претензия по качеству ткани",
          focus: "Passive voice в претензии, 14 слов о дефектах ткани",
          plan: [
            { d: "Пн", t: "Словарь: разнооттеночность, затек краски, осыпание, недомер", m: 20 },
            { d: "Вт", t: "Грамматика: пассив во временах, фразы претензии и ответа", m: 20 },
            { d: "Ср", t: "Диалог 1 «Письмо-претензия по качеству»", m: 20 },
            { d: "Чт", t: "Аудирование: претензия по качеству ткани", m: 15 },
            { d: "Пт", t: "Диалог 2 «Поставщик отвечает на претензию» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "shade variation", ipa: "/ˈʃeɪd ˌveəriˈeɪʃn/", ru: "разнооттеночность", ex: "There is a shade variation between the rolls.", exRu: "Между рулонами есть разнооттеночность.", tag: "качество" },
            { en: "colour fastness", ipa: "/ˈkʌlə ˌfɑːstnəs/", ru: "устойчивость окраски", ex: "Please check the colour fastness of the dye.", exRu: "Пожалуйста, проверьте устойчивость красителя.", tag: "качество" },
            { en: "run", ipa: "/rʌn/", ru: "затек краски; линять", ex: "The dye ran in the first wash.", exRu: "Краска потекла при первой стирке.", tag: "качество" },
            { en: "tear", ipa: "/teə/", ru: "рваться; разрыв", ex: "The fabric tears easily along the seam.", exRu: "Ткань легко рвётся по шву.", tag: "качество" },
            { en: "fray", ipa: "/freɪ/", ru: "осыпаться (о ткани)", ex: "The raw edges fray badly.", exRu: "Срезы сильно осыпаются.", tag: "качество" },
            { en: "uneven", ipa: "/ʌnˈiːvn/", ru: "неровный", ex: "The weave is uneven in several places.", exRu: "Переплетение неровное в нескольких местах.", tag: "качество" },
            { en: "contaminated", ipa: "/kənˈtæmɪneɪtɪd/", ru: "загрязнённый", ex: "Several rolls were contaminated with oil.", exRu: "Несколько рулонов были загрязнены маслом.", tag: "качество" },
            { en: "wrong width", ipa: "/ˌrɒŋ ˈwɪdθ/", ru: "неверная ширина", ex: "The fabric was delivered in the wrong width.", exRu: "Ткань была поставлена неверной ширины.", tag: "качество" },
            { en: "short length", ipa: "/ˌʃɔːt ˈleŋθ/", ru: "недомер по длине", ex: "One roll has a short length of two metres.", exRu: "В одном рулоне недомер два метра.", tag: "качество" },
            { en: "return", ipa: "/rɪˈtɜːn/", ru: "вернуть", ex: "We would like to return the damaged rolls.", exRu: "Мы хотели бы вернуть повреждённые рулоны.", tag: "качество" },
            { en: "replacement", ipa: "/rɪˈpleɪsmənt/", ru: "замена", ex: "We request a replacement for the three damaged rolls.", exRu: "Мы просим заменить три повреждённых рулона.", tag: "качество" },
            { en: "credit note", ipa: "/ˈkredɪt nəʊt/", ru: "кредит-нота (документ на возврат)", ex: "Could you issue a credit note for the short length?", exRu: "Не могли бы вы выставить кредит-ноту за недомер?", tag: "качество" },
            { en: "compensation", ipa: "/ˌkɒmpenˈseɪʃn/", ru: "компенсация", ex: "We expect compensation for the rejected fabric.", exRu: "Мы ожидаем компенсацию за забракованную ткань.", tag: "качество" },
            { en: "quality claim", ipa: "/ˈkwɒləti kleɪm/", ru: "претензия по качеству", ex: "We are writing to make a quality claim on order 458.", exRu: "Мы пишем, чтобы предъявить претензию по качеству заказа 458.", tag: "качество" }
          ],
          grammar: [
            {
              title: "Passive voice в претензии по качеству",
              text: "Past Simple Passive: The wrong fabric was delivered on Monday. Three rolls were contaminated with oil.\nPresent Perfect Passive: The rolls have been contaminated during packing. The dye has not been fixed properly.\nPresent Continuous Passive: The fabric is being checked by our technologist now.\nModal Passive: The replacement must be sent by Friday. The credit note should be issued this week.",
              table: {
                head: ["Время", "Пассив", "Пример"],
                rows: [
                  ["Past Simple", "was / were + V3", "The wrong fabric was delivered on Monday."],
                  ["Present Perfect", "have / has been + V3", "The rolls have been contaminated during packing."],
                  ["Present Continuous", "am / is / are being + V3", "The fabric is being checked by our technologist."],
                  ["Modal", "modal + be + V3", "The replacement must be sent by Friday."]
                ]
              },
              tip: "В претензии пассив звучит объективно: не «вы прислали брак», а The rolls have been contaminated during packing."
            },
            {
              title: "Фразы письма-претензии и ответа",
              text: "Претензия:\nWe are writing to make a quality claim on order No. 458.\nUnfortunately, the fabric does not meet our requirements.\nThere is a shade variation between the rolls, and one roll has a short length of two metres.\nPlease find attached photos of the defects.\nWe request a replacement or a credit note.\nWe look forward to your prompt reply.\n\nОтвет поставщика:\nThank you for bringing this to our attention.\nWe are sorry to hear that the fabric does not meet your requirements.\nThe issue has been passed to our quality department.\nWe will send a replacement on Monday and issue a credit note for the short length.\nPlease accept our apologies for the inconvenience.",
              tip: "Претензия: факт → доказательства (фото, номера рулонов) → требование (замена, кредит-нота, компенсация) → срок ответа."
            }
          ],
          dialogues: [
            {
              title: "Письмо-претензия по качеству",
              scene: "Вы получили партию льна с дефектами и читаете вслух письмо-претензию поставщику.",
              lines: [
                { who: "A", en: "Subject: Quality claim – Order 458 – Linen fabrics.", ru: "Тема: Претензия по качеству — заказ 458 — льняные ткани." },
                { who: "A", en: "Dear Mr Brown,", ru: "Уважаемый господин Браун," },
                { who: "A", en: "We are writing to make a quality claim on order 458, which was delivered on the 3rd of June.", ru: "Мы пишем, чтобы предъявить претензию по качеству заказа 458, который был доставлен 3 июня." },
                { who: "A", en: "Unfortunately, the fabric does not meet our requirements. There is a clear shade variation between the rolls.", ru: "К сожалению, ткань не соответствует нашим требованиям. Между рулонами явная разнооттеночность." },
                { who: "B", en: "Anything else?", ru: "Что-то ещё?" },
                { who: "A", en: "Yes. Three rolls were contaminated with oil during packing, and one roll has a short length of two metres.", ru: "Да. Три рулона были загрязнены маслом при упаковке, а в одном рулоне недомер два метра." },
                { who: "B", en: "And what do we request?", ru: "И что мы требуем?" },
                { who: "A", en: "We would like to return the damaged rolls. We request a replacement for the contaminated rolls and a credit note for the short length.", ru: "Мы хотели бы вернуть повреждённые рулоны. Мы просим замену загрязнённых рулонов и кредит-ноту за недомер." },
                { who: "B", en: "Good. Add photos and a deadline.", ru: "Хорошо. Добавь фото и срок." },
                { who: "A", en: "Please find attached photos of the defects. We look forward to your prompt reply by the 10th of June.", ru: "В приложении — фотографии дефектов. Ждём вашего оперативного ответа до 10 июня." }
              ],
              note: "Пассив в претензии: was delivered, were contaminated, has a short length — факты без эмоций."
            },
            {
              title: "Поставщик отвечает на претензию",
              scene: "Поставщик звонит вам после получения претензии: извиняется и предлагает решение.",
              lines: [
                { who: "A", en: "Good afternoon, Ms Ivanova. I'm calling about your quality claim on order 458.", ru: "Добрый день, госпожа Иванова. Я звоню по поводу вашей претензии по качеству заказа 458." },
                { who: "B", en: "Yes, we sent it yesterday. What have you found out?", ru: "Да, мы отправили её вчера. Что вы выяснили?" },
                { who: "A", en: "Thank you for bringing this to our attention. We are sorry to hear that the fabric does not meet your requirements. The issue has been passed to our quality department.", ru: "Спасибо, что сообщили нам об этом. Нам жаль, что ткань не соответствует вашим требованиям. Вопрос передан в наш отдел качества." },
                { who: "B", en: "And what is the result?", ru: "И каков результат?" },
                { who: "A", en: "Our technologist has checked the rolls: the dye has not been fixed properly on two of them. A replacement will be sent to you on Monday.", ru: "Наш технолог проверил рулоны: на двух из них краситель был закреплён неправильно. Замена будет отправлена вам в понедельник." },
                { who: "B", en: "And the short length and the contaminated rolls?", ru: "А недомер и загрязнённые рулоны?" },
                { who: "A", en: "We will issue a credit note for the short length today, and we are collecting the contaminated rolls by courier tomorrow.", ru: "Кредит-ноту за недомер мы выставим сегодня, а загрязнённые рулоны заберёт курьер завтра." },
                { who: "B", en: "Will there be any compensation?", ru: "Будет ли какая-то компенсация?" },
                { who: "A", en: "Yes, we are ready to discuss compensation for the delay. Please accept our apologies for the inconvenience.", ru: "Да, мы готовы обсудить компенсацию за задержку. Пожалуйста, примите наши извинения за неудобства." }
              ],
              note: "Ответ поставщика: Thank you for bringing this to our attention → has been passed → has not been fixed → will be sent → credit note."
            }
          ],
          listening: [
            {
              id: "wife-m8-w3-l1",
              title: "Претензия по качеству ткани",
              note: "Слушайте и запишите, какие дефекты найдены и что предлагает поставщик.",
              script: [
                { en: "The fabric has been checked by our technologist, and a shade variation was found between the rolls.", ru: "Ткань проверил наш технолог, и между рулонами была обнаружена разнооттеночность." },
                { en: "Three rolls have been contaminated during packing, and one roll has a short length.", ru: "Три рулона были загрязнены при упаковке, а в одном рулоне недомер." },
                { en: "A replacement will be sent on Monday, and a credit note will be issued for the short length.", ru: "Замена будет отправлена в понедельник, а за недомер будет выставлена кредит-нота." },
                { en: "We sincerely apologize for the inconvenience and are ready to discuss compensation.", ru: "Мы искренне извиняемся за неудобства и готовы обсудить компенсацию." }
              ],
              qs: [
                { q: "What was found between the rolls?", options: ["A shade variation", "A wrong width", "A colour fastness problem"], a: 0, explain: "a shade variation was found between the rolls." },
                { q: "What will be sent on Monday?", options: ["A credit note", "A replacement", "An invoice"], a: 1, explain: "A replacement will be sent on Monday." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The wrong fabric ___ delivered on Monday.", options: ["was", "were", "is"], a: 0, tag: "Пассив", explain: "The fabric → was delivered." },
            { type: "gap", q: "The rolls ___ (to contaminate) during packing. (Present Perfect Passive)", a: "have been contaminated", tag: "Пассив", explain: "have been contaminated." },
            { type: "choice", q: "The fabric ___ by our technologist at the moment.", options: ["is being checked", "is checking", "checks"], a: 0, tag: "Пассив", explain: "Present Continuous Passive: is being checked." },
            { type: "gap", q: "There is a shade ___ between the rolls. (разнооттеночность)", a: "variation", tag: "Лексика", explain: "shade variation." },
            { type: "choice", q: "The raw edges ___ badly after washing.", options: ["fray", "frays", "fraying"], a: 0, tag: "Лексика", explain: "edges (мн. ч.) → fray." },
            { type: "gap", q: "Could you issue a ___ note for the short length? (кредит-нота)", a: "credit", tag: "Лексика", explain: "credit note." },
            { type: "translate", q: "Мы хотели бы вернуть повреждённые рулоны.", a: "We would like to return the damaged rolls.", accept: ["we would like to return the damaged rolls"], tag: "Перевод", explain: "would like to return." },
            { type: "choice", q: "We are writing to make a quality ___ on order 458.", options: ["claim", "claims", "claimed"], a: 0, tag: "Лексика", explain: "make a quality claim — предъявить претензию по качеству." }
          ]
        },
        {
          id: "m8w4",
          num: 4,
          title: "Неделя 4. Счета, оплата, документы",
          focus: "Modals of obligation, фразы для переписки об оплате, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: срок оплаты, реквизиты, остаток, таможня, сертификат", m: 20 },
            { d: "Вт", t: "Грамматика: must / have to / should / need to / don't have to / mustn't", m: 20 },
            { d: "Ср", t: "Диалог 1 «Счёт и подтверждение оплаты»", m: 20 },
            { d: "Чт", t: "Аудирование: бухгалтер о счёте", m: 15 },
            { d: "Пт", t: "Диалог 2 «Посылка на таможне» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 8", m: 30 }
          ],
          vocab: [
            { en: "due date", ipa: "/ˈdjuː deɪt/", ru: "срок оплаты", ex: "The due date is the 25th of May.", exRu: "Срок оплаты — 25 мая.", tag: "оплата" },
            { en: "bank details", ipa: "/ˈbæŋk ˌdiːteɪlz/", ru: "банковские реквизиты", ex: "Please check the bank details in the invoice.", exRu: "Пожалуйста, проверьте банковские реквизиты в счёте.", tag: "оплата" },
            { en: "transfer", ipa: "/ˈtrænsfɜː/", ru: "банковский перевод", ex: "The payment will be made by bank transfer.", exRu: "Оплата будет произведена банковским переводом.", tag: "оплата" },
            { en: "receipt", ipa: "/rɪˈsiːt/", ru: "квитанция, подтверждение оплаты", ex: "Please send us a receipt after the payment.", exRu: "Пожалуйста, пришлите нам подтверждение оплаты после платежа.", tag: "оплата" },
            { en: "balance", ipa: "/ˈbæləns/", ru: "остаток суммы", ex: "The remaining balance must be paid before shipment.", exRu: "Остаток суммы должен быть оплачен до отгрузки.", tag: "оплата" },
            { en: "overdue", ipa: "/ˌəʊvəˈdjuː/", ru: "просроченный", ex: "The invoice is overdue by ten days.", exRu: "Счёт просрочен на десять дней.", tag: "оплата" },
            { en: "late fee", ipa: "/ˈleɪt fiː/", ru: "пеня за просрочку", ex: "A late fee may be charged for overdue payments.", exRu: "За просроченные платежи может взиматься пеня.", tag: "оплата" },
            { en: "VAT", ipa: "/ˌviː eɪ ˈtiː/", ru: "НДС", ex: "The prices are quoted excluding VAT.", exRu: "Цены указаны без НДС.", tag: "оплата" },
            { en: "customs", ipa: "/ˈkʌstəmz/", ru: "таможня", ex: "The parcel is held at customs.", exRu: "Посылка задержана на таможне.", tag: "документы" },
            { en: "customs declaration", ipa: "/ˈkʌstəmz ˌdekləˈreɪʃn/", ru: "таможенная декларация", ex: "We need a customs declaration for the shipment.", exRu: "Нам нужна таможенная декларация на отгрузку.", tag: "документы" },
            { en: "packing list", ipa: "/ˈpækɪŋ lɪst/", ru: "упаковочный лист", ex: "Please attach the packing list to the parcel.", exRu: "Пожалуйста, приложите упаковочный лист к посылке.", tag: "документы" },
            { en: "certificate of origin", ipa: "/səˌtɪfɪkət əv ˈɒrɪdʒɪn/", ru: "сертификат происхождения", ex: "Please send the certificate of origin with the documents.", exRu: "Пожалуйста, пришлите сертификат происхождения вместе с документами.", tag: "документы" },
            { en: "original", ipa: "/əˈrɪdʒɪnl/", ru: "оригинал", ex: "We need the original invoice, not a copy.", exRu: "Нам нужен оригинал счёта, а не копия.", tag: "документы" },
            { en: "scan", ipa: "/skæn/", ru: "скан; сканировать", ex: "Please send a scan of the signed invoice.", exRu: "Пожалуйста, пришлите скан подписанного счёта.", tag: "документы" }
          ],
          grammar: [
            {
              title: "Modals of obligation в переписке об оплате",
              text: "must — строгое требование: The invoice must be paid within 30 days. The balance must be paid before shipment.\nhave to — вынужденная обязанность: The buyer has to pay the advance payment before dispatch.\nshould — рекомендация: You should check the bank details before transferring.\nneed to — необходимость: We need to receive the original invoice for accounting.\ndon't have to — не обязательно: You don't have to send the paper original; a scan is enough.\nmustn't — запрещено: You mustn't change the payment purpose in the bank transfer.",
              table: {
                head: ["Модальный глагол", "Значение", "Пример"],
                rows: [
                  ["must", "строгое требование", "The invoice must be paid within 30 days."],
                  ["have to", "обязанность", "The buyer has to pay the advance payment."],
                  ["should", "рекомендация", "You should check the bank details."],
                  ["need to", "необходимость", "We need to receive the original invoice."],
                  ["don't have to", "не обязательно", "You don't have to send the paper original."],
                  ["mustn't", "запрещено", "You mustn't change the payment purpose."]
                ]
              },
              tip: "mustn't = запрещено, don't have to = не обязательно. В переписке об оплате это принципиально разные вещи."
            },
            {
              title: "Фразы для переписки об оплате и документах",
              text: "Please find attached invoice No. 245 for 4,500 euros.\nPayment is due within 30 days from the date of the invoice.\nPlease make the payment by bank transfer to the account below.\nCould you send us a scan of the signed delivery note?\nWe confirm receipt of your payment. Thank you.\nWe have not received the payment yet; could you check with your accounts department?\nPlease note that the parcel is held at customs until the certificate of origin is provided.",
              tip: "Письмо об оплате: что во вложении → сумма → срок → способ оплаты → что нужно от получателя."
            }
          ],
          dialogues: [
            {
              title: "Счёт и подтверждение оплаты",
              scene: "Поставщик присылает счёт. Вы уточняете детали, а затем подтверждаете оплату.",
              lines: [
                { who: "A", en: "Subject: Invoice 245 – Order 458.", ru: "Тема: Счёт 245 — заказ 458." },
                { who: "A", en: "Dear Ms Ivanova,", ru: "Уважаемая госпожа Иванова," },
                { who: "A", en: "Please find attached invoice No. 245 for 4,500 euros.", ru: "В приложении — счёт № 245 на 4 500 евро." },
                { who: "B", en: "Does the amount include VAT?", ru: "Сумма включает НДС?" },
                { who: "A", en: "It says: «The prices are quoted excluding VAT. VAT must be added to the invoice.»", ru: "Там сказано: «Цены указаны без НДС. НДС должен быть добавлен в счёт»." },
                { who: "B", en: "And when is the payment due?", ru: "А какой срок оплаты?" },
                { who: "A", en: "«Payment is due within 30 days from the date of the invoice. Please make the payment by bank transfer to the account below.»", ru: "«Оплата должна быть произведена в течение 30 дней с даты выставления счёта. Пожалуйста, оплатите банковским переводом на указанный ниже счёт»." },
                { who: "B", en: "Should we send them the original invoice or is a scan enough?", ru: "Нам нужно отправить им оригинал счёта или достаточно скана?" },
                { who: "A", en: "You don't have to send the paper original; a scan is enough. But you mustn't change the payment purpose in the bank transfer.", ru: "Вам не обязательно отправлять бумажный оригинал; достаточно скана. Но нельзя менять назначение платежа в банковском переводе." },
                { who: "B", en: "Understood. We will pay on Friday and send them the receipt.", ru: "Понятно. Мы оплатим в пятницу и отправим им подтверждение оплаты." }
              ],
              note: "Модальные глаголы в переписке: must be added, is due, don't have to send, mustn't change."
            },
            {
              title: "Посылка на таможне",
              scene: "Посылка с образцами задержана на таможне. Вы звоните поставщику и просите прислать документы.",
              lines: [
                { who: "A", en: "Good morning, Mr Brown. Our parcel with the fabric samples is held at customs.", ru: "Доброе утро, господин Браун. Наша посылка с образцами ткани задержана на таможне." },
                { who: "B", en: "Oh, I'm sorry to hear that. What documents do they require?", ru: "О, жаль это слышать. Какие документы они требуют?" },
                { who: "A", en: "They need a customs declaration and a certificate of origin. Could you send them today?", ru: "Им нужны таможенная декларация и сертификат происхождения. Не могли бы вы прислать их сегодня?" },
                { who: "B", en: "Certainly. We have already prepared the declaration. Do you need the originals or are scans enough?", ru: "Конечно. Декларацию мы уже подготовили. Вам нужны оригиналы или достаточно сканов?" },
                { who: "A", en: "Do scans work for customs?", ru: "Сканы принимает таможня?" },
                { who: "B", en: "For the first step, yes. You don't have to send the paper originals by post; a scan is enough to start the clearance. But the original certificate must be kept with the parcel.", ru: "На первом этапе — да. Вам не обязательно отправлять бумажные оригиналы почтой; для начала оформления достаточно скана. Но оригинал сертификата должен храниться вместе с посылкой." },
                { who: "A", en: "And the packing list? We need it for our accounting.", ru: "А упаковочный лист? Он нужен нам для бухгалтерии." },
                { who: "B", en: "It is already attached to the parcel. I'll also send a scan of the signed invoice right now.", ru: "Он уже приложен к посылке. Я также прямо сейчас пришлю скан подписанного счёта." },
                { who: "A", en: "Thank you. Please send everything within an hour, otherwise we may have to pay a late fee for storage.", ru: "Спасибо. Пожалуйста, пришлите всё в течение часа, иначе нам, возможно, придётся заплатить пеню за хранение." }
              ],
              note: "Документы: customs declaration, certificate of origin, packing list, original, scan; must / don't have to / need."
            }
          ],
          listening: [
            {
              id: "wife-m8-w4-l1",
              title: "Бухгалтер о счёте",
              note: "Слушайте и запишите сумму, срок оплаты и что нужно сделать.",
              script: [
                { en: "We have received invoice 245 for 4,500 euros, but it is overdue by ten days.", ru: "Мы получили счёт 245 на 4 500 евро, но он просрочен на десять дней." },
                { en: "The payment must be made by bank transfer within five working days.", ru: "Оплата должна быть произведена банковским переводом в течение пяти рабочих дней." },
                { en: "You don't have to send the paper original; a scan is enough for our accounting.", ru: "Вам не обязательно отправлять бумажный оригинал; для нашей бухгалтерии достаточно скана." },
                { en: "Please note that a late fee may be charged for overdue invoices.", ru: "Обратите внимание, что за просроченные счета может взиматься пеня." }
              ],
              qs: [
                { q: "What is the problem with the invoice?", options: ["It is overdue by ten days", "The amount is wrong", "The bank details are missing"], a: 0, explain: "it is overdue by ten days." },
                { q: "What is enough for accounting?", options: ["The paper original", "A scan", "A phone confirmation"], a: 1, explain: "a scan is enough for our accounting." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The invoice ___ be paid within thirty days.", options: ["must", "mustn't", "don't have to"], a: 0, tag: "Модальные", explain: "Строгое требование → must." },
            { type: "gap", q: "You ___ change the payment purpose in the bank transfer. (запрещено)", a: "mustn't", accept: ["must not"], tag: "Модальные", explain: "mustn't — запрещено." },
            { type: "choice", q: "You don't ___ send the paper original; a scan is enough.", options: ["have to", "must", "need"], a: 0, tag: "Модальные", explain: "don't have to — не обязательно." },
            { type: "gap", q: "The payment is ___ by ten days. (просрочен)", a: "overdue", tag: "Лексика", explain: "overdue — просроченный." },
            { type: "choice", q: "Please send us a ___ of the signed invoice.", options: ["scan", "scanner", "scanning"], a: 0, tag: "Лексика", explain: "a scan — скан." },
            { type: "gap", q: "The parcel is held at ___ until the certificate of origin is provided. (таможня)", a: "customs", tag: "Лексика", explain: "at customs — на таможне." },
            { type: "translate", q: "Остаток суммы должен быть оплачен до отгрузки.", a: "The remaining balance must be paid before shipment.", accept: ["the remaining balance must be paid before shipment", "the balance must be paid before shipment"], tag: "Перевод", explain: "the remaining balance must be paid." },
            { type: "choice", q: "We will pay by bank ___ .", options: ["transfer", "transit", "translate"], a: 0, tag: "Лексика", explain: "bank transfer — банковский перевод." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 8",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "I am writing to ___ about your range of linen fabrics.", options: ["enquire", "enquiry", "enquiring"], a: 0, tag: "Переписка", explain: "to enquire about." },
          { type: "gap", q: "We would be ___ if you could send us your price list. (признательны)", a: "grateful", tag: "Переписка", explain: "We would be grateful if you could..." },
          { type: "choice", q: "What is your ___ order quantity?", options: ["minimum", "minor", "minimize"], a: 0, tag: "Лексика", explain: "minimum order." },
          { type: "gap", q: "Could you confirm the ___ of this fabric in navy blue? (наличие)", a: "availability", tag: "Лексика", explain: "availability." },
          { type: "translate", q: "Не могли бы вы прислать нам карточку образцов?", a: "Could you please send us a sample card?", accept: ["could you please send us a sample card", "could you send us a sample card", "could you please send us your sample card"], tag: "Перевод", explain: "sample card." },
          { type: "choice", q: "We ___ sending the purchase order today.", options: ["are", "is", "do"], a: 0, tag: "Future", explain: "Present Continuous для договорённости." },
          { type: "gap", q: "The supplier ___ (to deliver) the first batch on Monday. (договорённость)", a: "is delivering", tag: "Future", explain: "is delivering." },
          { type: "gap", q: "The white silk is out ___ stock at the moment. (из)", a: "of", tag: "Лексика", explain: "out of stock." },
          { type: "choice", q: "Could you ___ twenty metres for us until Friday?", options: ["reserve", "reserved", "reserving"], a: 0, tag: "Лексика", explain: "reserve." },
          { type: "choice", q: "The wrong fabric ___ delivered on Monday.", options: ["was", "were", "is"], a: 0, tag: "Пассив", explain: "The fabric → was delivered." },
          { type: "gap", q: "The rolls ___ (to contaminate) during packing. (Present Perfect Passive)", a: "have been contaminated", tag: "Пассив", explain: "have been contaminated." },
          { type: "gap", q: "There is a shade ___ between the rolls. (разнооттеночность)", a: "variation", tag: "Лексика", explain: "shade variation." },
          { type: "choice", q: "The invoice ___ be paid within thirty days.", options: ["must", "mustn't", "don't have to"], a: 0, tag: "Модальные", explain: "must." },
          { type: "gap", q: "You ___ change the payment purpose in the bank transfer. (запрещено)", a: "mustn't", accept: ["must not"], tag: "Модальные", explain: "mustn't." },
          { type: "translate", q: "Остаток суммы должен быть оплачен до отгрузки.", a: "The remaining balance must be paid before shipment.", accept: ["the remaining balance must be paid before shipment", "the balance must be paid before shipment"], tag: "Перевод", explain: "the remaining balance must be paid." }
        ]
      },
      tips: [
        "Письмо поставщику начинайте с темы и фразы I am writing on behalf of..., а просьбы оформляйте через Could you please... / We would be grateful if you could...",
        "Договорённости о поставке — в Present Continuous: We are dispatching on Monday; намерения — be going to; обещания — will.",
        "В претензии по качеству называйте факты в пассиве (was delivered, have been contaminated) и прикладывайте фото и номера рулонов."
      ]
    },
    {
      id: "m9",
      num: 9,
      title: "Месяц 9. Контроль качества и дефекты",
      subtitle: "Стандарты и допуски, виды дефектов и их причины, переделка и брак, отчёт о качестве",
      goal: "К концу месяца вы проверяете партию по стандартам и допускам, определяете причины дефектов, описываете переделку и брак в пассиве и составляете отчёт о качестве с пересказом слов инспектора и поставщика.",
      weeks: [
        {
          id: "m9w1",
          num: 1,
          title: "Неделя 1. Стандарты и допуски",
          focus: "First Conditional, unless, 14 слов о стандартах и допусках",
          plan: [
            { d: "Пн", t: "Словарь: спецификация, отклонение, процент брака, AQL", m: 20 },
            { d: "Вт", t: "Грамматика: First Conditional (if + Present, will / can / must), unless", m: 20 },
            { d: "Ср", t: "Диалог 1 «Критерии приёмки ткани»", m: 20 },
            { d: "Чт", t: "Аудирование: критерии приёмки партии", m: 15 },
            { d: "Пт", t: "Диалог 2 «Пройдёт партия или нет» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "specification", ipa: "/ˌspesɪfɪˈkeɪʃn/", ru: "спецификация, технические условия", ex: "The fabric must meet our specifications.", exRu: "Ткань должна соответствовать нашим техническим условиям.", tag: "стандарты" },
            { en: "quality standard", ipa: "/ˈkwɒləti ˌstændəd/", ru: "стандарт качества", ex: "Our products meet international quality standards.", exRu: "Наша продукция соответствует международным стандартам качества.", tag: "стандарты" },
            { en: "deviation", ipa: "/ˌdiːviˈeɪʃn/", ru: "отклонение", ex: "A deviation of two millimetres is acceptable.", exRu: "Отклонение в два миллиметра допустимо.", tag: "стандарты" },
            { en: "acceptable", ipa: "/əkˈseptəbl/", ru: "допустимый, приемлемый", ex: "A shrinkage of two percent is acceptable.", exRu: "Усадка в два процента допустима.", tag: "стандарты" },
            { en: "defect rate", ipa: "/ˈdiːfekt reɪt/", ru: "доля дефектов, процент брака", ex: "Our defect rate is below one percent.", exRu: "Наш процент брака — ниже одного процента.", tag: "стандарты" },
            { en: "sample size", ipa: "/ˈsɑːmpl saɪz/", ru: "объём выборки", ex: "The sample size for each batch is fifty pieces.", exRu: "Объём выборки для каждой партии — пятьдесят изделий.", tag: "стандарты" },
            { en: "random check", ipa: "/ˌrændəm ˈtʃek/", ru: "выборочная проверка", ex: "We do a random check of every batch.", exRu: "Мы проводим выборочную проверку каждой партии.", tag: "стандарты" },
            { en: "AQL", ipa: "/ˌeɪ kjuː ˈel/", ru: "приемлемый уровень качества", ex: "The AQL for this order is 2.5.", exRu: "Приемлемый уровень качества для этого заказа — 2,5.", tag: "стандарты" },
            { en: "tolerance range", ipa: "/ˈtɒlərəns reɪndʒ/", ru: "поле допуска", ex: "The measurement is within the tolerance range.", exRu: "Измерение находится в пределах поля допуска.", tag: "стандарты" },
            { en: "comply with", ipa: "/kəmˈplaɪ wɪð/", ru: "соответствовать", ex: "The fabric must comply with EU standards.", exRu: "Ткань должна соответствовать стандартам ЕС.", tag: "стандарты" },
            { en: "pass", ipa: "/pɑːs/", ru: "пройти проверку, быть принятым", ex: "Only pieces that pass inspection go to packing.", exRu: "В упаковку идут только изделия, прошедшие контроль.", tag: "стандарты" },
            { en: "non-conforming", ipa: "/ˌnɒn kənˈfɔːmɪŋ/", ru: "несоответствующий", ex: "Non-conforming items are separated from the batch.", exRu: "Несоответствующие изделия отделяются от партии.", tag: "стандарты" },
            { en: "criteria", ipa: "/kraɪˈtɪəriə/", ru: "критерии", ex: "What are the acceptance criteria for this batch?", exRu: "Каковы критерии приёмки этой партии?", tag: "стандарты" },
            { en: "margin", ipa: "/ˈmɑːdʒɪn/", ru: "запас, допуск", ex: "There is a small margin for error.", exRu: "Есть небольшой запас на погрешность.", tag: "стандарты" }
          ],
          grammar: [
            {
              title: "First Conditional: if + Present Simple, will / can / must",
              text: "Реальное условие в настоящем или будущем.\nIf the fabric meets the specification, it will pass the inspection.\nIf the deviation is more than two millimetres, the piece must be rejected.\nIf the sample size is fifty pieces, we can estimate the defect rate accurately.\nIf you find a non-conforming item, mark it with a red sticker.\n\nПосле if — Present Simple, никогда не will.",
              table: {
                head: ["Условие (if + Present Simple)", "Результат (will / can / must + глагол)"],
                rows: [
                  ["If the fabric meets the specification,", "it will pass the inspection."],
                  ["If the deviation is too big,", "the piece must be rejected."],
                  ["If the colour fastness is not checked,", "the client may return the goods."]
                ]
              },
              tip: "Порядок частей можно менять: The piece must be rejected if the deviation is too big. (запятая не нужна)."
            },
            {
              title: "unless = if not",
              text: "Unless the fabric complies with our specifications, we will not accept the batch. (= If the fabric doesn't comply..., ...)\nThe batch will be accepted unless the defect rate is above one percent.\nUnless you check the tension, you will not notice the problem.\n\nunless уже содержит отрицание: не пишите unless ... not.",
              table: {
                head: ["Слово", "Значение", "Пример"],
                rows: [
                  ["if ... not", "если не", "If the batch is not checked, it will not be shipped."],
                  ["unless", "если не", "Unless the batch is checked, it will not be shipped."],
                  ["when", "когда (каждый раз)", "When the defect rate rises, we stop the line."]
                ]
              },
              tip: "В разговоре о качестве unless звучит как условие приёмки: The batch is accepted unless the defect rate is above one percent."
            }
          ],
          dialogues: [
            {
              title: "Критерии приёмки ткани",
              scene: "Менеджер по качеству и поставщик обсуждают стандарты и допуски для новой партии.",
              lines: [
                { who: "A", en: "Before we sign the contract, let's clarify the acceptance criteria for the linen.", ru: "Прежде чем подписать договор, давайте уточним критерии приёмки льна." },
                { who: "B", en: "Of course. Our fabric meets all international quality standards.", ru: "Конечно. Наша ткань соответствует всем международным стандартам качества." },
                { who: "A", en: "Good. If the fabric meets our specifications, it will pass the inspection. What about shrinkage?", ru: "Хорошо. Если ткань соответствует нашим спецификациям, она пройдёт контроль. Как насчёт усадки?" },
                { who: "B", en: "A shrinkage of two percent is acceptable. The deviation must be within the tolerance range.", ru: "Усадка в два процента допустима. Отклонение должно быть в пределах поля допуска." },
                { who: "A", en: "And what about shade variation between the rolls?", ru: "А разнооттеночность между рулонами?" },
                { who: "B", en: "A slight variation is possible, but it must be within the AQL of 2.5.", ru: "Небольшие различия возможны, но они должны укладываться в AQL 2,5." },
                { who: "A", en: "How will we check each batch?", ru: "Как мы будем проверять каждую партию?" },
                { who: "B", en: "We do a random check: the sample size is fifty metres from each batch.", ru: "Мы проводим выборочную проверку: объём выборки — пятьдесят метров из каждой партии." },
                { who: "A", en: "And if the defect rate is above one percent?", ru: "А если процент брака выше одного процента?" },
                { who: "B", en: "Unless the defect rate is above one percent, the batch is accepted. If it is higher, the non-conforming items must be replaced.", ru: "Если процент брака не выше одного процента, партия принимается. Если выше — несоответствующие изделия должны быть заменены." }
              ],
              note: "Условия приёмки: If the fabric meets..., it will pass; the deviation must be within; unless the defect rate is above..."
            },
            {
              title: "Пройдёт партия или нет",
              scene: "Инспектор ОТК и технолог решают, принять ли партию платьев.",
              lines: [
                { who: "A", en: "We checked fifty dresses from the batch. Five pieces have an uneven hem and three have skipped stitches.", ru: "Мы проверили пятьдесят платьев из партии. У пяти изделий неровный низ, а у трёх — пропуск стежков." },
                { who: "B", en: "So the defect rate is eight out of fifty. That's sixteen percent. Will the batch pass?", ru: "Значит, процент брака — восемь из пятидесяти. Это шестнадцать процентов. Партия пройдёт?" },
                { who: "A", en: "No. If the defect rate is above one percent, the batch must be reworked. It will not pass inspection in this condition.", ru: "Нет. Если процент брака выше одного процента, партия должна быть переделана. В таком виде она не пройдёт контроль." },
                { who: "B", en: "What exactly must be corrected?", ru: "Что именно нужно исправить?" },
                { who: "A", en: "If the hem is uneven, it must be re-sewn. If the stitches are skipped, the needle must be replaced and the seam re-stitched.", ru: "Если низ неровный, его нужно перешить. Если стежки пропущены, нужно заменить иглу и перестрочить шов." },
                { who: "B", en: "How many pieces can we rework before Friday?", ru: "Сколько изделий мы успеем переделать до пятницы?" },
                { who: "A", en: "If you start today, all eight pieces will be ready on Thursday. Then we will re-inspect them.", ru: "Если вы начнёте сегодня, все восемь изделий будут готовы в четверг. Затем мы их перепроверим." },
                { who: "B", en: "Good. Let's do it. We will invite another technologist unless we finish by Thursday.", ru: "Хорошо. Сделаем. Мы пригласим ещё одного технолога, если не закончим к четвергу." }
              ],
              note: "Решение по партии: If the defect rate is above..., the batch must be reworked. Unless..., it will not pass."
            }
          ],
          listening: [
            {
              id: "wife-m9-w1-l1",
              title: "Критерии приёмки партии",
              note: "Слушайте и запишите допустимые отклонения и условия приёмки.",
              script: [
                { en: "If the fabric meets our specifications, it will pass the inspection.", ru: "Если ткань соответствует нашим спецификациям, она пройдёт контроль." },
                { en: "A shrinkage of two percent is acceptable, but the deviation must be within the tolerance range.", ru: "Усадка в два процента допустима, но отклонение должно быть в пределах поля допуска." },
                { en: "The batch is accepted unless the defect rate is above one percent.", ru: "Партия принимается, если процент брака не выше одного процента." },
                { en: "Non-conforming items are separated, and the supplier must replace them.", ru: "Несоответствующие изделия отделяются, и поставщик должен их заменить." }
              ],
              qs: [
                { q: "What shrinkage is acceptable?", options: ["Two percent", "Twelve percent", "Twenty percent"], a: 0, explain: "A shrinkage of two percent is acceptable." },
                { q: "When is the batch accepted?", options: ["If the defect rate is above one percent", "Unless the defect rate is above one percent", "Only if the defect rate is zero"], a: 1, explain: "The batch is accepted unless the defect rate is above one percent." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "If the fabric ___ the specification, it will pass the inspection.", options: ["meets", "will meet", "meet"], a: 0, tag: "Условные", explain: "После if — Present Simple: meets." },
            { type: "gap", q: "The piece must ___ rejected if the deviation is too big. (be / to be)", a: "be", tag: "Условные", explain: "must be rejected — должен быть забракован." },
            { type: "choice", q: "___ the fabric complies with our specifications, we will not accept the batch.", options: ["Unless", "If", "When"], a: 0, tag: "Условные", explain: "unless = if not — если не..." },
            { type: "gap", q: "The batch will be accepted ___ the defect rate is below one percent. (если не)", a: "unless", tag: "Условные", explain: "unless — если не." },
            { type: "choice", q: "The measurement is within the tolerance ___ .", options: ["range", "row", "rank"], a: 0, tag: "Лексика", explain: "tolerance range — поле допуска." },
            { type: "gap", q: "A shrinkage of two percent is ___ for this fabric. (допустимо)", a: "acceptable", tag: "Лексика", explain: "acceptable — допустимо." },
            { type: "translate", q: "Ткань должна соответствовать нашим техническим условиям.", a: "The fabric must comply with our specifications.", accept: ["the fabric must comply with our specifications", "the fabric must meet our specifications"], tag: "Перевод", explain: "comply with — соответствовать." },
            { type: "choice", q: "Non-___ items are separated from the batch.", options: ["conforming", "confirmed", "conform"], a: 0, tag: "Лексика", explain: "non-conforming — несоответствующие." }
          ]
        },
        {
          id: "m9w2",
          num: 2,
          title: "Неделя 2. Виды дефектов и их причины",
          focus: "Cause and effect linkers, 14 слов о дефектах и их причинах",
          plan: [
            { d: "Пн", t: "Словарь: виды дефектов: пропуск стежков, кривой шов, несовпадение", m: 20 },
            { d: "Вт", t: "Грамматика: because / because of / due to, so / therefore / as a result, lead to / result in / be caused by", m: 20 },
            { d: "Ср", t: "Диалог 1 «Почему стягивает шов»", m: 20 },
            { d: "Чт", t: "Аудирование: причины дефектов", m: 15 },
            { d: "Пт", t: "Диалог 2 «Статистика дефектов за месяц» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "cause", ipa: "/kɔːz/", ru: "причина; вызывать", ex: "What caused the seam to pucker?", exRu: "Что вызвало посадку шва?", tag: "дефекты" },
            { en: "skipped stitches", ipa: "/ˌskɪpt ˈstɪtʃɪz/", ru: "пропуск стежков", ex: "Skipped stitches are often caused by a blunt needle.", exRu: "Пропуск стежков часто вызван тупой иглой.", tag: "дефекты" },
            { en: "broken seam", ipa: "/ˌbrəʊkən ˈsiːm/", ru: "разошедшийся шов", ex: "A broken seam is usually caused by weak thread.", exRu: "Разошедшийся шов обычно вызван слабой ниткой.", tag: "дефекты" },
            { en: "uneven hem", ipa: "/ʌnˌiːvn ˈhem/", ru: "неровный низ", ex: "An uneven hem can be caused by careless cutting.", exRu: "Неровный низ может быть вызван небрежным раскроем.", tag: "дефекты" },
            { en: "crooked seam", ipa: "/ˌkrʊkɪd ˈsiːm/", ru: "кривой шов", ex: "A crooked seam means the seam allowance was not followed.", exRu: "Кривой шов означает, что не соблюдали припуск на шов.", tag: "дефекты" },
            { en: "needle mark", ipa: "/ˈniːdl mɑːk/", ru: "след от иглы, прокол", ex: "Needle marks appear when the needle is too thick for the fabric.", exRu: "Следы от иглы появляются, когда игла слишком толстая для ткани.", tag: "дефекты" },
            { en: "mismatch", ipa: "/ˌmɪsˈmætʃ/", ru: "несовпадение (рисунка, клетки)", ex: "The check pattern is mismatched at the side seam.", exRu: "Клетка не совпадает на боковом шве.", tag: "дефекты" },
            { en: "twisted seam", ipa: "/ˌtwɪstɪd ˈsiːm/", ru: "перекрученный шов", ex: "A twisted seam is caused by careless pinning.", exRu: "Перекрученный шов вызван небрежным скалыванием.", tag: "дефекты" },
            { en: "dirty mark", ipa: "/ˌdɜːti ˈmɑːk/", ru: "загрязнение", ex: "Dirty marks are often caused by oily hands or machine oil.", exRu: "Загрязнения часто вызваны масляными руками или машинным маслом.", tag: "дефекты" },
            { en: "lack of training", ipa: "/ˌlæk əv ˈtreɪnɪŋ/", ru: "нехватка обучения", ex: "Many defects are caused by a lack of training.", exRu: "Многие дефекты вызваны нехваткой обучения.", tag: "причины" },
            { en: "careless", ipa: "/ˈkeələs/", ru: "небрежный", ex: "Careless cutting leads to uneven hems.", exRu: "Небрежный раскрой приводит к неровному низу.", tag: "причины" },
            { en: "blunt", ipa: "/blʌnt/", ru: "тупой (об игле)", ex: "A blunt needle causes skipped stitches.", exRu: "Тупая игла вызывает пропуск стежков.", tag: "причины" },
            { en: "rush", ipa: "/rʌʃ/", ru: "спешка; торопиться", ex: "Don't rush the final inspection.", exRu: "Не торопитесь при финальном контроле.", tag: "причины" },
            { en: "incorrect tension", ipa: "/ɪnˌkɒrekt ˈtenʃn/", ru: "неправильное натяжение", ex: "Incorrect tension leads to puckering.", exRu: "Неправильное натяжение приводит к посадке.", tag: "причины" }
          ],
          grammar: [
            {
              title: "Причина и следствие: связки",
              text: "Причина: because + предложение; because of / due to + существительное.\nThe seam puckers because the tension is too tight.\nThe seam puckers because of the wrong tension. = ... due to the wrong tension.\n\nСледствие: so, therefore, as a result, consequently.\nThe needle was blunt, so the machine skipped stitches.\nThe needle was blunt; therefore, the machine skipped stitches.\nAs a result, the defect rate fell by half.\n\nГлаголы: lead to / result in + существительное; be caused by + существительное.\nA blunt needle leads to skipped stitches. Skipped stitches are caused by a blunt needle.",
              table: {
                head: ["Связка", "Что после неё", "Пример"],
                rows: [
                  ["because", "предложение", "The seam puckers because the tension is too tight."],
                  ["because of / due to", "существительное", "The seam puckers due to the wrong tension."],
                  ["so / therefore / as a result", "следствие", "The needle was blunt, so the machine skipped stitches."],
                  ["lead to / result in", "+ существительное", "A blunt needle leads to skipped stitches."],
                  ["be caused by", "+ существительное", "Skipped stitches are caused by a blunt needle."]
                ]
              },
              tip: "because + предложение, because of / due to + существительное. Не смешивайте: because of the tension was tight — ошибка."
            },
            {
              title: "thanks to и that's why",
              text: "thanks to + существительное — благодаря (положительная причина): Thanks to the new checklist, the defect rate fell by half.\nthat's why — вот почему: The needle was blunt. That's why the machine skipped stitches.\n\nВопрос о причине: What caused the seam to pucker? / Why did the stitches skip? / What is the reason for the mismatch?",
              tip: "Для положительного результата используйте thanks to, для отрицательного — because of / due to."
            }
          ],
          dialogues: [
            {
              title: "Почему стягивает шов",
              scene: "Швея показывает технологу дефект, они вместе ищут причину.",
              lines: [
                { who: "A", en: "Look, the seam is puckering again. What caused it this time?", ru: "Посмотрите, шов опять стягивает. Что вызвало это на этот раз?" },
                { who: "B", en: "Let me see. The stitches are tight and the fabric is pulled. Incorrect tension leads to puckering.", ru: "Дайте посмотрю. Стежки затянуты, и ткань стянута. Неправильное натяжение приводит к посадке." },
                { who: "A", en: "But we didn't change the settings.", ru: "Но мы не меняли настройки." },
                { who: "B", en: "Did you change the fabric? This one is much lighter, so the same tension is too strong for it.", ru: "Вы меняли ткань? Эта намного легче, поэтому то же натяжение для неё слишком сильное." },
                { who: "A", en: "Yes, we started a new batch of thin viscose this morning.", ru: "Да, сегодня утром мы начали новую партию тонкой вискозы." },
                { who: "B", en: "That's why. The puckering is caused by the wrong tension for this fabric. Reduce the upper tension and use a smaller needle.", ru: "Вот почему. Посадка вызвана неправильным натяжением для этой ткани. Уменьшите натяжение верхней нити и возьмите иглу поменьше." },
                { who: "A", en: "Should I also change the thread?", ru: "Нитку тоже поменять?" },
                { who: "B", en: "No, the thread is fine. If you adjust the tension, the seam will be flat. But don't rush — sew a sample first.", ru: "Нет, нитка хорошая. Если отрегулируете натяжение, шов будет плоским. Но не торопитесь — сначала прошейте образец." }
              ],
              note: "Причина и следствие: leads to puckering, is caused by the wrong tension, so the same tension is too strong, That's why."
            },
            {
              title: "Статистика дефектов за месяц",
              scene: "Менеджер по качеству и руководитель производства разбирают, каких дефектов было больше всего и почему.",
              lines: [
                { who: "A", en: "What are the most common defects this month?", ru: "Какие дефекты были самыми частыми в этом месяце?" },
                { who: "B", en: "Skipped stitches and uneven hems. Skipped stitches were caused by blunt needles — the needles were not changed on time.", ru: "Пропуск стежков и неровный низ. Пропуск стежков был вызван тупыми иглами — иглы вовремя не меняли." },
                { who: "A", en: "And the uneven hems?", ru: "А неровный низ?" },
                { who: "B", en: "They were caused by careless cutting and a lack of training: two new seamstresses started this month.", ru: "Он был вызван небрежным раскроем и нехваткой обучения: в этом месяце начали работать две новые швеи." },
                { who: "A", en: "What about mismatch on the check fabric?", ru: "А несовпадение клетки?" },
                { who: "B", en: "There were a few cases because of careless pinning. As a result, the defect rate rose to three percent.", ru: "Было несколько случаев из-за небрежного скалывания. В результате процент брака вырос до трёх." },
                { who: "A", en: "What do you suggest?", ru: "Что вы предлагаете?" },
                { who: "B", en: "First, change the needles every shift. Second, give the new seamstresses a short training. Thanks to these measures, the defect rate should fall below one percent next month.", ru: "Во-первых, меняйте иглы каждую смену. Во-вторых, проведите короткое обучение для новых швей. Благодаря этим мерам в следующем месяце процент брака должен упасть ниже одного процента." }
              ],
              note: "Связки в анализе: were caused by, because of, as a result, thanks to, should fall."
            }
          ],
          listening: [
            {
              id: "wife-m9-w2-l1",
              title: "Причины дефектов",
              note: "Слушайте и запишите, какие дефекты найдены и чем они вызваны.",
              script: [
                { en: "Skipped stitches were caused by blunt needles, because the needles had not been changed for two weeks.", ru: "Пропуск стежков был вызван тупыми иглами, потому что иглы не меняли две недели." },
                { en: "The uneven hems were due to careless cutting and a lack of training.", ru: "Неровный низ был следствием небрежного раскроя и нехватки обучения." },
                { en: "Incorrect tension led to puckering on the thin viscose.", ru: "Неправильное натяжение привело к посадке на тонкой вискозе." },
                { en: "Thanks to the new checklist, the defect rate fell from three percent to one percent.", ru: "Благодаря новому чек-листу процент брака упал с трёх процентов до одного." }
              ],
              qs: [
                { q: "What caused the skipped stitches?", options: ["Blunt needles", "Weak thread", "Incorrect tension"], a: 0, explain: "Skipped stitches were caused by blunt needles." },
                { q: "What happened thanks to the new checklist?", options: ["The defect rate fell from 3% to 1%", "The defect rate rose to 3%", "The batch was rejected"], a: 0, explain: "the defect rate fell from three percent to one percent." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The seam puckers ___ the tension is too tight.", options: ["because of", "because", "due"], a: 1, tag: "Связки", explain: "because + предложение." },
            { type: "gap", q: "The seam puckers ___ ___ the wrong tension. (из-за — два слова)", a: "because of", accept: ["due to"], tag: "Связки", explain: "because of / due to + существительное." },
            { type: "choice", q: "A blunt needle ___ skipped stitches.", options: ["leads to", "leads", "results"], a: 0, tag: "Связки", explain: "lead to + существительное." },
            { type: "gap", q: "Skipped stitches are caused ___ a blunt needle. (предлог)", a: "by", tag: "Связки", explain: "be caused by." },
            { type: "choice", q: "The needle was blunt; ___ , the machine skipped stitches.", options: ["therefore", "because", "although"], a: 0, tag: "Связки", explain: "therefore — следовательно." },
            { type: "gap", q: "Many defects are caused by a ___ of training. (нехватка)", a: "lack", tag: "Лексика", explain: "a lack of training." },
            { type: "translate", q: "Небрежный раскрой приводит к неровному низу.", a: "Careless cutting leads to an uneven hem.", accept: ["careless cutting leads to an uneven hem", "careless cutting results in an uneven hem"], tag: "Перевод", explain: "lead to / result in." },
            { type: "choice", q: "Don't ___ the final inspection; check every seam.", options: ["rush", "push", "wash"], a: 0, tag: "Лексика", explain: "rush — торопиться." }
          ]
        },
        {
          id: "m9w3",
          num: 3,
          title: "Неделя 3. Переделка и брак",
          focus: "Past Simple Passive, 14 слов о переделке и браке",
          plan: [
            { d: "Пн", t: "Словарь: брак, перешить, заменить, процент брака, журнал дефектов", m: 20 },
            { d: "Вт", t: "Грамматика: Past Simple Passive в отчёте о браке", m: 20 },
            { d: "Ср", t: "Диалог 1 «Что делать с бракованной партией»", m: 20 },
            { d: "Чт", t: "Аудирование: отчёт о переделке", m: 15 },
            { d: "Пт", t: "Диалог 2 «Разбор переделки: кто, что и когда сделал» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "scrap", ipa: "/skræp/", ru: "брак, утиль; списывать в брак", ex: "Ten pieces were sent to scrap.", exRu: "Десять изделий были списаны в брак.", tag: "переделка" },
            { en: "repair", ipa: "/rɪˈpeə/", ru: "ремонт; ремонтировать", ex: "The broken seam was repaired by hand.", exRu: "Разошедшийся шов был отремонтирован вручную.", tag: "переделка" },
            { en: "re-sew", ipa: "/ˌriː ˈsəʊ/", ru: "перешить, перестрочить", ex: "The hem was re-sewn by an experienced seamstress.", exRu: "Низ был перешит опытной швеёй.", tag: "переделка" },
            { en: "replace", ipa: "/rɪˈpleɪs/", ru: "заменить", ex: "The stained panel was replaced with a new one.", exRu: "Испачканная деталь была заменена на новую.", tag: "переделка" },
            { en: "reject rate", ipa: "/rɪˈdʒekt reɪt/", ru: "процент брака", ex: "The reject rate fell from five percent to two percent.", exRu: "Процент брака упал с пяти до двух процентов.", tag: "переделка" },
            { en: "batch number", ipa: "/ˈbætʃ ˌnʌmbə/", ru: "номер партии", ex: "The defect was recorded under batch number 17.", exRu: "Дефект был зафиксирован под номером партии 17.", tag: "переделка" },
            { en: "defect log", ipa: "/ˈdiːfekt lɒɡ/", ru: "журнал дефектов", ex: "Every defect is entered in the defect log.", exRu: "Каждый дефект заносится в журнал дефектов.", tag: "переделка" },
            { en: "root cause analysis", ipa: "/ˌruːt kɔːz əˈnæləsɪs/", ru: "анализ первопричин", ex: "A root cause analysis was carried out after the complaint.", exRu: "После жалобы был проведён анализ первопричин.", tag: "переделка" },
            { en: "corrective action", ipa: "/kəˌrektɪv ˈækʃn/", ru: "корректирующее действие", ex: "Corrective actions were taken to prevent the defect.", exRu: "Были приняты корректирующие действия, чтобы предотвратить дефект.", tag: "переделка" },
            { en: "preventive action", ipa: "/prɪˌventɪv ˈækʃn/", ru: "предупреждающее действие", ex: "Preventive actions were introduced at the cutting stage.", exRu: "На этапе раскроя были введены предупреждающие действия.", tag: "переделка" },
            { en: "traceability", ipa: "/ˌtreɪsəˈbɪləti/", ru: "прослеживаемость", ex: "Traceability helps us find the operator and the batch.", exRu: "Прослеживаемость помогает найти оператора и партию.", tag: "переделка" },
            { en: "re-inspect", ipa: "/ˌriː ɪnˈspekt/", ru: "перепроверить", ex: "All reworked pieces are re-inspected before packing.", exRu: "Все переделанные изделия перепроверяются перед упаковкой.", tag: "переделка" },
            { en: "downgrade", ipa: "/ˌdaʊnˈɡreɪd/", ru: "перевести в более низкий сорт", ex: "The defective batch was downgraded to second quality.", exRu: "Бракованная партия была переведена во второй сорт.", tag: "переделка" },
            { en: "losses", ipa: "/ˈlɒsɪz/", ru: "потери", ex: "The total losses from defects were about 3,000 euros.", exRu: "Общие потери от дефектов составили около 3 000 евро.", tag: "переделка" }
          ],
          grammar: [
            {
              title: "Past Simple Passive: was / were + V3",
              text: "The defect was found during the final inspection.\nTen pieces were rejected and sent to scrap.\nThe broken seam was repaired by hand.\nThe stained panel was replaced with a new one.\nAll reworked pieces were re-inspected before packing.\n\nОтрицание: The cause wasn't identified until the next day.\nВопрос: Was the batch re-inspected? — Yes, it was.",
              table: {
                head: ["Актив (Past Simple)", "Пассив (Past Simple)"],
                rows: [
                  ["The inspector found ten defective pieces.", "Ten defective pieces were found."],
                  ["The seamstress re-sewed the hem.", "The hem was re-sewn by the seamstress."],
                  ["We replaced the stained panel.", "The stained panel was replaced."]
                ]
              },
              tip: "В отчёте о браке пассив звучит объективно: The defect was found, the batch was re-inspected, corrective actions were taken."
            },
            {
              title: "Пассив в отчёте о переделке",
              text: "The batch was checked by the quality controller.\nThe non-conforming pieces were separated from the batch.\nThe defect was recorded in the defect log under batch number 17.\nThe problem was discussed with the seamstress.\nThe needle was replaced, and the seam was re-stitched.\nAfter the rework, the batch was re-inspected and approved.",
              tip: "Структура рассказа о переделке: что нашли → что отделили → что сделали (was re-sewn, was replaced) → что проверили повторно → результат (was approved)."
            }
          ],
          dialogues: [
            {
              title: "Что делать с бракованной партией",
              scene: "Инспектор ОТК и руководитель производства решают судьбу партии с дефектами.",
              lines: [
                { who: "A", en: "How many pieces were rejected in batch 17?", ru: "Сколько изделий было забраковано в партии 17?" },
                { who: "B", en: "Ten pieces were rejected during the final inspection. Five of them had a broken seam, and three were stained.", ru: "Десять изделий были забракованы при финальном контроле. У пяти из них разошёлся шов, а три были испачканы." },
                { who: "A", en: "What was done with them?", ru: "Что с ними сделали?" },
                { who: "B", en: "The stained panels were replaced with new ones. The broken seams were repaired by hand.", ru: "Испачканные детали заменили на новые. Разошедшиеся швы отремонтировали вручную." },
                { who: "A", en: "And the two pieces with an uneven hem?", ru: "А два изделия с неровным низом?" },
                { who: "B", en: "They were sent to scrap because the fabric was damaged at the seam. They couldn't be re-sewn.", ru: "Их списали в брак, потому что ткань была повреждена у шва. Их нельзя было перешить." },
                { who: "A", en: "What are the losses?", ru: "Каковы потери?" },
                { who: "B", en: "The total losses were about three hundred euros. The reject rate for the batch is four percent.", ru: "Общие потери составили около трёхсот евро. Процент брака по партии — четыре." },
                { who: "A", en: "Will the reworked pieces be checked again?", ru: "Переделанные изделия будут проверены снова?" },
                { who: "B", en: "Yes, all reworked pieces are re-inspected before packing. If they pass, the batch will be approved on Friday.", ru: "Да, все переделанные изделия перепроверяются перед упаковкой. Если они пройдут, партия будет принята в пятницу." }
              ],
              note: "Пассив в действии: were rejected, were replaced, were repaired, were sent to scrap, are re-inspected."
            },
            {
              title: "Разбор переделки: кто, что и когда сделал",
              scene: "Технолог рассказывает, какие меры были приняты после жалобы клиента.",
              lines: [
                { who: "A", en: "What happened after the client's complaint?", ru: "Что произошло после жалобы клиента?" },
                { who: "B", en: "A root cause analysis was carried out on Monday. The problem was discussed with the seamstress and the cutter.", ru: "В понедельник был проведён анализ первопричин. Проблема была обсуждена со швеёй и закройщиком." },
                { who: "A", en: "And what was found?", ru: "И что было обнаружено?" },
                { who: "B", en: "It was found that the needle had not been changed for two weeks. The defect was recorded in the defect log under batch number 17.", ru: "Было установлено, что иглу не меняли две недели. Дефект был зафиксирован в журнале дефектов под номером партии 17." },
                { who: "A", en: "What corrective actions were taken?", ru: "Какие корректирующие действия были приняты?" },
                { who: "B", en: "All needles were replaced, and a needle change chart was introduced. Preventive actions were also taken at the cutting stage.", ru: "Все иглы были заменены, и был введён график смены игл. На этапе раскроя также были приняты предупреждающие действия." },
                { who: "A", en: "And the defective batch?", ru: "А бракованная партия?" },
                { who: "B", en: "The pieces with minor defects were re-sewn and re-inspected. The rest was downgraded to second quality. Traceability helped us find every piece from that batch.", ru: "Изделия с незначительными дефектами были перешиты и перепроверены. Остальное перевели во второй сорт. Прослеживаемость помогла найти все изделия из той партии." }
              ],
              note: "Последовательность в пассиве: was carried out, was discussed, was recorded, were replaced, were taken, were re-sewn, was downgraded."
            }
          ],
          listening: [
            {
              id: "wife-m9-w3-l1",
              title: "Отчёт о переделке",
              note: "Слушайте и запишите, сколько изделий забраковали, что с ними сделали и каковы потери.",
              script: [
                { en: "Ten pieces from batch 17 were rejected during the final inspection.", ru: "Десять изделий из партии 17 были забракованы при финальном контроле." },
                { en: "The stained panels were replaced, and the broken seams were repaired by hand.", ru: "Испачканные детали были заменены, а разошедшиеся швы отремонтированы вручную." },
                { en: "Two pieces were sent to scrap because the fabric was damaged at the seam.", ru: "Два изделия были списаны в брак, потому что ткань была повреждена у шва." },
                { en: "All reworked pieces were re-inspected, and the batch was approved on Friday.", ru: "Все переделанные изделия были перепроверены, и партия была принята в пятницу." }
              ],
              qs: [
                { q: "How many pieces were rejected?", options: ["Two", "Five", "Ten"], a: 2, explain: "Ten pieces from batch 17 were rejected." },
                { q: "What was done with the two pieces with damaged fabric?", options: ["They were sent to scrap", "They were replaced", "They were sold at full price"], a: 0, explain: "Two pieces were sent to scrap." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "Ten pieces ___ rejected during the final inspection.", options: ["were", "was", "are"], a: 0, tag: "Пассив", explain: "pieces → were rejected." },
            { type: "gap", q: "The broken seam ___ (to repair) by hand. (Past Simple Passive)", a: "was repaired", tag: "Пассив", explain: "was repaired." },
            { type: "choice", q: "All reworked pieces ___ before packing.", options: ["were re-inspected", "was re-inspected", "re-inspected"], a: 0, tag: "Пассив", explain: "pieces → were re-inspected." },
            { type: "gap", q: "The stained panel was ___ with a new one. (заменена)", a: "replaced", tag: "Лексика", explain: "was replaced with." },
            { type: "choice", q: "The reject rate ___ by half last month.", options: ["was reduced", "were reduced", "reduced"], a: 0, tag: "Пассив", explain: "The reject rate was reduced." },
            { type: "gap", q: "Every defect is recorded in the defect ___ . (журнал)", a: "log", tag: "Лексика", explain: "defect log — журнал дефектов." },
            { type: "translate", q: "Причина не была установлена до следующего дня.", a: "The cause was not identified until the next day.", accept: ["the cause was not identified until the next day", "the cause wasn't identified until the next day"], tag: "Перевод", explain: "was not identified — не была установлена." },
            { type: "choice", q: "Non-conforming pieces are sent to ___ .", options: ["scrap", "scrape", "scraps"], a: 0, tag: "Лексика", explain: "send to scrap — списать в брак." }
          ]
        },
        {
          id: "m9w4",
          num: 4,
          title: "Неделя 4. Отчёт о качестве",
          focus: "Reported speech, структура отчёта, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: отчёт, выводы, несоответствие, рекомендация, аудит", m: 20 },
            { d: "Вт", t: "Грамматика: косвенная речь (утверждения, вопросы, просьбы)", m: 20 },
            { d: "Ср", t: "Диалог 1 «Устный отчёт о качестве перед руководством»", m: 20 },
            { d: "Чт", t: "Аудирование: отчёт о качестве", m: 15 },
            { d: "Пт", t: "Диалог 2 «Обсуждаем отчёт с поставщиком» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 9", m: 30 }
          ],
          vocab: [
            { en: "quality report", ipa: "/ˈkwɒləti rɪˌpɔːt/", ru: "отчёт о качестве", ex: "The quality report is sent to the client every month.", exRu: "Отчёт о качестве отправляется клиенту каждый месяц.", tag: "отчёт" },
            { en: "summary", ipa: "/ˈsʌməri/", ru: "краткий итог, резюме", ex: "The summary shows the main defects of the month.", exRu: "В кратком итоге показаны основные дефекты месяца.", tag: "отчёт" },
            { en: "findings", ipa: "/ˈfaɪndɪŋz/", ru: "результаты проверки, выводы", ex: "The main findings are listed below.", exRu: "Основные результаты проверки перечислены ниже.", tag: "отчёт" },
            { en: "non-conformance", ipa: "/ˌnɒn kənˈfɔːməns/", ru: "несоответствие", ex: "Each non-conformance must be documented.", exRu: "Каждое несоответствие должно быть задокументировано.", tag: "отчёт" },
            { en: "recommendation", ipa: "/ˌrekəmenˈdeɪʃn/", ru: "рекомендация", ex: "The report includes recommendations for the supplier.", exRu: "Отчёт включает рекомендации для поставщика.", tag: "отчёт" },
            { en: "percentage", ipa: "/pəˈsentɪdʒ/", ru: "процент", ex: "The percentage of defective pieces is two percent.", exRu: "Доля дефектных изделий — два процента.", tag: "отчёт" },
            { en: "chart", ipa: "/tʃɑːt/", ru: "диаграмма, график", ex: "The chart shows the defect rate by week.", exRu: "Диаграмма показывает процент брака по неделям.", tag: "отчёт" },
            { en: "figure", ipa: "/ˈfɪɡə/", ru: "цифра, показатель", ex: "The figures are based on a sample of fifty pieces.", exRu: "Цифры основаны на выборке из пятидесяти изделий.", tag: "отчёт" },
            { en: "conclusion", ipa: "/kənˈkluːʒn/", ru: "вывод, заключение", ex: "In conclusion, the defect rate has fallen by half.", exRu: "В заключение: процент брака сократился вдвое.", tag: "отчёт" },
            { en: "compliance", ipa: "/kəmˈplaɪəns/", ru: "соответствие", ex: "Compliance with quality standards is confirmed.", exRu: "Соответствие стандартам качества подтверждено.", tag: "отчёт" },
            { en: "improvement", ipa: "/ɪmˈpruːvmənt/", ru: "улучшение", ex: "The report shows a clear improvement in quality.", exRu: "Отчёт показывает явное улучшение качества.", tag: "отчёт" },
            { en: "issue", ipa: "/ˈɪʃuː/", ru: "вопрос, проблема", ex: "The main issue was the incorrect tension on three machines.", exRu: "Основной проблемой было неправильное натяжение на трёх машинах.", tag: "отчёт" },
            { en: "audit", ipa: "/ˈɔːdɪt/", ru: "аудит, проверка", ex: "The internal audit takes place twice a year.", exRu: "Внутренний аудит проводится дважды в год.", tag: "отчёт" },
            { en: "submit", ipa: "/səbˈmɪt/", ru: "предоставить, подать", ex: "The report must be submitted by Friday.", exRu: "Отчёт должен быть предоставлен до пятницы.", tag: "отчёт" }
          ],
          grammar: [
            {
              title: "Reported speech: косвенная речь",
              text: "Утверждения (said, stated, reported): время сдвигается на шаг назад.\n«The defect rate is two percent,» said the inspector. → The inspector said (that) the defect rate was two percent.\n«We will send a replacement,» said the supplier. → The supplier said (that) they would send a replacement.\n«We have fixed the problem,» she said. → She said (that) they had fixed the problem.\n\nВопросы (asked): The technologist asked if we had checked the tension. / She asked when the batch would be ready.\nПросьбы (asked, told): The manager told us not to send the batch. / She asked us to re-inspect the pieces.",
              table: {
                head: ["Прямая речь", "Косвенная речь"],
                rows: [
                  ["«The defect rate is two percent.»", "He said the defect rate was two percent."],
                  ["«We will replace the batch.»", "They said they would replace the batch."],
                  ["«Did you check the tension?»", "She asked if we had checked the tension."],
                  ["«Don't send the batch.»", "He told us not to send the batch."],
                  ["«Please re-inspect the pieces.»", "She asked us to re-inspect the pieces."]
                ]
              },
              tip: "Сдвиг времён: is → was, will → would, have done → had done, can → could. Глаголы для отчёта: said, stated, reported, confirmed, admitted, promised, asked, told."
            },
            {
              title: "Фразы для отчёта о качестве",
              text: "The report shows that...\nAccording to the figures, the defect rate has fallen to one percent.\nThe main findings are as follows: ...\nIt was found that...\nThe inspector reported that...\nThe supplier stated that the defective batch would be replaced.\nIn conclusion, ...\nWe recommend that the supplier should repeat the root cause analysis.",
              tip: "Структура отчёта: summary → figures and chart → findings → what the inspector and supplier said → conclusion → recommendations."
            }
          ],
          dialogues: [
            {
              title: "Устный отчёт о качестве перед руководством",
              scene: "Менеджер по качеству представляет ежемесячный отчёт о качестве директору.",
              lines: [
                { who: "A", en: "Please present the monthly quality report. What are the main findings?", ru: "Пожалуйста, представьте ежемесячный отчёт о качестве. Каковы основные результаты?" },
                { who: "B", en: "According to the figures, the defect rate has fallen to one percent. The chart shows a clear improvement compared to last month.", ru: "Согласно цифрам, процент брака упал до одного процента. Диаграмма показывает явное улучшение по сравнению с прошлым месяцем." },
                { who: "A", en: "What was the main issue?", ru: "Какой была основная проблема?" },
                { who: "B", en: "The main issue was the incorrect tension on three machines. The inspector reported that the skipped stitches were caused by blunt needles.", ru: "Основной проблемой было неправильное натяжение на трёх машинах. Инспектор сообщил, что пропуск стежков был вызван тупыми иглами." },
                { who: "A", en: "And what did the supplier say about the stained fabric?", ru: "А что поставщик сказал об испачканной ткани?" },
                { who: "B", en: "The supplier admitted that the fabric had been contaminated during packing. They promised that the defective rolls would be replaced by Friday.", ru: "Поставщик признал, что ткань была загрязнена при упаковке. Они пообещали, что бракованные рулоны будут заменены до пятницы." },
                { who: "A", en: "What are your recommendations?", ru: "Каковы ваши рекомендации?" },
                { who: "B", en: "We recommend changing needles every shift and repeating the root cause analysis. In conclusion, compliance with quality standards is confirmed, and we expect the defect rate to stay below one percent.", ru: "Мы рекомендуем менять иглы каждую смену и повторить анализ первопричин. В заключение: соответствие стандартам качества подтверждено, и мы ожидаем, что процент брака останется ниже одного процента." },
                { who: "A", en: "Good. Please submit the report by Friday.", ru: "Хорошо. Пожалуйста, предоставьте отчёт до пятницы." }
              ],
              note: "Косвенная речь в отчёте: the inspector reported that..., the supplier admitted that..., they promised that..."
            },
            {
              title: "Обсуждаем отчёт с поставщиком",
              scene: "Вы обсуждаете отчёт о качестве с поставщиком тканей по телефону.",
              lines: [
                { who: "A", en: "We have sent you our quality report. Did you have a chance to read it?", ru: "Мы отправили вам наш отчёт о качестве. У вас была возможность его прочитать?" },
                { who: "B", en: "Yes, thank you. You stated that the shade variation was found in three rolls.", ru: "Да, спасибо. Вы указали, что разнооттеночность была обнаружена в трёх рулонах." },
                { who: "A", en: "That's right. Our inspector reported that the deviation was outside the tolerance range.", ru: "Верно. Наш инспектор сообщил, что отклонение вышло за пределы поля допуска." },
                { who: "B", en: "We accept the non-conformance. Our technologist confirmed that the dye had not been fixed properly on those rolls.", ru: "Мы принимаем несоответствие. Наш технолог подтвердил, что краситель на этих рулонах был закреплён неправильно." },
                { who: "A", en: "What do you propose?", ru: "Что вы предлагаете?" },
                { who: "B", en: "We suggest that the three rolls should be replaced next week. We also ask you to send us the photos again.", ru: "Мы предлагаем заменить три рулона на следующей неделе. Мы также просим вас снова прислать фотографии." },
                { who: "A", en: "Fine. Our recommendations are in the report: please repeat the root cause analysis and confirm the corrective actions in writing.", ru: "Хорошо. Наши рекомендации в отчёте: пожалуйста, повторите анализ первопричин и подтвердите корректирующие действия письменно." },
                { who: "B", en: "We will. Our quality manager promised to send the corrective action plan by Wednesday.", ru: "Обязательно. Наш менеджер по качеству пообещал прислать план корректирующих действий до среды." }
              ],
              note: "Глаголы отчёта: stated, reported, confirmed, accepted, suggested, asked, promised."
            }
          ],
          listening: [
            {
              id: "wife-m9-w4-l1",
              title: "Отчёт о качестве",
              note: "Слушайте и запишите, что показали цифры и о чём сообщил поставщик.",
              script: [
                { en: "The quality report shows that the defect rate has fallen from three percent to one percent.", ru: "Отчёт о качестве показывает, что процент брака упал с трёх процентов до одного." },
                { en: "The inspector reported that the main issue was the incorrect tension on three machines.", ru: "Инспектор сообщил, что основной проблемой было неправильное натяжение на трёх машинах." },
                { en: "The supplier admitted that the fabric had been contaminated during packing and promised to replace the rolls by Friday.", ru: "Поставщик признал, что ткань была загрязнена при упаковке, и пообещал заменить рулоны до пятницы." },
                { en: "In conclusion, compliance with quality standards is confirmed, and the report must be submitted by Monday.", ru: "В заключение: соответствие стандартам качества подтверждено, а отчёт должен быть предоставлен до понедельника." }
              ],
              qs: [
                { q: "What did the supplier admit?", options: ["The fabric had been contaminated during packing", "The price was too high", "The delivery was early"], a: 0, explain: "The supplier admitted that the fabric had been contaminated during packing." },
                { q: "By when must the report be submitted?", options: ["By Friday", "By Monday", "By Wednesday"], a: 1, explain: "the report must be submitted by Monday." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The inspector said that the defect rate ___ two percent.", options: ["was", "is", "will be"], a: 0, tag: "Косвенная речь", explain: "is → was в косвенной речи." },
            { type: "gap", q: "The supplier said they ___ (send) a replacement. (will → would)", a: "would send", tag: "Косвенная речь", explain: "will → would: would send." },
            { type: "choice", q: "The technologist asked ___ we had checked the tension.", options: ["if", "that", "what"], a: 0, tag: "Косвенная речь", explain: "asked if — спросил, ли..." },
            { type: "gap", q: "The manager told us ___ send the batch. (not / to send)", a: "not to send", tag: "Косвенная речь", explain: "tell somebody not to do something." },
            { type: "choice", q: "She asked us ___ the pieces.", options: ["to re-inspect", "re-inspect", "re-inspecting"], a: 0, tag: "Косвенная речь", explain: "ask somebody to do something." },
            { type: "gap", q: "In ___ , the defect rate has fallen by half. (В заключение)", a: "conclusion", tag: "Лексика", explain: "In conclusion — в заключение." },
            { type: "translate", q: "Отчёт показывает явное улучшение качества.", a: "The report shows a clear improvement in quality.", accept: ["the report shows a clear improvement in quality", "the report shows a clear improvement of quality"], tag: "Перевод", explain: "improvement in quality." },
            { type: "choice", q: "The report must be ___ by Friday.", options: ["submitted", "submit", "submitting"], a: 0, tag: "Лексика", explain: "must be submitted — должен быть предоставлен." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 9",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "If the fabric ___ the specification, it will pass the inspection.", options: ["meets", "will meet", "meet"], a: 0, tag: "Условные", explain: "После if — Present Simple." },
          { type: "gap", q: "The piece must ___ rejected if the deviation is too big. (be / to be)", a: "be", tag: "Условные", explain: "must be rejected." },
          { type: "choice", q: "___ the fabric complies with our specifications, we will not accept the batch.", options: ["Unless", "If", "When"], a: 0, tag: "Условные", explain: "unless = if not." },
          { type: "gap", q: "The batch will be accepted ___ the defect rate is below one percent. (если не)", a: "unless", tag: "Условные", explain: "unless." },
          { type: "choice", q: "The measurement is within the tolerance ___ .", options: ["range", "row", "rank"], a: 0, tag: "Лексика", explain: "tolerance range." },
          { type: "translate", q: "Ткань должна соответствовать нашим техническим условиям.", a: "The fabric must comply with our specifications.", accept: ["the fabric must comply with our specifications", "the fabric must meet our specifications"], tag: "Перевод", explain: "comply with." },
          { type: "choice", q: "The seam puckers ___ the tension is too tight.", options: ["because of", "because", "due"], a: 1, tag: "Связки", explain: "because + предложение." },
          { type: "gap", q: "Skipped stitches are caused ___ a blunt needle. (предлог)", a: "by", tag: "Связки", explain: "be caused by." },
          { type: "choice", q: "A blunt needle ___ skipped stitches.", options: ["leads to", "leads", "results"], a: 0, tag: "Связки", explain: "lead to." },
          { type: "choice", q: "Ten pieces ___ rejected during the final inspection.", options: ["were", "was", "are"], a: 0, tag: "Пассив", explain: "were rejected." },
          { type: "gap", q: "All reworked pieces ___ (to re-inspect) before packing. (Past Simple Passive)", a: "were re-inspected", tag: "Пассив", explain: "were re-inspected." },
          { type: "choice", q: "The inspector said that the defect rate ___ two percent.", options: ["was", "is", "will be"], a: 0, tag: "Косвенная речь", explain: "is → was." },
          { type: "choice", q: "The technologist asked ___ we had checked the tension.", options: ["if", "that", "what"], a: 0, tag: "Косвенная речь", explain: "asked if." },
          { type: "gap", q: "The manager told us ___ send the batch. (not to send)", a: "not to send", tag: "Косвенная речь", explain: "told us not to send." },
          { type: "translate", q: "Отчёт показывает явное улучшение качества.", a: "The report shows a clear improvement in quality.", accept: ["the report shows a clear improvement in quality", "the report shows a clear improvement of quality"], tag: "Перевод", explain: "improvement in quality." }
        ]
      },
      tips: [
        "Критерии приёмки проговаривайте через if / unless: If the defect rate is above..., the batch must be reworked.",
        "О причине дефекта говорите связками: was caused by, because of, due to, leads to, results in; о результате — therefore, as a result.",
        "В отчёте о браке используйте пассив: were rejected, were re-sewn, were re-inspected, and in the quality report — reported speech: the inspector reported that..."
      ]
    },
    {
      id: "m10",
      num: 10,
      title: "Месяц 10. Планирование производства и сроки",
      subtitle: "Загрузка и производительность, сроки и задержки, приоритеты и авралы, отчёт руководству",
      goal: "К концу месяца вы планируете загрузку цеха, обсуждаете сроки и задержки, расставляете приоритеты в авральной ситуации и отчитываетесь руководству о результатах месяца.",
      weeks: [
        {
          id: "m10w1",
          num: 1,
          title: "Неделя 1. Загрузка и производительность",
          focus: "Future forms (will, going to, Present Continuous, Present Simple), 14 слов о загрузке производства",
          plan: [
            { d: "Пн", t: "Словарь: производительность, загрузка, узкое место, портфель заказов", m: 20 },
            { d: "Вт", t: "Грамматика: будущие формы времени, by / not until", m: 20 },
            { d: "Ср", t: "Диалог 1 «Планируем загрузку на месяц»", m: 20 },
            { d: "Чт", t: "Аудирование: о загрузке цеха", m: 15 },
            { d: "Пт", t: "Диалог 2 «Сможем ли мы выполнить заказ?» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "capacity", ipa: "/kəˈpæsəti/", ru: "производительность, мощность", ex: "Our capacity is 500 pieces a week.", exRu: "Наша производительность — 500 изделий в неделю.", tag: "загрузка" },
            { en: "workload", ipa: "/ˈwɜːkləʊd/", ru: "загрузка, объём работы", ex: "The workload is very high this month.", exRu: "В этом месяце очень высокая загрузка.", tag: "загрузка" },
            { en: "output", ipa: "/ˈaʊtpʊt/", ru: "выпуск, объём выпуска", ex: "The monthly output must reach 2,000 pieces.", exRu: "Месячный выпуск должен достичь 2 000 изделий.", tag: "загрузка" },
            { en: "productivity", ipa: "/ˌprɒdʌkˈtɪvəti/", ru: "производительность труда", ex: "Productivity grew by ten percent.", exRu: "Производительность труда выросла на десять процентов.", tag: "загрузка" },
            { en: "overtime", ipa: "/ˈəʊvətaɪm/", ru: "сверхурочная работа", ex: "We will have to work overtime this week.", exRu: "На этой неделе нам придётся работать сверхурочно.", tag: "загрузка" },
            { en: "bottleneck", ipa: "/ˈbɒtlnek/", ru: "узкое место", ex: "The cutting stage is our main bottleneck.", exRu: "Раскрой — наше главное узкое место.", tag: "загрузка" },
            { en: "backlog", ipa: "/ˈbæklɒɡ/", ru: "портфель невыполненных заказов", ex: "There is a backlog of three hundred dresses.", exRu: "Накопилось триста невыполненных платьев.", tag: "загрузка" },
            { en: "order book", ipa: "/ˈɔːdə bʊk/", ru: "портфель заказов", ex: "Our order book is full until September.", exRu: "Наш портфель заказов заполнен до сентября.", tag: "загрузка" },
            { en: "staff", ipa: "/stɑːf/", ru: "персонал", ex: "We don't have enough staff for a second shift.", exRu: "У нас недостаточно персонала для второй смены.", tag: "загрузка" },
            { en: "hire", ipa: "/ˈhaɪə/", ru: "нанимать", ex: "We are going to hire five more seamstresses.", exRu: "Мы собираемся нанять ещё пять швей.", tag: "загрузка" },
            { en: "outsource", ipa: "/ˈaʊtsɔːs/", ru: "отдать на подряд, на аутсорсинг", ex: "We could outsource part of the order to a partner workshop.", exRu: "Мы могли бы отдать часть заказа на партнёрскую мастерскую.", tag: "загрузка" },
            { en: "plan", ipa: "/plæn/", ru: "план; планировать", ex: "We need to plan the workload for next month.", exRu: "Нам нужно спланировать загрузку на следующий месяц.", tag: "загрузка" },
            { en: "understaffed", ipa: "/ˌʌndəˈstɑːft/", ru: "неукомплектованный персоналом", ex: "The evening shift is understaffed.", exRu: "Вечерняя смена неукомплектована.", tag: "загрузка" },
            { en: "double shift", ipa: "/ˌdʌbl ˈʃɪft/", ru: "работа в две смены", ex: "We can work a double shift to meet the deadline.", exRu: "Мы можем работать в две смены, чтобы уложиться в срок.", tag: "загрузка" }
          ],
          grammar: [
            {
              title: "Future forms: will, going to, Present Continuous, Present Simple",
              text: "will — спонтанное решение, обещание, прогноз: I'll call the supplier. / We'll finish the batch by Friday.\nbe going to — намерение, план: We are going to hire two more seamstresses.\nPresent Continuous — договорённость на конкретное время: We are working a double shift on Saturday.\nPresent Simple — расписание: The evening shift starts at two.",
              table: {
                head: ["Форма", "Когда используем", "Пример"],
                rows: [
                  ["will", "решение сейчас, обещание, прогноз", "I'll call the supplier right now."],
                  ["be going to", "намерение, план", "We're going to outsource the packing stage."],
                  ["Present Continuous", "договорённость", "We're working a double shift on Saturday."],
                  ["Present Simple", "расписание", "The evening shift starts at two."]
                ]
              },
              tip: "В разговоре о загрузке цеха чаще всего звучат be going to (планы) и Present Continuous (конкретные договорённости)."
            },
            {
              title: "by, not until и not later than в сроках",
              text: "by — не позднее какого-то момента: We will finish the batch by Friday.\nnot ... until — только начиная с какого-то момента: The fabric will not arrive until Monday.\nnot later than — не позднее чем (формально): The order must be shipped not later than the 20th of May.\n\nСравните: by Friday (закончим к пятнице) — until Friday (будем работать до пятницы).",
              table: {
                head: ["Выражение", "Значение", "Пример"],
                rows: [
                  ["by + время", "не позднее", "We will finish the batch by Friday."],
                  ["not ... until + время", "только начиная с", "The fabric won't arrive until Monday."],
                  ["not later than", "не позднее чем", "The order must be shipped not later than the 20th of May."]
                ]
              },
              tip: "by и until взаимозаменяемы не всегда: finish by Friday (завершить к пятнице), work until Friday (работать до пятницы)."
            }
          ],
          dialogues: [
            {
              title: "Планируем загрузку на месяц",
              scene: "Руководитель производства и технолог обсуждают, как выполнить большой портфель заказов.",
              lines: [
                { who: "A", en: "Our order book is full until September. Can we handle this workload?", ru: "Наш портфель заказов заполнен до сентября. Справимся ли мы с такой загрузкой?" },
                { who: "B", en: "Our capacity is about five hundred pieces a week. The current backlog is three hundred dresses, so we are going to need more staff.", ru: "Наша производительность — около пятисот изделий в неделю. Текущий портфель невыполненных заказов — триста платьев, поэтому нам понадобится больше персонала." },
                { who: "A", en: "What is the bottleneck?", ru: "Где узкое место?" },
                { who: "B", en: "The cutting stage. The evening shift is understaffed, so the fabric waits two days before cutting.", ru: "Раскрой. Вечерняя смена неукомплектована, поэтому ткань ждёт раскроя по два дня." },
                { who: "A", en: "What do you suggest?", ru: "Что вы предлагаете?" },
                { who: "B", en: "First, we are going to hire five more seamstresses. Second, we are working a double shift on Saturday to clear the backlog.", ru: "Во-первых, мы собираемся нанять ещё пять швей. Во-вторых, в субботу мы работаем в две смены, чтобы разгрузить портфель." },
                { who: "A", en: "And if that is not enough?", ru: "А если этого не хватит?" },
                { who: "B", en: "We could outsource part of the order to a partner workshop. I'll call them today and ask about their capacity.", ru: "Мы могли бы отдать часть заказа на партнёрскую мастерскую. Я позвоню им сегодня и спрошу об их производительности." },
                { who: "A", en: "Good. When will the first batch be ready?", ru: "Хорошо. Когда будет готова первая партия?" },
                { who: "B", en: "We will finish it by Friday. The fabric for the second batch will not arrive until Monday, so the output will grow next week.", ru: "Мы закончим её к пятнице. Ткань для второй партии придёт только в понедельник, поэтому выпуск вырастет на следующей неделе." }
              ],
              note: "Планирование: are going to hire, are working a double shift, could outsource, will finish by Friday, will not arrive until Monday."
            },
            {
              title: "Сможем ли мы выполнить заказ?",
              scene: "Менеджер по продажам спрашивает, возьмётся ли цех за срочный заказ на 600 изделий.",
              lines: [
                { who: "A", en: "A client wants six hundred dresses by the 20th of June. Can we do it?", ru: "Клиент хочет шестьсот платьев к 20 июня. Мы справимся?" },
                { who: "B", en: "Let me check our workload. This month we are already working at full capacity.", ru: "Давайте посмотрим нашу загрузку. В этом месяце мы уже работаем на полной мощности." },
                { who: "A", en: "What if we hire temporary staff?", ru: "А если нанять временный персонал?" },
                { who: "B", en: "If we hire four more seamstresses next week, our output will reach seven hundred pieces a month. Then we will meet the deadline.", ru: "Если мы наймём ещё четырёх швей на следующей неделе, наш выпуск достигнет семисот изделий в месяц. Тогда мы уложимся в срок." },
                { who: "A", en: "And when will they start?", ru: "А когда они начнут?" },
                { who: "B", en: "They are starting on Monday. I'm meeting the HR manager tomorrow to confirm the plan.", ru: "Они выходят в понедельник. Завтра я встречаюсь с HR-менеджером, чтобы подтвердить план." },
                { who: "A", en: "Great. Should I confirm the order to the client?", ru: "Отлично. Подтверждать заказ клиенту?" },
                { who: "B", en: "Yes, but tell them we will ship the first three hundred pieces by the 10th of June. The rest will not be ready until the 20th.", ru: "Да, но скажите, что первые триста изделий мы отгрузим к 10 июня. Остальное будет готово только к 20-му." },
                { who: "A", en: "Understood. I'll confirm it in writing.", ru: "Понял. Подтвержу это письменно." }
              ],
              note: "Прогноз и план: are already working, are starting on Monday, I'm meeting tomorrow, will reach, will not be ready until..."
            }
          ],
          listening: [
            {
              id: "wife-m10-w1-l1",
              title: "О загрузке цеха",
              note: "Слушайте и запишите производительность цеха, узкое место и план действий.",
              script: [
                { en: "Our capacity is five hundred pieces a week, but the order book is full until September.", ru: "Наша производительность — пятьсот изделий в неделю, но портфель заказов заполнен до сентября." },
                { en: "The main bottleneck is the cutting stage, because the evening shift is understaffed.", ru: "Главное узкое место — раскрой, потому что вечерняя смена неукомплектована." },
                { en: "We are going to hire five more seamstresses and work a double shift on Saturday.", ru: "Мы собираемся нанять ещё пять швей и работать в две смены в субботу." },
                { en: "If that is not enough, we will outsource part of the order to a partner workshop.", ru: "Если этого не хватит, мы отдадим часть заказа на партнёрскую мастерскую." }
              ],
              qs: [
                { q: "What is the main bottleneck?", options: ["The packing stage", "The cutting stage", "The ironing stage"], a: 1, explain: "The main bottleneck is the cutting stage." },
                { q: "What are they going to do on Saturday?", options: ["Hire new staff", "Work a double shift", "Outsource the packing"], a: 1, explain: "work a double shift on Saturday." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "Our ___ is 500 pieces a week.", options: ["capacity", "capable", "capacities"], a: 0, tag: "Лексика", explain: "capacity — производительность, мощность." },
            { type: "gap", q: "The cutting stage is our main ___ . (узкое место)", a: "bottleneck", tag: "Лексика", explain: "bottleneck — узкое место." },
            { type: "choice", q: "The evening shift is ___ : we need two more seamstresses.", options: ["understaffed", "understaff", "staffing"], a: 0, tag: "Лексика", explain: "understaffed — неукомплектованный персоналом." },
            { type: "gap", q: "We are going ___ hire five more seamstresses. (to / for)", a: "to", tag: "Future", explain: "be going to + глагол." },
            { type: "choice", q: "We ___ going to outsource part of the order.", options: ["are", "is", "will"], a: 0, tag: "Future", explain: "We are going to outsource." },
            { type: "gap", q: "The fabric will not arrive ___ Monday. (только в понедельник)", a: "until", tag: "Future", explain: "not ... until — только начиная с." },
            { type: "translate", q: "В субботу мы работаем в две смены. (договорённость)", a: "We are working a double shift on Saturday.", accept: ["we are working a double shift on saturday", "we're working a double shift on saturday", "on saturday we are working a double shift"], tag: "Перевод", explain: "Present Continuous для договорённости." },
            { type: "choice", q: "There is a ___ of three hundred dresses, so we need to work overtime.", options: ["backlog", "backup", "backdrop"], a: 0, tag: "Лексика", explain: "backlog — портфель невыполненных заказов." }
          ]
        },
        {
          id: "m10w2",
          num: 2,
          title: "Неделя 2. Сроки и задержки",
          focus: "Time clauses: when, until, before, after, as soon as, while + Present Simple, 14 слов о сроках и задержках",
          plan: [
            { d: "Пн", t: "Словарь: отставание от графика, наверстать, ускорить, отложить", m: 20 },
            { d: "Вт", t: "Грамматика: придаточные времени (when, until, before, as soon as, while)", m: 20 },
            { d: "Ср", t: "Диалог 1 «Заказ под угрозой срыва»", m: 20 },
            { d: "Чт", t: "Аудирование: сообщение о задержке", m: 15 },
            { d: "Пт", t: "Диалог 2 «Планируем график пошива» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "behind schedule", ipa: "/bɪˌhaɪnd ˈʃedjuːl/", ru: "с отставанием от графика", ex: "The order is two days behind schedule.", exRu: "Заказ отстаёт от графика на два дня.", tag: "сроки" },
            { en: "ahead of schedule", ipa: "/əˌhed əv ˈʃedjuːl/", ru: "с опережением графика", ex: "The first batch was finished ahead of schedule.", exRu: "Первая партия была закончена с опережением графика.", tag: "сроки" },
            { en: "on schedule", ipa: "/ɒn ˈʃedjuːl/", ru: "по графику", ex: "We are still on schedule.", exRu: "Мы всё ещё идём по графику.", tag: "сроки" },
            { en: "tight deadline", ipa: "/ˌtaɪt ˈdedlaɪn/", ru: "сжатый срок", ex: "We are working to a tight deadline.", exRu: "Мы работаем в условиях сжатого срока.", tag: "сроки" },
            { en: "put off", ipa: "/ˌpʊt ˈɒf/", ru: "откладывать", ex: "Don't put off the cutting until Monday.", exRu: "Не откладывайте раскрой до понедельника.", tag: "сроки" },
            { en: "setback", ipa: "/ˈsetbæk/", ru: "задержка, неудача", ex: "The machine breakdown was a serious setback.", exRu: "Поломка машины стала серьёзной задержкой.", tag: "сроки" },
            { en: "catch up", ipa: "/ˌkætʃ ˈʌp/", ru: "наверстать", ex: "We need to catch up on the schedule.", exRu: "Нам нужно наверстать отставание по графику.", tag: "сроки" },
            { en: "speed up", ipa: "/ˌspiːd ˈʌp/", ru: "ускорить", ex: "Can we speed up the packing stage?", exRu: "Мы можем ускорить упаковку?", tag: "сроки" },
            { en: "slow down", ipa: "/ˌsləʊ ˈdaʊn/", ru: "замедлить", ex: "The new machine slowed down the line at first.", exRu: "Новая машина поначалу замедлила линию.", tag: "сроки" },
            { en: "in time", ipa: "/ɪn ˈtaɪm/", ru: "вовремя, успеть к сроку", ex: "We must finish the order in time for the delivery.", exRu: "Мы должны закончить заказ вовремя, к отгрузке.", tag: "сроки" },
            { en: "on time", ipa: "/ɒn ˈtaɪm/", ru: "точно в срок", ex: "The shipment arrived on time.", exRu: "Поставка прибыла точно в срок.", tag: "сроки" },
            { en: "reschedule", ipa: "/ˌriːˈʃedjuːl/", ru: "перенести (на другое время)", ex: "We had to reschedule the fitting to Friday.", exRu: "Нам пришлось перенести примерку на пятницу.", tag: "сроки" },
            { en: "urgent", ipa: "/ˈɜːdʒənt/", ru: "срочный", ex: "This order is urgent.", exRu: "Этот заказ срочный.", tag: "сроки" },
            { en: "extension", ipa: "/ɪkˈstenʃn/", ru: "продление", ex: "Could you give us a short extension?", exRu: "Не могли бы вы дать нам небольшое продление?", tag: "сроки" }
          ],
          grammar: [
            {
              title: "Придаточные времени: when, until, before, after, as soon as, while",
              text: "В придаточных времени будущее выражается через Present Simple — без will.\nWhen the fabric arrives, we will start cutting.\nWe will not start cutting until the fabric arrives.\nBefore we pack the order, we will check every piece.\nAfter we finish this order, we will start the next one.\nAs soon as the batch is ready, I will call you.\nWhile the machine is working, do not open the cover.",
              table: {
                head: ["Союз", "Значение", "Пример"],
                rows: [
                  ["when", "когда", "When the fabric arrives, we will start cutting."],
                  ["until", "до тех пор пока не", "We won't start until the fabric arrives."],
                  ["before / after", "до / после", "Before we pack, we will check every piece."],
                  ["as soon as", "как только", "As soon as the batch is ready, I will call you."],
                  ["while", "в то время как", "While the machine is working, do not open the cover."]
                ]
              },
              tip: "После when, until, before, after, as soon as, while — Present Simple, даже если речь о будущем: When the fabric arrives (не will arrive), we will start."
            },
            {
              title: "until и by: в чём разница",
              text: "until — до какого-то момента (действие продолжается или не начинается): We will wait until the fabric arrives. / We won't start until Monday.\nby — не позднее какого-то момента: We will finish the batch by Friday. / The fabric must arrive by Wednesday.\n\nЕсли ткань не придёт до среды, мы отстанем от графика: If the fabric doesn't arrive by Wednesday, we will be behind schedule.",
              table: {
                head: ["Предлог", "Значение", "Пример"],
                rows: [
                  ["until", "до (действие длится или ждёт)", "We will wait until Monday."],
                  ["by", "не позднее", "We will finish the batch by Monday."],
                  ["not ... until", "только начиная с", "The fabric won't arrive until Monday."]
                ]
              },
              tip: "Сравните: We will work until Friday (будем работать до пятницы) — We will finish it by Friday (закончим к пятнице)."
            }
          ],
          dialogues: [
            {
              title: "Заказ под угрозой срыва",
              scene: "Ткань для заказа задержалась. Руководитель производства и мастер обсуждают, как наверстать график.",
              lines: [
                { who: "A", en: "The supplier says the fabric will not arrive until Wednesday. Will we meet the deadline?", ru: "Поставщик говорит, что ткань придёт только в среду. Мы уложимся в срок?" },
                { who: "B", en: "That's a serious setback. We are already two days behind schedule.", ru: "Это серьёзная задержка. Мы уже отстаём от графика на два дня." },
                { who: "A", en: "Can we catch up?", ru: "Мы можем наверстать?" },
                { who: "B", en: "Yes, if we act quickly. As soon as the fabric arrives, we will start cutting in two shifts.", ru: "Да, если будем действовать быстро. Как только ткань придёт, мы начнём раскрой в две смены." },
                { who: "A", en: "And if it arrives late on Wednesday?", ru: "А если она придёт поздно в среду?" },
                { who: "B", en: "Then we will start on Thursday morning. We won't finish the order until Monday, so we will be three days late.", ru: "Тогда мы начнём в четверг утром. Мы закончим заказ только в понедельник, так что опоздаем на три дня." },
                { who: "A", en: "Could we speed up the packing stage?", ru: "Мы могли бы ускорить упаковку?" },
                { who: "B", en: "Yes, after we finish the first two hundred pieces, we will pack them while the others are being sewn. And we shouldn't put off the fitting of the new samples until next week.", ru: "Да, после того как мы закончим первые двести изделий, мы упакуем их, пока шьются остальные. И не стоит откладывать примерку новых образцов до следующей недели." },
                { who: "A", en: "Good. I'll ask the client for a short extension and reschedule the delivery to Tuesday.", ru: "Хорошо. Я попрошу у клиента небольшое продление и перенесу поставку на вторник." },
                { who: "B", en: "Do it today — before the client starts calling us.", ru: "Сделайте это сегодня — прежде чем клиент начнёт нам звонить." }
              ],
              note: "Придаточные времени: As soon as the fabric arrives, we will start... / We won't finish until Monday / After we finish..., we will pack..."
            },
            {
              title: "Планируем график пошива",
              scene: "Технолог и мастер составляют план, чтобы наверстать отставание.",
              lines: [
                { who: "A", en: "Let's plan the week step by step. When do we start cutting?", ru: "Давайте спланируем неделю по шагам. Когда начинаем раскрой?" },
                { who: "B", en: "As soon as the fabric is unloaded, we will start cutting. That will be Wednesday afternoon.", ru: "Как только ткань разгрузят, мы начнём раскрой. Это будет в среду днём." },
                { who: "A", en: "When will the first batch be ready for sewing?", ru: "Когда первая партия будет готова к пошиву?" },
                { who: "B", en: "Before the evening shift starts, we will finish cutting the first batch. Then the seamstresses will start sewing at four.", ru: "До начала вечерней смены мы закончим раскрой первой партии. Затем швеи начнут шить в четыре." },
                { who: "A", en: "What about the fittings?", ru: "А примерки?" },
                { who: "B", en: "We will do the fittings while the second batch is being cut. After the fitting is finished, we will correct the patterns immediately.", ru: "Мы проведём примерки, пока кроится вторая партия. После окончания примерки мы сразу исправим лекала." },
                { who: "A", en: "And when will everything be packed?", ru: "А когда всё будет упаковано?" },
                { who: "B", en: "We will pack the order on Sunday. We'll finish in time for the Monday delivery — if nothing else goes wrong.", ru: "Мы упакуем заказ в воскресенье. Закончим вовремя к понедельничной отгрузке — если ничего больше не случится." },
                { who: "A", en: "Let's hope so. I'll inform the client that we are catching up.", ru: "Будем надеяться. Я сообщу клиенту, что мы наверстываем график." }
              ],
              note: "План по шагам: As soon as..., Before..., while..., After..., on Sunday, in time for..."
            }
          ],
          listening: [
            {
              id: "wife-m10-w2-l1",
              title: "Сообщение о задержке",
              note: "Слушайте и запишите причину задержки, новый срок и план действий.",
              script: [
                { en: "I'm calling about your order. The fabric will not arrive until Wednesday because of a transport delay.", ru: "Я звоню по поводу вашего заказа. Ткань придёт только в среду из-за транспортной задержки." },
                { en: "This is a serious setback: we are already two days behind schedule.", ru: "Это серьёзная задержка: мы уже отстаём от графика на два дня." },
                { en: "As soon as the fabric arrives, we will start cutting in two shifts to catch up.", ru: "Как только ткань придёт, мы начнём раскрой в две смены, чтобы наверстать график." },
                { en: "We will finish the order by Monday and pack it in time for the delivery on Tuesday.", ru: "Мы закончим заказ к понедельнику и упакуем его вовремя к отгрузке во вторник." }
              ],
              qs: [
                { q: "When will the fabric arrive?", options: ["On Monday", "On Wednesday", "On Tuesday"], a: 1, explain: "The fabric will not arrive until Wednesday." },
                { q: "How will they catch up?", options: ["They will outsource the order", "They will start cutting in two shifts", "They will reschedule the order to next month"], a: 1, explain: "we will start cutting in two shifts to catch up." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "When the fabric ___ , we will start cutting.", options: ["arrives", "will arrive", "arrive"], a: 0, tag: "Придаточные времени", explain: "После when — Present Simple: arrives." },
            { type: "gap", q: "We will not start cutting ___ the fabric arrives. (до тех пор пока не)", a: "until", tag: "Придаточные времени", explain: "not ... until." },
            { type: "choice", q: "As soon as the batch ___ ready, I will call you.", options: ["is", "will be", "was"], a: 0, tag: "Придаточные времени", explain: "После as soon as — Present Simple: is." },
            { type: "gap", q: "Before we ___ (to pack) the order, we will check every piece. (Present Simple)", a: "pack", tag: "Придаточные времени", explain: "После before — Present Simple: pack." },
            { type: "choice", q: "The order is two days ___ schedule.", options: ["behind", "after", "back"], a: 0, tag: "Лексика", explain: "behind schedule — с отставанием от графика." },
            { type: "gap", q: "We need to catch ___ on the schedule. (наверстать)", a: "up", tag: "Лексика", explain: "catch up — наверстать." },
            { type: "translate", q: "Сроки очень сжатые, но мы идём по графику.", a: "The deadline is tight, but we are on schedule.", accept: ["the deadline is tight but we are on schedule", "the deadline is very tight but we are on schedule", "the schedule is very tight but we are on schedule"], tag: "Перевод", explain: "on schedule — по графику." },
            { type: "choice", q: "Don't ___ off the cutting until Monday.", options: ["put", "take", "set"], a: 0, tag: "Лексика", explain: "put off — откладывать." }
          ]
        },
        {
          id: "m10w3",
          num: 3,
          title: "Неделя 3. Приоритеты и авралы",
          focus: "Modals of probability (may, might, could, must, can't), 14 слов о приоритетах и авралах",
          plan: [
            { d: "Пн", t: "Словарь: срочный заказ, аврал, пиковый сезон, резерв", m: 20 },
            { d: "Вт", t: "Грамматика: модальные глаголы вероятности, фразы приоритизации", m: 20 },
            { d: "Ср", t: "Диалог 1 «Аврал: срочный заказ»", m: 20 },
            { d: "Чт", t: "Аудирование: срочный заказ", m: 15 },
            { d: "Пт", t: "Диалог 2 «Планируем пиковый сезон» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "rush order", ipa: "/ˈrʌʃ ˌɔːdə/", ru: "срочный заказ", ex: "A rush order came in this morning.", exRu: "Сегодня утром поступил срочный заказ.", tag: "аврал" },
            { en: "emergency", ipa: "/ɪˈmɜːdʒənsi/", ru: "авария, чрезвычайная ситуация", ex: "We had an emergency at the packing stage.", exRu: "У нас была авария на упаковке.", tag: "аврал" },
            { en: "firefighting", ipa: "/ˈfaɪəfaɪtɪŋ/", ru: "«тушение пожаров», бесконечные авралы", ex: "Constant firefighting leaves no time for planning.", exRu: "Постоянные авралы не оставляют времени на планирование.", tag: "аврал" },
            { en: "crisis", ipa: "/ˈkraɪsɪs/", ru: "кризис", ex: "The team handled the crisis calmly.", exRu: "Команда спокойно справилась с кризисом.", tag: "аврал" },
            { en: "peak season", ipa: "/ˌpiːk ˈsiːzn/", ru: "высокий сезон", ex: "November is our peak season.", exRu: "Ноябрь — наш высокий сезон.", tag: "аврал" },
            { en: "buffer", ipa: "/ˈbʌfə/", ru: "запас, буфер", ex: "We keep a buffer of two days in the schedule.", exRu: "Мы держим в графике запас в два дня.", tag: "планирование" },
            { en: "spare capacity", ipa: "/ˌspeə kəˈpæsəti/", ru: "резервные мощности", ex: "Do we have any spare capacity this week?", exRu: "Есть ли у нас резервные мощности на этой неделе?", tag: "планирование" },
            { en: "reassign", ipa: "/ˌriːəˈsaɪn/", ru: "перераспределить, переназначить", ex: "We can reassign two seamstresses from the skirt line.", exRu: "Мы можем перевести двух швей с линии юбок.", tag: "планирование" },
            { en: "reprioritize", ipa: "/ˌriːpraɪˈɒrətaɪz/", ru: "пересмотреть приоритеты", ex: "We need to reprioritize the orders.", exRu: "Нам нужно пересмотреть приоритеты заказов.", tag: "планирование" },
            { en: "overload", ipa: "/ˌəʊvəˈləʊd/", ru: "перегрузка", ex: "The cutting team is working on overload.", exRu: "Команда раскроя работает с перегрузкой.", tag: "аврал" },
            { en: "delegate", ipa: "/ˈdelɪɡeɪt/", ru: "делегировать", ex: "A good manager delegates routine tasks.", exRu: "Хороший руководитель делегирует рутинные задачи.", tag: "планирование" },
            { en: "critical", ipa: "/ˈkrɪtɪkl/", ru: "критический, ключевой", ex: "The client's order is critical for our reputation.", exRu: "Заказ клиента критически важен для нашей репутации.", tag: "планирование" },
            { en: "last-minute", ipa: "/ˌlɑːst ˈmɪnɪt/", ru: "в последнюю минуту", ex: "Last-minute changes always cause stress.", exRu: "Изменения в последнюю минуту всегда вызывают стресс.", tag: "аврал" },
            { en: "temporary", ipa: "/ˈtemprəri/", ru: "временный", ex: "We hired temporary staff for the peak season.", exRu: "Мы наняли временный персонал на высокий сезон.", tag: "планирование" }
          ],
          grammar: [
            {
              title: "Модальные глаголы вероятности: may, might, could, must, can't",
              text: "may / might / could — возможно (мы не уверены):\nThe fabric may arrive late — the supplier hasn't confirmed yet.\nWe might miss the deadline if we lose another day.\nIt could be a problem for the whole week.\n\nmust — наверняка (почти уверены): The machine must be overloaded — it's been running for ten hours.\ncan't — не может быть: It can't be a fabric shortage; we have enough in stock.",
              table: {
                head: ["Уверенность", "Модальный глагол", "Пример"],
                rows: [
                  ["возможно", "may / might / could", "We might miss the deadline."],
                  ["почти уверены", "must", "The machine must be overloaded."],
                  ["не может быть", "can't", "It can't be a fabric shortage."]
                ]
              },
              tip: "might + have + V3 — о прошлом: The supplier might have sent the fabric to the wrong address."
            },
            {
              title: "Приоритизация и распределение ресурсов: фразы",
              text: "This order is our top priority.\nLet's put the skirt line on hold until Monday.\nWe can reassign two seamstresses from the dress line.\nDo we have any spare capacity this week?\nIt's critical for our reputation.\nIt might be better to outsource the packing stage.\nWe need to reprioritize the orders before the peak season.",
              table: {
                head: ["Ситуация", "Фраза"],
                rows: [
                  ["выбрать главное", "This order is our top priority."],
                  ["приостановить", "Let's put the skirt line on hold until Monday."],
                  ["перебросить людей", "We can reassign two seamstresses to the rush order."],
                  ["проверить резервы", "Do we have any spare capacity?"],
                  ["предложить решение", "It might be better to outsource the packing stage."]
                ]
              },
              tip: "В аврале сначала скажите, что важнее всего, потом — что приостанавливаете, и только потом — кого перебрасываете."
            }
          ],
          dialogues: [
            {
              title: "Аврал: срочный заказ",
              scene: "Директор приносит срочный заказ от важного клиента. Руководитель производства решает, как его выполнить.",
              lines: [
                { who: "A", en: "We have a rush order from our biggest client: two hundred dresses by Friday. It's critical for our reputation.", ru: "У нас срочный заказ от крупнейшего клиента: двести платьев к пятнице. Это критически важно для нашей репутации." },
                { who: "B", en: "By Friday? That's very tight. We may not have enough capacity this week.", ru: "К пятнице? Это очень сжатый срок. Возможно, на этой неделе у нас не хватит мощностей." },
                { who: "A", en: "What are our options?", ru: "Какие у нас варианты?" },
                { who: "B", en: "First, this order becomes our top priority. We can put the skirt line on hold until Monday and reassign two seamstresses to the rush order.", ru: "Во-первых, этот заказ становится нашим главным приоритетом. Мы можем приостановить линию юбок до понедельника и перевести двух швей на срочный заказ." },
                { who: "A", en: "Will that be enough?", ru: "Этого хватит?" },
                { who: "B", en: "It might be. But the cutting team is already working on overload, so the fabric may arrive at the sewing stage late. It might be better to outsource the packing stage.", ru: "Возможно. Но команда раскроя уже работает с перегрузкой, поэтому ткань может поступить на пошив поздно. Возможно, будет лучше отдать упаковку на подряд." },
                { who: "A", en: "Do we have any spare capacity at our partner workshop?", ru: "Есть ли резервные мощности на нашей партнёрской мастерской?" },
                { who: "B", en: "They must have some space — they finished a big order last week. I'll call them right now.", ru: "У них наверняка есть место — они закончили большой заказ на прошлой неделе. Я позвоню им прямо сейчас." },
                { who: "A", en: "And what about the other orders?", ru: "А что с остальными заказами?" },
                { who: "B", en: "We'll have to reprioritize: the rush order first, the skirt line on hold, the rest on schedule. It can't be business as usual this week.", ru: "Придётся пересмотреть приоритеты: срочный заказ первым, линия юбок на паузе, остальное по графику. На этой неделе работать как обычно не получится." }
              ],
              note: "Модальные глаголы вероятности: may not have, might be, may arrive, must have, can't be. Приоритеты: top priority, put on hold, reassign, reprioritize."
            },
            {
              title: "Планируем пиковый сезон",
              scene: "Руководитель цеха и HR-менеджер готовятся к высокому сезону.",
              lines: [
                { who: "A", en: "November is our peak season. Are we ready?", ru: "Ноябрь — наш высокий сезон. Мы готовы?" },
                { who: "B", en: "Not yet. Last year the workload was so high that the team spent the whole month firefighting.", ru: "Ещё нет. В прошлом году загрузка была такой высокой, что команда весь месяц тушила пожары." },
                { who: "A", en: "What do you suggest?", ru: "Что вы предлагаете?" },
                { who: "B", en: "First, we are going to hire temporary staff in October. Second, we should keep a buffer of three days in the schedule — last-minute changes always cause stress.", ru: "Во-первых, в октябре мы собираемся нанять временный персонал. Во-вторых, нам следует держать в графике запас в три дня — изменения в последнюю минуту всегда вызывают стресс." },
                { who: "A", en: "And what about the managers?", ru: "А что насчёт руководителей?" },
                { who: "B", en: "They must delegate routine tasks and focus on critical orders only. Otherwise they will be overloaded again.", ru: "Они должны делегировать рутинные задачи и сосредоточиться только на критических заказах. Иначе они снова будут перегружены." },
                { who: "A", en: "Could the peak season be even bigger than last year?", ru: "Высокий сезон может оказаться ещё больше, чем в прошлом году?" },
                { who: "B", en: "It might be: we already have more orders than in October last year. So spare capacity will be our main issue.", ru: "Возможно: у нас уже больше заказов, чем в октябре прошлого года. Так что резервные мощности будут нашей главной проблемой." },
                { who: "A", en: "Then let's agree on the plan today.", ru: "Тогда давайте договоримся о плане сегодня." }
              ],
              note: "Планирование пикового сезона: peak season, firefighting, temporary staff, buffer, delegate, critical, overloaded, might be."
            }
          ],
          listening: [
            {
              id: "wife-m10-w3-l1",
              title: "Срочный заказ",
              note: "Слушайте и запишите, какой заказ поступил, что решили приостановить и почему.",
              script: [
                { en: "A rush order came in this morning from our biggest client: two hundred dresses by Friday.", ru: "Сегодня утром поступил срочный заказ от нашего крупнейшего клиента: двести платьев к пятнице." },
                { en: "This order is our top priority, so the skirt line will be put on hold until Monday.", ru: "Этот заказ — наш главный приоритет, поэтому линия юбок будет приостановлена до понедельника." },
                { en: "We might not have enough capacity, so the packing stage could be outsourced to our partner workshop.", ru: "Возможно, мощностей не хватит, поэтому упаковку могут отдать на подряд партнёрской мастерской." },
                { en: "The cutting team must be overloaded — they have been working overtime all week.", ru: "Команда раскроя, должно быть, перегружена — они всю неделю работают сверхурочно." }
              ],
              qs: [
                { q: "What is the rush order?", options: ["Two hundred dresses by Friday", "One hundred skirts by Monday", "Two hundred suits by Friday"], a: 0, explain: "two hundred dresses by Friday." },
                { q: "What will be put on hold?", options: ["The packing stage", "The skirt line", "The partner workshop"], a: 1, explain: "the skirt line will be put on hold until Monday." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The fabric ___ arrive late — the supplier hasn't confirmed yet.", options: ["may", "must", "can't"], a: 0, tag: "Модальные", explain: "Не уверены → may / might / could." },
            { type: "gap", q: "The machine ___ be overloaded — it's been running for ten hours. (наверняка)", a: "must", tag: "Модальные", explain: "Почти уверены → must." },
            { type: "choice", q: "It ___ be a fabric shortage; we have enough in stock.", options: ["can't", "must", "may"], a: 0, tag: "Модальные", explain: "Не может быть → can't." },
            { type: "gap", q: "We ___ miss the deadline if we lose another day. (можем: might / must)", a: "might", accept: ["may", "could"], tag: "Модальные", explain: "might miss — можем пропустить." },
            { type: "choice", q: "This order is our top ___ .", options: ["priority", "prior", "prioritize"], a: 0, tag: "Лексика", explain: "top priority — главный приоритет." },
            { type: "gap", q: "Do we have any spare ___ this week? (резервные мощности)", a: "capacity", tag: "Лексика", explain: "spare capacity — резервные мощности." },
            { type: "translate", q: "Возможно, будет лучше отдать упаковку на подряд.", a: "It might be better to outsource the packing stage.", accept: ["it might be better to outsource the packing stage", "it may be better to outsource the packing stage", "it might be better to outsource the packing"], tag: "Перевод", explain: "It might be better to + глагол." },
            { type: "choice", q: "We can ___ two seamstresses from the skirt line to help with the rush order.", options: ["reassign", "design", "resign"], a: 0, tag: "Лексика", explain: "reassign — перераспределить, перевести." }
          ]
        },
        {
          id: "m10w4",
          num: 4,
          title: "Неделя 4. Отчёт руководству",
          focus: "Present Perfect в отчёте, Present Perfect vs Past Simple, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: цель, KPI, доставка в срок, превысить, недовыполнение", m: 20 },
            { d: "Вт", t: "Грамматика: Present Perfect в отчёте руководству, отличие от Past Simple", m: 20 },
            { d: "Ср", t: "Диалог 1 «Ежемесячный отчёт руководству»", m: 20 },
            { d: "Чт", t: "Аудирование: отчёт о результатах месяца", m: 15 },
            { d: "Пт", t: "Диалог 2 «Вопросы директора по отчёту» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 10", m: 30 }
          ],
          vocab: [
            { en: "results", ipa: "/rɪˈzʌlts/", ru: "результаты", ex: "The results of the month are shown on this slide.", exRu: "Результаты месяца показаны на этом слайде.", tag: "отчёт" },
            { en: "target", ipa: "/ˈtɑːɡɪt/", ru: "плановый показатель, цель", ex: "We have reached our monthly target.", exRu: "Мы достигли месячного планового показателя.", tag: "отчёт" },
            { en: "KPI", ipa: "/ˌkeɪ piː ˈaɪ/", ru: "ключевой показатель эффективности", ex: "Our main KPI is on-time delivery.", exRu: "Наш главный KPI — доставка в срок.", tag: "отчёт" },
            { en: "on-time delivery", ipa: "/ˌɒn taɪm dɪˈlɪvəri/", ru: "доставка в срок", ex: "On-time delivery has improved to ninety-eight percent.", exRu: "Доставка в срок улучшилась до девяноста восьми процентов.", tag: "отчёт" },
            { en: "exceed", ipa: "/ɪkˈsiːd/", ru: "превысить", ex: "We have exceeded the plan by ten percent.", exRu: "Мы превысили план на десять процентов.", tag: "отчёт" },
            { en: "shortfall", ipa: "/ˈʃɔːtfɔːl/", ru: "недовыполнение, дефицит", ex: "There is a shortfall of two hundred pieces.", exRu: "Недовыполнение — двести изделий.", tag: "отчёт" },
            { en: "downtime", ipa: "/ˈdaʊntaɪm/", ru: "простой", ex: "Downtime has fallen by half this quarter.", exRu: "Простой сократился вдвое в этом квартале.", tag: "отчёт" },
            { en: "quarter", ipa: "/ˈkwɔːtə/", ru: "квартал", ex: "Sales have grown for three quarters in a row.", exRu: "Продажи растут три квартала подряд.", tag: "отчёт" },
            { en: "achieve", ipa: "/əˈtʃiːv/", ru: "достичь", ex: "We have achieved ninety-five percent of our target.", exRu: "Мы достигли девяноста пяти процентов плана.", tag: "отчёт" },
            { en: "milestone", ipa: "/ˈmaɪlstəʊn/", ru: "этап, контрольная точка", ex: "We have passed an important milestone.", exRu: "Мы прошли важный этап.", tag: "отчёт" },
            { en: "progress", ipa: "/ˈprəʊɡres/", ru: "прогресс, продвижение", ex: "We have made good progress on the new order.", exRu: "Мы добились хорошего прогресса по новому заказу.", tag: "отчёт" },
            { en: "average", ipa: "/ˈævərɪdʒ/", ru: "средний; в среднем", ex: "The average daily output is eighty pieces.", exRu: "Средний дневной выпуск — восемьдесят изделий.", tag: "отчёт" },
            { en: "revenue", ipa: "/ˈrevənjuː/", ru: "выручка", ex: "Revenue has increased by twelve percent this quarter.", exRu: "Выручка выросла на двенадцать процентов в этом квартале.", tag: "отчёт" },
            { en: "cost", ipa: "/kɒst/", ru: "расходы, себестоимость", ex: "Production costs have decreased this month.", exRu: "Производственные расходы снизились в этом месяце.", tag: "отчёт" }
          ],
          grammar: [
            {
              title: "Present Perfect в отчёте руководству",
              text: "We have reached our monthly target.\nOutput has increased by ten percent this quarter.\nWe have already shipped the first batch.\nWe haven't received the fabric from the supplier yet.\nOn-time delivery has improved since April.\nDowntime has fallen by half so far this year.\nWe have achieved ninety-five percent of the plan this month.\n\nМаркеры: this month, this quarter, so far, since, for, already, yet, just, over the last weeks.",
              table: {
                head: ["Фраза", "Что показывает"],
                rows: [
                  ["We have reached our target.", "результат к настоящему моменту"],
                  ["Output has increased by 10%.", "изменение за период, который ещё идёт"],
                  ["We have already shipped the first batch.", "уже сделано"],
                  ["We haven't received the fabric yet.", "ещё не сделано"]
                ]
              },
              tip: "В отчёте руководству Present Perfect подчёркивает результат: что уже сделано к сегодняшнему дню."
            },
            {
              title: "Present Perfect или Past Simple в отчёте?",
              text: "Период ещё не закончился → Present Perfect:\nThis month we have shipped 1,400 pieces. (месяц идёт)\n\nПериод закончился или есть точная дата → Past Simple:\nLast month we shipped 1,200 pieces. (месяц закончился)\nWe reached the target in May.\n\nСравните:\nWe have exceeded the plan this quarter. (квартал ещё идёт)\nWe exceeded the plan in the first quarter. (квартал закончился)",
              table: {
                head: ["Маркеры", "Время", "Пример"],
                rows: [
                  ["this month, this quarter, so far, since April", "Present Perfect", "Output has increased by 10% this quarter."],
                  ["last month, in May, yesterday, a week ago", "Past Simple", "Last month we shipped 1,200 pieces."]
                ]
              },
              tip: "Если есть точная дата или законченный период — только Past Simple."
            }
          ],
          dialogues: [
            {
              title: "Ежемесячный отчёт руководству",
              scene: "Руководитель производства представляет директору результаты месяца.",
              lines: [
                { who: "A", en: "Please give us a short report on this month's results.", ru: "Пожалуйста, кратко доложите о результатах этого месяца." },
                { who: "B", en: "Certainly. We have reached our monthly target: output has increased by ten percent, and we have achieved ninety-five percent of the plan.", ru: "Конечно. Мы достигли месячного плана: выпуск вырос на десять процентов, и мы выполнили девяносто пять процентов плана." },
                { who: "A", en: "What about the key indicators?", ru: "А что с ключевыми показателями?" },
                { who: "B", en: "Our main KPI is on-time delivery. It has improved to ninety-eight percent since April, and downtime has fallen by half this quarter.", ru: "Наш главный KPI — доставка в срок. Он улучшился до девяноста восьми процентов с апреля, а простой сократился вдвое в этом квартале." },
                { who: "A", en: "Have we exceeded the plan?", ru: "Мы превысили план?" },
                { who: "B", en: "Not yet. We have exceeded the plan for dresses, but there is a shortfall of two hundred pieces in the skirt line.", ru: "Пока нет. Мы превысили план по платьям, но по линии юбок есть недовыполнение — двести изделий." },
                { who: "A", en: "Why is there a shortfall?", ru: "Почему возникло недовыполнение?" },
                { who: "B", en: "The evening shift has been understaffed since the beginning of the month. We have already hired three seamstresses, and they start on Monday.", ru: "Вечерняя смена неукомплектована с начала месяца. Мы уже наняли трёх швей, и они выходят в понедельник." },
                { who: "A", en: "And what about revenue and costs?", ru: "А что с выручкой и расходами?" },
                { who: "B", en: "Revenue has increased by twelve percent this quarter, and production costs have decreased by four percent. We have made good progress on the new order, and we have passed an important milestone: the first batch has been shipped ahead of schedule.", ru: "Выручка выросла на двенадцать процентов в этом квартале, а производственные расходы снизились на четыре процента. Мы добились хорошего прогресса по новому заказу и прошли важный этап: первая партия отгружена с опережением графика." }
              ],
              note: "Present Perfect в отчёте: have reached, has increased, have achieved, has improved, has fallen, have already hired, have made, have passed."
            },
            {
              title: "Вопросы директора по отчёту",
              scene: "Директор задаёт уточняющие вопросы по отчёту.",
              lines: [
                { who: "A", en: "You said output has increased by ten percent. How does that compare with last month?", ru: "Вы сказали, что выпуск вырос на десять процентов. Как это соотносится с прошлым месяцем?" },
                { who: "B", en: "Last month we produced 1,800 pieces. This month we have already produced 2,000, so the average daily output is now eighty pieces.", ru: "В прошлом месяце мы произвели 1 800 изделий. В этом месяце мы уже произвели 2 000, так что средний дневной выпуск теперь восемьдесят изделий." },
                { who: "A", en: "Have we ever had such a high figure before?", ru: "У нас когда-нибудь была такая высокая цифра?" },
                { who: "B", en: "No, we haven't. This is the best result in two years.", ru: "Нет, не было. Это лучший результат за два года." },
                { who: "A", en: "And why has on-time delivery improved so much?", ru: "И почему доставка в срок так улучшилась?" },
                { who: "B", en: "We have introduced a buffer of two days in the schedule, and we have changed the packaging process. As a result, we have not missed a single delivery since April.", ru: "Мы ввели запас в два дня в графике и изменили процесс упаковки. В результате с апреля мы не сорвали ни одной поставки." },
                { who: "A", en: "Excellent. What will you do about the shortfall in skirts?", ru: "Отлично. Что вы сделаете с недовыполнением по юбкам?" },
                { who: "B", en: "We have already reassigned two seamstresses to the skirt line, and we are going to work a double shift next week. We expect to close the gap by the end of the month.", ru: "Мы уже перевели двух швей на линию юбок и собираемся работать в две смены на следующей неделе. Рассчитываем закрыть разрыв к концу месяца." }
              ],
              note: "Сравнение времён: Last month we produced (Past Simple) — This month we have already produced (Present Perfect)."
            }
          ],
          listening: [
            {
              id: "wife-m10-w4-l1",
              title: "Отчёт о результатах месяца",
              note: "Слушайте и запишите, какие показатели выросли и что произошло с доставкой в срок.",
              script: [
                { en: "We have reached our monthly target: output has increased by ten percent.", ru: "Мы достигли месячного плана: выпуск вырос на десять процентов." },
                { en: "On-time delivery has improved to ninety-eight percent since April, and downtime has fallen by half this quarter.", ru: "Доставка в срок улучшилась до девяноста восьми процентов с апреля, а простой сократился вдвое в этом квартале." },
                { en: "Revenue has increased by twelve percent, and production costs have decreased by four percent.", ru: "Выручка выросла на двенадцать процентов, а производственные расходы снизились на четыре процента." },
                { en: "There is still a shortfall of two hundred pieces in the skirt line, but we have already reassigned two seamstresses.", ru: "По линии юбок всё ещё есть недовыполнение — двести изделий, но мы уже перевели двух швей." }
              ],
              qs: [
                { q: "By how much has output increased?", options: ["By 5%", "By 10%", "By 12%"], a: 1, explain: "output has increased by ten percent." },
                { q: "What has happened to revenue?", options: ["It has increased by 12%", "It has decreased by 4%", "It has stayed the same"], a: 0, explain: "Revenue has increased by twelve percent." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "We ___ reached our monthly target.", options: ["have", "has", "are"], a: 0, tag: "Present Perfect", explain: "We have reached." },
            { type: "gap", q: "Output ___ (to increase) by ten percent this quarter.", a: "has increased", tag: "Present Perfect", explain: "Output has increased." },
            { type: "choice", q: "We haven't received the fabric from the supplier ___ .", options: ["yet", "already", "since"], a: 0, tag: "Present Perfect", explain: "yet — ещё (в конце предложения)." },
            { type: "gap", q: "On-time delivery ___ (to improve) since April. (Present Perfect)", a: "has improved", tag: "Present Perfect", explain: "has improved since April." },
            { type: "choice", q: "We have achieved ninety-five percent ___ our target.", options: ["of", "from", "in"], a: 0, tag: "Лексика", explain: "percent of our target." },
            { type: "gap", q: "We have made good ___ on the new order. (прогресс)", a: "progress", tag: "Лексика", explain: "make progress — добиваться прогресса." },
            { type: "translate", q: "В этом квартале мы превысили план на десять процентов.", a: "We have exceeded the plan by ten percent this quarter.", accept: ["we have exceeded the plan by ten percent this quarter", "this quarter we have exceeded the plan by ten percent", "we've exceeded the plan by ten percent this quarter"], tag: "Перевод", explain: "exceed the plan by ten percent." },
            { type: "choice", q: "Last month we ___ 1,200 pieces.", options: ["shipped", "have shipped", "ship"], a: 0, tag: "Past Simple", explain: "Last month — законченный период → Past Simple." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 10",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "Our ___ is 500 pieces a week.", options: ["capacity", "capable", "capacities"], a: 0, tag: "Лексика", explain: "capacity." },
          { type: "gap", q: "The cutting stage is our main ___ . (узкое место)", a: "bottleneck", tag: "Лексика", explain: "bottleneck." },
          { type: "gap", q: "We are going ___ hire five more seamstresses. (to / for)", a: "to", tag: "Future", explain: "be going to hire." },
          { type: "gap", q: "The fabric will not arrive ___ Monday. (только в понедельник)", a: "until", tag: "Future", explain: "not ... until." },
          { type: "translate", q: "В субботу мы работаем в две смены. (договорённость)", a: "We are working a double shift on Saturday.", accept: ["we are working a double shift on saturday", "we're working a double shift on saturday", "on saturday we are working a double shift"], tag: "Перевод", explain: "Present Continuous для договорённости." },
          { type: "choice", q: "When the fabric ___ , we will start cutting.", options: ["arrives", "will arrive", "arrive"], a: 0, tag: "Придаточные времени", explain: "После when — Present Simple." },
          { type: "gap", q: "We will not start cutting ___ the fabric arrives. (до тех пор пока не)", a: "until", tag: "Придаточные времени", explain: "not ... until." },
          { type: "choice", q: "As soon as the batch ___ ready, I will call you.", options: ["is", "will be", "was"], a: 0, tag: "Придаточные времени", explain: "После as soon as — Present Simple." },
          { type: "choice", q: "The order is two days ___ schedule.", options: ["behind", "after", "back"], a: 0, tag: "Лексика", explain: "behind schedule." },
          { type: "choice", q: "The fabric ___ arrive late — the supplier hasn't confirmed yet.", options: ["may", "must", "can't"], a: 0, tag: "Модальные", explain: "Не уверены → may / might / could." },
          { type: "gap", q: "The machine ___ be overloaded — it's been running for ten hours. (наверняка)", a: "must", tag: "Модальные", explain: "Почти уверены → must." },
          { type: "choice", q: "It ___ be a fabric shortage; we have enough in stock.", options: ["can't", "must", "may"], a: 0, tag: "Модальные", explain: "Не может быть → can't." },
          { type: "choice", q: "We ___ reached our monthly target.", options: ["have", "has", "are"], a: 0, tag: "Present Perfect", explain: "We have reached." },
          { type: "gap", q: "Output ___ (to increase) by ten percent this quarter.", a: "has increased", tag: "Present Perfect", explain: "has increased." },
          { type: "translate", q: "В этом квартале мы превысили план на десять процентов.", a: "We have exceeded the plan by ten percent this quarter.", accept: ["we have exceeded the plan by ten percent this quarter", "this quarter we have exceeded the plan by ten percent", "we've exceeded the plan by ten percent this quarter"], tag: "Перевод", explain: "exceed the plan by ten percent." }
        ]
      },
      tips: [
        "Планируя загрузку, используйте be going to (намерения) и Present Continuous (договорённости): We are going to hire..., We are working a double shift on Saturday.",
        "В разговоре о сроках помните: after when / until / before / as soon as — Present Simple, а by Friday и until Friday — разные вещи.",
        "В аврале говорите по схеме: top priority → put on hold → reassign → it might be better to outsource.",
        "В отчёте руководству используйте Present Perfect для результатов к сегодняшнему дню (have reached, has increased, have exceeded), а для законченных периодов — Past Simple (last month we shipped...)."
      ]
    },
    {
      id: "m11",
      num: 11,
      title: "Месяц 11. Выставки, продажи образцов, работа с байерами",
      subtitle: "Подготовка к выставке, презентация коллекции байеру, цена и условия заказа, переговоры с байером",
      goal: "К концу месяца вы готовите стенд и образцы к выставке, уверенно презентуете коллекцию байеру, обсуждаете цену, скидки и условия заказа и ведёте переговоры в мягкой, дипломатичной манере.",
      weeks: [
        {
          id: "m11w1",
          num: 1,
          title: "Неделя 1. Подготовка к выставке",
          focus: "Future Perfect (will have + V3), by the time + Present Simple, 14 слов о выставке",
          plan: [
            { d: "Пн", t: "Словарь: стенд, павильон, образцы, бейдж, буклет", m: 20 },
            { d: "Вт", t: "Грамматика: Future Perfect, by the time + Present Simple, by / until", m: 20 },
            { d: "Ср", t: "Диалог 1 «Подготовка к выставке: что будет сделано к сроку»", m: 20 },
            { d: "Чт", t: "Аудирование: план подготовки к выставке", m: 15 },
            { d: "Пт", t: "Диалог 2 «За день до выставки» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "booth", ipa: "/buːð/", ru: "стенд", ex: "Our booth is number B12 in hall 3.", exRu: "Наш стенд — B12 в третьем павильоне.", tag: "выставка" },
            { en: "exhibition", ipa: "/ˌeksɪˈbɪʃn/", ru: "выставка", ex: "The exhibition runs for three days.", exRu: "Выставка длится три дня.", tag: "выставка" },
            { en: "hall", ipa: "/hɔːl/", ru: "павильон, зал", ex: "The textile hall is in pavilion two.", exRu: "Текстильный павильон — во втором зале.", tag: "выставка" },
            { en: "visitor", ipa: "/ˈvɪzɪtə/", ru: "посетитель", ex: "We expect two thousand visitors.", exRu: "Мы ожидаем две тысячи посетителей.", tag: "выставка" },
            { en: "sample rack", ipa: "/ˈsɑːmpl ræk/", ru: "стойка для образцов", ex: "Hang the new samples on the sample rack.", exRu: "Повесьте новые образцы на стойку для образцов.", tag: "выставка" },
            { en: "business card", ipa: "/ˈbɪznəs kɑːd/", ru: "визитная карточка", ex: "Put your business cards on the counter.", exRu: "Положите визитные карточки на стойку.", tag: "выставка" },
            { en: "leaflet", ipa: "/ˈliːflət/", ru: "листовка, буклет", ex: "Leave the leaflets on the table.", exRu: "Разложите листовки на столе.", tag: "выставка" },
            { en: "registration", ipa: "/ˌredʒɪˈstreɪʃn/", ru: "регистрация", ex: "Online registration closes on Friday.", exRu: "Онлайн-регистрация закрывается в пятницу.", tag: "выставка" },
            { en: "badge", ipa: "/bædʒ/", ru: "бейдж", ex: "You must wear your exhibitor badge at all times.", exRu: "Вы должны постоянно носить бейдж участника.", tag: "выставка" },
            { en: "set up", ipa: "/ˌset ˈʌp/", ru: "установить, смонтировать", ex: "We will set up the booth on Monday.", exRu: "Мы смонтируем стенд в понедельник.", tag: "выставка" },
            { en: "giveaway", ipa: "/ˈɡɪvəweɪ/", ru: "сувенирная продукция, подарок", ex: "Branded bags are popular giveaways at trade fairs.", exRu: "Брендированные сумки — популярные подарки на выставках.", tag: "выставка" },
            { en: "brochure", ipa: "/ˈbrəʊʃə/", ru: "брошюра, проспект", ex: "The new brochure presents our autumn collection.", exRu: "Новая брошюра представляет нашу осеннюю коллекцию.", tag: "выставка" },
            { en: "venue", ipa: "/ˈvenjuː/", ru: "место проведения", ex: "The venue is the Expo Centre.", exRu: "Место проведения — Экспо-центр.", tag: "выставка" },
            { en: "invitation", ipa: "/ˌɪnvɪˈteɪʃn/", ru: "приглашение", ex: "Send personal invitations to our key buyers.", exRu: "Разошлите личные приглашения нашим ключевым байерам.", tag: "выставка" }
          ],
          grammar: [
            {
              title: "Future Perfect: will have + V3",
              text: "Действие завершится к определённому моменту в будущем.\nBy Monday, we will have set up the booth.\nBy the opening day, we will have hung all the samples.\nWe will have sent the invitations by the end of March.\nWill you have printed the brochures by Friday? — Yes, we will. / No, we won't.\nThe designer won't have finished the lookbook by the end of the week.",
              table: {
                head: ["Маркер", "Значение", "Пример"],
                rows: [
                  ["by + время", "к какому-то моменту", "By Monday, we will have set up the booth."],
                  ["by the end of ...", "к концу периода", "We will have sent the invitations by the end of March."],
                  ["before + время", "до", "They will have printed the brochures before the opening."]
                ]
              },
              tip: "by Friday — к пятнице (действие завершено). until Friday — до пятницы (действие продолжается): We will stay at the booth until Sunday."
            },
            {
              title: "by the time + Present Simple, ... Future Perfect",
              text: "By the time the exhibition starts, we will have prepared everything.\nBy the time the first visitors arrive, we will have arranged the samples.\nBy the time you come to the booth, we will have hung the new collection.\n\nПосле by the time — Present Simple (не will).",
              table: {
                head: ["Придаточное", "Главное"],
                rows: [
                  ["By the time the exhibition starts,", "we will have prepared everything."],
                  ["By the time the visitors arrive,", "we will have arranged the samples."],
                  ["By the time the show opens,", "we will have finished the setup."]
                ]
              },
              tip: "План подготовки к выставке удобно рассказывать в Future Perfect: By Monday we will have..., By Wednesday we will have..."
            }
          ],
          dialogues: [
            {
              title: "Подготовка к выставке: что будет сделано к сроку",
              scene: "Вы и менеджер по маркетингу составляете план подготовки к текстильной выставке.",
              lines: [
                { who: "A", en: "The exhibition starts in two weeks. Let's check what will have been done by then.", ru: "Выставка начинается через две недели. Давайте проверим, что будет сделано к этому времени." },
                { who: "B", en: "By Monday, we will have set up the booth. It is number B12 in hall 3.", ru: "К понедельнику мы смонтируем стенд. Это номер B12 в третьем павильоне." },
                { who: "A", en: "Good. Have we booked the venue's power supply and furniture?", ru: "Хорошо. Мы заказали электроснабжение и мебель на площадке?" },
                { who: "B", en: "Yes. By Wednesday, we will have hung all the new samples on the sample rack and arranged the lookbook on the counter.", ru: "Да. К среде мы повесим все новые образцы на стойку и разложим лукбук на стойке." },
                { who: "A", en: "What about the brochures and the giveaways?", ru: "А брошюры и подарки?" },
                { who: "B", en: "The printer promised to deliver the brochures by Thursday. So by Friday, we will have packed all the leaflets, business cards and giveaways.", ru: "Типография обещала доставить брошюры в четверг. Так что к пятнице мы упакуем все листовки, визитки и подарки." },
                { who: "A", en: "And the invitations?", ru: "А приглашения?" },
                { who: "B", en: "We will have sent personal invitations to our key buyers by the end of this week. Online registration closes on Friday, so I'll also confirm the badges for our team.", ru: "Мы разошлём личные приглашения ключевым байерам до конца этой недели. Онлайн-регистрация закрывается в пятницу, так что я также подтвержу бейджи для нашей команды." },
                { who: "A", en: "Perfect. By the time the exhibition starts, we will have prepared everything.", ru: "Отлично. К началу выставки мы всё подготовим." }
              ],
              note: "Future Perfect: will have set up, will have hung, will have packed, will have sent; by Monday, by Wednesday, by the end of the week."
            },
            {
              title: "За день до выставки",
              scene: "Вы проверяете готовность стенда за день до открытия.",
              lines: [
                { who: "A", en: "Tomorrow is the opening day. Will everything be ready?", ru: "Завтра открытие. Всё будет готово?" },
                { who: "B", en: "We have already set up the booth and hung the main collection. By tonight, we will have arranged the sample rack and the counter.", ru: "Мы уже смонтировали стенд и повесили основную коллекцию. К сегодняшнему вечеру мы оформим стойку для образцов и стойку регистрации." },
                { who: "A", en: "Have the brochures been printed?", ru: "Брошюры напечатаны?" },
                { who: "B", en: "Not yet. They will be delivered tomorrow morning at eight. By the time the exhibition opens at ten, we will have placed them on every table.", ru: "Ещё нет. Их доставят завтра утром в восемь. К открытию выставки в десять мы разложим их на каждом столе." },
                { who: "A", en: "And the giveaways?", ru: "А подарки?" },
                { who: "B", en: "They are in the boxes near the entrance. We won't have unpacked them until tomorrow morning, so I'll come at seven.", ru: "Они в коробках у входа. Мы распакуем их только завтра утром, поэтому я приду в семь." },
                { who: "A", en: "Don't forget your business cards and badges. And remember: we will stay at the booth until Sunday evening.", ru: "Не забудьте визитки и бейджи. И помните: мы будем на стенде до вечера воскресенья." },
                { who: "B", en: "Of course. By the opening day, everything will have been checked twice.", ru: "Конечно. К открытию всё будет проверено дважды." }
              ],
              note: "Future Perfect и by / until: By tonight we will have arranged..., by the time the exhibition opens..., we won't have unpacked until tomorrow morning, we will stay until Sunday."
            }
          ],
          listening: [
            {
              id: "wife-m11-w1-l1",
              title: "План подготовки к выставке",
              note: "Слушайте и запишите, что будет сделано к какому сроку.",
              script: [
                { en: "By Monday, we will have set up our booth in hall 3.", ru: "К понедельнику мы смонтируем наш стенд в третьем павильоне." },
                { en: "By Wednesday, we will have hung all the new samples on the sample rack.", ru: "К среде мы повесим все новые образцы на стойку для образцов." },
                { en: "By the end of the week, we will have sent personal invitations to our key buyers.", ru: "К концу недели мы разошлём личные приглашения ключевым байерам." },
                { en: "By the time the exhibition starts, we will have prepared everything: brochures, business cards, badges and giveaways.", ru: "К началу выставки мы всё подготовим: брошюры, визитки, бейджи и подарки." }
              ],
              qs: [
                { q: "What will they have done by Wednesday?", options: ["Set up the booth", "Hung all the new samples", "Sent the invitations"], a: 1, explain: "By Wednesday, we will have hung all the new samples." },
                { q: "When will the invitations be sent?", options: ["By the end of the week", "On Monday", "After the exhibition"], a: 0, explain: "By the end of the week, we will have sent personal invitations." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "By Monday, we ___ set up the booth.", options: ["will have", "will", "have"], a: 0, tag: "Future Perfect", explain: "Future Perfect: will have + V3." },
            { type: "gap", q: "By the opening day, we ___ (to hang) all the samples. (Future Perfect)", a: "will have hung", tag: "Future Perfect", explain: "hang → hung: will have hung." },
            { type: "choice", q: "Will you have printed the brochures ___ Friday?", options: ["by", "until", "for"], a: 0, tag: "Future Perfect", explain: "by Friday — к пятнице (Future Perfect); until — до (действие длится)." },
            { type: "gap", q: "By the time the exhibition ___ (to start), we will have prepared everything. (Present Simple)", a: "starts", tag: "Future Perfect", explain: "После by the time — Present Simple: starts." },
            { type: "choice", q: "Our ___ is number B12 in hall 3.", options: ["booth", "boot", "booze"], a: 0, tag: "Лексика", explain: "booth — стенд." },
            { type: "gap", q: "Send personal ___ to our key buyers. (приглашения)", a: "invitations", tag: "Лексика", explain: "invitations — приглашения." },
            { type: "translate", q: "К открытию выставки мы уже развесим все образцы.", a: "By the opening day, we will have hung all the samples.", accept: ["by the opening day we will have hung all the samples", "by the opening of the exhibition we will have hung all the samples"], tag: "Перевод", explain: "by + момент + Future Perfect." },
            { type: "choice", q: "You must wear your exhibitor ___ at all times.", options: ["badge", "budget", "badger"], a: 0, tag: "Лексика", explain: "exhibitor badge — бейдж участника." }
          ]
        },
        {
          id: "m11w2",
          num: 2,
          title: "Неделя 2. Презентация коллекции байеру",
          focus: "Superlatives + persuasion, 14 слов о продажах коллекции",
          plan: [
            { d: "Пн", t: "Словарь: хит продаж, спрос, маржа, розничная и оптовая цена", m: 20 },
            { d: "Вт", t: "Грамматика: превосходная степень и глаголы убеждения", m: 20 },
            { d: "Ср", t: "Диалог 1 «Презентация коллекции байеру»", m: 20 },
            { d: "Чт", t: "Аудирование: питч коллекции байеру", m: 15 },
            { d: "Пт", t: "Диалог 2 «Байер сомневается: почему это продастся?» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "bestseller", ipa: "/ˌbestˈselə/", ru: "хит продаж, бестселлер", ex: "This dress was our bestseller last season.", exRu: "Это платье было нашим хитом продаж в прошлом сезоне.", tag: "продажи" },
            { en: "demand", ipa: "/dɪˈmɑːnd/", ru: "спрос", ex: "There is high demand for natural fabrics.", exRu: "На натуральные ткани высокий спрос.", tag: "продажи" },
            { en: "margin", ipa: "/ˈmɑːdʒɪn/", ru: "маржа, наценка", ex: "This model offers a higher margin.", exRu: "Эта модель даёт более высокую маржу.", tag: "продажи" },
            { en: "profit", ipa: "/ˈprɒfɪt/", ru: "прибыль", ex: "The dress will bring you a good profit.", exRu: "Платье принесёт вам хорошую прибыль.", tag: "продажи" },
            { en: "sell out", ipa: "/ˌsel ˈaʊt/", ru: "распродаться", ex: "Our summer dresses sold out in two weeks.", exRu: "Наши летние платья распродались за две недели.", tag: "продажи" },
            { en: "retail price", ipa: "/ˈriːteɪl praɪs/", ru: "розничная цена", ex: "The recommended retail price is 8,000 rubles.", exRu: "Рекомендуемая розничная цена — 8 000 рублей.", tag: "продажи" },
            { en: "wholesale price", ipa: "/ˈhəʊlseɪl praɪs/", ru: "оптовая цена", ex: "The wholesale price is 3,500 rubles.", exRu: "Оптовая цена — 3 500 рублей.", tag: "продажи" },
            { en: "limited edition", ipa: "/ˌlɪmɪtɪd ɪˈdɪʃn/", ru: "ограниченная серия", ex: "This is a limited edition, only fifty pieces.", exRu: "Это ограниченная серия, всего пятьдесят изделий.", tag: "продажи" },
            { en: "selling point", ipa: "/ˈselɪŋ pɔɪnt/", ru: "преимущество товара", ex: "The main selling point is the natural fabric.", exRu: "Главное преимущество — натуральная ткань.", tag: "продажи" },
            { en: "assure", ipa: "/əˈʃʊə/", ru: "заверить", ex: "I can assure you that the quality is excellent.", exRu: "Я могу заверить вас, что качество отличное.", tag: "продажи" },
            { en: "convince", ipa: "/kənˈvɪns/", ru: "убедить", ex: "I'm sure these dresses will convince your customers.", exRu: "Уверена, эти платья убедят ваших покупателей.", tag: "продажи" },
            { en: "prove", ipa: "/pruːv/", ru: "доказать", ex: "The sales figures prove that the line works.", exRu: "Цифры продаж доказывают, что линейка работает.", tag: "продажи" },
            { en: "emphasise", ipa: "/ˈemfəsaɪz/", ru: "подчеркнуть", ex: "Let me emphasise the quality of the finishing.", exRu: "Позвольте подчеркнуть качество отделки.", tag: "продажи" },
            { en: "repeat order", ipa: "/rɪˌpiːt ˈɔːdə/", ru: "повторный заказ", ex: "A good first order usually brings repeat orders.", exRu: "Хороший первый заказ обычно приносит повторные заказы.", tag: "продажи" }
          ],
          grammar: [
            {
              title: "Превосходная степень для убеждения",
              text: "This is by far our bestseller this season.\nThe linen dress is one of the most popular models in our collection.\nIt is the most versatile piece you can offer your customers.\nThis silhouette is the best-selling shape among women aged thirty to forty-five.\nIt has the highest margin in the line.\nIt's the best result we have had in years.",
              table: {
                head: ["Конструкция", "Пример", "Эффект"],
                rows: [
                  ["by far the best / the + superlative", "This is by far our bestseller.", "уверенность"],
                  ["one of the most ...", "one of the most popular models", "широкая востребованность"],
                  ["the + superlative + in ...", "the highest margin in the line", "конкретное сравнение"],
                  ["the best ... we have ever had", "the best season we have ever had", "опыт и надёжность"]
                ]
              },
              tip: "Превосходная степень работает, когда подкреплена цифрой или фактом: the most popular model — our sales grew by forty percent."
            },
            {
              title: "Глаголы убеждения и их конструкции",
              text: "assure + somebody + that: I can assure you that the quality is excellent.\nemphasise: Let me emphasise the margin: it is the highest in our range.\nprove: Our figures prove that the line sells well.\nconvince: I'm sure these dresses will convince your customers.\nrecommend + V-ing: I would recommend ordering the white and beige models first.\npoint out + that: May I point out that this fabric is exclusive to our atelier?",
              table: {
                head: ["Глагол", "Конструкция", "Пример"],
                rows: [
                  ["assure", "assure sb that ...", "I can assure you that the quality is excellent."],
                  ["emphasise", "emphasise + существительное", "Let me emphasise the margin."],
                  ["prove", "prove that ...", "The figures prove that the line works."],
                  ["convince", "convince + существительное", "These dresses will convince your customers."],
                  ["recommend", "recommend + V-ing", "I recommend ordering the white models first."]
                ]
              },
              tip: "Формула питча: факт или цифра → превосходная степень → глагол убеждения: Sales grew by 40%. It is by far our bestseller — I can assure you it will sell out quickly."
            }
          ],
          dialogues: [
            {
              title: "Презентация коллекции байеру",
              scene: "Байер крупного магазина подошла к вашему стенду. Вы презентуете коллекцию.",
              lines: [
                { who: "A", en: "Good afternoon! Your booth looks wonderful. What would you recommend for our stores?", ru: "Добрый день! Ваш стенд выглядит прекрасно. Что бы вы порекомендовали для наших магазинов?" },
                { who: "B", en: "Thank you! Let me start with our bestseller. This linen dress was by far our bestseller last season — it sold out in two weeks.", ru: "Спасибо! Начну с нашего хита продаж. Это льняное платье было безусловным хитом прошлого сезона — оно распродалось за две недели." },
                { who: "A", en: "It's beautiful. What is its main selling point?", ru: "Оно красивое. Каково его главное преимущество?" },
                { who: "B", en: "The natural fabric and the silhouette. It is one of the most popular models among women aged thirty to forty-five, and it offers the highest margin in the line.", ru: "Натуральная ткань и силуэт. Это одна из самых популярных моделей среди женщин от тридцати до сорока пяти, и она даёт самую высокую маржу в линейке." },
                { who: "A", en: "What are the prices?", ru: "Какие цены?" },
                { who: "B", en: "The wholesale price is 3,500 rubles, and the recommended retail price is 8,000 rubles. So your markup is more than double.", ru: "Оптовая цена — 3 500 рублей, рекомендуемая розничная — 8 000 рублей. Так что ваша наценка более чем двойная." },
                { who: "A", en: "Sounds good. And what about the pastel models?", ru: "Звучит хорошо. А что с пастельными моделями?" },
                { who: "B", en: "They are part of a limited edition — only fifty pieces. Limited editions create demand and bring repeat orders. Let me emphasise: our figures prove that customers come back for these dresses.", ru: "Они входят в ограниченную серию — всего пятьдесят изделий. Ограниченные серии создают спрос и приносят повторные заказы. Подчеркну: наши цифры доказывают, что покупатели возвращаются за этими платьями." },
                { who: "A", en: "You have convinced me. I'll take the white and beige models for a trial order.", ru: "Вы меня убедили. Возьму белые и бежевые модели на пробный заказ." }
              ],
              note: "Питч: by far our bestseller, one of the most popular, the highest margin, selling point, limited edition, create demand, repeat orders, prove, emphasise."
            },
            {
              title: "Байер сомневается: почему это продастся?",
              scene: "Байер сомневается, что коллекция подойдёт его покупателям. Вы убеждаете его фактами.",
              lines: [
                { who: "A", en: "To be honest, I'm not sure these dresses will sell in our region. The style seems quite bold.", ru: "Честно говоря, я не уверен, что эти платья будут продаваться в нашем регионе. Стиль кажется довольно смелым." },
                { who: "B", en: "I understand your concern. May I point out that we tested this collection in three regions, including a similar climate? The sales figures prove that it works.", ru: "Я понимаю ваше опасение. Позвольте заметить, что мы протестировали эту коллекцию в трёх регионах, включая похожий климат? Цифры продаж доказывают, что она работает." },
                { who: "A", en: "What exactly do the figures show?", ru: "Что именно показывают цифры?" },
                { who: "B", en: "In the first month, sales grew by forty percent compared with the previous collection. The A-line models were the best-selling shape.", ru: "В первый месяц продажи выросли на сорок процентов по сравнению с предыдущей коллекцией. Модели-трапеции стали самым продаваемым силуэтом." },
                { who: "A", en: "And if they don't sell?", ru: "А если они не будут продаваться?" },
                { who: "B", en: "I can assure you that we support our partners: we offer marketing materials and a buy-back option for unsold models of the first order. I'm sure the quality and the price will convince your customers.", ru: "Я могу заверить вас, что мы поддерживаем партнёров: мы предоставляем маркетинговые материалы и возможность возврата непроданных моделей первого заказа. Уверена, качество и цена убедят ваших покупателей." },
                { who: "A", en: "Alright. Let's start with a smaller trial order: thirty pieces of the linen dresses.", ru: "Хорошо. Начнём с небольшого пробного заказа: тридцать изделий льняных платьев." },
                { who: "B", en: "Excellent choice! I would recommend ordering the white and beige models first — they are the most versatile and have the highest margin.", ru: "Отличный выбор! Я бы рекомендовала сначала заказать белые и бежевые модели — они самые универсальные и дают самую высокую маржу." }
              ],
              note: "Убеждение: May I point out that...? The figures prove..., sales grew by 40%, I can assure you..., will convince your customers, I recommend ordering..."
            }
          ],
          listening: [
            {
              id: "wife-m11-w2-l1",
              title: "Питч коллекции байеру",
              note: "Слушайте и запишите, какой модельер представляет коллекцию и какие аргументы приводит.",
              script: [
                { en: "This linen dress was by far our bestseller last season — it sold out in two weeks.", ru: "Это льняное платье было безусловным хитом прошлого сезона — оно распродалось за две недели." },
                { en: "It is one of the most popular models in our collection and it offers the highest margin in the line.", ru: "Это одна из самых популярных моделей коллекции, и она даёт самую высокую маржу в линейке." },
                { en: "The wholesale price is 3,500 rubles, and the recommended retail price is 8,000 rubles.", ru: "Оптовая цена — 3 500 рублей, рекомендуемая розничная — 8 000 рублей." },
                { en: "The pastel models are a limited edition of fifty pieces, and limited editions always bring repeat orders.", ru: "Пастельные модели — ограниченная серия из пятидесяти изделий, а ограниченные серии всегда приносят повторные заказы." }
              ],
              qs: [
                { q: "How quickly did the linen dress sell out last season?", options: ["In two days", "In two weeks", "In two months"], a: 1, explain: "it sold out in two weeks." },
                { q: "What is the wholesale price of the dress?", options: ["8,000 rubles", "3,500 rubles", "5,000 rubles"], a: 1, explain: "The wholesale price is 3,500 rubles." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "This dress is ___ far our bestseller this season.", options: ["by", "on", "at"], a: 0, tag: "Превосходная степень", explain: "by far our bestseller — безусловный хит продаж." },
            { type: "gap", q: "It is one of the ___ (popular) models in our collection.", a: "most popular", tag: "Превосходная степень", explain: "one of the most popular models." },
            { type: "choice", q: "Let me ___ the margin: it is the highest in our range.", options: ["emphasise", "emphasis", "emphatic"], a: 0, tag: "Убеждение", explain: "emphasise — подчеркнуть." },
            { type: "gap", q: "I can ___ you that the quality is excellent. (заверить)", a: "assure", tag: "Убеждение", explain: "assure somebody that..." },
            { type: "choice", q: "Our sales figures ___ that the line works.", options: ["prove", "proof", "proving"], a: 0, tag: "Убеждение", explain: "figures prove — цифры доказывают." },
            { type: "gap", q: "This is a ___ edition, only fifty pieces. (ограниченная)", a: "limited", tag: "Лексика", explain: "limited edition." },
            { type: "translate", q: "Это платье было нашей самой продаваемой моделью в прошлом сезоне.", a: "This dress was our bestseller last season.", accept: ["this dress was our bestseller last season", "this dress was our best-selling model last season", "this dress was our best selling model last season"], tag: "Перевод", explain: "bestseller — хит продаж." },
            { type: "choice", q: "The main selling ___ is the natural fabric.", options: ["point", "place", "part"], a: 0, tag: "Лексика", explain: "selling point — преимущество товара." }
          ]
        },
        {
          id: "m11w3",
          num: 3,
          title: "Неделя 3. Цена, скидки, условия заказа",
          focus: "Second Conditional (if + Past Simple, would), 14 слов о цене и условиях",
          plan: [
            { d: "Пн", t: "Словарь: скидка за объём, встречное предложение, торг, отсрочка", m: 20 },
            { d: "Вт", t: "Грамматика: Second Conditional, фразы для торга о цене", m: 20 },
            { d: "Ср", t: "Диалог 1 «Торг о цене на выставке»", m: 20 },
            { d: "Чт", t: "Аудирование: переговоры о цене", m: 15 },
            { d: "Пт", t: "Диалог 2 «Условия заказа: рассрочка и эксклюзив» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "volume discount", ipa: "/ˈvɒljuːm ˌdɪskaʊnt/", ru: "скидка за объём", ex: "A volume discount is possible for large orders.", exRu: "Скидка за объём возможна для крупных заказов.", tag: "цена" },
            { en: "counter-offer", ipa: "/ˈkaʊntər ˌɒfə/", ru: "встречное предложение", ex: "The buyer made a counter-offer of 3,000 rubles.", exRu: "Байер сделал встречное предложение — 3 000 рублей.", tag: "цена" },
            { en: "bargain", ipa: "/ˈbɑːɡɪn/", ru: "торговаться; выгодная сделка", ex: "Buyers always bargain at trade fairs.", exRu: "Байеры всегда торгуются на выставках.", tag: "цена" },
            { en: "compromise", ipa: "/ˈkɒmprəmaɪz/", ru: "компромисс", ex: "We found a compromise on the price.", exRu: "Мы нашли компромисс по цене.", tag: "цена" },
            { en: "credit terms", ipa: "/ˈkredɪt tɜːmz/", ru: "отсрочка платежа, условия кредитования", ex: "We can offer thirty-day credit terms.", exRu: "Мы можем предложить отсрочку платежа на тридцать дней.", tag: "цена" },
            { en: "defer", ipa: "/dɪˈfɜː/", ru: "отсрочить", ex: "Could we defer the payment until June?", exRu: "Можем мы отсрочить платёж до июня?", tag: "цена" },
            { en: "flexibility", ipa: "/ˌfleksəˈbɪləti/", ru: "гибкость", ex: "Is there any flexibility on the delivery date?", exRu: "Есть ли гибкость по дате поставки?", tag: "цена" },
            { en: "split", ipa: "/splɪt/", ru: "разделить, разбить", ex: "Let's split the order into two shipments.", exRu: "Давайте разделим заказ на две отгрузки.", tag: "цена" },
            { en: "trial order", ipa: "/ˌtraɪəl ˈɔːdə/", ru: "пробный заказ", ex: "Start with a trial order of fifty pieces.", exRu: "Начните с пробного заказа из пятидесяти изделий.", tag: "цена" },
            { en: "firm order", ipa: "/ˌfɜːm ˈɔːdə/", ru: "твёрдый заказ", ex: "After a trial order, buyers usually place a firm order.", exRu: "После пробного заказа байеры обычно размещают твёрдый заказ.", tag: "цена" },
            { en: "exclusive rights", ipa: "/ɪkˌskluːsɪv ˈraɪts/", ru: "эксклюзивные права", ex: "We can offer exclusive rights in your region.", exRu: "Мы можем предложить эксклюзивные права в вашем регионе.", tag: "цена" },
            { en: "markup", ipa: "/ˈmɑːkʌp/", ru: "торговая наценка", ex: "A fifty percent markup is normal for this segment.", exRu: "Наценка в пятьдесят процентов нормальна для этого сегмента.", tag: "цена" },
            { en: "target price", ipa: "/ˈtɑːɡɪt praɪs/", ru: "целевая цена", ex: "Our target price is 3,000 rubles per piece.", exRu: "Наша целевая цена — 3 000 рублей за изделие.", tag: "цена" },
            { en: "penalty", ipa: "/ˈpenəlti/", ru: "штраф, неустойка", ex: "The contract includes a penalty for late delivery.", exRu: "Договор предусматривает неустойку за просрочку поставки.", tag: "цена" }
          ],
          grammar: [
            {
              title: "Second Conditional: if + Past Simple, would + глагол",
              text: "Гипотетическая ситуация в настоящем или будущем.\nIf you ordered three hundred pieces, we would offer a ten percent discount.\nIf the price were lower, we would place a firm order.\nIf I were you, I would start with a trial order.\nWhat would you do if a buyer asked for exclusive rights?\nIf we split the order into two shipments, would the delivery cost change?",
              table: {
                head: ["Условие (if + Past Simple)", "Результат (would + глагол)"],
                rows: [
                  ["If you ordered three hundred pieces,", "we would offer a ten percent discount."],
                  ["If the price were lower,", "we would place a firm order."],
                  ["If I were you,", "I would start with a trial order."]
                ]
              },
              tip: "В торге Second Conditional звучит мягко: If you could offer a better price, we would sign today — это ещё не обязательство."
            },
            {
              title: "Фразы для торга о цене",
              text: "If you could offer a better price, we would sign the contract today.\nWould you consider a volume discount for three hundred pieces?\nWhat if we met halfway on the price?\nWe can offer a compromise: a lower price for a longer contract.\nOur target price is 3,000 rubles per piece. Is there any flexibility?\nIf we deferred the payment by thirty days, would that work for you?\nCould we split the order: half now, half in June?",
              table: {
                head: ["Цель", "Фраза"],
                rows: [
                  ["попросить скидку", "Would you consider a volume discount for ...?"],
                  ["предложить компромисс", "What if we met halfway on the price?"],
                  ["узнать о гибкости", "Is there any flexibility on ...?"],
                  ["предложить отсрочку", "If we deferred the payment by thirty days, would that work?"]
                ]
              },
              tip: "Не говорите просто «Too expensive». Говорите: If the price were a bit lower, we would place a firm order."
            }
          ],
          dialogues: [
            {
              title: "Торг о цене на выставке",
              scene: "Байер хочет скидку на крупный заказ. Вы обсуждаете цену и условия.",
              lines: [
                { who: "A", en: "Your wholesale price is 3,500 rubles. Our target price is 3,000. Is there any flexibility?", ru: "Ваша оптовая цена — 3 500 рублей. Наша целевая цена — 3 000. Есть ли гибкость?" },
                { who: "B", en: "I appreciate your interest. If we sold at 3,000, our margin would be almost zero. But we can discuss a volume discount.", ru: "Я ценю ваш интерес. Если бы мы продавали по 3 000, наша маржа была бы почти нулевой. Но мы можем обсудить скидку за объём." },
                { who: "A", en: "We are talking about three hundred pieces. Would you consider a ten percent discount?", ru: "Речь идёт о трёхстах изделиях. Вы бы рассмотрели скидку десять процентов?" },
                { who: "B", en: "For three hundred pieces, we could offer a five percent discount. That would bring the price to 3,325 rubles.", ru: "За триста изделий мы могли бы предложить скидку пять процентов. Это дало бы цену 3 325 рублей." },
                { who: "A", en: "That's still above our target. What if we met halfway — say, 3,200 rubles?", ru: "Это всё ещё выше нашей цели. Что если мы сойдёмся посередине — скажем, 3 200 рублей?" },
                { who: "B", en: "Let me make a counter-offer: 3,250 rubles if you pay fifty percent in advance. That would be a fair compromise.", ru: "Позвольте сделать встречное предложение: 3 250 рублей, если вы платите пятьдесят процентов предоплаты. Это был бы справедливый компромисс." },
                { who: "A", en: "We would prefer a thirty-day credit term instead of a fifty percent advance.", ru: "Мы бы предпочли отсрочку платежа на тридцать дней вместо пятидесяти процентов предоплаты." },
                { who: "B", en: "If we deferred the payment by thirty days, we would need a larger order. What if we split the difference: 3,300 rubles and thirty-day credit terms for a firm order of three hundred pieces?", ru: "Если бы мы отсрочили платёж на тридцать дней, нам понадобился бы более крупный заказ. Что если мы разделим разницу: 3 300 рублей и отсрочка на тридцать дней за твёрдый заказ на триста изделий?" },
                { who: "A", en: "Deal! That works for us. It's a good starting point for a long-term partnership.", ru: "Договорились! Нас это устраивает. Это хорошая отправная точка для долгосрочного партнёрства." }
              ],
              note: "Second Conditional и торг: If we sold at 3,000, our margin would be..., could offer, would bring, What if we met halfway..., Let me make a counter-offer..."
            },
            {
              title: "Условия заказа: рассрочка и эксклюзив",
              scene: "Байер просит эксклюзивные права и обсуждает условия заказа.",
              lines: [
                { who: "A", en: "We are interested in your collection, but we would like exclusive rights in our region.", ru: "Нас интересует ваша коллекция, но мы хотели бы эксклюзивные права в нашем регионе." },
                { who: "B", en: "Exclusive rights are possible if you place a firm order of at least five hundred pieces per season.", ru: "Эксклюзивные права возможны, если вы размещаете твёрдый заказ не менее пятисот изделий за сезон." },
                { who: "A", en: "Five hundred is a big volume for the first season. Could we start with a trial order of a hundred pieces?", ru: "Пятьсот — большой объём для первого сезона. Могли бы мы начать с пробного заказа из ста изделий?" },
                { who: "B", en: "Yes, but then we wouldn't offer exclusive rights yet. After the trial order, if the sales were good, we would sign an exclusivity agreement.", ru: "Да, но тогда мы бы пока не дали эксклюзивных прав. После пробного заказа, если бы продажи были хорошими, мы бы подписали соглашение об эксклюзивности." },
                { who: "A", en: "That's fair. What about the payment? Could we defer part of the payment until the end of the season?", ru: "Это справедливо. А что с оплатой? Могли бы мы отсрочить часть платежа до конца сезона?" },
                { who: "B", en: "We could offer thirty-day credit terms for the trial order. And if you split the order into two shipments, the delivery cost would be lower.", ru: "Для пробного заказа мы могли бы предложить отсрочку на тридцать дней. А если вы разделите заказ на две отгрузки, стоимость доставки была бы ниже." },
                { who: "A", en: "And is there a penalty for late payment?", ru: "А штраф за просрочку платежа есть?" },
                { who: "B", en: "There is a small penalty, but we usually waive it if the client informs us in advance. Our markup is already modest, so we prefer to find a compromise than to charge penalties.", ru: "Небольшая неустойка есть, но мы обычно её не взимаем, если клиент предупреждает заранее. Наша наценка и так скромная, поэтому мы предпочитаем найти компромисс, а не начислять штрафы." },
                { who: "A", en: "Understood. Then let's start with a trial order of a hundred pieces and thirty-day credit terms.", ru: "Понятно. Тогда начнём с пробного заказа на сто изделий и отсрочки на тридцать дней." }
              ],
              note: "Условия: exclusive rights are possible if..., we would sign..., we could offer thirty-day credit terms, if you split the order..., penalty, waive, markup, compromise."
            }
          ],
          listening: [
            {
              id: "wife-m11-w3-l1",
              title: "Переговоры о цене",
              note: "Слушайте и запишите, какую скидку предлагают и каковы условия сделки.",
              script: [
                { en: "If you ordered three hundred pieces, we would offer a five percent volume discount.", ru: "Если бы вы заказали триста изделий, мы бы предложили скидку пять процентов за объём." },
                { en: "The buyer made a counter-offer of 3,200 rubles, and the parties met halfway at 3,300 rubles.", ru: "Байер сделал встречное предложение — 3 200 рублей, и стороны сошлись посередине на 3 300 рублях." },
                { en: "We can offer thirty-day credit terms and split the order into two shipments.", ru: "Мы можем предложить отсрочку платежа на тридцать дней и разделить заказ на две отгрузки." },
                { en: "After the trial order, we would sign an exclusivity agreement if the sales were good.", ru: "После пробного заказа мы бы подписали соглашение об эксклюзивности, если бы продажи были хорошими." }
              ],
              qs: [
                { q: "What discount is offered for an order of three hundred pieces?", options: ["Ten percent", "Five percent", "Fifteen percent"], a: 1, explain: "we would offer a five percent volume discount." },
                { q: "At what price did the parties meet halfway?", options: ["3,200 rubles", "3,300 rubles", "3,500 rubles"], a: 1, explain: "met halfway at 3,300 rubles." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "If you ___ three hundred pieces, we would offer a ten percent discount.", options: ["ordered", "order", "will order"], a: 0, tag: "Second Conditional", explain: "If + Past Simple, would + глагол." },
            { type: "gap", q: "If the price were lower, we ___ (to place) a firm order.", a: "would place", tag: "Second Conditional", explain: "Результат → would place." },
            { type: "choice", q: "If I ___ you, I would start with a trial order.", options: ["were", "am", "are"], a: 0, tag: "Second Conditional", explain: "В совете: If I were you." },
            { type: "gap", q: "What ___ you do if a buyer asked for exclusive rights? (would / will)", a: "would", tag: "Second Conditional", explain: "What would you do if...?" },
            { type: "choice", q: "Could we ___ the payment until June?", options: ["defer", "differ", "offer"], a: 0, tag: "Лексика", explain: "defer — отсрочить." },
            { type: "gap", q: "Our ___ price is 3,000 rubles per piece. (целевая)", a: "target", tag: "Лексика", explain: "target price — целевая цена." },
            { type: "translate", q: "Если бы вы дали скидку за объём, мы бы подписали контракт сегодня.", a: "If you offered a volume discount, we would sign the contract today.", accept: ["if you offered a volume discount we would sign the contract today", "if you gave a volume discount we would sign the contract today", "if you offered a volume discount, we would sign the contract today"], tag: "Перевод", explain: "Second Conditional." },
            { type: "choice", q: "Let's ___ the order into two shipments.", options: ["split", "spit", "spoil"], a: 0, tag: "Лексика", explain: "split — разделить." }
          ]
        },
        {
          id: "m11w4",
          num: 4,
          title: "Неделя 4. Переговоры с байером",
          focus: "Softening / hedging в переговорах, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: опасение, возражение, взаимный, гибкий, заверить", m: 20 },
            { d: "Вт", t: "Грамматика: смягчающие конструкции, работа с возражениями", m: 20 },
            { d: "Ср", t: "Диалог 1 «Байер сомневается: переговоры о сотрудничестве»", m: 20 },
            { d: "Чт", t: "Аудирование: переговоры с байером", m: 15 },
            { d: "Пт", t: "Диалог 2 «Приходим к соглашению» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 11", m: 30 }
          ],
          vocab: [
            { en: "hesitate", ipa: "/ˈhezɪteɪt/", ru: "колебаться, сомневаться", ex: "Don't hesitate to ask if you need more information.", exRu: "Не стесняйтесь спрашивать, если нужна дополнительная информация.", tag: "переговоры" },
            { en: "concern", ipa: "/kənˈsɜːn/", ru: "опасение, беспокойство", ex: "I understand your concern about the price.", exRu: "Я понимаю ваше беспокойство по поводу цены.", tag: "переговоры" },
            { en: "objection", ipa: "/əbˈdʒekʃn/", ru: "возражение", ex: "Let's answer the buyer's objection politely.", exRu: "Давайте вежливо ответим на возражение байера.", tag: "переговоры" },
            { en: "point", ipa: "/pɔɪnt/", ru: "момент, пункт", ex: "That's a fair point.", exRu: "Это справедливое замечание.", tag: "переговоры" },
            { en: "fair", ipa: "/feə/", ru: "справедливый", ex: "That's a fair point, but let me explain our costs.", exRu: "Это справедливое замечание, но позвольте объяснить наши затраты.", tag: "переговоры" },
            { en: "mutual", ipa: "/ˈmjuːtʃuəl/", ru: "взаимный", ex: "We are looking for mutually beneficial cooperation.", exRu: "Мы ищем взаимовыгодное сотрудничество.", tag: "переговоры" },
            { en: "beneficial", ipa: "/ˌbenɪˈfɪʃl/", ru: "выгодный", ex: "A partnership that is beneficial for both sides.", exRu: "Партнёрство, выгодное обеим сторонам.", tag: "переговоры" },
            { en: "partnership", ipa: "/ˈpɑːtnəʃɪp/", ru: "партнёрство", ex: "We value long-term partnerships.", exRu: "Мы ценим долгосрочное партнёрство.", tag: "переговоры" },
            { en: "long-term", ipa: "/ˌlɒŋ ˈtɜːm/", ru: "долгосрочный", ex: "We are interested in a long-term contract.", exRu: "Мы заинтересованы в долгосрочном контракте.", tag: "переговоры" },
            { en: "flexible", ipa: "/ˈfleksəbl/", ru: "гибкий", ex: "We can be flexible on the payment terms.", exRu: "Мы можем быть гибкими в условиях оплаты.", tag: "переговоры" },
            { en: "reassure", ipa: "/ˌriːəˈʃʊə/", ru: "заверить, успокоить", ex: "Let me reassure you about the delivery times.", exRu: "Позвольте заверить вас по срокам поставки.", tag: "переговоры" },
            { en: "reluctant", ipa: "/rɪˈlʌktənt/", ru: "неохотный, несклонный", ex: "The buyer seems reluctant to sign today.", exRu: "Байер, кажется, не склонен подписывать сегодня.", tag: "переговоры" },
            { en: "appreciate", ipa: "/əˈpriːʃieɪt/", ru: "ценить, быть признательным", ex: "We appreciate your interest in our collection.", exRu: "Мы ценим ваш интерес к нашей коллекции.", tag: "переговоры" },
            { en: "come to an agreement", ipa: "/ˌkʌm tə ən əˈɡriːmənt/", ru: "прийти к соглашению", ex: "I'm sure we will come to an agreement.", exRu: "Я уверена, мы придём к соглашению.", tag: "переговоры" }
          ],
          grammar: [
            {
              title: "Softening / hedging в переговорах",
              text: "I'm afraid we can't go lower than that. (вежливый отказ)\nIt seems that our costs have increased this year.\nWe might be able to offer a small discount.\nThe price is a bit higher than we expected.\nPerhaps we could meet halfway.\nWould you consider a trial order?\nI was wondering if you could be flexible on the delivery date.\nUnfortunately, that is not something we can offer at the moment.\nTo be honest, the margin is already very low.",
              table: {
                head: ["Прямо", "Смягчённо"],
                rows: [
                  ["No.", "I'm afraid that's not possible."],
                  ["Your price is too high.", "The price is a bit higher than we expected."],
                  ["We can't offer that.", "We might not be able to offer that at the moment."],
                  ["Give us a discount.", "Would you consider a small discount?"],
                  ["Call me later.", "I was wondering if you could call me later."]
                ]
              },
              tip: "might be able to, a bit, perhaps, I'm afraid, it seems — эти слова оставляют пространство для манёвра и не портят отношения."
            },
            {
              title: "Как отвечать на возражения байера",
              text: "1. Признать: That's a fair point. / I understand your concern.\n2. Уточнить: What price did you have in mind? / What exactly worries you?\n3. Смягчить и предложить: We might be able to... / Perhaps we could... / What if we...?\n4. Заверить: Let me reassure you about... / I'm sure we can find a way.\n\nПолезные фразы: We appreciate your interest. / We value long-term partnerships. / I'm sure we will come to an agreement.",
              tip: "Возражение — это не отказ, а приглашение к диалогу. Сначала согласитесь с чувством байера, потом предложите вариант."
            }
          ],
          dialogues: [
            {
              title: "Байер сомневается: переговоры о сотрудничестве",
              scene: "Байер колеблется: цена кажется высокой, сроки поставки длинными. Вы ведёте переговоры мягко.",
              lines: [
                { who: "A", en: "To be honest, we are a bit hesitant. Your prices are higher than our current supplier's, and the delivery time seems long.", ru: "Честно говоря, мы немного сомневаемся. Ваши цены выше, чем у текущего поставщика, а срок поставки кажется долгим." },
                { who: "B", en: "I appreciate your honesty, and I understand your concern. Let me reassure you: our price includes natural fabrics and finishing of the highest quality.", ru: "Я ценю вашу откровенность и понимаю ваше беспокойство. Позвольте заверить вас: наша цена включает натуральные ткани и отделку высочайшего качества." },
                { who: "A", en: "But the delivery time — six weeks. That's too long for our season.", ru: "Но срок поставки — шесть недель. Для нашего сезона это слишком долго." },
                { who: "B", en: "I'm afraid the standard delivery time is six weeks. However, we might be able to speed it up if you confirm the order before the end of the month.", ru: "Боюсь, стандартный срок поставки — шесть недель. Однако мы могли бы его ускорить, если вы подтвердите заказ до конца месяца." },
                { who: "A", en: "And the price? Our target price is lower.", ru: "А цена? Наша целевая цена ниже." },
                { who: "B", en: "Perhaps we could find a compromise. If you ordered three hundred pieces, we would offer a volume discount. And we can be flexible on the payment terms: thirty-day credit instead of advance payment.", ru: "Возможно, мы могли бы найти компромисс. Если бы вы заказали триста изделий, мы бы предложили скидку за объём. И мы можем быть гибкими в оплате: отсрочка на тридцать дней вместо предоплаты." },
                { who: "A", en: "That sounds more interesting. But I'm still not sure about the first order.", ru: "Это звучит интереснее. Но я всё ещё не уверен насчёт первого заказа." },
                { who: "B", en: "Would you consider a trial order? We could start with a hundred pieces. I'm sure that after the first season you will want a long-term partnership with us.", ru: "Вы бы рассмотрели пробный заказ? Мы могли бы начать со ста изделий. Уверена, после первого сезона вы захотите долгосрочного партнёрства с нами." },
                { who: "A", en: "A trial order sounds reasonable. Let's discuss the details tomorrow.", ru: "Пробный заказ звучит разумно. Давайте обсудим детали завтра." },
                { who: "B", en: "Of course. Take your time — and don't hesitate to call me if you have any questions.", ru: "Конечно. Не торопитесь — и не стесняйтесь звонить, если появятся вопросы." }
              ],
              note: "Hedging: a bit hesitant, seems long, I'm afraid..., might be able to..., Perhaps we could..., Would you consider...?, I'm sure..."
            },
            {
              title: "Приходим к соглашению",
              scene: "На следующий день байер готов подписать пробный заказ. Вы уточняете последние детали.",
              lines: [
                { who: "A", en: "We've discussed your offer with our team. We are ready to place a trial order of a hundred pieces.", ru: "Мы обсудили ваше предложение с командой. Мы готовы разместить пробный заказ на сто изделий." },
                { who: "B", en: "That's wonderful news! We appreciate your interest and your trust.", ru: "Прекрасная новость! Мы ценим ваш интерес и доверие." },
                { who: "A", en: "But we would like to be sure about the quality. What if some pieces don't meet our expectations?", ru: "Но мы хотели бы быть уверены в качестве. Что если какие-то изделия не оправдают наших ожиданий?" },
                { who: "B", en: "That's a fair point. Let me reassure you: if any piece doesn't meet your expectations, we will replace it free of charge. And our quality report is attached to every shipment.", ru: "Справедливое замечание. Позвольте заверить вас: если какое-то изделие не оправдает ваших ожиданий, мы бесплатно его заменим. И отчёт о качестве прилагается к каждой отгрузке." },
                { who: "A", en: "Good. And could you be flexible on the delivery date? We would prefer delivery by the 15th of April.", ru: "Хорошо. А вы могли бы быть гибкими по дате поставки? Мы предпочли бы поставку к 15 апреля." },
                { who: "B", en: "I'm afraid the 15th is a bit tight. But we might be able to deliver by the 20th if you confirm today.", ru: "Боюсь, 15-е — немного сжатый срок. Но мы могли бы доставить к 20-му, если вы подтвердите сегодня." },
                { who: "A", en: "The 20th works for us. And the payment: thirty-day credit terms, as we discussed?", ru: "20-е нам подходит. А оплата: отсрочка на тридцать дней, как мы обсуждали?" },
                { who: "B", en: "Yes, thirty-day credit terms for the trial order. I'm sure we will come to an agreement, and I hope this trial order will grow into a long-term, mutually beneficial partnership.", ru: "Да, отсрочка на тридцать дней для пробного заказа. Уверена, мы придём к соглашению, и надеюсь, этот пробный заказ перерастёт в долгосрочное взаимовыгодное партнёрство." },
                { who: "A", en: "So do we. Please send the contract today — and thank you for your flexibility.", ru: "Мы тоже на это надеемся. Пришлите договор сегодня — и спасибо за гибкость." }
              ],
              note: "Соглашение: That's a fair point, let me reassure you..., I'm afraid the 15th is a bit tight, might be able to deliver..., I'm sure we will come to an agreement, mutually beneficial partnership."
            }
          ],
          listening: [
            {
              id: "wife-m11-w4-l1",
              title: "Переговоры с байером",
              note: "Слушайте и запишите, какие опасения были у байера и какие решения предложили.",
              script: [
                { en: "The buyer was a bit hesitant because the prices seemed higher than the current supplier's and the delivery time seemed long.", ru: "Байер немного сомневался, потому что цены казались выше, чем у текущего поставщика, а срок поставки — долгим." },
                { en: "We reassured the buyer that the price includes natural fabrics and finishing of the highest quality.", ru: "Мы заверили байера, что цена включает натуральные ткани и отделку высочайшего качества." },
                { en: "We might be able to speed up the delivery if the order is confirmed before the end of the month.", ru: "Мы могли бы ускорить поставку, если заказ подтвердят до конца месяца." },
                { en: "The buyer was reluctant to place a firm order, so we suggested a trial order of a hundred pieces with thirty-day credit terms.", ru: "Байер не решался разместить твёрдый заказ, поэтому мы предложили пробный заказ на сто изделий с отсрочкой на тридцать дней." }
              ],
              qs: [
                { q: "Why was the buyer hesitant?", options: ["The prices seemed high and the delivery seemed long", "The collection was too small", "The booth was in the wrong hall"], a: 0, explain: "prices seemed higher ... and the delivery time seemed long." },
                { q: "What did the seller suggest?", options: ["A firm order of five hundred pieces", "A trial order of a hundred pieces with thirty-day credit terms", "Full advance payment"], a: 1, explain: "we suggested a trial order of a hundred pieces with thirty-day credit terms." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ afraid we can't go lower than that.", options: ["I'm", "I", "Me"], a: 0, tag: "Hedging", explain: "I'm afraid — вежливый отказ." },
            { type: "gap", q: "The price is a ___ higher than we expected. (немного: bit / little)", a: "bit", accept: ["little"], tag: "Hedging", explain: "a bit / a little higher — немного выше." },
            { type: "choice", q: "We ___ be able to offer a small discount.", options: ["might", "must", "can't"], a: 0, tag: "Hedging", explain: "might be able to — возможно, сможем." },
            { type: "gap", q: "___ we could meet halfway. (Возможно)", a: "perhaps", accept: ["maybe"], tag: "Hedging", explain: "Perhaps we could... — возможно, мы могли бы..." },
            { type: "choice", q: "I was ___ if you could be flexible on the delivery date.", options: ["wondering", "wonder", "wondered"], a: 0, tag: "Hedging", explain: "I was wondering if you could..." },
            { type: "gap", q: "Let me ___ you about the delivery times. (заверить, успокоить)", a: "reassure", tag: "Лексика", explain: "reassure somebody about something." },
            { type: "translate", q: "Это справедливое замечание, но позвольте объяснить наши затраты.", a: "That's a fair point, but let me explain our costs.", accept: ["that's a fair point but let me explain our costs", "that is a fair point but let me explain our costs", "that's a fair point, but let me explain our costs"], tag: "Перевод", explain: "That's a fair point." },
            { type: "choice", q: "I'm sure we will come to an ___ .", options: ["agreement", "agree", "agreed"], a: 0, tag: "Лексика", explain: "come to an agreement — прийти к соглашению." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 11",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "By Monday, we ___ set up the booth.", options: ["will have", "will", "have"], a: 0, tag: "Future Perfect", explain: "will have set up." },
          { type: "gap", q: "By the opening day, we ___ (to hang) all the samples. (Future Perfect)", a: "will have hung", tag: "Future Perfect", explain: "will have hung." },
          { type: "gap", q: "By the time the exhibition ___ (to start), we will have prepared everything. (Present Simple)", a: "starts", tag: "Future Perfect", explain: "После by the time — Present Simple." },
          { type: "choice", q: "Our ___ is number B12 in hall 3.", options: ["booth", "boot", "booze"], a: 0, tag: "Лексика", explain: "booth." },
          { type: "gap", q: "Send personal ___ to our key buyers. (приглашения)", a: "invitations", tag: "Лексика", explain: "invitations." },
          { type: "choice", q: "This dress is ___ far our bestseller this season.", options: ["by", "on", "at"], a: 0, tag: "Превосходная степень", explain: "by far our bestseller." },
          { type: "gap", q: "It is one of the ___ (popular) models in our collection.", a: "most popular", tag: "Превосходная степень", explain: "one of the most popular models." },
          { type: "gap", q: "I can ___ you that the quality is excellent. (заверить)", a: "assure", tag: "Убеждение", explain: "assure somebody that..." },
          { type: "choice", q: "Let me ___ the margin: it is the highest in our range.", options: ["emphasise", "emphasis", "emphatic"], a: 0, tag: "Убеждение", explain: "emphasise." },
          { type: "choice", q: "If you ___ three hundred pieces, we would offer a ten percent discount.", options: ["ordered", "order", "will order"], a: 0, tag: "Second Conditional", explain: "If + Past Simple, would + глагол." },
          { type: "gap", q: "If the price were lower, we ___ (to place) a firm order.", a: "would place", tag: "Second Conditional", explain: "would place." },
          { type: "choice", q: "Could we ___ the payment until June?", options: ["defer", "differ", "offer"], a: 0, tag: "Лексика", explain: "defer." },
          { type: "choice", q: "___ afraid we can't go lower than that.", options: ["I'm", "I", "Me"], a: 0, tag: "Hedging", explain: "I'm afraid..." },
          { type: "gap", q: "___ we could meet halfway. (Возможно)", a: "perhaps", accept: ["maybe"], tag: "Hedging", explain: "Perhaps we could..." },
          { type: "translate", q: "Если бы вы дали скидку за объём, мы бы подписали контракт сегодня.", a: "If you offered a volume discount, we would sign the contract today.", accept: ["if you offered a volume discount we would sign the contract today", "if you gave a volume discount we would sign the contract today", "if you offered a volume discount, we would sign the contract today"], tag: "Перевод", explain: "Second Conditional." }
        ]
      },
      tips: [
        "Готовясь к выставке, планируйте в Future Perfect: By Monday we will have set up the booth; By Wednesday we will have hung the samples.",
        "Питч байеру стройте по формуле: цифра → превосходная степень → глагол убеждения: It sold out in two weeks. It is by far our bestseller — I can assure you it will work.",
        "В торге используйте Second Conditional и смягчения: If you offered a volume discount, we would sign today; I'm afraid..., Perhaps we could..., We might be able to..."
      ]
    },
    {
      id: "m12",
      num: 12,
      title: "Месяц 12. Год: полный цикл заказа и финальный экзамен",
      subtitle: "Симуляция: заказ от клиента до отгрузки, проблема с качеством, переговоры с поставщиком, финальный экзамен года",
      goal: "К концу месяца вы проводите заказ через весь цикл — от брифа клиента до отгрузки, решаете проблему с качеством, ведёте переговоры с поставщиком и подтверждаете на финальном экзамене готовность работать на английском каждый день.",
      weeks: [
        {
          id: "m12w1",
          num: 1,
          title: "Неделя 1. Симуляция: заказ от клиента до отгрузки",
          focus: "Повторение: времена года и пассив в описании процессов; 14 слов о цикле заказа",
          plan: [
            { d: "Пн", t: "Словарь: бриф, утверждение, место в графике, накладная, склад", m: 20 },
            { d: "Вт", t: "Повторение: карта времён года и пассив в описании процессов", m: 25 },
            { d: "Ср", t: "Диалог 1 «Заказ от клиента до отгрузки» + роль", m: 30 },
            { d: "Чт", t: "Аудирование: этапы выполнения заказа", m: 15 },
            { d: "Пт", t: "Диалог 2 «Разбор симуляции» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "brief", ipa: "/briːf/", ru: "техническое задание, бриф", ex: "The client's brief describes the style, fabric and budget.", exRu: "В техническом задании клиента описаны стиль, ткань и бюджет.", tag: "цикл заказа" },
            { en: "approval", ipa: "/əˈpruːvl/", ru: "утверждение, согласование", ex: "The sample was sent for the client's approval.", exRu: "Образец отправили клиенту на утверждение.", tag: "цикл заказа" },
            { en: "production slot", ipa: "/prəˈdʌkʃn slɒt/", ru: "место в производственном графике", ex: "We booked a production slot for the 10th of May.", exRu: "Мы забронировали место в производственном графике на 10 мая.", tag: "цикл заказа" },
            { en: "work in progress", ipa: "/ˌwɜːk ɪn ˈprəʊɡres/", ru: "работа в процессе, незавершённое производство", ex: "The order is still work in progress.", exRu: "Заказ всё ещё в работе.", tag: "цикл заказа" },
            { en: "delivery note", ipa: "/dɪˈlɪvəri nəʊt/", ru: "товарная накладная", ex: "Please sign the delivery note and return a copy.", exRu: "Пожалуйста, подпишите накладную и верните копию.", tag: "цикл заказа" },
            { en: "hand over", ipa: "/ˌhænd ˈəʊvə/", ru: "передать, вручить", ex: "We will hand over the finished order on Friday.", exRu: "Мы передадим готовый заказ в пятницу.", tag: "цикл заказа" },
            { en: "carton", ipa: "/ˈkɑːtn/", ru: "картонная коробка", ex: "Each dress is packed in a separate carton.", exRu: "Каждое платье упаковано в отдельную коробку.", tag: "цикл заказа" },
            { en: "barcode", ipa: "/ˈbɑːkəʊd/", ru: "штрихкод", ex: "Put a barcode sticker on every carton.", exRu: "Наклейте штрихкод на каждую коробку.", tag: "цикл заказа" },
            { en: "gross weight", ipa: "/ˌɡrəʊs ˈweɪt/", ru: "вес брутто", ex: "The gross weight of the parcel is twelve kilograms.", exRu: "Вес брутто посылки — двенадцать килограммов.", tag: "цикл заказа" },
            { en: "status", ipa: "/ˈsteɪtəs/", ru: "статус, состояние", ex: "Please send us a status update on the order.", exRu: "Пожалуйста, сообщите текущий статус заказа.", tag: "цикл заказа" },
            { en: "toile", ipa: "/twɑːl/", ru: "пробник, макет изделия из ткани", ex: "We make a toile to check the fit before cutting the final fabric.", exRu: "Мы делаем пробник, чтобы проверить посадку до раскроя основной ткани.", tag: "цикл заказа" },
            { en: "tag", ipa: "/tæɡ/", ru: "бирка, ярлык", ex: "Attach the brand tag to every garment.", exRu: "Прикрепите фирменную бирку к каждому изделию.", tag: "цикл заказа" },
            { en: "warehouse", ipa: "/ˈweəhaʊs/", ru: "склад", ex: "The finished goods are stored in our warehouse.", exRu: "Готовая продукция хранится на нашем складе.", tag: "цикл заказа" },
            { en: "storage", ipa: "/ˈstɔːrɪdʒ/", ru: "хранение", ex: "Storage is free for the first week.", exRu: "Хранение в первую неделю бесплатно.", tag: "цикл заказа" }
          ],
          grammar: [
            {
              title: "Карта времён года",
              text: "Present Simple — факты и процессы: Every dress is checked before packing.\nPresent Continuous — сейчас или договорённость: We are cutting the second batch tomorrow.\nPresent Perfect — результат: We have finished the order.\nPast Simple — законченное действие: The fitting was on Tuesday.\nPast Continuous — фон: We were working when the fabric arrived.\nFuture (going to / Present Continuous) — планы и договорённости: We are delivering the order on Friday.\nFuture Perfect — к моменту: By Monday, we will have set up the booth.",
              table: {
                head: ["Время", "Формула", "Пример"],
                rows: [
                  ["Present Simple", "V / V-s", "The workshop opens at eight."],
                  ["Present Continuous", "am / is / are + V-ing", "We are sewing the samples tomorrow."],
                  ["Present Perfect", "have / has + V3", "We have finished the order."],
                  ["Past Simple", "V2", "The fitting was on Tuesday."],
                  ["Future Perfect", "will have + V3", "By Friday, we will have packed the order."]
                ]
              },
              tip: "Описывая цикл заказа, чередуйте Present Simple (как всё устроено) и Present Perfect (что уже сделано к этому моменту)."
            },
            {
              title: "Пассив в описании процессов",
              text: "The order is confirmed by the manager. (Present Simple Passive)\nThe fabric is cut and the pieces are sewn. (Present Simple Passive)\nThe sample was approved by the client. (Past Simple Passive)\nThe order has been packed. (Present Perfect Passive)\nThe parcel must be shipped before Friday. (modal Passive)\nThe invoice will be sent after delivery. (Future Simple Passive)",
              table: {
                head: ["Этап", "Фраза в пассиве"],
                rows: [
                  ["Приём заказа", "The order is confirmed and the brief is signed."],
                  ["Раскрой", "The fabric is cut according to the pattern."],
                  ["Пошив", "The garment is sewn and checked."],
                  ["Отгрузка", "The order has been packed and will be shipped on Friday."]
                ]
              },
              tip: "Пассив делает описание процесса объективным: не «я раскроила», а The fabric is cut according to the pattern."
            }
          ],
          dialogues: [
            {
              title: "Заказ от клиента до отгрузки",
              scene: "Полная симуляция: клиентка заказывает партию платьев для магазина, вы проводите её через все этапы.",
              lines: [
                { who: "A", en: "Good morning! I'd like to order a capsule collection of twenty dresses for my boutique.", ru: "Доброе утро! Я хотела бы заказать капсульную коллекцию из двадцати платьев для своего бутика." },
                { who: "B", en: "Welcome! Let's start with the brief. What style, fabrics and budget do you have in mind?", ru: "Добро пожаловать! Начнём с брифа. Какой стиль, ткани и бюджет вы имеете в виду?" },
                { who: "A", en: "Light summer dresses, natural fabrics, retail price about twelve thousand rubles. Delivery by the 1st of June.", ru: "Лёгкие летние платья, натуральные ткани, розничная цена около двенадцати тысяч рублей. Доставка к 1 июня." },
                { who: "B", en: "Let me clarify a few details. The brief will describe three models: a wrap dress, an A-line dress and a shirt dress. I'll prepare sketches by Thursday.", ru: "Позвольте уточнить детали. В брифе будут три модели: платье с запахом, платье-трапеция и платье-рубашка. Эскизы подготовлю к четвергу." },
                { who: "A", en: "When will the samples be ready?", ru: "Когда будут готовы образцы?" },
                { who: "B", en: "First, a toile is made to check the fit. Then the sample is sewn and sent for your approval. If you approve it, we book a production slot.", ru: "Сначала делается пробник, чтобы проверить посадку. Затем образец шьётся и отправляется вам на утверждение. Если вы его утверждаете, мы бронируем место в производственном графике." },
                { who: "A", en: "And what about the fabric?", ru: "А что с тканью?" },
                { who: "B", en: "We order linen and viscose from our supplier. The fabric is delivered in ten days, then it is cut according to the pattern.", ru: "Мы заказываем лён и вискозу у нашего поставщика. Ткань доставляется за десять дней, затем раскраивается по лекалам." },
                { who: "A", en: "What documents will I receive?", ru: "Какие документы я получу?" },
                { who: "B", en: "After the final quality check, each dress is packed in a separate carton with a brand tag and a barcode. The cartons are stored in our warehouse, and then the order is shipped by courier. You will receive the delivery note and the invoice.", ru: "После финальной проверки качества каждое платье упаковывается в отдельную коробку с фирменной биркой и штрихкодом. Коробки хранятся на нашем складе, а затем заказ отправляется курьером. Вы получите накладную и счёт." },
                { who: "A", en: "When can we hand over the order?", ru: "Когда мы сможем передать заказ?" },
                { who: "B", en: "The order will have been packed by the 28th of May, and we will hand it over on the 29th. Storage for the first week is free if you need more time.", ru: "Заказ будет упакован к 28 мая, и мы передадим его 29-го. Хранение в первую неделю бесплатно, если вам понадобится больше времени." }
              ],
              note: "Цикл заказа: brief → sketches → toile → sample → approval → production slot → cut → sew → quality check → pack → warehouse → ship → hand over."
            },
            {
              title: "Разбор симуляции",
              scene: "Наставник разбирает с вами проведённую симуляцию: что получилось, что улучшить.",
              lines: [
                { who: "A", en: "How did the order simulation go?", ru: "Как прошла симуляция заказа?" },
                { who: "B", en: "I think it went well. I used the client's brief, explained every stage and answered the questions about the documents.", ru: "Думаю, хорошо. Я использовала бриф клиента, объяснила каждый этап и ответила на вопросы о документах." },
                { who: "A", en: "Yes, the structure was clear: brief, sketches, toile, approval, production slot, packing and handover. What would you improve?", ru: "Да, структура была чёткой: бриф, эскизы, пробник, утверждение, место в графике, упаковка и передача. Что бы вы улучшили?" },
                { who: "B", en: "Probably the payment terms. I forgot to mention the advance payment and the balance before shipment.", ru: "Наверное, условия оплаты. Я забыла упомянуть предоплату и остаток до отгрузки." },
                { who: "A", en: "Right. Always confirm three things at the start: price, payment terms and the delivery date.", ru: "Верно. Всегда подтверждайте три вещи в начале: цену, условия оплаты и дату поставки." },
                { who: "B", en: "And I should have used more passive voice when describing the production process: the fabric is cut, the garment is sewn, the order is packed.", ru: "И мне следовало чаще использовать пассив, описывая производственный процесс: ткань раскраивается, изделие шьётся, заказ упаковывается." },
                { who: "A", en: "Good point. Try to describe the whole cycle in one minute using Present Simple Passive.", ru: "Хорошее замечание. Попробуйте описать весь цикл за минуту в Present Simple Passive." },
                { who: "B", en: "The order is confirmed, the fabric is cut, the pieces are sewn, the garments are checked, packed and shipped. Done!", ru: "Заказ подтверждается, ткань раскраивается, детали сшиваются, изделия проверяются, упаковываются и отгружаются. Готово!" }
              ],
              note: "Разбор: brief, stages, payment terms, balance, passive voice для описания процессов."
            }
          ],
          listening: [
            {
              id: "wife-m12-w1-l1",
              title: "Этапы выполнения заказа",
              note: "Слушайте и запишите этапы заказа и сроки.",
              script: [
                { en: "The client's brief is signed first, and then a toile is made to check the fit.", ru: "Сначала подписывается бриф клиента, затем делается пробник, чтобы проверить посадку." },
                { en: "After the sample is approved, we book a production slot and order the fabric from our supplier.", ru: "После утверждения образца мы бронируем место в производственном графике и заказываем ткань у поставщика." },
                { en: "Every dress is checked, packed in a separate carton with a barcode and stored in our warehouse.", ru: "Каждое платье проверяется, упаковывается в отдельную коробку со штрихкодом и хранится на нашем складе." },
                { en: "The order is shipped by courier on the 28th of May, and the delivery note is signed at handover.", ru: "Заказ отправляется курьером 28 мая, а накладная подписывается при передаче." }
              ],
              qs: [
                { q: "What is made to check the fit before the sample?", options: ["A carton", "A toile", "A barcode"], a: 1, explain: "a toile is made to check the fit." },
                { q: "When is the order shipped?", options: ["On the 28th of May", "On the 10th of May", "On the 1st of June"], a: 0, explain: "shipped by courier on the 28th of May." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The order ___ confirmed yesterday.", options: ["was", "were", "is"], a: 0, tag: "Пассив", explain: "Past Simple Passive: was confirmed." },
            { type: "gap", q: "The order ___ (already / to ship). (Present Perfect Passive)", a: "has already been shipped", tag: "Пассив", explain: "Present Perfect Passive: has already been shipped." },
            { type: "choice", q: "Every garment ___ through a final quality check before packing.", options: ["goes", "go", "going"], a: 0, tag: "Present Simple", explain: "Every garment goes — 3-е лицо ед. ч." },
            { type: "gap", q: "The client's ___ describes the style, fabric and budget. (бриф, техническое задание)", a: "brief", tag: "Лексика", explain: "brief — техническое задание." },
            { type: "choice", q: "Each dress is packed in a separate ___ .", options: ["carton", "card", "cotton"], a: 0, tag: "Лексика", explain: "carton — картонная коробка." },
            { type: "gap", q: "We booked a ___ slot for the 10th of May. (производственный)", a: "production", tag: "Лексика", explain: "production slot — место в производственном графике." },
            { type: "translate", q: "Пожалуйста, подпишите накладную и верните копию.", a: "Please sign the delivery note and return a copy.", accept: ["please sign the delivery note and return a copy", "please sign the delivery note and return a copy of it"], tag: "Перевод", explain: "delivery note — накладная." },
            { type: "choice", q: "The finished goods are stored in our ___ .", options: ["warehouse", "workhouse", "warship"], a: 0, tag: "Лексика", explain: "warehouse — склад." }
          ]
        },
        {
          id: "m12w2",
          num: 2,
          title: "Неделя 2. Симуляция: проблема с качеством",
          focus: "Повторение: пассив, косвенная речь, связки причины; 14 слов о жалобах и решениях",
          plan: [
            { d: "Пн", t: "Словарь: жалоба, недовольный, извиниться, возврат, отозвать партию", m: 20 },
            { d: "Вт", t: "Повторение: пассив, косвенная речь, связки причины и следствия", m: 25 },
            { d: "Ср", t: "Диалог 1 «Клиент жалуется на качество» + роль", m: 30 },
            { d: "Чт", t: "Аудирование: жалоба клиента", m: 15 },
            { d: "Пт", t: "Диалог 2 «Разбор: как сохранить репутацию» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "complaint", ipa: "/kəmˈpleɪnt/", ru: "жалоба, претензия", ex: "We received a complaint about the colour of the dresses.", exRu: "Мы получили жалобу на цвет платьев.", tag: "качество" },
            { en: "dissatisfied", ipa: "/ˌdɪsˈsætɪsfaɪd/", ru: "недовольный", ex: "The client is dissatisfied with the shade.", exRu: "Клиент недоволен оттенком.", tag: "качество" },
            { en: "apologise", ipa: "/əˈpɒlədʒaɪz/", ru: "извиняться", ex: "We sincerely apologise for the inconvenience.", exRu: "Мы искренне извиняемся за неудобства.", tag: "качество" },
            { en: "inconvenience", ipa: "/ˌɪnkənˈviːniəns/", ru: "неудобство", ex: "We apologise for any inconvenience caused.", exRu: "Приносим извинения за причинённые неудобства.", tag: "качество" },
            { en: "refund", ipa: "/ˈriːfʌnd/", ru: "возврат денег", ex: "The client asked for a full refund.", exRu: "Клиент попросил полный возврат денег.", tag: "качество" },
            { en: "investigate", ipa: "/ɪnˈvestɪɡeɪt/", ru: "расследовать, выяснять", ex: "We are investigating the cause of the defect.", exRu: "Мы выясняем причину дефекта.", tag: "качество" },
            { en: "recall", ipa: "/rɪˈkɔːl/", ru: "отозвать (продукцию)", ex: "We had to recall fifty dresses from the store.", exRu: "Нам пришлось отозвать пятьдесят платьев из магазина.", tag: "качество" },
            { en: "solution", ipa: "/səˈluːʃn/", ru: "решение", ex: "We offered the client two possible solutions.", exRu: "Мы предложили клиенту два возможных решения.", tag: "качество" },
            { en: "negotiate", ipa: "/nɪˈɡəʊʃieɪt/", ru: "вести переговоры", ex: "We negotiated a fair solution with the client.", exRu: "Мы согласовали с клиентом справедливое решение.", tag: "качество" },
            { en: "trust", ipa: "/trʌst/", ru: "доверие", ex: "Honest communication helps to keep the client's trust.", exRu: "Честное общение помогает сохранить доверие клиента.", tag: "качество" },
            { en: "reputation", ipa: "/ˌrepjuˈteɪʃn/", ru: "репутация", ex: "Quality problems can damage our reputation.", exRu: "Проблемы с качеством могут навредить нашей репутации.", tag: "качество" },
            { en: "concession", ipa: "/kənˈseʃn/", ru: "уступка", ex: "As a concession, we offered a ten percent discount on the next order.", exRu: "В качестве уступки мы предложили скидку десять процентов на следующий заказ.", tag: "качество" },
            { en: "goodwill", ipa: "/ˌɡʊdˈwɪl/", ru: "добрая воля", ex: "As a gesture of goodwill, we sent a free replacement.", exRu: "В знак доброй воли мы отправили бесплатную замену.", tag: "качество" },
            { en: "exchange", ipa: "/ɪksˈtʃeɪndʒ/", ru: "обменять", ex: "We offered to exchange the defective dresses.", exRu: "Мы предложили обменять дефектные платья.", tag: "качество" }
          ],
          grammar: [
            {
              title: "Повторение: пассив, условные и связки причины",
              text: "The rolls were contaminated during packing. (Past Simple Passive)\nThe dye has not been fixed properly. (Present Perfect Passive)\nIf the tension is too tight, the seam puckers. (First Conditional)\nIf we offered a replacement, the client would accept it. (Second Conditional)\nThe shade variation was caused by a supplier error, so we have recalled the batch. (причина → следствие)",
              table: {
                head: ["Конструкция", "Пример", "Когда используем"],
                rows: [
                  ["Past Simple Passive", "The rolls were contaminated during packing.", "факт в прошлом"],
                  ["Present Perfect Passive", "The batch has been recalled.", "результат к сейчас"],
                  ["First Conditional", "If the tension is too tight, the seam puckers.", "реальная причина дефекта"],
                  ["Second Conditional", "If we offered an exchange, the client would accept it.", "предложение решения"]
                ]
              },
              tip: "В разговоре о проблеме сначала факт в пассиве (what happened), потом причина (why), потом решение (what we offer)."
            },
            {
              title: "Повторение: косвенная речь и вежливые формулы в претензии",
              text: "The client said that the shade was different from the sample.\nThe client asked if we could replace the batch.\nWe apologised for the inconvenience and promised to send a replacement.\nWe offered a credit note, a refund or an exchange.\nLet me reassure you: the issue is being investigated right now.",
              table: {
                head: ["Прямая речь", "Косвенная речь"],
                rows: [
                  ["«The shade is different from the sample.»", "The client said the shade was different from the sample."],
                  ["«Can you replace the batch?»", "The client asked if we could replace the batch."],
                  ["«We will send a replacement.»", "We promised to send a replacement."],
                  ["«Please check the rolls again.»", "The client asked us to check the rolls again."]
                ]
              },
              tip: "Формула ответа на жалобу: поблагодарить → извиниться → факт (пассив) → решение → заверить."
            }
          ],
          dialogues: [
            {
              title: "Клиент жалуется на качество",
              scene: "Полная симуляция: клиентка звонит из бутика — партия платьев пришла с разнооттеночностью и недомером.",
              lines: [
                { who: "A", en: "Good morning. I'm calling about order 458. We have a serious problem with the batch.", ru: "Доброе утро. Я звоню по поводу заказа 458. У нас серьёзная проблема с партией." },
                { who: "B", en: "Good morning, Mrs Smirnova. I'm sorry to hear that. Could you tell me what exactly is wrong?", ru: "Доброе утро, госпожа Смирнова. Жаль это слышать. Не могли бы вы сказать, что именно не так?" },
                { who: "A", en: "First, the shade of blue is different from the approved sample. Second, three rolls of lining were short by two metres. Our clients are already waiting!", ru: "Во-первых, оттенок синего отличается от утверждённого образца. Во-вторых, в трёх рулонах подкладки не хватило двух метров. Наши клиенты уже ждут!" },
                { who: "B", en: "I understand your concern, and we sincerely apologise for the inconvenience. Let me reassure you: the issue is being investigated right now. Could you send us photos of the shade difference?", ru: "Я понимаю ваше беспокойство и искренне извиняюсь за неудобства. Позвольте заверить вас: вопрос уже расследуется. Не могли бы вы прислать фотографии разницы оттенков?" },
                { who: "A", en: "I'll send them today. But what are you going to do? I want a full refund!", ru: "Я пришлю их сегодня. Но что вы собираетесь делать? Я хочу полный возврат денег!" },
                { who: "B", en: "Let me offer you two solutions. We can replace the whole batch by Friday and, as a gesture of goodwill, give you a ten percent discount on your next order. Or we can exchange only the wrong items and issue a credit note for the short length.", ru: "Позвольте предложить вам два решения. Мы можем заменить всю партию к пятнице и в знак доброй воли дать вам скидку десять процентов на следующий заказ. Или обменять только неправильные позиции и выставить кредит-ноту за недомер." },
                { who: "A", en: "If you replace the batch by Friday, will my clients receive their dresses on time?", ru: "Если вы замените партию к пятнице, мои клиенты получат платья вовремя?" },
                { who: "B", en: "Yes. The replacement will be sent by courier tomorrow morning. And we will cover the delivery cost as a concession.", ru: "Да. Замена будет отправлена курьером завтра утром. И мы возьмём расходы на доставку на себя в качестве уступки." },
                { who: "A", en: "All right. Replace the batch and send me the new delivery note. But please make sure the shade matches the sample this time.", ru: "Хорошо. Замените партию и пришлите мне новую накладную. Но пожалуйста, убедитесь, что на этот раз оттенок совпадает с образцом." },
                { who: "B", en: "I promise you it will. Thank you for your patience — we value your trust and our reputation is very important to us.", ru: "Обещаю, так и будет. Спасибо за терпение — мы ценим ваше доверие, и наша репутация для нас очень важна." }
              ],
              note: "Симуляция проблемы с качеством: complaint, dissatisfied, apologise, inconvenience, investigate, solution, goodwill, exchange, concession, refund, recall, trust, reputation."
            },
            {
              title: "Разбор: как сохранить репутацию",
              scene: "После звонка вы обсуждаете ситуацию с руководителем производства.",
              lines: [
                { who: "A", en: "So, how did the call with the client go?", ru: "Итак, как прошёл разговор с клиентом?" },
                { who: "B", en: "It was tense at first. The client was dissatisfied and asked for a full refund.", ru: "Поначалу было напряжённо. Клиент была недовольна и попросила полный возврат." },
                { who: "A", en: "And what did you offer?", ru: "И что вы предложили?" },
                { who: "B", en: "We apologised for the inconvenience and offered two solutions: to replace the whole batch by Friday or to exchange only the wrong items with a credit note for the short length. We also offered to cover the delivery cost as a concession.", ru: "Мы извинились за неудобства и предложили два решения: заменить всю партию к пятнице или обменять только неправильные позиции с кредит-нотой за недомер. Мы также предложили взять на себя доставку в качестве уступки." },
                { who: "A", en: "Did the client accept?", ru: "Клиент согласилась?" },
                { who: "B", en: "Yes, she chose the replacement. She said that the shade difference was the main problem.", ru: "Да, она выбрала замену. Она сказала, что главная проблема — разница в оттенке." },
                { who: "A", en: "What caused it?", ru: "Из-за чего это произошло?" },
                { who: "B", en: "We are investigating. The preliminary cause is a mix-up at the supplier's dyeing workshop. The rolls were contaminated with a different dye, so we will negotiate compensation with the supplier.", ru: "Мы выясняем. Предварительная причина — путаница на красильном производстве поставщика. Рулоны были загрязнены другим красителем, поэтому мы проведём переговоры о компенсации с поставщиком." },
                { who: "A", en: "Good. Honest communication and a fast solution are the best way to keep the client's trust and protect our reputation.", ru: "Хорошо. Честное общение и быстрое решение — лучший способ сохранить доверие клиента и защитить репутацию." }
              ],
              note: "Разбор: dissatisfied, apologise, solutions, exchange, credit note, concession, investigate, negotiate, trust, reputation."
            }
          ],
          listening: [
            {
              id: "wife-m12-w2-l1",
              title: "Жалоба клиента",
              note: "Слушайте и запишите, на что жалуется клиент и какие решения предлагает компания.",
              script: [
                { en: "The client said that the shade of blue was different from the approved sample and that three rolls were short by two metres.", ru: "Клиент сказал, что оттенок синего отличался от утверждённого образца и что в трёх рулонах не хватило двух метров." },
                { en: "She was dissatisfied and asked for a full refund.", ru: "Она была недовольна и попросила полный возврат денег." },
                { en: "We apologised for the inconvenience and offered to exchange the wrong items or to replace the whole batch by Friday.", ru: "Мы извинились за неудобства и предложили обменять неправильные позиции или заменить всю партию к пятнице." },
                { en: "As a gesture of goodwill, we also offered a ten percent discount on the next order.", ru: "В знак доброй воли мы также предложили скидку десять процентов на следующий заказ." }
              ],
              qs: [
                { q: "What was the first problem with the batch?", options: ["The shade was different from the sample", "The parcels were late", "The invoices were wrong"], a: 0, explain: "the shade of blue was different from the approved sample." },
                { q: "What did the company offer as a gesture of goodwill?", options: ["A free courier", "A ten percent discount on the next order", "A new collection"], a: 1, explain: "a ten percent discount on the next order." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The rolls ___ contaminated during packing.", options: ["were", "was", "are"], a: 0, tag: "Пассив", explain: "Past Simple Passive: rolls → were contaminated." },
            { type: "gap", q: "We ___ (already / to recall) the batch. (Present Perfect)", a: "have already recalled", tag: "Времена", explain: "have already recalled — уже отозвали." },
            { type: "choice", q: "If the tension is too tight, the seam ___ .", options: ["puckers", "puckered", "puckering"], a: 0, tag: "Условные", explain: "First Conditional: if + Present Simple, Present Simple (результат-факт)." },
            { type: "gap", q: "The client asked ___ we could replace the batch. (ли)", a: "if", accept: ["whether"], tag: "Косвенная речь", explain: "asked if / whether." },
            { type: "choice", q: "We sincerely ___ for the inconvenience.", options: ["apologise", "apology", "apologetic"], a: 0, tag: "Лексика", explain: "apologise for — извиняться за." },
            { type: "gap", q: "As a gesture of ___ , we sent a free replacement. (доброй воли)", a: "goodwill", tag: "Лексика", explain: "gesture of goodwill." },
            { type: "translate", q: "Клиент попросил полный возврат денег.", a: "The client asked for a full refund.", accept: ["the client asked for a full refund", "the client asked for a full refund of the money"], tag: "Перевод", explain: "ask for a full refund." },
            { type: "choice", q: "Quality problems can damage our ___ .", options: ["reputation", "repetition", "repute"], a: 0, tag: "Лексика", explain: "reputation — репутация." }
          ]
        },
        {
          id: "m12w3",
          num: 3,
          title: "Неделя 3. Симуляция: переговоры с поставщиком",
          focus: "Повторение: Second Conditional, Future Perfect, hedging; 14 слов о переговорах с поставщиком",
          plan: [
            { d: "Пн", t: "Словарь: тендер, гарантия цены, договор поставки, резерв мощностей", m: 20 },
            { d: "Вт", t: "Повторение: Second Conditional, Future Perfect, вежливые просьбы и hedging", m: 25 },
            { d: "Ср", t: "Диалог 1 «Переговоры с поставщиком о ценах и сроках» + роль", m: 30 },
            { d: "Чт", t: "Аудирование: поставщик сообщает о повышении цен", m: 15 },
            { d: "Пт", t: "Диалог 2 «Разбор переговоров» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "long-term contract", ipa: "/ˌlɒŋ tɜːm ˈkɒntrækt/", ru: "долгосрочный контракт", ex: "A long-term contract usually means better prices.", exRu: "Долгосрочный контракт обычно означает лучшие цены.", tag: "поставщик" },
            { en: "exclusive supplier", ipa: "/ɪkˌskluːsɪv səˈplaɪə/", ru: "эксклюзивный поставщик", ex: "We are looking for an exclusive supplier of Italian silk.", exRu: "Мы ищем эксклюзивного поставщика итальянского шёлка.", tag: "поставщик" },
            { en: "tender", ipa: "/ˈtendə/", ru: "тендер", ex: "We invited three suppliers to a tender.", exRu: "Мы пригласили трёх поставщиков к участию в тендере.", tag: "поставщик" },
            { en: "price guarantee", ipa: "/ˈpraɪs ˌɡærənˈtiː/", ru: "гарантия цены", ex: "Could you give us a price guarantee for six months?", exRu: "Не могли бы вы дать нам гарантию цены на шесть месяцев?", tag: "поставщик" },
            { en: "purchase contract", ipa: "/ˈpɜːtʃəs ˌkɒntrækt/", ru: "договор закупки, поставки", ex: "We signed a purchase contract for the whole season.", exRu: "Мы подписали договор поставки на весь сезон.", tag: "поставщик" },
            { en: "capacity reservation", ipa: "/kəˌpæsəti ˌrezəˈveɪʃn/", ru: "резервирование мощностей", ex: "We agreed on a capacity reservation for the peak season.", exRu: "Мы договорились о резервировании мощностей на высокий сезон.", tag: "поставщик" },
            { en: "price increase", ipa: "/ˈpraɪs ˌɪnkriːs/", ru: "повышение цен", ex: "The supplier announced a five percent price increase.", exRu: "Поставщик объявил о повышении цен на пять процентов.", tag: "поставщик" },
            { en: "notice", ipa: "/ˈnəʊtɪs/", ru: "уведомление", ex: "How much notice will you give us about price changes?", exRu: "За сколько вы будете уведомлять нас об изменении цен?", tag: "поставщик" },
            { en: "clause", ipa: "/klɔːz/", ru: "пункт договора", ex: "Check the penalty clause before signing.", exRu: "Проверьте пункт о неустойке перед подписанием.", tag: "поставщик" },
            { en: "terms and conditions", ipa: "/ˌtɜːmz ən kənˈdɪʃnz/", ru: "условия договора", ex: "We agreed on the terms and conditions after two rounds of talks.", exRu: "Мы согласовали условия договора после двух раундов переговоров.", tag: "поставщик" },
            { en: "win-win", ipa: "/ˌwɪn ˈwɪn/", ru: "взаимовыгодный", ex: "We found a win-win solution for both companies.", exRu: "Мы нашли взаимовыгодное решение для обеих компаний.", tag: "поставщик" },
            { en: "reliable", ipa: "/rɪˈlaɪəbl/", ru: "надёжный", ex: "We need a reliable supplier for the whole season.", exRu: "Нам нужен надёжный поставщик на весь сезон.", tag: "поставщик" },
            { en: "delivery schedule", ipa: "/dɪˈlɪvəri ˌʃedjuːl/", ru: "график поставок", ex: "We agreed on a monthly delivery schedule.", exRu: "Мы согласовали ежемесячный график поставок.", tag: "поставщик" },
            { en: "backup supplier", ipa: "/ˈbækʌp səˌplaɪə/", ru: "резервный поставщик", ex: "It's wise to have a backup supplier for the peak season.", exRu: "Разумно иметь резервного поставщика на высокий сезон.", tag: "поставщик" }
          ],
          grammar: [
            {
              title: "Повторение: Second Conditional и Future Perfect в переговорах",
              text: "If you signed a long-term contract, we would give you a price guarantee for a year.\nIf we ordered five hundred metres, would you reserve capacity for us?\nBy the end of May, we will have received the first delivery.\nBy the time the season starts, we will have signed all the contracts.\nWe wouldn't accept a price increase without three months' notice. (Second Conditional, отрицание)",
              table: {
                head: ["Конструкция", "Пример", "Перевод"],
                rows: [
                  ["If + Past Simple, would", "If you signed a long-term contract, we would give you a price guarantee.", "Если бы вы подписали долгосрочный контракт, мы бы дали гарантию цены."],
                  ["Would you ... if ...?", "Would you reserve capacity if we ordered five hundred metres?", "Вы бы зарезервировали мощности, если бы мы заказали 500 метров?"],
                  ["Future Perfect", "By the end of May, we will have received the first delivery.", "К концу мая мы получим первую поставку."],
                  ["by the time + Present, Future Perfect", "By the time the season starts, we will have signed all the contracts.", "К началу сезона мы подпишем все контракты."]
                ]
              },
              tip: "Second Conditional — ваш главный инструмент в переговорах: If you could..., we would... / If we ordered..., would you...?"
            },
            {
              title: "Повторение: hedging и вежливые просьбы",
              text: "I'm afraid the price increase is unavoidable.\nWe might be able to offer a smaller increase if you commit to a longer contract.\nWould you consider a compromise on the delivery schedule?\nCould you clarify the penalty clause?\nWe would appreciate it if you could give us more notice about price changes.\nPerhaps we could sign a six-month contract first.",
              table: {
                head: ["Прямо", "Смягчённо"],
                rows: [
                  ["We don't accept the new price.", "I'm afraid a five percent increase is difficult for us to accept."],
                  ["Change the contract.", "Would you consider changing the delivery schedule?"],
                  ["Explain this clause.", "Could you clarify the penalty clause?"],
                  ["Tell us earlier next time.", "We would appreciate it if you could give us more notice."]
                ]
              },
              tip: "В переговорах с поставщиком цель — не победить, а сохранить надёжного партнёра: win-win важнее победы в одном пункте."
            }
          ],
          dialogues: [
            {
              title: "Переговоры с поставщиком о ценах и сроках",
              scene: "Полная симуляция: поставщик объявил о повышении цен на пять процентов. Вы защищаете интересы мастерской.",
              lines: [
                { who: "A", en: "Thank you for coming, Mr Brown. We have received your letter about a five percent price increase.", ru: "Спасибо, что пришли, господин Браун. Мы получили ваше письмо о повышении цен на пять процентов." },
                { who: "B", en: "Yes, unfortunately, our costs for raw materials have grown by eight percent this year.", ru: "Да, к сожалению, наши затраты на сырьё выросли на восемь процентов в этом году." },
                { who: "A", en: "I'm afraid a five percent increase is difficult for us to accept in the middle of the season. We would need at least three months' notice.", ru: "Боюсь, повышение на пять процентов нам трудно принять в середине сезона. Нам нужно уведомление как минимум за три месяца." },
                { who: "B", en: "I understand. We could give you more notice next time, but this increase starts on the 1st of June.", ru: "Понимаю. В следующий раз мы могли бы уведомлять раньше, но это повышение вступает в силу с 1 июня." },
                { who: "A", en: "Would you consider a compromise? If you signed a long-term contract with us for two years, we would commit to a minimum volume, and you would give us a price guarantee for twelve months.", ru: "Вы бы рассмотрели компромисс? Если бы вы подписали с нами долгосрочный контракт на два года, мы бы обязались по минимальному объёму, а вы дали бы нам гарантию цены на двенадцать месяцев." },
                { who: "B", en: "That is an interesting offer. If we signed a two-year contract with a guaranteed volume, we might be able to keep the current prices until January.", ru: "Интересное предложение. Если бы мы подписали двухлетний контракт с гарантированным объёмом, мы могли бы сохранить текущие цены до января." },
                { who: "A", en: "Until January — that would help us a lot. What about the delivery schedule?", ru: "До января — это бы нам очень помогло. А что с графиком поставок?" },
                { who: "B", en: "We can reserve capacity for you before the peak season. By the end of July, we will have booked your monthly volumes in our production plan.", ru: "Мы можем зарезервировать для вас мощности до высокого сезона. К концу июля мы внесём ваши ежемесячные объёмы в наш производственный план." },
                { who: "A", en: "Excellent. Then let's agree on the terms: current prices until January, a two-year purchase contract, a monthly delivery schedule and a capacity reservation. Could you also clarify the penalty clause for late delivery?", ru: "Отлично. Тогда договоримся об условиях: текущие цены до января, двухлетний договор поставки, ежемесячный график поставок и резервирование мощностей. Не могли бы вы также разъяснить пункт о неустойке за просрочку поставки?" },
                { who: "B", en: "Of course. I think we have found a win-win solution. We will send you the updated terms and conditions by Friday.", ru: "Конечно. Думаю, мы нашли взаимовыгодное решение. Обновлённые условия договора пришлём вам до пятницы." },
                { who: "A", en: "Thank you. We value reliable partners — and we are glad to continue working with you.", ru: "Спасибо. Мы ценим надёжных партнёров — и рады продолжать работать с вами." }
              ],
              note: "Симуляция переговоров с поставщиком: price increase, notice, compromise, long-term contract, price guarantee, capacity reservation, delivery schedule, clarify, penalty clause, win-win."
            },
            {
              title: "Разбор переговоров",
              scene: "После встречи вы обсуждаете её с руководителем мастерской и составляете план на случай срыва поставок.",
              lines: [
                { who: "A", en: "How did the negotiations with the supplier go?", ru: "Как прошли переговоры с поставщиком?" },
                { who: "B", en: "Better than we expected. We kept the current prices until January and signed a two-year purchase contract with a guaranteed volume.", ru: "Лучше, чем мы ожидали. Мы сохранили текущие цены до января и подписали двухлетний договор поставки с гарантированным объёмом." },
                { who: "A", en: "What was their main argument?", ru: "Каков был их главный аргумент?" },
                { who: "B", en: "They said their costs for raw materials had grown by eight percent. But we offered a long-term contract and a capacity reservation, and they agreed to a price guarantee.", ru: "Они сказали, что их затраты на сырьё выросли на восемь процентов. Но мы предложили долгосрочный контракт и резервирование мощностей, и они согласились на гарантию цены." },
                { who: "A", en: "Did we check the penalty clause?", ru: "Мы проверили пункт о неустойке?" },
                { who: "B", en: "Yes, we clarified it. If they deliver late, they pay a penalty of one percent per week. And we agreed on a monthly delivery schedule.", ru: "Да, мы его разъяснили. Если они просрочат поставку, они платят неустойку один процент в неделю. И мы согласовали ежемесячный график поставок." },
                { who: "A", en: "What if they still fail to deliver during the peak season?", ru: "А если они всё равно подведут в высокий сезон?" },
                { who: "B", en: "We should prepare a backup supplier. I have already sent an enquiry to two other workshops. If we started a tender now, by September we would have a second reliable partner.", ru: "Нам следует подготовить резервного поставщика. Я уже отправила запрос двум другим мастерским. Если бы мы начали тендер сейчас, к сентябрю у нас был бы второй надёжный партнёр." },
                { who: "A", en: "A wise decision. A good supplier relationship is built on clear terms and honest communication.", ru: "Мудрое решение. Хорошие отношения с поставщиком строятся на чётких условиях и честном общении." }
              ],
              note: "Разбор: long-term contract, price guarantee, capacity reservation, penalty clause, delivery schedule, backup supplier, tender, reliable partner."
            }
          ],
          listening: [
            {
              id: "wife-m12-w3-l1",
              title: "Поставщик сообщает о повышении цен",
              note: "Слушайте и запишите, на сколько поставщик хочет поднять цены, почему и что ему предложили.",
              script: [
                { en: "Our costs for raw materials have grown by eight percent this year, so we have to increase our prices by five percent from the 1st of June.", ru: "Наши затраты на сырьё выросли на восемь процентов в этом году, поэтому мы вынуждены поднять цены на пять процентов с 1 июня." },
                { en: "If you signed a two-year contract with a guaranteed volume, we might be able to keep the current prices until January.", ru: "Если бы вы подписали двухлетний контракт с гарантированным объёмом, мы могли бы сохранить текущие цены до января." },
                { en: "We can reserve capacity for you before the peak season, and by the end of July your monthly volumes will have been booked in our production plan.", ru: "Мы можем зарезервировать для вас мощности до высокого сезона, и к концу июля ваши ежемесячные объёмы будут внесены в наш производственный план." },
                { en: "We agreed on a win-win solution: current prices until January, a monthly delivery schedule and a penalty clause for late delivery.", ru: "Мы пришли к взаимовыгодному решению: текущие цены до января, ежемесячный график поставок и пункт о неустойке за просрочку." }
              ],
              qs: [
                { q: "By how much does the supplier want to increase prices?", options: ["By 3%", "By 5%", "By 8%"], a: 1, explain: "increase our prices by five percent." },
                { q: "What did they agree on?", options: ["Current prices until January and a two-year contract", "A ten percent discount", "Free delivery forever"], a: 0, explain: "current prices until January ... a two-year contract." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "If you ___ a long-term contract, we would give you a price guarantee.", options: ["signed", "sign", "will sign"], a: 0, tag: "Second Conditional", explain: "If + Past Simple, would + глагол." },
            { type: "gap", q: "By the end of May, we ___ (to receive) the first delivery. (Future Perfect)", a: "will have received", tag: "Future Perfect", explain: "will have received." },
            { type: "choice", q: "We invited three suppliers to a ___ .", options: ["tender", "tenderer", "tendering"], a: 0, tag: "Лексика", explain: "tender — тендер." },
            { type: "gap", q: "Check the penalty ___ before signing the contract. (пункт)", a: "clause", tag: "Лексика", explain: "clause — пункт договора." },
            { type: "choice", q: "How much ___ will you give us about price changes?", options: ["notice", "notify", "notification"], a: 0, tag: "Лексика", explain: "give notice — уведомлять заранее." },
            { type: "gap", q: "We found a ___-win solution for both companies. (взаимовыгодный)", a: "win", tag: "Лексика", explain: "win-win — взаимовыгодный." },
            { type: "translate", q: "Не могли бы вы разъяснить пункт о неустойке?", a: "Could you clarify the penalty clause?", accept: ["could you clarify the penalty clause", "could you please clarify the penalty clause", "could you clarify the penalty clause please"], tag: "Перевод", explain: "clarify the penalty clause." },
            { type: "choice", q: "It's wise to have a ___ supplier for the peak season.", options: ["backup", "back", "backed"], a: 0, tag: "Лексика", explain: "backup supplier — резервный поставщик." }
          ]
        },
        {
          id: "m12w4",
          num: 4,
          title: "Неделя 4. Финальный экзамен года",
          focus: "Итоговое повторение всего года и финальный экзамен (20 заданий)",
          plan: [
            { d: "Пн", t: "Словарь: достижение, уверенность, беглость, привычка", m: 20 },
            { d: "Вт", t: "Повторение: карта времён и конструкций года", m: 25 },
            { d: "Ср", t: "Диалог 1 «Итоги года с наставником»", m: 20 },
            { d: "Чт", t: "Аудирование: итоги года", m: 15 },
            { d: "Пт", t: "Диалог 2 «Рассказ о годе обучения» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов года", m: 15 },
            { d: "Вс", t: "Финальный экзамен года (20 заданий)", m: 35 }
          ],
          vocab: [
            { en: "achievement", ipa: "/əˈtʃiːvmənt/", ru: "достижение", ex: "Completing three hundred orders on time is a real achievement.", exRu: "Выполнить триста заказов в срок — настоящее достижение.", tag: "итоги" },
            { en: "confidence", ipa: "/ˈkɒnfɪdəns/", ru: "уверенность", ex: "I have gained confidence in speaking with suppliers.", exRu: "Я обрела уверенность в разговорах с поставщиками.", tag: "итоги" },
            { en: "fluency", ipa: "/ˈfluːənsi/", ru: "беглость", ex: "Fluency comes with regular practice.", exRu: "Беглость приходит с регулярной практикой.", tag: "итоги" },
            { en: "progress", ipa: "/ˈprəʊɡres/", ru: "прогресс", ex: "You have made great progress this year.", exRu: "В этом году вы добились большого прогресса.", tag: "итоги" },
            { en: "practice", ipa: "/ˈpræktɪs/", ru: "практика", ex: "Daily practice is the key to success.", exRu: "Ежедневная практика — ключ к успеху.", tag: "итоги" },
            { en: "vocabulary", ipa: "/vəˈkæbjələri/", ru: "словарный запас", ex: "My professional vocabulary has grown a lot.", exRu: "Мой профессиональный словарный запас сильно вырос.", tag: "итоги" },
            { en: "pronunciation", ipa: "/prəˌnʌnsiˈeɪʃn/", ru: "произношение", ex: "I have improved my pronunciation.", exRu: "Я улучшила своё произношение.", tag: "итоги" },
            { en: "goal", ipa: "/ɡəʊl/", ru: "цель", ex: "My goal is to communicate with clients without an interpreter.", exRu: "Моя цель — общаться с клиентами без переводчика.", tag: "итоги" },
            { en: "comfort zone", ipa: "/ˈkʌmfət zəʊn/", ru: "зона комфорта", ex: "Speaking English with foreign partners takes you out of your comfort zone.", exRu: "Разговор по-английски с иностранными партнёрами выводит из зоны комфорта.", tag: "итоги" },
            { en: "habit", ipa: "/ˈhæbɪt/", ru: "привычка", ex: "Make English a daily habit.", exRu: "Сделайте английский ежедневной привычкой.", tag: "итоги" },
            { en: "motivation", ipa: "/ˌməʊtɪˈveɪʃn/", ru: "мотивация", ex: "Motivation helps you learn even on busy days.", exRu: "Мотивация помогает учиться даже в загруженные дни.", tag: "итоги" },
            { en: "reflect", ipa: "/rɪˈflekt/", ru: "размышлять, подводить итоги", ex: "Take time to reflect on what you have learned.", exRu: "Найдите время поразмышлять о том, чему вы научились.", tag: "итоги" },
            { en: "opportunity", ipa: "/ˌɒpəˈtjuːnəti/", ru: "возможность", ex: "English opens new professional opportunities.", exRu: "Английский открывает новые профессиональные возможности.", tag: "итоги" },
            { en: "proud", ipa: "/praʊd/", ru: "гордый", ex: "I'm proud of what I have achieved this year.", exRu: "Я горжусь тем, чего достигла в этом году.", tag: "итоги" }
          ],
          grammar: [
            {
              title: "Карта времён года",
              text: "Present Simple — факты и процессы: The machines are checked every day.\nPresent Continuous — сейчас или договорённость: We are cutting the batch now.\nPresent Perfect — результат: We have finished the order.\nPast Simple — законченное действие: The fitting was on Tuesday.\nPast Continuous — фон: We were working when the fabric arrived.\nFuture (going to / Present Continuous) — планы: We are delivering the order on Friday.\nFuture Perfect — к моменту: By Monday, we will have set up the booth.",
              table: {
                head: ["Время", "Формула", "Пример"],
                rows: [
                  ["Present Simple", "V / V-s", "The workshop opens at eight."],
                  ["Present Continuous", "am / is / are + V-ing", "We are sewing the samples tomorrow."],
                  ["Present Perfect", "have / has + V3", "We have finished the order."],
                  ["Past Simple", "V2", "The fitting was on Tuesday."],
                  ["Past Continuous", "was / were + V-ing", "We were cutting the fabric when the machine stopped."],
                  ["Future Perfect", "will have + V3", "By Friday, we will have packed the order."]
                ]
              },
              tip: "На финальном экзамене проверяются все времена года. Если ошибка повторится — она снова попадёт в «Повторение»."
            },
            {
              title: "Карта конструкций года",
              text: "Passive voice: The raw edges are finished with an overlock. / The rolls were contaminated during packing. / The order has been shipped.\nConditionals: If the fabric meets the specification, it will pass the inspection. / If you ordered three hundred pieces, we would offer a discount.\nReported speech: The inspector said that the defect rate was two percent.\nRelative clauses: This is the client who ordered a wedding dress. / We need a fabric that drapes beautifully.\nModals: You mustn't use bleach on silk. / The fabric might arrive late. / You should check the tension.\nTime clauses: When the fabric arrives, we will start cutting. / By the time the season starts, we will have signed all the contracts.\nHedging: I'm afraid we can't go lower than that. / Perhaps we could meet halfway.",
              table: {
                head: ["Конструкция", "Формула", "Пример"],
                rows: [
                  ["Passive", "be + V3", "The order has been shipped."],
                  ["First Conditional", "If + Present, will", "If the fabric meets the specification, it will pass."],
                  ["Second Conditional", "If + Past, would", "If you ordered 300 pieces, we would offer a discount."],
                  ["Reported speech", "said that + сдвиг времён", "He said the defect rate was two percent."],
                  ["Relative clauses", "who / which / that / where", "the fabric that drapes beautifully"],
                  ["Modals", "modal + V", "You mustn't use bleach on silk."],
                  ["Time clauses", "when / until / before / as soon as + Present", "When the fabric arrives, we will start cutting."],
                  ["Hedging", "I'm afraid..., might, perhaps", "I'm afraid we can't go lower than that."]
                ]
              },
              tip: "Финальный экзамен — это не финиш, а проверка карты: по ошибкам вы увидите темы, которые стоит повторить в следующем месяце."
            }
          ],
          dialogues: [
            {
              title: "Итоги года с наставником",
              scene: "Вы подводите итоги года обучения с наставником и планируете следующий год.",
              lines: [
                { who: "A", en: "A year of learning English is over. What has changed for you?", ru: "Год изучения английского завершён. Что изменилось для вас?" },
                { who: "B", en: "A lot. I have learned over six hundred professional words and expressions, and I have become much more confident in speaking with suppliers and clients.", ru: "Многое. Я выучила более шестисот профессиональных слов и выражений и стала гораздо увереннее в разговорах с поставщиками и клиентами." },
                { who: "A", en: "What are you most proud of?", ru: "Чем вы больше всего гордитесь?" },
                { who: "B", en: "I'm proud that I have already presented a collection to a buyer in English, negotiated with a supplier and written dozens of formal emails. I used to be afraid of phone calls, but now I see English as a working tool.", ru: "Я горжусь тем, что уже представила коллекцию байеру на английском, провела переговоры с поставщиком и написала десятки официальных писем. Раньше я боялась телефонных звонков, а теперь вижу в английском рабочий инструмент." },
                { who: "A", en: "What was the most difficult part?", ru: "Что было самым сложным?" },
                { who: "B", en: "Probably understanding fast speech and writing formal letters. I have been practising listening every day since summer, and it has become much easier.", ru: "Наверное, понимать быструю речь и писать официальные письма. С лета я практикую аудирование каждый день, и это стало намного легче." },
                { who: "A", en: "What is your goal for next year?", ru: "Какова ваша цель на следующий год?" },
                { who: "B", en: "My goal is fluency: I want to communicate with clients without an interpreter. I have decided to read one article about fashion or textiles a week and to watch one video in English every day. Consistency is more important than talent.", ru: "Моя цель — беглость: я хочу общаться с клиентами без переводчика. Я решила читать одну статью о моде или текстиле в неделю и смотреть одно видео на английском каждый день. Регулярность важнее таланта." },
                { who: "A", en: "Excellent plan. Good luck with the final exam!", ru: "Отличный план. Удачи на финальном экзамене!" }
              ],
              note: "Итоги года: have learned, have become, have already presented, used to be afraid, have been practising, my goal is fluency, consistency."
            },
            {
              title: "Рассказ о годе обучения",
              scene: "Финальное задание: короткий рассказ о том, как изменилась ваша работа за год. Прочитайте его вслух.",
              lines: [
                { who: "A", en: "A year ago, I knew words like «fabric» and «stitch», but I could not speak with a foreign supplier on the phone.", ru: "Год назад я знала слова вроде «fabric» и «stitch», но не могла говорить с иностранным поставщиком по телефону." },
                { who: "A", en: "Since then, I have studied every day and built a vocabulary of more than six hundred professional terms: from «colour fastness» to «capacity reservation».", ru: "С тех пор я занималась каждый день и накопила словарный запас более чем из шестисот профессиональных терминов: от «устойчивости окраски» до «резервирования мощностей»." },
                { who: "A", en: "This year I have written dozens of formal emails, presented my collection to buyers and negotiated prices with suppliers.", ru: "В этом году я написала десятки официальных писем, представила коллекцию байерам и вела переговоры о ценах с поставщиками." },
                { who: "A", en: "I have learned to describe defects politely, to say «I'm afraid» instead of «no» and to find a win-win solution even in a difficult conversation.", ru: "Я научилась вежливо описывать дефекты, говорить «I'm afraid» вместо «нет» и находить взаимовыгодное решение даже в трудном разговоре." },
                { who: "A", en: "Of course, I still make mistakes. But now I know that fluency is not about perfection — it is about communication and daily practice.", ru: "Конечно, я всё ещё делаю ошибки. Но теперь я знаю: беглость — это не про совершенство, а про общение и ежедневную практику." },
                { who: "B", en: "Wonderful. Your English has really become a working tool. Good luck with the final exam!", ru: "Замечательно. Ваш английский действительно стал рабочим инструментом. Удачи на финальном экзамене!" }
              ],
              note: "Рассказ построен на временах года: could not (прошлое) → have studied, have built, have written, have presented, have negotiated, have learned (Present Perfect) → is (Present Simple)."
            }
          ],
          listening: [
            {
              id: "wife-m12-w4-l1",
              title: "Итоги года",
              note: "Слушайте и запишите, чему научилась автор за год и какова её цель.",
              script: [
                { en: "A year ago, I could not speak with a foreign supplier on the phone, but since then I have studied every day and built a vocabulary of more than six hundred professional terms.", ru: "Год назад я не могла говорить с иностранным поставщиком по телефону, но с тех пор занималась каждый день и накопила словарный запас более чем из шестисот профессиональных терминов." },
                { en: "This year I have written dozens of formal emails and presented my collection to buyers.", ru: "В этом году я написала десятки официальных писем и представила коллекцию байерам." },
                { en: "I used to be afraid of phone calls, but now I see English as a working tool.", ru: "Раньше я боялась телефонных звонков, а теперь вижу в английском рабочий инструмент." },
                { en: "My goal is fluency: I have decided to read one article a week and to watch one video in English every day.", ru: "Моя цель — беглость: я решила читать одну статью в неделю и смотреть одно видео на английском каждый день." }
              ],
              qs: [
                { q: "How many professional terms has the author learned?", options: ["About 60", "More than 600", "More than 6,000"], a: 1, explain: "more than six hundred professional terms." },
                { q: "What is the author's goal?", options: ["To move abroad", "To become fluent", "To open a factory"], a: 1, explain: "My goal is fluency." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I ___ confident since I started speaking English with suppliers.", options: ["have become", "become", "becoming"], a: 0, tag: "Времена", explain: "since → Present Perfect: have become." },
            { type: "gap", q: "___ is the key to learning a language. (Регулярность)", a: "consistency", tag: "Лексика", explain: "consistency — последовательность, регулярность." },
            { type: "choice", q: "I have been practising listening ___ summer.", options: ["since", "for", "ago"], a: 0, tag: "Времена", explain: "since summer." },
            { type: "gap", q: "By Friday, we ___ (to pack) the order. (Future Perfect)", a: "will have packed", tag: "Времена", explain: "will have packed." },
            { type: "choice", q: "I used to ___ afraid of phone calls.", options: ["be", "being", "been"], a: 0, tag: "Конструкции", explain: "used to be — раньше был(а)." },
            { type: "gap", q: "English opens new professional ___ . (возможности)", a: "opportunities", accept: ["opportunity"], tag: "Лексика", explain: "opportunities — возможности." },
            { type: "translate", q: "Я горжусь тем, чего достигла в этом году.", a: "I'm proud of what I have achieved this year.", accept: ["i'm proud of what i have achieved this year", "i am proud of what i have achieved this year", "i'm proud of what i've achieved this year"], tag: "Перевод", explain: "be proud of — гордиться." },
            { type: "choice", q: "Take time to ___ on what you have learned.", options: ["reflect", "return", "react"], a: 0, tag: "Лексика", explain: "reflect on — поразмыслить о." }
          ]
        }
      ],
      exam: {
        title: "Финальный экзамен года",
        note: "20 заданий по всем темам года, 35 минут. Проходной балл — 70%. Ошибки попадут в «Повторение» — используйте их как финальный список тем для повторения.",
        items: [
          { type: "choice", q: "She ___ beautiful dresses for our atelier.", options: ["sew", "sews", "sewing"], a: 1, tag: "Present Simple", explain: "She → sews." },
          { type: "choice", q: "Silk ___ by silkworms.", options: ["produce", "is produced", "produces"], a: 1, tag: "Пассив", explain: "Present Simple Passive: is produced." },
          { type: "choice", q: "This fabric is ___ thin for a winter coat.", options: ["enough", "too", "very"], a: 1, tag: "too/enough", explain: "too thin — слишком тонкая." },
          { type: "choice", q: "The rolls ___ contaminated during packing.", options: ["were", "was", "are"], a: 0, tag: "Пассив", explain: "Past Simple Passive: rolls → were contaminated." },
          { type: "gap", q: "We ___ (already / to ship) the order. (Present Perfect)", a: "have already shipped", tag: "Времена", explain: "have already shipped." },
          { type: "gap", q: "We ___ (to assemble) the bodice tomorrow. (Present Continuous for future)", a: "are assembling", tag: "Времена", explain: "Договорённость на завтра → are assembling." },
          { type: "choice", q: "When the fabric ___ , we will start cutting.", options: ["arrives", "will arrive", "arrive"], a: 0, tag: "Придаточные времени", explain: "После when — Present Simple." },
          { type: "choice", q: "You ___ use bleach on silk: it will damage the fibres.", options: ["mustn't", "don't have to", "should"], a: 0, tag: "Модальные", explain: "Запрет → mustn't." },
          { type: "choice", q: "If the fabric ___ the specification, it will pass the inspection.", options: ["meets", "will meet", "meet"], a: 0, tag: "Условные", explain: "После if — Present Simple: meets." },
          { type: "gap", q: "If you ___ (to order) three hundred pieces, we would offer a discount. (Second Conditional)", a: "ordered", tag: "Условные", explain: "If + Past Simple, would + глагол." },
          { type: "choice", q: "This is the client ___ ordered a wedding dress.", options: ["which", "who", "where"], a: 1, tag: "Relative clauses", explain: "О людях → who." },
          { type: "choice", q: "The inspector said that the defect rate ___ two percent.", options: ["was", "is", "will be"], a: 0, tag: "Косвенная речь", explain: "is → was в косвенной речи." },
          { type: "gap", q: "By Monday, we ___ (to set up) the booth. (Future Perfect)", a: "will have set up", tag: "Future Perfect", explain: "will have set up." },
          { type: "choice", q: "___ afraid we can't go lower than that.", options: ["I'm", "I", "Me"], a: 0, tag: "Hedging", explain: "I'm afraid — вежливый отказ." },
          { type: "gap", q: "The cutting stage is our main ___ . (узкое место)", a: "bottleneck", tag: "Лексика", explain: "bottleneck." },
          { type: "gap", q: "There is a shade ___ between the rolls. (разнооттеночность)", a: "variation", tag: "Лексика", explain: "shade variation." },
          { type: "translate", q: "Срезы обрабатываются оверлоком.", a: "The raw edges are finished with an overlock.", accept: ["the raw edges are finished with an overlock", "the raw edges are finished with an overlock stitch"], tag: "Перевод", explain: "are finished with — обрабатываются чем-то." },
          { type: "translate", q: "Пожалуйста, пришлите повестку заранее.", a: "Please send the agenda in advance.", accept: ["please send the agenda in advance", "please send the agenda beforehand"], tag: "Перевод", explain: "in advance — заранее." },
          { type: "translate", q: "Не могли бы вы прислать нам карточку образцов?", a: "Could you please send us a sample card?", accept: ["could you please send us a sample card", "could you send us a sample card", "could you please send us your sample card"], tag: "Перевод", explain: "sample card — карточка образцов." },
          { type: "translate", q: "К понедельнику мы смонтируем стенд.", a: "By Monday, we will have set up the booth.", accept: ["by monday we will have set up the booth", "we will have set up the booth by monday", "by monday we will have set up our booth", "we'll have set up the booth by monday"], tag: "Перевод", explain: "by Monday + Future Perfect." }
        ]
      },
      tips: [
        "Пройдите финальный экзамен без подсказок и постарайтесь набрать не меньше 85% — это ваш реальный уровень готовности.",
        "После экзамена вернитесь в «Повторение»: ошибки финального экзамена — это ваш личный список тем на следующий год.",
        "Не останавливайтесь: 15–20 минут английского в день (подкаст о моде, статья о тканях, письмо поставщику) сохранят и приумножат результат года."
      ]
    }
  ],
  roadmap: []
};

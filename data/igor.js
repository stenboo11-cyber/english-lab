/* Курс 1 — Игорь. Электрика, собеседования, технические продажи, переговоры, переписка. */
window.COURSES = window.COURSES || {};

COURSES.igor = {
  id: "igor",
  name: "Игорь",
  greetName: "Игорь",
  emoji: "⚡",
  tagline: "Электрика · технические продажи · переговоры",
  goals: [
    "Бытовое общение",
    "Собеседования и общение с работодателями",
    "Электротехническая терминология",
    "Технические продажи и переговоры",
    "Деловая переписка"
  ],
  months: [
    {
      id: "m1",
      num: 1,
      title: "Месяц 1. Рабочий день и первое впечатление",
      subtitle: "База общения, рассказ о себе, электрика и первые продажи",
      goal: "К концу месяца вы умеете рассказать о своей работе и опыте, описать простую электрическую цепь и объяснить клиенту пользу товара простыми фразами.",
      weeks: [
        {
          id: "m1w1",
          num: 1,
          title: "Неделя 1. Small talk и рабочий день",
          focus: "Present Simple, наречия частоты, 14 рабочих слов",
          plan: [
            { d: "Пн", t: "Словарь недели: 14 слов + произношение", m: 20 },
            { d: "Вт", t: "Грамматика: Present Simple + мини-тренажёр", m: 20 },
            { d: "Ср", t: "Диалог 1 «Утро на объекте» + роль", m: 20 },
            { d: "Чт", t: "Аудирование + диалог 2 (small talk)", m: 20 },
            { d: "Пт", t: "Проверка недели (8 заданий)", m: 15 },
            { d: "Сб", t: "Повторение слов из очереди", m: 10 },
            { d: "Вс", t: "Отдых: 15 минут сериала с субтитрами", m: 15 }
          ],
          vocab: [
            { en: "commute", ipa: "/kəˈmjuːt/", ru: "добираться до работы", ex: "I commute to the office by metro.", exRu: "Я добираюсь до офиса на метро.", tag: "работа" },
            { en: "shift", ipa: "/ʃɪft/", ru: "смена", ex: "My shift starts at eight.", exRu: "Моя смена начинается в восемь.", tag: "работа" },
            { en: "colleague", ipa: "/ˈkɒliːɡ/", ru: "коллега", ex: "My colleagues are very helpful.", exRu: "Мои коллеги очень помогают.", tag: "работа" },
            { en: "schedule", ipa: "/ˈʃedjuːl/", ru: "график, расписание", ex: "My schedule is full today.", exRu: "У меня сегодня плотный график.", tag: "работа" },
            { en: "deadline", ipa: "/ˈdedlaɪn/", ru: "крайний срок", ex: "The deadline is Friday.", exRu: "Крайний срок — пятница.", tag: "работа" },
            { en: "site", ipa: "/saɪt/", ru: "объект, площадка", ex: "I am on site until noon.", exRu: "Я на объекте до полудня.", tag: "работа" },
            { en: "tool", ipa: "/tuːl/", ru: "инструмент", ex: "Can you pass me that tool?", exRu: "Передашь мне тот инструмент?", tag: "инструменты" },
            { en: "wiring", ipa: "/ˈwaɪərɪŋ/", ru: "проводка", ex: "The wiring needs checking.", exRu: "Проводку нужно проверить.", tag: "электрика" },
            { en: "switch", ipa: "/swɪtʃ/", ru: "выключатель; переключать", ex: "Turn off the main switch.", exRu: "Выключи главный рубильник.", tag: "электрика" },
            { en: "overtime", ipa: "/ˈəʊvətaɪm/", ru: "сверхурочные", ex: "I worked two hours of overtime.", exRu: "Я отработал два часа сверхурочно.", tag: "работа" },
            { en: "break", ipa: "/breɪk/", ru: "перерыв", ex: "Let's take a short break.", exRu: "Давай сделаем короткий перерыв.", tag: "работа" },
            { en: "busy", ipa: "/ˈbɪzi/", ru: "занятой", ex: "Sorry, I'm busy right now.", exRu: "Извини, я сейчас занят.", tag: "работа" },
            { en: "safety", ipa: "/ˈseɪfti/", ru: "безопасность", ex: "Safety comes first.", exRu: "Безопасность прежде всего.", tag: "электрика" },
            { en: "report", ipa: "/rɪˈpɔːt/", ru: "отчёт; сообщать", ex: "I'll send you a short report.", exRu: "Я пришлю тебе короткий отчёт.", tag: "работа" }
          ],
          grammar: [
            {
              title: "Present Simple — факты и привычки",
              text: "Present Simple описывает то, что происходит регулярно или всегда.\n\n+ I work on site. / He works on site.\n− I don't work on Sundays. / She doesn't work on Sundays.\n? Do you work overtime? / Does he check the wiring?\n\nВажно: в 3-м лице (he / she / it) к глаголу добавляется -s: work → works, check → checks, finish → finishes.",
              table: {
                head: ["", "Утверждение", "Отрицание", "Вопрос"],
                rows: [
                  ["I / you / we / they", "work", "don't work", "Do ... work?"],
                  ["he / she / it", "works", "doesn't work", "Does ... work?"]
                ]
              },
              tip: "Маркеры Present Simple: every day, usually, always, often, sometimes, never."
            },
            {
              title: "Наречия частоты и их место в предложении",
              text: "always (всегда) → usually (обычно) → often (часто) → sometimes (иногда) → rarely (редко) → never (никогда).\n\nМесто: перед смысловым глаголом, но после to be.\nI usually start at eight. / He is always on time.",
              tip: "Скажите вслух три своих привычки: I usually ... / I never ... / I sometimes ..."
            }
          ],
          dialogues: [
            {
              title: "Утро на объекте",
              scene: "Вы пришли на объект, бригадир Марк проверяет готовность.",
              lines: [
                { who: "A", en: "Good morning. You're early today.", ru: "Доброе утро. Ты сегодня рано." },
                { who: "B", en: "Morning. I wanted to check the wiring before the shift starts.", ru: "Доброе утро. Я хотел проверить проводку до начала смены." },
                { who: "A", en: "Good idea. The main switch is off, right?", ru: "Хорошая идея. Главный рубильник выключен, верно?" },
                { who: "B", en: "Yes, I switched it off myself. Safety first.", ru: "Да, я сам его выключил. Безопасность прежде всего." },
                { who: "A", en: "Right. We have a deadline on Friday, so we need to finish the panel today.", ru: "Верно. У нас срок в пятницу, поэтому панель нужно закончить сегодня." },
                { who: "B", en: "No problem. I'll finish the panel by noon and send you a short report.", ru: "Без проблем. Закончу панель к полудню и пришлю короткий отчёт." },
                { who: "A", en: "Perfect. Take a break at ten.", ru: "Отлично. Сделай перерыв в десять." },
                { who: "B", en: "Thanks. I'll be in the workshop if you need me.", ru: "Спасибо. Буду в мастерской, если понадоблюсь." }
              ],
              note: "Обратите внимание: I'll finish — это будущее время (сделаю), а не Present Simple."
            },
            {
              title: "Small talk в перерыве",
              scene: "Перерыв, разговор с коллегой Анной.",
              lines: [
                { who: "A", en: "How's your day going?", ru: "Как проходит день?" },
                { who: "B", en: "Busy, but not bad. I have two sites to check.", ru: "Занят, но неплохо. Мне нужно проверить два объекта." },
                { who: "A", en: "Same here. Do you work overtime this week?", ru: "У меня так же. Ты работаешь сверхурочно на этой неделе?" },
                { who: "B", en: "Only on Thursday. My shift usually ends at six.", ru: "Только в четверг. Моя смена обычно заканчивается в шесть." },
                { who: "A", en: "Nice. Any plans for the weekend?", ru: "Здорово. Есть планы на выходные?" },
                { who: "B", en: "I'll probably stay home and watch a series in English.", ru: "Наверное, останусь дома и посмотрю сериал на английском." },
                { who: "A", en: "Good idea. I do the same — it really helps.", ru: "Хорошая идея. Я делаю так же — очень помогает." },
                { who: "B", en: "Let's see if it works.", ru: "Посмотрим, сработает ли." }
              ],
              note: "How's your day going? — универсальный вопрос для начала small talk."
            }
          ],
          listening: [
            {
              id: "igor-m1-w1-l1",
              title: "Голосовое сообщение от бригадира",
              note: "Слушайте 1–2 раза, затем ответьте на вопросы.",
              script: [
                { en: "Hi, it's Mark. The client changed the schedule.", ru: "Привет, это Марк. Клиент изменил график." },
                { en: "We start at seven tomorrow, not at eight.", ru: "Завтра мы начинаем в семь, а не в восемь." },
                { en: "Please bring the tester and the safety gloves.", ru: "Пожалуйста, возьми тестер и защитные перчатки." },
                { en: "Call me if you can't make it.", ru: "Позвони, если не сможешь прийти." }
              ],
              qs: [
                { q: "What time do they start tomorrow?", options: ["At six", "At seven", "At eight"], a: 1, explain: "We start at seven tomorrow, not at eight." },
                { q: "What should he bring?", options: ["The tester and safety gloves", "The wiring and tools", "The report and a tester"], a: 0, explain: "Please bring the tester and the safety gloves." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "My shift ___ at eight.", options: ["start", "starts", "starting"], a: 1, tag: "Present Simple", explain: "My shift — 3-е лицо ед. ч. → starts." },
            { type: "gap", q: "I ___ (to commute) by metro every day.", a: "commute", tag: "Present Simple", explain: "I + глагол без -s." },
            { type: "choice", q: "___ you work overtime?", options: ["Do", "Does", "Are"], a: 0, tag: "Вопросы", explain: "С you используем Do." },
            { type: "gap", q: "She ___ (not / to be) on site today.", a: "isn't", accept: ["is not"], tag: "to be", explain: "She is not / isn't." },
            { type: "choice", q: "The deadline ___ Friday.", options: ["is", "are", "be"], a: 0, tag: "to be", explain: "The deadline — единственное число → is." },
            { type: "gap", q: "He always ___ (to check) the wiring first.", a: "checks", tag: "Present Simple", explain: "always + he → checks." },
            { type: "choice", q: "We need to finish the panel ___ Friday.", options: ["until", "by", "for"], a: 1, tag: "Предлоги", explain: "by Friday — к пятнице (срок)." },
            { type: "translate", q: "Я обычно заканчиваю смену в шесть.", a: "I usually finish my shift at six.", accept: ["i usually finish my shift at 6", "i usually end my shift at six"], tag: "Перевод", explain: "usually ставим перед глаголом." }
          ]
        },
        {
          id: "m1w2",
          num: 2,
          title: "Неделя 2. Собеседование: рассказ о себе",
          focus: "Past Simple, структура «Tell me about yourself», 14 слов об опыте",
          plan: [
            { d: "Пн", t: "Словарь: опыт, навыки, обязанности", m: 20 },
            { d: "Вт", t: "Грамматика: Past Simple (правильные и неправильные глаголы)", m: 20 },
            { d: "Ср", t: "Диалог 1 «Tell me about yourself» + запись себя", m: 25 },
            { d: "Чт", t: "Аудирование: звонок рекрутера", m: 15 },
            { d: "Пт", t: "Диалог 2 «Опыт и обязанности» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "apply", ipa: "/əˈplaɪ/", ru: "подавать заявку", ex: "I applied for a new job.", exRu: "Я подал заявку на новую работу.", tag: "собеседование" },
            { en: "resume", ipa: "/ˈrezjumeɪ/", ru: "резюме (амер.)", ex: "Please send your resume.", exRu: "Пожалуйста, пришлите резюме.", tag: "собеседование" },
            { en: "interview", ipa: "/ˈɪntəvjuː/", ru: "собеседование", ex: "The interview is on Monday.", exRu: "Собеседование в понедельник.", tag: "собеседование" },
            { en: "experience", ipa: "/ɪkˈspɪəriəns/", ru: "опыт", ex: "I have ten years of experience.", exRu: "У меня десять лет опыта.", tag: "собеседование" },
            { en: "skill", ipa: "/skɪl/", ru: "навык", ex: "My main skill is troubleshooting.", exRu: "Мой главный навык — поиск неисправностей.", tag: "собеседование" },
            { en: "responsibility", ipa: "/rɪˌspɒnsəˈbɪləti/", ru: "обязанность", ex: "My responsibilities include testing.", exRu: "В мои обязанности входит тестирование.", tag: "собеседование" },
            { en: "achieve", ipa: "/əˈtʃiːv/", ru: "достигать", ex: "We achieved the target last year.", exRu: "В прошлом году мы достигли цели.", tag: "собеседование" },
            { en: "improve", ipa: "/ɪmˈpruːv/", ru: "улучшать", ex: "I improved the maintenance process.", exRu: "Я улучшил процесс обслуживания.", tag: "собеседование" },
            { en: "solve", ipa: "/sɒlv/", ru: "решать", ex: "I solved a complex problem.", exRu: "Я решил сложную задачу.", tag: "собеседование" },
            { en: "challenge", ipa: "/ˈtʃælɪndʒ/", ru: "вызов, сложная задача", ex: "It was a real challenge.", exRu: "Это была настоящая сложная задача.", tag: "собеседование" },
            { en: "hire", ipa: "/ˈhaɪə/", ru: "нанимать", ex: "They hired two engineers.", exRu: "Они наняли двух инженеров.", tag: "собеседование" },
            { en: "salary", ipa: "/ˈsæləri/", ru: "зарплата", ex: "The salary is negotiable.", exRu: "Зарплата обсуждаема.", tag: "собеседование" },
            { en: "requirement", ipa: "/rɪˈkwaɪəmənt/", ru: "требование", ex: "This is a key requirement.", exRu: "Это ключевое требование.", tag: "собеседование" },
            { en: "team", ipa: "/tiːm/", ru: "команда", ex: "I worked in a team of five.", exRu: "Я работал в команде из пяти человек.", tag: "собеседование" }
          ],
          grammar: [
            {
              title: "Past Simple — что было",
              text: "Правильные глаголы: work → worked, check → checked.\nНеправильные: go → went, do → did, have → had, make → made, come → came, see → saw, get → got, think → thought.\n\n+ I worked on site last year.\n− I didn't work on site.\n? Did you work on site?",
              table: {
                head: ["", "Утверждение", "Отрицание", "Вопрос"],
                rows: [
                  ["work", "worked", "didn't work", "Did you work?"],
                  ["go", "went", "didn't go", "Did you go?"]
                ]
              },
              tip: "После didn't глагол всегда в начальной форме: didn't go, а не didn't went."
            },
            {
              title: "Структура ответа «Tell me about yourself»",
              text: "1. Кто я: I'm an electrical engineer with ten years of experience.\n2. Что я делаю: I install and maintain electrical systems.\n3. Достижение: Last year I reduced downtime by 20 percent.\n4. Почему я здесь: I'm looking for a role with more responsibility.\n\nДержите ответ 60–90 секунд.",
              tip: "Не пересказывайте резюме. Дайте 3 факта и одно достижение с цифрой."
            }
          ],
          dialogues: [
            {
              title: "Tell me about yourself",
              scene: "Собеседование в инжиниринговой компании.",
              lines: [
                { who: "A", en: "Thanks for coming. Tell me about yourself.", ru: "Спасибо, что пришли. Расскажите о себе." },
                { who: "B", en: "I'm an electrical engineer with ten years of experience in industrial maintenance.", ru: "Я инженер-электрик с десятью годами опыта в промышленном обслуживании." },
                { who: "A", en: "What do you do in your current role?", ru: "Чем вы занимаетесь на текущей должности?" },
                { who: "B", en: "I install and maintain electrical systems and I train new technicians.", ru: "Я устанавливаю и обслуживаю электрические системы и обучаю новых техников." },
                { who: "A", en: "What was your biggest achievement?", ru: "Какое ваше самое большое достижение?" },
                { who: "B", en: "Last year I reduced equipment downtime by twenty percent.", ru: "В прошлом году я сократил простой оборудования на двадцать процентов." },
                { who: "A", en: "And why do you want this job?", ru: "И почему вы хотите эту работу?" },
                { who: "B", en: "I'm looking for a role with more responsibility and international projects.", ru: "Я ищу должность с большей ответственностью и международными проектами." }
              ],
              note: "Говорите в Past Simple о прошлом и в Present Simple о текущей работе."
            },
            {
              title: "Опыт и обязанности",
              scene: "Технический руководитель задаёт уточняющие вопросы.",
              lines: [
                { who: "A", en: "What were your main responsibilities?", ru: "Каковы были ваши основные обязанности?" },
                { who: "B", en: "I was responsible for testing, wiring and safety checks.", ru: "Я отвечал за тестирование, проводку и проверки безопасности." },
                { who: "A", en: "Did you work with high-voltage equipment?", ru: "Вы работали с высоковольтным оборудованием?" },
                { who: "B", en: "Yes, I did. I followed a strict lockout procedure.", ru: "Да. Я соблюдал строгую процедуру блокировки." },
                { who: "A", en: "What tools did you use?", ru: "Какими инструментами вы пользовались?" },
                { who: "B", en: "Mostly a multimeter, a clamp meter and a thermal camera.", ru: "В основном мультиметром, токоизмерительными клещами и тепловизором." },
                { who: "A", en: "Great. Do you have any questions for me?", ru: "Отлично. У вас есть вопросы ко мне?" },
                { who: "B", en: "Yes. What does a typical project look like?", ru: "Да. Как выглядит типичный проект?" }
              ],
              note: "Короткий ответ + деталь = звучит профессионально. Не отвечайте одним словом."
            }
          ],
          listening: [
            {
              id: "igor-m1-w2-l1",
              title: "Звонок рекрутера",
              note: "Слушайте и запишите дату и время.",
              script: [
                { en: "Hello, this is Sarah from Nord Electric.", ru: "Здравствуйте, это Сара из Nord Electric." },
                { en: "We would like to invite you to an interview on Tuesday at ten thirty.", ru: "Мы хотели бы пригласить вас на собеседование во вторник в десять тридцать." },
                { en: "The interview will take about forty minutes and will be online.", ru: "Собеседование займёт около сорока минут и пройдёт онлайн." },
                { en: "Please send your resume and a short cover letter before Monday.", ru: "Пожалуйста, пришлите резюме и короткое сопроводительное письмо до понедельника." }
              ],
              qs: [
                { q: "When is the interview?", options: ["Monday at 10:30", "Tuesday at 10:30", "Tuesday at 11:30"], a: 1, explain: "Tuesday at ten thirty." },
                { q: "What should he send?", options: ["A resume and a cover letter", "A report and a resume", "Only a cover letter"], a: 0, explain: "Send your resume and a short cover letter." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I ___ for this job last week.", options: ["apply", "applied", "applying"], a: 1, tag: "Past Simple", explain: "last week → Past Simple: applied." },
            { type: "gap", q: "He ___ (to go) to the interview yesterday.", a: "went", tag: "Past Simple", explain: "go → went." },
            { type: "choice", q: "I didn't ___ the report.", options: ["sent", "send", "sending"], a: 1, tag: "Past Simple", explain: "После didn't — начальная форма." },
            { type: "gap", q: "They ___ (to hire) two engineers last month.", a: "hired", tag: "Past Simple", explain: "hire → hired." },
            { type: "choice", q: "___ you work with high-voltage equipment?", options: ["Did", "Do", "Were"], a: 0, tag: "Вопросы", explain: "Прошлое → Did." },
            { type: "gap", q: "I have ten years of ___ .", a: "experience", tag: "Лексика", explain: "years of experience." },
            { type: "translate", q: "В прошлом году я сократил простой на двадцать процентов.", a: "Last year I reduced downtime by twenty percent.", accept: ["last year i reduced downtime by 20 percent", "last year i cut downtime by twenty percent"], tag: "Перевод", explain: "reduce by — сократить на." },
            { type: "choice", q: "What was your biggest ___?", options: ["achieve", "achievement", "achieved"], a: 1, tag: "Лексика", explain: "biggest + существительное → achievement." }
          ]
        },
        {
          id: "m1w3",
          num: 3,
          title: "Неделя 3. Электрика: цепь, приборы, измерения",
          focus: "Wh-вопросы, there is/are, 14 технических терминов",
          plan: [
            { d: "Пн", t: "Словарь: напряжение, ток, сопротивление", m: 20 },
            { d: "Вт", t: "Грамматика: Wh-вопросы + there is/are", m: 20 },
            { d: "Ср", t: "Диалог 1 «Проверка цепи»", m: 20 },
            { d: "Чт", t: "Аудирование: инструктаж по безопасности", m: 15 },
            { d: "Пт", t: "Диалог 2 «Объясняем неисправность» + тест", m: 25 },
            { d: "Сб", t: "Повторение + произношение терминов", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "voltage", ipa: "/ˈvəʊltɪdʒ/", ru: "напряжение", ex: "The voltage is 230 volts.", exRu: "Напряжение 230 вольт.", tag: "электрика" },
            { en: "current", ipa: "/ˈkʌrənt/", ru: "ток", ex: "The current is too high.", exRu: "Ток слишком высокий.", tag: "электрика" },
            { en: "resistance", ipa: "/rɪˈzɪstəns/", ru: "сопротивление", ex: "Check the resistance with a multimeter.", exRu: "Проверьте сопротивление мультиметром.", tag: "электрика" },
            { en: "circuit", ipa: "/ˈsɜːkɪt/", ru: "цепь", ex: "The circuit is open.", exRu: "Цепь разомкнута.", tag: "электрика" },
            { en: "conductor", ipa: "/kənˈdʌktə/", ru: "проводник", ex: "Copper is a good conductor.", exRu: "Медь — хороший проводник.", tag: "электрика" },
            { en: "insulator", ipa: "/ˈɪnsjuleɪtə/", ru: "изолятор", ex: "Rubber is an insulator.", exRu: "Резина — изолятор.", tag: "электрика" },
            { en: "fuse", ipa: "/fjuːz/", ru: "предохранитель", ex: "The fuse has blown.", exRu: "Предохранитель сгорел.", tag: "электрика" },
            { en: "breaker", ipa: "/ˈbreɪkə/", ru: "автоматический выключатель", ex: "Reset the breaker.", exRu: "Сбросьте автомат.", tag: "электрика" },
            { en: "ground", ipa: "/ɡraʊnd/", ru: "заземление", ex: "The ground wire is loose.", exRu: "Провод заземления ослаблен.", tag: "электрика" },
            { en: "cable", ipa: "/ˈkeɪbl/", ru: "кабель", ex: "Use a three-core cable.", exRu: "Используйте трёхжильный кабель.", tag: "электрика" },
            { en: "socket", ipa: "/ˈsɒkɪt/", ru: "розетка", ex: "The socket has no power.", exRu: "В розетке нет питания.", tag: "электрика" },
            { en: "panel", ipa: "/ˈpænl/", ru: "щит, панель", ex: "The panel is in the basement.", exRu: "Щит в подвале.", tag: "электрика" },
            { en: "multimeter", ipa: "/ˈmʌltimiːtə/", ru: "мультиметр", ex: "Set the multimeter to volts.", exRu: "Поставьте мультиметр на вольты.", tag: "инструменты" },
            { en: "load", ipa: "/ləʊd/", ru: "нагрузка", ex: "The load is too high for this cable.", exRu: "Нагрузка слишком велика для этого кабеля.", tag: "электрика" }
          ],
          grammar: [
            {
              title: "Wh-вопросы",
              text: "What — что? Where — где? When — когда? Why — почему? Who — кто? How — как? How much / How many — сколько?\n\nСхема: Wh-слово + do/does/did + подлежащее + глагол.\nWhat does this device do?\nWhere did you install the panel?\nHow many circuits are there?",
              tip: "Вопрос к подлежащему обходится без do: Who checked the wiring?"
            },
            {
              title: "There is / There are",
              text: "There is + единственное число: There is a fuse in the box.\nThere are + множественное: There are three cables.\nОтрицание: There isn't / There aren't.\nВопрос: Is there a tester? Are there any spare parts?",
              tip: "any — в вопросах и отрицаниях, some — в утверждениях."
            }
          ],
          dialogues: [
            {
              title: "Проверка цепи",
              scene: "Вы и инженер Сергей ищете неисправность.",
              lines: [
                { who: "A", en: "The socket has no power. Can you check the circuit?", ru: "В розетке нет питания. Можешь проверить цепь?" },
                { who: "B", en: "Sure. Is the breaker on?", ru: "Конечно. Автомат включён?" },
                { who: "A", en: "Yes, I reset it ten minutes ago.", ru: "Да, я сбросил его десять минут назад." },
                { who: "B", en: "Then let's measure the voltage. Do you have a multimeter?", ru: "Тогда давайте измерим напряжение. У тебя есть мультиметр?" },
                { who: "A", en: "Here it is. What should I set it to?", ru: "Вот он. На что поставить?" },
                { who: "B", en: "Set it to AC volts. There's no voltage here.", ru: "Поставь на переменное напряжение. Здесь нет напряжения." },
                { who: "A", en: "So the problem is in the panel?", ru: "Значит, проблема в щите?" },
                { who: "B", en: "Looks like it. The ground wire is loose.", ru: "Похоже на то. Провод заземления ослаблен." }
              ],
              note: "Полезные фразы: Can you check...? Let's measure... Looks like..."
            },
            {
              title: "Объясняем неисправность клиенту",
              scene: "Клиент спрашивает, почему нет света.",
              lines: [
                { who: "A", en: "Why is there no light in the office?", ru: "Почему в офисе нет света?" },
                { who: "B", en: "The main breaker tripped because the load is too high.", ru: "Главный автомат сработал, потому что нагрузка слишком высокая." },
                { who: "A", en: "Is it dangerous?", ru: "Это опасно?" },
                { who: "B", en: "No, the protection worked correctly. But we need to check the wiring.", ru: "Нет, защита сработала правильно. Но нам нужно проверить проводку." },
                { who: "A", en: "How long will it take?", ru: "Сколько это займёт?" },
                { who: "B", en: "About two hours. I'll send you a report after that.", ru: "Около двух часов. После этого я пришлю вам отчёт." },
                { who: "A", en: "Okay, thanks. Please keep me updated.", ru: "Хорошо, спасибо. Держите меня в курсе." }
              ],
              note: "Структура объяснения: что случилось → почему → опасно ли → что дальше."
            }
          ],
          listening: [
            {
              id: "igor-m1-w3-l1",
              title: "Инструктаж по безопасности",
              note: "Слушайте и запомните три правила.",
              script: [
                { en: "Before you open the panel, switch off the main breaker.", ru: "Перед тем как открыть щит, выключите главный автомат." },
                { en: "Always test the circuit with a multimeter.", ru: "Всегда проверяйте цепь мультиметром." },
                { en: "Wear safety gloves and insulated boots.", ru: "Носите защитные перчатки и диэлектрические ботинки." },
                { en: "Never work alone on a live circuit.", ru: "Никогда не работайте один на цепи под напряжением." }
              ],
              qs: [
                { q: "What is the first step?", options: ["Open the panel", "Switch off the main breaker", "Test the voltage"], a: 1, explain: "Before you open the panel, switch off the main breaker." },
                { q: "What should you never do?", options: ["Work alone on a live circuit", "Use a multimeter", "Wear gloves"], a: 0, explain: "Never work alone on a live circuit." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ does this device do?", options: ["What", "Where", "Who"], a: 0, tag: "Wh-вопросы", explain: "What does this device do?" },
            { type: "choice", q: "___ there any spare fuses?", options: ["Is", "Are", "Do"], a: 1, tag: "there is/are", explain: "fuses — множественное → Are there." },
            { type: "gap", q: "The ___ is too high for this cable. (нагрузка)", a: "load", tag: "Лексика", explain: "load — нагрузка." },
            { type: "choice", q: "Check the ___ with a multimeter.", options: ["resistance", "resist", "resistant"], a: 0, tag: "Лексика", explain: "resistance — сопротивление." },
            { type: "gap", q: "There ___ a fuse in the box.", a: "is", tag: "there is/are", explain: "a fuse → единственное число → is." },
            { type: "choice", q: "The ground wire is ___ .", options: ["loose", "lose", "loss"], a: 0, tag: "Лексика", explain: "loose — ослабленный." },
            { type: "translate", q: "В розетке нет питания.", a: "The socket has no power.", accept: ["there is no power in the socket", "the socket has no power"], tag: "Перевод", explain: "have no power / there is no power." },
            { type: "choice", q: "How many circuits ___ there?", options: ["is", "are", "does"], a: 1, tag: "there is/are", explain: "circuits → are." }
          ]
        },
        {
          id: "m1w4",
          num: 4,
          title: "Неделя 4. Технические продажи: клиент и выгода",
          focus: "can / must / should, 14 слов о продажах, итоговая проверка месяца",
          plan: [
            { d: "Пн", t: "Словарь: характеристики и выгоды", m: 20 },
            { d: "Вт", t: "Грамматика: can / could / must / should", m: 20 },
            { d: "Ср", t: "Диалог 1 «Клиент спрашивает о товаре»", m: 20 },
            { d: "Чт", t: "Аудирование: звонок клиента", m: 15 },
            { d: "Пт", t: "Диалог 2 «Уточняем потребность» + тест недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Подготовка к экзамену месяца", m: 20 }
          ],
          vocab: [
            { en: "feature", ipa: "/ˈfiːtʃə/", ru: "характеристика", ex: "This model has a useful feature.", exRu: "У этой модели есть полезная функция.", tag: "продажи" },
            { en: "benefit", ipa: "/ˈbenɪfɪt/", ru: "выгода, преимущество", ex: "The main benefit is lower energy costs.", exRu: "Главная выгода — меньшие затраты на энергию.", tag: "продажи" },
            { en: "customer", ipa: "/ˈkʌstəmə/", ru: "клиент", ex: "The customer needs a solution.", exRu: "Клиенту нужно решение.", tag: "продажи" },
            { en: "solution", ipa: "/səˈluːʃn/", ru: "решение", ex: "We offer a complete solution.", exRu: "Мы предлагаем комплексное решение.", tag: "продажи" },
            { en: "quote", ipa: "/kwəʊt/", ru: "коммерческое предложение", ex: "I'll send you a quote today.", exRu: "Я пришлю вам предложение сегодня.", tag: "продажи" },
            { en: "discount", ipa: "/ˈdɪskaʊnt/", ru: "скидка", ex: "We can offer a five percent discount.", exRu: "Мы можем предложить скидку пять процентов.", tag: "продажи" },
            { en: "delivery", ipa: "/dɪˈlɪvəri/", ru: "доставка", ex: "Delivery takes three days.", exRu: "Доставка занимает три дня.", tag: "продажи" },
            { en: "stock", ipa: "/stɒk/", ru: "складской запас", ex: "The item is in stock.", exRu: "Товар есть на складе.", tag: "продажи" },
            { en: "warranty", ipa: "/ˈwɒrənti/", ru: "гарантия", ex: "The warranty covers two years.", exRu: "Гарантия действует два года.", tag: "продажи" },
            { en: "install", ipa: "/ɪnˈstɔːl/", ru: "устанавливать", ex: "We install the system in one day.", exRu: "Мы устанавливаем систему за один день.", tag: "продажи" },
            { en: "upgrade", ipa: "/ˈʌpɡreɪd/", ru: "модернизация", ex: "The upgrade saves energy.", exRu: "Модернизация экономит энергию.", tag: "продажи" },
            { en: "competitor", ipa: "/kəmˈpetɪtə/", ru: "конкурент", ex: "Our price is lower than our competitor's.", exRu: "Наша цена ниже, чем у конкурента.", tag: "продажи" },
            { en: "need", ipa: "/niːd/", ru: "потребность", ex: "What is your main need?", exRu: "Какая у вас главная потребность?", tag: "продажи" },
            { en: "support", ipa: "/səˈpɔːt/", ru: "поддержка", ex: "We provide technical support.", exRu: "Мы обеспечиваем техническую поддержку.", tag: "продажи" }
          ],
          grammar: [
            {
              title: "can / could / must / should",
              text: "can — можем (возможность): We can deliver on Friday.\ncould — вежливая просьба: Could you send the specs?\nmust — должны (обязательство): You must wear gloves.\nshould — следует (рекомендация): You should upgrade the panel.",
              table: {
                head: ["Модальный", "Значение", "Пример"],
                rows: [
                  ["can", "возможность", "We can install it tomorrow."],
                  ["could", "вежливая просьба", "Could you check it?"],
                  ["must", "обязанность", "You must switch it off."],
                  ["should", "рекомендация", "You should test it first."]
                ]
              },
              tip: "После модальных глаголов — инфинитив без to: must go, а не must to go."
            },
            {
              title: "Feature → Benefit: как говорить о выгоде",
              text: "Не перечисляйте характеристики — переводите их в выгоду.\n\nFeature: It has an automatic breaker.\nBenefit: That means you don't lose power in the whole building.\n\nШаблон: It has ... / That means ... / So you can ...",
              tip: "Формула продажи: характеристика + «that means» + выгода для клиента."
            }
          ],
          dialogues: [
            {
              title: "Клиент спрашивает о товаре",
              scene: "Звонок клиента по поводу щитового оборудования.",
              lines: [
                { who: "A", en: "Hello, I'd like to know more about your distribution panels.", ru: "Здравствуйте, я хотел бы узнать больше о ваших распределительных щитах." },
                { who: "B", en: "Of course. What kind of site do you have?", ru: "Конечно. Какой у вас объект?" },
                { who: "A", en: "A small factory. We need a reliable system and low maintenance.", ru: "Небольшой завод. Нам нужна надёжная система и низкие затраты на обслуживание." },
                { who: "B", en: "Then I'd recommend our modular panel. It has a modular design, so you can add circuits later.", ru: "Тогда я бы рекомендовал наш модульный щит. У него модульная конструкция, поэтому вы сможете добавить цепи позже." },
                { who: "A", en: "What about the price?", ru: "А что насчёт цены?" },
                { who: "B", en: "I can send you a quote today. It's in stock, so delivery takes three days.", ru: "Я могу прислать предложение сегодня. Товар на складе, доставка три дня." },
                { who: "A", en: "Good. Does the warranty cover installation?", ru: "Хорошо. Гарантия покрывает установку?" },
                { who: "B", en: "Yes, two years, including installation by our team.", ru: "Да, два года, включая установку нашей командой." }
              ],
              note: "Сначала вопрос о потребности, потом решение. Не начинайте с цены."
            },
            {
              title: "Уточняем потребность",
              scene: "Встреча с клиентом на объекте.",
              lines: [
                { who: "A", en: "What is your main problem at the moment?", ru: "Какая у вас сейчас главная проблема?" },
                { who: "B", en: "We lose power two or three times a month.", ru: "У нас пропадает электричество два-три раза в месяц." },
                { who: "A", en: "I see. What is your current load?", ru: "Понятно. Какая у вас текущая нагрузка?" },
                { who: "B", en: "About eighty kilowatts.", ru: "Около восьмидесяти киловатт." },
                { who: "A", en: "Then you should upgrade the main breaker. It's too small for this load.", ru: "Тогда вам следует заменить главный автомат. Он слишком мал для такой нагрузки." },
                { who: "B", en: "How much would that cost?", ru: "Сколько это будет стоить?" },
                { who: "A", en: "I'll prepare a quote by Thursday. Can we meet on Friday?", ru: "Я подготовлю предложение к четвергу. Можем встретиться в пятницу?" },
                { who: "B", en: "Friday works for me.", ru: "Пятница мне подходит." }
              ],
              note: "Собирайте цифры: нагрузка, потери, сроки. Цифры делают разговор деловым."
            }
          ],
          listening: [
            {
              id: "igor-m1-w4-l1",
              title: "Звонок клиента",
              note: "Слушайте и определите потребность клиента.",
              script: [
                { en: "Good afternoon. We're building a new workshop and we need a power distribution system.", ru: "Добрый день. Мы строим новую мастерскую, и нам нужна система распределения питания." },
                { en: "Our budget is about fifteen thousand euros.", ru: "Наш бюджет — около пятнадцати тысяч евро." },
                { en: "We need installation before the end of March.", ru: "Установка нужна до конца марта." },
                { en: "Could you send a quote and a technical description?", ru: "Не могли бы вы прислать предложение и техническое описание?" }
              ],
              qs: [
                { q: "What does the client need?", options: ["A power distribution system", "A new workshop building", "Maintenance support"], a: 0, explain: "We need a power distribution system." },
                { q: "When is the installation needed?", options: ["Before the end of March", "Before Friday", "In three days"], a: 0, explain: "Before the end of March." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "You ___ wear safety gloves on site.", options: ["should", "must", "could"], a: 1, tag: "Модальные", explain: "Обязательное правило → must." },
            { type: "gap", q: "___ you send me the quote? (вежливая просьба)", a: "could", accept: ["can", "would"], tag: "Модальные", explain: "Could you...? — вежливая просьба." },
            { type: "choice", q: "It has a modular design, ___ you can add circuits later.", options: ["so", "because", "but"], a: 0, tag: "Связки", explain: "so — поэтому." },
            { type: "gap", q: "The item is in ___ . (на складе)", a: "stock", tag: "Лексика", explain: "in stock — в наличии." },
            { type: "choice", q: "The main ___ is lower energy costs.", options: ["benefit", "feature", "price"], a: 0, tag: "Лексика", explain: "benefit — выгода." },
            { type: "gap", q: "We can offer a five percent ___ . (скидка)", a: "discount", tag: "Лексика", explain: "discount — скидка." },
            { type: "translate", q: "Я пришлю вам предложение сегодня.", a: "I'll send you a quote today.", accept: ["i will send you a quote today", "i'll send you the quote today"], tag: "Перевод", explain: "send somebody something." },
            { type: "choice", q: "The warranty ___ two years.", options: ["covers", "cover", "covering"], a: 0, tag: "Present Simple", explain: "The warranty → covers." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 1",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в раздел «Повторение».",
        items: [
          { type: "choice", q: "My colleague ___ the wiring every morning.", options: ["check", "checks", "checking"], a: 1, tag: "Present Simple", explain: "3-е лицо ед. ч. → checks." },
          { type: "gap", q: "I ___ (to commute) by metro.", a: "commute", tag: "Present Simple", explain: "I + начальная форма." },
          { type: "choice", q: "___ she work on Saturdays?", options: ["Do", "Does", "Is"], a: 1, tag: "Вопросы", explain: "she → Does." },
          { type: "translate", q: "Она обычно приходит на объект в восемь.", a: "She usually comes to the site at eight.", accept: ["she usually arrives at the site at eight", "she usually comes to the site at 8"], tag: "Перевод", explain: "usually перед глаголом." },
          { type: "gap", q: "Last year I ___ (to install) twenty panels.", a: "installed", tag: "Past Simple", explain: "install → installed." },
          { type: "choice", q: "I didn't ___ the interview.", options: ["went to", "go to", "going to"], a: 1, tag: "Past Simple", explain: "didn't + начальная форма." },
          { type: "gap", q: "He ___ (to go) to the client yesterday.", a: "went", tag: "Past Simple", explain: "go → went." },
          { type: "choice", q: "What ___ this device do?", options: ["does", "do", "is"], a: 0, tag: "Wh-вопросы", explain: "this device → does." },
          { type: "choice", q: "___ there any spare cables?", options: ["Is", "Are", "Have"], a: 1, tag: "there is/are", explain: "cables → Are there." },
          { type: "gap", q: "The ___ is 230 volts. (напряжение)", a: "voltage", tag: "Лексика", explain: "voltage — напряжение." },
          { type: "choice", q: "You ___ switch off the main breaker before work.", options: ["must", "could", "might"], a: 0, tag: "Модальные", explain: "Правило безопасности → must." },
          { type: "gap", q: "We can offer a ten percent ___ . (скидка)", a: "discount", tag: "Лексика", explain: "discount." },
          { type: "choice", q: "This model is in ___ , so we can ship it today.", options: ["stock", "store", "storage"], a: 0, tag: "Лексика", explain: "in stock — в наличии." },
          { type: "translate", q: "Какая у вас главная потребность?", a: "What is your main need?", accept: ["what's your main need", "what is your main requirement"], tag: "Перевод", explain: "need — потребность." },
          { type: "choice", q: "It has a small size, ___ it fits any panel.", options: ["so", "because", "although"], a: 0, tag: "Связки", explain: "so — поэтому." }
        ]
      },
      tips: [
        "Говорите вслух даже когда читаете: язык запоминается через мышцы, а не только через глаза.",
        "Каждое новое слово сразу ставьте в своё предложение о работе — так оно закрепляется.",
        "На собеседовании используйте цифры: проценты, сроки, количество. Это звучит уверенно."
      ]
    },
    {
      id: "m2",
      num: 2,
      title: "Месяц 2. Переговоры, письма и работа с клиентом",
      subtitle: "Встречи, деловая переписка, неисправности, презентация характеристик",
      goal: "К концу месяца вы ведёте короткую встречу, пишете деловое письмо, объясняете клиенту техническую проблему и сравниваете оборудование.",
      weeks: [
        {
          id: "m2w1",
          num: 1,
          title: "Неделя 1. Встречи и переговоры",
          focus: "Future forms (will / going to), фразы для встреч",
          plan: [
            { d: "Пн", t: "Словарь: встреча, повестка, договорённость", m: 20 },
            { d: "Вт", t: "Грамматика: will / be going to", m: 20 },
            { d: "Ср", t: "Диалог 1 «Начало встречи» + роль", m: 20 },
            { d: "Чт", t: "Аудирование: перенос встречи", m: 15 },
            { d: "Пт", t: "Диалог 2 «Обсуждаем условия» + тест", m: 25 },
            { d: "Сб", t: "Повторение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "agenda", ipa: "/əˈdʒendə/", ru: "повестка дня", ex: "Let's follow the agenda.", exRu: "Давайте следовать повестке.", tag: "переговоры" },
            { en: "negotiate", ipa: "/nɪˈɡəʊʃieɪt/", ru: "вести переговоры", ex: "We need to negotiate the price.", exRu: "Нам нужно обсудить цену.", tag: "переговоры" },
            { en: "agreement", ipa: "/əˈɡriːmənt/", ru: "соглашение", ex: "We reached an agreement.", exRu: "Мы достигли соглашения.", tag: "переговоры" },
            { en: "terms", ipa: "/tɜːmz/", ru: "условия", ex: "The payment terms are standard.", exRu: "Условия оплаты стандартные.", tag: "переговоры" },
            { en: "proposal", ipa: "/prəˈpəʊzl/", ru: "предложение", ex: "Our proposal includes installation.", exRu: "Наше предложение включает установку.", tag: "переговоры" },
            { en: "confirm", ipa: "/kənˈfɜːm/", ru: "подтверждать", ex: "Please confirm the date.", exRu: "Пожалуйста, подтвердите дату.", tag: "переговоры" },
            { en: "postpone", ipa: "/pəˈspəʊn/", ru: "переносить", ex: "Can we postpone the meeting?", exRu: "Можем перенести встречу?", tag: "переговоры" },
            { en: "deadline", ipa: "/ˈdedlaɪn/", ru: "срок", ex: "We can't change the deadline.", exRu: "Мы не можем изменить срок.", tag: "переговоры" },
            { en: "budget", ipa: "/ˈbʌdʒɪt/", ru: "бюджет", ex: "The budget is limited.", exRu: "Бюджет ограничен.", tag: "переговоры" },
            { en: "compromise", ipa: "/ˈkɒmprəmaɪz/", ru: "компромисс", ex: "Let's find a compromise.", exRu: "Давайте найдём компромисс.", tag: "переговоры" },
            { en: "volume", ipa: "/ˈvɒljuːm/", ru: "объём", ex: "A bigger volume means a better price.", exRu: "Больший объём — лучшая цена.", tag: "переговоры" },
            { en: "lead time", ipa: "/ˈliːd taɪm/", ru: "срок поставки", ex: "The lead time is four weeks.", exRu: "Срок поставки — четыре недели.", tag: "переговоры" },
            { en: "approve", ipa: "/əˈpruːv/", ru: "утверждать", ex: "The manager approved the plan.", exRu: "Руководитель утвердил план.", tag: "переговоры" },
            { en: "summary", ipa: "/ˈsʌməri/", ru: "резюме, итог", ex: "Let me give a short summary.", exRu: "Позвольте подвести короткий итог.", tag: "переговоры" }
          ],
          grammar: [
            {
              title: "will и be going to",
              text: "will — решение сейчас, обещание, прогноз: I'll send the quote today.\nbe going to — заранее запланированное: We're going to install it on Monday.\n\nСокращения: I'll, we'll, they'll.",
              table: {
                head: ["Форма", "Когда", "Пример"],
                rows: [
                  ["will", "решение сейчас", "I'll call you back."],
                  ["going to", "план заранее", "We're going to start on Monday."]
                ]
              },
              tip: "Для договорённостей на встрече чаще звучит going to или Present Continuous: We're meeting on Friday."
            },
            {
              title: "Фразы для деловой встречи",
              text: "Начало: Thanks for joining. Let's get started.\nПовестка: We have three points today.\nУточнение: Could you clarify that?\nСогласие: That works for us.\nВозражение: I see your point, but...\nИтог: So, to sum up..."
            }
          ],
          dialogues: [
            {
              title: "Начало встречи",
              scene: "Вы ведёте встречу с поставщиком.",
              lines: [
                { who: "A", en: "Thanks for joining. Let's get started.", ru: "Спасибо, что пришли. Начнём." },
                { who: "B", en: "Sure. We have three points on the agenda.", ru: "Конечно. У нас три пункта в повестке." },
                { who: "A", en: "Right: price, delivery and installation.", ru: "Верно: цена, доставка и установка." },
                { who: "B", en: "Let's start with the price. Your proposal is a bit high for us.", ru: "Начнём с цены. Ваше предложение для нас немного высокое." },
                { who: "A", en: "I understand. What volume are we talking about?", ru: "Понимаю. О каком объёме речь?" },
                { who: "B", en: "Around two hundred units a year.", ru: "Около двухсот единиц в год." },
                { who: "A", en: "For that volume we can offer a better price.", ru: "Для такого объёма мы можем предложить лучшую цену." },
                { who: "B", en: "Good. Can you send an updated quote by Friday?", ru: "Хорошо. Можете прислать обновлённое предложение к пятнице?" }
              ],
              note: "I see your point, but... — мягкое возражение, звучит вежливо."
            },
            {
              title: "Обсуждаем условия",
              scene: "Торг по срокам и оплате.",
              lines: [
                { who: "A", en: "We need delivery before the end of March.", ru: "Нам нужна поставка до конца марта." },
                { who: "B", en: "The lead time is four weeks, so that's tight but possible.", ru: "Срок поставки — четыре недели, это плотно, но возможно." },
                { who: "A", en: "What about payment terms?", ru: "А условия оплаты?" },
                { who: "B", en: "Thirty percent in advance, seventy percent after delivery.", ru: "Тридцать процентов предоплата, семьдесят после поставки." },
                { who: "A", en: "Could we do twenty percent in advance?", ru: "Можем сделать двадцать процентов предоплаты?" },
                { who: "B", en: "I can't approve that today, but I'll check with my manager.", ru: "Я не могу утвердить это сегодня, но уточню у руководителя." },
                { who: "A", en: "That's fair. Let's sum up: you send the quote by Friday.", ru: "Справедливо. Итог: вы присылаете предложение к пятнице." },
                { who: "B", en: "Correct. I'll confirm everything in writing.", ru: "Верно. Я всё подтвержу письменно." }
              ],
              note: "I'll check with my manager — вежливый способ не сказать «нет» сразу."
            }
          ],
          listening: [
            {
              id: "igor-m2-w1-l1",
              title: "Перенос встречи",
              note: "Слушайте и запишите новое время.",
              script: [
                { en: "Hi, it's Peter. I'm afraid I have to postpone our meeting.", ru: "Привет, это Питер. Боюсь, мне придётся перенести нашу встречу." },
                { en: "Something urgent came up at the plant.", ru: "На заводе возникло срочное дело." },
                { en: "Can we meet on Wednesday at two instead of Tuesday?", ru: "Можем встретиться в среду в два вместо вторника?" },
                { en: "I'll send the agenda tonight.", ru: "Повестку пришлю сегодня вечером." }
              ],
              qs: [
                { q: "Why does Peter postpone the meeting?", options: ["He is on holiday", "Something urgent came up", "The agenda is not ready"], a: 1, explain: "Something urgent came up at the plant." },
                { q: "When does he suggest meeting?", options: ["Tuesday at two", "Wednesday at two", "Wednesday at ten"], a: 1, explain: "Wednesday at two." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I ___ send you the quote today.", options: ["will", "am", "do"], a: 0, tag: "Future", explain: "Обещание → will." },
            { type: "gap", q: "We ___ going to install it on Monday.", a: "are", tag: "Future", explain: "We are going to..." },
            { type: "choice", q: "Could you ___ that point?", options: ["clarify", "clear", "clarity"], a: 0, tag: "Встречи", explain: "clarify — уточнить." },
            { type: "gap", q: "Let's find a ___ . (компромисс)", a: "compromise", tag: "Лексика", explain: "compromise." },
            { type: "choice", q: "The ___ time is four weeks.", options: ["lead", "led", "leading"], a: 0, tag: "Лексика", explain: "lead time — срок поставки." },
            { type: "gap", q: "Please ___ the date by email. (подтвердите)", a: "confirm", tag: "Лексика", explain: "confirm." },
            { type: "translate", q: "Давайте подведём итог.", a: "Let's sum up.", accept: ["let us sum up", "let's summarize"], tag: "Перевод", explain: "sum up — подвести итог." },
            { type: "choice", q: "I see your point, ___ the price is still high.", options: ["but", "so", "because"], a: 0, tag: "Связки", explain: "but — но." }
          ]
        },
        {
          id: "m2w2",
          num: 2,
          title: "Неделя 2. Деловая переписка",
          focus: "Структура письма, вежливые просьбы, формальный стиль",
          plan: [
            { d: "Пн", t: "Словарь: письма и документы", m: 20 },
            { d: "Вт", t: "Грамматика: вежливые просьбы и формальный стиль", m: 20 },
            { d: "Ср", t: "Разбор письма + шаблон", m: 20 },
            { d: "Чт", t: "Аудирование: голосовое письмо", m: 15 },
            { d: "Пт", t: "Пишем своё письмо + тест", m: 30 },
            { d: "Сб", t: "Повторение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "attachment", ipa: "/əˈtætʃmənt/", ru: "вложение", ex: "Please find the attachment.", exRu: "Пожалуйста, смотрите вложение.", tag: "переписка" },
            { en: "enquiry", ipa: "/ɪnˈkwaɪəri/", ru: "запрос", ex: "Thank you for your enquiry.", exRu: "Спасибо за ваш запрос.", tag: "переписка" },
            { en: "regarding", ipa: "/rɪˈɡɑːdɪŋ/", ru: "касательно", ex: "I'm writing regarding your order.", exRu: "Пишу касательно вашего заказа.", tag: "переписка" },
            { en: "invoice", ipa: "/ˈɪnvɔɪs/", ru: "счёт-фактура", ex: "The invoice is attached.", exRu: "Счёт приложен.", tag: "переписка" },
            { en: "follow up", ipa: "/ˈfɒləʊ ʌp/", ru: "напомнить о себе", ex: "I'd like to follow up on my email.", exRu: "Хотел бы вернуться к своему письму.", tag: "переписка" },
            { en: "apologise", ipa: "/əˈpɒlədʒaɪz/", ru: "извиняться", ex: "I apologise for the delay.", exRu: "Извиняюсь за задержку.", tag: "переписка" },
            { en: "delay", ipa: "/dɪˈleɪ/", ru: "задержка", ex: "There is a small delay.", exRu: "Есть небольшая задержка.", tag: "переписка" },
            { en: "confirm", ipa: "/kənˈfɜːm/", ru: "подтвердить", ex: "Could you confirm receipt?", exRu: "Не могли бы вы подтвердить получение?", tag: "переписка" },
            { en: "available", ipa: "/əˈveɪləbl/", ru: "доступный", ex: "I'm available on Monday.", exRu: "Я свободен в понедельник.", tag: "переписка" },
            { en: "urgent", ipa: "/ˈɜːdʒənt/", ru: "срочный", ex: "This is urgent.", exRu: "Это срочно.", tag: "переписка" },
            { en: "detail", ipa: "/ˈdiːteɪl/", ru: "деталь, подробность", ex: "See the details below.", exRu: "Подробности ниже.", tag: "переписка" },
            { en: "request", ipa: "/rɪˈkwest/", ru: "просьба; запрашивать", ex: "We received your request.", exRu: "Мы получили вашу просьбу.", tag: "переписка" },
            { en: "deadline", ipa: "/ˈdedlaɪn/", ru: "срок", ex: "The deadline is next week.", exRu: "Срок — следующая неделя.", tag: "переписка" },
            { en: "regards", ipa: "/rɪˈɡɑːdz/", ru: "с уважением", ex: "Best regards, Igor.", exRu: "С уважением, Игорь.", tag: "переписка" }
          ],
          grammar: [
            {
              title: "Вежливые просьбы в письме",
              text: "Прямо: Send me the report. → Грубовато.\nВежливо: Could you send me the report?\nОчень формально: I would be grateful if you could send the report.\n\nДругие формулы: I'd like to... / Would it be possible to...? / Please find attached...",
              table: {
                head: ["Стиль", "Фраза"],
                rows: [
                  ["нейтральный", "Could you send...?"],
                  ["формальный", "I would be grateful if you could send..."],
                  ["очень короткий", "Please find attached..."]
                ]
              },
              tip: "В письме не используйте сокращения вроде I'm, don't — пишите I am, do not."
            },
            {
              title: "Структура делового письма",
              text: "1. Тема: ясная и короткая — Quote for panel P-200.\n2. Приветствие: Dear Mr Smith, / Dear Anna,\n3. Причина: I'm writing regarding...\n4. Суть: 1–3 коротких абзаца.\n5. Действие: Could you confirm by Friday?\n6. Подпись: Best regards, Igor.",
              tip: "Одно письмо — одна цель. Если целей две, лучше два письма."
            }
          ],
          dialogues: [
            {
              title: "Письмо поставщику (читаем вслух)",
              scene: "Готовое письмо — прочитайте его вслух дважды.",
              lines: [
                { who: "A", en: "Subject: Quote for distribution panel P-200", ru: "Тема: Предложение на распределительный щит P-200" },
                { who: "A", en: "Dear Mr Smith,", ru: "Уважаемый господин Смит," },
                { who: "A", en: "I am writing regarding our project in Kazan.", ru: "Пишу касательно нашего проекта в Казани." },
                { who: "A", en: "Could you send a quote for twenty panels, including delivery and installation?", ru: "Не могли бы вы прислать предложение на двадцать щитов, включая доставку и установку?" },
                { who: "A", en: "We need the equipment by the end of March.", ru: "Оборудование нужно нам до конца марта." },
                { who: "A", en: "Please find our technical requirements attached.", ru: "Технические требования приложены." },
                { who: "A", en: "I would be grateful if you could confirm receipt.", ru: "Буду признателен, если вы подтвердите получение." },
                { who: "A", en: "Best regards, Igor Petrov", ru: "С уважением, Игорь Петров" }
              ],
              note: "Прочитайте письмо вслух — так формулы запоминаются быстрее, чем при чтении глазами."
            },
            {
              title: "Ответ на задержку поставки",
              scene: "Поставщик задерживает отгрузку, вы отвечаете.",
              lines: [
                { who: "A", en: "Dear Igor, I apologise for the delay in delivery.", ru: "Уважаемый Игорь, извиняюсь за задержку поставки." },
                { who: "B", en: "Thank you for the update. Could you confirm the new date?", ru: "Спасибо за информацию. Не могли бы вы подтвердить новую дату?" },
                { who: "A", en: "The new date is the fifth of April.", ru: "Новая дата — пятое апреля." },
                { who: "B", en: "That is two weeks later than agreed. This is urgent for us.", ru: "Это на две недели позже согласованного. Для нас это срочно." },
                { who: "A", en: "I understand. We can send half of the order this week.", ru: "Понимаю. Мы можем отправить половину заказа на этой неделе." },
                { who: "B", en: "That would help. Please confirm it in writing.", ru: "Это поможет. Пожалуйста, подтвердите письменно." },
                { who: "A", en: "Confirmed. I will send the details today.", ru: "Подтверждаю. Детали пришлю сегодня." }
              ],
              note: "Формула претензии: факт + почему важно + что предлагаете."
            }
          ],
          listening: [
            {
              id: "igor-m2-w2-l1",
              title: "Голосовое сообщение о счёте",
              note: "Слушайте и определите, что нужно сделать.",
              script: [
                { en: "Hello, this is Anna from the accounts department.", ru: "Здравствуйте, это Анна из бухгалтерии." },
                { en: "We received your invoice, but the purchase order number is missing.", ru: "Мы получили ваш счёт, но не хватает номера заказа." },
                { en: "Could you send it today, please?", ru: "Не могли бы вы прислать его сегодня?" },
                { en: "Otherwise the payment will be delayed until next month.", ru: "Иначе оплата задержится до следующего месяца." }
              ],
              qs: [
                { q: "What is missing?", options: ["The invoice", "The purchase order number", "The payment"], a: 1, explain: "The purchase order number is missing." },
                { q: "What happens if it is not sent?", options: ["The order is cancelled", "Payment is delayed", "The invoice is rejected"], a: 1, explain: "The payment will be delayed until next month." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ you send the invoice today?", options: ["Could", "Are", "Do"], a: 0, tag: "Просьбы", explain: "Could you...? — вежливая просьба." },
            { type: "gap", q: "Please find the report ___ . (во вложении)", a: "attached", tag: "Переписка", explain: "Please find ... attached." },
            { type: "choice", q: "I am writing ___ our meeting on Monday.", options: ["regarding", "regard", "regards"], a: 0, tag: "Переписка", explain: "regarding — касательно." },
            { type: "gap", q: "I ___ for the delay. (извиняюсь)", a: "apologise", accept: ["apologize"], tag: "Переписка", explain: "apologise for." },
            { type: "choice", q: "Best ___ , Igor.", options: ["regards", "regard", "regarding"], a: 0, tag: "Переписка", explain: "Best regards." },
            { type: "gap", q: "Could you ___ the new date? (подтвердить)", a: "confirm", tag: "Лексика", explain: "confirm." },
            { type: "translate", q: "Не могли бы вы прислать предложение к пятнице?", a: "Could you send the quote by Friday?", accept: ["could you send me the quote by friday", "could you send a quote by friday"], tag: "Перевод", explain: "by Friday — к пятнице." },
            { type: "choice", q: "The payment is ___ because the invoice is wrong.", options: ["delayed", "delay", "delaying"], a: 0, tag: "Лексика", explain: "is delayed — пассив." }
          ]
        },
        {
          id: "m2w3",
          num: 3,
          title: "Неделя 3. Неисправности и работа с клиентом",
          focus: "Условные предложения 1 типа, лексика неисправностей",
          plan: [
            { d: "Пн", t: "Словарь: неисправности и ремонт", m: 20 },
            { d: "Вт", t: "Грамматика: if + Present, will + инфинитив", m: 20 },
            { d: "Ср", t: "Диалог 1 «Клиент сообщает о проблеме»", m: 20 },
            { d: "Чт", t: "Аудирование: отчёт о неисправности", m: 15 },
            { d: "Пт", t: "Диалог 2 «Объясняем решение» + тест", m: 25 },
            { d: "Сб", t: "Повторение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "fault", ipa: "/fɔːlt/", ru: "неисправность", ex: "We found the fault in the panel.", exRu: "Мы нашли неисправность в щите.", tag: "неисправности" },
            { en: "troubleshoot", ipa: "/ˈtrʌblʃuːt/", ru: "искать неисправность", ex: "I troubleshoot electrical systems.", exRu: "Я ищу неисправности в электрических системах.", tag: "неисправности" },
            { en: "overload", ipa: "/ˈəʊvələʊd/", ru: "перегрузка", ex: "The overload damaged the cable.", exRu: "Перегрузка повредила кабель.", tag: "неисправности" },
            { en: "short circuit", ipa: "/ˌʃɔːt ˈsɜːkɪt/", ru: "короткое замыкание", ex: "There was a short circuit.", exRu: "Было короткое замыкание.", tag: "неисправности" },
            { en: "damaged", ipa: "/ˈdæmɪdʒd/", ru: "повреждённый", ex: "The insulation is damaged.", exRu: "Изоляция повреждена.", tag: "неисправности" },
            { en: "replace", ipa: "/rɪˈpleɪs/", ru: "заменять", ex: "We need to replace the fuse.", exRu: "Нужно заменить предохранитель.", tag: "неисправности" },
            { en: "repair", ipa: "/rɪˈpeə/", ru: "ремонтировать", ex: "The repair takes one hour.", exRu: "Ремонт занимает час.", tag: "неисправности" },
            { en: "inspect", ipa: "/ɪnˈspekt/", ru: "осматривать", ex: "We inspect the panel every month.", exRu: "Мы осматриваем щит каждый месяц.", tag: "неисправности" },
            { en: "downtime", ipa: "/ˈdaʊntaɪm/", ru: "простой", ex: "Downtime costs money.", exRu: "Простой стоит денег.", tag: "неисправности" },
            { en: "restore", ipa: "/rɪˈstɔː/", ru: "восстанавливать", ex: "We restored power in an hour.", exRu: "Мы восстановили питание за час.", tag: "неисправности" },
            { en: "cause", ipa: "/kɔːz/", ru: "причина", ex: "What was the cause?", exRu: "В чём была причина?", tag: "неисправности" },
            { en: "prevent", ipa: "/prɪˈvent/", ru: "предотвращать", ex: "Regular checks prevent failures.", exRu: "Регулярные проверки предотвращают отказы.", tag: "неисправности" },
            { en: "spare part", ipa: "/ˌspeə ˈpɑːt/", ru: "запасная часть", ex: "We keep spare parts in stock.", exRu: "Мы держим запчасти на складе.", tag: "неисправности" },
            { en: "urgent", ipa: "/ˈɜːdʒənt/", ru: "срочный", ex: "It's an urgent repair.", exRu: "Это срочный ремонт.", tag: "неисправности" }
          ],
          grammar: [
            {
              title: "Первое условное: if + Present Simple, will",
              text: "Реальное будущее условие.\nIf the load is too high, the breaker will trip.\nIf you send the report today, I will review it tomorrow.\n\nОтрицание: If we don't fix it, the client will complain.",
              tip: "После if — никогда не will: if it will rain — ошибка."
            },
            {
              title: "Причина и следствие",
              text: "cause → lead to → result in\nbecause (потому что), so (поэтому), that's why (вот почему).\n\nThe cable was damaged, so we replaced it.\nWe replaced the cable because it was damaged.",
              tip: "В отчёте о неисправности всегда указывайте причину, действие и результат."
            }
          ],
          dialogues: [
            {
              title: "Клиент сообщает о проблеме",
              scene: "Звонок с завода, оборудование остановилось.",
              lines: [
                { who: "A", en: "Our line stopped ten minutes ago. Can you come?", ru: "Наша линия остановилась десять минут назад. Можете приехать?" },
                { who: "B", en: "Yes. What happened before it stopped?", ru: "Да. Что произошло перед остановкой?" },
                { who: "A", en: "There was a loud noise and then the breaker tripped.", ru: "Был громкий шум, а затем сработал автомат." },
                { who: "B", en: "That sounds like an overload. Is the panel hot?", ru: "Похоже на перегрузку. Щит горячий?" },
                { who: "A", en: "Yes, quite hot.", ru: "Да, довольно горячий." },
                { who: "B", en: "Please don't reset it. I'll be there in thirty minutes.", ru: "Пожалуйста, не сбрасывайте его. Буду через тридцать минут." },
                { who: "A", en: "Okay. We'll wait.", ru: "Хорошо. Будем ждать." }
              ],
              note: "Не давайте советов по телефону, если это небезопасно — лучше приехать."
            },
            {
              title: "Объясняем решение",
              scene: "Вы нашли причину и объясняете её клиенту.",
              lines: [
                { who: "A", en: "So, what was the cause?", ru: "Итак, в чём была причина?" },
                { who: "B", en: "The cable was damaged and the load was too high.", ru: "Кабель был повреждён, и нагрузка была слишком высокой." },
                { who: "A", en: "Can we start the line now?", ru: "Мы можем запустить линию сейчас?" },
                { who: "B", en: "Yes, I replaced the cable and reduced the load. But you should inspect the panel monthly.", ru: "Да, я заменил кабель и снизил нагрузку. Но вам следует осматривать щит ежемесячно." },
                { who: "A", en: "Will it happen again?", ru: "Это повторится?" },
                { who: "B", en: "If you inspect it regularly, it won't happen again.", ru: "Если вы будете осматривать его регулярно, это не повторится." },
                { who: "A", en: "Understood. Please send the report and the invoice.", ru: "Понятно. Пришлите отчёт и счёт." }
              ],
              note: "Продажа обслуживания: сначала решение проблемы, потом рекомендация."
            }
          ],
          listening: [
            {
              id: "igor-m2-w3-l1",
              title: "Отчёт о неисправности",
              note: "Слушайте и определите причину и результат.",
              script: [
                { en: "The machine stopped at nine fifteen this morning.", ru: "Машина остановилась сегодня в девять пятнадцать." },
                { en: "The cause was a damaged cable and a loose ground wire.", ru: "Причина — повреждённый кабель и ослабленный провод заземления." },
                { en: "We replaced the cable and tightened the ground connection.", ru: "Мы заменили кабель и затянули соединение заземления." },
                { en: "The line is running again. Downtime was about two hours.", ru: "Линия снова работает. Простой составил около двух часов." }
              ],
              qs: [
                { q: "What was the cause?", options: ["A damaged cable and a loose ground wire", "A broken machine", "A power cut"], a: 0, explain: "The cause was a damaged cable and a loose ground wire." },
                { q: "How long was the downtime?", options: ["About one hour", "About two hours", "About half a day"], a: 1, explain: "Downtime was about two hours." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "If the load ___ too high, the breaker will trip.", options: ["is", "will be", "was"], a: 0, tag: "Условные", explain: "После if — Present Simple." },
            { type: "gap", q: "If we don't fix it, the client ___ complain. (will)", a: "will", tag: "Условные", explain: "will + инфинитив." },
            { type: "choice", q: "The cable was damaged, ___ we replaced it.", options: ["so", "if", "although"], a: 0, tag: "Связки", explain: "so — поэтому." },
            { type: "gap", q: "We need to ___ the fuse. (заменить)", a: "replace", tag: "Лексика", explain: "replace — заменить." },
            { type: "choice", q: "What was the ___ of the failure?", options: ["cause", "because", "caused"], a: 0, tag: "Лексика", explain: "cause — причина." },
            { type: "gap", q: "Downtime ___ money. (стоит)", a: "costs", tag: "Лексика", explain: "cost — стоить, costs." },
            { type: "translate", q: "Если вы будете осматривать щит регулярно, это не повторится.", a: "If you inspect the panel regularly, it won't happen again.", accept: ["if you inspect the panel regularly it will not happen again"], tag: "Перевод", explain: "if + Present, will." },
            { type: "choice", q: "We restored power ___ one hour.", options: ["in", "on", "at"], a: 0, tag: "Предлоги", explain: "in one hour — за час." }
          ]
        },
        {
          id: "m2w4",
          num: 4,
          title: "Неделя 4. Презентация характеристик и экзамен",
          focus: "Сравнения, презентация продукта, итоговый экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: сравнение и характеристики", m: 20 },
            { d: "Вт", t: "Грамматика: сравнительная и превосходная степень", m: 20 },
            { d: "Ср", t: "Диалог 1 «Сравниваем два решения»", m: 20 },
            { d: "Чт", t: "Аудирование: презентация продукта", m: 15 },
            { d: "Пт", t: "Диалог 2 «Демонстрация» + тест недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 2", m: 30 }
          ],
          vocab: [
            { en: "reliable", ipa: "/rɪˈlaɪəbl/", ru: "надёжный", ex: "This system is more reliable.", exRu: "Эта система надёжнее.", tag: "сравнение" },
            { en: "efficient", ipa: "/ɪˈfɪʃnt/", ru: "эффективный", ex: "It is more efficient than the old model.", exRu: "Он эффективнее старой модели.", tag: "сравнение" },
            { en: "durable", ipa: "/ˈdjʊərəbl/", ru: "долговечный", ex: "The housing is durable.", exRu: "Корпус долговечный.", tag: "сравнение" },
            { en: "compact", ipa: "/kəmˈpækt/", ru: "компактный", ex: "It has a compact design.", exRu: "У него компактный дизайн.", tag: "сравнение" },
            { en: "capacity", ipa: "/kəˈpæsəti/", ru: "мощность, ёмкость", ex: "The capacity is 100 kilowatts.", exRu: "Мощность — 100 киловатт.", tag: "сравнение" },
            { en: "consumption", ipa: "/kənˈsʌmpʃn/", ru: "потребление", ex: "Energy consumption is lower.", exRu: "Потребление энергии ниже.", tag: "сравнение" },
            { en: "installation", ipa: "/ˌɪnstəˈleɪʃn/", ru: "установка", ex: "Installation takes one day.", exRu: "Установка занимает один день.", tag: "сравнение" },
            { en: "maintenance", ipa: "/ˈmeɪntənəns/", ru: "обслуживание", ex: "Maintenance is simple.", exRu: "Обслуживание простое.", tag: "сравнение" },
            { en: "advantage", ipa: "/ədˈvɑːntɪdʒ/", ru: "преимущество", ex: "The main advantage is the price.", exRu: "Главное преимущество — цена.", tag: "сравнение" },
            { en: "disadvantage", ipa: "/ˌdɪsədˈvɑːntɪdʒ/", ru: "недостаток", ex: "The disadvantage is the weight.", exRu: "Недостаток — вес.", tag: "сравнение" },
            { en: "compare", ipa: "/kəmˈpeə/", ru: "сравнивать", ex: "Let's compare the two options.", exRu: "Давайте сравним два варианта.", tag: "сравнение" },
            { en: "option", ipa: "/ˈɒpʃn/", ru: "вариант", ex: "We have two options.", exRu: "У нас два варианта.", tag: "сравнение" },
            { en: "recommend", ipa: "/ˌrekəˈmend/", ru: "рекомендовать", ex: "I recommend the second option.", exRu: "Я рекомендую второй вариант.", tag: "сравнение" },
            { en: "evidence", ipa: "/ˈevɪdəns/", ru: "доказательство, данные", ex: "We have data from three sites.", exRu: "У нас есть данные с трёх объектов.", tag: "сравнение" }
          ],
          grammar: [
            {
              title: "Степени сравнения",
              text: "Короткие: cheap → cheaper → the cheapest.\nДлинные: reliable → more reliable → the most reliable.\nИсключения: good → better → the best; bad → worse → the worst.\n\nСравнение: This model is cheaper than that one.\nРавенство: It is as reliable as the old one.",
              table: {
                head: ["Прилагательное", "Сравнительная", "Превосходная"],
                rows: [
                  ["cheap", "cheaper", "the cheapest"],
                  ["reliable", "more reliable", "the most reliable"],
                  ["good", "better", "the best"]
                ]
              },
              tip: "Не смешивайте: more cheaper — ошибка."
            },
            {
              title: "Язык презентации",
              text: "Начало: Today I'd like to present our new panel.\nСтруктура: First, ... Second, ... Finally, ...\nАкцент: The key point is ...\nСравнение: Compared to the old model, it uses 20% less energy.\nВопросы: Are there any questions?",
              tip: "Одна презентация — три главных пункта. Больше слушатели не запомнят."
            }
          ],
          dialogues: [
            {
              title: "Сравниваем два решения",
              scene: "Клиент выбирает между двумя моделями.",
              lines: [
                { who: "A", en: "We have two options. Which one do you recommend?", ru: "У нас два варианта. Какой вы рекомендуете?" },
                { who: "B", en: "It depends on your load. The first is cheaper, the second is more reliable.", ru: "Зависит от нагрузки. Первый дешевле, второй надёжнее." },
                { who: "A", en: "Our load is high and the line works twenty-four hours.", ru: "Нагрузка высокая, линия работает круглосуточно." },
                { who: "B", en: "Then I'd recommend the second option. It has a higher capacity and better cooling.", ru: "Тогда я бы рекомендовал второй вариант. У него выше мощность и лучше охлаждение." },
                { who: "A", en: "Is it much more expensive?", ru: "Он намного дороже?" },
                { who: "B", en: "About fifteen percent more, but maintenance is cheaper and downtime is lower.", ru: "Примерно на пятнадцать процентов, но обслуживание дешевле и простоев меньше." },
                { who: "A", en: "Okay. Let's take the second one.", ru: "Хорошо. Берём второй." }
              ],
              note: "Сравнение всегда привязывайте к задаче клиента, а не к абстрактным цифрам."
            },
            {
              title: "Демонстрация продукта",
              scene: "Короткая презентация на встрече.",
              lines: [
                { who: "A", en: "Today I'd like to present our new modular panel.", ru: "Сегодня я хотел бы представить наш новый модульный щит." },
                { who: "A", en: "First, it is more compact than the previous model.", ru: "Во-первых, он компактнее предыдущей модели." },
                { who: "A", en: "Second, energy consumption is twenty percent lower.", ru: "Во-вторых, потребление энергии на двадцать процентов ниже." },
                { who: "A", en: "Finally, installation takes only one day.", ru: "Наконец, установка занимает всего один день." },
                { who: "B", en: "How does it compare with the competitor's model?", ru: "Как он сравним с моделью конкурента?" },
                { who: "A", en: "It is similar in price, but our warranty is two years longer.", ru: "Цена похожая, но наша гарантия на два года дольше." },
                { who: "B", en: "That's a strong advantage. Are there any questions?", ru: "Это сильное преимущество. Есть вопросы?" }
              ],
              note: "Структура: First / Second / Finally — работает на любой презентации."
            }
          ],
          listening: [
            {
              id: "igor-m2-w4-l1",
              title: "Презентация продукта",
              note: "Слушайте и выделите три преимущества.",
              script: [
                { en: "Our new panel is more compact and twenty percent more efficient.", ru: "Наш новый щит компактнее и на двадцать процентов эффективнее." },
                { en: "It has a capacity of one hundred kilowatts.", ru: "Его мощность — сто киловатт." },
                { en: "Installation takes one day and maintenance is simple.", ru: "Установка занимает один день, обслуживание простое." },
                { en: "The warranty is three years, including spare parts.", ru: "Гарантия три года, включая запчасти." }
              ],
              qs: [
                { q: "How much more efficient is the new panel?", options: ["Ten percent", "Twenty percent", "Thirty percent"], a: 1, explain: "twenty percent more efficient." },
                { q: "What does the warranty include?", options: ["Installation", "Spare parts", "Maintenance"], a: 1, explain: "including spare parts." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "This model is ___ than the old one.", options: ["reliable", "more reliable", "most reliable"], a: 1, tag: "Сравнения", explain: "Длинное прилагательное → more reliable." },
            { type: "gap", q: "It is the ___ (good) option for us.", a: "best", tag: "Сравнения", explain: "good → the best." },
            { type: "choice", q: "Energy consumption is twenty percent ___ .", options: ["lower", "low", "lowest"], a: 0, tag: "Сравнения", explain: "lower — ниже." },
            { type: "gap", q: "The main ___ is the price. (преимущество)", a: "advantage", tag: "Лексика", explain: "advantage." },
            { type: "choice", q: "Compared ___ the old model, it is smaller.", options: ["to", "with", "for"], a: 0, tag: "Сравнения", explain: "compared to / compared with." },
            { type: "gap", q: "I ___ the second option. (рекомендую)", a: "recommend", tag: "Лексика", explain: "recommend." },
            { type: "translate", q: "У него выше мощность и лучше охлаждение.", a: "It has a higher capacity and better cooling.", accept: ["it has higher capacity and better cooling"], tag: "Перевод", explain: "higher / better." },
            { type: "choice", q: "First, ... Second, ... ___ , installation is easy.", options: ["Finally", "At first", "Then again"], a: 0, tag: "Презентация", explain: "Finally — наконец." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 2",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Результат сохранится в истории.",
        items: [
          { type: "choice", q: "I ___ send the updated quote tomorrow.", options: ["will", "am", "do"], a: 0, tag: "Future", explain: "Обещание → will." },
          { type: "gap", q: "We ___ going to start the project in May.", a: "are", tag: "Future", explain: "are going to." },
          { type: "choice", q: "Could you ___ the payment terms?", options: ["clarify", "clear", "clarity"], a: 0, tag: "Встречи", explain: "clarify — уточнить." },
          { type: "gap", q: "The ___ time is six weeks. (срок поставки)", a: "lead", tag: "Лексика", explain: "lead time." },
          { type: "translate", q: "Давайте подведём итог встречи.", a: "Let's sum up the meeting.", accept: ["let us sum up the meeting", "let's summarize the meeting"], tag: "Перевод", explain: "sum up." },
          { type: "choice", q: "Please find the invoice ___ .", options: ["attached", "attach", "attaching"], a: 0, tag: "Переписка", explain: "Please find ... attached." },
          { type: "gap", q: "I am writing ___ your order. (касательно)", a: "regarding", tag: "Переписка", explain: "regarding." },
          { type: "choice", q: "I ___ for the delay in delivery.", options: ["apologise", "apology", "apologising"], a: 0, tag: "Переписка", explain: "apologise for." },
          { type: "gap", q: "Could you ___ receipt? (подтвердить)", a: "confirm", tag: "Переписка", explain: "confirm receipt." },
          { type: "choice", q: "If the load is too high, the breaker ___ trip.", options: ["will", "would", "is"], a: 0, tag: "Условные", explain: "if + Present, will." },
          { type: "gap", q: "The cable was damaged, ___ we replaced it. (поэтому)", a: "so", tag: "Связки", explain: "so — поэтому." },
          { type: "choice", q: "What was the ___ of the failure?", options: ["cause", "because", "reason of"], a: 0, tag: "Лексика", explain: "cause — причина." },
          { type: "choice", q: "This panel is ___ than the old model.", options: ["more efficient", "efficienter", "most efficient"], a: 0, tag: "Сравнения", explain: "more efficient." },
          { type: "gap", q: "It is the ___ (good) solution for a high load.", a: "best", tag: "Сравнения", explain: "the best." },
          { type: "translate", q: "Я рекомендую второй вариант.", a: "I recommend the second option.", accept: ["i recommend the second variant"], tag: "Перевод", explain: "recommend + существительное." }
        ]
      },
      tips: [
        "В переговорах используйте паузу: сказали фразу — подождите. Пауза звучит увереннее, чем «эээ».",
        "Письмо проверяйте по схеме: тема → причина → суть → действие → подпись.",
        "Ошибки из экзамена автоматически попадают в «Повторение» — не игнорируйте этот раздел."
      ]
    },
    {
      id: "m3",
      num: 3,
      title: "Месяц 3. Собеседование: самопрезентация и опыт",
      subtitle: "Рассказ о себе за 90 секунд, проекты с цифрами, вопросы работодателю, зарплата и оффер",
      goal: "К концу месяца вы уверенно рассказываете о себе и своих проектах, задаёте сильные вопросы работодателю и ведёте вежливый разговор о зарплате и условиях.",
      weeks: [
        {
          id: "m3w1",
          num: 1,
          title: "Неделя 1. Рассказ о себе: 90 секунд",
          focus: "Present Perfect, формула самопрезентации, 14 слов о квалификации",
          plan: [
            { d: "Пн", t: "Словарь: опыт, квалификация, сильные стороны", m: 20 },
            { d: "Вт", t: "Грамматика: Present Perfect + формула «сейчас → опыт → достижение → цель»", m: 20 },
            { d: "Ср", t: "Диалог 1 «Самопрезентация» + запись себя на телефон", m: 25 },
            { d: "Чт", t: "Аудирование: кандидат рассказывает о себе", m: 15 },
            { d: "Пт", t: "Диалог 2 «Вопросы о квалификации» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "background", ipa: "/ˈbækɡraʊnd/", ru: "подготовка, опыт, бэкграунд", ex: "I have a strong background in industrial electrical systems.", exRu: "У меня серьёзный опыт в промышленных электрических системах.", tag: "собеседование" },
            { en: "qualification", ipa: "/ˌkwɒlɪfɪˈkeɪʃn/", ru: "квалификация", ex: "My qualifications include a degree in electrical engineering.", exRu: "Моя квалификация включает диплом инженера-электрика.", tag: "собеседование" },
            { en: "certified", ipa: "/ˈsɜːtɪfaɪd/", ru: "сертифицированный, аттестованный", ex: "I'm certified to work with high-voltage equipment.", exRu: "Я аттестован для работы с высоковольтным оборудованием.", tag: "собеседование" },
            { en: "expertise", ipa: "/ˌekspɜːˈtiːz/", ru: "экспертиза, компетенция", ex: "My main expertise is power distribution.", exRu: "Моя основная компетенция — распределение электроэнергии.", tag: "собеседование" },
            { en: "currently", ipa: "/ˈkʌrəntli/", ru: "в настоящее время", ex: "I'm currently working as a maintenance engineer.", exRu: "В настоящее время я работаю инженером по обслуживанию.", tag: "собеседование" },
            { en: "specialize", ipa: "/ˈspeʃəlaɪz/", ru: "специализироваться (in)", ex: "I specialize in industrial automation.", exRu: "Я специализируюсь на промышленной автоматизации.", tag: "собеседование" },
            { en: "track record", ipa: "/ˈtræk rekɔːd/", ru: "послужной список, история достижений", ex: "I have a strong track record in project delivery.", exRu: "У меня сильная история успешно сданных проектов.", tag: "собеседование" },
            { en: "strength", ipa: "/streŋθ/", ru: "сильная сторона", ex: "My main strength is solving complex problems.", exRu: "Моя главная сильная сторона — решение сложных задач.", tag: "собеседование" },
            { en: "ambitious", ipa: "/æmˈbɪʃəs/", ru: "амбициозный", ex: "I'm ambitious and ready for a new challenge.", exRu: "Я амбициозен и готов к новой сложной задаче.", tag: "собеседование" },
            { en: "promotion", ipa: "/prəˈməʊʃn/", ru: "повышение в должности", ex: "I got a promotion two years ago.", exRu: "Два года назад я получил повышение.", tag: "собеседование" },
            { en: "career", ipa: "/kəˈrɪə/", ru: "карьера", ex: "I've built my career in industrial maintenance.", exRu: "Я построил карьеру в промышленном обслуживании.", tag: "собеседование" },
            { en: "relevant", ipa: "/ˈreləvənt/", ru: "соответствующий, релевантный", ex: "I have relevant experience in both maintenance and sales.", exRu: "У меня есть подходящий опыт и в обслуживании, и в продажах.", tag: "собеседование" },
            { en: "focus", ipa: "/ˈfəʊkəs/", ru: "фокус; сосредотачиваться", ex: "I focus on results and safety.", exRu: "Я ориентируюсь на результат и безопасность.", tag: "собеседование" },
            { en: "overview", ipa: "/ˈəʊvəvjuː/", ru: "обзор, общее описание", ex: "Here is a short overview of my experience.", exRu: "Вот краткий обзор моего опыта.", tag: "собеседование" }
          ],
          grammar: [
            {
              title: "Present Perfect: опыт и результат к настоящему моменту",
              text: "have / has + третья форма глагола (V3).\nI have worked in electrical engineering for ten years.\nShe has installed more than fifty panels.\n− I haven't worked with solar panels.\n? Have you ever worked with high-voltage equipment? — Yes, I have. / No, I haven't.\n\nМаркеры: ever, never, already, just, so far, for, since.",
              table: {
                head: ["", "Утверждение", "Отрицание", "Вопрос"],
                rows: [
                  ["I / you / we / they", "have worked", "haven't worked", "Have ... worked?"],
                  ["he / she / it", "has worked", "hasn't worked", "Has ... worked?"]
                ]
              },
              tip: "V3 неправильных глаголов: be → been, do → done, go → gone, make → made, lead → led, build → built."
            },
            {
              title: "Формула самопрезентации на 90 секунд",
              text: "1. Сейчас: I'm currently working as an electrical engineer at ...\n2. Опыт: I've worked in industrial maintenance for ten years.\n3. Достижение с цифрой: I've reduced equipment downtime by twenty percent.\n4. Зачем я здесь: I'm looking for a role with more responsibility and international projects.\n\nЧетыре блока по два предложения — и ответ готов.",
              tip: "Отрепетируйте ответ вслух и запишите на телефон. Цель — 90 секунд без пауз-раздумий."
            }
          ],
          dialogues: [
            {
              title: "Самопрезентация на собеседовании",
              scene: "HR-менеджер просит рассказать о себе. Ответ построен по формуле «сейчас → опыт → достижение → цель».",
              lines: [
                { who: "A", en: "We have your resume. Could you tell us about yourself?", ru: "У нас есть ваше резюме. Не могли бы вы рассказать о себе?" },
                { who: "B", en: "Certainly. I'm currently working as a maintenance engineer at a food factory.", ru: "Конечно. Сейчас я работаю инженером по обслуживанию на пищевом заводе." },
                { who: "B", en: "I've worked in industrial electrical systems for ten years.", ru: "Я десять лет работаю с промышленными электрическими системами." },
                { who: "A", en: "And what is your main area of expertise?", ru: "А в чём ваша основная компетенция?" },
                { who: "B", en: "I specialize in power distribution and preventive maintenance.", ru: "Я специализируюсь на распределении электроэнергии и профилактическом обслуживании." },
                { who: "B", en: "During this time I've completed more than forty installation projects.", ru: "За это время я выполнил более сорока проектов по установке." },
                { who: "A", en: "What achievement are you most proud of?", ru: "Каким достижением вы больше всего гордитесь?" },
                { who: "B", en: "I've reduced equipment downtime by twenty percent at my current plant.", ru: "На текущем заводе я сократил простой оборудования на двадцать процентов." },
                { who: "B", en: "I'm certified to work with high-voltage equipment, and now I'm looking for international projects.", ru: "Я аттестован для работы с высоковольтным оборудованием и теперь ищу международные проекты." },
                { who: "A", en: "Thank you, that's a very clear overview.", ru: "Спасибо, очень чёткое описание." }
              ],
              note: "Маркеры Present Perfect в ответе: for ten years, during this time, so far."
            },
            {
              title: "Вопросы о квалификации",
              scene: "Технический руководитель уточняет опыт и сертификаты.",
              lines: [
                { who: "A", en: "Have you ever worked with high-voltage substations?", ru: "Вы когда-нибудь работали с высоковольтными подстанциями?" },
                { who: "B", en: "Yes, I have. I've maintained ten-kilovolt substations for three years.", ru: "Да. Я три года обслуживал подстанции десять киловольт." },
                { who: "A", en: "Do you have a degree in electrical engineering?", ru: "У вас есть диплом инженера-электрика?" },
                { who: "B", en: "Yes, I have a master's degree and a qualification in industrial safety.", ru: "Да, у меня степень магистра и квалификация по промышленной безопасности." },
                { who: "A", en: "Have you completed any safety training this year?", ru: "Вы проходили обучение по безопасности в этом году?" },
                { who: "B", en: "Yes, I've just completed a refresher course in lockout procedures.", ru: "Да, я только что прошёл повторный курс по процедурам блокировки." },
                { who: "A", en: "Good. Have you ever led a team?", ru: "Хорошо. Вы когда-нибудь руководили командой?" },
                { who: "B", en: "I haven't led a large team, but I've supervised four technicians during shutdowns.", ru: "Большой командой я не руководил, но во время остановок я контролировал четырёх техников." },
                { who: "A", en: "That's relevant experience. Thank you.", ru: "Это подходящий опыт. Спасибо." }
              ],
              note: "Короткий ответ + деталь: Yes, I have. I've ... for three years."
            }
          ],
          listening: [
            {
              id: "igor-m3-w1-l1",
              title: "Кандидат рассказывает о себе",
              note: "Слушайте и запишите: сколько лет опыта и что ищет кандидат.",
              script: [
                { en: "I'm currently working as an electrical engineer at a large logistics company.", ru: "Сейчас я работаю инженером-электриком в крупной логистической компании." },
                { en: "I've worked in this field for eight years and I specialize in warehouse power systems.", ru: "Я восемь лет работаю в этой сфере и специализируюсь на системах электроснабжения складов." },
                { en: "So far I've completed twelve major projects and reduced energy costs by fifteen percent.", ru: "На данный момент я выполнил двенадцать крупных проектов и сократил затраты на энергию на пятнадцать процентов." },
                { en: "I'm looking for a position where I can lead a team and work on international projects.", ru: "Я ищу должность, где смогу руководить командой и работать над международными проектами." }
              ],
              qs: [
                { q: "How long has he worked in this field?", options: ["Five years", "Eight years", "Twelve years"], a: 1, explain: "I've worked in this field for eight years." },
                { q: "What is he looking for?", options: ["A higher salary in his current company", "A position where he can lead a team", "A job closer to home"], a: 1, explain: "lead a team and work on international projects." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I ___ in electrical engineering for ten years.", options: ["work", "have worked", "am working"], a: 1, tag: "Present Perfect", explain: "Опыт к настоящему моменту + for ten years → have worked." },
            { type: "gap", q: "She ___ (to install) more than fifty panels so far.", a: "has installed", tag: "Present Perfect", explain: "so far → Present Perfect: has installed." },
            { type: "choice", q: "Have you ever ___ with high-voltage equipment?", options: ["work", "worked", "working"], a: 1, tag: "Present Perfect", explain: "Have you ever + V3 → worked." },
            { type: "gap", q: "I ___ (not / to work) with solar panels yet.", a: "haven't worked", accept: ["have not worked"], tag: "Present Perfect", explain: "yet → haven't worked." },
            { type: "choice", q: "My main strength is ___ complex problems.", options: ["solve", "solving", "solved"], a: 1, tag: "Конструкции", explain: "После is — герундий: is solving." },
            { type: "gap", q: "I'm ___ to work with high-voltage equipment. (сертифицирован)", a: "certified", tag: "Лексика", explain: "certified — аттестован, сертифицирован." },
            { type: "choice", q: "I ___ as a maintenance engineer at a food factory.", options: ["currently work", "currently working", "am currently work"], a: 0, tag: "Present Simple", explain: "currently + Present Simple: currently work." },
            { type: "translate", q: "Я специализируюсь на промышленной автоматизации.", a: "I specialize in industrial automation.", accept: ["i specialise in industrial automation"], tag: "Перевод", explain: "specialize in — специализироваться на." }
          ]
        },
        {
          id: "m3w2",
          num: 2,
          title: "Неделя 2. Опыт и проекты: цифры и результаты",
          focus: "Past Simple vs Present Perfect, by / to / from ... to, 14 слов о достижениях",
          plan: [
            { d: "Пн", t: "Словарь: глаголы достижений и результаты", m: 20 },
            { d: "Вт", t: "Грамматика: Past Simple vs Present Perfect, цифры", m: 20 },
            { d: "Ср", t: "Диалог 1 «Проект, которым я горжусь» (схема STAR)", m: 20 },
            { d: "Чт", t: "Аудирование: кандидат о своём проекте", m: 15 },
            { d: "Пт", t: "Диалог 2 «Уточняем цифры и сроки» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "achievement", ipa: "/əˈtʃiːvmənt/", ru: "достижение", ex: "My biggest achievement was a factory upgrade.", exRu: "Моё самое большое достижение — модернизация завода.", tag: "результаты" },
            { en: "deliver", ipa: "/dɪˈlɪvə/", ru: "выполнять, сдавать (проект)", ex: "We delivered the project on time and under budget.", exRu: "Мы сдали проект вовремя и в рамках бюджета.", tag: "результаты" },
            { en: "reduce", ipa: "/rɪˈdjuːs/", ru: "сокращать", ex: "We reduced energy costs by fifteen percent.", exRu: "Мы сократили затраты на энергию на пятнадцать процентов.", tag: "результаты" },
            { en: "increase", ipa: "/ɪnˈkriːs/", ru: "увеличивать", ex: "The upgrade increased capacity by thirty percent.", exRu: "Модернизация увеличила мощность на тридцать процентов.", tag: "результаты" },
            { en: "implement", ipa: "/ˈɪmplɪment/", ru: "внедрять", ex: "I implemented a new maintenance schedule.", exRu: "Я внедрил новый график обслуживания.", tag: "результаты" },
            { en: "lead", ipa: "/liːd/", ru: "руководить", ex: "I led a team of six technicians.", exRu: "Я руководил командой из шести техников.", tag: "результаты" },
            { en: "contractor", ipa: "/kənˈtræktə/", ru: "подрядчик", ex: "We coordinated three contractors on site.", exRu: "Мы координировали работу трёх подрядчиков на объекте.", tag: "результаты" },
            { en: "result", ipa: "/rɪˈzʌlt/", ru: "результат", ex: "The result was a twenty percent reduction in downtime.", exRu: "Результат — сокращение простоя на двадцать процентов.", tag: "результаты" },
            { en: "target", ipa: "/ˈtɑːɡɪt/", ru: "целевой показатель", ex: "We met our annual target ahead of schedule.", exRu: "Мы достигли годового показателя досрочно.", tag: "результаты" },
            { en: "performance", ipa: "/pəˈfɔːməns/", ru: "производительность, работа", ex: "We improved the performance of the production line.", exRu: "Мы улучшили работу производственной линии.", tag: "результаты" },
            { en: "efficiency", ipa: "/ɪˈfɪʃnsi/", ru: "эффективность", ex: "Energy efficiency is our main priority this year.", exRu: "Энергоэффективность — наш главный приоритет в этом году.", tag: "результаты" },
            { en: "on time", ipa: "/ɒn ˈtaɪm/", ru: "вовремя", ex: "The installation was completed on time.", exRu: "Установка была завершена вовремя.", tag: "результаты" },
            { en: "savings", ipa: "/ˈseɪvɪŋz/", ru: "экономия, сбережения", ex: "The annual savings were about twelve thousand euros.", exRu: "Годовая экономия составила около двенадцати тысяч евро.", tag: "результаты" },
            { en: "successfully", ipa: "/səkˈsesfəli/", ru: "успешно", ex: "We successfully completed the upgrade in two weeks.", exRu: "Мы успешно завершили модернизацию за две недели.", tag: "результаты" }
          ],
          grammar: [
            {
              title: "Past Simple или Present Perfect?",
              text: "Past Simple — законченное действие в конкретном прошлом: I installed the panel last month.\nPresent Perfect — опыт или результат, важный сейчас; точная дата не важна: I have installed twenty panels this year.\n\nСравните:\nI worked on this project in 2022. (когда? в 2022)\nI have worked on similar projects. (опыт)\n\nМаркеры: last year, ago, in 2022 → Past Simple; ever, so far, this year, already, just → Present Perfect.",
              table: {
                head: ["Маркеры", "Время", "Пример"],
                rows: [
                  ["yesterday, last month, in 2022, two years ago", "Past Simple", "We launched the system in 2022."],
                  ["ever, never, so far, this year, just, already", "Present Perfect", "We have launched three systems this year."]
                ]
              },
              tip: "Нельзя: I have installed it yesterday. Если есть точное время в прошлом — только Past Simple."
            },
            {
              title: "Как говорить о результатах: by, to, from ... to",
              text: "by — на сколько изменилось: We cut downtime by twenty percent.\nto — до какого уровня: We increased output to seven hundred units.\nfrom ... to ... — от и до: Output rose from five hundred to seven hundred units.\n\nПолезные глаголы: cut (сократить), increase (увеличить), raise (поднять), save (сэкономить), improve (улучшить).",
              tip: "Формула сильного ответа: действие + цифра + выгода для компании. We reduced downtime by 20%, which saved 15,000 euros a year."
            }
          ],
          dialogues: [
            {
              title: "Проект, которым я горжусь",
              scene: "Собеседование: вопрос о самом значимом проекте. Ответ по схеме «ситуация → задача → действие → результат».",
              lines: [
                { who: "A", en: "Tell me about a project you are proud of.", ru: "Расскажите о проекте, которым вы гордитесь." },
                { who: "B", en: "Last year we had a problem with frequent power failures in a new warehouse.", ru: "В прошлом году у нас были частые отключения электричества на новом складе." },
                { who: "B", en: "My task was to find the cause and reduce downtime.", ru: "Моей задачей было найти причину и сократить простой." },
                { who: "B", en: "I inspected the whole system and found an overloaded distribution panel.", ru: "Я обследовал всю систему и нашёл перегруженный распределительный щит." },
                { who: "B", en: "Then I designed a new panel and led the installation with two contractors.", ru: "Затем я спроектировал новый щит и руководил установкой с двумя подрядчиками." },
                { who: "B", en: "We completed the work in three weeks and stayed within budget.", ru: "Мы завершили работу за три недели и уложились в бюджет." },
                { who: "A", en: "What was the result?", ru: "Каков был результат?" },
                { who: "B", en: "Downtime fell by thirty percent, and the client saved about fifteen thousand euros a year.", ru: "Простой сократился на тридцать процентов, а клиент экономит около пятнадцати тысяч евро в год." },
                { who: "A", en: "That's impressive. What was the most difficult part?", ru: "Впечатляет. Что было самым сложным?" },
                { who: "B", en: "The most difficult part was coordinating the work without stopping the warehouse.", ru: "Самым сложным было координировать работы, не останавливая склад." }
              ],
              note: "Схема STAR: Situation → Task → Action → Result. Цифры в конце обязательны."
            },
            {
              title: "Уточняем цифры и сроки",
              scene: "Интервьюер проверяет детали проекта.",
              lines: [
                { who: "A", en: "You said you reduced downtime. How did you measure it?", ru: "Вы сказали, что сократили простой. Как вы его измеряли?" },
                { who: "B", en: "We compared monthly reports before and after the upgrade.", ru: "Мы сравнили ежемесячные отчёты до и после модернизации." },
                { who: "A", en: "How long did the project take?", ru: "Сколько длился проект?" },
                { who: "B", en: "It took three weeks from the first inspection to the final test.", ru: "Три недели от первой проверки до финального теста." },
                { who: "A", en: "Did you work alone?", ru: "Вы работали один?" },
                { who: "B", en: "No, I led a team of four technicians and two contractors.", ru: "Нет, я руководил командой из четырёх техников и двух подрядчиков." },
                { who: "A", en: "Have you ever worked with a budget over one hundred thousand euros?", ru: "Вы когда-нибудь работали с бюджетом более ста тысяч евро?" },
                { who: "B", en: "Yes, I have. The warehouse project had a budget of one hundred and twenty thousand.", ru: "Да. Бюджет складского проекта составлял сто двадцать тысяч." },
                { who: "A", en: "Thank you. That's very clear.", ru: "Спасибо. Всё очень понятно." }
              ],
              note: "В Past Simple — конкретные детали (took, led, had). В Present Perfect — опыт в целом (Have you ever worked...?)."
            }
          ],
          listening: [
            {
              id: "igor-m3-w2-l1",
              title: "Кандидат о своём проекте",
              note: "Слушайте и запишите бюджет проекта и результат.",
              script: [
                { en: "Two years ago I led an upgrade of the power system at a textile factory.", ru: "Два года назад я руководил модернизацией системы электроснабжения на текстильной фабрике." },
                { en: "The project cost eighty thousand euros and took six weeks.", ru: "Проект стоил восемьдесят тысяч евро и занял шесть недель." },
                { en: "We replaced the old switchgear and installed an automatic monitoring system.", ru: "Мы заменили старое распределительное устройство и установили систему автоматического мониторинга." },
                { en: "As a result, energy consumption fell by twelve percent and failures dropped by half.", ru: "В результате потребление энергии снизилось на двенадцать процентов, а отказы сократились вдвое." }
              ],
              qs: [
                { q: "What was the budget of the project?", options: ["18,000 euros", "80,000 euros", "120,000 euros"], a: 1, explain: "The project cost eighty thousand euros." },
                { q: "What happened to energy consumption?", options: ["It increased by 12%", "It fell by 12%", "It stayed the same"], a: 1, explain: "energy consumption fell by twelve percent." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I ___ the panel last month.", options: ["have installed", "installed", "install"], a: 1, tag: "Past Simple", explain: "last month → Past Simple: installed." },
            { type: "gap", q: "We ___ (to launch) three new systems this year.", a: "have launched", tag: "Present Perfect", explain: "this year → Present Perfect: have launched." },
            { type: "choice", q: "We reduced downtime ___ twenty percent.", options: ["to", "by", "from"], a: 1, tag: "Цифры", explain: "by twenty percent — на двадцать процентов." },
            { type: "gap", q: "Output rose from five hundred ___ seven hundred units.", a: "to", tag: "Цифры", explain: "from ... to ... — от ... до ..." },
            { type: "choice", q: "Have you ever ___ a team of technicians?", options: ["led", "lead", "leading"], a: 0, tag: "Present Perfect", explain: "V3 от lead → led." },
            { type: "gap", q: "The annual ___ were about twelve thousand euros. (экономия)", a: "savings", tag: "Лексика", explain: "savings — сбережения, экономия." },
            { type: "translate", q: "Я руководил командой из шести техников.", a: "I led a team of six technicians.", accept: ["i led a team of 6 technicians"], tag: "Перевод", explain: "lead → led." },
            { type: "choice", q: "We delivered the project ___ time and under budget.", options: ["on", "in", "at"], a: 0, tag: "Лексика", explain: "on time — вовремя." }
          ]
        },
        {
          id: "m3w3",
          num: 3,
          title: "Неделя 3. Вопросы работодателю",
          focus: "Косвенные вопросы, вопросы с предлогом, 14 слов об условиях работы",
          plan: [
            { d: "Пн", t: "Словарь: вакансия, обязанности, условия", m: 20 },
            { d: "Вт", t: "Грамматика: косвенные вопросы и вопросы с предлогом", m: 20 },
            { d: "Ср", t: "Диалог 1 «Вопросы в конце собеседования»", m: 20 },
            { d: "Чт", t: "Аудирование: кандидат задаёт вопросы", m: 15 },
            { d: "Пт", t: "Диалог 2 «Условия у будущего руководителя» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "vacancy", ipa: "/ˈveɪkənsi/", ru: "вакансия", ex: "Is this vacancy still open?", exRu: "Эта вакансия ещё открыта?", tag: "условия" },
            { en: "duties", ipa: "/ˈdjuːtiz/", ru: "обязанности", ex: "What are the main duties of the role?", exRu: "Каковы основные обязанности на этой должности?", tag: "условия" },
            { en: "department", ipa: "/dɪˈpɑːtmənt/", ru: "отдел", ex: "Which department does this role belong to?", exRu: "К какому отделу относится эта должность?", tag: "условия" },
            { en: "probation period", ipa: "/prəˈbeɪʃn ˌpɪəriəd/", ru: "испытательный срок", ex: "The probation period is three months.", exRu: "Испытательный срок — три месяца.", tag: "условия" },
            { en: "training", ipa: "/ˈtreɪnɪŋ/", ru: "обучение", ex: "Do you provide training?", exRu: "Вы проводите обучение?", tag: "условия" },
            { en: "reporting to", ipa: "/rɪˈpɔːtɪŋ tuː/", ru: "в подчинении у", ex: "Who will I be reporting to?", exRu: "Кому я буду подчиняться?", tag: "условия" },
            { en: "shift pattern", ipa: "/ˈʃɪft ˌpætn/", ru: "график смен", ex: "What is the shift pattern?", exRu: "Какой график смен?", tag: "условия" },
            { en: "benefits", ipa: "/ˈbenɪfɪts/", ru: "льготы, соцпакет", ex: "What benefits does the company offer?", exRu: "Какие льготы предлагает компания?", tag: "условия" },
            { en: "insurance", ipa: "/ɪnˈʃʊərəns/", ru: "страхование", ex: "Does the company provide health insurance?", exRu: "Компания предоставляет медицинскую страховку?", tag: "условия" },
            { en: "relocation", ipa: "/ˌriːləʊˈkeɪʃn/", ru: "переезд", ex: "Is relocation support available?", exRu: "Есть ли поддержка при переезде?", tag: "условия" },
            { en: "growth", ipa: "/ɡrəʊθ/", ru: "рост", ex: "What opportunities for growth are there?", exRu: "Какие есть возможности для роста?", tag: "условия" },
            { en: "culture", ipa: "/ˈkʌltʃə/", ru: "культура", ex: "How would you describe the company culture?", exRu: "Как бы вы описали корпоративную культуру?", tag: "условия" },
            { en: "contract", ipa: "/ˈkɒntrækt/", ru: "договор", ex: "When can I sign the contract?", exRu: "Когда я могу подписать договор?", tag: "условия" },
            { en: "notice period", ipa: "/ˈnəʊtɪs ˌpɪəriəd/", ru: "срок отработки при увольнении", ex: "My notice period is one month.", exRu: "Мой срок отработки — один месяц.", tag: "условия" }
          ],
          grammar: [
            {
              title: "Косвенные вопросы: вежливо и без ошибок",
              text: "В косвенном вопросе — прямой порядок слов: подлежащее + глагол.\nDirect: What are the main duties?\nIndirect: Could you tell me what the main duties are?\nDirect: When does the training start?\nIndirect: Do you know when the training starts?\n\nФразы-начала: Could you tell me... / Do you know... / I'd like to know... / Can I ask...?",
              table: {
                head: ["Прямой вопрос", "Косвенный вопрос"],
                rows: [
                  ["What are the duties?", "Could you tell me what the duties are?"],
                  ["When does the training start?", "Do you know when the training starts?"],
                  ["Who will I report to?", "Can I ask who I will report to?"]
                ]
              },
              tip: "После Could you tell me... / Do you know... не ставим do/does/did и не меняем порядок слов."
            },
            {
              title: "Вопросы с предлогом в конце",
              text: "Who will I report to? — Кому я буду подчиняться?\nWhat are you looking for? — Что вы ищете?\nWhere are you based? — Где вы находитесь?\nWhat does the package include? — Что включает пакет?\n\nВ разговорном английском предлог остаётся в конце вопроса.",
              tip: "Запомните три вопроса, которые стоит задать на любом собеседовании: What are the main duties? Who will I report to? What are the next steps?"
            }
          ],
          dialogues: [
            {
              title: "Вопросы работодателю в конце собеседования",
              scene: "Финальная часть собеседования: кандидат задаёт свои вопросы.",
              lines: [
                { who: "A", en: "Do you have any questions for us?", ru: "У вас есть вопросы к нам?" },
                { who: "B", en: "Yes, could you tell me what the main duties of the role are?", ru: "Да, не могли бы вы рассказать, каковы основные обязанности на этой должности?" },
                { who: "A", en: "You will be responsible for maintenance and client support.", ru: "Вы будете отвечать за обслуживание и поддержку клиентов." },
                { who: "B", en: "I see. And do you know who I would be reporting to?", ru: "Понятно. А известно ли вам, кому я буду подчиняться?" },
                { who: "A", en: "You would report to the chief engineer.", ru: "Вы будете подчиняться главному инженеру." },
                { who: "B", en: "Could I also ask what the probation period is?", ru: "Можно также спросить, какой испытательный срок?" },
                { who: "A", en: "It's three months, and we provide full training during that time.", ru: "Три месяца, и в этот период мы проводим полное обучение." },
                { who: "B", en: "That's great. And when will I hear about the final decision?", ru: "Отлично. А когда я узнаю об окончательном решении?" },
                { who: "A", en: "We'll contact you by Friday.", ru: "Мы свяжемся с вами до пятницы." }
              ],
              note: "Три сильных вопроса кандидата: обязанности, руководитель, испытательный срок."
            },
            {
              title: "Уточняем условия у будущего руководителя",
              scene: "Встреча с техническим директором.",
              lines: [
                { who: "A", en: "What else would you like to know about the position?", ru: "Что ещё вы хотели бы узнать о должности?" },
                { who: "B", en: "I'd like to know what the shift pattern is.", ru: "Я хотел бы узнать, какой график смен." },
                { who: "A", en: "It's a five-day week, Monday to Friday, with occasional night calls.", ru: "Пятидневная неделя, с понедельника по пятницу, иногда ночные вызовы." },
                { who: "B", en: "How often do night calls happen?", ru: "Как часто бывают ночные вызовы?" },
                { who: "A", en: "About twice a month. We provide an on-call allowance.", ru: "Примерно дважды в месяц. Мы платим надбавку за дежурство на связи." },
                { who: "B", en: "And does the company offer health insurance?", ru: "А компания предлагает медицинскую страховку?" },
                { who: "A", en: "Yes, after the probation period. We also offer relocation support.", ru: "Да, после испытательного срока. Мы также помогаем с переездом." },
                { who: "B", en: "Thank you. I think I have all the information I need.", ru: "Спасибо. Думаю, у меня есть вся нужная информация." }
              ],
              note: "I'd like to know... — вежливая форма вопроса о условиях."
            }
          ],
          listening: [
            {
              id: "igor-m3-w3-l1",
              title: "Кандидат задаёт вопросы",
              note: "Слушайте и запишите, о чём спрашивает кандидат.",
              script: [
                { en: "Could you tell me what the shift pattern is?", ru: "Не могли бы вы рассказать, какой график смен?" },
                { en: "I'd also like to know how many days of training are provided.", ru: "Мне также хотелось бы узнать, сколько дней обучения предусмотрено." },
                { en: "Is there an on-call allowance for night calls?", ru: "Есть ли надбавка за дежурство при ночных вызовах?" },
                { en: "And do you know when the final decision will be made?", ru: "И известно ли вам, когда будет принято окончательное решение?" }
              ],
              qs: [
                { q: "What does the candidate ask about first?", options: ["The salary", "The shift pattern", "Health insurance"], a: 1, explain: "Could you tell me what the shift pattern is?" },
                { q: "What does he want to know about night calls?", options: ["If there is an on-call allowance", "Who answers the calls", "How long the calls last"], a: 0, explain: "Is there an on-call allowance for night calls?" }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "Could you tell me what the main duties ___?", options: ["are", "is", "do"], a: 0, tag: "Косвенные вопросы", explain: "duties → are; после tell me порядок слов прямой." },
            { type: "gap", q: "Do you know when the training ___ (to start)?", a: "starts", tag: "Косвенные вопросы", explain: "Present Simple: the training starts." },
            { type: "choice", q: "Can I ask who I ___ report to?", options: ["will", "do", "am"], a: 0, tag: "Косвенные вопросы", explain: "who I will report to." },
            { type: "gap", q: "Who will I report ___? (предлог)", a: "to", tag: "Предлоги", explain: "report to somebody — подчиняться кому-то." },
            { type: "choice", q: "What benefits does the company ___?", options: ["offer", "offers", "offering"], a: 0, tag: "Вопросы", explain: "does + начальная форма: offer." },
            { type: "gap", q: "The ___ period is three months. (испытательный срок)", a: "probation", tag: "Лексика", explain: "probation period." },
            { type: "translate", q: "Кому я буду подчиняться?", a: "Who will I report to?", accept: ["who will i be reporting to", "who do i report to", "who will i be reporting to"], tag: "Перевод", explain: "report to — подчиняться." },
            { type: "choice", q: "I'd like to ___ how many days of vacation I get.", options: ["know", "knowing", "knew"], a: 0, tag: "Конструкции", explain: "would like to know." }
          ]
        },
        {
          id: "m3w4",
          num: 4,
          title: "Неделя 4. Зарплата, условия, оффер",
          focus: "must / have to / should / need to, мягкие переговоры о зарплате, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: зарплата, бонусы, льготы", m: 20 },
            { d: "Вт", t: "Грамматика: модальные глаголы обязанности + фразы для торга", m: 20 },
            { d: "Ср", t: "Диалог 1 «Разговор о зарплате»", m: 20 },
            { d: "Чт", t: "Аудирование: предложение по телефону", m: 15 },
            { d: "Пт", t: "Диалог 2 «Обсуждаем оффер» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 3", m: 30 }
          ],
          vocab: [
            { en: "salary range", ipa: "/ˈsæləri reɪndʒ/", ru: "вилка зарплаты", ex: "What is the salary range for this role?", exRu: "Какая вилка зарплаты на этой должности?", tag: "оффер" },
            { en: "bonus", ipa: "/ˈbəʊnəs/", ru: "премия, бонус", ex: "The annual bonus is up to fifteen percent.", exRu: "Годовая премия — до пятнадцати процентов.", tag: "оффер" },
            { en: "commission", ipa: "/kəˈmɪʃn/", ru: "комиссионные", ex: "Sales managers get a commission on every deal.", exRu: "Менеджеры по продажам получают комиссию с каждой сделки.", tag: "оффер" },
            { en: "allowance", ipa: "/əˈlaʊəns/", ru: "надбавка, компенсация", ex: "There is a travel allowance.", exRu: "Есть компенсация на транспортные расходы.", tag: "оффер" },
            { en: "offer", ipa: "/ˈɒfə/", ru: "предложение о работе", ex: "I received a job offer from two companies.", exRu: "Я получил предложения о работе от двух компаний.", tag: "оффер" },
            { en: "expectations", ipa: "/ˌekspekˈteɪʃnz/", ru: "ожидания", ex: "What are your salary expectations?", exRu: "Каковы ваши ожидания по зарплате?", tag: "оффер" },
            { en: "gross", ipa: "/ɡrəʊs/", ru: "до вычета налогов", ex: "Is this salary gross or net?", exRu: "Эта зарплата до вычета налогов или после?", tag: "оффер" },
            { en: "net", ipa: "/net/", ru: "после вычета налогов", ex: "The net salary is higher than I expected.", exRu: "Зарплата после налогов выше, чем я ожидал.", tag: "оффер" },
            { en: "vacation", ipa: "/veɪˈkeɪʃn/", ru: "отпуск", ex: "How many days of paid vacation do we get?", exRu: "Сколько дней оплачиваемого отпуска мы получаем?", tag: "оффер" },
            { en: "compensation", ipa: "/ˌkɒmpenˈseɪʃn/", ru: "компенсация, вознаграждение", ex: "We offer competitive compensation.", exRu: "Мы предлагаем конкурентное вознаграждение.", tag: "оффер" },
            { en: "review", ipa: "/rɪˈvjuː/", ru: "пересмотр", ex: "When is the first salary review?", exRu: "Когда первый пересмотр зарплаты?", tag: "оффер" },
            { en: "raise", ipa: "/reɪz/", ru: "повышение зарплаты", ex: "I'd like to discuss a raise after the probation period.", exRu: "Я хотел бы обсудить повышение зарплаты после испытательного срока.", tag: "оффер" },
            { en: "pension", ipa: "/ˈpenʃn/", ru: "пенсионные накопления", ex: "The company contributes to your pension.", exRu: "Компания делает взносы в ваши пенсионные накопления.", tag: "оффер" },
            { en: "start date", ipa: "/ˈstɑːt deɪt/", ru: "дата выхода на работу", ex: "Can we agree on a start date in May?", exRu: "Можем согласовать дату выхода в мае?", tag: "оффер" }
          ],
          grammar: [
            {
              title: "must, have to, should, need to",
              text: "must — строгое правило или внутренняя обязанность: You must wear a helmet on site.\nhave to — вынужденное обязательство, часто внешнее: I have to wear safety boots every day.\nshould — совет или рекомендация: You should ask about the salary review.\nneed to — необходимость: We need to sign the contract by Friday.\n\nОтрицания: mustn't — запрещено; don't have to — не обязательно.",
              table: {
                head: ["Модальный глагол", "Значение", "Пример"],
                rows: [
                  ["must", "строгое правило", "You must follow safety rules."],
                  ["have to", "вынужден, обязан", "I have to wear a helmet."],
                  ["should", "рекомендация", "You should negotiate politely."],
                  ["need to", "необходимость", "We need to sign the contract."]
                ]
              },
              tip: "mustn't ≠ don't have to: You mustn't smoke here (запрещено) / You don't have to come early (не обязательно)."
            },
            {
              title: "Мягкие переговоры о зарплате",
              text: "I was hoping for a salary in the range of...\nWould you consider a higher bonus?\nIs there any flexibility on the start date?\nCould we review the salary after six months?\nI'd like to discuss the compensation package.\n\nЭти фразы звучат уверенно и вежливо — без давления.",
              tip: "Называйте вилку, а не одну цифру, и подкрепляйте её опытом: Based on my experience, I was hoping for..."
            }
          ],
          dialogues: [
            {
              title: "Разговор о зарплате на собеседовании",
              scene: "HR спрашивает об ожиданиях по зарплате.",
              lines: [
                { who: "A", en: "What are your salary expectations?", ru: "Каковы ваши ожидания по зарплате?" },
                { who: "B", en: "Based on my experience, I was hoping for a salary in the range of sixty to seventy thousand euros.", ru: "С учётом моего опыта я рассчитывал на зарплату в диапазоне от шестидесяти до семидесяти тысяч евро." },
                { who: "A", en: "That's within our budget for this role. The package also includes a bonus.", ru: "Это в рамках нашего бюджета для этой должности. Пакет также включает премию." },
                { who: "B", en: "Could you tell me how the bonus is calculated?", ru: "Не могли бы вы рассказать, как рассчитывается премия?" },
                { who: "A", en: "It's up to fifteen percent of your annual salary, based on performance.", ru: "До пятнадцати процентов годовой зарплаты по результатам работы." },
                { who: "B", en: "I see. And when is the first salary review?", ru: "Понятно. А когда первый пересмотр зарплаты?" },
                { who: "A", en: "After the probation period, usually at six months.", ru: "После испытательного срока, обычно через шесть месяцев." },
                { who: "B", en: "That sounds fair. Thank you.", ru: "Это звучит справедливо. Спасибо." }
              ],
              note: "I was hoping for... — мягкая, но уверенная формулировка ожиданий."
            },
            {
              title: "Обсуждаем оффер",
              scene: "Компания прислала предложение о работе, вы уточняете детали.",
              lines: [
                { who: "A", en: "We'd like to offer you the position of maintenance engineer.", ru: "Мы хотели бы предложить вам должность инженера по обслуживанию." },
                { who: "B", en: "Thank you, I'm glad to hear that. May I ask a few questions about the offer?", ru: "Спасибо, я рад это слышать. Можно задать несколько вопросов о предложении?" },
                { who: "A", en: "Of course.", ru: "Конечно." },
                { who: "B", en: "Is the salary gross or net, and does it include the annual bonus?", ru: "Зарплата до или после налогов и включает ли она годовую премию?" },
                { who: "A", en: "The figure is gross. The bonus is paid separately, up to fifteen percent.", ru: "Сумма до вычета налогов. Премия выплачивается отдельно, до пятнадцати процентов." },
                { who: "B", en: "I understand. Would you consider a start date at the beginning of June? I have to work out my notice period.", ru: "Понимаю. Вы бы рассмотрели дату выхода в начале июня? Мне нужно отработать срок уведомления." },
                { who: "A", en: "Yes, that works for us.", ru: "Да, нам это подходит." },
                { who: "B", en: "Then I'm happy to accept the offer.", ru: "Тогда я с удовольствием принимаю предложение." }
              ],
              note: "have to work out my notice period — мне нужно отработать срок: обязанность, а не желание."
            }
          ],
          listening: [
            {
              id: "igor-m3-w4-l1",
              title: "Предложение по телефону",
              note: "Слушайте и запишите сумму и то, что нужно подтвердить.",
              script: [
                { en: "Hello, this is Sarah from Nord Electric. We'd like to offer you the position.", ru: "Здравствуйте, это Сара из Nord Electric. Мы хотели бы предложить вам должность." },
                { en: "The salary is sixty-five thousand euros gross, plus an annual bonus of up to fifteen percent.", ru: "Зарплата — шестьдесят пять тысяч евро до вычета налогов плюс годовая премия до пятнадцати процентов." },
                { en: "We also provide health insurance and a travel allowance.", ru: "Мы также предоставляем медицинскую страховку и компенсацию транспортных расходов." },
                { en: "Could you confirm your start date by Friday?", ru: "Не могли бы вы подтвердить дату выхода до пятницы?" }
              ],
              qs: [
                { q: "What is the salary?", options: ["56,000 euros gross", "65,000 euros gross", "65,000 euros net"], a: 1, explain: "sixty-five thousand euros gross." },
                { q: "What should the candidate confirm by Friday?", options: ["The start date", "The salary expectations", "The health insurance"], a: 0, explain: "Could you confirm your start date by Friday?" }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "You ___ wear a helmet on site. It's a strict rule.", options: ["should", "must", "might"], a: 1, tag: "Модальные", explain: "Строгое правило → must." },
            { type: "gap", q: "You ___ smoke in the workshop. (запрещено)", a: "mustn't", accept: ["must not"], tag: "Модальные", explain: "mustn't — запрещено." },
            { type: "choice", q: "I ___ work out my notice period, so I can start in June.", options: ["have to", "mustn't", "shouldn't"], a: 0, tag: "Модальные", explain: "Вынужденная необходимость → have to." },
            { type: "choice", q: "You ___ ask about the salary review. It's a good idea.", options: ["mustn't", "should", "don't have to"], a: 1, tag: "Модальные", explain: "Рекомендация → should." },
            { type: "gap", q: "Is this salary ___ or net? (до вычета налогов)", a: "gross", tag: "Лексика", explain: "gross — до налогов." },
            { type: "choice", q: "I was ___ for a salary in the range of sixty thousand.", options: ["hoping", "hope", "hoped"], a: 0, tag: "Переговоры", explain: "I was hoping for... — вежливая формула." },
            { type: "translate", q: "Есть ли гибкость в дате выхода?", a: "Is there any flexibility on the start date?", accept: ["is there any flexibility with the start date", "is there flexibility on the start date"], tag: "Перевод", explain: "flexibility on the start date." },
            { type: "choice", q: "When is the first salary ___?", options: ["review", "revise", "revision"], a: 0, tag: "Лексика", explain: "salary review — пересмотр зарплаты." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 3",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "I ___ in industrial maintenance for ten years.", options: ["work", "have worked", "am working"], a: 1, tag: "Present Perfect", explain: "Опыт к настоящему моменту → have worked." },
          { type: "gap", q: "She ___ (to complete) more than forty projects so far.", a: "has completed", tag: "Present Perfect", explain: "so far → has completed." },
          { type: "choice", q: "Have you ever ___ a high-voltage substation?", options: ["maintain", "maintained", "maintaining"], a: 1, tag: "Present Perfect", explain: "Have you ever + V3." },
          { type: "gap", q: "I'm ___ to work with high-voltage equipment. (аттестован)", a: "certified", tag: "Лексика", explain: "certified — аттестованный." },
          { type: "translate", q: "Я специализируюсь на промышленной автоматизации.", a: "I specialize in industrial automation.", accept: ["i specialise in industrial automation"], tag: "Перевод", explain: "specialize in." },
          { type: "choice", q: "We ___ the old switchgear two years ago.", options: ["have replaced", "replaced", "replace"], a: 1, tag: "Past Simple", explain: "two years ago → Past Simple." },
          { type: "gap", q: "Energy consumption ___ (to fall) by twelve percent last year.", a: "fell", tag: "Past Simple", explain: "fall → fell." },
          { type: "choice", q: "We reduced downtime ___ twenty percent.", options: ["to", "by", "from"], a: 1, tag: "Цифры", explain: "by twenty percent — на двадцать процентов." },
          { type: "gap", q: "Output rose from five hundred ___ seven hundred units.", a: "to", tag: "Цифры", explain: "from ... to ..." },
          { type: "choice", q: "Could you tell me what the main duties ___?", options: ["are", "is", "do"], a: 0, tag: "Косвенные вопросы", explain: "Прямой порядок слов: the main duties are." },
          { type: "gap", q: "Do you know when the training ___ (to start)?", a: "starts", tag: "Косвенные вопросы", explain: "the training starts." },
          { type: "choice", q: "Who will I report ___?", options: ["to", "with", "for"], a: 0, tag: "Предлоги", explain: "report to somebody." },
          { type: "choice", q: "You ___ wear a helmet on site. It's a strict rule.", options: ["should", "must", "might"], a: 1, tag: "Модальные", explain: "Строгое правило → must." },
          { type: "gap", q: "You ___ smoke in the workshop. (запрещено)", a: "mustn't", accept: ["must not"], tag: "Модальные", explain: "mustn't — запрещено." },
          { type: "translate", q: "Есть ли гибкость в дате выхода?", a: "Is there any flexibility on the start date?", accept: ["is there any flexibility with the start date", "is there flexibility on the start date"], tag: "Перевод", explain: "flexibility on the start date." }
        ]
      },
      tips: [
        "Самопрезентацию на 90 секунд отрепетируйте вслух до собеседования — и запишите себя на телефон.",
        "В каждом рассказе о проекте используйте цифру: процент, сумму, срок. Без цифры достижение звучит как обязанность.",
        "На собеседовании задайте хотя бы три вопроса. Вопросы показывают, что вы выбираете компанию так же, как она вас."
      ]
    },
    {
      id: "m4",
      num: 4,
      title: "Месяц 4. Электротехника: основы и измерения",
      subtitle: "Компоненты и схемы, приборы и измерения, безопасность и регламенты, отчёт о проверке",
      goal: "К концу месяца вы описываете назначение компонентов щита в пассиве, называете приборы и единицы измерения, проводите инструктаж по безопасности и составляете письменный отчёт о проверке.",
      weeks: [
        {
          id: "m4w1",
          num: 1,
          title: "Неделя 1. Компоненты и схемы",
          focus: "Present Simple Passive, is used for / is used to, 14 слов о компонентах",
          plan: [
            { d: "Пн", t: "Словарь: компоненты щита и их функции", m: 20 },
            { d: "Вт", t: "Грамматика: Present Simple Passive, is used for + V-ing", m: 20 },
            { d: "Ср", t: "Диалог 1 «Разбираем схему щита»", m: 20 },
            { d: "Чт", t: "Аудирование: описание распределительного щита", m: 15 },
            { d: "Пт", t: "Диалог 2 «Объясняем клиенту устройство щита» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "component", ipa: "/kəmˈpəʊnənt/", ru: "компонент, элемент", ex: "Each component has its own function.", exRu: "У каждого компонента своя функция.", tag: "компоненты" },
            { en: "relay", ipa: "/ˈriːleɪ/", ru: "реле", ex: "A relay switches the circuit on and off.", exRu: "Реле включает и выключает цепь.", tag: "компоненты" },
            { en: "contactor", ipa: "/ˈkɒntæktə/", ru: "контактор", ex: "The contactor controls the motor.", exRu: "Контактор управляет двигателем.", tag: "компоненты" },
            { en: "transformer", ipa: "/trænsˈfɔːmə/", ru: "трансформатор", ex: "A transformer changes the voltage level.", exRu: "Трансформатор изменяет уровень напряжения.", tag: "компоненты" },
            { en: "capacitor", ipa: "/kəˈpæsɪtə/", ru: "конденсатор", ex: "The capacitor stores electrical energy.", exRu: "Конденсатор накапливает электрическую энергию.", tag: "компоненты" },
            { en: "resistor", ipa: "/rɪˈzɪstə/", ru: "резистор", ex: "A resistor limits the current.", exRu: "Резистор ограничивает ток.", tag: "компоненты" },
            { en: "diode", ipa: "/ˈdaɪəʊd/", ru: "диод", ex: "A diode allows current to flow in one direction only.", exRu: "Диод пропускает ток только в одном направлении.", tag: "компоненты" },
            { en: "terminal block", ipa: "/ˈtɜːmɪnl blɒk/", ru: "клеммная колодка", ex: "The wires are connected to a terminal block.", exRu: "Провода подключаются к клеммной колодке.", tag: "компоненты" },
            { en: "busbar", ipa: "/ˈbʌsbɑː/", ru: "сборная шина", ex: "High current is carried by copper busbars.", exRu: "Большой ток передаётся по медным шинам.", tag: "компоненты" },
            { en: "sensor", ipa: "/ˈsensə/", ru: "датчик", ex: "The sensor measures the temperature.", exRu: "Датчик измеряет температуру.", tag: "компоненты" },
            { en: "indicator", ipa: "/ˈɪndɪkeɪtə/", ru: "индикатор", ex: "The indicator shows whether the panel is live.", exRu: "Индикатор показывает, под напряжением ли щит.", tag: "компоненты" },
            { en: "diagram", ipa: "/ˈdaɪəɡræm/", ru: "схема, диаграмма", ex: "The circuit diagram shows all connections.", exRu: "Схема показывает все соединения.", tag: "компоненты" },
            { en: "supply", ipa: "/səˈplaɪ/", ru: "питание, подача", ex: "The main supply is 400 volts.", exRu: "Основное питание — 400 вольт.", tag: "компоненты" },
            { en: "RCD", ipa: "/ˌɑː siː ˈdiː/", ru: "УЗО (устройство защитного отключения)", ex: "An RCD disconnects the circuit in case of leakage.", exRu: "УЗО отключает цепь при утечке тока.", tag: "компоненты" }
          ],
          grammar: [
            {
              title: "Present Simple Passive: что делает компонент",
              text: "am / is / are + третья форма глагола (V3).\nA relay is used to switch circuits.\nThe contactor is controlled by a signal.\nThe wires are connected to the terminal block.\nThe supply is protected by an RCD.\n\nВопрос: Is the motor protected by a fuse? — Yes, it is.",
              table: {
                head: ["Актив", "Пассив"],
                rows: [
                  ["The signal controls the contactor.", "The contactor is controlled by a signal."],
                  ["We connect wires to the block.", "Wires are connected to the block."],
                  ["An RCD protects the supply.", "The supply is protected by an RCD."]
                ]
              },
              tip: "by показывает, чем или кем выполняется действие: controlled by a signal, protected by an RCD."
            },
            {
              title: "is used for + V-ing и is used to + глагол",
              text: "A multimeter is used for measuring voltage. = A multimeter is used to measure voltage.\nA thermal camera is used for finding hot spots. = A thermal camera is used to find hot spots.\nA relay is used to switch the circuit.\n\nВажно: после for — глагол с -ing, после to — начальная форма.",
              table: {
                head: ["Конструкция", "Пример", "Перевод"],
                rows: [
                  ["is used for + V-ing", "A clamp meter is used for measuring current.", "используется для измерения"],
                  ["is used to + V", "A clamp meter is used to measure current.", "используется, чтобы измерять"],
                  ["is designed to + V", "The sensor is designed to monitor temperature.", "предназначен для"]
                ]
              },
              tip: "Скажите о каждом компоненте по одной фразе: A relay is used to ..."
            }
          ],
          dialogues: [
            {
              title: "Разбираем схему щита",
              scene: "Старший инженер объясняет вам назначение компонентов распределительного щита.",
              lines: [
                { who: "A", en: "Look at the diagram. What is this symbol here?", ru: "Посмотри на схему. Что здесь за обозначение?" },
                { who: "B", en: "That's a relay. It is used to switch the circuit on and off.", ru: "Это реле. Оно используется для включения и выключения цепи." },
                { who: "A", en: "Right. And what is this large device at the top?", ru: "Верно. А что это за большое устройство сверху?" },
                { who: "B", en: "It's a contactor. The motor is controlled by this contactor.", ru: "Это контактор. Двигатель управляется этим контактором." },
                { who: "A", en: "Good. Where is the transformer connected?", ru: "Хорошо. Куда подключён трансформатор?" },
                { who: "B", en: "It is connected to the main supply. It changes the voltage level.", ru: "Он подключён к основному питанию и изменяет уровень напряжения." },
                { who: "A", en: "And why is an RCD installed here?", ru: "А зачем здесь установлено УЗО?" },
                { who: "B", en: "The supply is protected by an RCD. It disconnects the circuit in case of leakage.", ru: "Питание защищено УЗО. Оно отключает цепь при утечке тока." },
                { who: "A", en: "Excellent. You know the scheme well.", ru: "Отлично. Ты хорошо знаешь схему." }
              ],
              note: "Каждый компонент описывайте через его функцию: is used to..., is connected to..., is controlled by..."
            },
            {
              title: "Объясняем клиенту устройство щита",
              scene: "Клиент спрашивает, зачем в щите столько компонентов.",
              lines: [
                { who: "A", en: "Why are there so many components in this panel?", ru: "Почему в этом щите так много компонентов?" },
                { who: "B", en: "Each component has its own job. For example, the busbars carry high current.", ru: "У каждого компонента своя задача. Например, шины передают большой ток." },
                { who: "A", en: "And what is this small unit with wires?", ru: "А что это за небольшой блок с проводами?" },
                { who: "B", en: "That's an RCD. It is used for protecting people from electric shock.", ru: "Это УЗО. Оно используется для защиты людей от поражения током." },
                { who: "A", en: "Is the panel safe for our staff?", ru: "Щит безопасен для наших сотрудников?" },
                { who: "B", en: "Yes. The supply is switched off before any work, and warning signs are used on site.", ru: "Да. Перед любыми работами питание отключается, а на объекте используются предупреждающие знаки." },
                { who: "A", en: "Good. Thank you for the explanation.", ru: "Хорошо. Спасибо за объяснение." }
              ],
              note: "Клиенту важна не схема, а выгода: is used for protecting people, the supply is switched off."
            }
          ],
          listening: [
            {
              id: "igor-m4-w1-l1",
              title: "Описание распределительного щита",
              note: "Слушайте и запишите, что защищает щит и чем управляет контактор.",
              script: [
                { en: "This distribution panel is equipped with a main switch and an RCD.", ru: "Этот распределительный щит оснащён главным рубильником и УЗО." },
                { en: "The motor is controlled by a contactor, and the temperature is monitored by a sensor.", ru: "Двигатель управляется контактором, а температура контролируется датчиком." },
                { en: "High current is carried by copper busbars.", ru: "Большой ток передаётся по медным шинам." },
                { en: "The supply is protected by an RCD in case of leakage.", ru: "Питание защищено УЗО на случай утечки тока." }
              ],
              qs: [
                { q: "What controls the motor?", options: ["A relay", "A contactor", "A sensor"], a: 1, explain: "The motor is controlled by a contactor." },
                { q: "What is the supply protected by?", options: ["A fuse", "An RCD", "A resistor"], a: 1, explain: "The supply is protected by an RCD." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "A relay ___ to switch circuits on and off.", options: ["uses", "is used", "is using"], a: 1, tag: "Пассив", explain: "is used — Present Simple Passive." },
            { type: "gap", q: "The wires ___ (to connect) to the terminal block.", a: "are connected", tag: "Пассив", explain: "wires → are connected." },
            { type: "choice", q: "A multimeter is used ___ measuring voltage.", options: ["to", "for", "by"], a: 1, tag: "Пассив", explain: "is used for + V-ing." },
            { type: "gap", q: "A thermal camera is used ___ find hot spots. (to / for)", a: "to", tag: "Пассив", explain: "is used to + глагол." },
            { type: "choice", q: "A diode allows current to flow in one ___ only.", options: ["direction", "side", "way"], a: 0, tag: "Лексика", explain: "in one direction — в одном направлении." },
            { type: "gap", q: "The ___ stores electrical energy. (конденсатор)", a: "capacitor", tag: "Лексика", explain: "capacitor — конденсатор." },
            { type: "translate", q: "Реле управляется сигналом.", a: "The relay is controlled by a signal.", accept: ["the relay is controlled by a signal"], tag: "Перевод", explain: "is controlled by — управляется чем-то." },
            { type: "choice", q: "The supply ___ protected by an RCD.", options: ["is", "are", "does"], a: 0, tag: "Пассив", explain: "The supply is protected." }
          ]
        },
        {
          id: "m4w2",
          num: 2,
          title: "Неделя 2. Измерения и приборы",
          focus: "Количественные местоимения, единицы измерения, 14 слов о приборах",
          plan: [
            { d: "Пн", t: "Словарь: приборы, единицы измерения, показания", m: 20 },
            { d: "Вт", t: "Грамматика: much / many, a few / a little, is measured in", m: 20 },
            { d: "Ср", t: "Диалог 1 «Измеряем сопротивление изоляции»", m: 20 },
            { d: "Чт", t: "Аудирование: результаты измерений", m: 15 },
            { d: "Пт", t: "Диалог 2 «Рассказываем заказчику о результатах» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "clamp meter", ipa: "/ˈklæmp ˌmiːtə/", ru: "токоизмерительные клещи", ex: "A clamp meter measures current without breaking the circuit.", exRu: "Токоизмерительные клещи измеряют ток без разрыва цепи.", tag: "приборы" },
            { en: "megohmmeter", ipa: "/ˌmeɡəʊmˈmiːtə/", ru: "мегаомметр", ex: "Insulation resistance is measured with a megohmmeter.", exRu: "Сопротивление изоляции измеряют мегаомметром.", tag: "приборы" },
            { en: "oscilloscope", ipa: "/əˈsɪləskəʊp/", ru: "осциллограф", ex: "The oscilloscope shows the waveform.", exRu: "Осциллограф показывает форму сигнала.", tag: "приборы" },
            { en: "thermal camera", ipa: "/ˌθɜːml ˈkæmərə/", ru: "тепловизор", ex: "A thermal camera finds hot spots in the panel.", exRu: "Тепловизор находит перегретые места в щите.", tag: "приборы" },
            { en: "range", ipa: "/reɪndʒ/", ru: "предел измерений, диапазон", ex: "Set the multimeter to the correct range.", exRu: "Установите мультиметр на правильный предел измерений.", tag: "измерения" },
            { en: "accuracy", ipa: "/ˈækjərəsi/", ru: "точность (погрешность)", ex: "The accuracy of this meter is plus or minus one percent.", exRu: "Погрешность этого прибора — плюс-минус один процент.", tag: "измерения" },
            { en: "reading", ipa: "/ˈriːdɪŋ/", ru: "показание", ex: "Take three readings and calculate the average.", exRu: "Снимите три показания и вычислите среднее.", tag: "измерения" },
            { en: "unit", ipa: "/ˈjuːnɪt/", ru: "единица измерения", ex: "Current is measured in amperes.", exRu: "Ток измеряется в амперах.", tag: "измерения" },
            { en: "ampere", ipa: "/ˈæmpeə/", ru: "ампер", ex: "The current is five amperes.", exRu: "Ток равен пяти амперам.", tag: "единицы" },
            { en: "ohm", ipa: "/əʊm/", ru: "ом", ex: "The resistance is twelve ohms.", exRu: "Сопротивление — двенадцать омов.", tag: "единицы" },
            { en: "watt", ipa: "/wɒt/", ru: "ватт", ex: "The power is two thousand watts.", exRu: "Мощность — две тысячи ватт.", tag: "единицы" },
            { en: "kilowatt", ipa: "/ˈkɪləwɒt/", ru: "киловатт", ex: "The load is about eighty kilowatts.", exRu: "Нагрузка — около восьмидесяти киловатт.", tag: "единицы" },
            { en: "continuity", ipa: "/ˌkɒntɪˈnjuːəti/", ru: "целостность цепи", ex: "Test the continuity of the cable.", exRu: "Проверьте целостность кабеля.", tag: "измерения" },
            { en: "scale", ipa: "/skeɪl/", ru: "шкала", ex: "Read the value on the scale.", exRu: "Считайте значение по шкале.", tag: "приборы" }
          ],
          grammar: [
            {
              title: "much / many, a few / a little, a lot of",
              text: "much + неисчисляемые: much current, much time\nmany + исчисляемые: many phases, many readings\na lot of — и там, и там: a lot of work, a lot of cables\n\na few + исчисляемые: a few spare fuses (несколько)\na little + неисчисляемые: a little time (немного)\n\nВопросы: How much current does the motor draw? How many phases are there?",
              table: {
                head: ["", "Неисчисляемые (current, time, resistance)", "Исчисляемые (phases, fuses, readings)"],
                rows: [
                  ["Много", "much / a lot of", "many / a lot of"],
                  ["Немного", "a little", "a few"],
                  ["Сколько?", "How much ...?", "How many ...?"]
                ]
              },
              tip: "В утверждениях чаще говорят a lot of: We have a lot of cables. much и many — в вопросах и отрицаниях."
            },
            {
              title: "Язык измерений: is measured in, a reading of",
              text: "Voltage is measured in volts.\nCurrent is measured in amperes.\nResistance is measured in ohms.\nPower is measured in watts.\n\nThe reading is 230 volts. = The meter shows 230 volts.\nThe accuracy is plus or minus one percent.",
              table: {
                head: ["Величина", "Единица", "Пример"],
                rows: [
                  ["voltage", "volts (V)", "The voltage is 400 volts."],
                  ["current", "amperes (A)", "The current is five amperes."],
                  ["resistance", "ohms (Ω)", "The resistance is twelve ohms."],
                  ["power", "watts (W), kilowatts (kW)", "The load is eighty kilowatts."]
                ]
              },
              tip: "Запомните пары: voltage — volts, current — amperes, resistance — ohms, power — watts."
            }
          ],
          dialogues: [
            {
              title: "Измеряем сопротивление изоляции",
              scene: "Вы и напарник проверяете изоляцию кабеля мегаомметром.",
              lines: [
                { who: "A", en: "Before we test, is the cable de-energized?", ru: "Перед проверкой кабель обесточен?" },
                { who: "B", en: "Yes, the breaker is off and the lockout is in place.", ru: "Да, автомат выключен, блокировка установлена." },
                { who: "A", en: "Good. Which instrument do we need?", ru: "Хорошо. Какой прибор нам нужен?" },
                { who: "B", en: "A megohmmeter. Insulation resistance is measured with it at 500 volts.", ru: "Мегаомметр. Им измеряют сопротивление изоляции при 500 вольтах." },
                { who: "A", en: "How many readings should we take?", ru: "Сколько показаний нужно снять?" },
                { who: "B", en: "Three: between the phases, and between each phase and ground.", ru: "Три: между фазами и между каждой фазой и землёй." },
                { who: "A", en: "What is the first reading?", ru: "Какое первое показание?" },
                { who: "B", en: "Two hundred megaohms. That's within normal limits.", ru: "Двести мегаом. Это в пределах нормы." },
                { who: "A", en: "Excellent. Let's write down all three values.", ru: "Отлично. Запишем все три значения." }
              ],
              note: "Инструмент + предлог with: Insulation resistance is measured with a megohmmeter."
            },
            {
              title: "Рассказываем заказчику о результатах",
              scene: "Клиент спрашивает, что показали измерения.",
              lines: [
                { who: "A", en: "So, what did your measurements show?", ru: "Итак, что показали ваши измерения?" },
                { who: "B", en: "We took a few readings on each phase. The voltage is stable at 400 volts.", ru: "Мы сняли несколько показаний по каждой фазе. Напряжение стабильно на 400 вольтах." },
                { who: "A", en: "And what about the current?", ru: "А что с током?" },
                { who: "B", en: "The current is about sixty amperes per phase. It's a little higher than we expected, but still within the norm.", ru: "Ток — около шестидесяти ампер на фазу. Это немного выше ожидаемого, но всё ещё в пределах нормы." },
                { who: "A", en: "Is there anything dangerous?", ru: "Есть что-то опасное?" },
                { who: "B", en: "The thermal camera found a few hot spots on one terminal block. We'll tighten the connections.", ru: "Тепловизор нашёл несколько перегретых мест на одной клеммной колодке. Мы подтянем соединения." },
                { who: "A", en: "How much time will it take?", ru: "Сколько времени это займёт?" },
                { who: "B", en: "Not much — about an hour.", ru: "Немного — около часа." }
              ],
              note: "a few readings, a little higher, not much time — количественные слова в живой речи."
            }
          ],
          listening: [
            {
              id: "igor-m4-w2-l1",
              title: "Результаты измерений",
              note: "Слушайте и запишите напряжение, ток и температуру.",
              script: [
                { en: "The voltage between phases is four hundred volts.", ru: "Напряжение между фазами — четыреста вольт." },
                { en: "The current on phase A is sixty-two amperes.", ru: "Ток на фазе A — шестьдесят два ампера." },
                { en: "The resistance of the motor winding is twelve ohms.", ru: "Сопротивление обмотки двигателя — двенадцать омов." },
                { en: "A thermal camera showed that one terminal is twenty degrees hotter than the others.", ru: "Тепловизор показал, что одна клемма на двадцать градусов горячее остальных." }
              ],
              qs: [
                { q: "What is the current on phase A?", options: ["62 amperes", "26 amperes", "60 amperes"], a: 0, explain: "The current on phase A is sixty-two amperes." },
                { q: "What did the thermal camera show?", options: ["A loose cable", "One terminal is 20 degrees hotter", "A voltage drop"], a: 1, explain: "one terminal is twenty degrees hotter than the others." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "How ___ current does the motor draw?", options: ["many", "much", "lot"], a: 1, tag: "much/many", explain: "current — неисчисляемое → much." },
            { type: "gap", q: "How ___ phases are there in this system? (many/much)", a: "many", tag: "much/many", explain: "phases — исчисляемое → many." },
            { type: "choice", q: "There are ___ spare fuses in the box.", options: ["a little", "a few", "much"], a: 1, tag: "much/many", explain: "fuses — исчисляемое → a few." },
            { type: "gap", q: "We have ___ little time before the test. (a / much)", a: "a", tag: "much/many", explain: "a little time — немного времени." },
            { type: "choice", q: "Resistance is measured ___ ohms.", options: ["on", "in", "by"], a: 1, tag: "Измерения", explain: "measured in ohms." },
            { type: "gap", q: "Set the multimeter to the correct ___ . (предел измерений)", a: "range", tag: "Лексика", explain: "range — предел измерений." },
            { type: "translate", q: "Какое показание на приборе?", a: "What is the reading on the meter?", accept: ["what's the reading on the meter", "what is the reading on the meter"], tag: "Перевод", explain: "reading — показание." },
            { type: "choice", q: "Use a clamp meter to measure current without ___ the circuit.", options: ["break", "breaking", "broke"], a: 1, tag: "Лексика", explain: "without + V-ing: without breaking." }
          ]
        },
        {
          id: "m4w3",
          num: 3,
          title: "Неделя 3. Безопасность и регламенты",
          focus: "Повелительное наклонение, must / mustn't / have to, 14 слов о безопасности",
          plan: [
            { d: "Пн", t: "Словарь: СИЗ, блокировка, наряд-допуск, опасности", m: 20 },
            { d: "Вт", t: "Грамматика: инструкции и правила безопасности", m: 20 },
            { d: "Ср", t: "Диалог 1 «Инструктаж перед началом работ»", m: 20 },
            { d: "Чт", t: "Аудирование: инструктаж по безопасности", m: 15 },
            { d: "Пт", t: "Диалог 2 «Блокировка и допуск» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "regulation", ipa: "/ˌreɡjuˈleɪʃn/", ru: "правило, норматив", ex: "Safety regulations must be followed.", exRu: "Правила безопасности должны соблюдаться.", tag: "безопасность" },
            { en: "PPE", ipa: "/ˌpiː piː ˈiː/", ru: "средства индивидуальной защиты (СИЗ)", ex: "Wear PPE before entering the site.", exRu: "Наденьте СИЗ перед входом на объект.", tag: "безопасность" },
            { en: "helmet", ipa: "/ˈhelmɪt/", ru: "каска", ex: "A helmet must be worn on site.", exRu: "На объекте нужно носить каску.", tag: "безопасность" },
            { en: "insulated gloves", ipa: "/ˈɪnsjuleɪtɪd ɡlʌvz/", ru: "диэлектрические перчатки", ex: "Use insulated gloves for electrical work.", exRu: "Используйте диэлектрические перчатки при электроработах.", tag: "безопасность" },
            { en: "lockout", ipa: "/ˈlɒkaʊt/", ru: "блокировка (отключение с запиранием)", ex: "Follow the lockout procedure before maintenance.", exRu: "Соблюдайте процедуру блокировки перед обслуживанием.", tag: "безопасность" },
            { en: "warning sign", ipa: "/ˈwɔːnɪŋ saɪn/", ru: "предупреждающий знак", ex: "Put up a warning sign before you start.", exRu: "Вывесите предупреждающий знак перед началом работ.", tag: "безопасность" },
            { en: "permit to work", ipa: "/ˌpɜːmɪt tə ˈwɜːk/", ru: "наряд-допуск", ex: "Work cannot start without a permit to work.", exRu: "Работы не могут начаться без наряда-допуска.", tag: "безопасность" },
            { en: "emergency stop", ipa: "/ɪˈmɜːdʒənsi stɒp/", ru: "аварийная остановка", ex: "Press the emergency stop button.", exRu: "Нажмите кнопку аварийной остановки.", tag: "безопасность" },
            { en: "first aid", ipa: "/ˌfɜːst ˈeɪd/", ru: "первая помощь", ex: "Do you know where the first aid kit is?", exRu: "Вы знаете, где аптечка первой помощи?", tag: "безопасность" },
            { en: "hazard", ipa: "/ˈhæzəd/", ru: "опасность, риск", ex: "Report every hazard immediately.", exRu: "Сообщайте о каждой опасности немедленно.", tag: "безопасность" },
            { en: "incident", ipa: "/ˈɪnsɪdənt/", ru: "происшествие", ex: "Every incident must be reported within 24 hours.", exRu: "О каждом происшествии нужно сообщить в течение 24 часов.", tag: "безопасность" },
            { en: "arc flash", ipa: "/ˌɑːk ˈflæʃ/", ru: "электрическая дуга", ex: "Arc flash can cause serious burns.", exRu: "Электрическая дуга может вызвать серьёзные ожоги.", tag: "безопасность" },
            { en: "live", ipa: "/laɪv/", ru: "под напряжением", ex: "Never touch a live conductor.", exRu: "Никогда не трогайте проводник под напряжением.", tag: "безопасность" },
            { en: "de-energize", ipa: "/ˌdiːˈenədʒaɪz/", ru: "обесточивать", ex: "De-energize the circuit before you start work.", exRu: "Обесточьте цепь перед началом работ.", tag: "безопасность" }
          ],
          grammar: [
            {
              title: "Повелительное наклонение в правилах безопасности",
              text: "Always wear a helmet.\nNever touch a live conductor.\nPut up a warning sign.\nDo not remove the lockout tag.\nWear insulated gloves, please. (вежливая инструкция)\n\nAlways — всегда, Never — никогда, Do not (Don't) — не делайте.",
              table: {
                head: ["Тип", "Форма", "Пример"],
                rows: [
                  ["Требование", "глагол в начале", "Wear PPE on site."],
                  ["Запрет", "Do not / Never + глагол", "Do not touch a live conductor."],
                  ["Вежливая просьба", "Please + глагол", "Please sign the permit."]
                ]
              },
              tip: "На знаках и в инструктаже предложения короткие: Wear helmet. No smoking. Danger: live parts."
            },
            {
              title: "must / mustn't / have to / don't have to",
              text: "must — строгое правило: You must follow the lockout procedure.\nmustn't — запрещено: You mustn't work on a live circuit.\nhave to — обязанность, требование: You have to show your certificate.\ndon't have to — не обязательно: You don't have to wear gloves when the panel is de-energized.",
              table: {
                head: ["Форма", "Значение", "Пример"],
                rows: [
                  ["must", "строгое правило", "You must wear a helmet."],
                  ["mustn't", "запрещено", "You mustn't touch a live conductor."],
                  ["have to", "обязанность", "You have to sign the permit."],
                  ["don't have to", "не обязательно", "You don't have to stay after the check."]
                ]
              },
              tip: "mustn't = запрещено, don't have to = не обязательно. Это разные вещи."
            }
          ],
          dialogues: [
            {
              title: "Инструктаж перед началом работ",
              scene: "Руководитель площадки проводит инструктаж для подрядчика.",
              lines: [
                { who: "A", en: "Before you start, let me give you a short safety briefing.", ru: "Перед началом работ позвольте провести краткий инструктаж по безопасности." },
                { who: "B", en: "Of course. What rules do I need to follow?", ru: "Конечно. Какие правила мне нужно соблюдать?" },
                { who: "A", en: "First, you must wear a helmet and PPE at all times on site.", ru: "Во-первых, на объекте вы должны постоянно носить каску и СИЗ." },
                { who: "B", en: "I understand. And what about the panel work?", ru: "Понятно. А что насчёт работ в щите?" },
                { who: "A", en: "You mustn't touch a live conductor. Always de-energize the circuit and follow the lockout procedure.", ru: "Нельзя трогать проводник под напряжением. Всегда обесточивайте цепь и соблюдайте процедуру блокировки." },
                { who: "B", en: "Do I need a permit to work?", ru: "Мне нужен наряд-допуск?" },
                { who: "A", en: "Yes, you have to get a permit before any work. And put up a warning sign.", ru: "Да, перед любыми работами нужно получить наряд-допуск. И вывесите предупреждающий знак." },
                { who: "B", en: "Where is the first aid kit? And how do I stop the machine in an emergency?", ru: "Где аптечка? И как остановить оборудование в аварийной ситуации?" },
                { who: "A", en: "The first aid kit is in the office. Press the emergency stop button — the red one.", ru: "Аптечка в офисе. Нажмите кнопку аварийной остановки — красную." },
                { who: "B", en: "Got it. Thank you.", ru: "Понятно. Спасибо." }
              ],
              note: "Инструктаж строится на must / mustn't и повелительном наклонении: Wear, Put up, De-energize."
            },
            {
              title: "Блокировка и допуск",
              scene: "Инженер и специалист по охране труда обсуждают порядок работ.",
              lines: [
                { who: "A", en: "Can we start the maintenance now?", ru: "Можем начинать обслуживание?" },
                { who: "B", en: "Not yet. Do you have a signed permit to work?", ru: "Ещё нет. У вас есть подписанный наряд-допуск?" },
                { who: "A", en: "Yes, here it is. And the circuit is de-energized.", ru: "Да, вот он. И цепь обесточена." },
                { who: "B", en: "Did you apply the lockout? You must lock the main breaker and keep the key.", ru: "Вы применили блокировку? Вы должны запереть главный автомат и держать ключ у себя." },
                { who: "A", en: "Yes, I did. Do I have to test the voltage too?", ru: "Да. Мне нужно ещё проверить напряжение?" },
                { who: "B", en: "You must test it with a voltage tester. Never trust the switch alone.", ru: "Вы должны проверить его указателем напряжения. Никогда не доверяйте одному выключателю." },
                { who: "A", en: "Understood. And do we have to stop work if we find a hazard?", ru: "Понятно. А мы должны остановить работы, если найдём опасность?" },
                { who: "B", en: "Yes, you must stop immediately and report every incident. Safety comes first.", ru: "Да, вы должны немедленно остановиться и сообщать о каждом происшествии. Безопасность прежде всего." }
              ],
              note: "have to / must / mustn't + глагол без to: must lock, mustn't touch."
            }
          ],
          listening: [
            {
              id: "igor-m4-w3-l1",
              title: "Инструктаж по безопасности",
              note: "Слушайте и запишите три правила.",
              script: [
                { en: "You must wear a helmet and insulated gloves in the switch room.", ru: "В распределительном помещении вы должны носить каску и диэлектрические перчатки." },
                { en: "You mustn't work on a live circuit without a permit to work.", ru: "Нельзя работать на цепи под напряжением без наряда-допуска." },
                { en: "Always de-energize the circuit, apply the lockout and test the voltage.", ru: "Всегда обесточивайте цепь, применяйте блокировку и проверяйте напряжение." },
                { en: "Report every hazard or incident to the supervisor immediately.", ru: "Немедленно сообщайте руководителю о каждой опасности или происшествии." }
              ],
              qs: [
                { q: "What must workers wear in the switch room?", options: ["A helmet and insulated gloves", "Only safety boots", "A warning sign"], a: 0, explain: "You must wear a helmet and insulated gloves in the switch room." },
                { q: "What mustn't workers do?", options: ["Test the voltage", "Work on a live circuit without a permit", "Report incidents"], a: 1, explain: "You mustn't work on a live circuit without a permit to work." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "You ___ touch a live conductor.", options: ["mustn't", "don't have to", "should"], a: 0, tag: "Модальные", explain: "Запрет → mustn't." },
            { type: "gap", q: "You ___ wear a helmet on site. It's a regulation. (должны)", a: "must", accept: ["have to"], tag: "Модальные", explain: "must — строгое правило." },
            { type: "choice", q: "You ___ wear gloves when the panel is de-energized — it's optional.", options: ["mustn't", "don't have to", "must"], a: 1, tag: "Модальные", explain: "don't have to — не обязательно." },
            { type: "gap", q: "___ forget to put up a warning sign. (Никогда)", a: "never", tag: "Повелительное", explain: "Never forget..." },
            { type: "choice", q: "Work cannot start without a permit ___ work.", options: ["to", "for", "of"], a: 0, tag: "Лексика", explain: "permit to work — наряд-допуск." },
            { type: "gap", q: "First, ___ the circuit. (обесточьте)", a: "de-energize", accept: ["de-energise"], tag: "Лексика", explain: "de-energize — обесточить." },
            { type: "translate", q: "Сообщайте о каждой опасности немедленно.", a: "Report every hazard immediately.", tag: "Перевод", explain: "hazard — опасность." },
            { type: "choice", q: "___ up a warning sign before you start.", options: ["Put", "Puts", "Putting"], a: 0, tag: "Повелительное", explain: "Инструкция → Put." }
          ]
        },
        {
          id: "m4w4",
          num: 4,
          title: "Неделя 4. Отчёт о проверке",
          focus: "Past Simple Passive, структура отчёта, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: проверка, отклонения, выводы", m: 20 },
            { d: "Вт", t: "Грамматика: Past Simple Passive + структура отчёта", m: 20 },
            { d: "Ср", t: "Диалог 1 «Устный отчёт заказчику»", m: 20 },
            { d: "Чт", t: "Аудирование: отчёт о проверке щита", m: 15 },
            { d: "Пт", t: "Диалог 2 «Разбор отчёта с руководителем» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 4", m: 30 }
          ],
          vocab: [
            { en: "inspection", ipa: "/ɪnˈspekʃn/", ru: "проверка, осмотр", ex: "The inspection was carried out on Monday.", exRu: "Проверка была проведена в понедельник.", tag: "отчёт" },
            { en: "measure", ipa: "/ˈmeʒə/", ru: "измерять", ex: "The resistance was measured with a multimeter.", exRu: "Сопротивление измерили мультиметром.", tag: "отчёт" },
            { en: "value", ipa: "/ˈvæljuː/", ru: "значение, величина", ex: "The measured value was 230 volts.", exRu: "Измеренное значение составило 230 вольт.", tag: "отчёт" },
            { en: "deviation", ipa: "/ˌdiːviˈeɪʃn/", ru: "отклонение", ex: "A deviation was found in phase B.", exRu: "В фазе B было обнаружено отклонение.", tag: "отчёт" },
            { en: "within normal limits", ipa: "/wɪˌðɪn ˈnɔːml ˈlɪmɪts/", ru: "в пределах нормы", ex: "The insulation resistance is within normal limits.", exRu: "Сопротивление изоляции в пределах нормы.", tag: "отчёт" },
            { en: "insulation resistance", ipa: "/ˌɪnsjuˈleɪʃn rɪˈzɪstəns/", ru: "сопротивление изоляции", ex: "Insulation resistance was tested at 500 volts.", exRu: "Сопротивление изоляции проверяли при 500 вольтах.", tag: "отчёт" },
            { en: "tighten", ipa: "/ˈtaɪtn/", ru: "затягивать", ex: "All terminal screws were tightened.", exRu: "Все винты клемм были затянуты.", tag: "отчёт" },
            { en: "loose connection", ipa: "/ˌluːs kəˈnekʃn/", ru: "плохой контакт", ex: "A loose connection was found in the panel.", exRu: "В щите был обнаружен плохой контакт.", tag: "отчёт" },
            { en: "follow-up", ipa: "/ˈfɒləʊ ʌp/", ru: "повторная проверка", ex: "A follow-up inspection is scheduled for Friday.", exRu: "Повторная проверка назначена на пятницу.", tag: "отчёт" },
            { en: "conclusion", ipa: "/kənˈkluːʒn/", ru: "вывод, заключение", ex: "In conclusion, the system is safe to operate.", exRu: "В заключение: система безопасна для эксплуатации.", tag: "отчёт" },
            { en: "signature", ipa: "/ˈsɪɡnətʃə/", ru: "подпись", ex: "The report needs the signature of the responsible engineer.", exRu: "Отчёту нужна подпись ответственного инженера.", tag: "отчёт" },
            { en: "test result", ipa: "/ˈtest rɪˌzʌlt/", ru: "результат испытания", ex: "The test results are shown in the table.", exRu: "Результаты испытаний приведены в таблице.", tag: "отчёт" },
            { en: "corrective action", ipa: "/kəˌrektɪv ˈækʃn/", ru: "корректирующее действие", ex: "Corrective actions were taken immediately.", exRu: "Корректирующие действия были приняты незамедлительно.", tag: "отчёт" },
            { en: "attached", ipa: "/əˈtætʃt/", ru: "приложенный", ex: "Photos are attached to the report.", exRu: "К отчёту приложены фотографии.", tag: "отчёт" }
          ],
          grammar: [
            {
              title: "Past Simple Passive: что было сделано",
              text: "was / were + третья форма глагола (V3).\nThe inspection was carried out on Monday.\nAll connections were checked.\nA loose connection was found in the panel.\nThe terminal screws were tightened.\n\nThe report was signed by the responsible engineer.\n− The insulation wasn't tested.\n? Was the insulation tested? — Yes, it was.",
              table: {
                head: ["Актив (Past Simple)", "Пассив (Past Simple)"],
                rows: [
                  ["The engineer checked the panel.", "The panel was checked."],
                  ["They tested the insulation.", "The insulation was tested."],
                  ["The client signed the report.", "The report was signed by the client."]
                ]
              },
              tip: "В отчёте пассив звучит объективно: A loose connection was found, ... — кто нашёл, не так важно."
            },
            {
              title: "Структура отчёта о проверке",
              text: "1. Объект: Distribution panel P-200, workshop 2.\n2. Дата и причина: Inspected on 12 May after a power failure.\n3. Что проверялось: All connections and the insulation resistance were tested.\n4. Что обнаружено: A loose connection was found in phase B.\n5. Действия: The terminal was tightened and a follow-up check was scheduled.\n6. Вывод: In conclusion, the panel is safe to operate.",
              tip: "Шесть блоков — и отчёт готов. Потренируйтесь написать такой отчёт о любой проверке на своём объекте."
            }
          ],
          dialogues: [
            {
              title: "Устный отчёт заказчику",
              scene: "Вы вернулись с проверки щита и рассказываете клиенту, что было сделано.",
              lines: [
                { who: "A", en: "How did the inspection go?", ru: "Как прошла проверка?" },
                { who: "B", en: "The panel was inspected this morning. All connections were checked.", ru: "Щит был осмотрен сегодня утром. Все соединения проверены." },
                { who: "A", en: "Did you find any problems?", ru: "Вы нашли какие-нибудь проблемы?" },
                { who: "B", en: "Yes. A loose connection was found in phase B, and the terminal was overheating.", ru: "Да. В фазе B был обнаружен плохой контакт, и клемма перегревалась." },
                { who: "A", en: "Was it serious?", ru: "Это было серьёзно?" },
                { who: "B", en: "It was, but the problem was fixed immediately. The screws were tightened and the temperature was checked again.", ru: "Да, но проблему устранили сразу. Винты затянули и температуру проверили повторно." },
                { who: "A", en: "And what about the insulation?", ru: "А что с изоляцией?" },
                { who: "B", en: "The insulation resistance was tested at 500 volts. The values are within normal limits.", ru: "Сопротивление изоляции проверили при 500 вольтах. Значения в пределах нормы." },
                { who: "A", en: "Good. Will you send the written report?", ru: "Хорошо. Вы пришлёте письменный отчёт?" },
                { who: "B", en: "Yes, the report will be signed today and the test results will be attached.", ru: "Да, отчёт подпишут сегодня, а результаты испытаний будут приложены." }
              ],
              note: "Пассив в отчёте: was inspected, were checked, was found, was fixed, were tightened, were tested."
            },
            {
              title: "Разбор отчёта с руководителем",
              scene: "Руководитель проверяет черновик вашего отчёта.",
              lines: [
                { who: "A", en: "I've read your report. The structure is good, but a few details are missing.", ru: "Я прочитал ваш отчёт. Структура хорошая, но не хватает нескольких деталей." },
                { who: "B", en: "What exactly should be added?", ru: "Что именно нужно добавить?" },
                { who: "A", en: "The date of the inspection is not mentioned. When was the panel inspected?", ru: "Не указана дата проверки. Когда был осмотрен щит?" },
                { who: "B", en: "It was inspected on the twelfth of May, after a power failure.", ru: "Его осмотрели двенадцатого мая, после отключения питания." },
                { who: "A", en: "Add it. And how was the insulation resistance measured?", ru: "Добавьте. А как измеряли сопротивление изоляции?" },
                { who: "B", en: "It was measured with a megohmmeter at 500 volts. The values were within normal limits.", ru: "Его измерили мегаомметром при 500 вольтах. Значения были в пределах нормы." },
                { who: "A", en: "Good. And were the photos attached?", ru: "Хорошо. А фотографии приложены?" },
                { who: "B", en: "Yes, they were attached to the report.", ru: "Да, они приложены к отчёту." },
                { who: "A", en: "Then sign it and send it to the client.", ru: "Тогда подписывайте и отправляйте клиенту." }
              ],
              note: "Вопросы в пассиве: When was the panel inspected? How was it measured? Were the photos attached?"
            }
          ],
          listening: [
            {
              id: "igor-m4-w4-l1",
              title: "Отчёт о проверке щита",
              note: "Слушайте и запишите, что было найдено и какие действия предприняты.",
              script: [
                { en: "The distribution panel was inspected on Monday morning.", ru: "Распределительный щит был осмотрен в понедельник утром." },
                { en: "All connections and the insulation resistance were tested.", ru: "Все соединения и сопротивление изоляции были проверены." },
                { en: "A loose connection was found in phase B and it was fixed immediately.", ru: "В фазе B был обнаружен плохой контакт, и его сразу устранили." },
                { en: "A follow-up inspection was scheduled for next Friday.", ru: "Повторная проверка была назначена на следующую пятницу." }
              ],
              qs: [
                { q: "What was found in phase B?", options: ["A loose connection", "A damaged cable", "A blown fuse"], a: 0, explain: "A loose connection was found in phase B." },
                { q: "When is the follow-up inspection?", options: ["Next Monday", "Next Friday", "Tomorrow morning"], a: 1, explain: "scheduled for next Friday." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The inspection ___ carried out on Monday.", options: ["was", "were", "is"], a: 0, tag: "Past Passive", explain: "The inspection → was carried out." },
            { type: "gap", q: "All connections ___ (to check) yesterday.", a: "were checked", tag: "Past Passive", explain: "connections → were checked." },
            { type: "choice", q: "A loose connection ___ found in the panel.", options: ["was", "were", "did"], a: 0, tag: "Past Passive", explain: "A loose connection → was found." },
            { type: "gap", q: "The report was ___ by the responsible engineer. (подписать)", a: "signed", tag: "Past Passive", explain: "was signed — был подписан." },
            { type: "choice", q: "The terminal screws ___ tightened during the inspection.", options: ["was", "were", "are"], a: 1, tag: "Past Passive", explain: "screws → were tightened." },
            { type: "gap", q: "The insulation resistance is within normal ___ . (пределы)", a: "limits", tag: "Лексика", explain: "within normal limits — в пределах нормы." },
            { type: "translate", q: "Отклонение было обнаружено в фазе B.", a: "A deviation was found in phase B.", accept: ["a deviation was found in phase b"], tag: "Перевод", explain: "was found — было обнаружено." },
            { type: "choice", q: "A follow-up inspection is ___ for Friday.", options: ["schedule", "scheduled", "scheduling"], a: 1, tag: "Лексика", explain: "is scheduled — запланирована." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 4",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "A relay ___ to switch circuits on and off.", options: ["uses", "is used", "is using"], a: 1, tag: "Пассив", explain: "is used — Present Simple Passive." },
          { type: "gap", q: "The wires ___ (to connect) to the terminal block.", a: "are connected", tag: "Пассив", explain: "wires → are connected." },
          { type: "choice", q: "A multimeter is used ___ measuring voltage.", options: ["to", "for", "by"], a: 1, tag: "Пассив", explain: "is used for + V-ing." },
          { type: "gap", q: "A thermal camera is used ___ find hot spots. (to / for)", a: "to", tag: "Пассив", explain: "is used to + глагол." },
          { type: "gap", q: "The ___ stores electrical energy. (конденсатор)", a: "capacitor", tag: "Лексика", explain: "capacitor — конденсатор." },
          { type: "choice", q: "How ___ current does the motor draw?", options: ["many", "much", "lot"], a: 1, tag: "much/many", explain: "current — неисчисляемое → much." },
          { type: "gap", q: "How ___ phases are there in this system? (many/much)", a: "many", tag: "much/many", explain: "phases → many." },
          { type: "choice", q: "There are ___ spare fuses in the box.", options: ["a little", "a few", "much"], a: 1, tag: "much/many", explain: "fuses → a few." },
          { type: "choice", q: "Resistance is measured ___ ohms.", options: ["on", "in", "by"], a: 1, tag: "Измерения", explain: "measured in ohms." },
          { type: "gap", q: "First, ___ the circuit before work. (обесточьте)", a: "de-energize", accept: ["de-energise"], tag: "Лексика", explain: "de-energize — обесточить." },
          { type: "choice", q: "You ___ touch a live conductor.", options: ["mustn't", "don't have to", "should"], a: 0, tag: "Модальные", explain: "Запрет → mustn't." },
          { type: "gap", q: "You ___ wear a helmet on site. It's a regulation. (должны)", a: "must", accept: ["have to"], tag: "Модальные", explain: "must — строгое правило." },
          { type: "choice", q: "The inspection ___ carried out on Monday.", options: ["was", "were", "is"], a: 0, tag: "Past Passive", explain: "The inspection → was carried out." },
          { type: "gap", q: "All connections ___ (to check) yesterday.", a: "were checked", tag: "Past Passive", explain: "connections → were checked." },
          { type: "translate", q: "Отклонение было обнаружено в фазе B.", a: "A deviation was found in phase B.", accept: ["a deviation was found in phase b"], tag: "Перевод", explain: "was found — было обнаружено." }
        ]
      },
      tips: [
        "Называйте компоненты вслух, когда видите щит: relay, contactor, terminal block, busbar, RCD.",
        "О каждом приборе говорите одной фразой: A clamp meter is used for measuring current without breaking the circuit.",
        "Отчёт о проверке состоит из шести блоков — напишите по этому шаблону отчёт о своей последней проверке."
      ]
    },
    {
      id: "m5",
      num: 5,
      title: "Месяц 5. Электротехника: монтаж и неисправности",
      subtitle: "Монтаж и подключение, поиск неисправностей, аварийный вызов клиента, итоговый отчёт",
      goal: "К концу месяца вы отчитываетесь о ходе монтажа в Present Perfect Passive, находите причины неисправностей, спокойно ведёте аварийный звонок и пишете итоговый отчёт с рекомендациями.",
      weeks: [
        {
          id: "m5w1",
          num: 1,
          title: "Неделя 1. Монтаж и подключение",
          focus: "Present Perfect Passive, already / just / yet, 14 слов о монтаже",
          plan: [
            { d: "Пн", t: "Словарь: инструменты и элементы монтажа", m: 20 },
            { d: "Вт", t: "Грамматика: Present Perfect Passive, already / just / yet", m: 20 },
            { d: "Ср", t: "Диалог 1 «Что уже сделано на объекте»", m: 20 },
            { d: "Чт", t: "Аудирование: отчёт о ходе монтажа", m: 15 },
            { d: "Пт", t: "Диалог 2 «Приёмка этапа монтажа» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "mount", ipa: "/maʊnt/", ru: "монтировать, устанавливать", ex: "The cabinet is mounted on the wall.", exRu: "Шкаф смонтирован на стене.", tag: "монтаж" },
            { en: "drill", ipa: "/drɪl/", ru: "дрель; сверлить", ex: "Holes are drilled for the cable entries.", exRu: "Для кабельных вводов сверлят отверстия.", tag: "монтаж" },
            { en: "cable tray", ipa: "/ˈkeɪbl treɪ/", ru: "кабельный лоток", ex: "The cables are laid in a cable tray.", exRu: "Кабели проложены в кабельном лотке.", tag: "монтаж" },
            { en: "cable gland", ipa: "/ˈkeɪbl ɡlænd/", ru: "кабельный ввод, сальник", ex: "Cable glands are tightened to seal the entry.", exRu: "Кабельные вводы затягиваются, чтобы герметизировать вход.", tag: "монтаж" },
            { en: "conduit", ipa: "/ˈkɒndjuɪt/", ru: "труба для прокладки кабеля", ex: "The cables are pulled through the conduit.", exRu: "Кабели протягиваются через трубу.", tag: "монтаж" },
            { en: "wire stripper", ipa: "/ˈwaɪə ˌstrɪpə/", ru: "инструмент для снятия изоляции", ex: "Strip the wire ends with a wire stripper.", exRu: "Снимите изоляцию с концов провода стриппером.", tag: "инструменты" },
            { en: "crimp", ipa: "/krɪmp/", ru: "обжимать (наконечник)", ex: "The lugs are crimped with a crimping tool.", exRu: "Наконечники обжимаются обжимным инструментом.", tag: "монтаж" },
            { en: "ferrule", ipa: "/ˈferuːl/", ru: "наконечник для провода", ex: "Ferrules are fitted on the wire ends.", exRu: "На концы проводов надеваются наконечники.", tag: "монтаж" },
            { en: "terminal", ipa: "/ˈtɜːmɪnl/", ru: "клемма, зажим", ex: "Each wire is connected to its terminal.", exRu: "Каждый провод подключён к своей клемме.", tag: "монтаж" },
            { en: "torque", ipa: "/tɔːk/", ru: "момент затяжки", ex: "The terminals are tightened to the correct torque.", exRu: "Клеммы затягиваются с правильным моментом.", tag: "монтаж" },
            { en: "label", ipa: "/ˈleɪbl/", ru: "маркировать; этикетка", ex: "All cables are labelled clearly.", exRu: "Все кабели чётко промаркированы.", tag: "монтаж" },
            { en: "insulation", ipa: "/ˌɪnsjuˈleɪʃn/", ru: "изоляция", ex: "The insulation has been tested.", exRu: "Изоляция была проверена.", tag: "монтаж" },
            { en: "energize", ipa: "/ˈenədʒaɪz/", ru: "подавать напряжение", ex: "The system has been energized.", exRu: "На систему подано напряжение.", tag: "монтаж" },
            { en: "commission", ipa: "/kəˈmɪʃn/", ru: "вводить в эксплуатацию", ex: "The panel has been commissioned.", exRu: "Щит введён в эксплуатацию.", tag: "монтаж" }
          ],
          grammar: [
            {
              title: "Present Perfect Passive: что уже сделано",
              text: "have / has been + третья форма глагола (V3).\nThe panel has been mounted.\nThe cables have been connected.\nThe system hasn't been energized yet.\n? Has the insulation been tested? — Yes, it has.\n\nУпотребляем, когда результат работы важен сейчас: already, just, yet, so far, this week.",
              table: {
                head: ["Актив (Present Perfect)", "Пассив (Present Perfect Passive)"],
                rows: [
                  ["We have installed the panel.", "The panel has been installed."],
                  ["They have tested the cables.", "The cables have been tested."],
                  ["I have not signed the report yet.", "The report has not been signed yet."]
                ]
              },
              tip: "has been + V3 — для единственного числа, have been + V3 — для множественного."
            },
            {
              title: "already, just, yet в пассиве",
              text: "The work has already been finished. (уже)\nThe report has just been signed. (только что)\nThe system hasn't been energized yet. (ещё не)\nHave the labels been checked yet? (уже? — в вопросе)\n\nМесто: already и just — после has/have, yet — в конце предложения.",
              table: {
                head: ["Слово", "Где стоит", "Пример"],
                rows: [
                  ["already", "после has / have", "The cables have already been labelled."],
                  ["just", "после has / have", "The panel has just been mounted."],
                  ["yet", "в конце", "The insulation hasn't been tested yet."]
                ]
              },
              tip: "Сравните: The panel is mounted (факт) — The panel has just been mounted (результат только что)."
            }
          ],
          dialogues: [
            {
              title: "Что уже сделано на объекте",
              scene: "Руководитель проекта спрашивает, на каком этапе монтаж.",
              lines: [
                { who: "A", en: "How is the installation going? What has been done so far?", ru: "Как идёт монтаж? Что уже сделано на данный момент?" },
                { who: "B", en: "The cabinet has already been mounted on the wall.", ru: "Шкаф уже смонтирован на стене." },
                { who: "A", en: "Good. Have the cable trays been installed?", ru: "Хорошо. Кабельные лотки установлены?" },
                { who: "B", en: "Yes, they have. The cables have been laid in the trays and pulled through the conduits.", ru: "Да. Кабели проложены в лотках и протянуты через трубы." },
                { who: "A", en: "And the connections?", ru: "А соединения?" },
                { who: "B", en: "The ferrules have just been fitted and the lugs have been crimped.", ru: "Только что установлены наконечники и обжаты кабельные наконечники." },
                { who: "A", en: "Has the insulation been tested yet?", ru: "Изоляция уже проверена?" },
                { who: "B", en: "Not yet. It will be tested tomorrow before we energize the system.", ru: "Ещё нет. Её проверят завтра, перед подачей напряжения." },
                { who: "A", en: "Good. Keep me updated.", ru: "Хорошо. Держите меня в курсе." }
              ],
              note: "Отчёт о ходе работ строится на Present Perfect Passive: has been mounted, have been laid, haven't been tested yet."
            },
            {
              title: "Приёмка этапа монтажа",
              scene: "Вы сдаёте этап монтажа представителю заказчика.",
              lines: [
                { who: "A", en: "Before we accept this stage, show me what has been completed.", ru: "Прежде чем принять этап, покажите, что выполнено." },
                { who: "B", en: "Of course. All cable entries have been sealed with cable glands.", ru: "Конечно. Все кабельные вводы герметизированы сальниками." },
                { who: "A", en: "And the terminals? Have they been tightened?", ru: "А клеммы? Они затянуты?" },
                { who: "B", en: "Yes, every terminal has been tightened to the required torque.", ru: "Да, каждая клемма затянута с требуемым моментом." },
                { who: "A", en: "Have all cables been labelled?", ru: "Все кабели промаркированы?" },
                { who: "B", en: "They have. Each cable has a label with its number and destination.", ru: "Да. На каждом кабеле есть бирка с номером и назначением." },
                { who: "A", en: "Good. And when will the system be commissioned?", ru: "Хорошо. А когда система будет введена в эксплуатацию?" },
                { who: "B", en: "The insulation has already been tested, so we can energize the panel on Friday.", ru: "Изоляция уже проверена, поэтому мы можем подать напряжение на щит в пятницу." }
              ],
              note: "Have all cables been labelled? — вопрос в Present Perfect Passive: have/has + подлежащее + been + V3."
            }
          ],
          listening: [
            {
              id: "igor-m5-w1-l1",
              title: "Отчёт о ходе монтажа",
              note: "Слушайте и запишите, что уже сделано и что ещё нет.",
              script: [
                { en: "The new distribution panel has been mounted and all cables have been laid.", ru: "Новый распределительный щит смонтирован, все кабели проложены." },
                { en: "The cable glands have been tightened, but the insulation has not been tested yet.", ru: "Кабельные вводы затянуты, но изоляция ещё не проверена." },
                { en: "All wires have just been labelled.", ru: "Все провода только что промаркированы." },
                { en: "The system will be energized on Wednesday after the inspection.", ru: "Напряжение на систему подадут в среду после проверки." }
              ],
              qs: [
                { q: "What has NOT been done yet?", options: ["The cables have not been laid", "The insulation has not been tested", "The wires have not been labelled"], a: 1, explain: "the insulation has not been tested yet." },
                { q: "When will the system be energized?", options: ["On Wednesday", "On Friday", "Tomorrow morning"], a: 0, explain: "energized on Wednesday after the inspection." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The panel ___ mounted on the wall.", options: ["has been", "have been", "was been"], a: 0, tag: "Пассив", explain: "The panel → has been mounted." },
            { type: "gap", q: "The cables ___ (to connect) to the terminals.", a: "have been connected", tag: "Пассив", explain: "cables → have been connected." },
            { type: "choice", q: "The system hasn't been ___ yet.", options: ["energize", "energizing", "energized"], a: 2, tag: "Пассив", explain: "hasn't been + V3: energized." },
            { type: "gap", q: "The holes ___ (to drill) for the cable entries.", a: "have been drilled", tag: "Пассив", explain: "holes → have been drilled." },
            { type: "choice", q: "The lugs ___ crimped with a crimping tool.", options: ["have been", "has been", "have"], a: 0, tag: "Пассив", explain: "The lugs → have been crimped." },
            { type: "gap", q: "The terminals are tightened to the correct ___ . (момент затяжки)", a: "torque", tag: "Лексика", explain: "torque — момент затяжки." },
            { type: "translate", q: "Щит уже смонтирован.", a: "The panel has already been mounted.", accept: ["the panel has been mounted already", "the panel has already been mounted"], tag: "Перевод", explain: "already ставится после has." },
            { type: "choice", q: "___ the insulation been tested yet?", options: ["Has", "Have", "Is"], a: 0, tag: "Пассив", explain: "The insulation → Has ... been tested?" }
          ]
        },
        {
          id: "m5w2",
          num: 2,
          title: "Неделя 2. Поиск неисправностей",
          focus: "First Conditional, unless, 14 слов о неисправностях",
          plan: [
            { d: "Пн", t: "Словарь: симптомы, причины, неисправные элементы", m: 20 },
            { d: "Вт", t: "Грамматика: if + Present, will / may / can; unless", m: 20 },
            { d: "Ср", t: "Диалог 1 «Автомат постоянно выбивает»", m: 20 },
            { d: "Чт", t: "Аудирование: описание симптомов", m: 15 },
            { d: "Пт", t: "Диалог 2 «Плавающая неисправность» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "malfunction", ipa: "/ˌmælˈfʌŋkʃn/", ru: "сбой, неисправность", ex: "A malfunction can stop the whole line.", exRu: "Сбой может остановить всю линию.", tag: "неисправности" },
            { en: "symptom", ipa: "/ˈsɪmptəm/", ru: "признак, симптом", ex: "Note the symptoms before you open the panel.", exRu: "Запишите признаки, прежде чем открыть щит.", tag: "неисправности" },
            { en: "diagnostic", ipa: "/ˌdaɪəɡˈnɒstɪk/", ru: "диагностический", ex: "Run a diagnostic test first.", exRu: "Сначала запустите диагностический тест.", tag: "неисправности" },
            { en: "eliminate", ipa: "/ɪˈlɪmɪneɪt/", ru: "исключать, устранять", ex: "Eliminate the simplest causes first.", exRu: "Сначала исключите самые простые причины.", tag: "неисправности" },
            { en: "isolate", ipa: "/ˈaɪsəleɪt/", ru: "изолировать, отключать", ex: "Isolate the faulty circuit before testing.", exRu: "Отключите неисправную цепь перед проверкой.", tag: "неисправности" },
            { en: "locate", ipa: "/ləʊˈkeɪt/", ru: "найти, определить место", ex: "We need to locate the break in the cable.", exRu: "Нам нужно найти место обрыва в кабеле.", tag: "неисправности" },
            { en: "intermittent", ipa: "/ˌɪntəˈmɪtənt/", ru: "периодический, плавающий", ex: "It's an intermittent fault; it comes and goes.", exRu: "Это плавающая неисправность: она то появляется, то исчезает.", tag: "неисправности" },
            { en: "corroded", ipa: "/kəˈrəʊdɪd/", ru: "окисленный, корродированный", ex: "The contacts are corroded.", exRu: "Контакты окислены.", tag: "неисправности" },
            { en: "burnt", ipa: "/bɜːnt/", ru: "обгоревший, перегоревший", ex: "The fuse is burnt out.", exRu: "Предохранитель перегорел.", tag: "неисправности" },
            { en: "faulty", ipa: "/ˈfɔːlti/", ru: "неисправный", ex: "Replace the faulty component.", exRu: "Замените неисправный компонент.", tag: "неисправности" },
            { en: "tripped", ipa: "/trɪpt/", ru: "сработавший (об автомате)", ex: "The breaker has tripped again.", exRu: "Автомат снова сработал.", tag: "неисправности" },
            { en: "overheating", ipa: "/ˌəʊvəˈhiːtɪŋ/", ru: "перегрев", ex: "Overheating is often caused by a loose connection.", exRu: "Перегрев часто вызван плохим контактом.", tag: "неисправности" },
            { en: "voltage drop", ipa: "/ˈvəʊltɪdʒ drɒp/", ru: "падение напряжения", ex: "A voltage drop can indicate a bad contact.", exRu: "Падение напряжения может указывать на плохой контакт.", tag: "неисправности" },
            { en: "root cause", ipa: "/ˌruːt ˈkɔːz/", ru: "первопричина", ex: "Find the root cause, not just the symptom.", exRu: "Найдите первопричину, а не только симптом.", tag: "неисправности" }
          ],
          grammar: [
            {
              title: "First Conditional: if + Present Simple, will / may / can",
              text: "Реальное условие в будущем.\nIf the breaker trips again, we will replace it.\nIf you test the voltage, you will find the break.\nIf the cable is damaged, it may cause a short circuit.\nIf that doesn't help, call me.\n\nПосле if — Present Simple, никогда не will: If it will rain — ошибка.",
              table: {
                head: ["Условие (if + Present Simple)", "Результат (will / may / can + глагол)"],
                rows: [
                  ["If the breaker trips again,", "we will replace it."],
                  ["If you test the voltage,", "you will find the break."],
                  ["If the contacts are corroded,", "the resistance may increase."]
                ]
              },
              tip: "Порядок частей можно менять: We will replace the breaker if it trips again. (запятая не нужна)."
            },
            {
              title: "unless = if not; when vs if",
              text: "unless — «если не»: Unless we fix the root cause, the problem will come back. (= If we don't fix the root cause, ...)\n\nwhen — «когда» (регулярно, точно): When the breaker trips, check the load first.\nif — «если» (условие): If the breaker trips again, call me.",
              table: {
                head: ["Слово", "Значение", "Пример"],
                rows: [
                  ["if ... not", "если не", "If you don't isolate the circuit, it is dangerous."],
                  ["unless", "если не", "Unless you isolate the circuit, don't touch the wires."],
                  ["when", "когда (всегда)", "When the machine stops, note the symptoms."]
                ]
              },
              tip: "unless уже содержит отрицание: не пишите unless ... not."
            }
          ],
          dialogues: [
            {
              title: "Автомат постоянно выбивает",
              scene: "Оператор с завода звонит инженеру: автомат срабатывает каждое утро.",
              lines: [
                { who: "A", en: "Our main breaker trips every morning at about nine o'clock.", ru: "Наш главный автомат срабатывает каждое утро около девяти." },
                { who: "B", en: "When it trips, does it happen when the machines start?", ru: "Когда он срабатывает, это происходит при запуске оборудования?" },
                { who: "A", en: "Yes, exactly when the second line starts.", ru: "Да, ровно когда запускается вторая линия." },
                { who: "B", en: "Then the problem is probably an overload. If the load is too high, the breaker will trip.", ru: "Тогда проблема, вероятно, в перегрузке. Если нагрузка слишком высока, автомат сработает." },
                { who: "A", en: "What should we do?", ru: "Что нам делать?" },
                { who: "B", en: "First, measure the current on each phase. If one phase is overloaded, we will redistribute the load.", ru: "Сначала измерьте ток на каждой фазе. Если одна фаза перегружена, мы перераспределим нагрузку." },
                { who: "A", en: "Could it be a faulty breaker?", ru: "Это может быть неисправный автомат?" },
                { who: "B", en: "It's possible, but we will check the load first. Unless we find the root cause, the problem will come back.", ru: "Возможно, но сначала проверим нагрузку. Если мы не найдём первопричину, проблема вернётся." },
                { who: "A", en: "Okay, we'll measure the current and send you the readings.", ru: "Хорошо, измерим ток и пришлём вам показания." }
              ],
              note: "Диагностика по телефону: вопрос о симптоме → гипотеза (probably) → первое действие → условие (if / unless)."
            },
            {
              title: "Плавающая неисправность",
              scene: "Вы на объекте: свет в цехе иногда мигает, но при вас всё работает.",
              lines: [
                { who: "A", en: "The lights flicker, but only when the big press is working.", ru: "Свет мигает, но только когда работает большой пресс." },
                { who: "B", en: "That's an intermittent fault. It usually means a loose or corroded contact.", ru: "Это плавающая неисправность. Обычно это означает ослабленный или окисленный контакт." },
                { who: "A", en: "Where should we look first?", ru: "Где искать в первую очередь?" },
                { who: "B", en: "If the press causes a voltage drop, the fault is probably in the feeder panel.", ru: "Если пресс вызывает падение напряжения, неисправность, вероятно, в питающем щите." },
                { who: "A", en: "Can we test it without stopping the line?", ru: "Можем проверить, не останавливая линию?" },
                { who: "B", en: "We can measure the voltage with a clamp meter. If the reading changes when the press starts, we have found the symptom.", ru: "Можем измерить напряжение клещами. Если показание изменится при запуске пресса, мы нашли симптом." },
                { who: "A", en: "And then?", ru: "И что дальше?" },
                { who: "B", en: "When the line stops for lunch, we will isolate the panel, inspect the terminals and replace any burnt or corroded parts.", ru: "Когда линия остановится на обед, мы отключим щит, осмотрим клеммы и заменим обгоревшие или окисленные детали." },
                { who: "A", en: "Good plan. Let's find the root cause.", ru: "Хороший план. Найдём первопричину." }
              ],
              note: "When — регулярное действие (каждый раз при запуске пресса), if — условие."
            }
          ],
          listening: [
            {
              id: "igor-m5-w2-l1",
              title: "Описание симптомов неисправности",
              note: "Слушайте и запишите, когда появляется неисправность и что подозревает инженер.",
              script: [
                { en: "Every time the compressor starts, the voltage in phase A drops by ten percent.", ru: "Каждый раз, когда запускается компрессор, напряжение в фазе A падает на десять процентов." },
                { en: "The contacts in the feeder panel look corroded.", ru: "Контакты в питающем щите выглядят окисленными." },
                { en: "If the contacts are cleaned, the voltage drop will probably disappear.", ru: "Если контакты почистить, падение напряжения, вероятно, исчезнет." },
                { en: "If the problem continues, we will replace the whole terminal block.", ru: "Если проблема сохранится, мы заменим всю клеммную колодку." }
              ],
              qs: [
                { q: "When does the voltage drop?", options: ["When the compressor starts", "Every morning at nine", "When the lights flicker"], a: 0, explain: "Every time the compressor starts." },
                { q: "What does the engineer suspect?", options: ["A faulty compressor", "Corroded contacts in the feeder panel", "A burnt fuse"], a: 1, explain: "The contacts in the feeder panel look corroded." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "If the breaker ___ again, we will replace it.", options: ["trips", "will trip", "trip"], a: 0, tag: "Условные", explain: "После if — Present Simple: trips." },
            { type: "gap", q: "If you test the voltage, you ___ (to find) the break.", a: "will find", tag: "Условные", explain: "Результат → will find." },
            { type: "choice", q: "___ we fix the root cause, the problem will come back.", options: ["If", "Unless", "When"], a: 1, tag: "Условные", explain: "unless = if not — если не..." },
            { type: "gap", q: "If the cable is damaged, it ___ cause a short circuit. (модальный глагол возможности)", a: "may", accept: ["can", "could", "might"], tag: "Условные", explain: "may / can cause — может вызвать." },
            { type: "choice", q: "First, note the ___ : what exactly happens and when?", options: ["symptoms", "symptom", "symptomatic"], a: 0, tag: "Лексика", explain: "symptoms — признаки, симптомы." },
            { type: "gap", q: "It's an ___ fault; it comes and goes. (периодический, плавающий)", a: "intermittent", tag: "Лексика", explain: "intermittent — плавающий." },
            { type: "translate", q: "Замените неисправный компонент.", a: "Replace the faulty component.", accept: ["replace the faulty component"], tag: "Перевод", explain: "faulty — неисправный." },
            { type: "choice", q: "The contacts are ___ , so the connection is poor.", options: ["corrode", "corroded", "corrosion"], a: 1, tag: "Лексика", explain: "corroded — окисленные." }
          ]
        },
        {
          id: "m5w3",
          num: 3,
          title: "Неделя 3. Аварийный вызов клиента",
          focus: "Gerund после предлогов, 14 слов об аварийном вызове",
          plan: [
            { d: "Пн", t: "Словарь: отключение, дежурство, время реакции", m: 20 },
            { d: "Вт", t: "Грамматика: герундий после предлогов", m: 20 },
            { d: "Ср", t: "Диалог 1 «Аварийный звонок клиента»", m: 20 },
            { d: "Чт", t: "Аудирование: звонок на горячую линию", m: 15 },
            { d: "Пт", t: "Диалог 2 «Диагностика по телефону» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "outage", ipa: "/ˈaʊtɪdʒ/", ru: "отключение, перебой в электроснабжении", ex: "The outage affected three workshops.", exRu: "Отключение затронуло три цеха.", tag: "авария" },
            { en: "blackout", ipa: "/ˈblækaʊt/", ru: "полное отключение света", ex: "A blackout stopped the production line.", exRu: "Полное отключение света остановило производственную линию.", tag: "авария" },
            { en: "on-call", ipa: "/ˌɒn ˈkɔːl/", ru: "дежурный (на связи)", ex: "The on-call engineer answers within ten minutes.", exRu: "Дежурный инженер отвечает в течение десяти минут.", tag: "авария" },
            { en: "respond", ipa: "/rɪˈspɒnd/", ru: "реагировать, отвечать", ex: "We respond to emergency calls within an hour.", exRu: "Мы реагируем на аварийные вызовы в течение часа.", tag: "авария" },
            { en: "response time", ipa: "/rɪˈspɒns taɪm/", ru: "время реакции", ex: "Our response time is two hours.", exRu: "Наше время реакции — два часа.", tag: "авария" },
            { en: "priority", ipa: "/praɪˈɒrəti/", ru: "приоритет", ex: "Safety is our top priority.", exRu: "Безопасность — наш главный приоритет.", tag: "авария" },
            { en: "backup generator", ipa: "/ˈbækʌp ˌdʒenəreɪtə/", ru: "резервный генератор", ex: "The backup generator starts automatically.", exRu: "Резервный генератор запускается автоматически.", tag: "авария" },
            { en: "restoration", ipa: "/ˌrestəˈreɪʃn/", ru: "восстановление", ex: "The restoration of power took forty minutes.", exRu: "Восстановление электропитания заняло сорок минут.", tag: "авария" },
            { en: "caller", ipa: "/ˈkɔːlə/", ru: "звонящий", ex: "Ask the caller what happened before the outage.", exRu: "Спросите звонящего, что произошло перед отключением.", tag: "авария" },
            { en: "calm", ipa: "/kɑːm/", ru: "спокойный; успокаивать", ex: "Keep the caller calm and ask clear questions.", exRu: "Сохраняйте спокойствие звонящего и задавайте чёткие вопросы.", tag: "авария" },
            { en: "reassure", ipa: "/ˌriːəˈʃʊə/", ru: "заверить, успокоить", ex: "Reassure the client that help is on the way.", exRu: "Заверьте клиента, что помощь уже в пути.", tag: "авария" },
            { en: "dispatch", ipa: "/dɪˈspætʃ/", ru: "направить, отправить", ex: "A technician is dispatched to the site.", exRu: "На объект направляется техник.", tag: "авария" },
            { en: "escalate", ipa: "/ˈeskəleɪt/", ru: "передать выше, эскалировать", ex: "Escalate the issue to the shift supervisor.", exRu: "Передайте вопрос старшему смены.", tag: "авария" },
            { en: "ETA", ipa: "/ˌiː tiː ˈeɪ/", ru: "расчётное время прибытия", ex: "What's your ETA?", exRu: "Какое ваше расчётное время прибытия?", tag: "авария" }
          ],
          grammar: [
            {
              title: "Герундий после предлогов",
              text: "После предлога (after, before, without, by, for, on, of, instead of, in case of) глагол получает -ing.\nAfter receiving the call, note the time and address.\nBefore switching on the backup generator, check the fuel level.\nDon't start troubleshooting without isolating the circuit.\nYou can find the fault by checking each circuit one by one.\nInstead of resetting the breaker, find the cause.",
              table: {
                head: ["Предлог", "Пример с герундием", "Перевод"],
                rows: [
                  ["after", "After checking the panel, he signed the report.", "после того как проверил"],
                  ["before", "Before starting work, read the permit.", "перед тем как начать"],
                  ["without", "Never open the panel without switching off the power.", "не ... не"],
                  ["by", "You can locate the break by testing each section.", "путём, с помощью"],
                  ["instead of", "Instead of calling a technician, check the fuse first.", "вместо того чтобы"]
                ]
              },
              tip: "Сравните: Thank you for calling us (for + V-ing) — I'm calling to report a fault (цель → to + V)."
            },
            {
              title: "Фразы для аварийного звонка",
              text: "Thank you for calling our technical support. How can I help you?\nI'm calling about a power outage at our plant.\nCould you describe what happened before the blackout?\nPlease stay calm. Help is on the way.\nAn engineer will be dispatched within an hour.\nWe'll keep you updated.",
              tip: "Три вопроса при аварийном звонке: What happened? When did it start? Did anything change before the outage?"
            }
          ],
          dialogues: [
            {
              title: "Аварийный звонок клиента",
              scene: "Клиент звонит на горячую линию: на заводе погас свет.",
              lines: [
                { who: "A", en: "Thank you for calling our technical support. How can I help you?", ru: "Спасибо, что позвонили в нашу техподдержку. Чем могу помочь?" },
                { who: "B", en: "This is a power outage at our plant. Everything has stopped!", ru: "У нас на заводе отключение электричества. Всё остановилось!" },
                { who: "A", en: "I understand. Please stay calm. What is your name and the address of the plant?", ru: "Понимаю. Пожалуйста, сохраняйте спокойствие. Ваше имя и адрес завода?" },
                { who: "B", en: "Ivan Petrov, Zavodskaya Street, twelve. The blackout started five minutes ago.", ru: "Иван Петров, Заводская улица, двенадцать. Отключение началось пять минут назад." },
                { who: "A", en: "Thank you. Could you describe what happened before the blackout? Did you hear any noise?", ru: "Спасибо. Опишите, что произошло перед отключением. Был ли какой-нибудь шум?" },
                { who: "B", en: "Yes, there was a loud bang from the switch room.", ru: "Да, из распределительного помещения был громкий хлопок." },
                { who: "A", en: "I see. Don't touch the equipment. Is the backup generator running?", ru: "Понятно. Не трогайте оборудование. Резервный генератор работает?" },
                { who: "B", en: "No, it hasn't started.", ru: "Нет, он не запустился." },
                { who: "A", en: "Then we'll escalate this call to our on-call engineer. A technician is dispatched to your site. ETA is forty minutes.", ru: "Тогда передам вызов дежурному инженеру. На ваш объект направлен техник. Расчётное время прибытия — сорок минут." },
                { who: "B", en: "Thank you. Please hurry.", ru: "Спасибо. Пожалуйста, поторопитесь." }
              ],
              note: "Герундий после предлогов: Thank you for calling, before the blackout, without touching, after receiving."
            },
            {
              title: "Диагностика по телефону",
              scene: "Инженер помогает клиенту по телефону до приезда бригады.",
              lines: [
                { who: "A", en: "While we are waiting for the technician, can we check a few things together?", ru: "Пока мы ждём техника, можем проверить пару вещей вместе?" },
                { who: "B", en: "Yes, of course. What should I do?", ru: "Да, конечно. Что мне делать?" },
                { who: "A", en: "Before touching anything, make sure the main switch is off.", ru: "Прежде чем что-либо трогать, убедитесь, что главный рубильник выключен." },
                { who: "B", en: "It's off. What's next?", ru: "Он выключен. Что дальше?" },
                { who: "A", en: "Check the generator by looking at the control panel. Is there a red light?", ru: "Проверьте генератор, посмотрев на панель управления. Есть красный индикатор?" },
                { who: "B", en: "Yes, the red light is on.", ru: "Да, красный индикатор горит." },
                { who: "A", en: "That means the generator has a fault. Don't try to start it again without checking the fuel and the battery.", ru: "Это значит, что у генератора неисправность. Не пытайтесь запустить его снова, не проверив топливо и аккумулятор." },
                { who: "B", en: "Okay. Should I write everything down?", ru: "Хорошо. Мне всё записывать?" },
                { who: "A", en: "Yes. After writing down the readings, send them to me by email. Reassure your team: they will have power within two hours.", ru: "Да. Записав показания, пришлите их мне на почту. Успокойте команду: электричество будет через два часа." }
              ],
              note: "for + V-ing (waiting for), before + V-ing (touching), by + V-ing (looking), after + V-ing (writing)."
            }
          ],
          listening: [
            {
              id: "igor-m5-w3-l1",
              title: "Звонок на горячую линию",
              note: "Слушайте и запишите, что случилось и когда приедет техник.",
              script: [
                { en: "Thank you for calling technical support. This is Alex.", ru: "Спасибо, что позвонили в техподдержку. Это Алекс." },
                { en: "We have a blackout at the warehouse, and the backup generator hasn't started.", ru: "У нас отключение света на складе, а резервный генератор не запустился." },
                { en: "A technician has been dispatched to your site.", ru: "На ваш объект направлен техник." },
                { en: "His ETA is thirty minutes. Please do not touch the main panel before he arrives.", ru: "Его расчётное время прибытия — тридцать минут. Пожалуйста, не трогайте главный щит до его приезда." }
              ],
              qs: [
                { q: "What happened at the warehouse?", options: ["A blackout and the generator hasn't started", "A fire in the switch room", "A broken backup generator only"], a: 0, explain: "a blackout at the warehouse, and the backup generator hasn't started." },
                { q: "When will the technician arrive?", options: ["In about an hour", "In about thirty minutes", "Tomorrow morning"], a: 1, explain: "His ETA is thirty minutes." }
              ]
            }
          ],
          quiz: [
            { type: "gap", q: "___ receiving the call, write down the time and address. (После)", a: "after", tag: "Герундий", explain: "After receiving — после получения." },
            { type: "choice", q: "Don't touch the panel without ___ the circuit.", options: ["isolate", "isolating", "isolated"], a: 1, tag: "Герундий", explain: "without + V-ing." },
            { type: "gap", q: "You can find the fault by ___ (to check) each circuit one by one.", a: "checking", tag: "Герундий", explain: "by + V-ing — путём проверки." },
            { type: "choice", q: "Thank you for ___ us.", options: ["call", "calling", "called"], a: 1, tag: "Герундий", explain: "for + V-ing: for calling." },
            { type: "gap", q: "Instead of ___ (to reset) the breaker, find the cause.", a: "resetting", tag: "Герундий", explain: "instead of + V-ing." },
            { type: "choice", q: "Before ___ the backup generator, check the fuel level.", options: ["start", "starting", "started"], a: 1, tag: "Герундий", explain: "before + V-ing." },
            { type: "translate", q: "Каково расчётное время прибытия?", a: "What is your ETA?", accept: ["what's your eta", "what is your eta"], tag: "Перевод", explain: "ETA — estimated time of arrival." },
            { type: "choice", q: "A technician ___ to the site immediately.", options: ["dispatch", "is dispatched", "dispatches"], a: 1, tag: "Пассив", explain: "is dispatched — направляется." }
          ]
        },
        {
          id: "m5w4",
          num: 4,
          title: "Неделя 4. Итоговый отчёт и рекомендации",
          focus: "Связки причины и следствия, рекомендации в отчёте, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: рекомендации, причины, план мероприятий", m: 20 },
            { d: "Вт", t: "Грамматика: because / therefore / due to / lead to; recommend + V-ing", m: 20 },
            { d: "Ср", t: "Диалог 1 «Презентация итогового отчёта клиенту»", m: 20 },
            { d: "Чт", t: "Аудирование: итоги проекта и рекомендации", m: 15 },
            { d: "Пт", t: "Диалог 2 «Обсуждаем план мероприятий» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 5", m: 30 }
          ],
          vocab: [
            { en: "recommendation", ipa: "/ˌrekəmenˈdeɪʃn/", ru: "рекомендация", ex: "The report includes three recommendations.", exRu: "Отчёт включает три рекомендации.", tag: "отчёт" },
            { en: "due to", ipa: "/ˈdjuː tə/", ru: "из-за, вследствие", ex: "The failure was due to a loose connection.", exRu: "Отказ произошёл из-за плохого контакта.", tag: "связки" },
            { en: "therefore", ipa: "/ˈðeəfɔː/", ru: "следовательно, поэтому", ex: "The cable was damaged; therefore, it was replaced.", exRu: "Кабель был повреждён; поэтому его заменили.", tag: "связки" },
            { en: "as a result", ipa: "/əz ə rɪˈzʌlt/", ru: "в результате", ex: "As a result, downtime was reduced by half.", exRu: "В результате простой сократился вдвое.", tag: "связки" },
            { en: "consequently", ipa: "/ˈkɒnsɪkwəntli/", ru: "следовательно, в результате", ex: "The contacts were corroded; consequently, the resistance increased.", exRu: "Контакты были окислены; вследствие этого сопротивление выросло.", tag: "связки" },
            { en: "lead to", ipa: "/ˈliːd tuː/", ru: "приводить к", ex: "Poor maintenance leads to failures.", exRu: "Плохое обслуживание приводит к отказам.", tag: "связки" },
            { en: "result in", ipa: "/rɪˈzʌlt ɪn/", ru: "приводить к, иметь результатом", ex: "Overheating results in insulation damage.", exRu: "Перегрев приводит к повреждению изоляции.", tag: "связки" },
            { en: "prevention", ipa: "/prɪˈvenʃn/", ru: "предотвращение", ex: "Prevention is cheaper than repair.", exRu: "Предотвратить дешевле, чем ремонтировать.", tag: "отчёт" },
            { en: "carry out", ipa: "/ˌkæri ˈaʊt/", ru: "выполнять, проводить", ex: "The recommendations were carried out in two weeks.", exRu: "Рекомендации были выполнены за две недели.", tag: "отчёт" },
            { en: "improvement", ipa: "/ɪmˈpruːvmənt/", ru: "улучшение", ex: "The report suggests two improvements.", exRu: "Отчёт предлагает два улучшения.", tag: "отчёт" },
            { en: "action plan", ipa: "/ˈækʃn plæn/", ru: "план мероприятий", ex: "We drew up an action plan with clear deadlines.", exRu: "Мы составили план мероприятий с чёткими сроками.", tag: "отчёт" },
            { en: "handover", ipa: "/ˈhændəʊvə/", ru: "сдача объекта, передача", ex: "The handover package includes drawings and test reports.", exRu: "Пакет при сдаче объекта включает чертежи и протоколы испытаний.", tag: "отчёт" },
            { en: "as-built drawings", ipa: "/ˌæz bɪlt ˈdrɔːɪŋz/", ru: "исполнительные схемы", ex: "As-built drawings are attached to the report.", exRu: "Исполнительные схемы приложены к отчёту.", tag: "отчёт" },
            { en: "further", ipa: "/ˈfɜːðə/", ru: "дальнейший, дополнительный", ex: "No further action is required.", exRu: "Дополнительных действий не требуется.", tag: "отчёт" }
          ],
          grammar: [
            {
              title: "Связки причины и следствия",
              text: "Причина: because + предложение; due to + существительное.\nThe cable failed because it was damaged. = The cable failed due to damage.\n\nСледствие: so, therefore, as a result, consequently.\nThe cable was damaged, so it was replaced.\nThe cable was damaged; therefore, it was replaced.\nAs a result, downtime was reduced by half.\n\nГлаголы: lead to + существительное, result in + существительное.\nPoor maintenance leads to failures. Overheating results in insulation damage.",
              table: {
                head: ["Связка", "Что присоединяет", "Пример"],
                rows: [
                  ["because", "предложение (подлежащее + глагол)", "The breaker tripped because the load was too high."],
                  ["due to", "существительное", "The outage was due to a damaged cable."],
                  ["therefore / as a result", "новое предложение", "The contacts were corroded; therefore, they were replaced."],
                  ["lead to / result in", "+ существительное", "Overheating leads to insulation damage."]
                ]
              },
              tip: "due to + существительное, because + предложение. Не смешивайте: due to the load was high — ошибка."
            },
            {
              title: "Как давать рекомендации в отчёте",
              text: "We recommend replacing the old switchgear.\nWe recommend inspecting the panel every six months.\nThe client should install an RCD.\nIt is advisable to keep spare fuses in stock.\nAnnual inspection is recommended.\n\nПосле recommend — глагол с -ing (или that + подлежащее + should).",
              table: {
                head: ["Конструкция", "Пример", "Перевод"],
                rows: [
                  ["recommend + V-ing", "We recommend replacing the cable.", "рекомендуем заменить"],
                  ["recommend that ... should", "We recommend that the client should install an RCD.", "рекомендуем клиенту установить"],
                  ["should + V", "The panel should be inspected every year.", "следует проверять"],
                  ["It is advisable to + V", "It is advisable to keep spare parts in stock.", "целесообразно держать"]
                ]
              },
              tip: "В отчёте рекомендации звучат объективно: We recommend..., It is advisable..., ... is recommended."
            }
          ],
          dialogues: [
            {
              title: "Презентация итогового отчёта клиенту",
              scene: "Вы представляете заказчику итоговый отчёт после модернизации щита.",
              lines: [
                { who: "A", en: "Thank you for the report. Could you summarise the main findings?", ru: "Спасибо за отчёт. Не могли бы вы кратко изложить основные выводы?" },
                { who: "B", en: "Certainly. The failures were caused by two problems.", ru: "Конечно. Отказы были вызваны двумя проблемами." },
                { who: "A", en: "What were they?", ru: "Какими же?" },
                { who: "B", en: "First, the contacts in phase B were corroded. Second, the load was unbalanced.", ru: "Во-первых, контакты в фазе B были окислены. Во-вторых, нагрузка была несбалансированной." },
                { who: "A", en: "And what do you recommend?", ru: "И что вы рекомендуете?" },
                { who: "B", en: "We recommend replacing the terminal block and redistributing the load between the phases. As a result, the risk of overheating will be much lower.", ru: "Мы рекомендуем заменить клеммную колодку и перераспределить нагрузку между фазами. В результате риск перегрева станет намного ниже." },
                { who: "A", en: "When can these works be carried out?", ru: "Когда можно выполнить эти работы?" },
                { who: "B", en: "The action plan is attached. The replacement can be done next weekend; it will take about four hours.", ru: "План мероприятий приложен. Замену можно выполнить в следующие выходные; это займёт около четырёх часов." },
                { who: "A", en: "Good. And the handover documents?", ru: "Хорошо. А документы для сдачи?" },
                { who: "B", en: "The as-built drawings and test reports are already in the handover package. No further action is required from your side.", ru: "Исполнительные схемы и протоколы испытаний уже в пакете документов. С вашей стороны дополнительных действий не требуется." }
              ],
              note: "Структура презентации отчёта: findings (что нашли) → cause (почему) → recommendation (что делать) → action plan (когда и сколько)."
            },
            {
              title: "Обсуждаем план мероприятий",
              scene: "Руководитель заказчика уточняет сроки и стоимость рекомендаций.",
              lines: [
                { who: "A", en: "We've read your recommendations. Why is the terminal replacement so urgent?", ru: "Мы прочитали ваши рекомендации. Почему замена клеммной колодки так срочна?" },
                { who: "B", en: "Because the overheating is getting worse. If we don't replace it now, it may lead to a fire.", ru: "Потому что перегрев усиливается. Если не заменить её сейчас, это может привести к пожару." },
                { who: "A", en: "I see. What about the load redistribution?", ru: "Понятно. А перераспределение нагрузки?" },
                { who: "B", en: "It can be done during the same weekend. Therefore, the total downtime will be only four hours.", ru: "Его можно сделать в те же выходные. Следовательно, общий простой составит всего четыре часа." },
                { who: "A", en: "And prevention — what do you suggest for the future?", ru: "А предотвращение — что вы предлагаете на будущее?" },
                { who: "B", en: "We recommend a thermographic inspection twice a year. It is advisable to keep spare terminal blocks in stock as well.", ru: "Мы рекомендуем тепловизионную проверку дважды в год. Также целесообразно держать на складе запасные клеммные колодки." },
                { who: "A", en: "Good. Let's include it in the action plan.", ru: "Хорошо. Внесём это в план мероприятий." },
                { who: "B", en: "I'll update the document and send it today.", ru: "Я обновлю документ и отправлю его сегодня." }
              ],
              note: "Why ...? — Because ... (причина). Поэтому — therefore / as a result. Рекомендация — we recommend + V-ing."
            }
          ],
          listening: [
            {
              id: "igor-m5-w4-l1",
              title: "Итоги проекта и рекомендации",
              note: "Слушайте и запишите причину отказа и рекомендацию инженера.",
              script: [
                { en: "The power failures in the workshop were due to corroded contacts in the main panel.", ru: "Отключения электроэнергии в цехе были вызваны окисленными контактами в главном щите." },
                { en: "As a result of the upgrade, downtime has fallen by forty percent.", ru: "В результате модернизации простой сократился на сорок процентов." },
                { en: "We recommend a thermographic inspection twice a year.", ru: "Мы рекомендуем тепловизионную проверку дважды в год." },
                { en: "The as-built drawings and the handover package have been sent to the client.", ru: "Исполнительные схемы и пакет документов для сдачи переданы заказчику." }
              ],
              qs: [
                { q: "What caused the power failures?", options: ["Corroded contacts in the main panel", "A damaged cable", "An overloaded transformer"], a: 0, explain: "due to corroded contacts in the main panel." },
                { q: "What inspection does the engineer recommend?", options: ["A daily visual check", "A thermographic inspection twice a year", "An annual load test"], a: 1, explain: "a thermographic inspection twice a year." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The failure was due ___ a loose connection.", options: ["to", "of", "for"], a: 0, tag: "Связки", explain: "due to + существительное." },
            { type: "gap", q: "The cable was damaged; ___ , it was replaced. (поэтому)", a: "therefore", accept: ["so", "consequently"], tag: "Связки", explain: "therefore — поэтому." },
            { type: "choice", q: "Poor maintenance leads ___ failures.", options: ["to", "for", "on"], a: 0, tag: "Связки", explain: "lead to — приводить к." },
            { type: "gap", q: "Overheating results ___ insulation damage. (in / to)", a: "in", tag: "Связки", explain: "result in — приводить к." },
            { type: "choice", q: "___ the contacts were corroded, the resistance increased.", options: ["Because", "Because of", "Despite"], a: 0, tag: "Связки", explain: "because + предложение; because of + существительное." },
            { type: "gap", q: "The report recommends ___ (to replace) the old switchgear.", a: "replacing", tag: "Рекомендации", explain: "recommend + V-ing." },
            { type: "translate", q: "Мы рекомендуем проводить проверку каждые шесть месяцев.", a: "We recommend inspecting the panel every six months.", accept: ["we recommend inspecting the panel every 6 months", "we recommend checking the panel every six months", "we recommend inspecting the panel every six month"], tag: "Перевод", explain: "recommend + V-ing." },
            { type: "choice", q: "No ___ action is required at the moment.", options: ["far", "further", "farther"], a: 1, tag: "Лексика", explain: "further action — дальнейшие действия." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 5",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "The panel ___ mounted on the wall.", options: ["has been", "have been", "was been"], a: 0, tag: "Пассив", explain: "The panel → has been mounted." },
          { type: "gap", q: "The cables ___ (to connect) to the terminals.", a: "have been connected", tag: "Пассив", explain: "cables → have been connected." },
          { type: "choice", q: "The system hasn't been ___ yet.", options: ["energize", "energizing", "energized"], a: 2, tag: "Пассив", explain: "hasn't been + V3." },
          { type: "gap", q: "The terminals are tightened to the correct ___ . (момент затяжки)", a: "torque", tag: "Лексика", explain: "torque — момент затяжки." },
          { type: "translate", q: "Щит уже смонтирован.", a: "The panel has already been mounted.", accept: ["the panel has been mounted already", "the panel has already been mounted"], tag: "Перевод", explain: "already после has." },
          { type: "choice", q: "If the breaker ___ again, we will replace it.", options: ["trips", "will trip", "trip"], a: 0, tag: "Условные", explain: "После if — Present Simple." },
          { type: "gap", q: "If you test the voltage, you ___ (to find) the break.", a: "will find", tag: "Условные", explain: "Результат → will find." },
          { type: "choice", q: "___ we fix the root cause, the problem will come back.", options: ["If", "Unless", "When"], a: 1, tag: "Условные", explain: "unless = if not." },
          { type: "gap", q: "It's an ___ fault; it comes and goes. (плавающий)", a: "intermittent", tag: "Лексика", explain: "intermittent — плавающий." },
          { type: "choice", q: "Don't touch the panel without ___ the circuit.", options: ["isolate", "isolating", "isolated"], a: 1, tag: "Герундий", explain: "without + V-ing." },
          { type: "gap", q: "You can find the fault by ___ (to check) each circuit one by one.", a: "checking", tag: "Герундий", explain: "by + V-ing." },
          { type: "choice", q: "Thank you for ___ us.", options: ["call", "calling", "called"], a: 1, tag: "Герундий", explain: "for + V-ing." },
          { type: "choice", q: "The failure was due ___ a loose connection.", options: ["to", "of", "for"], a: 0, tag: "Связки", explain: "due to + существительное." },
          { type: "gap", q: "The report recommends ___ (to replace) the old switchgear.", a: "replacing", tag: "Рекомендации", explain: "recommend + V-ing." },
          { type: "translate", q: "Замените неисправный компонент.", a: "Replace the faulty component.", accept: ["replace the faulty component"], tag: "Перевод", explain: "faulty — неисправный." }
        ]
      },
      tips: [
        "О ходе монтажа отчитывайтесь в пассиве: has been mounted, have been connected, hasn't been tested yet.",
        "При аварийном звонке задайте три вопроса: What happened? When did it start? Did anything change before the outage?",
        "В итоговом отчёте каждая рекомендация опирается на причину: due to..., therefore..., as a result..."
      ]
    },
    {
      id: "m6",
      num: 6,
      title: "Месяц 6. Технические продажи: продукт и клиент",
      subtitle: "Характеристики и выгоды, технические параметры в речи, работа с возражениями, коммерческое предложение",
      goal: "К концу месяца вы переводите характеристики оборудования в выгоду для клиента, уверенно называете технические параметры, отрабатываете возражения по цене и срокам и составляете коммерческое предложение.",
      weeks: [
        {
          id: "m6w1",
          num: 1,
          title: "Неделя 1. Характеристики и выгоды",
          focus: "Сравнения: as ... as, much / a bit + comparative, the more ... the more, 14 слов о выгодах",
          plan: [
            { d: "Пн", t: "Словарь: выгоды и свойства оборудования", m: 20 },
            { d: "Вт", t: "Грамматика: as ... as, усилители сравнения, the more ... the more", m: 20 },
            { d: "Ср", t: "Диалог 1 «Презентация преимуществ клиенту»", m: 20 },
            { d: "Чт", t: "Аудирование: отзыв клиента о новом оборудовании", m: 15 },
            { d: "Пт", t: "Диалог 2 «Сравниваем с конкурентом» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "cost-effective", ipa: "/ˌkɒst ɪˈfektɪv/", ru: "экономически выгодный", ex: "This model is more cost-effective in the long run.", exRu: "В долгосрочной перспективе эта модель выгоднее.", tag: "выгоды" },
            { en: "energy-saving", ipa: "/ˈenədʒi ˌseɪvɪŋ/", ru: "энергосберегающий", ex: "Energy-saving lamps cut electricity bills.", exRu: "Энергосберегающие лампы снижают счета за электричество.", tag: "выгоды" },
            { en: "user-friendly", ipa: "/ˌjuːzə ˈfrendli/", ru: "удобный в использовании", ex: "The control interface is very user-friendly.", exRu: "Интерфейс управления очень удобен.", tag: "выгоды" },
            { en: "maintenance-free", ipa: "/ˈmeɪntənəns friː/", ru: "не требующий обслуживания", ex: "The battery is completely maintenance-free.", exRu: "Аккумулятор вообще не требует обслуживания.", tag: "выгоды" },
            { en: "long-lasting", ipa: "/ˌlɒŋ ˈlɑːstɪŋ/", ru: "долговечный", ex: "The protective coating is long-lasting.", exRu: "Защитное покрытие долговечное.", tag: "выгоды" },
            { en: "lightweight", ipa: "/ˈlaɪtweɪt/", ru: "лёгкий (по весу)", ex: "The panel is lightweight and easy to mount.", exRu: "Щит лёгкий, и его легко монтировать.", tag: "выгоды" },
            { en: "high-quality", ipa: "/ˌhaɪ ˈkwɒləti/", ru: "высококачественный", ex: "We use only high-quality components.", exRu: "Мы используем только высококачественные компоненты.", tag: "выгоды" },
            { en: "productivity", ipa: "/ˌprɒdʌkˈtɪvəti/", ru: "производительность труда", ex: "The upgrade increased productivity by fifteen percent.", exRu: "Модернизация повысила производительность на пятнадцать процентов.", tag: "выгоды" },
            { en: "lifespan", ipa: "/ˈlaɪfspæn/", ru: "срок службы", ex: "The lifespan of the battery is about ten years.", exRu: "Срок службы аккумулятора — около десяти лет.", tag: "выгоды" },
            { en: "cut costs", ipa: "/ˌkʌt ˈkɒsts/", ru: "сокращать расходы", ex: "The new drive cuts costs by a third.", exRu: "Новый привод сокращает расходы на треть.", tag: "выгоды" },
            { en: "payback period", ipa: "/ˈpeɪbæk ˌpɪəriəd/", ru: "срок окупаемости", ex: "The payback period is less than two years.", exRu: "Срок окупаемости — менее двух лет.", tag: "выгоды" },
            { en: "versatile", ipa: "/ˈvɜːsətaɪl/", ru: "универсальный, многофункциональный", ex: "This tool is versatile and can be used for many tasks.", exRu: "Этот инструмент универсален и подходит для многих задач.", tag: "выгоды" },
            { en: "quiet", ipa: "/ˈkwaɪət/", ru: "тихий, бесшумный", ex: "The new pump is much quieter than the old one.", exRu: "Новый насос намного тише старого.", tag: "выгоды" },
            { en: "safe", ipa: "/seɪf/", ru: "безопасный", ex: "The design is safer for operators.", exRu: "Конструкция безопаснее для операторов.", tag: "выгоды" }
          ],
          grammar: [
            {
              title: "Сравнения: as ... as, not as ... as и усилители",
              text: "as + прилагательное + as — такой же, как: This model is as reliable as the old one.\nnot as + прилагательное + as — не такой, как: The new panel is not as heavy as the old one. (= легче)\n\nmuch / far + сравнительная степень — намного: This version is much more efficient.\na bit / slightly + сравнительная степень — немного: It is slightly cheaper.",
              table: {
                head: ["Конструкция", "Значение", "Пример"],
                rows: [
                  ["as ... as", "такой же, как", "The new pump is as quiet as the old one."],
                  ["not as ... as", "не такой, как", "It is not as expensive as it seems."],
                  ["much / far + comparative", "намного", "This model is far more cost-effective."],
                  ["a bit / slightly + comparative", "немного", "The panel is a bit lighter."]
                ]
              },
              tip: "Не говорите more cheaper или most easiest — только cheaper или the cheapest."
            },
            {
              title: "The more ..., the more ... и превосходная степень",
              text: "The more energy you save, the lower your bills. — Чем больше экономите энергии, тем ниже счета.\nThe higher the efficiency, the lower the operating costs.\n\nThe + сравнительная степень ..., the + сравнительная степень ...\n\nПревосходная степень: This model is the best choice for high-load sites. It is one of the most reliable panels on the market.",
              table: {
                head: ["Фраза", "Пример"],
                rows: [
                  ["the best choice for", "This model is the best choice for factories."],
                  ["one of the most ...", "It is one of the most efficient systems on the market."],
                  ["the + comparative, the + comparative", "The longer the lifespan, the lower the total cost."]
                ]
              },
              tip: "Формула продажи: характеристика → That means... → выгода с цифрой: It is much more efficient. That means you cut costs by 20%."
            }
          ],
          dialogues: [
            {
              title: "Презентация преимуществ клиенту",
              scene: "Вы показываете клиенту новый привод для производственной линии.",
              lines: [
                { who: "A", en: "How is your new drive different from the old model?", ru: "Чем ваш новый привод отличается от старой модели?" },
                { who: "B", en: "It is much more energy-saving. That means you cut costs by about twenty percent a year.", ru: "Он намного более энергосберегающий. Это значит, что вы сокращаете расходы примерно на двадцать процентов в год." },
                { who: "A", en: "And what about productivity?", ru: "А что с производительностью?" },
                { who: "B", en: "The line runs faster and smoother, so productivity increases by fifteen percent.", ru: "Линия работает быстрее и плавнее, поэтому производительность растёт на пятнадцать процентов." },
                { who: "A", en: "Such a big increase! Is it expensive?", ru: "Такой большой рост! Он дорогой?" },
                { who: "B", en: "It is slightly more expensive than the old model, but the payback period is less than two years.", ru: "Он немного дороже старой модели, но срок окупаемости — меньше двух лет." },
                { who: "A", en: "And maintenance?", ru: "А обслуживание?" },
                { who: "B", en: "The drive is maintenance-free and its lifespan is about ten years. The longer the lifespan, the lower the total cost.", ru: "Привод не требует обслуживания, а срок службы — около десяти лет. Чем дольше срок службы, тем ниже общая стоимость." },
                { who: "A", en: "That sounds very cost-effective. Let's discuss the details.", ru: "Это звучит очень выгодно. Давайте обсудим детали." }
              ],
              note: "Характеристика → выгода с цифрой: much more energy-saving → you cut costs by 20%."
            },
            {
              title: "Сравниваем с конкурентом",
              scene: "Клиент сравнивает ваше предложение с продуктом конкурента.",
              lines: [
                { who: "A", en: "Your competitor offers a similar panel for less money.", ru: "Ваш конкурент предлагает похожий щит дешевле." },
                { who: "B", en: "That's true, their price is lower. But is their panel as reliable as ours?", ru: "Верно, их цена ниже. Но так ли надёжен их щит, как наш?" },
                { who: "A", en: "What do you mean?", ru: "Что вы имеете в виду?" },
                { who: "B", en: "Our panel is as compact as theirs, but it is far more versatile. It is suitable for both indoor and outdoor installation.", ru: "Наш щит такой же компактный, как у них, но гораздо более универсальный. Он подходит и для помещений, и для улицы." },
                { who: "A", en: "And what about the service life?", ru: "А срок службы?" },
                { who: "B", en: "Our components are high-quality, so the lifespan is much longer. That makes our solution more cost-effective in the long run.", ru: "Наши компоненты высококачественные, поэтому срок службы намного больше. Это делает наше решение выгоднее в долгосрочной перспективе." },
                { who: "A", en: "Can you prove it with numbers?", ru: "Можете подтвердить это цифрами?" },
                { who: "B", en: "Of course. I'll send you a comparison table with the payback period for both options.", ru: "Конечно. Я пришлю сравнительную таблицу со сроком окупаемости для обоих вариантов." }
              ],
              note: "Спор с конкурентом ведите через вопросы и цифры, а не через критику: Is their panel as reliable as ours?"
            }
          ],
          listening: [
            {
              id: "igor-m6-w1-l1",
              title: "Отзыв клиента о новом оборудовании",
              note: "Слушайте и запишите, какие выгоды отметил клиент.",
              script: [
                { en: "We installed the new drive six months ago, and it is much quieter than the old one.", ru: "Мы установили новый привод полгода назад, и он намного тише старого." },
                { en: "It is not as heavy as our previous equipment, so the installation was faster.", ru: "Он не такой тяжёлый, как прежнее оборудование, поэтому установка прошла быстрее." },
                { en: "The line is now more productive and it cuts our energy costs by fifteen percent.", ru: "Линия стала производительнее и сокращает наши затраты на энергию на пятнадцать процентов." },
                { en: "The payback period is only eighteen months, so we are very satisfied.", ru: "Срок окупаемости — всего восемнадцать месяцев, поэтому мы очень довольны." }
              ],
              qs: [
                { q: "What does the client say about the new drive?", options: ["It is heavier than the old one", "It is much quieter than the old one", "It is as loud as the old one"], a: 1, explain: "it is much quieter than the old one." },
                { q: "What is the payback period?", options: ["Six months", "Fifteen months", "Eighteen months"], a: 2, explain: "The payback period is only eighteen months." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The new panel is ___ lighter than the old one.", options: ["much", "many", "more"], a: 0, tag: "Сравнения", explain: "much + сравнительная степень: much lighter." },
            { type: "gap", q: "This model is not as expensive ___ the competitor's.", a: "as", tag: "Сравнения", explain: "not as ... as." },
            { type: "choice", q: "The payback period is two years, so the system is very ___ .", options: ["cost-effective", "cost-effect", "cost-effectively"], a: 0, tag: "Лексика", explain: "cost-effective — экономически выгодный." },
            { type: "gap", q: "These lamps are ___ -saving, so they cut electricity bills. (энерго...)", a: "energy", tag: "Лексика", explain: "energy-saving — энергосберегающий." },
            { type: "choice", q: "The ___ of the battery is about ten years.", options: ["lifespan", "life", "living"], a: 0, tag: "Лексика", explain: "lifespan — срок службы." },
            { type: "gap", q: "The higher the efficiency, the ___ the operating costs. (ниже)", a: "lower", tag: "Сравнения", explain: "the + сравнительная степень ..., the + сравнительная степень." },
            { type: "translate", q: "Новая панель намного легче старой.", a: "The new panel is much lighter than the old one.", accept: ["the new panel is much lighter than the old one", "the new panel is far lighter than the old one"], tag: "Перевод", explain: "much + comparative." },
            { type: "choice", q: "The upgrade increased ___ by fifteen percent.", options: ["product", "productive", "productivity"], a: 2, tag: "Лексика", explain: "productivity — производительность." }
          ]
        },
        {
          id: "m6w2",
          num: 2,
          title: "Неделя 2. Технические характеристики в речи",
          focus: "so / such, too / enough, 14 слов о технических параметрах",
          plan: [
            { d: "Пн", t: "Словарь: параметры, паспорт, допуски, степень защиты", m: 20 },
            { d: "Вт", t: "Грамматика: so / such, too / enough", m: 20 },
            { d: "Ср", t: "Диалог 1 «Разбираем технические характеристики»", m: 20 },
            { d: "Чт", t: "Аудирование: характеристики по телефону", m: 15 },
            { d: "Пт", t: "Диалог 2 «Не переплачиваем ли мы?» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "specification", ipa: "/ˌspesɪfɪˈkeɪʃn/", ru: "техническая характеристика", ex: "The specifications are listed in the datasheet.", exRu: "Технические характеристики перечислены в паспорте.", tag: "параметры" },
            { en: "datasheet", ipa: "/ˈdeɪtəʃiːt/", ru: "технический паспорт, лист данных", ex: "Please check the datasheet before installation.", exRu: "Пожалуйста, проверьте паспорт перед установкой.", tag: "параметры" },
            { en: "rating", ipa: "/ˈreɪtɪŋ/", ru: "номинальное значение", ex: "The current rating is 63 amperes.", exRu: "Номинальный ток — 63 ампера.", tag: "параметры" },
            { en: "rated power", ipa: "/ˌreɪtɪd ˈpaʊə/", ru: "номинальная мощность", ex: "The rated power is 45 kilowatts.", exRu: "Номинальная мощность — 45 киловатт.", tag: "параметры" },
            { en: "input", ipa: "/ˈɪnpʊt/", ru: "вход; входной", ex: "The input voltage is 400 volts.", exRu: "Входное напряжение — 400 вольт.", tag: "параметры" },
            { en: "output", ipa: "/ˈaʊtpʊt/", ru: "выход; выходной", ex: "The output frequency is 50 hertz.", exRu: "Выходная частота — 50 герц.", tag: "параметры" },
            { en: "frequency", ipa: "/ˈfriːkwənsi/", ru: "частота", ex: "The frequency is 50 hertz.", exRu: "Частота — 50 герц.", tag: "параметры" },
            { en: "tolerance", ipa: "/ˈtɒlərəns/", ru: "допуск", ex: "The tolerance is plus or minus five percent.", exRu: "Допуск — плюс-минус пять процентов.", tag: "параметры" },
            { en: "operating temperature", ipa: "/ˌɒpəreɪtɪŋ ˈtemprətʃə/", ru: "рабочая температура", ex: "The operating temperature range is from minus twenty to plus fifty.", exRu: "Диапазон рабочих температур — от минус двадцати до плюс пятидесяти.", tag: "параметры" },
            { en: "IP rating", ipa: "/ˌaɪ ˈpiː ˌreɪtɪŋ/", ru: "степень защиты IP", ex: "The IP rating is IP54, so it is protected against dust and splashes.", exRu: "Степень защиты IP54, поэтому он защищён от пыли и брызг.", tag: "параметры" },
            { en: "dimensions", ipa: "/daɪˈmenʃnz/", ru: "габариты", ex: "The dimensions are 600 by 400 by 200 millimetres.", exRu: "Габариты — 600 на 400 на 200 миллиметров.", tag: "параметры" },
            { en: "load capacity", ipa: "/ˈləʊd kəˌpæsəti/", ru: "допустимая нагрузка", ex: "The load capacity is 100 kilowatts.", exRu: "Допустимая нагрузка — 100 киловатт.", tag: "параметры" },
            { en: "comply with", ipa: "/kəmˈplaɪ wɪð/", ru: "соответствовать", ex: "The product complies with EU standards.", exRu: "Изделие соответствует стандартам ЕС.", tag: "параметры" },
            { en: "enclosure", ipa: "/ɪnˈkləʊʒə/", ru: "корпус, оболочка", ex: "The enclosure is made of steel.", exRu: "Корпус изготовлен из стали.", tag: "параметры" }
          ],
          grammar: [
            {
              title: "so и such",
              text: "so + прилагательное / наречие: The panel is so compact. It works so quietly.\nsuch + (a / an) + прилагательное + существительное: It is such a compact design. They are such reliable machines.\n\nКонструкции следствия:\nThe panel is so compact that it fits into a small cabinet.\nIt is such a reliable system that we have no downtime.",
              table: {
                head: ["Слово", "Что после него", "Пример"],
                rows: [
                  ["so", "прилагательное / наречие", "The drive is so efficient."],
                  ["such a / such an", "+ прилагательное + сущ. (ед. ч.)", "It is such a small enclosure."],
                  ["such", "+ прилагательное + сущ. (мн. ч.)", "They are such reliable components."]
                ]
              },
              tip: "so compact, но such a compact panel. Не говорите so compact panel."
            },
            {
              title: "too и enough",
              text: "too + прилагательное — слишком: The cabinet is too small for this panel.\ntoo ... to + глагол: The cabinet is too small to house the panel.\nnot + прилагательное + enough — недостаточно: The cable is not thick enough.\nприлагательное + enough + to + глагол: The cable is thick enough to carry this current.\nenough + существительное — достаточно чего-то: We have enough capacity for two more lines.",
              table: {
                head: ["Конструкция", "Значение", "Пример"],
                rows: [
                  ["too + adj", "слишком", "The motor is too powerful for this line."],
                  ["too + adj + to + V", "слишком ..., чтобы", "It is too heavy to mount alone."],
                  ["not + adj + enough", "недостаточно", "The enclosure is not strong enough."],
                  ["enough + noun", "достаточно + сущ.", "We have enough space in the panel."]
                ]
              },
              tip: "enough стоит после прилагательного (compact enough), но перед существительным (enough space)."
            }
          ],
          dialogues: [
            {
              title: "Разбираем технические характеристики",
              scene: "Клиент задаёт вопросы по паспорту щита.",
              lines: [
                { who: "A", en: "What is the rated power of this panel?", ru: "Какова номинальная мощность этого щита?" },
                { who: "B", en: "The rated power is 45 kilowatts, and the load capacity is 100 kilowatts.", ru: "Номинальная мощность — 45 киловатт, допустимая нагрузка — 100 киловатт." },
                { who: "A", en: "What about the input voltage and frequency?", ru: "А входное напряжение и частота?" },
                { who: "B", en: "The input voltage is 400 volts at 50 hertz. The tolerance is plus or minus five percent.", ru: "Входное напряжение — 400 вольт, 50 герц. Допуск — плюс-минус пять процентов." },
                { who: "A", en: "Is it suitable for outdoor installation?", ru: "Он подходит для установки на улице?" },
                { who: "B", en: "Yes, the IP rating is IP54, so it is protected against dust and splashes. The enclosure is made of steel.", ru: "Да, степень защиты IP54, поэтому он защищён от пыли и брызг. Корпус изготовлен из стали." },
                { who: "A", en: "What is the operating temperature range?", ru: "Какой диапазон рабочих температур?" },
                { who: "B", en: "From minus twenty to plus fifty degrees. The panel is so compact that it fits into a small cabinet.", ru: "От минус двадцати до плюс пятидесяти градусов. Щит настолько компактный, что помещается в небольшой шкаф." },
                { who: "A", en: "Does it comply with EU standards?", ru: "Он соответствует стандартам ЕС?" },
                { who: "B", en: "Yes, it complies with all EU standards, and the datasheet has all the details.", ru: "Да, он соответствует всем стандартам ЕС, а все подробности есть в паспорте." }
              ],
              note: "Параметры всегда называйте с единицей измерения: 400 volts, 50 hertz, 100 kilowatts."
            },
            {
              title: "Не переплачиваем ли мы?",
              scene: "Клиент сомневается: характеристики кажутся ему слишком высокими для его задач.",
              lines: [
                { who: "A", en: "Your panel seems too powerful for our small workshop.", ru: "Ваш щит кажется слишком мощным для нашей небольшой мастерской." },
                { who: "B", en: "I understand your concern. But is your current panel powerful enough for the next three years?", ru: "Понимаю ваше беспокойство. Но достаточно ли мощности у текущего щита на ближайшие три года?" },
                { who: "A", en: "Probably not. We are planning to buy two more machines.", ru: "Наверное, нет. Мы планируем купить ещё два станка." },
                { who: "B", en: "Then this model is the right choice. It has enough capacity for three more lines, and you won't need to replace it again.", ru: "Тогда эта модель — правильный выбор. У неё достаточно мощности ещё для трёх линий, и вам не придётся менять её снова." },
                { who: "A", en: "But it is more expensive than we expected.", ru: "Но он дороже, чем мы ожидали." },
                { who: "B", en: "The difference is not as big as it seems. The panel is so reliable that maintenance costs are minimal.", ru: "Разница не так велика, как кажется. Щит настолько надёжен, что затраты на обслуживание минимальны." },
                { who: "A", en: "Is the installation complicated?", ru: "Установка сложная?" },
                { who: "B", en: "No, the panel is lightweight, so it is easy to mount. Our team will install it in one day.", ru: "Нет, щит лёгкий, поэтому его легко монтировать. Наша команда установит его за один день." },
                { who: "A", en: "Okay, that makes sense. Please send the datasheet.", ru: "Хорошо, это разумно. Пришлите паспорт." }
              ],
              note: "so reliable that, enough capacity for, it is easy to mount — so / such и enough в действии."
            }
          ],
          listening: [
            {
              id: "igor-m6-w2-l1",
              title: "Характеристики по телефону",
              note: "Слушайте и запишите мощность, степень защиты и габариты.",
              script: [
                { en: "The rated power of the unit is forty-five kilowatts.", ru: "Номинальная мощность устройства — сорок пять киловатт." },
                { en: "The enclosure is IP54, so it is protected against dust and water splashes.", ru: "Корпус имеет степень защиты IP54, поэтому он защищён от пыли и брызг воды." },
                { en: "The dimensions are 600 by 400 by 200 millimetres, and the weight is only twelve kilograms.", ru: "Габариты — 600 на 400 на 200 миллиметров, а вес — всего двенадцать килограммов." },
                { en: "The unit is so compact that it fits into a standard cabinet.", ru: "Устройство настолько компактное, что помещается в стандартный шкаф." }
              ],
              qs: [
                { q: "What is the rated power of the unit?", options: ["45 kilowatts", "54 kilowatts", "100 kilowatts"], a: 0, explain: "forty-five kilowatts." },
                { q: "What does IP54 mean?", options: ["It is protected against dust and water splashes", "It is protected against fire", "It works only indoors"], a: 0, explain: "protected against dust and water splashes." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The panel is ___ compact that it fits into a small cabinet.", options: ["so", "such", "too"], a: 0, tag: "so/such", explain: "so + прилагательное: so compact." },
            { type: "gap", q: "It is ___ a reliable system that we have no downtime. (so / such)", a: "such", tag: "so/such", explain: "such a + прилагательное + существительное." },
            { type: "choice", q: "The cabinet is ___ small to house the panel.", options: ["enough", "too", "so"], a: 1, tag: "too/enough", explain: "too small to house — слишком маленький, чтобы вместить." },
            { type: "gap", q: "The cable is thick ___ to carry this current. (достаточно)", a: "enough", tag: "too/enough", explain: "thick enough to carry." },
            { type: "choice", q: "The ___ power of the motor is 45 kilowatts.", options: ["rated", "rating", "rate"], a: 0, tag: "Лексика", explain: "rated power — номинальная мощность." },
            { type: "gap", q: "The ___ voltage is 400 volts. (входное)", a: "input", tag: "Лексика", explain: "input voltage — входное напряжение." },
            { type: "translate", q: "Панель соответствует европейским стандартам.", a: "The panel complies with European standards.", accept: ["the panel complies with european standards", "the panel complies with eu standards"], tag: "Перевод", explain: "comply with — соответствовать." },
            { type: "choice", q: "The IP ___ shows how well the enclosure is protected.", options: ["rating", "rate", "rated"], a: 0, tag: "Лексика", explain: "IP rating — степень защиты IP." }
          ]
        },
        {
          id: "m6w3",
          num: 3,
          title: "Неделя 3. Работа с возражениями",
          focus: "Future forms: will, going to, Present Continuous, Present Simple, 14 слов о возражениях",
          plan: [
            { d: "Пн", t: "Словарь: возражения, лизинг, рассрочка, пробный период", m: 20 },
            { d: "Вт", t: "Грамматика: будущие формы времени и их различие", m: 20 },
            { d: "Ср", t: "Диалог 1 «Это слишком дорого!»", m: 20 },
            { d: "Чт", t: "Аудирование: клиент сомневается", m: 15 },
            { d: "Пт", t: "Диалог 2 «Мы уже работаем с другим поставщиком» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "objection", ipa: "/əbˈdʒekʃn/", ru: "возражение", ex: "Let's answer the client's objection politely.", exRu: "Давайте вежливо ответим на возражение клиента.", tag: "возражения" },
            { en: "concern", ipa: "/kənˈsɜːn/", ru: "опасение, беспокойство", ex: "I understand your concern about the price.", exRu: "Я понимаю ваше беспокойство по поводу цены.", tag: "возражения" },
            { en: "expensive", ipa: "/ɪkˈspensɪv/", ru: "дорогой", ex: "The equipment seems expensive at first.", exRu: "Оборудование поначалу кажется дорогим.", tag: "возражения" },
            { en: "affordable", ipa: "/əˈfɔːdəbl/", ru: "доступный по цене", ex: "We offer an affordable leasing option.", exRu: "Мы предлагаем доступный вариант лизинга.", tag: "возражения" },
            { en: "alternative", ipa: "/ɔːlˈtɜːnətɪv/", ru: "альтернатива", ex: "Let me suggest an alternative.", exRu: "Позвольте предложить альтернативу.", tag: "возражения" },
            { en: "leasing", ipa: "/ˈliːsɪŋ/", ru: "лизинг", ex: "Leasing spreads the cost over three years.", exRu: "Лизинг распределяет затраты на три года.", tag: "возражения" },
            { en: "installment", ipa: "/ɪnˈstɔːlmənt/", ru: "платёж в рассрочку", ex: "You can pay in monthly installments.", exRu: "Вы можете платить ежемесячными платежами.", tag: "возражения" },
            { en: "trial period", ipa: "/ˌtraɪəl ˈpɪəriəd/", ru: "пробный период", ex: "We offer a thirty-day trial period.", exRu: "Мы предлагаем пробный период на тридцать дней.", tag: "возражения" },
            { en: "reference", ipa: "/ˈrefrəns/", ru: "рекомендация, отзыв", ex: "Would you like to talk to our reference clients?", exRu: "Хотите поговорить с нашими клиентами, которые дали рекомендации?", tag: "возражения" },
            { en: "guarantee", ipa: "/ˌɡærənˈtiː/", ru: "гарантировать", ex: "We guarantee a response within two hours.", exRu: "Мы гарантируем ответ в течение двух часов.", tag: "возражения" },
            { en: "hesitate", ipa: "/ˈhezɪteɪt/", ru: "сомневаться, колебаться", ex: "Please don't hesitate to ask questions.", exRu: "Пожалуйста, не стесняйтесь задавать вопросы.", tag: "возражения" },
            { en: "total cost of ownership", ipa: "/ˌtəʊtl ˌkɒst əv ˈəʊnəʃɪp/", ru: "совокупная стоимость владения", ex: "The total cost of ownership is lower than it seems.", exRu: "Совокупная стоимость владения ниже, чем кажется.", tag: "возражения" },
            { en: "case study", ipa: "/ˈkeɪs ˌstʌdi/", ru: "пример из практики", ex: "I'll send you a case study of a similar client.", exRu: "Я пришлю вам пример из практики похожего клиента.", tag: "возражения" },
            { en: "trust", ipa: "/trʌst/", ru: "доверие; доверять", ex: "It takes time to build trust.", exRu: "Доверие нужно заслужить.", tag: "возражения" }
          ],
          grammar: [
            {
              title: "Будущие формы: will, going to, Present Continuous, Present Simple",
              text: "will — решение сейчас, обещание, предложение: I'll send you the case study today. Don't worry, we'll help you.\nbe going to — намерение, план: We are going to launch a new line next year.\nPresent Continuous — договорённость на конкретное время: We are installing the system on Monday at nine.\nPresent Simple — расписание: The engineer arrives at ten, and the training starts at eleven.",
              table: {
                head: ["Форма", "Когда", "Пример"],
                rows: [
                  ["will", "решение сейчас, обещание", "I'll check it and call you back."],
                  ["be going to", "намерение, план", "We're going to offer a leasing option."],
                  ["Present Continuous", "договорённость", "We're installing the panel on Monday."],
                  ["Present Simple", "расписание", "The training starts at eleven."]
                ]
              },
              tip: "В ответ на возражение чаще всего звучит will: I'll send you..., We'll find..., I'll ask... — это обещание."
            },
            {
              title: "Как отвечать на возражение: признать → уточнить → ответить",
              text: "1. Признать: I understand your concern about the price. / That's a fair point.\n2. Уточнить: What budget did you have in mind? / What exactly worries you?\n3. Ответить фактом или предложением: The total cost of ownership is lower than it seems. / What if we offered a trial period? / Would a leasing option work for you?\n\nПолезные фразы: Let me show you... / Consider that... / Many clients had the same concern, and...",
              tip: "Никогда не спорьте с возражением. Сначала согласитесь с чувством клиента, потом приведите факт."
            }
          ],
          dialogues: [
            {
              title: "Это слишком дорого!",
              scene: "Клиент говорит, что цена выше бюджета. Вы отрабатываете возражение.",
              lines: [
                { who: "A", en: "To be honest, your system is too expensive for us.", ru: "Честно говоря, ваша система для нас слишком дорогая." },
                { who: "B", en: "I understand your concern about the price. What budget did you have in mind?", ru: "Я понимаю ваше беспокойство по поводу цены. На какой бюджет вы рассчитывали?" },
                { who: "A", en: "About thirty thousand euros. Your offer is forty.", ru: "Около тридцати тысяч евро. Ваше предложение — сорок." },
                { who: "B", en: "Thank you for being open. First, the price of forty thousand is inclusive of installation and training. Second, let's look at the total cost of ownership.", ru: "Спасибо за откровенность. Во-первых, цена сорок тысяч включает установку и обучение. Во-вторых, давайте посмотрим на совокупную стоимость владения." },
                { who: "A", en: "What do you mean?", ru: "Что вы имеете в виду?" },
                { who: "B", en: "Our system is much more energy-saving, so it will cut your electricity costs by about eight thousand a year. The payback period is under two years.", ru: "Наша система намного энергосберегающая, поэтому она сократит ваши расходы на электричество примерно на восемь тысяч в год. Срок окупаемости — меньше двух лет." },
                { who: "A", en: "It's still more than we can pay now.", ru: "Это всё равно больше, чем мы можем заплатить сейчас." },
                { who: "B", en: "Then let me suggest an alternative: leasing. The payments can be spread over three years. Would a leasing option work for you?", ru: "Тогда позвольте предложить альтернативу: лизинг. Платежи можно распределить на три года. Вам подошёл бы вариант с лизингом?" },
                { who: "A", en: "That might work. Could we also test the system first?", ru: "Это могло бы подойти. Мы могли бы сначала протестировать систему?" },
                { who: "B", en: "Of course. We offer a thirty-day trial period. I'll send you the leasing terms today.", ru: "Конечно. Мы предлагаем пробный период на тридцать дней. Я пришлю вам условия лизинга сегодня." }
              ],
              note: "Схема ответа: I understand your concern → уточняющий вопрос → факт (total cost of ownership) → альтернатива (leasing, trial period)."
            },
            {
              title: "Мы уже работаем с другим поставщиком",
              scene: "Клиент говорит, что у него уже есть поставщик. Вы не критикуете конкурента, а предлагаете ценность.",
              lines: [
                { who: "A", en: "Thank you, but we already work with another supplier.", ru: "Спасибо, но мы уже работаем с другим поставщиком." },
                { who: "B", en: "That's good to hear — it means you already know what quality service looks like. May I ask what you would like to improve?", ru: "Приятно слышать — значит, вы уже знаете, что такое качественное обслуживание. Могу я спросить, что бы вы хотели улучшить?" },
                { who: "A", en: "Delivery times are often longer than promised.", ru: "Сроки поставки часто оказываются дольше обещанных." },
                { who: "B", en: "I see. We guarantee delivery within four weeks, and we have spare parts in stock. I'll send you a case study of a client who had the same problem.", ru: "Понятно. Мы гарантируем поставку за четыре недели, а запасные части есть на складе. Я пришлю вам пример из практики клиента с такой же проблемой." },
                { who: "A", en: "And how can we trust a new supplier?", ru: "И как нам доверять новому поставщику?" },
                { who: "B", en: "That's a fair question. We can arrange a call with two of our reference clients. We are also going to open a service centre in your region next year.", ru: "Справедливый вопрос. Мы можем организовать звонок с двумя нашими клиентами, которые дали нам рекомендации. Кроме того, в следующем году мы собираемся открыть сервисный центр в вашем регионе." },
                { who: "A", en: "What if we are not satisfied?", ru: "А если мы останемся недовольны?" },
                { who: "B", en: "We offer a thirty-day trial period, so you can test the system without any risk. Don't hesitate to ask more questions — I'll be happy to answer.", ru: "Мы предлагаем пробный период на тридцать дней, так что вы можете протестировать систему без риска. Не стесняйтесь задавать вопросы — я с радостью отвечу." },
                { who: "A", en: "Alright, send us the information about references and the trial period.", ru: "Хорошо, пришлите информацию о рекомендациях и пробном периоде." }
              ],
              note: "Не критикуйте конкурента. Признайте выбор клиента и предложите то, что решает его проблему: case study, reference clients, trial period."
            }
          ],
          listening: [
            {
              id: "igor-m6-w3-l1",
              title: "Клиент сомневается",
              note: "Слушайте и запишите возражение клиента и предложение менеджера.",
              script: [
                { en: "Your price is higher than our current supplier's, and we are not sure about the quality.", ru: "Ваша цена выше, чем у текущего поставщика, и мы не уверены в качестве." },
                { en: "I understand your concern. The price includes installation, training and a two-year warranty.", ru: "Я понимаю ваше беспокойство. Цена включает установку, обучение и гарантию два года." },
                { en: "We are going to compare the total cost of ownership over five years before we decide.", ru: "Прежде чем решить, мы собираемся сравнить совокупную стоимость владения за пять лет." },
                { en: "That's a smart approach. I'll send you a case study and contact details of our reference clients today.", ru: "Это разумный подход. Сегодня я пришлю вам пример из практики и контакты наших клиентов, которые дали рекомендации." }
              ],
              qs: [
                { q: "What is the client worried about?", options: ["The price and the quality", "The delivery date only", "The installation team"], a: 0, explain: "Your price is higher ... and we are not sure about the quality." },
                { q: "What is the client going to do before deciding?", options: ["Sign the contract", "Compare the total cost of ownership over five years", "Order a trial system immediately"], a: 1, explain: "compare the total cost of ownership over five years." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "Don't worry, I ___ send you the case study today.", options: ["will", "do", "am"], a: 0, tag: "Future", explain: "Обещание → will." },
            { type: "gap", q: "We ___ (to install) the system on Monday at nine. (договорённость)", a: "are installing", tag: "Future", explain: "Present Continuous для договорённости." },
            { type: "choice", q: "We ___ going to launch a new product line next year.", options: ["are", "is", "will"], a: 0, tag: "Future", explain: "be going to: are going to launch." },
            { type: "gap", q: "I understand your ___ about the price. (опасение, беспокойство)", a: "concern", tag: "Лексика", explain: "concern — беспокойство." },
            { type: "choice", q: "The equipment seems expensive at first, but the total cost of ___ is lower.", options: ["owner", "owning", "ownership"], a: 2, tag: "Лексика", explain: "total cost of ownership — совокупная стоимость владения." },
            { type: "gap", q: "You can pay in monthly ___ . (платежи в рассрочку)", a: "installments", accept: ["instalments", "installments", "instalments"], tag: "Лексика", explain: "installment — платёж в рассрочку." },
            { type: "translate", q: "Мы предлагаем пробный период на тридцать дней.", a: "We offer a thirty-day trial period.", accept: ["we offer a 30-day trial period", "we offer a thirty day trial period"], tag: "Перевод", explain: "trial period — пробный период." },
            { type: "choice", q: "Please don't ___ to ask questions.", options: ["hesitate", "hesitation", "hesitating"], a: 0, tag: "Лексика", explain: "don't hesitate to ask — не стесняйтесь спрашивать." }
          ]
        },
        {
          id: "m6w4",
          num: 4,
          title: "Неделя 4. Коммерческое предложение",
          focus: "Passive + modal, условия предложения, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: предложение, оплата, поставка, НДС", m: 20 },
            { d: "Вт", t: "Грамматика: can / must / will / should + be + V3, структура предложения", m: 20 },
            { d: "Ср", t: "Диалог 1 «Обсуждаем коммерческое предложение»", m: 20 },
            { d: "Чт", t: "Аудирование: предложение по телефону", m: 15 },
            { d: "Пт", t: "Диалог 2 «Уточняем условия и подписываем» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 6", m: 30 }
          ],
          vocab: [
            { en: "quotation", ipa: "/kwəʊˈteɪʃn/", ru: "коммерческое предложение", ex: "The quotation is valid for thirty days.", exRu: "Коммерческое предложение действительно в течение тридцати дней.", tag: "предложение" },
            { en: "payment terms", ipa: "/ˈpeɪmənt tɜːmz/", ru: "условия оплаты", ex: "The payment terms are thirty percent in advance.", exRu: "Условия оплаты — тридцать процентов предоплаты.", tag: "предложение" },
            { en: "advance", ipa: "/ədˈvɑːns/", ru: "предоплата, аванс", ex: "We require a thirty percent advance.", exRu: "Нам нужна предоплата тридцать процентов.", tag: "предложение" },
            { en: "delivery time", ipa: "/dɪˈlɪvəri taɪm/", ru: "срок поставки", ex: "The delivery time is four weeks.", exRu: "Срок поставки — четыре недели.", tag: "предложение" },
            { en: "batch", ipa: "/bætʃ/", ru: "партия", ex: "The first batch will be delivered in June.", exRu: "Первая партия будет поставлена в июне.", tag: "предложение" },
            { en: "shipping", ipa: "/ˈʃɪpɪŋ/", ru: "отгрузка, доставка", ex: "Shipping is included in the price.", exRu: "Доставка включена в цену.", tag: "предложение" },
            { en: "VAT", ipa: "/ˌviː eɪ ˈtiː/", ru: "НДС", ex: "The prices are quoted without VAT.", exRu: "Цены указаны без НДС.", tag: "предложение" },
            { en: "inclusive", ipa: "/ɪnˈkluːsɪv/", ru: "включительно, включая", ex: "The price is inclusive of installation.", exRu: "Цена включает установку.", tag: "предложение" },
            { en: "optional", ipa: "/ˈɒpʃənl/", ru: "дополнительный, опциональный", ex: "Installation is optional but recommended.", exRu: "Установка — опция, но она рекомендуется.", tag: "предложение" },
            { en: "turnkey", ipa: "/ˌtɜːnˈkiː/", ru: "«под ключ»", ex: "We offer a turnkey solution.", exRu: "Мы предлагаем решение «под ключ».", tag: "предложение" },
            { en: "scope of work", ipa: "/ˌskəʊp əv ˈwɜːk/", ru: "объём работ", ex: "The scope of work includes installation and testing.", exRu: "Объём работ включает установку и тестирование.", tag: "предложение" },
            { en: "sign", ipa: "/saɪn/", ru: "подписывать", ex: "The contract can be signed online.", exRu: "Договор можно подписать онлайн.", tag: "предложение" },
            { en: "valid", ipa: "/ˈvælɪd/", ru: "действительный", ex: "The offer is valid until the end of the month.", exRu: "Предложение действительно до конца месяца.", tag: "предложение" },
            { en: "ship", ipa: "/ʃɪp/", ru: "отгружать", ex: "The panels will be shipped from stock.", exRu: "Щиты будут отгружены со склада.", tag: "предложение" }
          ],
          grammar: [
            {
              title: "Пассив с модальными глаголами: can be, must be, will be, should be + V3",
              text: "The system can be installed in one day. (можно установить)\nInstallation must be completed before the end of June. (должна быть завершена)\nThe equipment will be delivered in four weeks. (будет поставлено)\nPayment should be made within thirty days. (должна быть произведена)\nThe panels can be shipped from stock. (могут быть отгружены)",
              table: {
                head: ["Актив", "Пассив с модальным глаголом"],
                rows: [
                  ["We can install the system in one day.", "The system can be installed in one day."],
                  ["You must pay the advance.", "The advance must be paid in advance."],
                  ["We will deliver the batch in June.", "The batch will be delivered in June."],
                  ["You should test the panel.", "The panel should be tested."]
                ]
              },
              tip: "Формула: модальный глагол + be + V3. В предложении клиенту пассив звучит официально и объективно."
            },
            {
              title: "Структура коммерческого предложения",
              text: "1. Благодарность: Thank you for your enquiry.\n2. Что предлагаем: We are pleased to offer a turnkey solution for your workshop.\n3. Цена и что входит: The price is 42,000 euros, inclusive of delivery and installation, excluding VAT.\n4. Сроки и оплата: The delivery time is four weeks. Payment terms: thirty percent in advance, seventy percent after delivery.\n5. Срок действия: This offer is valid until the 30th of June.\n6. Призыв к действию: Please don't hesitate to contact us if you have any questions.",
              tip: "В предложении не должно быть больше одной страницы. Всё остальное — в приложении (Annex)."
            }
          ],
          dialogues: [
            {
              title: "Обсуждаем коммерческое предложение",
              scene: "Клиент получил ваше предложение и уточняет условия.",
              lines: [
                { who: "A", en: "We've received your quotation. Could you explain what the price includes?", ru: "Мы получили ваше предложение. Не могли бы вы объяснить, что включает цена?" },
                { who: "B", en: "Certainly. The price of 42,000 euros is inclusive of delivery, installation and staff training.", ru: "Конечно. Цена 42 000 евро включает доставку, установку и обучение персонала." },
                { who: "A", en: "Is VAT included?", ru: "НДС включён?" },
                { who: "B", en: "No, the prices are quoted without VAT. VAT will be added to the invoice.", ru: "Нет, цены указаны без НДС. НДС будет добавлен в счёт." },
                { who: "A", en: "What about the delivery time?", ru: "А срок поставки?" },
                { who: "B", en: "The first batch will be delivered in four weeks. The second batch can be shipped from stock in June.", ru: "Первая партия будет поставлена через четыре недели. Вторая партия может быть отгружена со склада в июне." },
                { who: "A", en: "And the payment terms?", ru: "А условия оплаты?" },
                { who: "B", en: "Thirty percent in advance, and seventy percent within thirty days after delivery.", ru: "Тридцать процентов предоплаты и семьдесят процентов в течение тридцати дней после поставки." },
                { who: "A", en: "Is the installation optional?", ru: "Установка — опция?" },
                { who: "B", en: "Installation is optional, but we recommend it: the system can be installed and tested by our engineers in one day. The offer is valid until the 30th of June.", ru: "Установка — опция, но мы её рекомендуем: систему могут установить и протестировать наши инженеры за один день. Предложение действительно до 30 июня." }
              ],
              note: "Пассив с модальными глаголами: is inclusive of, will be delivered, can be shipped, can be installed."
            },
            {
              title: "Уточняем условия и подписываем",
              scene: "Клиент готов принять предложение, но просит небольшую корректировку.",
              lines: [
                { who: "A", en: "We are ready to proceed, but could the scope of work include operator training?", ru: "Мы готовы продолжить, но можно ли включить в объём работ обучение операторов?" },
                { who: "B", en: "Yes, training can be added to the contract. It will be provided on site during the first week after installation.", ru: "Да, обучение можно добавить в договор. Оно будет проведено на объекте в первую неделю после установки." },
                { who: "A", en: "Good. And can the advance be reduced to twenty percent?", ru: "Хорошо. А предоплату можно уменьшить до двадцати процентов?" },
                { who: "B", en: "I'm afraid the advance must be at least thirty percent. But the second batch will be shipped only after your approval, so you can check the first one first.", ru: "Боюсь, предоплата должна быть не менее тридцати процентов. Но вторая партия будет отгружена только после вашего одобрения, так что вы сначала проверите первую." },
                { who: "A", en: "That works for us. When can the contract be signed?", ru: "Это нам подходит. Когда можно подписать договор?" },
                { who: "B", en: "The contract can be signed online today. I'll send you the final version with the updated scope of work.", ru: "Договор можно подписать онлайн сегодня. Я пришлю вам финальную версию с обновлённым объёмом работ." },
                { who: "A", en: "And when will the invoice be issued?", ru: "А когда будет выставлен счёт?" },
                { who: "B", en: "The invoice will be issued within two working days after signing. The advance must be paid within five days.", ru: "Счёт будет выставлен в течение двух рабочих дней после подписания. Предоплата должна быть оплачена в течение пяти дней." },
                { who: "A", en: "Perfect. Send the contract, please.", ru: "Отлично. Пришлите договор, пожалуйста." }
              ],
              note: "Договорённости фиксируются в пассиве: can be added, must be paid, will be issued, can be signed."
            }
          ],
          listening: [
            {
              id: "igor-m6-w4-l1",
              title: "Коммерческое предложение по телефону",
              note: "Слушайте и запишите цену, срок поставки и срок действия предложения.",
              script: [
                { en: "Thank you for your enquiry. We are pleased to offer a turnkey solution for your workshop.", ru: "Спасибо за ваш запрос. Мы рады предложить решение «под ключ» для вашей мастерской." },
                { en: "The price is forty-two thousand euros, inclusive of delivery and installation, excluding VAT.", ru: "Цена — сорок две тысячи евро, включая доставку и установку, без НДС." },
                { en: "The equipment will be delivered within four weeks after the advance payment.", ru: "Оборудование будет поставлено в течение четырёх недель после предоплаты." },
                { en: "The offer is valid until the thirtieth of June. We look forward to your order.", ru: "Предложение действительно до тридцатого июня. Ждём вашего заказа." }
              ],
              qs: [
                { q: "What does the price include?", options: ["Delivery and installation", "Only the equipment", "Delivery, installation and VAT"], a: 0, explain: "inclusive of delivery and installation, excluding VAT." },
                { q: "Until when is the offer valid?", options: ["The 13th of June", "The 30th of June", "The end of July"], a: 1, explain: "valid until the thirtieth of June." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The system ___ installed in one day.", options: ["can be", "can", "is can"], a: 0, tag: "Пассив + модальный", explain: "can be + V3: can be installed." },
            { type: "gap", q: "The equipment ___ (to deliver) in four weeks. (will + passive)", a: "will be delivered", tag: "Пассив + модальный", explain: "will be + V3." },
            { type: "choice", q: "Payment should ___ within thirty days.", options: ["be made", "make", "made"], a: 0, tag: "Пассив + модальный", explain: "should be + V3: should be made." },
            { type: "gap", q: "The price is inclusive ___ installation. (предлог)", a: "of", tag: "Лексика", explain: "inclusive of — включая." },
            { type: "choice", q: "The offer is ___ until the end of the month.", options: ["valid", "validity", "validate"], a: 0, tag: "Лексика", explain: "valid — действительный." },
            { type: "gap", q: "The prices are quoted without ___ . (НДС)", a: "VAT", tag: "Лексика", explain: "VAT — НДС." },
            { type: "translate", q: "Система может быть установлена за один день.", a: "The system can be installed in one day.", accept: ["the system can be installed in one day", "the system can be installed within one day"], tag: "Перевод", explain: "can be installed — может быть установлена." },
            { type: "choice", q: "We offer a ___ solution: from design to commissioning.", options: ["turnkey", "turning", "turner"], a: 0, tag: "Лексика", explain: "turnkey solution — решение «под ключ»." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 6",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "The new panel is ___ lighter than the old one.", options: ["much", "many", "more"], a: 0, tag: "Сравнения", explain: "much + сравнительная степень." },
          { type: "gap", q: "This model is not as expensive ___ the competitor's.", a: "as", tag: "Сравнения", explain: "not as ... as." },
          { type: "choice", q: "The payback period is two years, so the system is very ___ .", options: ["cost-effective", "cost-effect", "cost-effectively"], a: 0, tag: "Лексика", explain: "cost-effective." },
          { type: "gap", q: "The higher the efficiency, the ___ the operating costs. (ниже)", a: "lower", tag: "Сравнения", explain: "the + comparative ..., the + comparative." },
          { type: "translate", q: "Новая панель намного легче старой.", a: "The new panel is much lighter than the old one.", accept: ["the new panel is much lighter than the old one", "the new panel is far lighter than the old one"], tag: "Перевод", explain: "much + comparative." },
          { type: "choice", q: "The panel is ___ compact that it fits into a small cabinet.", options: ["so", "such", "too"], a: 0, tag: "so/such", explain: "so + прилагательное." },
          { type: "gap", q: "It is ___ a reliable system that we have no downtime. (so / such)", a: "such", tag: "so/such", explain: "such a + прилагательное + существительное." },
          { type: "choice", q: "The cabinet is ___ small to house the panel.", options: ["enough", "too", "so"], a: 1, tag: "too/enough", explain: "too small to house." },
          { type: "gap", q: "The cable is thick ___ to carry this current. (достаточно)", a: "enough", tag: "too/enough", explain: "thick enough." },
          { type: "gap", q: "The ___ voltage is 400 volts. (входное)", a: "input", tag: "Лексика", explain: "input voltage." },
          { type: "choice", q: "Don't worry, I ___ send you the case study today.", options: ["will", "do", "am"], a: 0, tag: "Future", explain: "Обещание → will." },
          { type: "gap", q: "We ___ (to install) the system on Monday at nine. (договорённость)", a: "are installing", tag: "Future", explain: "Present Continuous для договорённости." },
          { type: "choice", q: "The system ___ installed in one day.", options: ["can be", "can", "is can"], a: 0, tag: "Пассив + модальный", explain: "can be installed." },
          { type: "gap", q: "The equipment ___ (to deliver) in four weeks. (will + passive)", a: "will be delivered", tag: "Пассив + модальный", explain: "will be delivered." },
          { type: "translate", q: "Мы предлагаем пробный период на тридцать дней.", a: "We offer a thirty-day trial period.", accept: ["we offer a 30-day trial period", "we offer a thirty day trial period"], tag: "Перевод", explain: "trial period." }
        ]
      },
      tips: [
        "Каждую характеристику переводите в выгоду с цифрой: much more energy-saving → that means you cut costs by 20%.",
        "Параметры называйте только с единицами измерения: 400 volts, 50 hertz, 45 kilowatts, IP54.",
        "Возражение — это не отказ, а вопрос. Признайте беспокойство клиента и ответьте фактом: I understand your concern… Let me show you…"
      ]
    },
    {
      id: "m7",
      num: 7,
      title: "Месяц 7. Переговоры: цена, условия, сроки",
      subtitle: "Торг и уступки, сроки и штрафы, сложный клиент, контракт и договорённости",
      goal: "К концу месяца вы ведёте торг вежливо и уверенно, обсуждаете сроки и штрафы, спокойно работаете со сложным клиентом и проверяете условия контракта перед подписанием.",
      weeks: [
        {
          id: "m7w1",
          num: 1,
          title: "Неделя 1. Торг и уступки",
          focus: "Second Conditional, мягкие фразы для торга, 14 слов о переговорах",
          plan: [
            { d: "Пн", t: "Словарь: уступка, встречное предложение, предел цены", m: 20 },
            { d: "Вт", t: "Грамматика: Second Conditional (if + Past Simple, would)", m: 20 },
            { d: "Ср", t: "Диалог 1 «Торг о скидке»", m: 20 },
            { d: "Чт", t: "Аудирование: переговоры о цене", m: 15 },
            { d: "Пт", t: "Диалог 2 «Встречное предложение» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "concession", ipa: "/kənˈseʃn/", ru: "уступка", ex: "We are ready to make a concession on the price.", exRu: "Мы готовы пойти на уступку по цене.", tag: "переговоры" },
            { en: "bargain", ipa: "/ˈbɑːɡɪn/", ru: "торговаться; выгодная сделка", ex: "Let's bargain politely, not aggressively.", exRu: "Давайте торговаться вежливо, а не агрессивно.", tag: "переговоры" },
            { en: "counter-offer", ipa: "/ˈkaʊntər ˌɒfə/", ru: "встречное предложение", ex: "We made a counter-offer of 38,000 euros.", exRu: "Мы сделали встречное предложение — 38 000 евро.", tag: "переговоры" },
            { en: "lower", ipa: "/ˈləʊə/", ru: "снижать", ex: "Could you lower the price by five percent?", exRu: "Не могли бы вы снизить цену на пять процентов?", tag: "переговоры" },
            { en: "volume discount", ipa: "/ˈvɒljuːm ˌdɪskaʊnt/", ru: "скидка за объём", ex: "A volume discount is possible for large orders.", exRu: "Скидка за объём возможна для крупных заказов.", tag: "переговоры" },
            { en: "bottom line", ipa: "/ˌbɒtəm ˈlaɪn/", ru: "предел, минимально приемлемая цена", ex: "Our bottom line is 36,000 euros.", exRu: "Наш предел — 36 000 евро.", tag: "переговоры" },
            { en: "walk away", ipa: "/ˌwɔːk əˈweɪ/", ru: "выйти из сделки", ex: "We are ready to walk away if the terms are unfair.", exRu: "Мы готовы выйти из сделки, если условия несправедливы.", tag: "переговоры" },
            { en: "win-win", ipa: "/ˌwɪn ˈwɪn/", ru: "взаимовыгодный", ex: "Let's find a win-win solution.", exRu: "Давайте найдём взаимовыгодное решение.", tag: "переговоры" },
            { en: "trade-off", ipa: "/ˈtreɪd ɒf/", ru: "обмен уступками, компромисс", ex: "We can offer a trade-off: a lower price for a longer contract.", exRu: "Мы можем предложить обмен: более низкая цена за более длинный контракт.", tag: "переговоры" },
            { en: "flexibility", ipa: "/ˌfleksəˈbɪləti/", ru: "гибкость", ex: "Is there any flexibility on the delivery time?", exRu: "Есть ли гибкость по срокам поставки?", tag: "переговоры" },
            { en: "package", ipa: "/ˈpækɪdʒ/", ru: "пакет (условий)", ex: "We can offer a better package with training included.", exRu: "Мы можем предложить лучший пакет, включая обучение.", tag: "переговоры" },
            { en: "defer", ipa: "/dɪˈfɜː/", ru: "отсрочить", ex: "Could we defer the second payment until September?", exRu: "Можем мы отсрочить второй платёж до сентября?", tag: "переговоры" },
            { en: "loyalty", ipa: "/ˈlɔɪəlti/", ru: "лояльность", ex: "We value long-term loyalty, so we offer a special price.", exRu: "Мы ценим долгосрочную лояльность, поэтому предлагаем особую цену.", tag: "переговоры" },
            { en: "meet halfway", ipa: "/ˌmiːt ˌhɑːfˈweɪ/", ru: "пойти навстречу, сойтись посередине", ex: "Let's meet halfway: forty percent now and sixty after delivery.", exRu: "Давайте сойдёмся посередине: сорок процентов сейчас и шестьдесят после поставки.", tag: "переговоры" }
          ],
          grammar: [
            {
              title: "Second Conditional: if + Past Simple, would + глагол",
              text: "Гипотетическая ситуация в настоящем или будущем.\nIf we lowered the price by five percent, we would lose profit.\nIf you ordered fifty units, we would offer a volume discount.\nIf I were you, I would accept the counter-offer. (совет)\n\nВопрос: What would you do if the client asked for a bigger discount?\nОтрицание: If we didn't have flexibility, we wouldn't win this contract.",
              table: {
                head: ["Условие (if + Past Simple)", "Результат (would + глагол)"],
                rows: [
                  ["If we lowered the price by five percent,", "we would lose profit."],
                  ["If you ordered fifty units,", "we would offer a volume discount."],
                  ["If I were you,", "I would accept the counter-offer."]
                ]
              },
              tip: "В совете с I/he/she используйте were: If I were you, I would... В торге Second Conditional звучит мягко: это ещё не обязательство."
            },
            {
              title: "Мягкие фразы для торга",
              text: "If you could lower the price, we would sign the contract this week.\nWould you be able to offer a better package?\nWhat if we met halfway?\nWe could offer a trade-off: a longer contract in exchange for a lower price.\nIs there any flexibility on the payment terms?\nLet's find a win-win solution.",
              table: {
                head: ["Цель", "Фраза"],
                rows: [
                  ["попросить скидку", "Could you lower the price if we increased the volume?"],
                  ["предложить обмен", "We could offer a trade-off: ... in exchange for ..."],
                  ["узнать о гибкости", "Is there any flexibility on ...?"],
                  ["сделать встречное предложение", "We would be ready to sign if the price were 38,000."]
                ]
              },
              tip: "Никогда не говорите просто «Too expensive». Говорите: If the price were a bit lower, we would sign today."
            }
          ],
          dialogues: [
            {
              title: "Торг о скидке",
              scene: "Клиент просит скидку 10%. Вы предлагаете обмен уступками.",
              lines: [
                { who: "A", en: "Your price is higher than we expected. Could you give us a ten percent discount?", ru: "Ваша цена выше, чем мы ожидали. Не могли бы вы дать нам скидку десять процентов?" },
                { who: "B", en: "I appreciate your interest. If we lowered the price by ten percent, we would lose profit. But I understand you need a better deal.", ru: "Я ценю ваш интерес. Если бы мы снизили цену на десять процентов, мы потеряли бы прибыль. Но я понимаю, что вам нужны лучшие условия." },
                { who: "A", en: "What could you offer instead?", ru: "Что вы могли бы предложить взамен?" },
                { who: "B", en: "We could offer a trade-off: a five percent discount if you order thirty units instead of twenty.", ru: "Мы могли бы предложить обмен: скидку пять процентов, если вы закажете тридцать единиц вместо двадцати." },
                { who: "A", en: "Thirty units is a big volume for us. What about twenty-five?", ru: "Тридцать единиц — большой объём для нас. А двадцать пять?" },
                { who: "B", en: "Let's meet halfway: twenty-eight units and a five percent discount, plus free training for your staff.", ru: "Давайте сойдёмся посередине: двадцать восемь единиц и скидка пять процентов плюс бесплатное обучение для ваших сотрудников." },
                { who: "A", en: "That sounds like a better package. Could we defer the second payment until September?", ru: "Это звучит как лучший пакет. Могли бы мы отсрочить второй платёж до сентября?" },
                { who: "B", en: "If we deferred the payment, we would need a longer contract. Would a twelve-month contract work for you?", ru: "Если бы мы отсрочили платёж, нам понадобился бы более длинный контракт. Вам подошёл бы контракт на двенадцать месяцев?" },
                { who: "A", en: "Yes, that works. It looks like a win-win solution.", ru: "Да, подходит. Похоже, это взаимовыгодное решение." },
                { who: "B", en: "Great. I'll send you the updated offer today.", ru: "Отлично. Я пришлю вам обновлённое предложение сегодня." }
              ],
              note: "Формула торга: If you could..., we would... / We could offer a trade-off: ... if ... / Let's meet halfway."
            },
            {
              title: "Встречное предложение",
              scene: "Вы покупаете оборудование у поставщика и торгуетесь о цене и условиях.",
              lines: [
                { who: "A", en: "Your quotation is 42,000 euros. Our budget is thirty-six. That's our bottom line.", ru: "Ваше предложение — 42 000 евро. Наш бюджет — тридцать шесть. Это наш предел." },
                { who: "B", en: "I see. If we sold the system for thirty-six thousand, we wouldn't be able to include installation.", ru: "Понятно. Если бы мы продали систему за тридцать шесть тысяч, мы не смогли бы включить установку." },
                { who: "A", en: "We can install it ourselves. What if you lowered the price and we took care of the installation?", ru: "Мы можем установить её сами. Что если бы вы снизили цену, а мы взяли установку на себя?" },
                { who: "B", en: "That's an interesting trade-off. If you install it yourselves, our warranty would cover only the equipment, not the installation.", ru: "Интересный обмен. Если вы устанавливаете сами, наша гарантия распространялась бы только на оборудование, а не на установку." },
                { who: "A", en: "That's fair. And if we signed a three-year service contract, would you offer a better price?", ru: "Это справедливо. А если бы мы подписали трёхлетний сервисный контракт, вы бы предложили лучшую цену?" },
                { who: "B", en: "Yes. With a three-year service contract, we could offer 38,000 euros without installation.", ru: "Да. С трёхлетним сервисным контрактом мы могли бы предложить 38 000 евро без установки." },
                { who: "A", en: "We were hoping for 37,000. Is there any flexibility on that?", ru: "Мы рассчитывали на 37 000. Есть ли здесь гибкость?" },
                { who: "B", en: "As a gesture of loyalty to a new long-term partner, we could meet halfway at 37,500.", ru: "В знак лояльности к новому долгосрочному партнёру мы могли бы сойтись на 37 500." },
                { who: "A", en: "Deal. Send us the counter-offer in writing, please.", ru: "Договорились. Пришлите нам встречное предложение в письменном виде, пожалуйста." }
              ],
              note: "Мы никогда не говорим «нет» прямо: If we sold it for 36,000, we wouldn't be able to include installation."
            }
          ],
          listening: [
            {
              id: "igor-m7-w1-l1",
              title: "Переговоры о цене",
              note: "Слушайте и запишите, что предлагает каждая сторона.",
              script: [
                { en: "If you ordered fifty units, we would offer a ten percent volume discount.", ru: "Если бы вы заказали пятьдесят единиц, мы бы предложили скидку десять процентов за объём." },
                { en: "Our bottom line is thirty-seven thousand euros, including delivery.", ru: "Наш предел — тридцать семь тысяч евро, включая доставку." },
                { en: "If we met halfway on the price, we would sign the contract this week.", ru: "Если бы мы сошлись посередине по цене, мы бы подписали контракт на этой неделе." },
                { en: "We could defer the second payment until October if you needed more time.", ru: "Мы могли бы отсрочить второй платёж до октября, если бы вам нужно было больше времени." }
              ],
              qs: [
                { q: "What would the seller offer for fifty units?", options: ["Free installation", "A ten percent volume discount", "A longer warranty"], a: 1, explain: "a ten percent volume discount." },
                { q: "What is the seller's bottom line?", options: ["30,000 euros", "37,000 euros", "50,000 euros"], a: 1, explain: "Our bottom line is thirty-seven thousand euros." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "If we ___ the price, we would lose profit.", options: ["lowered", "lower", "will lower"], a: 0, tag: "Second Conditional", explain: "If + Past Simple, would + глагол." },
            { type: "gap", q: "If you ordered fifty units, we ___ (to offer) a volume discount.", a: "would offer", tag: "Second Conditional", explain: "Результат → would offer." },
            { type: "choice", q: "If I ___ you, I would accept the counter-offer.", options: ["am", "was", "were"], a: 2, tag: "Second Conditional", explain: "В совете: If I were you." },
            { type: "gap", q: "What ___ you do if the client asked for a bigger discount? (would / will)", a: "would", tag: "Second Conditional", explain: "would you do." },
            { type: "choice", q: "Let's ___ halfway: we pay fifty percent now and fifty after delivery.", options: ["meet", "go", "take"], a: 0, tag: "Лексика", explain: "meet halfway — сойтись посередине." },
            { type: "gap", q: "Our ___ line is 36,000 euros; we can't go lower. (предел, минимальная цена)", a: "bottom", tag: "Лексика", explain: "bottom line — предел цены." },
            { type: "translate", q: "Мы можем предложить уступку, если вы увеличите объём заказа.", a: "We can offer a concession if you increase the order volume.", accept: ["we can offer a concession if you increase the order volume", "we could offer a concession if you increased the order volume"], tag: "Перевод", explain: "concession — уступка; if + Present / Past Simple." },
            { type: "choice", q: "A ___ discount is possible for large orders.", options: ["volume", "volumetric", "voluminous"], a: 0, tag: "Лексика", explain: "volume discount — скидка за объём." }
          ]
        },
        {
          id: "m7w2",
          num: 2,
          title: "Неделя 2. Сроки и штрафы",
          focus: "Modals of possibility (may, might, could, must, can't), 14 слов о сроках и штрафах",
          plan: [
            { d: "Пн", t: "Словарь: штраф, просрочка, форс-мажор, продление", m: 20 },
            { d: "Вт", t: "Грамматика: модальные глаголы вероятности, in case of / unless / provided", m: 20 },
            { d: "Ср", t: "Диалог 1 «Поставка задерживается»", m: 20 },
            { d: "Чт", t: "Аудирование: сообщение о задержке поставки", m: 15 },
            { d: "Пт", t: "Диалог 2 «Штраф и продление срока» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "penalty", ipa: "/ˈpenəlti/", ru: "штраф, неустойка", ex: "The contract includes a penalty for late delivery.", exRu: "Договор предусматривает неустойку за просрочку поставки.", tag: "сроки" },
            { en: "fine", ipa: "/faɪn/", ru: "штраф", ex: "We had to pay a fine for the delay.", exRu: "Нам пришлось заплатить штраф за задержку.", tag: "сроки" },
            { en: "overdue", ipa: "/ˌəʊvəˈdjuː/", ru: "просроченный", ex: "The payment is two weeks overdue.", exRu: "Платёж просрочен на две недели.", tag: "сроки" },
            { en: "behind schedule", ipa: "/bɪˌhaɪnd ˈʃedjuːl/", ru: "с отставанием от графика", ex: "The project is two weeks behind schedule.", exRu: "Проект отстаёт от графика на две недели.", tag: "сроки" },
            { en: "on schedule", ipa: "/ɒn ˈʃedjuːl/", ru: "по графику", ex: "We are still on schedule.", exRu: "Мы всё ещё идём по графику.", tag: "сроки" },
            { en: "ahead of schedule", ipa: "/əˌhed əv ˈʃedjuːl/", ru: "с опережением графика", ex: "The first batch was delivered ahead of schedule.", exRu: "Первая партия была поставлена с опережением графика.", tag: "сроки" },
            { en: "force majeure", ipa: "/ˌfɔːs mæˈʒɜː/", ru: "форс-мажор", ex: "Force majeure includes natural disasters and strikes.", exRu: "Форс-мажор включает стихийные бедствия и забастовки.", tag: "сроки" },
            { en: "liable", ipa: "/ˈlaɪəbl/", ru: "ответственный (по закону)", ex: "The supplier is liable for late delivery.", exRu: "Поставщик несёт ответственность за просрочку поставки.", tag: "сроки" },
            { en: "claim", ipa: "/kleɪm/", ru: "претензия, требование", ex: "We may file a claim for compensation.", exRu: "Мы можем подать претензию на компенсацию.", tag: "сроки" },
            { en: "waive", ipa: "/weɪv/", ru: "не взыскивать, отказаться от права", ex: "We are ready to waive the penalty this time.", exRu: "На этот раз мы готовы не взыскивать штраф.", tag: "сроки" },
            { en: "extension", ipa: "/ɪkˈstenʃn/", ru: "продление", ex: "Could you grant us a two-week extension?", exRu: "Не могли бы вы предоставить нам продление на две недели?", tag: "сроки" },
            { en: "clause", ipa: "/klɔːz/", ru: "пункт, статья (договора)", ex: "Please check clause 7 on penalties.", exRu: "Пожалуйста, проверьте пункт 7 о штрафах.", tag: "сроки" },
            { en: "timeframe", ipa: "/ˈtaɪmfreɪm/", ru: "сроки, временные рамки", ex: "The timeframe for delivery is four weeks.", exRu: "Сроки поставки — четыре недели.", tag: "сроки" },
            { en: "risk", ipa: "/rɪsk/", ru: "риск", ex: "There is a risk of further delays.", exRu: "Есть риск дальнейших задержек.", tag: "сроки" }
          ],
          grammar: [
            {
              title: "Модальные глаголы вероятности: may, might, could, must, can't",
              text: "may / might / could — возможно (мы не уверены):\nThe shipment may arrive on Friday. The delay might be caused by customs. It could be a transport problem.\n\nmust — наверняка, почти уверены: The goods must be stuck at customs. (судя по всему)\ncan't — не может быть: It can't be a production problem — the batch was checked twice.",
              table: {
                head: ["Уверенность", "Модальный глагол", "Пример"],
                rows: [
                  ["возможно", "may / might / could", "The delay might be caused by the carrier."],
                  ["почти уверен", "must", "The goods must be stuck at customs."],
                  ["не может быть", "can't", "It can't be a production problem."]
                ]
              },
              tip: "might + have + V3 — о прошлом: The client might have missed our email."
            },
            {
              title: "Условия и штрафы: in case of, unless, provided (that)",
              text: "in case of + существительное: In case of late delivery, a penalty applies.\nunless + предложение: The penalty doesn't apply unless the delay lasts more than two weeks.\nprovided (that) + предложение: We can grant an extension provided that you confirm by Friday.",
              table: {
                head: ["Конструкция", "Значение", "Пример"],
                rows: [
                  ["in case of + сущ.", "в случае чего-то", "In case of force majeure, no penalty applies."],
                  ["unless + предложение", "если не", "The fine is waived unless the delay is caused by us."],
                  ["provided (that) + предложение", "при условии, что", "We agree provided that the price stays the same."]
                ]
              },
              tip: "В договоре эти связки встречаются постоянно: unless, provided that, in case of, subject to."
            }
          ],
          dialogues: [
            {
              title: "Поставка задерживается",
              scene: "Клиент звонит: партия не пришла в срок. Вы выясняете причину.",
              lines: [
                { who: "A", en: "Our first batch was due on Monday, but it hasn't arrived. What's going on?", ru: "Наша первая партия должна была прийти в понедельник, но её нет. Что происходит?" },
                { who: "B", en: "Let me check. The shipment may be delayed at customs — it's a new route for us.", ru: "Дайте проверю. Возможно, поставка задержалась на таможне — это новый маршрут для нас." },
                { who: "A", en: "Customs? Are you sure? Our contract says delivery is on schedule.", ru: "Таможня? Вы уверены? В нашем договоре сказано, что поставка по графику." },
                { who: "B", en: "I'm not sure yet. It might be a transport problem too. The goods must be stuck at the border — the carrier hasn't updated the tracking since Sunday.", ru: "Я пока не уверен. Это может быть и транспортная проблема. Товар, должно быть, застрял на границе — перевозчик не обновлял трекинг с воскресенья." },
                { who: "A", en: "Could it be a production problem?", ru: "Это может быть производственная проблема?" },
                { who: "B", en: "It can't be a production problem — your batch was checked twice before shipping. I'll call the carrier right now.", ru: "Это не может быть производственной проблемой — ваша партия была проверена дважды перед отгрузкой. Я сейчас же позвоню перевозчику." },
                { who: "A", en: "Please do. And remember, clause 7 says there is a penalty for late delivery.", ru: "Пожалуйста. И напомню: пункт 7 предусматривает штраф за просрочку поставки." },
                { who: "B", en: "I understand. I'll call you back within an hour with the exact information.", ru: "Понимаю. Я перезвоню вам в течение часа с точной информацией." }
              ],
              note: "Степень уверенности: may / might / could (возможно) → must (наверняка) → can't (не может быть)."
            },
            {
              title: "Штраф и продление срока",
              scene: "Задержка подтвердилась. Вы обсуждаете штраф и новый срок.",
              lines: [
                { who: "A", en: "So, the shipment is five days behind schedule. We intend to claim a penalty.", ru: "Итак, поставка отстаёт от графика на пять дней. Мы намерены потребовать штраф." },
                { who: "B", en: "I understand your position. The delay was caused by a strike at the port, so it may be treated as force majeure.", ru: "Я понимаю вашу позицию. Задержка была вызвана забастовкой в порту, поэтому она может быть признана форс-мажором." },
                { who: "A", en: "Force majeure? Our lawyers will need proof. Was the strike officially announced?", ru: "Форс-мажор? Нашим юристам понадобятся доказательства. Забастовка была официально объявлена?" },
                { who: "B", en: "Yes, we have the official notice. In case of force majeure, no penalty applies under clause 7.", ru: "Да, у нас есть официальное уведомление. В случае форс-мажора штраф по пункту 7 не применяется." },
                { who: "A", en: "We'll check it. But we still need the goods. When will they arrive?", ru: "Мы это проверим. Но товар нам всё ещё нужен. Когда он придёт?" },
                { who: "B", en: "If the port reopens tomorrow, the batch will arrive on Friday. We are also ready to waive the delivery fee as a gesture of goodwill.", ru: "Если порт откроется завтра, партия прибудет в пятницу. Мы также готовы не взыскивать плату за доставку в знак доброй воли." },
                { who: "A", en: "That's not enough if the strike continues. Could you grant us an extension of the payment timeframe?", ru: "Этого недостаточно, если забастовка продолжится. Не могли бы вы продлить срок оплаты?" },
                { who: "B", en: "Yes, we can extend the payment by two weeks, provided that you confirm the new delivery date in writing.", ru: "Да, мы можем продлить оплату на две недели при условии, что вы подтвердите новую дату поставки письменно." },
                { who: "A", en: "Agreed. Let's hope the second batch will be ahead of schedule.", ru: "Согласны. Будем надеяться, что вторая партия придёт с опережением графика." }
              ],
              note: "В переговорах о штрафах используйте условные связки: in case of, unless, provided that."
            }
          ],
          listening: [
            {
              id: "igor-m7-w2-l1",
              title: "Сообщение о задержке поставки",
              note: "Слушайте и запишите причину задержки и новые сроки.",
              script: [
                { en: "I'm calling about your order. The shipment might be delayed by three days.", ru: "Я звоню по поводу вашего заказа. Поставка может задержаться на три дня." },
                { en: "The delay must be caused by the road works near the port.", ru: "Задержка, должно быть, вызвана дорожными работами возле порта." },
                { en: "It can't be a customs problem — all the documents were checked yesterday.", ru: "Это не может быть проблемой с таможней — все документы проверили вчера." },
                { en: "If the lorry arrives on Thursday, the goods will be delivered ahead of schedule.", ru: "Если грузовик прибудет в четверг, товар будет доставлен с опережением графика." }
              ],
              qs: [
                { q: "What might cause the delay?", options: ["A customs problem", "Road works near the port", "A production problem"], a: 1, explain: "must be caused by the road works near the port." },
                { q: "What does the speaker say about customs?", options: ["Customs is the main problem", "It can't be a customs problem", "Customs will delay the goods by a week"], a: 1, explain: "It can't be a customs problem." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The delay ___ be caused by customs; we are not sure yet.", options: ["may", "must", "can't"], a: 0, tag: "Модальные", explain: "Не уверены → may / might / could." },
            { type: "gap", q: "The goods ___ be stuck at customs — every lorry is there today. (наверняка)", a: "must", tag: "Модальные", explain: "Почти уверены → must." },
            { type: "choice", q: "It ___ be a production problem — the batch was checked twice.", options: ["must", "can't", "may"], a: 1, tag: "Модальные", explain: "Не может быть → can't." },
            { type: "gap", q: "The project is two weeks ___ schedule. (с отставанием)", a: "behind", tag: "Лексика", explain: "behind schedule — с отставанием от графика." },
            { type: "choice", q: "The payment is two weeks ___ .", options: ["overdue", "overdued", "overdoing"], a: 0, tag: "Лексика", explain: "overdue — просроченный." },
            { type: "gap", q: "Could you grant us a two-week ___ ? (продление)", a: "extension", tag: "Лексика", explain: "extension — продление." },
            { type: "translate", q: "Штраф не применяется в случае форс-мажора.", a: "The penalty does not apply in case of force majeure.", accept: ["the penalty does not apply in case of force majeure", "the penalty doesn't apply in case of force majeure", "no penalty applies in case of force majeure"], tag: "Перевод", explain: "in case of + существительное." },
            { type: "choice", q: "Please check clause 7 on ___ in the contract.", options: ["penalties", "penalty", "penalizing"], a: 0, tag: "Лексика", explain: "penalties — штрафы, неустойки." }
          ]
        },
        {
          id: "m7w3",
          num: 3,
          title: "Неделя 3. Сложный клиент",
          focus: "Hedging (may, might, seem, appear, I'm afraid), 14 слов о жалобах и их решении",
          plan: [
            { d: "Пн", t: "Словарь: жалоба, извинение, возврат, замена", m: 20 },
            { d: "Вт", t: "Грамматика: hedging — осторожные формулировки", m: 20 },
            { d: "Ср", t: "Диалог 1 «Разгневанный клиент»", m: 20 },
            { d: "Чт", t: "Аудирование: жалоба клиента", m: 15 },
            { d: "Пт", t: "Диалог 2 «Клиент просит невозможного» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "complaint", ipa: "/kəmˈpleɪnt/", ru: "жалоба, претензия", ex: "We received a serious complaint from the client.", exRu: "Мы получили серьёзную жалобу от клиента.", tag: "сложный клиент" },
            { en: "dissatisfied", ipa: "/ˌdɪsˈsætɪsfaɪd/", ru: "недовольный", ex: "The client is dissatisfied with the delivery time.", exRu: "Клиент недоволен сроком поставки.", tag: "сложный клиент" },
            { en: "patience", ipa: "/ˈpeɪʃns/", ru: "терпение", ex: "Thank you for your patience.", exRu: "Спасибо за ваше терпение.", tag: "сложный клиент" },
            { en: "apology", ipa: "/əˈpɒlədʒi/", ru: "извинение", ex: "Please accept our sincere apologies.", exRu: "Пожалуйста, примите наши искренние извинения.", tag: "сложный клиент" },
            { en: "misunderstanding", ipa: "/ˌmɪsʌndəˈstændɪŋ/", ru: "недоразумение", ex: "I'm sure this is a misunderstanding.", exRu: "Я уверен, это недоразумение.", tag: "сложный клиент" },
            { en: "clarify", ipa: "/ˈklærəfaɪ/", ru: "прояснить, уточнить", ex: "Could you clarify what exactly went wrong?", exRu: "Не могли бы вы уточнить, что именно пошло не так?", tag: "сложный клиент" },
            { en: "acknowledge", ipa: "/əkˈnɒlɪdʒ/", ru: "признавать", ex: "I acknowledge that we made a mistake.", exRu: "Я признаю, что мы допустили ошибку.", tag: "сложный клиент" },
            { en: "resolve", ipa: "/rɪˈzɒlv/", ru: "урегулировать, решить", ex: "We will resolve the issue within 24 hours.", exRu: "Мы решим вопрос в течение 24 часов.", tag: "сложный клиент" },
            { en: "refund", ipa: "/ˈriːfʌnd/", ru: "возврат денег", ex: "We can offer a full refund or a replacement.", exRu: "Мы можем предложить полный возврат или замену.", tag: "сложный клиент" },
            { en: "replacement", ipa: "/rɪˈpleɪsmənt/", ru: "замена", ex: "A replacement will be sent tomorrow.", exRu: "Замена будет отправлена завтра.", tag: "сложный клиент" },
            { en: "goodwill", ipa: "/ˌɡʊdˈwɪl/", ru: "добрая воля", ex: "As a gesture of goodwill, we will waive the delivery fee.", exRu: "В знак доброй воли мы не будем брать плату за доставку.", tag: "сложный клиент" },
            { en: "threaten", ipa: "/ˈθretn/", ru: "угрожать", ex: "The client threatened to cancel the contract.", exRu: "Клиент пригрозил расторгнуть контракт.", tag: "сложный клиент" },
            { en: "cancel", ipa: "/ˈkænsl/", ru: "отменять", ex: "He wants to cancel the order.", exRu: "Он хочет отменить заказ.", tag: "сложный клиент" },
            { en: "interrupt", ipa: "/ˌɪntəˈrʌpt/", ru: "перебивать", ex: "Don't interrupt the client, even if he is wrong.", exRu: "Не перебивайте клиента, даже если он неправ.", tag: "сложный клиент" }
          ],
          grammar: [
            {
              title: "Hedging: говорим осторожно и дипломатично",
              text: "it seems (that) / it appears (that) — кажется, по-видимому:\nIt seems that the delay was caused by the carrier.\n\nmay / might / could — возможно:\nThe information may be incomplete. The client might have missed our email.\n\nappear / seem + to + глагол:\nThere appears to be a misunderstanding.\n\ntend to — обычно, как правило: We tend to deliver within four weeks.\n\nI'm afraid — боюсь, к сожалению (вежливый отказ): I'm afraid we can't offer a bigger discount.\nPerhaps / possibly — возможно, может быть: Perhaps we could find another solution.",
              table: {
                head: ["Приём", "Пример", "Зачем"],
                rows: [
                  ["It seems that ...", "It seems that the delay was caused by the carrier.", "не обвинять напрямую"],
                  ["might have + V3", "The client might have missed our email.", "осторожная догадка о прошлом"],
                  ["I'm afraid ...", "I'm afraid we can't offer a bigger discount.", "вежливый отказ"],
                  ["Perhaps we could ...", "Perhaps we could find another solution.", "мягкое предложение"]
                ]
              },
              tip: "Hedging — это не неуверенность, а вежливость. I'm afraid звучит мягче, чем No."
            },
            {
              title: "Как успокоить сложного клиента",
              text: "1. Выслушать: Let me hear you out. / I understand how frustrating this is.\n2. Поблагодарить: Thank you for your patience.\n3. Признать и извиниться: I acknowledge that we made a mistake, and I apologize.\n4. Прояснить: Let me clarify what happened.\n5. Предложить решение: Here is what we can do: ...\n6. Жест доброй воли: As a gesture of goodwill, we will ...\n7. Держать в курсе: I'll keep you updated personally.",
              tip: "Сначала эмоции, потом факты. Клиент успокаивается, когда чувствует, что его услышали."
            }
          ],
          dialogues: [
            {
              title: "Разгневанный клиент",
              scene: "Клиент в ярости: оборудование простояло два дня. Он угрожает отменить контракт.",
              lines: [
                { who: "A", en: "This is unacceptable! Your equipment has been down for two days, and nobody has called me back!", ru: "Это неприемлемо! Ваше оборудование простаивает два дня, и никто мне не перезвонил!" },
                { who: "B", en: "Mr. Ivanov, I understand how frustrating this is. Thank you for telling me. Let me hear you out.", ru: "Господин Иванов, я понимаю, как это неприятно. Спасибо, что сообщили. Дайте мне вас выслушать." },
                { who: "A", en: "I want to cancel the contract and get a full refund!", ru: "Я хочу расторгнуть контракт и получить полный возврат денег!" },
                { who: "B", en: "I acknowledge that we made a mistake with the response time, and I apologize. Let me clarify what happened, and then I'll offer a solution.", ru: "Я признаю, что мы допустили ошибку со временем реакции, и приношу извинения. Позвольте прояснить, что произошло, а затем я предложу решение." },
                { who: "A", en: "Fine. What happened?", ru: "Хорошо. Что произошло?" },
                { who: "B", en: "It appears that the spare part was sent to the wrong warehouse. It is already on its way to you and will arrive this evening.", ru: "Похоже, запасная часть была отправлена не на тот склад. Она уже в пути и прибудет сегодня вечером." },
                { who: "A", en: "And who will pay for our downtime?", ru: "А кто оплатит наш простой?" },
                { who: "B", en: "As a gesture of goodwill, we will waive the service fee for the next quarter and extend your warranty by three months. I'll personally keep you updated until the equipment is running.", ru: "В знак доброй воли мы не будем брать плату за обслуживание в следующем квартале и продлим гарантию на три месяца. Я лично буду держать вас в курсе, пока оборудование не заработает." },
                { who: "A", en: "That sounds more reasonable. But if it happens again, we will consider a refund.", ru: "Это звучит разумнее. Но если это повторится, мы рассмотрим возврат денег." },
                { who: "B", en: "I understand. Our engineer will be at your site at seven o'clock.", ru: "Понимаю. Наш инженер будет у вас в семь часов." }
              ],
              note: "Схема: выслушать → признать → извиниться → прояснить → решение → жест доброй воли → держать в курсе."
            },
            {
              title: "Клиент просит невозможного",
              scene: "Клиент требует скидку 30% и доставку завтра. Вы вежливо отказываете и предлагаете альтернативу.",
              lines: [
                { who: "A", en: "We need a thirty percent discount and delivery by tomorrow. Otherwise we'll go to your competitor.", ru: "Нам нужна скидка тридцать процентов и доставка до завтра. Иначе мы уйдём к вашему конкуренту." },
                { who: "B", en: "I'm afraid a thirty percent discount is not possible on this product. However, I'd like to find a solution that works for you.", ru: "Боюсь, скидка тридцать процентов на этот продукт невозможна. Однако я хотел бы найти решение, которое вам подойдёт." },
                { who: "A", en: "We need it tomorrow, or the deal is off.", ru: "Нам нужно завтра, иначе сделки не будет." },
                { who: "B", en: "Delivery by tomorrow may be difficult, because the goods must go through quality control. It might be possible to deliver part of the order tomorrow and the rest on Friday.", ru: "Доставка до завтра может быть затруднительна, потому что товар должен пройти контроль качества. Возможно, удастся доставить часть заказа завтра, а остальное в пятницу." },
                { who: "A", en: "Part of the order is useless for us.", ru: "Часть заказа для нас бесполезна." },
                { who: "B", en: "I see. Perhaps we could arrange express delivery for the whole order on Thursday. That would add a small transport fee, but I could ask my manager to waive it.", ru: "Понятно. Возможно, мы могли бы организовать экспресс-доставку всего заказа в четверг. Это добавит небольшую плату за транспорт, но я мог бы попросить руководителя не брать её." },
                { who: "A", en: "And the discount?", ru: "А скидка?" },
                { who: "B", en: "I'm afraid we can't offer thirty percent, but we could offer ten percent for a two-year service contract. It seems like a fair compromise.", ru: "Боюсь, тридцать процентов мы предложить не можем, но могли бы дать десять процентов за двухлетний сервисный контракт. Это кажется справедливым компромиссом." },
                { who: "A", en: "Ten percent and Thursday delivery. Send me the details.", ru: "Десять процентов и доставка в четверг. Пришлите детали." },
                { who: "B", en: "Certainly. I'll send them within an hour.", ru: "Конечно. Пришлю в течение часа." }
              ],
              note: "Вежливый отказ: I'm afraid ... is not possible. Мягкое предложение: Perhaps we could ... / It might be possible to ..."
            }
          ],
          listening: [
            {
              id: "igor-m7-w3-l1",
              title: "Жалоба клиента",
              note: "Слушайте и запишите, чем недоволен клиент и что предлагает менеджер.",
              script: [
                { en: "The client is dissatisfied because the replacement part arrived five days late.", ru: "Клиент недоволен, потому что замена пришла на пять дней позже." },
                { en: "It seems that the delay was caused by a misunderstanding between two departments.", ru: "Похоже, задержка произошла из-за недоразумения между двумя отделами." },
                { en: "As a gesture of goodwill, we will waive the delivery fee and extend the warranty.", ru: "В знак доброй воли мы не будем брать плату за доставку и продлим гарантию." },
                { en: "The client might have missed our first email, so I will call him personally today.", ru: "Возможно, клиент пропустил наше первое письмо, поэтому я лично позвоню ему сегодня." }
              ],
              qs: [
                { q: "Why is the client dissatisfied?", options: ["The replacement part arrived five days late", "The invoice was wrong", "The equipment was too expensive"], a: 0, explain: "the replacement part arrived five days late." },
                { q: "What does the manager offer as a gesture of goodwill?", options: ["A full refund", "Waiving the delivery fee and extending the warranty", "A thirty percent discount"], a: 1, explain: "waive the delivery fee and extend the warranty." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ that the delay was caused by the carrier.", options: ["It seems", "It seem", "It seeming"], a: 0, tag: "Hedging", explain: "It seems that ... — кажется, что..." },
            { type: "gap", q: "The client ___ have missed our email. (возможно: might / must)", a: "might", accept: ["may", "could"], tag: "Hedging", explain: "might / may / could have missed — возможно, пропустил." },
            { type: "choice", q: "I'm ___ we can't offer a bigger discount.", options: ["afraid", "fear", "scared"], a: 0, tag: "Hedging", explain: "I'm afraid — вежливый отказ." },
            { type: "gap", q: "There ___ to be a misunderstanding. (кажется: appears / seems)", a: "appears", accept: ["seems"], tag: "Hedging", explain: "There appears / seems to be ..." },
            { type: "choice", q: "Please accept our sincere ___ for the delay.", options: ["apologies", "apology", "apologize"], a: 0, tag: "Лексика", explain: "sincere apologies — искренние извинения." },
            { type: "gap", q: "As a gesture of ___ , we will waive the delivery fee. (доброй воли)", a: "goodwill", tag: "Лексика", explain: "gesture of goodwill — жест доброй воли." },
            { type: "translate", q: "Я признаю, что мы допустили ошибку.", a: "I acknowledge that we made a mistake.", accept: ["i acknowledge that we made a mistake", "i acknowledge we made a mistake"], tag: "Перевод", explain: "acknowledge — признавать." },
            { type: "choice", q: "Don't ___ the client, even if he is wrong.", options: ["interrupt", "interrupts", "interrupting"], a: 0, tag: "Лексика", explain: "Don't interrupt — не перебивайте." }
          ]
        },
        {
          id: "m7w4",
          num: 4,
          title: "Неделя 4. Контракт и договорённости",
          focus: "Future Perfect, by / by the time, лексика контракта, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: условия договора, обязательства, нарушение, приложение", m: 20 },
            { d: "Вт", t: "Грамматика: Future Perfect (will have + V3), by / by the time", m: 20 },
            { d: "Ср", t: "Диалог 1 «Проверяем договор перед подписанием»", m: 20 },
            { d: "Чт", t: "Аудирование: обсуждение условий контракта", m: 15 },
            { d: "Пт", t: "Диалог 2 «Что мы успеем к дате» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 7", m: 30 }
          ],
          vocab: [
            { en: "terms and conditions", ipa: "/ˌtɜːmz ən kənˈdɪʃnz/", ru: "условия договора", ex: "Please read the terms and conditions carefully.", exRu: "Пожалуйста, внимательно прочитайте условия договора.", tag: "контракт" },
            { en: "party", ipa: "/ˈpɑːti/", ru: "сторона (договора)", ex: "Both parties must sign the agreement.", exRu: "Обе стороны должны подписать соглашение.", tag: "контракт" },
            { en: "obligation", ipa: "/ˌɒblɪˈɡeɪʃn/", ru: "обязательство", ex: "The contract sets out the obligations of both parties.", exRu: "Договор определяет обязательства обеих сторон.", tag: "контракт" },
            { en: "breach", ipa: "/briːtʃ/", ru: "нарушение (договора)", ex: "A breach of contract may lead to a penalty.", exRu: "Нарушение договора может привести к штрафу.", tag: "контракт" },
            { en: "expire", ipa: "/ɪkˈspaɪə/", ru: "истекать (о сроке)", ex: "The contract expires on the 31st of December.", exRu: "Договор истекает 31 декабря.", tag: "контракт" },
            { en: "renew", ipa: "/rɪˈnjuː/", ru: "продлевать", ex: "We can renew the contract for another year.", exRu: "Мы можем продлить договор ещё на год.", tag: "контракт" },
            { en: "terminate", ipa: "/ˈtɜːmɪneɪt/", ru: "расторгнуть", ex: "Either party may terminate the contract with thirty days' notice.", exRu: "Любая сторона может расторгнуть договор, уведомив за тридцать дней.", tag: "контракт" },
            { en: "binding", ipa: "/ˈbaɪndɪŋ/", ru: "обязательный (юридически)", ex: "This agreement is legally binding.", exRu: "Это соглашение имеет юридическую силу.", tag: "контракт" },
            { en: "dispute", ipa: "/dɪˈspjuːt/", ru: "спор", ex: "Disputes are resolved through negotiations.", exRu: "Споры решаются путём переговоров.", tag: "контракт" },
            { en: "arbitration", ipa: "/ˌɑːbɪˈtreɪʃn/", ru: "арбитраж", ex: "If the parties cannot agree, the dispute goes to arbitration.", exRu: "Если стороны не могут договориться, спор передаётся в арбитраж.", tag: "контракт" },
            { en: "governing law", ipa: "/ˌɡʌvənɪŋ ˈlɔː/", ru: "применимое право", ex: "The governing law is the law of the buyer's country.", exRu: "Применимое право — право страны покупателя.", tag: "контракт" },
            { en: "annex", ipa: "/ˈæneks/", ru: "приложение (к договору)", ex: "The scope of work is described in Annex A.", exRu: "Объём работ описан в Приложении А.", tag: "контракт" },
            { en: "original", ipa: "/əˈrɪdʒənl/", ru: "оригинал", ex: "We need two originals of the contract.", exRu: "Нам нужно два оригинала договора.", tag: "контракт" },
            { en: "come into force", ipa: "/ˌkʌm ɪntə ˈfɔːs/", ru: "вступить в силу", ex: "The contract comes into force upon signature.", exRu: "Договор вступает в силу с момента подписания.", tag: "контракт" }
          ],
          grammar: [
            {
              title: "Future Perfect: will have + V3",
              text: "Действие завершится к определённому моменту в будущем.\nBy the end of June, we will have delivered the first batch.\nBy Friday, we will have signed the contract.\nThey will have installed the system by the end of the month.\n\nВопрос: Will you have finished the report by Monday? — Yes, I will. / No, I won't.\nОтрицание: We won't have completed the testing by Friday.",
              table: {
                head: ["Маркер", "Значение", "Пример"],
                rows: [
                  ["by + время", "к какому-то моменту", "By Friday, we will have signed the contract."],
                  ["by the end of ...", "к концу периода", "By the end of June, we will have delivered the batch."],
                  ["before + время", "до", "They will have finished the work before the audit."]
                ]
              },
              tip: "by Friday — к пятнице (действие завершено). until Friday — до пятницы (действие продолжается): We will work until Friday."
            },
            {
              title: "by the time + Present Simple, ... Future Perfect",
              text: "By the time the equipment arrives, we will have prepared the site.\nBy the time the client comes, we will have installed the panel.\nBy the time you receive this letter, we will have shipped the order.\n\nПосле by the time — Present Simple (не will).",
              table: {
                head: ["Придаточное (by the time + Present Simple)", "Главное (Future Perfect)"],
                rows: [
                  ["By the time the equipment arrives,", "we will have prepared the site."],
                  ["By the time the audit starts,", "we will have finished the testing."],
                  ["By the time you call,", "the engineer will have left."]
                ]
              },
              tip: "Сравните: When the equipment arrives, we will test it (сначала приедет, потом проверим) — By the time the equipment arrives, we will have prepared the site (подготовим раньше)."
            }
          ],
          dialogues: [
            {
              title: "Проверяем договор перед подписанием",
              scene: "Вы и юрист проверяете контракт с поставщиком перед подписанием.",
              lines: [
                { who: "A", en: "Have you read the terms and conditions?", ru: "Вы прочитали условия договора?" },
                { who: "B", en: "Yes. It's a standard contract. There are some important points for both parties.", ru: "Да. Это стандартный договор. Есть несколько важных пунктов для обеих сторон." },
                { who: "A", en: "Let's check the obligations first.", ru: "Давайте сначала проверим обязательства." },
                { who: "B", en: "The supplier is liable for late delivery unless the delay is caused by force majeure. In case of a breach, a penalty of 0.5 percent per week applies.", ru: "Поставщик несёт ответственность за просрочку, если задержка не вызвана форс-мажором. В случае нарушения применяется неустойка 0,5 процента в неделю." },
                { who: "A", en: "Good. What about the scope of work?", ru: "Хорошо. А что с объёмом работ?" },
                { who: "B", en: "It's described in Annex A. The contract expires on the 31st of December, and we can renew it for another year.", ru: "Он описан в Приложении А. Договор истекает 31 декабря, и мы можем продлить его ещё на год." },
                { who: "A", en: "Can either party terminate it?", ru: "Может ли любая сторона его расторгнуть?" },
                { who: "B", en: "Yes, with thirty days' notice. Disputes go to arbitration, and the governing law is Russian law. The contract is legally binding and comes into force upon signature.", ru: "Да, с уведомлением за тридцать дней. Споры передаются в арбитраж, применимое право — российское. Договор имеет юридическую силу и вступает в силу с момента подписания." },
                { who: "A", en: "We need two originals of the contract. By Friday, we will have signed it, and by the end of June, the supplier will have delivered the first batch.", ru: "Нам нужно два оригинала договора. К пятнице мы его подпишем, а к концу июня поставщик поставит первую партию." }
              ],
              note: "Лексика контракта: terms and conditions, obligations, breach, penalty, expire, renew, terminate, binding, dispute, arbitration, governing law, Annex, come into force."
            },
            {
              title: "Что мы успеем к дате",
              scene: "Руководитель проекта и инженер сверяют план работ по контракту.",
              lines: [
                { who: "A", en: "The handover date is the thirtieth of June. Will we have finished everything by then?", ru: "Дата сдачи — тридцатое июня. Мы всё закончим к этому времени?" },
                { who: "B", en: "Let's check. By the end of May, we will have installed all panels.", ru: "Давайте проверим. К концу мая мы установим все щиты." },
                { who: "A", en: "And the testing?", ru: "А испытания?" },
                { who: "B", en: "By the tenth of June, we will have tested all circuits and prepared the test reports.", ru: "К десятому июня мы проверим все цепи и подготовим протоколы испытаний." },
                { who: "A", en: "What about the training for the client's staff?", ru: "А обучение персонала заказчика?" },
                { who: "B", en: "We will have trained their operators by the twentieth of June, so they will be ready before the handover.", ru: "Мы обучим их операторов к двадцатому июня, так что они будут готовы до сдачи." },
                { who: "A", en: "And the as-built drawings?", ru: "А исполнительные схемы?" },
                { who: "B", en: "By the time we hand over the system, we will have sent them to the client. So by the thirtieth of June, we will have completed the whole scope of work.", ru: "К моменту сдачи системы мы отправим их заказчику. Так что к тридцатому июня мы выполним весь объём работ." },
                { who: "A", en: "Good. And we won't have paid any penalties, I hope.", ru: "Хорошо. И штрафов мы, надеюсь, не заплатим." }
              ],
              note: "Future Perfect + маркеры: by the end of May, by the tenth of June, by the time we hand over."
            }
          ],
          listening: [
            {
              id: "igor-m7-w4-l1",
              title: "Обсуждение условий контракта",
              note: "Слушайте и запишите сроки и условия, о которых договорились.",
              script: [
                { en: "By Friday, both parties will have signed the contract.", ru: "К пятнице обе стороны подпишут контракт." },
                { en: "The contract comes into force upon signature and expires in two years.", ru: "Договор вступает в силу с момента подписания и истекает через два года." },
                { en: "If there is a breach, the dispute will go to arbitration.", ru: "В случае нарушения спор будет передан в арбитраж." },
                { en: "By the time the equipment arrives, we will have prepared the site and trained the staff.", ru: "К моменту прибытия оборудования мы подготовим площадку и обучим персонал." }
              ],
              qs: [
                { q: "When will the contract come into force?", options: ["Upon delivery", "Upon signature", "After the first payment"], a: 1, explain: "comes into force upon signature." },
                { q: "Where will a dispute go?", options: ["To the court", "To arbitration", "To the supplier's manager"], a: 1, explain: "the dispute will go to arbitration." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "By Friday, we ___ have signed the contract.", options: ["will", "would", "are"], a: 0, tag: "Future Perfect", explain: "Future Perfect: will have + V3." },
            { type: "gap", q: "By the end of June, we ___ (to deliver) the first batch. (Future Perfect)", a: "will have delivered", tag: "Future Perfect", explain: "will have delivered." },
            { type: "choice", q: "The contract ___ on the 31st of December.", options: ["expires", "expire", "expiring"], a: 0, tag: "Лексика", explain: "The contract expires — истекает." },
            { type: "gap", q: "Either party may ___ the contract with thirty days' notice. (расторгнуть)", a: "terminate", tag: "Лексика", explain: "terminate — расторгнуть." },
            { type: "choice", q: "This agreement is legally ___ .", options: ["bind", "binding", "bound"], a: 1, tag: "Лексика", explain: "legally binding — юридически обязательное." },
            { type: "gap", q: "The scope of work is described in ___ A. (приложение)", a: "annex", tag: "Лексика", explain: "Annex A — Приложение А." },
            { type: "translate", q: "К пятнице мы подпишем договор.", a: "By Friday, we will have signed the contract.", accept: ["by friday we will have signed the contract", "we will have signed the contract by friday", "we'll have signed the contract by friday"], tag: "Перевод", explain: "by Friday + Future Perfect." },
            { type: "choice", q: "The contract ___ into force upon signature.", options: ["comes", "come", "coming"], a: 0, tag: "Лексика", explain: "comes into force — вступает в силу." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 7",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "If we ___ the price, we would lose profit.", options: ["lowered", "lower", "will lower"], a: 0, tag: "Second Conditional", explain: "If + Past Simple, would + глагол." },
          { type: "gap", q: "If you ordered fifty units, we ___ (to offer) a volume discount.", a: "would offer", tag: "Second Conditional", explain: "would offer." },
          { type: "choice", q: "If I ___ you, I would accept the counter-offer.", options: ["am", "was", "were"], a: 2, tag: "Second Conditional", explain: "If I were you." },
          { type: "gap", q: "Let's ___ halfway: forty percent now and sixty after delivery. (сойтись посередине)", a: "meet", tag: "Лексика", explain: "meet halfway." },
          { type: "translate", q: "Мы можем предложить уступку, если вы увеличите объём заказа.", a: "We can offer a concession if you increase the order volume.", accept: ["we can offer a concession if you increase the order volume", "we could offer a concession if you increased the order volume"], tag: "Перевод", explain: "concession — уступка." },
          { type: "choice", q: "The delay ___ be caused by customs; we are not sure yet.", options: ["may", "must", "can't"], a: 0, tag: "Модальные", explain: "Не уверены → may." },
          { type: "gap", q: "The goods ___ be stuck at customs — every lorry is there today. (наверняка)", a: "must", tag: "Модальные", explain: "Почти уверены → must." },
          { type: "choice", q: "It ___ be a production problem — the batch was checked twice.", options: ["must", "can't", "may"], a: 1, tag: "Модальные", explain: "Не может быть → can't." },
          { type: "gap", q: "The project is two weeks ___ schedule. (с отставанием)", a: "behind", tag: "Лексика", explain: "behind schedule." },
          { type: "gap", q: "Could you grant us a two-week ___ ? (продление)", a: "extension", tag: "Лексика", explain: "extension." },
          { type: "choice", q: "I'm ___ we can't offer a bigger discount.", options: ["afraid", "fear", "scared"], a: 0, tag: "Hedging", explain: "I'm afraid — вежливый отказ." },
          { type: "gap", q: "The client ___ have missed our email. (возможно: might / must)", a: "might", accept: ["may", "could"], tag: "Hedging", explain: "might have missed." },
          { type: "choice", q: "By Friday, we ___ have signed the contract.", options: ["will", "would", "are"], a: 0, tag: "Future Perfect", explain: "will have signed." },
          { type: "gap", q: "By the end of June, we ___ (to deliver) the first batch. (Future Perfect)", a: "will have delivered", tag: "Future Perfect", explain: "will have delivered." },
          { type: "translate", q: "К пятнице мы подпишем договор.", a: "By Friday, we will have signed the contract.", accept: ["by friday we will have signed the contract", "we will have signed the contract by friday"], tag: "Перевод", explain: "by Friday + Future Perfect." }
        ]
      },
      tips: [
        "В торге используйте Second Conditional: If you could..., we would... — это звучит как вариант, а не как требование.",
        "Говоря о задержках, выбирайте степень уверенности: might be (возможно) → must be (наверняка) → can't be (не может быть).",
        "Со сложным клиентом сначала выслушайте и признайте проблему, и только потом предлагайте решение и жест добровольной воли."
      ]
    },
    {
      id: "m8",
      num: 8,
      title: "Месяц 8. Деловая переписка: полный курс",
      subtitle: "Запрос и предложение, напоминания и follow-up, претензия и извинение, переписка в проекте",
      goal: "К концу месяца вы пишете деловые письма в формальном стиле: запрос и предложение, вежливые напоминания, претензия и извинение, а также рабочие письма по проекту с пересказом договорённостей.",
      weeks: [
        {
          id: "m8w1",
          num: 1,
          title: "Неделя 1. Запрос и предложение",
          focus: "Formal vs informal, структура письма, 14 слов о переписке",
          plan: [
            { d: "Пн", t: "Словарь: структура письма и элементы переписки", m: 20 },
            { d: "Вт", t: "Грамматика: формальный и неформальный стиль, письмо-запрос", m: 20 },
            { d: "Ср", t: "Диалог 1 «Запрос цен: переписываем письмо»", m: 20 },
            { d: "Чт", t: "Аудирование: письмо-запрос", m: 15 },
            { d: "Пт", t: "Диалог 2 «Ответ на запрос: предложение» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "recipient", ipa: "/rɪˈsɪpiənt/", ru: "получатель", ex: "Check that the recipient's name is spelled correctly.", exRu: "Проверьте, что имя получателя написано правильно.", tag: "письмо" },
            { en: "sender", ipa: "/ˈsendə/", ru: "отправитель", ex: "The sender's email address is missing.", exRu: "Не указан адрес электронной почты отправителя.", tag: "письмо" },
            { en: "subject line", ipa: "/ˈsʌbdʒɪkt laɪn/", ru: "тема письма", ex: "The subject line should be short and clear.", exRu: "Тема письма должна быть короткой и понятной.", tag: "письмо" },
            { en: "salutation", ipa: "/ˌsæljuˈteɪʃn/", ru: "приветствие (в письме)", ex: "Use a formal salutation: Dear Mr Smith.", exRu: "Используйте формальное приветствие: Dear Mr Smith.", tag: "письмо" },
            { en: "closing", ipa: "/ˈkləʊzɪŋ/", ru: "заключительная часть письма", ex: "End the email with a polite closing.", exRu: "Завершите письмо вежливой заключительной фразой.", tag: "письмо" },
            { en: "sign-off", ipa: "/ˈsaɪn ɒf/", ru: "формула прощания в конце письма", ex: "Best regards is a standard sign-off.", exRu: "Best regards — стандартная формула прощания.", tag: "письмо" },
            { en: "prompt", ipa: "/prɒmpt/", ru: "быстрый, незамедлительный", ex: "Thank you for your prompt reply.", exRu: "Спасибо за ваш быстрый ответ.", tag: "письмо" },
            { en: "courteous", ipa: "/ˈkɜːtiəs/", ru: "вежливый", ex: "Keep the tone courteous even in a complaint.", exRu: "Сохраняйте вежливый тон даже в претензии.", tag: "письмо" },
            { en: "concise", ipa: "/kənˈsaɪs/", ru: "краткий, лаконичный", ex: "A business email should be clear and concise.", exRu: "Деловое письмо должно быть ясным и лаконичным.", tag: "письмо" },
            { en: "draft", ipa: "/drɑːft/", ru: "черновик", ex: "I've attached the draft contract.", exRu: "Я приложил черновик договора.", tag: "письмо" },
            { en: "proofread", ipa: "/ˈpruːfriːd/", ru: "вычитывать, проверять", ex: "Always proofread your email before sending it.", exRu: "Всегда вычитывайте письмо перед отправкой.", tag: "письмо" },
            { en: "cc", ipa: "/ˌsiː ˈsiː/", ru: "копия (электронного письма)", ex: "Please cc the project manager.", exRu: "Пожалуйста, поставьте в копию руководителя проекта.", tag: "письмо" },
            { en: "forward", ipa: "/ˈfɔːwəd/", ru: "переслать", ex: "Could you forward this email to the finance department?", exRu: "Не могли бы вы переслать это письмо в финансовый отдел?", tag: "письмо" },
            { en: "enclose", ipa: "/ɪnˈkləʊz/", ru: "приложить (к письму)", ex: "Please find enclosed our latest catalogue.", exRu: "В приложении — наш новейший каталог.", tag: "письмо" }
          ],
          grammar: [
            {
              title: "Formal vs informal: формальный и неформальный стиль",
              text: "В деловом письме: без сокращений (I am, do not, cannot), с вежливыми модальными глаголами (Could you..., Would you...), с полными формами и одной мыслью на абзац.\n\nНеформально → формально:\nHi Tom → Dear Mr Brown\nThanks for your email → Thank you for your email\nCan you send...? → Could you please send...?\nI want to know → I would like to enquire\nSorry for the delay → We apologize for the delay\nCheers → Best regards",
              table: {
                head: ["Неформально", "Формально"],
                rows: [
                  ["Hi Tom,", "Dear Mr Brown,"],
                  ["Just a quick note to ask about...", "I am writing to enquire about..."],
                  ["Can you send me the quote?", "Could you please send us your quotation?"],
                  ["I've attached the file.", "Please find attached the document."],
                  ["Looking forward to your reply. Cheers,", "I look forward to your reply. Best regards,"]
                ]
              },
              tip: "В формальном письме не используйте сокращения (I'm, don't) и сленг (ASAP, guys). Пишите: I am, do not, as soon as possible."
            },
            {
              title: "Структура письма-запроса",
              text: "1. Тема: Enquiry about distribution panels – Nord Electric.\n2. Приветствие: Dear Mr Brown,\n3. Кто вы и зачем пишете: I am writing on behalf of StroyTech. We are interested in your distribution panels.\n4. Что именно нужно: Could you please send us your price list and technical datasheets for the P-200 series?\n5. Срок и действие: We would appreciate a reply by Friday.\n6. Прощание: Thank you in advance. Best regards, Igor Petrov, Electrical Engineer.",
              tip: "Одно письмо — одна просьба. Если нужно спросить о цене, сроках и скидке, лучше задать эти вопросы одним нумерованным списком."
            }
          ],
          dialogues: [
            {
              title: "Запрос цен: переписываем письмо",
              scene: "Младший менеджер написал неформальное письмо. Старший коллега помогает переписать его формально.",
              lines: [
                { who: "A", en: "I've written the email to the supplier. Can you check it?", ru: "Я написал письмо поставщику. Можете проверить?" },
                { who: "B", en: "Let's see. «Hi guys, send me your prices ASAP.» Hmm, that's too informal for a first contact.", ru: "Посмотрим. «Привет, ребята, срочно пришлите цены». Хм, для первого контакта это слишком неформально." },
                { who: "A", en: "What should I change?", ru: "Что мне изменить?" },
                { who: "B", en: "First, the salutation. Use «Dear Mr Brown,» instead of «Hi guys». And add a subject line: «Enquiry about distribution panels – StroyTech».", ru: "Во-первых, приветствие. Используйте «Dear Mr Brown,» вместо «Hi guys». И добавьте тему: «Enquiry about distribution panels – StroyTech»." },
                { who: "A", en: "Okay. And how do I ask for the prices?", ru: "Хорошо. А как попросить цены?" },
                { who: "B", en: "Instead of «Send me your prices», write: «Could you please send us your price list and quotation for fifty panels?» Add that we are interested in delivery and installation.", ru: "Вместо «Пришлите цены» напишите: «Could you please send us your price list and quotation for fifty panels?» Добавьте, что нас интересуют доставка и установка." },
                { who: "A", en: "Should I write «ASAP»?", ru: "Написать «ASAP»?" },
                { who: "B", en: "No. Write: «We would appreciate a reply by Friday.» And finish with «Thank you in advance. Best regards,» — not «Cheers».", ru: "Нет. Напишите: «We would appreciate a reply by Friday.» И закончите: «Thank you in advance. Best regards,» — а не «Cheers»." },
                { who: "A", en: "Got it. I'll also proofread it and cc you before sending.", ru: "Понял. Я ещё вычитаю его и поставлю вас в копию перед отправкой." },
                { who: "B", en: "Perfect. That's a proper business email now.", ru: "Отлично. Теперь это настоящее деловое письмо." }
              ],
              note: "Главные замены: Hi → Dear, Can you → Could you please, ASAP → by Friday, Cheers → Best regards."
            },
            {
              title: "Ответ на запрос: предложение",
              scene: "Поставщик отвечает на запрос клиента. Вы читаете письмо вслух и обсуждаете его.",
              lines: [
                { who: "A", en: "Subject: Your enquiry about distribution panels.", ru: "Тема: Ваш запрос о распределительных щитах." },
                { who: "A", en: "Dear Mr Petrov,", ru: "Уважаемый господин Петров," },
                { who: "A", en: "Thank you for your enquiry. We are pleased to offer you our P-200 distribution panels.", ru: "Спасибо за ваш запрос. Мы рады предложить вам распределительные щиты P-200." },
                { who: "A", en: "Please find enclosed our quotation for fifty panels, inclusive of delivery and installation.", ru: "В приложении — наше предложение на пятьдесят щитов, включая доставку и установку." },
                { who: "A", en: "The offer is valid until the 30th of June. Our delivery time is four weeks.", ru: "Предложение действительно до 30 июня. Срок поставки — четыре недели." },
                { who: "B", en: "That's a very clear reply. Does it say anything about payment?", ru: "Очень чёткий ответ. Там что-то сказано об оплате?" },
                { who: "A", en: "Yes. It says: «We would be grateful if you could confirm your order by Friday. Payment terms are thirty percent in advance.»", ru: "Да. Там сказано: «Будем признательны, если вы подтвердите заказ до пятницы. Условия оплаты — тридцать процентов предоплаты»." },
                { who: "B", en: "Good. The tone is courteous and concise. Let's forward it to the finance department and cc our director.", ru: "Хорошо. Тон вежливый и лаконичный. Перешлём его в финансовый отдел и поставим директора в копию." }
              ],
              note: "Формулы ответа: Thank you for your enquiry. / We are pleased to offer... / Please find enclosed... / We would be grateful if you could..."
            }
          ],
          listening: [
            {
              id: "igor-m8-w1-l1",
              title: "Письмо-запрос",
              note: "Слушайте и запишите, что запрашивает компания и к какому сроку.",
              script: [
                { en: "I am writing on behalf of StroyTech. We are interested in your distribution panels.", ru: "Я пишу от имени компании StroyTech. Нас интересуют ваши распределительные щиты." },
                { en: "Could you please send us your price list and technical datasheets?", ru: "Не могли бы вы прислать нам прайс-лист и технические паспорта?" },
                { en: "We would also like to know the delivery time for fifty units.", ru: "Мы также хотели бы узнать срок поставки пятидесяти единиц." },
                { en: "We would appreciate a reply by Friday. Thank you in advance.", ru: "Будем признательны за ответ до пятницы. Заранее спасибо." }
              ],
              qs: [
                { q: "What does the company ask for?", options: ["A price list and technical datasheets", "A job interview", "Only the delivery time"], a: 0, explain: "send us your price list and technical datasheets." },
                { q: "By when do they need a reply?", options: ["By Monday", "By Friday", "By the end of the month"], a: 1, explain: "We would appreciate a reply by Friday." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "«Dear Mr Smith,» is a formal ___ .", options: ["salutation", "sign-off", "subject line"], a: 0, tag: "Переписка", explain: "salutation — приветствие в начале письма." },
            { type: "gap", q: "I am writing to ___ about the delivery dates. (формально: ask)", a: "enquire", accept: ["inquire"], tag: "Переписка", explain: "to enquire about — осведомиться о." },
            { type: "choice", q: "Which sign-off is formal?", options: ["Cheers", "Best regards", "See you"], a: 1, tag: "Переписка", explain: "Best regards — стандартная формальная формула прощания." },
            { type: "gap", q: "Please find ___ our price list. (приложен)", a: "enclosed", accept: ["attached"], tag: "Переписка", explain: "Please find enclosed / attached..." },
            { type: "choice", q: "Could you ___ this email to the finance department?", options: ["forward", "go", "bring"], a: 0, tag: "Лексика", explain: "forward — переслать." },
            { type: "gap", q: "Always ___ your email before sending it. (вычитывайте)", a: "proofread", tag: "Лексика", explain: "proofread — вычитывать." },
            { type: "translate", q: "Не могли бы вы прислать нам обновлённое предложение?", a: "Could you please send us an updated quotation?", accept: ["could you please send us an updated quotation", "could you send us an updated quotation", "could you please send us an updated quote", "could you send us an updated quote"], tag: "Перевод", explain: "Could you please send us...?" },
            { type: "choice", q: "Keep your email clear and ___ : nobody reads long letters.", options: ["concise", "concision", "concisely"], a: 0, tag: "Лексика", explain: "concise — краткий, лаконичный." }
          ]
        },
        {
          id: "m8w2",
          num: 2,
          title: "Неделя 2. Напоминания и follow-up",
          focus: "Present Perfect в переписке, 14 слов о напоминаниях",
          plan: [
            { d: "Пн", t: "Словарь: напоминание, остаток суммы, срок оплаты", m: 20 },
            { d: "Вт", t: "Грамматика: Present Perfect для follow-up, вежливые напоминания", m: 20 },
            { d: "Ср", t: "Диалог 1 «Напоминание об оплате»", m: 20 },
            { d: "Чт", t: "Аудирование: напоминание о счёте", m: 15 },
            { d: "Пт", t: "Диалог 2 «Follow-up после предложения» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "reminder", ipa: "/rɪˈmaɪndə/", ru: "напоминание", ex: "This is a friendly reminder about invoice 245.", exRu: "Это дружеское напоминание о счёте 245.", tag: "напоминания" },
            { en: "payment reminder", ipa: "/ˈpeɪmənt rɪˌmaɪndə/", ru: "напоминание об оплате", ex: "We sent a payment reminder yesterday.", exRu: "Вчера мы отправили напоминание об оплате.", tag: "напоминания" },
            { en: "remind", ipa: "/rɪˈmaɪnd/", ru: "напоминать", ex: "I'm writing to remind you about the deadline.", exRu: "Я пишу, чтобы напомнить вам о сроке.", tag: "напоминания" },
            { en: "outstanding", ipa: "/aʊtˈstændɪŋ/", ru: "неоплаченный, невыполненный", ex: "The outstanding balance is 12,000 euros.", exRu: "Неоплаченный остаток — 12 000 евро.", tag: "напоминания" },
            { en: "balance", ipa: "/ˈbæləns/", ru: "остаток (суммы)", ex: "Could you confirm the outstanding balance?", exRu: "Не могли бы вы подтвердить остаток задолженности?", tag: "напоминания" },
            { en: "response", ipa: "/rɪˈspɒns/", ru: "ответ", ex: "We haven't received a response yet.", exRu: "Мы до сих пор не получили ответа.", tag: "напоминания" },
            { en: "chase", ipa: "/tʃeɪs/", ru: "напоминать о долге, добиваться ответа", ex: "I'm chasing the client for payment.", exRu: "Я напоминаю клиенту об оплате.", tag: "напоминания" },
            { en: "update", ipa: "/ˈʌpdeɪt/", ru: "обновление; обновлять", ex: "Could you give us an update on the delivery?", exRu: "Не могли бы вы сообщить свежие новости о поставке?", tag: "напоминания" },
            { en: "pending", ipa: "/ˈpendɪŋ/", ru: "ожидающий решения, в процессе", ex: "The invoice is still pending approval.", exRu: "Счёт всё ещё ожидает утверждения.", tag: "напоминания" },
            { en: "due date", ipa: "/ˈdjuː deɪt/", ru: "срок оплаты", ex: "The due date was last Friday.", exRu: "Срок оплаты был в прошлую пятницу.", tag: "напоминания" },
            { en: "statement", ipa: "/ˈsteɪtmənt/", ru: "выписка, отчёт", ex: "Please find attached your account statement.", exRu: "В приложении — выписка по вашему счёту.", tag: "напоминания" },
            { en: "polite", ipa: "/pəˈlaɪt/", ru: "вежливый", ex: "Even a reminder should be polite.", exRu: "Даже напоминание должно быть вежливым.", tag: "напоминания" },
            { en: "tone", ipa: "/təʊn/", ru: "тон", ex: "Keep a friendly tone in follow-up emails.", exRu: "Сохраняйте дружелюбный тон в письмах-напоминаниях.", tag: "напоминания" },
            { en: "loop in", ipa: "/ˌluːp ˈɪn/", ru: "подключить к переписке", ex: "Let me loop in our technical manager.", exRu: "Позвольте подключить к переписке нашего технического руководителя.", tag: "напоминания" }
          ],
          grammar: [
            {
              title: "Present Perfect в письмах-напоминаниях",
              text: "I have already sent you the quotation. (уже отправил)\nWe haven't received your confirmation yet. (ещё не получили)\nI have just forwarded your request to the sales team. (только что переслал)\nHave you had a chance to review our offer? (вежливое напоминание)\nI have sent you three reminders this week. (за эту неделю — три)\nWe have not heard from you since Monday.",
              table: {
                head: ["Фраза", "Когда используем"],
                rows: [
                  ["I have already sent you...", "напоминаем, что письмо было отправлено"],
                  ["We haven't received ... yet.", "мягко сообщаем, что ответа нет"],
                  ["Have you had a chance to ...?", "вежливо подталкиваем к ответу"],
                  ["I have just forwarded ...", "сообщаем о только что сделанном действии"]
                ]
              },
              tip: "Present Perfect + already / yet / just / since / this week — идеальный инструмент для follow-up."
            },
            {
              title: "Present Perfect или Past Simple в переписке",
              text: "I sent the invoice on Monday. — точная дата → Past Simple.\nWe have not received the payment yet. — результат на сейчас → Present Perfect.\nI have sent you three reminders this week. — период ещё не закончился → Present Perfect.\nI sent you three reminders last week. — период закончился → Past Simple.\n\nПолезные связки: Further to our conversation... / As I mentioned in my previous email... / I am writing to follow up on my email of 12 May.",
              table: {
                head: ["Ситуация", "Время", "Пример"],
                rows: [
                  ["Точная дата в прошлом", "Past Simple", "I sent the invoice on Monday."],
                  ["Результат на сейчас", "Present Perfect", "We haven't received the payment yet."],
                  ["Период не закончился", "Present Perfect", "I have sent three reminders this week."]
                ]
              },
              tip: "Фраза I am writing to follow up on... — самый вежливый способ напомнить о себе."
            }
          ],
          dialogues: [
            {
              title: "Напоминание об оплате",
              scene: "Вы отправляете клиенту письмо-напоминание об оплате счёта, а затем звоните ему.",
              lines: [
                { who: "A", en: "Subject: Friendly reminder – Invoice 245.", ru: "Тема: Дружеское напоминание — счёт 245." },
                { who: "A", en: "Dear Ms Ivanova,", ru: "Уважаемая госпожа Иванова," },
                { who: "A", en: "I am writing to follow up on invoice 245 for 12,000 euros, which was sent to you on the 5th of May.", ru: "Я пишу, чтобы напомнить о счёте 245 на 12 000 евро, который был отправлен вам 5 мая." },
                { who: "A", en: "The due date was last Friday, and we have not received the payment yet.", ru: "Срок оплаты был в прошлую пятницу, а мы до сих пор не получили оплату." },
                { who: "B", en: "I'm sorry about that. Let me check. Has the invoice been approved by your finance department?", ru: "Извините за это. Дайте проверю. Счёт утверждён вашим финансовым отделом?" },
                { who: "A", en: "Yes, it is still pending on your side. Could you give us an update today?", ru: "Да, он всё ещё в ожидании на вашей стороне. Не могли бы вы сообщить новости сегодня?" },
                { who: "B", en: "Of course. I have just forwarded it to our accountant. I will ask her to process the payment this week.", ru: "Конечно. Я только что переслала его нашему бухгалтеру. Попрошу её провести оплату на этой неделе." },
                { who: "A", en: "Thank you. Please find attached your account statement. Let me know if you need anything else.", ru: "Спасибо. В приложении — выписка по вашему счёту. Дайте знать, если понадобится что-то ещё." },
                { who: "B", en: "I will. And I'm looping in our finance manager so we can close this question quickly.", ru: "Хорошо. И я подключаю к переписке нашего финансового менеджера, чтобы быстро закрыть этот вопрос." }
              ],
              note: "Напоминание об оплате: follow up on, due date, not received yet, pending, update — и всё в вежливом тоне."
            },
            {
              title: "Follow-up после предложения",
              scene: "Клиент не отвечает на предложение уже неделю. Вы пишете follow-up и звоните.",
              lines: [
                { who: "A", en: "Subject: Following up on our quotation – P-200 panels.", ru: "Тема: Напоминание о нашем предложении — щиты P-200." },
                { who: "A", en: "Dear Mr Smirnov,", ru: "Уважаемый господин Смирнов," },
                { who: "A", en: "I am writing to follow up on my email of the 12th of May. Have you had a chance to review our quotation?", ru: "Я пишу, чтобы напомнить о письме от 12 мая. У вас была возможность ознакомиться с нашим предложением?" },
                { who: "B", en: "Hello! Yes, I have read it, but I haven't had time to discuss it with my team yet.", ru: "Здравствуйте! Да, я его прочитал, но ещё не успел обсудить с командой." },
                { who: "A", en: "I understand. Would it help if we looped in your technical manager? We could answer any technical questions directly.", ru: "Понимаю. Помогло бы, если бы мы подключили вашего технического руководителя? Мы могли бы ответить на технические вопросы напрямую." },
                { who: "B", en: "That would be useful. Our technical manager has already asked about the warranty terms.", ru: "Это было бы полезно. Наш технический руководитель уже спрашивал об условиях гарантии." },
                { who: "A", en: "I have just sent him the warranty description. And we have extended the validity of the offer until the 5th of June.", ru: "Я только что отправил ему описание гарантии. И мы продлили срок действия предложения до 5 июня." },
                { who: "B", en: "Thank you. I'll give you an update by Wednesday.", ru: "Спасибо. Я сообщу новости в среду." },
                { who: "A", en: "Perfect. I look forward to your response.", ru: "Отлично. Жду вашего ответа." }
              ],
              note: "Follow-up: I am writing to follow up on..., Have you had a chance to..., I have just sent..., I look forward to your response."
            }
          ],
          listening: [
            {
              id: "igor-m8-w2-l1",
              title: "Напоминание о счёте",
              note: "Слушайте и запишите, о каком счёте идёт речь и что уже сделано.",
              script: [
                { en: "I am writing to follow up on invoice 318 for 12,000 euros.", ru: "Я пишу, чтобы напомнить о счёте 318 на 12 000 евро." },
                { en: "The due date was last Friday, and we have not received the payment yet.", ru: "Срок оплаты был в прошлую пятницу, а мы до сих пор не получили оплату." },
                { en: "I have already sent you two reminders this week.", ru: "На этой неделе я уже отправил вам два напоминания." },
                { en: "Please find attached the account statement and let me know if you need anything else.", ru: "В приложении — выписка по счёту; дайте знать, если понадобится что-то ещё." }
              ],
              qs: [
                { q: "What is the invoice amount?", options: ["1,200 euros", "12,000 euros", "21,000 euros"], a: 1, explain: "invoice 318 for 12,000 euros." },
                { q: "How many reminders has the sender already sent this week?", options: ["One", "Two", "Three"], a: 1, explain: "I have already sent you two reminders this week." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I ___ already sent you the quotation.", options: ["have", "has", "am"], a: 0, tag: "Present Perfect", explain: "I have already sent." },
            { type: "gap", q: "We ___ (not / to receive) your confirmation yet.", a: "haven't received", accept: ["have not received"], tag: "Present Perfect", explain: "yet → haven't received." },
            { type: "choice", q: "Have you had a chance ___ our offer?", options: ["to review", "reviewing", "review"], a: 0, tag: "Конструкции", explain: "have a chance to do something." },
            { type: "gap", q: "This is a friendly ___ about invoice 245. (напоминание)", a: "reminder", tag: "Лексика", explain: "reminder — напоминание." },
            { type: "choice", q: "The invoice is still ___ approval.", options: ["pending", "pend", "pended"], a: 0, tag: "Лексика", explain: "pending approval — ожидает утверждения." },
            { type: "gap", q: "Please find attached your account ___ . (выписка)", a: "statement", tag: "Лексика", explain: "statement — выписка по счёту." },
            { type: "translate", q: "Я пишу, чтобы напомнить вам о сроке оплаты.", a: "I am writing to remind you about the due date.", accept: ["i am writing to remind you about the due date", "i'm writing to remind you about the due date", "i am writing to remind you of the due date", "i'm writing to remind you of the due date"], tag: "Перевод", explain: "remind somebody about/of something." },
            { type: "choice", q: "Keep a friendly ___ even in a payment reminder.", options: ["tone", "ton", "tune"], a: 0, tag: "Лексика", explain: "tone — тон." }
          ]
        },
        {
          id: "m8w3",
          num: 3,
          title: "Неделя 3. Претензия и извинение",
          focus: "Passive voice в претензиях, 14 слов о претензиях и извинениях",
          plan: [
            { d: "Пн", t: "Словарь: дефект, недостача, повреждение, возмещение", m: 20 },
            { d: "Вт", t: "Грамматика: пассив во всех временах в претензиях, фразы претензии и извинения", m: 20 },
            { d: "Ср", t: "Диалог 1 «Письмо-претензия»", m: 20 },
            { d: "Чт", t: "Аудирование: претензия по качеству", m: 15 },
            { d: "Пт", t: "Диалог 2 «Ответ на претензию» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "defective", ipa: "/dɪˈfektɪv/", ru: "дефектный, неисправный", ex: "Ten units were found to be defective.", exRu: "Десять единиц оказались дефектными.", tag: "претензия" },
            { en: "damage", ipa: "/ˈdæmɪdʒ/", ru: "повреждение; повреждать", ex: "The goods were damaged in transit.", exRu: "Товар был повреждён при транспортировке.", tag: "претензия" },
            { en: "shortage", ipa: "/ˈʃɔːtɪdʒ/", ru: "нехватка, недостача", ex: "There is a shortage of five units in the delivery.", exRu: "В поставке не хватает пяти единиц.", tag: "претензия" },
            { en: "missing", ipa: "/ˈmɪsɪŋ/", ru: "отсутствующий, недостающий", ex: "Two cables are missing from the shipment.", exRu: "В отгрузке не хватает двух кабелей.", tag: "претензия" },
            { en: "incomplete", ipa: "/ˌɪnkəmˈpliːt/", ru: "неполный", ex: "The delivery was incomplete.", exRu: "Поставка была неполной.", tag: "претензия" },
            { en: "rectify", ipa: "/ˈrektɪfaɪ/", ru: "исправить, устранить", ex: "We will rectify the error immediately.", exRu: "Мы немедленно исправим ошибку.", tag: "претензия" },
            { en: "inconvenience", ipa: "/ˌɪnkənˈviːniəns/", ru: "неудобство", ex: "We apologize for any inconvenience caused.", exRu: "Приносим извинения за причинённые неудобства.", tag: "претензия" },
            { en: "investigate", ipa: "/ɪnˈvestɪɡeɪt/", ru: "расследовать, выяснять", ex: "The issue is being investigated by our quality team.", exRu: "Вопрос выясняет наша служба качества.", tag: "претензия" },
            { en: "reimbursement", ipa: "/ˌriːɪmˈbɜːsmənt/", ru: "возмещение расходов", ex: "We will arrange a full reimbursement within five working days.", exRu: "Мы оформим полное возмещение в течение пяти рабочих дней.", tag: "претензия" },
            { en: "assure", ipa: "/əˈʃʊə/", ru: "заверить", ex: "I can assure you that this will not happen again.", exRu: "Я могу заверить вас, что это не повторится.", tag: "претензия" },
            { en: "error", ipa: "/ˈerə/", ru: "ошибка", ex: "The error was caused by a system failure.", exRu: "Ошибка была вызвана сбоем системы.", tag: "претензия" },
            { en: "mix-up", ipa: "/ˈmɪks ʌp/", ru: "путаница, накладка", ex: "Due to a mix-up at our warehouse, the wrong items were shipped.", exRu: "Из-за путаницы на нашем складе были отгружены не те позиции.", tag: "претензия" },
            { en: "transit", ipa: "/ˈtrænzɪt/", ru: "транспортировка, перевозка", ex: "The goods were damaged in transit.", exRu: "Товар был повреждён при перевозке.", tag: "претензия" },
            { en: "sincerely", ipa: "/sɪnˈsɪəli/", ru: "искренне", ex: "We sincerely apologize for the delay.", exRu: "Мы искренне извиняемся за задержку.", tag: "претензия" }
          ],
          grammar: [
            {
              title: "Passive voice в претензиях и извинениях",
              text: "Past Simple Passive: Ten units were found to be defective. The wrong items were shipped by mistake.\nPresent Perfect Passive: The wrong items have been shipped by mistake. The invoice has not been paid yet.\nPresent Continuous Passive: The issue is being investigated by our quality team.\nFuture Simple Passive: The replacement will be sent tomorrow.\nModal Passive: Payment must be made within five days. The error can be rectified immediately.",
              table: {
                head: ["Время", "Пассив", "Пример"],
                rows: [
                  ["Past Simple", "was / were + V3", "Ten units were found to be defective."],
                  ["Present Perfect", "have / has been + V3", "The wrong items have been shipped."],
                  ["Present Continuous", "am / is / are being + V3", "The issue is being investigated."],
                  ["Future Simple", "will be + V3", "The replacement will be sent tomorrow."],
                  ["Modal", "modal + be + V3", "The error must be rectified immediately."]
                ]
              },
              tip: "В претензии пассив помогает говорить о факте, а не обвинять конкретного человека: The wrong items were shipped."
            },
            {
              title: "Фразы для претензии и извинения",
              text: "Претензия:\nI am writing to express my concern about order 458.\nWe regret to inform you that ten units are defective.\nUnfortunately, the delivery was incomplete.\nPlease find attached photos of the damage.\nWe would like to request a replacement or a full reimbursement.\nWe look forward to your prompt response.\n\nИзвинение:\nThank you for bringing this to our attention.\nWe sincerely apologize for the inconvenience caused.\nWe can assure you that this will not happen again.\nThe error has been caused by a mix-up at our warehouse.\nWe will rectify the situation immediately.",
              tip: "Структура претензии: факт → доказательства (фото, номера) → требование → срок. Структура извинения: благодарность за сигнал → извинение → причина → решение → заверение."
            }
          ],
          dialogues: [
            {
              title: "Письмо-претензия",
              scene: "Вы получили партию щитов с дефектами и пишете поставщику. Читаете письмо вслух и обсуждаете его.",
              lines: [
                { who: "A", en: "Subject: Complaint – Order 458 – Defective units.", ru: "Тема: Претензия — заказ 458 — дефектные единицы." },
                { who: "A", en: "Dear Ms Brown,", ru: "Уважаемая госпожа Браун," },
                { who: "A", en: "I am writing to express my concern about order 458, which was delivered on the 20th of May.", ru: "Я пишу, чтобы выразить обеспокоенность по поводу заказа 458, который был доставлен 20 мая." },
                { who: "A", en: "Unfortunately, ten units were found to be defective, and two cables are missing from the shipment.", ru: "К сожалению, десять единиц оказались дефектными, а в отгрузке не хватает двух кабелей." },
                { who: "A", en: "In addition, some units were damaged in transit. Please find attached photos of the damage.", ru: "Кроме того, часть единиц была повреждена при перевозке. В приложении — фотографии повреждений." },
                { who: "B", en: "That's a clear complaint. What do you request?", ru: "Это чёткая претензия. Что ты требуешь?" },
                { who: "A", en: "We would like to request a replacement for the defective units and a full reimbursement for the damaged ones.", ru: "Мы хотели бы запросить замену дефектных единиц и полное возмещение за повреждённые." },
                { who: "B", en: "Good. And what's the deadline?", ru: "Хорошо. А какой срок?" },
                { who: "A", en: "We would appreciate your prompt response by the 27th of May, and we look forward to resolving this issue quickly.", ru: "Будем признательны за быстрый ответ до 27 мая и надеемся быстро урегулировать этот вопрос." }
              ],
              note: "Пассив в претензии: was delivered, were found, are missing, were damaged — факты без обвинений."
            },
            {
              title: "Ответ на претензию",
              scene: "Поставщик отвечает на претензию: извиняется, объясняет причину и предлагает решение.",
              lines: [
                { who: "A", en: "Subject: Re: Complaint – Order 458.", ru: "Тема: Ответ: Претензия — заказ 458." },
                { who: "A", en: "Dear Mr Petrov,", ru: "Уважаемый господин Петров," },
                { who: "A", en: "Thank you for bringing this to our attention, and we sincerely apologize for the inconvenience caused.", ru: "Спасибо, что сообщили нам об этом. Мы искренне извиняемся за причинённые неудобства." },
                { who: "B", en: "What do they say caused the problem?", ru: "Что они говорят о причине проблемы?" },
                { who: "A", en: "They write: «The issue is being investigated by our quality team. The error has been caused by a mix-up at our warehouse.»", ru: "Они пишут: «Вопрос выясняет наша служба качества. Ошибка вызвана путаницей на нашем складе»." },
                { who: "B", en: "And what do they offer?", ru: "И что они предлагают?" },
                { who: "A", en: "«A replacement will be sent to you on Monday, and a full reimbursement for the damaged units will be arranged within five working days.»", ru: "«Замена будет отправлена вам в понедельник, а полное возмещение за повреждённые единицы будет оформлено в течение пяти рабочих дней»." },
                { who: "B", en: "That sounds fair. Do they promise it won't happen again?", ru: "Звучит справедливо. Они обещают, что это не повторится?" },
                { who: "A", en: "Yes: «We can assure you that additional checks have been introduced at our warehouse, and we will rectify the situation immediately.»", ru: "Да: «Мы можем заверить вас, что на нашем складе введены дополнительные проверки, и мы немедленно исправим ситуацию»." }
              ],
              note: "Ответ на претензию: Thank you for bringing this to our attention → apologize → is being investigated → replacement will be sent → assure."
            }
          ],
          listening: [
            {
              id: "igor-m8-w3-l1",
              title: "Претензия по качеству",
              note: "Слушайте и запишите, что не так с поставкой и что предлагает поставщик.",
              script: [
                { en: "Ten units from order 458 were found to be defective, and the delivery was incomplete.", ru: "Десять единиц из заказа 458 оказались дефектными, а поставка была неполной." },
                { en: "The issue is being investigated by our quality team at the moment.", ru: "В настоящее время вопрос выясняет наша служба качества." },
                { en: "A replacement will be sent on Monday, and a full reimbursement will be arranged within five working days.", ru: "Замена будет отправлена в понедельник, а полное возмещение будет оформлено в течение пяти рабочих дней." },
                { en: "We sincerely apologize for the inconvenience caused and can assure you that this will not happen again.", ru: "Мы искренне извиняемся за причинённые неудобства и заверяем, что это не повторится." }
              ],
              qs: [
                { q: "What is wrong with the delivery?", options: ["Ten units are defective and two cables are missing", "The units were delivered too early", "The price was higher than agreed"], a: 0, explain: "Ten units … were found to be defective, and the delivery was incomplete." },
                { q: "When will the replacement be sent?", options: ["On Monday", "On Friday", "In five weeks"], a: 0, explain: "A replacement will be sent on Monday." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "Ten units ___ found to be defective.", options: ["were", "was", "are"], a: 0, tag: "Пассив", explain: "units → were found." },
            { type: "gap", q: "The wrong items ___ (to ship) by mistake. (Present Perfect Passive)", a: "have been shipped", tag: "Пассив", explain: "have been shipped." },
            { type: "choice", q: "The issue ___ by our quality team at the moment.", options: ["is being investigated", "is investigating", "investigates"], a: 0, tag: "Пассив", explain: "Present Continuous Passive: is being investigated." },
            { type: "gap", q: "We apologize for any ___ caused. (неудобство)", a: "inconvenience", tag: "Лексика", explain: "inconvenience — неудобство." },
            { type: "choice", q: "We will ___ the error immediately.", options: ["rectify", "rectification", "rectified"], a: 0, tag: "Лексика", explain: "rectify — исправить." },
            { type: "gap", q: "The goods were damaged in ___ . (транспортировка)", a: "transit", tag: "Лексика", explain: "in transit — при перевозке." },
            { type: "translate", q: "Мы искренне извиняемся за задержку.", a: "We sincerely apologize for the delay.", accept: ["we sincerely apologize for the delay", "we sincerely apologise for the delay"], tag: "Перевод", explain: "sincerely apologize for." },
            { type: "choice", q: "I can ___ you that this will not happen again.", options: ["assure", "ensure", "insure"], a: 0, tag: "Лексика", explain: "assure somebody that... — заверить; ensure — обеспечить; insure — страховать." }
          ]
        },
        {
          id: "m8w4",
          num: 4,
          title: "Неделя 4. Переписка в проекте",
          focus: "Reported speech, письма по проекту, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: ветка переписки, протокол, этап, статус", m: 20 },
            { d: "Вт", t: "Грамматика: косвенная речь (утверждения, вопросы, просьбы)", m: 20 },
            { d: "Ср", t: "Диалог 1 «Созвон: кто что сказал»", m: 20 },
            { d: "Чт", t: "Аудирование: голосовое сообщение руководителя проекта", m: 15 },
            { d: "Пт", t: "Диалог 2 «Письмо-итог проекта» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 8", m: 30 }
          ],
          vocab: [
            { en: "thread", ipa: "/θred/", ru: "ветка переписки, цепочка писем", ex: "Please reply in the same email thread.", exRu: "Пожалуйста, отвечайте в той же ветке переписки.", tag: "проект" },
            { en: "minutes", ipa: "/ˈmɪnɪts/", ru: "протокол встречи", ex: "Could you send me the minutes of yesterday's meeting?", exRu: "Не могли бы вы прислать протокол вчерашней встречи?", tag: "проект" },
            { en: "action item", ipa: "/ˈækʃn ˌaɪtəm/", ru: "пункт плана, задача", ex: "I've listed the action items at the end of the email.", exRu: "Я перечислил задачи в конце письма.", tag: "проект" },
            { en: "milestone", ipa: "/ˈmaɪlstəʊn/", ru: "этап, контрольная точка", ex: "The next milestone is the commissioning of the panel.", exRu: "Следующий этап — ввод щита в эксплуатацию.", tag: "проект" },
            { en: "status", ipa: "/ˈsteɪtəs/", ru: "статус, состояние", ex: "Could you share the current status of the project?", exRu: "Не могли бы вы сообщить текущий статус проекта?", tag: "проект" },
            { en: "in advance", ipa: "/ɪn ədˈvɑːns/", ru: "заранее", ex: "Please send the agenda in advance.", exRu: "Пожалуйста, пришлите повестку заранее.", tag: "проект" },
            { en: "recap", ipa: "/ˈriːkæp/", ru: "краткий итог, резюме", ex: "Here is a quick recap of our decisions.", exRu: "Вот краткий итог наших решений.", tag: "проект" },
            { en: "assign", ipa: "/əˈsaɪn/", ru: "назначить, поручить", ex: "I have assigned this task to Sergey.", exRu: "Я поручил эту задачу Сергею.", tag: "проект" },
            { en: "stakeholder", ipa: "/ˈsteɪkhəʊldə/", ru: "заинтересованная сторона", ex: "Please keep all stakeholders informed.", exRu: "Пожалуйста, держите всех заинтересованных лиц в курсе.", tag: "проект" },
            { en: "feedback", ipa: "/ˈfiːdbæk/", ru: "обратная связь, отзыв", ex: "We would appreciate your feedback on the draft.", exRu: "Будем признательны за отзыв о черновике.", tag: "проект" },
            { en: "final", ipa: "/ˈfaɪnl/", ru: "окончательный", ex: "The final version will be sent on Friday.", exRu: "Окончательная версия будет отправлена в пятницу.", tag: "проект" },
            { en: "version", ipa: "/ˈvɜːʃn/", ru: "версия", ex: "Please use the latest version of the document.", exRu: "Пожалуйста, используйте последнюю версию документа.", tag: "проект" },
            { en: "circulate", ipa: "/ˈsɜːkjəleɪt/", ru: "разослать, распространить", ex: "I'll circulate the minutes to all participants.", exRu: "Я разошлю протокол всем участникам.", tag: "проект" },
            { en: "conference call", ipa: "/ˈkɒnfərəns kɔːl/", ru: "селекторное совещание, созвон", ex: "Let's schedule a conference call for Monday.", exRu: "Давайте назначим созвон на понедельник.", tag: "проект" }
          ],
          grammar: [
            {
              title: "Reported speech: косвенная речь",
              text: "Утверждения: если вводящий глагол в прошлом (said, told), время сдвигается на шаг назад.\n«The panel is ready,» she said. → She said (that) the panel was ready.\n«We will deliver on Friday,» he said. → He said (that) they would deliver on Friday.\n«I have sent the report,» she said. → She said (that) she had sent the report.\n«I can help,» he said. → He said (that) he could help.\n\nВопросы: He asked when we would start. / She asked if we had received the drawings.\nПросьбы: The client asked us to send the report by Friday. / He told me not to switch off the panel.",
              table: {
                head: ["Прямая речь", "Косвенная речь"],
                rows: [
                  ["«The panel is ready.»", "She said the panel was ready."],
                  ["«We will deliver on Friday.»", "They said they would deliver on Friday."],
                  ["«Send the minutes.»", "He asked me to send the minutes."],
                  ["«Did you receive the drawings?»", "She asked if we had received the drawings."]
                ]
              },
              tip: "Сдвиг времён: am/is/are → was/were; will → would; can → could; have done → had done; do → did. Сегодня → в тот день, завтра → на следующий день."
            },
            {
              title: "Письмо-итог по проекту (recap)",
              text: "Тема: Project P-200 – Status update and action items.\nDear team,\nI am writing to update you on the status of the project.\nAs agreed at yesterday's meeting, the installation will start on Monday.\nI have assigned the following action items:\n1. Sergey — to order the cable trays by Wednesday.\n2. Anna — to circulate the minutes to all stakeholders.\nPlease find attached the latest version of the schedule.\nWe would appreciate your feedback by Thursday.\nPlease let me know if you have any questions.\nBest regards,",
              tip: "Итоговое письмо после встречи: решения (as agreed) → задачи (action items) с именами и сроками → вложения → срок обратной связи."
            }
          ],
          dialogues: [
            {
              title: "Созвон: кто что сказал",
              scene: "Коллега вернулся со встречи с заказчиком и пересказывает вам договорённости.",
              lines: [
                { who: "A", en: "How was the meeting with the client?", ru: "Как прошла встреча с заказчиком?" },
                { who: "B", en: "It was productive. The client said they were satisfied with the schedule, but they asked us to send the minutes by Friday.", ru: "Она была продуктивной. Клиент сказал, что доволен графиком, но попросил прислать протокол до пятницы." },
                { who: "A", en: "Did they say anything about the installation date?", ru: "Они что-то говорили о дате установки?" },
                { who: "B", en: "Yes. The technical director said that the installation would start on Monday, and he asked if we had ordered the cable trays.", ru: "Да. Технический директор сказал, что установка начнётся в понедельник, и спросил, заказали ли мы кабельные лотки." },
                { who: "A", en: "And what did you answer?", ru: "И что ты ответил?" },
                { who: "B", en: "I said we had already ordered them and that they would arrive on Wednesday.", ru: "Я сказал, что мы их уже заказали и что они прибудут в среду." },
                { who: "A", en: "Great. Did they mention the payment?", ru: "Отлично. Они упоминали оплату?" },
                { who: "B", en: "The finance manager told us not to send the invoice to her directly. She asked us to forward it to the accounts department.", ru: "Финансовый менеджер сказала не отправлять счёт ей напрямую. Она попросила переслать его в бухгалтерию." },
                { who: "A", en: "Understood. I'll assign the minutes to Anna and update the status in the email thread.", ru: "Понятно. Я поручу протокол Анне и обновлю статус в ветке переписки." }
              ],
              note: "Сдвиг времён: said they were satisfied, said the installation would start, asked if we had ordered, told us not to send."
            },
            {
              title: "Письмо-итог проекта",
              scene: "Вы читаете вслух письмо-итог после встречи и обсуждаете его структуру.",
              lines: [
                { who: "A", en: "Subject: Project P-200 – Status update and action items.", ru: "Тема: Проект P-200 — статус и задачи." },
                { who: "A", en: "Dear team,", ru: "Уважаемая команда," },
                { who: "A", en: "I am writing to update you on the status of the project. We are on schedule.", ru: "Я пишу, чтобы сообщить статус проекта. Мы идём по графику." },
                { who: "A", en: "As agreed at yesterday's meeting, the installation will start on Monday, and the next milestone is the commissioning of the panel on the 20th of June.", ru: "Как договорились на вчерашней встрече, установка начнётся в понедельник, а следующий этап — ввод щита в эксплуатацию 20 июня." },
                { who: "B", en: "Good. Did you include the action items?", ru: "Хорошо. Ты включил задачи?" },
                { who: "A", en: "Yes. I have assigned the following action items: Sergey — to order the cable trays by Wednesday; Anna — to circulate the minutes to all stakeholders.", ru: "Да. Я распределил следующие задачи: Сергей — заказать кабельные лотки до среды; Анна — разослать протокол всем заинтересованным сторонам." },
                { who: "B", en: "And the attachments?", ru: "А вложения?" },
                { who: "A", en: "Please find attached the latest version of the schedule. The final version will be sent on Friday.", ru: "В приложении — последняя версия графика. Окончательная версия будет отправлена в пятницу." },
                { who: "B", en: "Perfect. Add a request for feedback, please send the agenda for the next conference call in advance, and ask everyone to reply in the same thread.", ru: "Отлично. Добавь просьбу об обратной связи, пришли повестку следующего созвона заранее и попроси всех отвечать в той же ветке переписки." },
                { who: "A", en: "«We would appreciate your feedback by Thursday. Please let me know if you have any questions.» Done.", ru: "«Будем признательны за отзыв до четверга. Дайте знать, если есть вопросы». Готово." }
              ],
              note: "Структура письма-итога: статус → решения (as agreed) → задачи с именами и сроками → вложения → обратная связь."
            }
          ],
          listening: [
            {
              id: "igor-m8-w4-l1",
              title: "Голосовое сообщение руководителя проекта",
              note: "Слушайте и запишите, что сказал заказчик и какие задачи поставлены.",
              script: [
                { en: "The client said they were satisfied with the progress, but they asked us to send the minutes by Friday.", ru: "Клиент сказал, что доволен ходом работ, но попросил прислать протокол до пятницы." },
                { en: "Anna has been assigned to circulate the minutes to all stakeholders.", ru: "Анне поручено разослать протокол всем заинтересованным сторонам." },
                { en: "Sergey said the cable trays would arrive on Wednesday.", ru: "Сергей сказал, что кабельные лотки прибудут в среду." },
                { en: "Please send the agenda for the next conference call in advance and reply in the same thread.", ru: "Пожалуйста, пришлите повестку следующего созвона заранее и отвечайте в той же ветке переписки." }
              ],
              qs: [
                { q: "What did the client ask for?", options: ["To send the minutes by Friday", "To reduce the price", "To change the installation team"], a: 0, explain: "they asked us to send the minutes by Friday." },
                { q: "Who will circulate the minutes?", options: ["Sergey", "Anna", "The client"], a: 1, explain: "Anna has been assigned to circulate the minutes." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The supplier said that the panel ___ on Friday.", options: ["would be delivered", "will be delivered", "is delivered"], a: 0, tag: "Косвенная речь", explain: "will → would в косвенной речи." },
            { type: "gap", q: "The client asked ___ we had received the drawings. (ли / если)", a: "if", accept: ["whether"], tag: "Косвенная речь", explain: "asked if / whether." },
            { type: "choice", q: "He asked me ___ the report by Friday.", options: ["to send", "send", "sending"], a: 0, tag: "Косвенная речь", explain: "ask somebody to do something." },
            { type: "gap", q: "The project manager said she ___ (to circulate) the minutes the next day. (will → would)", a: "would circulate", tag: "Косвенная речь", explain: "will → would." },
            { type: "choice", q: "Please reply in the same email ___ so everyone can follow the discussion.", options: ["thread", "line", "stream"], a: 0, tag: "Лексика", explain: "email thread — ветка переписки." },
            { type: "gap", q: "Could you send me the ___ of yesterday's meeting? (протокол встречи)", a: "minutes", tag: "Лексика", explain: "minutes — протокол встречи." },
            { type: "translate", q: "Пожалуйста, пришлите повестку заранее.", a: "Please send the agenda in advance.", accept: ["please send the agenda in advance", "please send the agenda beforehand"], tag: "Перевод", explain: "in advance — заранее." },
            { type: "choice", q: "I have ___ this task to Sergey.", options: ["assigned", "assign", "assigning"], a: 0, tag: "Лексика", explain: "assign something to somebody." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 8",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "«Dear Mr Smith,» is a formal ___ .", options: ["salutation", "sign-off", "subject line"], a: 0, tag: "Переписка", explain: "salutation — приветствие." },
          { type: "gap", q: "I am writing to ___ about the delivery dates. (формально: ask)", a: "enquire", accept: ["inquire"], tag: "Переписка", explain: "to enquire about." },
          { type: "choice", q: "Which sign-off is formal?", options: ["Cheers", "Best regards", "See you"], a: 1, tag: "Переписка", explain: "Best regards." },
          { type: "gap", q: "Please find ___ our price list. (приложен)", a: "enclosed", accept: ["attached"], tag: "Переписка", explain: "Please find enclosed..." },
          { type: "translate", q: "Не могли бы вы прислать нам обновлённое предложение?", a: "Could you please send us an updated quotation?", accept: ["could you please send us an updated quotation", "could you send us an updated quotation", "could you please send us an updated quote", "could you send us an updated quote"], tag: "Перевод", explain: "Could you please send us...?" },
          { type: "choice", q: "I ___ already sent you the quotation.", options: ["have", "has", "am"], a: 0, tag: "Present Perfect", explain: "I have already sent." },
          { type: "gap", q: "We ___ (not / to receive) your confirmation yet.", a: "haven't received", accept: ["have not received"], tag: "Present Perfect", explain: "haven't received ... yet." },
          { type: "choice", q: "Have you had a chance ___ our offer?", options: ["to review", "reviewing", "review"], a: 0, tag: "Конструкции", explain: "have a chance to review." },
          { type: "gap", q: "This is a friendly ___ about invoice 245. (напоминание)", a: "reminder", tag: "Лексика", explain: "reminder." },
          { type: "choice", q: "Ten units ___ found to be defective.", options: ["were", "was", "are"], a: 0, tag: "Пассив", explain: "units → were found." },
          { type: "gap", q: "The wrong items ___ (to ship) by mistake. (Present Perfect Passive)", a: "have been shipped", tag: "Пассив", explain: "have been shipped." },
          { type: "choice", q: "The issue ___ by our quality team at the moment.", options: ["is being investigated", "is investigating", "investigates"], a: 0, tag: "Пассив", explain: "is being investigated." },
          { type: "gap", q: "We apologize for any ___ caused. (неудобство)", a: "inconvenience", tag: "Лексика", explain: "inconvenience." },
          { type: "choice", q: "The supplier said that the panel ___ on Friday.", options: ["would be delivered", "will be delivered", "is delivered"], a: 0, tag: "Косвенная речь", explain: "will → would." },
          { type: "choice", q: "He asked me ___ the report by Friday.", options: ["to send", "send", "sending"], a: 0, tag: "Косвенная речь", explain: "asked me to send." }
        ]
      },
      tips: [
        "Перед отправкой проверяйте письмо по чек-листу: тема → приветствие → зачем пишу → просьба → срок → прощание → вложения.",
        "Напоминания пишите в Present Perfect и в дружелюбном тоне: I am writing to follow up on..., We haven't received... yet.",
        "В претензии используйте пассив (was delivered, were found), а в ответе — формулу: извинение → причина → решение → заверение."
      ]
    },
    {
      id: "m9",
      num: 9,
      title: "Месяц 9. Техническое собеседование",
      subtitle: "Объясняем решение задачи, метод STAR, провал и выводы, финальный разговор об условиях",
      goal: "К концу месяца вы уверенно проходите техническое собеседование: объясняете ход решения задачи, рассказываете о проектах по методу STAR, честно говорите о неудачах и обсуждаете финальные условия оффера.",
      weeks: [
        {
          id: "m9w1",
          num: 1,
          title: "Неделя 1. Объясняем решение задачи",
          focus: "Present Perfect Continuous, Present Perfect Continuous vs Present Perfect, 14 слов о поиске решения",
          plan: [
            { d: "Пн", t: "Словарь: подход, гипотеза, проверка, анализ", m: 20 },
            { d: "Вт", t: "Грамматика: Present Perfect Continuous и его отличие от Present Perfect", m: 20 },
            { d: "Ср", t: "Диалог 1 «Как вы ищете неисправность»", m: 20 },
            { d: "Чт", t: "Аудирование: кандидат объясняет свой подход", m: 15 },
            { d: "Пт", t: "Диалог 2 «Объясняем решение задачи у доски» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "approach", ipa: "/əˈprəʊtʃ/", ru: "подход", ex: "My approach is to start with the simplest checks.", exRu: "Мой подход — начинать с самых простых проверок.", tag: "решение задач" },
            { en: "step-by-step", ipa: "/ˌstep baɪ ˈstep/", ru: "пошагово", ex: "I solve the problem step by step.", exRu: "Я решаю проблему пошагово.", tag: "решение задач" },
            { en: "methodology", ipa: "/ˌmeθəˈdɒlədʒi/", ru: "методика, методология", ex: "Our troubleshooting methodology has five steps.", exRu: "Наша методика поиска неисправностей состоит из пяти шагов.", tag: "решение задач" },
            { en: "assumption", ipa: "/əˈsʌmpʃn/", ru: "предположение", ex: "Never test on assumptions; measure first.", exRu: "Никогда не проверяйте, исходя из предположений; сначала измерьте.", tag: "решение задач" },
            { en: "verify", ipa: "/ˈverɪfaɪ/", ru: "проверять, подтверждать", ex: "Verify the voltage before touching the wire.", exRu: "Проверьте напряжение, прежде чем трогать провод.", tag: "решение задач" },
            { en: "narrow down", ipa: "/ˌnærəʊ ˈdaʊn/", ru: "сузить круг поиска", ex: "We can narrow down the cause to two circuits.", exRu: "Мы можем сузить причину до двух цепей.", tag: "решение задач" },
            { en: "reproduce", ipa: "/ˌriːprəˈdjuːs/", ru: "воспроизвести", ex: "Can you reproduce the fault?", exRu: "Вы можете воспроизвести неисправность?", tag: "решение задач" },
            { en: "analyze", ipa: "/ˈænəlaɪz/", ru: "анализировать", ex: "I analyzed the readings and found a pattern.", exRu: "Я проанализировал показания и нашёл закономерность.", tag: "решение задач" },
            { en: "diagnose", ipa: "/ˈdaɪəɡnəʊz/", ru: "диагностировать", ex: "I diagnosed the fault in ten minutes.", exRu: "Я диагностировал неисправность за десять минут.", tag: "решение задач" },
            { en: "hypothesis", ipa: "/haɪˈpɒθəsɪs/", ru: "гипотеза", ex: "My hypothesis was that the contactor was worn out.", exRu: "Моя гипотеза была в том, что контактор износился.", tag: "решение задач" },
            { en: "systematic", ipa: "/ˌsɪstəˈmætɪk/", ru: "систематический, последовательный", ex: "A systematic approach saves time.", exRu: "Системный подход экономит время.", tag: "решение задач" },
            { en: "logic", ipa: "/ˈlɒdʒɪk/", ru: "логика", ex: "I follow a clear logic: from the power source to the load.", exRu: "Я следую чёткой логике: от источника питания к нагрузке.", tag: "решение задач" },
            { en: "measurement", ipa: "/ˈmeʒəmənt/", ru: "измерение", ex: "Take measurements before replacing parts.", exRu: "Снимите измерения, прежде чем заменять детали.", tag: "решение задач" },
            { en: "walk through", ipa: "/ˌwɔːk ˈθruː/", ru: "разобрать по шагам, пройтись по", ex: "Let me walk you through my reasoning.", exRu: "Позвольте провести вас по ходу моих рассуждений.", tag: "решение задач" }
          ],
          grammar: [
            {
              title: "Present Perfect Continuous: have / has been + V-ing",
              text: "Действие началось в прошлом и продолжается или только что закончилось; важен процесс и его длительность.\nI have been working in this field for ten years.\nWe have been testing the new panel since Monday.\nShe has been looking for the fault for two hours.\nHow long have you been using this diagnostic system?\nI have been studying this problem all week.\n\nМаркеры: for, since, all day, all week, how long.",
              table: {
                head: ["", "Утверждение", "Отрицание", "Вопрос"],
                rows: [
                  ["I / you / we / they", "have been working", "haven't been working", "Have ... been working?"],
                  ["he / she / it", "has been working", "hasn't been working", "Has ... been working?"]
                ]
              },
              tip: "На техническом собеседовании эта форма показывает опыт процессом: I have been designing power systems for eight years."
            },
            {
              title: "Present Perfect Continuous или Present Perfect Simple?",
              text: "Процесс и длительность → Present Perfect Continuous:\nI have been repairing the panel. (ремонтирую, ещё не закончил)\nI have been reading the datasheet. (читаю, процесс)\n\nРезультат → Present Perfect Simple:\nI have repaired the panel. (готово, результат)\nI have read the datasheet. (прочитал)\n\nС глаголами состояния (know, like, be) — только Present Perfect Simple: I have known this system for years.",
              table: {
                head: ["Вопрос", "Present Perfect Continuous", "Present Perfect Simple"],
                rows: [
                  ["Что происходило (процесс)?", "I have been testing the line since morning.", "—"],
                  ["Что сделано (результат)?", "—", "I have tested all three lines."],
                  ["Сколько времени?", "How long have you been working here?", "How long have you worked here? (оба варианта)"]
                ]
              },
              tip: "В ответе объясняйте процесс: I've been analyzing the readings — that's why I found the pattern so quickly."
            }
          ],
          dialogues: [
            {
              title: "Как вы ищете неисправность",
              scene: "Техническое собеседование: интервьюер спрашивает о подходе к поиску неисправностей.",
              lines: [
                { who: "A", en: "How do you approach a fault you have never seen before?", ru: "Как вы подходите к неисправности, с которой раньше не сталкивались?" },
                { who: "B", en: "My approach is systematic and step-by-step. First, I collect the symptoms and ask what changed recently.", ru: "Мой подход системный и пошаговый. Сначала я собираю признаки и спрашиваю, что изменилось в последнее время." },
                { who: "A", en: "And then?", ru: "И затем?" },
                { who: "B", en: "Then I form a hypothesis. For example, the breaker may trip because one phase is overloaded. I never test on assumptions — I verify with measurements.", ru: "Затем я формулирую гипотезу. Например, автомат может срабатывать из-за перегрузки одной фазы. Я никогда не проверяю, исходя из предположений, — я подтверждаю измерениями." },
                { who: "A", en: "Can you give an example?", ru: "Можете привести пример?" },
                { who: "B", en: "Last month we have been testing a new machine for two weeks. It kept stopping. I analyzed the readings and narrowed down the cause to one circuit.", ru: "В прошлом месяце мы две недели тестировали новый станок. Он постоянно останавливался. Я проанализировал показания и сузил причину до одной цепи." },
                { who: "A", en: "How did you confirm it?", ru: "Как вы это подтвердили?" },
                { who: "B", en: "I reproduced the fault by increasing the load. The measurement showed a voltage drop, so the hypothesis was correct. The faulty contactor was replaced, and the problem disappeared.", ru: "Я воспроизвёл неисправность, увеличив нагрузку. Измерение показало падение напряжения, значит, гипотеза была верной. Неисправный контактор заменили, и проблема исчезла." },
                { who: "A", en: "That's a very clear logic. Let me walk you through our next question.", ru: "Очень чёткая логика. Позвольте перейти к следующему вопросу." }
              ],
              note: "Порядок ответа: подход → гипотеза → проверка измерением → воспроизведение → результат."
            },
            {
              title: "Объясняем решение задачи у доски",
              scene: "Вам дали задачу: «Щит периодически отключается. Ваши действия?» Вы рассуждаете вслух.",
              lines: [
                { who: "A", en: "Here is the task: a distribution panel trips once or twice a day. What would you do?", ru: "Вот задача: распределительный щит срабатывает раз или два в день. Что бы вы сделали?" },
                { who: "B", en: "Let me walk you through my reasoning. First, I have been looking at the logbook: all the trips happened between nine and ten in the morning.", ru: "Позвольте провести вас по моим рассуждениям. Сначала я изучил журнал: все срабатывания происходили между девятью и десятью утра." },
                { who: "A", en: "What does that tell you?", ru: "О чём это говорит?" },
                { who: "B", en: "It suggests a link with the morning start of the production line. So my hypothesis is an overload during start-up.", ru: "Это указывает на связь с утренним запуском производственной линии. Значит, моя гипотеза — перегрузка при запуске." },
                { who: "A", en: "How would you verify it?", ru: "Как бы вы это проверили?" },
                { who: "B", en: "I have been measuring the current on each phase for three mornings. The readings show that phase B reaches ninety amperes at start-up, which is above the limit.", ru: "Я три утра измерял ток на каждой фазе. Показания показывают, что фаза B при запуске достигает девяноста ампер, а это выше предела." },
                { who: "A", en: "So what is the root cause?", ru: "Значит, в чём первопричина?" },
                { who: "B", en: "Most of the load is connected to one phase. We can narrow down the solution to two options: redistribute the load or install a soft starter.", ru: "Большая часть нагрузки подключена к одной фазе. Мы можем сузить решение до двух вариантов: перераспределить нагрузку или установить устройство плавного пуска." },
                { who: "A", en: "Which one would you recommend?", ru: "Какой вы рекомендуете?" },
                { who: "B", en: "I would recommend redistributing the load first: it is cheaper and can be done this weekend. The soft starter is a good second step if the problem continues.", ru: "Я бы рекомендовал сначала перераспределить нагрузку: это дешевле и можно сделать в эти выходные. Плавный пуск — хороший второй шаг, если проблема останется." }
              ],
              note: "Рассуждение вслух: First, I have been looking... → my hypothesis is... → the readings show... → we can narrow down the solution to..."
            }
          ],
          listening: [
            {
              id: "igor-m9-w1-l1",
              title: "Кандидат объясняет свой подход",
              note: "Слушайте и запишите, с чего кандидат начинает поиск неисправности и как проверяет гипотезу.",
              script: [
                { en: "I have been working with industrial electrical systems for eight years, and I always follow a systematic approach.", ru: "Я восемь лет работаю с промышленными электрическими системами и всегда следую системному подходу." },
                { en: "First, I reproduce the fault and collect the symptoms.", ru: "Сначала я воспроизвожу неисправность и собираю признаки." },
                { en: "Then I form a hypothesis and verify it with measurements, never with assumptions.", ru: "Затем я формулирую гипотезу и подтверждаю её измерениями, а не предположениями." },
                { en: "We have been using this methodology for three years, and it has cut our diagnostic time by half.", ru: "Мы используем эту методику уже три года, и она сократила время диагностики вдвое." }
              ],
              qs: [
                { q: "What does the candidate do first?", options: ["Replace the faulty part", "Reproduce the fault and collect the symptoms", "Call the manufacturer"], a: 1, explain: "First, I reproduce the fault and collect the symptoms." },
                { q: "How does he verify his hypothesis?", options: ["With assumptions", "With measurements", "By asking a colleague"], a: 1, explain: "verify it with measurements, never with assumptions." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "How long ___ you been working in this field?", options: ["have", "has", "are"], a: 0, tag: "Present Perfect Continuous", explain: "you → have: How long have you been working...?" },
            { type: "gap", q: "We ___ (to test) the new panel since Monday.", a: "have been testing", tag: "Present Perfect Continuous", explain: "since Monday → have been testing." },
            { type: "choice", q: "She ___ for the fault for two hours.", options: ["has been looking", "have been looking", "is looking"], a: 0, tag: "Present Perfect Continuous", explain: "She + has been looking (процесс длится два часа)." },
            { type: "gap", q: "I ___ (to repair) the panel all morning, and it's still not working. (процесс)", a: "have been repairing", tag: "Present Perfect Continuous", explain: "Процесс → have been repairing." },
            { type: "choice", q: "Never test on ___ ; measure first.", options: ["assumptions", "assumption", "assuming"], a: 0, tag: "Лексика", explain: "test on assumptions — проверять, исходя из предположений." },
            { type: "gap", q: "We can narrow ___ the cause to two circuits. (сузить круг поиска)", a: "down", tag: "Лексика", explain: "narrow down — сузить." },
            { type: "translate", q: "Мой подход — идти от источника питания к нагрузке.", a: "My approach is to go from the power source to the load.", accept: ["my approach is to go from the power source to the load", "my approach is to start from the power source and go to the load"], tag: "Перевод", explain: "approach — подход." },
            { type: "choice", q: "Can you ___ the fault? It only happens in the morning.", options: ["reproduce", "produce", "reduce"], a: 0, tag: "Лексика", explain: "reproduce the fault — воспроизвести неисправность." }
          ]
        },
        {
          id: "m9w2",
          num: 2,
          title: "Неделя 2. Метод STAR: ситуация, задача, действие, результат",
          focus: "Past narrative: Past Simple, Past Continuous, Past Perfect, 14 слов о проектах и результатах",
          plan: [
            { d: "Пн", t: "Словарь: ситуация, задача, действие, результат, препятствие", m: 20 },
            { d: "Вт", t: "Грамматика: Past Simple / Past Continuous / Past Perfect в рассказе", m: 20 },
            { d: "Ср", t: "Диалог 1 «Ответ по методу STAR»", m: 20 },
            { d: "Чт", t: "Аудирование: ответ кандидата по методу STAR", m: 15 },
            { d: "Пт", t: "Диалог 2 «Уточняющие вопросы: контекст, препятствия, ваша роль» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "situation", ipa: "/ˌsɪtʃuˈeɪʃn/", ru: "ситуация", ex: "Let me describe the situation first.", exRu: "Позвольте сначала описать ситуацию.", tag: "STAR" },
            { en: "task", ipa: "/tɑːsk/", ru: "задача", ex: "My task was to restore power within two hours.", exRu: "Моей задачей было восстановить питание за два часа.", tag: "STAR" },
            { en: "action", ipa: "/ˈækʃn/", ru: "действие", ex: "I took three actions to solve the problem.", exRu: "Я предпринял три действия, чтобы решить проблему.", tag: "STAR" },
            { en: "outcome", ipa: "/ˈaʊtkʌm/", ru: "результат, исход", ex: "The outcome exceeded the client's expectations.", exRu: "Результат превзошёл ожидания клиента.", tag: "STAR" },
            { en: "constraint", ipa: "/kənˈstreɪnt/", ru: "ограничение", ex: "The main constraint was the tight deadline.", exRu: "Главным ограничением был сжатый срок.", tag: "STAR" },
            { en: "context", ipa: "/ˈkɒntekst/", ru: "контекст, обстановка", ex: "Give me some context: what was the situation?", exRu: "Опишите обстановку: какова была ситуация?", tag: "STAR" },
            { en: "initiative", ipa: "/ɪˈnɪʃətɪv/", ru: "инициатива", ex: "I took the initiative and proposed a backup plan.", exRu: "Я проявил инициативу и предложил запасной план.", tag: "STAR" },
            { en: "ownership", ipa: "/ˈəʊnəʃɪp/", ru: "ответственность за результат, «владение» задачей", ex: "I took ownership of the whole project.", exRu: "Я взял на себя ответственность за весь проект.", tag: "STAR" },
            { en: "impact", ipa: "/ˈɪmpækt/", ru: "влияние, эффект", ex: "The impact of the change was visible in the next quarter.", exRu: "Эффект от изменения был виден уже в следующем квартале.", tag: "STAR" },
            { en: "quantify", ipa: "/ˈkwɒntɪfaɪ/", ru: "измерить, выразить в цифрах", ex: "Can you quantify the result?", exRu: "Можете выразить результат в цифрах?", tag: "STAR" },
            { en: "obstacle", ipa: "/ˈɒbstəkl/", ru: "препятствие", ex: "The main obstacle was the lack of spare parts.", exRu: "Главным препятствием была нехватка запчастей.", tag: "STAR" },
            { en: "coordinate", ipa: "/kəʊˈɔːdɪneɪt/", ru: "координировать", ex: "I coordinated the work of three teams.", exRu: "Я координировал работу трёх команд.", tag: "STAR" },
            { en: "collaborate", ipa: "/kəˈlæbəreɪt/", ru: "сотрудничать", ex: "I collaborated closely with the production manager.", exRu: "Я тесно сотрудничал с руководителем производства.", tag: "STAR" },
            { en: "prioritize", ipa: "/praɪˈɒrətaɪz/", ru: "расставлять приоритеты", ex: "I prioritized the critical loads first.", exRu: "Я сначала выделил критически важные нагрузки.", tag: "STAR" }
          ],
          grammar: [
            {
              title: "Past narrative: Past Simple, Past Continuous, Past Perfect",
              text: "Past Simple — последовательные действия: I checked the panel, found the fault and replaced the relay.\nPast Continuous — фон, действие в процессе: When the alarm went off, we were testing the second line.\nPast Perfect — действие, которое произошло раньше другого: By the time the client called, we had already found the fault. After we had replaced the cable, the system started working.\n\nЧасто в одном рассказе: I was checking the panel when I noticed a burnt terminal. We had already tested the line, so we knew the fault was elsewhere.",
              table: {
                head: ["Время", "Когда используем", "Пример"],
                rows: [
                  ["Past Simple", "последовательные действия", "I checked the panel and replaced the relay."],
                  ["Past Continuous", "фон, процесс в прошлом", "We were testing the line when the alarm went off."],
                  ["Past Perfect", "раньше другого прошлого действия", "By the time the client called, we had found the fault."]
                ]
              },
              tip: "Маркеры Past Perfect: by the time, before, after, already, by Monday. Действие «на шаг раньше» остальных."
            },
            {
              title: "Метод STAR: как построить ответ",
              text: "S — Situation: The situation was... / We were facing... / At the time, I was working as...\nT — Task: My task was to... / I was responsible for...\nA — Action: First, I... Then, I... Finally, I... / I took the initiative and...\nR — Result: As a result, ... / The outcome was... / This reduced downtime by 20%.\n\nПолезные фразы: Give me some context... / The main obstacle was... / I coordinated... / Can you quantify the result?",
              table: {
                head: ["Буква", "Что рассказать", "Фразы-подсказки"],
                rows: [
                  ["S", "где, когда, в какой обстановке", "At the time, we were facing... / We had just..."] ,
                  ["T", "ваша задача и ограничения", "My task was to... / The main constraint was..."],
                  ["A", "что именно сделали вы", "First, I... / Then, I... / I took the initiative..."],
                  ["R", "результат в цифрах", "As a result, ... / This reduced ... by ..."]
                ]
              },
              tip: "На каждый блок — по 2–3 предложения. В блоке Action говорите «I», а не «we»: интервьюер оценивает ваш личный вклад."
            }
          ],
          dialogues: [
            {
              title: "Ответ по методу STAR",
              scene: "Собеседование: интервьюер просит рассказать о сложной ситуации на работе.",
              lines: [
                { who: "A", en: "Tell me about a difficult situation you faced at work.", ru: "Расскажите о сложной ситуации, с которой вы столкнулись на работе." },
                { who: "B", en: "Last winter I was working as a shift engineer at a food factory. One Friday evening, the main production line suddenly stopped.", ru: "Прошлой зимой я работал сменным инженером на пищевом заводе. В один пятничный вечер главная производственная линия внезапно остановилась." },
                { who: "A", en: "What was your task?", ru: "Какой была ваша задача?" },
                { who: "B", en: "My task was to restore power within two hours, because a refrigerated warehouse was at risk. The main constraint was that we had no spare transformer on site.", ru: "Моей задачей было восстановить питание за два часа, потому что под угрозой был холодильный склад. Главным ограничением было отсутствие запасного трансформатора на объекте." },
                { who: "A", en: "What did you do?", ru: "Что вы сделали?" },
                { who: "B", en: "First, I isolated the faulty section and prioritized the warehouse load. Then I coordinated the delivery of a mobile transformer from another plant. While my team was preparing the cables, I had already negotiated the transport with the logistics manager.", ru: "Сначала я отключил неисправный участок и выделил нагрузку склада как приоритетную. Затем я организовал доставку мобильного трансформатора с другого завода. Пока моя команда готовила кабели, я уже согласовал транспорт с логистическим менеджером." },
                { who: "A", en: "And what was the outcome?", ru: "И каков был результат?" },
                { who: "B", en: "We restored power in one hour and forty minutes. As a result, we saved about ten tonnes of frozen products. After that case, I proposed a preventive checklist, and the number of similar failures dropped by half.", ru: "Мы восстановили питание за час сорок минут. В результате мы спасли около десяти тонн замороженной продукции. После этого случая я предложил профилактический чек-лист, и число похожих отказов сократилось вдвое." },
                { who: "A", en: "Excellent answer. You quantified the outcome very clearly.", ru: "Отличный ответ. Вы очень чётко выразили результат в цифрах." }
              ],
              note: "STAR: Situation (был сменным инженером, линия встала) → Task (восстановить питание за 2 часа) → Action (I isolated, I coordinated, I had negotiated) → Result (1 ч 40 мин, 10 тонн, −50%)."
            },
            {
              title: "Уточняющие вопросы: контекст, препятствия, ваша роль",
              scene: "Интервьюер углубляется в детали проекта.",
              lines: [
                { who: "A", en: "Give me some context: why was the load on the warehouse so critical?", ru: "Опишите обстановку: почему нагрузка на складе была такой критичной?" },
                { who: "B", en: "The warehouse stored frozen products, and the temperature had to stay below minus eighteen degrees.", ru: "На складе хранилась замороженная продукция, и температура должна была держаться ниже минус восемнадцати градусов." },
                { who: "A", en: "What was your specific role? Did you work alone?", ru: "Какова была ваша конкретная роль? Вы работали один?" },
                { who: "B", en: "No, I led a team of four technicians, but I want to be clear about my own contribution: I diagnosed the fault, I made the decision to isolate the section, and I took the initiative to call another plant.", ru: "Нет, я руководил командой из четырёх техников, но хочу чётко обозначить свой вклад: я диагностировал неисправность, принял решение отключить участок и проявил инициативу, позвонив на другой завод." },
                { who: "A", en: "What was the main obstacle?", ru: "Каким было главное препятствие?" },
                { who: "B", en: "The mobile transformer was two hundred kilometres away, and it was snowing heavily. We had to collaborate with the transport company to deliver it safely.", ru: "Мобильный трансформатор находился в двухстах километрах, и шёл сильный снег. Нам пришлось взаимодействовать с транспортной компанией, чтобы доставить его безопасно." },
                { who: "A", en: "Can you quantify the impact on the business?", ru: "Можете оценить эффект для бизнеса в цифрах?" },
                { who: "B", en: "Yes. The saved products were worth about thirty thousand euros, and since then we have not had a single failure of that type.", ru: "Да. Спасённая продукция стоила около тридцати тысяч евро, и с тех пор у нас не было ни одного подобного отказа." }
              ],
              note: "Уточнения: give me some context, your specific role, the main obstacle, quantify the impact — и честное «I», а не только «we»."
            }
          ],
          listening: [
            {
              id: "igor-m9-w2-l1",
              title: "Ответ кандидата по методу STAR",
              note: "Слушайте и запишите, какова была задача, что сделал кандидат и каков результат.",
              script: [
                { en: "At the time, I was working as a maintenance engineer at a textile factory, and a new line had just been installed.", ru: "В то время я работал инженером по обслуживанию на текстильной фабрике, и как раз установили новую линию." },
                { en: "My task was to reduce the number of stops on the line within one month.", ru: "Моей задачей было сократить число остановок линии за один месяц." },
                { en: "I analyzed the stop reports, prioritized the three most frequent causes and implemented a new maintenance schedule.", ru: "Я проанализировал отчёты об остановках, выделил три самые частые причины и внедрил новый график обслуживания." },
                { en: "As a result, the number of stops fell by forty percent, and the line has been running smoothly since then.", ru: "В результате число остановок сократилось на сорок процентов, и с тех пор линия работает стабильно." }
              ],
              qs: [
                { q: "What was the candidate's task?", options: ["To install a new line", "To reduce the number of stops within a month", "To train new operators"], a: 1, explain: "My task was to reduce the number of stops on the line within one month." },
                { q: "What was the result?", options: ["The stops fell by 14%", "The stops fell by 40%", "The line was replaced"], a: 1, explain: "the number of stops fell by forty percent." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "When the alarm ___ off, we were testing the second line.", options: ["went", "was going", "had gone"], a: 0, tag: "Past narrative", explain: "Короткое действие на фоне Past Continuous → Past Simple: went." },
            { type: "gap", q: "By the time the client called, we ___ (already / to find) the fault. (Past Perfect)", a: "had already found", tag: "Past narrative", explain: "Действие раньше другого → had already found." },
            { type: "choice", q: "I ___ the panel when I noticed a burnt terminal.", options: ["was checking", "checked", "have checked"], a: 0, tag: "Past narrative", explain: "Действие в процессе, которое прервали → Past Continuous." },
            { type: "gap", q: "After we ___ (to replace) the cable, the system started working. (Past Perfect)", a: "had replaced", tag: "Past narrative", explain: "Сначала заменили, потом заработало → had replaced." },
            { type: "choice", q: "My ___ was to restore power within two hours.", options: ["task", "action", "outcome"], a: 0, tag: "STAR", explain: "task — задача." },
            { type: "gap", q: "The main ___ was the lack of spare parts. (препятствие)", a: "obstacle", tag: "Лексика", explain: "obstacle — препятствие." },
            { type: "translate", q: "В результате простой сократился на двадцать процентов.", a: "As a result, downtime was reduced by twenty percent.", accept: ["as a result downtime was reduced by twenty percent", "as a result, downtime was reduced by 20 percent", "as a result downtime was reduced by 20 percent", "as a result downtime fell by twenty percent"], tag: "Перевод", explain: "As a result, ... — в результате." },
            { type: "choice", q: "Can you ___ the result with numbers?", options: ["quantify", "quantity", "quantitative"], a: 0, tag: "Лексика", explain: "quantify — выразить в цифрах." }
          ]
        },
        {
          id: "m9w3",
          num: 3,
          title: "Неделя 3. Провал и чему научился",
          focus: "used to / would, 14 слов о неудачах и выводах",
          plan: [
            { d: "Пн", t: "Словарь: неудача, ошибка, урок, упущение", m: 20 },
            { d: "Вт", t: "Грамматика: used to и would для прошлых привычек и состояний", m: 20 },
            { d: "Ср", t: "Диалог 1 «Рассказ о провале на собеседовании»", m: 20 },
            { d: "Чт", t: "Аудирование: кандидат рассказывает о своей ошибке", m: 15 },
            { d: "Пт", t: "Диалог 2 «Как было раньше и как сейчас» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "failure", ipa: "/ˈfeɪljə/", ru: "неудача, отказ", ex: "The project was a failure at first, but we learned a lot.", exRu: "Поначалу проект был провальным, но мы многому научились.", tag: "провал" },
            { en: "mistake", ipa: "/mɪˈsteɪk/", ru: "ошибка", ex: "I made a mistake in the wiring diagram.", exRu: "Я допустил ошибку в схеме подключения.", tag: "провал" },
            { en: "lesson", ipa: "/ˈlesn/", ru: "урок", ex: "That project taught me an important lesson.", exRu: "Тот проект преподал мне важный урок.", tag: "провал" },
            { en: "admit", ipa: "/ədˈmɪt/", ru: "признавать", ex: "I admit that I underestimated the load.", exRu: "Я признаю, что недооценил нагрузку.", tag: "провал" },
            { en: "learn from", ipa: "/ˈlɜːn frəm/", ru: "учиться на", ex: "I learned from my mistake and changed the procedure.", exRu: "Я извлёк урок из своей ошибки и изменил процедуру.", tag: "провал" },
            { en: "hindsight", ipa: "/ˈhaɪndsaɪt/", ru: "взгляд задним числом", ex: "In hindsight, we should have tested the panel earlier.", exRu: "Задним числом: нам следовало проверить щит раньше.", tag: "провал" },
            { en: "overcome", ipa: "/ˌəʊvəˈkʌm/", ru: "преодолеть", ex: "We overcame the problem by changing the supplier.", exRu: "Мы преодолели проблему, сменив поставщика.", tag: "провал" },
            { en: "recover", ipa: "/rɪˈkʌvə/", ru: "восстановиться, оправиться", ex: "We recovered from the failure in two days.", exRu: "Мы оправились от неудачи за два дня.", tag: "провал" },
            { en: "setback", ipa: "/ˈsetbæk/", ru: "неудача, задержка", ex: "Every setback is a chance to improve.", exRu: "Каждая неудача — шанс стать лучше.", tag: "провал" },
            { en: "flaw", ipa: "/flɔː/", ru: "изъян, слабое место", ex: "The flaw was in the design, not in the installation.", exRu: "Изъян был в проекте, а не в монтаже.", tag: "провал" },
            { en: "blame", ipa: "/bleɪm/", ru: "винить", ex: "Don't blame the team; find the cause.", exRu: "Не вините команду — найдите причину.", tag: "провал" },
            { en: "valuable", ipa: "/ˈvæljuəbl/", ru: "ценный", ex: "It was a valuable lesson for the whole team.", exRu: "Это был ценный урок для всей команды.", tag: "провал" },
            { en: "underestimate", ipa: "/ˌʌndərˈestɪmeɪt/", ru: "недооценить", ex: "I underestimated the load on the line.", exRu: "Я недооценил нагрузку на линию.", tag: "провал" },
            { en: "oversight", ipa: "/ˈəʊvəsaɪt/", ru: "упущение, недосмотр", ex: "The failure was caused by a simple oversight.", exRu: "Отказ произошёл из-за простого упущения.", tag: "провал" }
          ],
          grammar: [
            {
              title: "used to + глагол: привычки и состояния в прошлом",
              text: "Раньше было так, а теперь нет.\nI used to be afraid of public speaking.\nWe used to check every connection manually.\nThere used to be no digital logbook in our workshop.\n\nОтрицание: I didn't use to delegate tasks.\nВопрос: Did you use to work night shifts? — Yes, I did. / No, I didn't.\n\nВ вопросах и отрицаниях — use to (без -d).",
              table: {
                head: ["Форма", "Пример"],
                rows: [
                  ["+ used to + глагол", "I used to work night shifts."],
                  ["− didn't use to + глагол", "I didn't use to delegate tasks."],
                  ["? Did you use to + глагол?", "Did you use to work in sales?"],
                  ["состояния", "There used to be no logbook. / I used to be a technician."]
                ]
              },
              tip: "used to работает и с действиями, и с состояниями (be, have, know): I used to have a mentor."
            },
            {
              title: "would + глагол: повторяющиеся действия в прошлом",
              text: "Every time a breaker tripped, I would check the load first.\nWe would start every shift with a safety briefing.\nMy first mentor would always say: «Measure twice, check twice.»\n\nВажно: would не используется с состояниями. Нельзя: I would have a mentor. Только: I used to have a mentor.\n\nВ интервью о провале: In hindsight, I should have... / Since then, I have always...",
              table: {
                head: ["Конструкция", "Что выражает", "Пример"],
                rows: [
                  ["used to + глагол", "действие или состояние в прошлом", "I used to work alone."],
                  ["would + глагол", "повторяющееся действие в прошлом", "I would check the panel every morning."],
                  ["used to + be / have / know", "состояние в прошлом", "There used to be no checklist."]
                ]
              },
              tip: "Формула ответа о провале: что случилось → моя ошибка → что я понял → что изменил в работе."
            }
          ],
          dialogues: [
            {
              title: "Рассказ о провале на собеседовании",
              scene: "Интервьюер просит рассказать о неудаче. Кандидат честно отвечает и показывает, чему научился.",
              lines: [
                { who: "A", en: "Tell me about a time you failed. What happened?", ru: "Расскажите о случае, когда вы потерпели неудачу. Что произошло?" },
                { who: "B", en: "Two years ago I was leading an upgrade of a small workshop. I underestimated the load on the old cable.", ru: "Два года назад я руководил модернизацией небольшого цеха. Я недооценил нагрузку на старый кабель." },
                { who: "A", en: "What was the result?", ru: "Каков был результат?" },
                { who: "B", en: "A week after the launch, the cable overheated and the line stopped for a day. In hindsight, I should have checked the cable before ordering the new machines.", ru: "Через неделю после запуска кабель перегрелся, и линия простояла сутки. Задним числом: мне следовало проверить кабель до заказа новых станков." },
                { who: "A", en: "Did you blame anyone?", ru: "Вы кого-то винили?" },
                { who: "B", en: "No. I admitted my mistake, and we replaced the cable in two days. I don't blame the team — the oversight was mine.", ru: "Нет. Я признал свою ошибку, и за два дня мы заменили кабель. Я не виню команду — упущение было моим." },
                { who: "A", en: "What did you learn from it?", ru: "Чему вы научились?" },
                { who: "B", en: "It was a valuable lesson. Since then, I have always checked the existing infrastructure before designing an upgrade. I have also introduced a peer-review checklist, and we haven't had a similar failure since.", ru: "Это был ценный урок. С тех пор я всегда проверяю существующую инфраструктуру, прежде чем проектировать модернизацию. Я также внедрил чек-лист взаимной проверки, и с тех пор подобных отказов у нас не было." },
                { who: "A", en: "That's a strong answer. You showed ownership and a clear lesson.", ru: "Сильный ответ. Вы показали ответственность и чёткий вывод." }
              ],
              note: "Формула: что случилось → моя ошибка (I underestimated..., the oversight was mine) → In hindsight, I should have... → Since then, I have always..."
            },
            {
              title: "Как было раньше и как сейчас",
              scene: "Интервьюер спрашивает, как изменилась работа инженера за последние годы.",
              lines: [
                { who: "A", en: "How has the job of an electrical engineer changed since you started?", ru: "Как изменилась работа инженера-электрика с тех пор, как вы начали?" },
                { who: "B", en: "Ten years ago, we used to check every connection manually with a multimeter. There used to be no digital logbook at all.", ru: "Десять лет назад мы проверяли каждое соединение вручную мультиметром. Цифрового журнала тогда вообще не было." },
                { who: "A", en: "And how did you work then?", ru: "И как вы тогда работали?" },
                { who: "B", en: "Every morning I would walk along the line, write the readings in a paper notebook, and my mentor would always say: «Measure twice, check twice.»", ru: "Каждое утро я обходил линию, записывал показания в бумажный блокнот, а мой наставник всегда говорил: «Измерь дважды, проверь дважды»." },
                { who: "A", en: "What about now?", ru: "А что сейчас?" },
                { who: "B", en: "Now we use thermal cameras and a digital monitoring system. I don't have to walk along the line every morning, but I still check the critical readings myself.", ru: "Сейчас мы используем тепловизоры и цифровую систему мониторинга. Мне не нужно каждое утро обходить линию, но критические показания я всё равно проверяю сам." },
                { who: "A", en: "Did you use to be afraid of new technology?", ru: "Вы раньше боялись новых технологий?" },
                { who: "B", en: "Yes, I used to be quite sceptical about digital systems. But I have learned to use them, and now I would never go back to paper notebooks.", ru: "Да, я раньше относился к цифровым системам довольно скептически. Но я научился ими пользоваться и теперь ни за что не вернусь к бумажным блокнотам." }
              ],
              note: "used to — и действия, и состояния (used to check, used to be); would — только повторяющиеся действия (would walk, would always say)."
            }
          ],
          listening: [
            {
              id: "igor-m9-w3-l1",
              title: "Кандидат рассказывает о своей ошибке",
              note: "Слушайте и запишите, в чём была ошибка и что кандидат изменил в работе.",
              script: [
                { en: "I used to work as a service engineer, and every month we would service about thirty panels.", ru: "Раньше я работал сервисным инженером и каждый месяц обслуживал около тридцати щитов." },
                { en: "Once I made a mistake: I used to trust the previous test report and didn't check the connections myself.", ru: "Однажды я допустил ошибку: я привык доверять предыдущему протоколу и не проверял соединения сам." },
                { en: "As a result, a loose connection caused a failure two weeks later.", ru: "В результате плохой контакт привёл к отказу через две недели." },
                { en: "Since then, I have always re-checked the critical connections personally, and I have never repeated that mistake.", ru: "С тех пор я всегда лично перепроверяю критические соединения и больше никогда не повторял этой ошибки." }
              ],
              qs: [
                { q: "What mistake did the candidate make?", options: ["He trusted the previous test report", "He forgot to order spare parts", "He chose the wrong cable"], a: 0, explain: "I used to trust the previous test report and didn't check the connections myself." },
                { q: "What has he done since then?", options: ["He stopped doing service work", "He has always re-checked critical connections personally", "He has hired an assistant"], a: 1, explain: "Since then, I have always re-checked the critical connections personally." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I ___ to be afraid of public speaking.", options: ["used", "use", "using"], a: 0, tag: "used to", explain: "used to be — раньше был." },
            { type: "gap", q: "We ___ (used to / check) every connection manually. (раньше проверяли)", a: "used to check", tag: "used to", explain: "used to + глагол." },
            { type: "choice", q: "Every time a breaker tripped, I ___ check the load first.", options: ["would", "used", "will"], a: 0, tag: "would", explain: "would + глагол — повторяющееся действие в прошлом." },
            { type: "gap", q: "There ___ to be no digital logbook in our workshop. (раньше не было)", a: "used", tag: "used to", explain: "used to be — было (а теперь нет); would с be не используется." },
            { type: "choice", q: "Did you ___ work night shifts?", options: ["use to", "used to", "used"], a: 0, tag: "used to", explain: "В вопросе: Did you use to...?" },
            { type: "gap", q: "___ hindsight, we should have tested the panel earlier. (Задним числом)", a: "in", tag: "Лексика", explain: "in hindsight — задним числом." },
            { type: "translate", q: "Я признаю, что недооценил нагрузку.", a: "I admit that I underestimated the load.", accept: ["i admit that i underestimated the load", "i admit i underestimated the load"], tag: "Перевод", explain: "admit that... — признавать, что..." },
            { type: "choice", q: "That project taught me an important ___ .", options: ["lesson", "lessen", "less"], a: 0, tag: "Лексика", explain: "teach a lesson — преподать урок." }
          ]
        },
        {
          id: "m9w4",
          num: 4,
          title: "Неделя 4. Финальный разговор об условиях",
          focus: "Modals of advice (should, ought to, had better, could, might want to), экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: бонусы, гибкий график, наставник, адаптация", m: 20 },
            { d: "Вт", t: "Грамматика: модальные глаголы совета, как принять или отложить оффер", m: 20 },
            { d: "Ср", t: "Диалог 1 «Финальный разговор об условиях»", m: 20 },
            { d: "Чт", t: "Аудирование: кандидат уточняет условия", m: 15 },
            { d: "Пт", t: "Диалог 2 «Принять, отложить или отклонить оффер» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 9", m: 30 }
          ],
          vocab: [
            { en: "perks", ipa: "/pɜːks/", ru: "бонусы, привилегии", ex: "What perks does the company offer?", exRu: "Какие бонусы предлагает компания?", tag: "оффер" },
            { en: "flexible hours", ipa: "/ˌfleksəbl ˈaʊəz/", ru: "гибкий график", ex: "Are flexible hours possible in this role?", exRu: "Возможен ли гибкий график на этой должности?", tag: "оффер" },
            { en: "remote work", ipa: "/rɪˌməʊt ˈwɜːk/", ru: "удалённая работа", ex: "Is remote work available for this position?", exRu: "Предусмотрена ли удалённая работа на этой позиции?", tag: "оффер" },
            { en: "training budget", ipa: "/ˈtreɪnɪŋ ˌbʌdʒɪt/", ru: "бюджет на обучение", ex: "Does the company provide a training budget?", exRu: "Компания выделяет бюджет на обучение?", tag: "оффер" },
            { en: "career path", ipa: "/kəˈrɪə pɑːθ/", ru: "карьерный путь", ex: "What does the career path look like in your company?", exRu: "Как выглядит карьерный путь в вашей компании?", tag: "оффер" },
            { en: "onboarding", ipa: "/ˈɒnbɔːdɪŋ/", ru: "адаптация, ввод в должность", ex: "How long is the onboarding period?", exRu: "Сколько длится адаптация?", tag: "оффер" },
            { en: "mentor", ipa: "/ˈmentə/", ru: "наставник", ex: "Will I have a mentor during the probation period?", exRu: "Будет ли у меня наставник на испытательном сроке?", tag: "оффер" },
            { en: "team lead", ipa: "/ˈtiːm liːd/", ru: "руководитель команды", ex: "Who is the team lead of this department?", exRu: "Кто руководитель команды этого отдела?", tag: "оффер" },
            { en: "paid leave", ipa: "/ˌpeɪd ˈliːv/", ru: "оплачиваемый отпуск", ex: "How many days of paid leave do I get?", exRu: "Сколько дней оплачиваемого отпуска мне положено?", tag: "оффер" },
            { en: "sick leave", ipa: "/ˌsɪk ˈliːv/", ru: "больничный", ex: "Is sick leave paid from the first day?", exRu: "Больничный оплачивается с первого дня?", tag: "оффер" },
            { en: "accept", ipa: "/əkˈsept/", ru: "принять", ex: "I'm happy to accept the offer.", exRu: "Я с радостью принимаю предложение.", tag: "оффер" },
            { en: "decline", ipa: "/dɪˈklaɪn/", ru: "отклонить, вежливо отказаться", ex: "How do I politely decline an offer?", exRu: "Как вежливо отклонить предложение?", tag: "оффер" },
            { en: "extend", ipa: "/ɪkˈstend/", ru: "продлить", ex: "Could you extend the deadline for my decision until Monday?", exRu: "Не могли бы вы продлить срок принятия решения до понедельника?", tag: "оффер" },
            { en: "consider", ipa: "/kənˈsɪdə/", ru: "рассмотреть", ex: "Would you consider a later start date?", exRu: "Вы бы рассмотрели более позднюю дату выхода?", tag: "оффер" }
          ],
          grammar: [
            {
              title: "Модальные глаголы совета: should, ought to, had better, could, might want to",
              text: "should / shouldn't — совет: You should ask about the salary review after the probation period.\nought to — более формальный совет: You ought to read the contract carefully.\nhad better ('d better) + глагол без to — настоятельная рекомендация: You'd better clarify the start date before you sign.\ncould — мягкое предложение: You could ask for a later start date.\nmight want to — вежливая рекомендация: You might want to ask about remote work.",
              table: {
                head: ["Форма", "Оттенок", "Пример"],
                rows: [
                  ["should / shouldn't", "совет", "You should ask about the review."],
                  ["ought to", "формальный совет", "You ought to read the contract."],
                  ["had better + V", "настоятельная рекомендация", "You'd better clarify the start date."],
                  ["could", "мягкое предложение", "You could ask for a later start date."],
                  ["might want to", "вежливая рекомендация", "You might want to ask about remote work."]
                ]
              },
              tip: "had better + глагол без to: You'd better ask... (не You'd better to ask)."
            },
            {
              title: "Принять, отложить или отклонить предложение",
              text: "Принять: I'd be delighted to accept the offer. / I'm happy to accept the position.\nОтложить: Could you give me until Monday to consider your offer? / Would it be possible to extend the deadline for my decision?\nТорговаться: Would you consider a start date at the beginning of June?\nУточнить: Could you clarify...? / What does the onboarding process look like?\nОтклонить: Thank you for the offer, but I have decided to accept another opportunity. I hope we can stay in touch.",
              tip: "Даже при отказе сохраняйте дверь открытой: благодарность + причина + пожелание остаться на связи."
            }
          ],
          dialogues: [
            {
              title: "Финальный разговор об условиях",
              scene: "Кандидат получил оффер и уточняет условия у HR-менеджера.",
              lines: [
                { who: "A", en: "Thank you for the offer! I'm glad to accept it, but may I clarify a few details?", ru: "Спасибо за предложение! Я рад его принять, но можно уточнить несколько деталей?" },
                { who: "B", en: "Of course. What would you like to know?", ru: "Конечно. Что бы вы хотели узнать?" },
                { who: "A", en: "What does the onboarding process look like? Will I have a mentor during the probation period?", ru: "Как проходит адаптация? Будет ли у меня наставник на испытательном сроке?" },
                { who: "B", en: "Yes, every new engineer gets a mentor for the first three months. The onboarding includes two weeks of training on our equipment.", ru: "Да, у каждого нового инженера первые три месяца есть наставник. Адаптация включает двухнедельное обучение на нашем оборудовании." },
                { who: "A", en: "Great. Are flexible hours or remote work possible in this role?", ru: "Отлично. Возможен ли гибкий график или удалённая работа на этой должности?" },
                { who: "B", en: "You can start between eight and ten in the morning, and one day a week can be remote after the probation period.", ru: "Вы можете начинать работу между восемью и десятью утра, а после испытательного срока один день в неделю можно работать удалённо." },
                { who: "A", en: "And what about the training budget and the career path?", ru: "А что с бюджетом на обучение и карьерным путём?" },
                { who: "B", en: "We provide an annual training budget, and the career path is transparent: engineer, senior engineer, team lead. Who is the team lead? You'll meet him on your first day.", ru: "Мы выделяем годовой бюджет на обучение, а карьерный путь прозрачен: инженер, ведущий инженер, руководитель команды. Кто руководитель команды? Вы познакомитесь с ним в первый день." },
                { who: "A", en: "And how many days of paid leave and sick leave do I get?", ru: "А сколько дней оплачиваемого отпуска и больничного мне положено?" },
                { who: "B", en: "Twenty-eight days of paid leave, and sick leave is paid from the first day. Any other questions?", ru: "Двадцать восемь дней оплачиваемого отпуска, а больничный оплачивается с первого дня. Есть ещё вопросы?" },
                { who: "A", en: "No, that's all. Then I'd be delighted to accept the offer.", ru: "Нет, это всё. Тогда я с удовольствием принимаю предложение." }
              ],
              note: "Уточнения: What does the onboarding process look like? Are flexible hours possible? How many days of paid leave do I get?"
            },
            {
              title: "Принять, отложить или отклонить оффер",
              scene: "Кандидат получил два предложения и звонит HR-менеджеру, чтобы попросить время на решение.",
              lines: [
                { who: "A", en: "Hello, Mr Brown. Thank you for your offer. I'm very interested, but could you give me until Monday to consider it?", ru: "Здравствуйте, господин Браун. Спасибо за предложение. Мне очень интересно, но не могли бы вы дать мне время до понедельника, чтобы его рассмотреть?" },
                { who: "B", en: "Of course. Would it help if we extended the deadline to Wednesday?", ru: "Конечно. Помогло бы, если бы мы продлили срок до среды?" },
                { who: "A", en: "That would be great, thank you. I also wanted to ask: would you consider a start date at the beginning of June? I have to work out my notice period.", ru: "Это было бы отлично, спасибо. Я также хотел спросить: вы бы рассмотрели дату выхода в начале июня? Мне нужно отработать срок уведомления." },
                { who: "B", en: "Yes, that works for us. You'd better confirm the exact date by Friday so we can plan the onboarding.", ru: "Да, нам это подходит. Вам лучше подтвердить точную дату до пятницы, чтобы мы могли спланировать адаптацию." },
                { who: "A", en: "Understood. One more question: you might want to know that I have another offer. Could we discuss the training budget once more?", ru: "Понятно. Ещё вопрос: возможно, вам стоит знать, что у меня есть и другое предложение. Могли бы мы ещё раз обсудить бюджет на обучение?" },
                { who: "B", en: "Certainly. You should send us your training plan, and we will consider it. But you'd better not wait too long with the decision.", ru: "Конечно. Вам следует прислать нам ваш план обучения, и мы его рассмотрим. Но вам лучше не затягивать с решением." },
                { who: "A", en: "I understand. I'll call you on Tuesday with my final answer.", ru: "Понимаю. Я позвоню вам во вторник с окончательным ответом." },
                { who: "B", en: "Perfect. And if you decide to decline, please let us know politely — we would be happy to stay in touch.", ru: "Отлично. А если решите отказаться, пожалуйста, сообщите нам вежливо — мы будем рады остаться на связи." }
              ],
              note: "Полезные конструкции: Could you give me until Monday to consider it? Would you consider a start date...? You'd better confirm... by Friday."
            }
          ],
          listening: [
            {
              id: "igor-m9-w4-l1",
              title: "Кандидат уточняет условия",
              note: "Слушайте и запишите, что кандидат просит продлить и что предлагает компания.",
              script: [
                { en: "Thank you for your offer. Could you give me until Monday to consider it?", ru: "Спасибо за предложение. Не могли бы вы дать мне время до понедельника, чтобы его рассмотреть?" },
                { en: "We have extended the deadline to Wednesday and confirmed that flexible hours are possible.", ru: "Мы продлили срок до среды и подтвердили, что гибкий график возможен." },
                { en: "Every new engineer gets a mentor during the probation period, and the company provides an annual training budget.", ru: "У каждого нового инженера есть наставник на испытательный срок, а компания выделяет годовой бюджет на обучение." },
                { en: "You'd better confirm the start date by Friday so we can plan the onboarding.", ru: "Вам лучше подтвердить дату выхода до пятницы, чтобы мы могли спланировать адаптацию." }
              ],
              qs: [
                { q: "Until when has the deadline been extended?", options: ["Until Monday", "Until Wednesday", "Until Friday"], a: 1, explain: "We have extended the deadline to Wednesday." },
                { q: "What does every new engineer get?", options: ["A company car", "A mentor during the probation period", "Extra paid leave"], a: 1, explain: "Every new engineer gets a mentor during the probation period." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "You ___ read the contract carefully before you sign.", options: ["should", "shouldn't", "don't have to"], a: 0, tag: "Совет", explain: "Совет → should." },
            { type: "gap", q: "You'd ___ clarify the start date before you sign. (лучше)", a: "better", tag: "Совет", explain: "had better + глагол: you'd better clarify." },
            { type: "choice", q: "You ___ want to ask about remote work.", options: ["might", "must", "can't"], a: 0, tag: "Совет", explain: "might want to — вежливая рекомендация." },
            { type: "gap", q: "Could you give me until Monday to ___ your offer? (рассмотреть)", a: "consider", tag: "Лексика", explain: "consider an offer — рассмотреть предложение." },
            { type: "choice", q: "How long is the ___ period? I'd like to know how quickly new employees adapt.", options: ["onboarding", "onboard", "onboarded"], a: 0, tag: "Лексика", explain: "onboarding period — период адаптации." },
            { type: "gap", q: "Will I have a ___ during the probation period? (наставник)", a: "mentor", tag: "Лексика", explain: "mentor — наставник." },
            { type: "translate", q: "Вы могли бы попросить более позднюю дату выхода.", a: "You could ask for a later start date.", accept: ["you could ask for a later start date", "you could ask for a later starting date"], tag: "Перевод", explain: "could — мягкое предложение." },
            { type: "choice", q: "Thank you for the offer, but I have decided to ___ it.", options: ["decline", "decrease", "decline to"], a: 0, tag: "Лексика", explain: "decline an offer — отклонить предложение." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 9",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "How long ___ you been working in this field?", options: ["have", "has", "are"], a: 0, tag: "Present Perfect Continuous", explain: "How long have you been working...?" },
          { type: "gap", q: "We ___ (to test) the new panel since Monday.", a: "have been testing", tag: "Present Perfect Continuous", explain: "have been testing." },
          { type: "choice", q: "She ___ for the fault for two hours.", options: ["has been looking", "have been looking", "is looking"], a: 0, tag: "Present Perfect Continuous", explain: "has been looking." },
          { type: "gap", q: "We can narrow ___ the cause to two circuits. (сузить круг поиска)", a: "down", tag: "Лексика", explain: "narrow down." },
          { type: "translate", q: "Мой подход — идти от источника питания к нагрузке.", a: "My approach is to go from the power source to the load.", accept: ["my approach is to go from the power source to the load", "my approach is to start from the power source and go to the load"], tag: "Перевод", explain: "approach." },
          { type: "choice", q: "When the alarm ___ off, we were testing the second line.", options: ["went", "was going", "had gone"], a: 0, tag: "Past narrative", explain: "Past Simple на фоне Past Continuous." },
          { type: "gap", q: "By the time the client called, we ___ (already / to find) the fault. (Past Perfect)", a: "had already found", tag: "Past narrative", explain: "had already found." },
          { type: "choice", q: "I ___ the panel when I noticed a burnt terminal.", options: ["was checking", "checked", "have checked"], a: 0, tag: "Past narrative", explain: "Past Continuous." },
          { type: "gap", q: "The main ___ was the lack of spare parts. (препятствие)", a: "obstacle", tag: "Лексика", explain: "obstacle." },
          { type: "choice", q: "I ___ to be afraid of public speaking.", options: ["used", "use", "using"], a: 0, tag: "used to", explain: "used to be." },
          { type: "choice", q: "Every time a breaker tripped, I ___ check the load first.", options: ["would", "used", "will"], a: 0, tag: "would", explain: "would + глагол." },
          { type: "gap", q: "There ___ to be no digital logbook in our workshop. (раньше не было)", a: "used", tag: "used to", explain: "used to be." },
          { type: "choice", q: "You ___ read the contract carefully before you sign.", options: ["should", "shouldn't", "don't have to"], a: 0, tag: "Совет", explain: "should." },
          { type: "gap", q: "You'd ___ clarify the start date before you sign. (лучше)", a: "better", tag: "Совет", explain: "you'd better clarify." },
          { type: "translate", q: "Я признаю, что недооценил нагрузку.", a: "I admit that I underestimated the load.", accept: ["i admit that i underestimated the load", "i admit i underestimated the load"], tag: "Перевод", explain: "admit that..." }
        ]
      },
      tips: [
        "На техническом собеседовании рассуждайте вслух: My approach is... → My hypothesis is... → The measurement shows... → We can narrow down the solution to...",
        "Каждый проект рассказывайте по STAR и обязательно называйте личный вклад: I diagnosed, I coordinated, I took the initiative.",
        "О провале говорите честно и по формуле: что случилось → моя ошибка → In hindsight, I should have... → Since then, I have always..."
      ]
    },
    {
      id: "m10",
      num: 10,
      title: "Месяц 10. Презентации и демонстрации",
      subtitle: "Структура презентации, графики и цифры, демонстрация оборудования, вопросы и ответы",
      goal: "К концу месяца вы строите презентацию с чёткой структурой, комментируете графики и даёте прогнозы, проводите пошаговую демонстрацию оборудования и уверенно отвечаете на вопросы аудитории.",
      weeks: [
        {
          id: "m10w1",
          num: 1,
          title: "Неделя 1. Структура презентации",
          focus: "Relative clauses (who, which, that, whose, where), 14 слов о презентации",
          plan: [
            { d: "Пн", t: "Словарь: слайд, тезис, раздаточный материал, вывод", m: 20 },
            { d: "Вт", t: "Грамматика: относительные местоимения и сокращение придаточных", m: 20 },
            { d: "Ср", t: "Диалог 1 «Планируем структуру презентации»", m: 20 },
            { d: "Чт", t: "Аудирование: вступление презентации", m: 15 },
            { d: "Пт", t: "Диалог 2 «Презентация нового щита: вступление» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "slide", ipa: "/slaɪd/", ru: "слайд", ex: "The first slide shows the plan of my presentation.", exRu: "Первый слайд показывает план моей презентации.", tag: "презентация" },
            { en: "outline", ipa: "/ˈaʊtlaɪn/", ru: "план, структура; обозначить", ex: "First, I'll outline the main points.", exRu: "Сначала я обозначу основные пункты.", tag: "презентация" },
            { en: "key point", ipa: "/ˈkiː pɔɪnt/", ru: "ключевой момент", ex: "The key point is that our system saves twenty percent of energy.", exRu: "Ключевой момент: наша система экономит двадцать процентов энергии.", tag: "презентация" },
            { en: "handout", ipa: "/ˈhændaʊt/", ru: "раздаточный материал", ex: "The handouts are on your tables.", exRu: "Раздаточные материалы лежат на ваших столах.", tag: "презентация" },
            { en: "audience", ipa: "/ˈɔːdiəns/", ru: "аудитория, слушатели", ex: "Know your audience before you write the slides.", exRu: "Знайте свою аудиторию, прежде чем писать слайды.", tag: "презентация" },
            { en: "visual", ipa: "/ˈvɪʒuəl/", ru: "наглядный материал, визуальный", ex: "Use visuals instead of long text.", exRu: "Используйте наглядность вместо длинного текста.", tag: "презентация" },
            { en: "headline", ipa: "/ˈhedlaɪn/", ru: "заголовок", ex: "Give each slide a clear headline.", exRu: "Дайте каждому слайду чёткий заголовок.", tag: "презентация" },
            { en: "bullet point", ipa: "/ˈbʊlɪt pɔɪnt/", ru: "пункт списка", ex: "Use no more than five bullet points per slide.", exRu: "Не больше пяти пунктов на слайде.", tag: "презентация" },
            { en: "opening", ipa: "/ˈəʊpnɪŋ/", ru: "вступление, начало", ex: "Start with a strong opening.", exRu: "Начните с сильного вступления.", tag: "презентация" },
            { en: "takeaway", ipa: "/ˈteɪkəweɪ/", ru: "главный вывод, что унести с собой", ex: "I'd like to finish with three key takeaways.", exRu: "Я хотел бы закончить тремя главными выводами.", tag: "презентация" },
            { en: "structure", ipa: "/ˈstrʌktʃə/", ru: "структура", ex: "A good presentation has a clear structure.", exRu: "У хорошей презентации чёткая структура.", tag: "презентация" },
            { en: "signposting", ipa: "/ˈsaɪnpəʊstɪŋ/", ru: "логические переходы, «дорожные указатели»", ex: "Signposting helps the audience follow you.", exRu: "Логические переходы помогают аудитории следить за вами.", tag: "презентация" },
            { en: "hook", ipa: "/hʊk/", ru: "«крючок», захват внимания", ex: "Start with a question or a fact as a hook.", exRu: "Начните с вопроса или факта как «крючка».", tag: "презентация" },
            { en: "rehearse", ipa: "/rɪˈhɜːs/", ru: "репетировать", ex: "Rehearse the presentation twice before the meeting.", exRu: "Отрепетируйте презентацию дважды перед встречей.", tag: "презентация" }
          ],
          grammar: [
            {
              title: "Relative clauses: who, which, that, whose, where",
              text: "who — о людях: The engineer who designed this system will present it.\nwhich / that — о предметах: The panel which we installed last year has never failed.\nwhose — чей (перед существительным): The company whose equipment we use is based in Germany.\nwhere — о месте: The site where the system is installed is in Kazan.\nwhen — о времени: 2019 was the year when we launched the product.",
              table: {
                head: ["Местоимение", "О ком / о чём", "Пример"],
                rows: [
                  ["who", "люди", "the specialist who will answer your questions"],
                  ["which / that", "предметы", "the graph which shows our growth"],
                  ["whose", "принадлежность", "the client whose plant we upgraded"],
                  ["where / when", "место / время", "the site where the tests were carried out"]
                ]
              },
              tip: "Если придаточное с запятыми (неопределительное), that не используется: Our new panel, which was developed in 2025, saves 20% of energy."
            },
            {
              title: "Сокращение придаточных определительных",
              text: "Причастный оборот вместо which is / which was / who is:\nThe panel which is installed on the wall... → The panel installed on the wall...\nThe engineer who is responsible for the project... → The engineer responsible for the project...\nThe results which were obtained during the test... → The results obtained during the test...\n\nThe equipment used at the site is working reliably.",
              table: {
                head: ["Полное придаточное", "Сокращённый вариант"],
                rows: [
                  ["the system that is used in factories", "the system used in factories"],
                  ["the report which was sent yesterday", "the report sent yesterday"],
                  ["the engineer who is in charge of the project", "the engineer in charge of the project"]
                ]
              },
              tip: "В заголовках слайдов сокращённые обороты звучат короче и профессиональнее: Results obtained in 2026."
            }
          ],
          dialogues: [
            {
              title: "Планируем структуру презентации",
              scene: "Вы готовите презентацию нового распределительного щита для клиента. Руководитель помогает выстроить структуру.",
              lines: [
                { who: "A", en: "I have to present our new panel to the client on Thursday. Where should I start?", ru: "В четверг мне нужно презентовать клиенту наш новый щит. С чего начать?" },
                { who: "B", en: "Start with a hook: a question or a striking fact that grabs the audience's attention.", ru: "Начните с «крючка»: вопроса или яркого факта, который захватит внимание аудитории." },
                { who: "A", en: "For example: «Did you know that one loose connection can stop your whole line?»", ru: "Например: «Знаете ли вы, что один плохой контакт может остановить всю вашу линию?»" },
                { who: "B", en: "Perfect. Then outline the structure. Tell them what you will cover and how long it will take.", ru: "Отлично. Затем обозначьте структуру. Скажите, что охватите и сколько это займёт." },
                { who: "A", en: "The presentation is divided into three parts: the problem, our solution and the results.", ru: "Презентация разделена на три части: проблема, наше решение и результаты." },
                { who: "B", en: "Good. Use signposting between the parts: «Let's move on to the next point», «This brings me to...». And no more than five bullet points per slide.", ru: "Хорошо. Используйте переходы между частями: «Перейдём к следующему пункту», «Это подводит меня к...». И не больше пяти пунктов на слайде." },
                { who: "A", en: "Should I give the audience the handouts before the presentation?", ru: "Раздать аудитории материалы до презентации?" },
                { who: "B", en: "No, give them out at the end, otherwise people will read them instead of listening to you. Finish with three key takeaways that you want the audience to remember.", ru: "Нет, раздайте в конце, иначе люди будут читать их вместо того, чтобы слушать вас. Закончите тремя главными выводами, которые аудитория должна запомнить." },
                { who: "A", en: "And I'll rehearse the presentation twice before Thursday.", ru: "И я отрепетирую презентацию дважды до четверга." },
                { who: "B", en: "Great. Remember: the audience remembers stories and numbers, not slides full of text.", ru: "Отлично. Помните: аудитория запоминает истории и цифры, а не слайды, полные текста." }
              ],
              note: "Структура: hook → outline → key points с signposting → takeaways. По 5 пунктов на слайд, материалы — в конце."
            },
            {
              title: "Презентация нового щита: вступление",
              scene: "Вы начинаете презентацию перед клиентом. Прочитайте вступление вслух.",
              lines: [
                { who: "A", en: "Good morning, everyone. Thank you for joining us today.", ru: "Доброе утро всем. Спасибо, что присоединились к нам сегодня." },
                { who: "A", en: "Did you know that one loose connection can stop your whole production line? That is exactly the problem our new panel solves.", ru: "Знаете ли вы, что один плохой контакт может остановить всю вашу производственную линию? Именно эту проблему решает наш новый щит." },
                { who: "A", en: "My name is Igor Petrov, and I am the engineer who developed this system.", ru: "Меня зовут Игорь Петров, и я инженер, который разработал эту систему." },
                { who: "A", en: "Today I'd like to outline three points. First, the problem which most factories face. Second, the panel that we designed to solve it. Finally, the results obtained at our pilot plant.", ru: "Сегодня я хотел бы обозначить три пункта. Во-первых, проблема, с которой сталкивается большинство заводов. Во-вторых, щит, который мы спроектировали для её решения. Наконец, результаты, полученные на нашем пилотном заводе." },
                { who: "A", en: "The presentation will take about twenty minutes, and then I'll be happy to answer your questions.", ru: "Презентация займёт около двадцати минут, а затем я с радостью отвечу на ваши вопросы." },
                { who: "B", en: "Mr Petrov, could you tell us about the company whose equipment you use?", ru: "Господин Петров, не могли бы вы рассказать о компании, чьё оборудование вы используете?" },
                { who: "A", en: "Certainly. The site where our panels are assembled is in Kazan, and we use components from a German company whose quality standards are among the highest in Europe.", ru: "Конечно. Площадка, где собираются наши щиты, находится в Казани, а мы используем компоненты немецкой компании, чьи стандарты качества — одни из самых высоких в Европе." }
              ],
              note: "Relative clauses в презентации: the engineer who developed..., the problem which most factories face, the results obtained..., the company whose equipment..., the site where..."
            }
          ],
          listening: [
            {
              id: "igor-m10-w1-l1",
              title: "Вступление презентации",
              note: "Слушайте и запишите, из каких частей состоит презентация и сколько она длится.",
              script: [
                { en: "Good morning. My name is Anna Smirnova, and I am the engineer who leads the P-200 project.", ru: "Доброе утро. Меня зовут Анна Смирнова, и я инженер, который руководит проектом P-200." },
                { en: "Today I'd like to outline three points: the problem, our solution and the results obtained in the first year.", ru: "Сегодня я хотела бы обозначить три пункта: проблему, наше решение и результаты, полученные за первый год." },
                { en: "The presentation will take about twenty minutes, and the handouts are on your tables.", ru: "Презентация займёт около двадцати минут, а раздаточные материалы лежат на ваших столах." },
                { en: "I'd like to finish with three key takeaways that are important for your team.", ru: "Я хотела бы закончить тремя главными выводами, важными для вашей команды." }
              ],
              qs: [
                { q: "How many points will the presentation cover?", options: ["Two", "Three", "Five"], a: 1, explain: "outline three points: the problem, our solution and the results." },
                { q: "Where are the handouts?", options: ["On the audience's tables", "In the email", "At the entrance"], a: 0, explain: "the handouts are on your tables." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The engineer ___ designed this system will present it.", options: ["who", "which", "whose"], a: 0, tag: "Relative clauses", explain: "О людях → who." },
            { type: "gap", q: "The panel ___ we installed last year has never failed. (which / that)", a: "which", accept: ["that"], tag: "Relative clauses", explain: "which / that — для предметов." },
            { type: "choice", q: "The company ___ equipment we use is based in Germany.", options: ["whose", "who", "which"], a: 0, tag: "Relative clauses", explain: "whose equipment — чьё оборудование." },
            { type: "gap", q: "The site ___ the system is installed is in Kazan. (где)", a: "where", tag: "Relative clauses", explain: "where — о месте." },
            { type: "choice", q: "Our new panel, ___ was developed in 2025, saves twenty percent of energy.", options: ["which", "that", "who"], a: 0, tag: "Relative clauses", explain: "В придаточном с запятыми that не используется." },
            { type: "gap", q: "The results ___ (to obtain) during the test are shown below. (сокращённое придаточное)", a: "obtained", tag: "Relative clauses", explain: "The results obtained during the test = which were obtained..." },
            { type: "translate", q: "Презентация разделена на три части.", a: "The presentation is divided into three parts.", accept: ["the presentation is divided into three parts", "the presentation is divided into 3 parts"], tag: "Перевод", explain: "be divided into." },
            { type: "choice", q: "Use no more than five ___ points per slide.", options: ["bullet", "bullets", "bulleted"], a: 0, tag: "Лексика", explain: "bullet point — пункт списка." }
          ]
        },
        {
          id: "m10w2",
          num: 2,
          title: "Неделя 2. Графики и цифры",
          focus: "Future + predictions, 14 слов о графиках и прогнозах",
          plan: [
            { d: "Пн", t: "Словарь: диаграмма, ось, тренд, пик, спад, прогноз", m: 20 },
            { d: "Вт", t: "Грамматика: будущее для прогнозов, описание графиков", m: 20 },
            { d: "Ср", t: "Диалог 1 «Презентация графика продаж»", m: 20 },
            { d: "Чт", t: "Аудирование: описание графика", m: 15 },
            { d: "Пт", t: "Диалог 2 «Прогноз на следующий год» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "chart", ipa: "/tʃɑːt/", ru: "диаграмма, график", ex: "The chart shows energy consumption by month.", exRu: "Диаграмма показывает потребление энергии по месяцам.", tag: "графики" },
            { en: "graph", ipa: "/ɡrɑːf/", ru: "график (кривая)", ex: "The graph shows a steady upward trend.", exRu: "График показывает устойчивую тенденцию к росту.", tag: "графики" },
            { en: "axis", ipa: "/ˈæksɪs/", ru: "ось", ex: "The vertical axis shows temperature in degrees.", exRu: "Вертикальная ось показывает температуру в градусах.", tag: "графики" },
            { en: "horizontal", ipa: "/ˌhɒrɪˈzɒntl/", ru: "горизонтальный", ex: "The horizontal axis represents time.", exRu: "Горизонтальная ось обозначает время.", tag: "графики" },
            { en: "vertical", ipa: "/ˈvɜːtɪkl/", ru: "вертикальный", ex: "Sales are shown on the vertical axis.", exRu: "Продажи показаны на вертикальной оси.", tag: "графики" },
            { en: "trend", ipa: "/trend/", ru: "тенденция", ex: "There is a clear upward trend in demand.", exRu: "Наблюдается явная тенденция к росту спроса.", tag: "графики" },
            { en: "peak", ipa: "/piːk/", ru: "пик, максимум", ex: "The peak was in July.", exRu: "Пик пришёлся на июль.", tag: "графики" },
            { en: "decline", ipa: "/dɪˈklaɪn/", ru: "спад, снижение", ex: "The chart shows a gradual decline in costs.", exRu: "Диаграмма показывает постепенное снижение затрат.", tag: "графики" },
            { en: "roughly", ipa: "/ˈrʌfli/", ru: "примерно, грубо говоря", ex: "The figure is roughly fifty percent.", exRu: "Показатель — примерно пятьдесят процентов.", tag: "графики" },
            { en: "approximately", ipa: "/əˈprɒksɪmətli/", ru: "приблизительно", ex: "Approximately two hundred units were sold.", exRu: "Было продано приблизительно двести единиц.", tag: "графики" },
            { en: "double", ipa: "/ˈdʌbl/", ru: "удвоиться; вдвое", ex: "Demand is expected to double by 2028.", exRu: "Ожидается, что к 2028 году спрос удвоится.", tag: "прогнозы" },
            { en: "forecast", ipa: "/ˈfɔːkɑːst/", ru: "прогноз; прогнозировать", ex: "The forecast shows that sales will grow by ten percent.", exRu: "Прогноз показывает, что продажи вырастут на десять процентов.", tag: "прогнозы" },
            { en: "projection", ipa: "/prəˈdʒekʃn/", ru: "прогноз, расчёт", ex: "According to our projections, the market will expand.", exRu: "Согласно нашим прогнозам, рынок будет расти.", tag: "прогнозы" },
            { en: "rise", ipa: "/raɪz/", ru: "рост; расти", ex: "There was a sharp rise in demand in autumn.", exRu: "Осенью произошёл резкий рост спроса.", tag: "графики" }
          ],
          grammar: [
            {
              title: "Будущее для прогнозов: will, going to, may / might, be likely to, is expected to",
              text: "will — прогноз-убеждение: Energy prices will rise in the next decade.\nbe going to — прогноз по очевидным признакам: Look at the backlog — we are going to have problems with the deadline.\nmay / might / could — вероятность: Demand may increase by ten percent. Demand might double.\nbe likely to — вероятно: The market is likely to grow by five percent.\nis expected to / is forecast to / is projected to — официальный прогноз: Sales are expected to reach two hundred units.",
              table: {
                head: ["Конструкция", "Степень уверенности", "Пример"],
                rows: [
                  ["is expected / forecast / projected to", "официальный прогноз", "Demand is expected to double by 2028."],
                  ["will", "убеждённый прогноз", "The market will grow."],
                  ["is likely to", "вероятно", "The trend is likely to continue."],
                  ["may / might / could", "возможно", "Demand might increase slightly."],
                  ["be going to", "по очевидным признакам", "We are going to miss the deadline."]
                ]
              },
              tip: "В презентациях графиков чаще всего звучат: is expected to, is forecast to, is likely to, might."
            },
            {
              title: "Как описывать графики",
              text: "Рост: increase, rise, grow, go up. Спад: decrease, fall, drop, decline, go down.\nБез изменений: remain stable, stay the same, level off.\nПик: peak at / reach a peak of.\n\nby — на сколько: Sales rose by ten percent.\nto — до какого уровня: Sales rose to two hundred units.\nfrom ... to ... — от и до: The figure grew from fifty to eighty units.\n\nThe chart shows... / According to the graph... / There was a sharp rise in...",
              table: {
                head: ["Глагол", "Пример", "Перевод"],
                rows: [
                  ["rise / grow", "Demand rose by 10% to 200 units.", "вырос на 10% до 200 единиц"],
                  ["fall / drop", "Costs fell by 5%.", "затраты упали на 5%"],
                  ["remain stable", "The figure remained stable at 50%.", "осталась стабильной на уровне 50%"],
                  ["peak at", "Sales peaked at 300 units in July.", "достигли пика в 300 единиц"]
                ]
              },
              tip: "Запомните пару: rise (растёт само) — raise (поднимает кто-то). Sales rose — We raised the price."
            }
          ],
          dialogues: [
            {
              title: "Презентация графика продаж",
              scene: "Вы показываете клиенту график роста продаж и объясняете прогноз.",
              lines: [
                { who: "A", en: "Let's look at this chart. What does it show?", ru: "Давайте посмотрим на эту диаграмму. Что она показывает?" },
                { who: "B", en: "The horizontal axis represents time, and the vertical axis shows sales in units. As you can see, there is a clear upward trend.", ru: "Горизонтальная ось обозначает время, а вертикальная показывает продажи в единицах. Как видите, наблюдается явная тенденция к росту." },
                { who: "A", en: "What was the peak?", ru: "Каким был пик?" },
                { who: "B", en: "Sales peaked at three hundred units in July, and then there was a slight decline in August.", ru: "Продажи достигли пика в триста единиц в июле, а затем в августе было небольшое снижение." },
                { who: "A", en: "And what is your forecast for next year?", ru: "А каков ваш прогноз на следующий год?" },
                { who: "B", en: "According to our projections, demand is expected to grow by roughly twenty percent. In fact, it might double by 2028.", ru: "Согласно нашим прогнозам, ожидается рост спроса примерно на двадцать процентов. Фактически к 2028 году он может удвоиться." },
                { who: "A", en: "That sounds optimistic. What are the risks?", ru: "Звучит оптимистично. А какие есть риски?" },
                { who: "B", en: "The market is likely to grow, but competition may increase. Therefore, we are going to invest in service and training.", ru: "Рынок, вероятно, будет расти, но конкуренция может усилиться. Поэтому мы собираемся инвестировать в сервис и обучение." },
                { who: "A", en: "Thank you. The graph is very convincing.", ru: "Спасибо. График очень убедительный." }
              ],
              note: "Описание графика: the horizontal axis represents..., the vertical axis shows..., there is a clear upward trend, peaked at..., is expected to..., might double."
            },
            {
              title: "Прогноз на следующий год",
              scene: "Аналитик и руководитель обсуждают прогноз по рынку и планируют слайд.",
              lines: [
                { who: "A", en: "How should we present next year's forecast?", ru: "Как нам представить прогноз на следующий год?" },
                { who: "B", en: "Let's keep it simple: one graph with two lines, this year and the forecast.", ru: "Давайте просто: один график с двумя линиями — этот год и прогноз." },
                { who: "A", en: "What will happen to prices?", ru: "Что будет с ценами?" },
                { who: "B", en: "Energy prices will probably rise, so our costs are likely to increase by five percent.", ru: "Цены на энергию, вероятно, вырастут, поэтому наши затраты, скорее всего, увеличатся на пять процентов." },
                { who: "A", en: "And demand?", ru: "А спрос?" },
                { who: "B", en: "Demand is forecast to grow steadily. It may reach four hundred units a month, and it could double in the industrial segment.", ru: "Прогнозируется устойчивый рост спроса. Он может достичь четырёхсот единиц в месяц и даже удвоиться в промышленном сегменте." },
                { who: "A", en: "Are we sure about that?", ru: "Мы в этом уверены?" },
                { who: "B", en: "Look at the orders for the last quarter — we are going to need a bigger production line. But we should say «might», not «will», about the industrial segment: it is less predictable.", ru: "Посмотрите на заказы за последний квартал — нам понадобится более крупная производственная линия. Но про промышленный сегмент лучше сказать «может», а не «обязательно»: он менее предсказуем." },
                { who: "A", en: "Good point. Honest forecasts build trust.", ru: "Хорошее замечание. Честные прогнозы вызывают доверие." }
              ],
              note: "Степени уверенности: will probably rise → are likely to increase → is forecast to grow → may reach → could double → are going to need."
            }
          ],
          listening: [
            {
              id: "igor-m10-w2-l1",
              title: "Описание графика",
              note: "Слушайте и запишите, что показано на осях, где был пик и каков прогноз.",
              script: [
                { en: "The horizontal axis represents the months of the year, and the vertical axis shows energy consumption in kilowatt-hours.", ru: "Горизонтальная ось обозначает месяцы года, а вертикальная показывает потребление энергии в киловатт-часах." },
                { en: "Consumption peaked at twelve thousand kilowatt-hours in January and then fell by thirty percent in spring.", ru: "Потребление достигло пика в двенадцать тысяч киловатт-часов в январе, а затем весной упало на тридцать процентов." },
                { en: "According to our forecast, consumption is expected to remain stable until autumn.", ru: "Согласно нашему прогнозу, потребление, как ожидается, останется стабильным до осени." },
                { en: "The new control system is likely to reduce energy costs by approximately fifteen percent.", ru: "Новая система управления, вероятно, снизит затраты на энергию приблизительно на пятнадцать процентов." }
              ],
              qs: [
                { q: "When did consumption peak?", options: ["In January", "In spring", "In autumn"], a: 0, explain: "Consumption peaked ... in January." },
                { q: "How much is the new system likely to reduce energy costs?", options: ["By roughly 50%", "By approximately 15%", "By exactly 30%"], a: 1, explain: "reduce energy costs by approximately fifteen percent." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The graph shows a steady upward ___ in demand.", options: ["trend", "trends", "trending"], a: 0, tag: "Графики", explain: "upward trend — тенденция к росту." },
            { type: "gap", q: "The vertical ___ shows temperature in degrees. (ось)", a: "axis", tag: "Лексика", explain: "vertical axis — вертикальная ось." },
            { type: "choice", q: "Sales are expected ___ by ten percent next year.", options: ["to grow", "grow", "growing"], a: 0, tag: "Прогнозы", explain: "be expected to + глагол." },
            { type: "gap", q: "The figure is ___ fifty percent, more or less. (примерно)", a: "roughly", accept: ["approximately"], tag: "Лексика", explain: "roughly / approximately — примерно." },
            { type: "choice", q: "There was a sharp ___ in demand in autumn.", options: ["rise", "raise", "arise"], a: 0, tag: "Графики", explain: "rise — рост (raise — поднимать)." },
            { type: "gap", q: "Sales rose ___ ten percent last year. (на сколько?)", a: "by", tag: "Графики", explain: "rise by ten percent — вырасти на десять процентов." },
            { type: "translate", q: "По прогнозам, спрос удвоится к 2028 году.", a: "Demand is expected to double by 2028.", accept: ["demand is expected to double by 2028", "demand is forecast to double by 2028", "demand is projected to double by 2028"], tag: "Перевод", explain: "be expected to double." },
            { type: "choice", q: "The ___ was in July, at about three hundred units.", options: ["peak", "peek", "pick"], a: 0, tag: "Лексика", explain: "peak — пик." }
          ]
        },
        {
          id: "m10w3",
          num: 3,
          title: "Неделя 3. Демо оборудования",
          focus: "Imperatives + sequencing, 14 слов о демонстрации",
          plan: [
            { d: "Пн", t: "Словарь: включить, нажать, удерживать, отпустить, дисплей", m: 20 },
            { d: "Вт", t: "Грамматика: повелительное наклонение и слова-связки для демонстрации", m: 20 },
            { d: "Ср", t: "Диалог 1 «Демонстрация щита клиенту»", m: 20 },
            { d: "Чт", t: "Аудирование: инструкция по запуску", m: 15 },
            { d: "Пт", t: "Диалог 2 «Обучаем оператора: повторяем шаги» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "demonstration", ipa: "/ˌdemənˈstreɪʃn/", ru: "демонстрация", ex: "Let's start the demonstration of the panel.", exRu: "Давайте начнём демонстрацию щита.", tag: "демо" },
            { en: "demonstrate", ipa: "/ˈdemənstreɪt/", ru: "демонстрировать", ex: "I'll demonstrate how the system reacts to an overload.", exRu: "Я продемонстрирую, как система реагирует на перегрузку.", tag: "демо" },
            { en: "turn on", ipa: "/ˌtɜːn ˈɒn/", ru: "включить", ex: "Turn on the main switch.", exRu: "Включите главный рубильник.", tag: "демо" },
            { en: "turn off", ipa: "/ˌtɜːn ˈɒf/", ru: "выключить", ex: "Turn off the load before you open the cover.", exRu: "Отключите нагрузку, прежде чем открыть крышку.", tag: "демо" },
            { en: "plug in", ipa: "/ˌplʌɡ ˈɪn/", ru: "включить в розетку", ex: "Plug in the tester and wait for the signal.", exRu: "Подключите тестер и подождите сигнала.", tag: "демо" },
            { en: "press", ipa: "/pres/", ru: "нажимать", ex: "Press the green button to start the system.", exRu: "Нажмите зелёную кнопку, чтобы запустить систему.", tag: "демо" },
            { en: "hold", ipa: "/həʊld/", ru: "держать (кнопку)", ex: "Hold the button for three seconds.", exRu: "Удерживайте кнопку три секунды.", tag: "демо" },
            { en: "release", ipa: "/rɪˈliːs/", ru: "отпустить", ex: "Release the button when the light turns green.", exRu: "Отпустите кнопку, когда загорится зелёный свет.", tag: "демо" },
            { en: "check", ipa: "/tʃek/", ru: "проверять", ex: "Check the indicator before you continue.", exRu: "Проверьте индикатор, прежде чем продолжить.", tag: "демо" },
            { en: "display", ipa: "/dɪˈspleɪ/", ru: "дисплей; отображать", ex: "The display shows the current load.", exRu: "Дисплей показывает текущую нагрузку.", tag: "демо" },
            { en: "connect", ipa: "/kəˈnekt/", ru: "подключать", ex: "Connect the tester to the terminals.", exRu: "Подключите тестер к клеммам.", tag: "демо" },
            { en: "disconnect", ipa: "/ˌdɪskəˈnekt/", ru: "отключать", ex: "Disconnect the cables after the test.", exRu: "Отключите кабели после проверки.", tag: "демо" },
            { en: "reset", ipa: "/ˌriːˈset/", ru: "сбросить", ex: "Press and hold the Reset button.", exRu: "Нажмите и удерживайте кнопку сброса.", tag: "демо" },
            { en: "select", ipa: "/sɪˈlekt/", ru: "выбрать", ex: "Select the «Diagnostics» option on the screen.", exRu: "Выберите на экране пункт «Диагностика».", tag: "демо" }
          ],
          grammar: [
            {
              title: "Повелительное наклонение для демонстрации",
              text: "First, make sure the main switch is off.\nConnect the tester to the terminals.\nPress and hold the «Test» button for three seconds.\nWait for the green light, then release the button.\nDo not touch the terminals during the test.\nNever open the cover while the system is running.",
              table: {
                head: ["Шаг", "Фраза", "Пример"],
                rows: [
                  ["Подготовка", "Make sure (that) ...", "Make sure the load is disconnected."],
                  ["Действие", "глагол в начале", "Connect the tester to the terminals."],
                  ["Запрет", "Do not / Never + глагол", "Do not touch the terminals during the test."],
                  ["Вежливая просьба", "Please + глагол", "Please press the green button."]
                ]
              },
              tip: "В демонстрации говорите короткими командами и называйте то, что видит клиент: Press... — The display shows..."
            },
            {
              title: "Слова-связки для пошаговой демонстрации",
              text: "First, turn off the main switch.\nThen, connect the tester.\nNext, press «Start».\nAfter that, wait for the result.\nAs soon as the light turns green, release the button.\nWhile the test is running, do not open the cover.\nFinally, read the result on the display and disconnect the tester.",
              table: {
                head: ["Связка", "Значение", "Пример"],
                rows: [
                  ["First / Then / Next", "порядок шагов", "First, turn off the switch. Then, connect the tester."],
                  ["After that", "после этого", "After that, press «Start»."],
                  ["As soon as", "как только", "As soon as the light turns green, release the button."],
                  ["While", "в то время как", "While the test is running, do not open the cover."],
                  ["Finally", "наконец", "Finally, read the result on the display."]
                ]
              },
              tip: "As soon as и while, как и after/when, в будущем не используют с will: As soon as the test finishes (не will finish), the result appears."
            }
          ],
          dialogues: [
            {
              title: "Демонстрация щита клиенту",
              scene: "Вы показываете заказчику, как работает новый щит, и комментируете каждый шаг.",
              lines: [
                { who: "A", en: "So, how does the diagnostics system work?", ru: "Итак, как работает система диагностики?" },
                { who: "B", en: "I'll demonstrate it step by step. First, make sure the main switch is off and the load is disconnected.", ru: "Я продемонстрирую её шаг за шагом. Сначала убедитесь, что главный рубильник выключен, а нагрузка отключена." },
                { who: "A", en: "It is off. What's next?", ru: "Он выключен. Что дальше?" },
                { who: "B", en: "Next, plug in the tester and connect it to the terminals. Then, select the «Diagnostics» option on the display.", ru: "Затем подключите тестер к сети и соедините его с клеммами. Потом выберите на дисплее пункт «Диагностика»." },
                { who: "A", en: "The screen is asking for a password.", ru: "Экран запрашивает пароль." },
                { who: "B", en: "Please enter the service code, then press and hold the «Test» button for three seconds.", ru: "Пожалуйста, введите сервисный код, затем нажмите и удерживайте кнопку «Test» три секунды." },
                { who: "A", en: "The indicator is flashing. Should I release it?", ru: "Индикатор мигает. Мне отпустить кнопку?" },
                { who: "B", en: "Wait for the green light. As soon as it turns green, release the button. While the test is running, do not touch the terminals.", ru: "Дождитесь зелёного света. Как только он загорится зелёным, отпустите кнопку. Пока идёт проверка, не трогайте клеммы." },
                { who: "A", en: "Now the display shows the result: insulation resistance, two hundred megaohms.", ru: "Теперь дисплей показывает результат: сопротивление изоляции — двести мегаом." },
                { who: "B", en: "Exactly. Finally, reset the tester and disconnect it. The whole check takes less than a minute.", ru: "Именно. Наконец, сбросьте тестер и отключите его. Вся проверка занимает меньше минуты." }
              ],
              note: "Демонстрация — это связки First → Next → Then → As soon as → While → Finally + повелительное наклонение."
            },
            {
              title: "Обучаем оператора: повторяем шаги",
              scene: "Вы обучаете оператора клиента и просите его повторить действия самостоятельно.",
              lines: [
                { who: "A", en: "Now try it yourself. What do you do first?", ru: "Теперь попробуйте сами. Что вы делаете сначала?" },
                { who: "B", en: "First, I turn off the main switch and check that the display is off.", ru: "Сначала я выключаю главный рубильник и проверяю, что дисплей погас." },
                { who: "A", en: "Good. And then?", ru: "Хорошо. А затем?" },
                { who: "B", en: "Then I plug in the tester, connect it to the terminals and select «Diagnostics».", ru: "Затем я подключаю тестер, соединяю его с клеммами и выбираю «Диагностика»." },
                { who: "A", en: "Don't forget to check the polarity before you connect the tester.", ru: "Не забудьте проверить полярность перед подключением тестера." },
                { who: "B", en: "Right. After that, I press and hold the «Test» button for three seconds.", ru: "Верно. После этого я нажимаю и удерживаю кнопку «Test» три секунды." },
                { who: "A", en: "And what do you do while the test is running?", ru: "А что вы делаете, пока идёт проверка?" },
                { who: "B", en: "While the test is running, I don't touch the terminals. As soon as the light turns green, I release the button.", ru: "Пока идёт проверка, я не трогаю клеммы. Как только загорается зелёный свет, я отпускаю кнопку." },
                { who: "A", en: "Excellent. Finally, read the result, reset the device and disconnect it.", ru: "Отлично. Наконец, считайте результат, сбросьте прибор и отключите его." }
              ],
              note: "Оператор сам использует связки и повелительное наклонение — так проверяется, что он всё понял."
            }
          ],
          listening: [
            {
              id: "igor-m10-w3-l1",
              title: "Инструкция по запуску",
              note: "Слушайте и запишите порядок действий при запуске системы.",
              script: [
                { en: "First, make sure the main switch is off and the load is disconnected.", ru: "Сначала убедитесь, что главный рубильник выключен, а нагрузка отключена." },
                { en: "Then plug in the tester, connect it to the terminals and select the «Diagnostics» option.", ru: "Затем подключите тестер, соедините его с клеммами и выберите пункт «Диагностика»." },
                { en: "Press and hold the «Test» button for three seconds, and release it as soon as the light turns green.", ru: "Нажмите и удерживайте кнопку «Test» три секунды и отпустите её, как только загорится зелёный свет." },
                { en: "While the test is running, do not touch the terminals. Finally, read the result on the display and reset the tester.", ru: "Пока идёт проверка, не трогайте клеммы. Наконец, считайте результат на дисплее и сбросьте тестер." }
              ],
              qs: [
                { q: "How long should you hold the «Test» button?", options: ["One second", "Three seconds", "Ten seconds"], a: 1, explain: "Press and hold the «Test» button for three seconds." },
                { q: "What must you NOT do while the test is running?", options: ["Read the display", "Touch the terminals", "Wait for the green light"], a: 1, explain: "While the test is running, do not touch the terminals." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ on the main switch and check the display.", options: ["Turn", "Turns", "Turning"], a: 0, tag: "Повелительное", explain: "Инструкция → глагол в начале: Turn." },
            { type: "gap", q: "___ sure the load is disconnected. (Убедитесь)", a: "make", tag: "Повелительное", explain: "Make sure (that)..." },
            { type: "choice", q: "___ the green button to start the system.", options: ["Press", "Presses", "Pressing"], a: 0, tag: "Повелительное", explain: "Инструкция → Press." },
            { type: "gap", q: "Hold the button ___ three seconds. (в течение)", a: "for", tag: "Лексика", explain: "for three seconds — в течение трёх секунд." },
            { type: "choice", q: "Wait ___ the green light, then release the button.", options: ["for", "to", "of"], a: 0, tag: "Лексика", explain: "wait for — ждать чего-то." },
            { type: "gap", q: "As soon ___ the test finishes, the display shows the result. (как только)", a: "as", tag: "Последовательность", explain: "as soon as — как только." },
            { type: "translate", q: "Сначала выключите главный рубильник, затем подключите тестер.", a: "First, turn off the main switch, then connect the tester.", accept: ["first turn off the main switch then connect the tester", "first, turn off the main switch, then connect the tester", "first turn off the main switch and then connect the tester"], tag: "Перевод", explain: "First..., then..." },
            { type: "choice", q: "Do not ___ the terminals during the test.", options: ["touch", "touching", "touched"], a: 0, tag: "Повелительное", explain: "Do not + глагол: Do not touch." }
          ]
        },
        {
          id: "m10w4",
          num: 4,
          title: "Неделя 4. Вопросы и ответы",
          focus: "Question forms (tags, indirect questions), фразы для Q&A, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: уточняющий вопрос, замечание, честный ответ", m: 20 },
            { d: "Вт", t: "Грамматика: разделительные и косвенные вопросы, фразы для Q&A", m: 20 },
            { d: "Ср", t: "Диалог 1 «Сессия вопросов и ответов»", m: 20 },
            { d: "Чт", t: "Аудирование: вопросы после презентации", m: 15 },
            { d: "Пт", t: "Диалог 2 «Сложные вопросы» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 10", m: 30 }
          ],
          vocab: [
            { en: "answer", ipa: "/ˈɑːnsə/", ru: "ответ; отвечать", ex: "Thank you for your question. Here is my answer.", exRu: "Спасибо за вопрос. Вот мой ответ.", tag: "Q&A" },
            { en: "follow-up question", ipa: "/ˈfɒləʊ ʌp ˌkwestʃən/", ru: "уточняющий вопрос", ex: "That's a good follow-up question.", exRu: "Это хороший уточняющий вопрос.", tag: "Q&A" },
            { en: "comment", ipa: "/ˈkɒment/", ru: "комментарий, замечание", ex: "I'd like to add one comment.", exRu: "Я хотел бы добавить одно замечание.", tag: "Q&A" },
            { en: "remark", ipa: "/rɪˈmɑːk/", ru: "замечание, реплика", ex: "Thank you for your remark; let me address it.", exRu: "Спасибо за замечание; позвольте на него ответить.", tag: "Q&A" },
            { en: "honest", ipa: "/ˈɒnɪst/", ru: "честный", ex: "To be honest, we haven't tested that scenario yet.", exRu: "Честно говоря, мы ещё не тестировали такой сценарий.", tag: "Q&A" },
            { en: "specify", ipa: "/ˈspesɪfaɪ/", ru: "уточнить, указать", ex: "Could you specify which model you mean?", exRu: "Не могли бы вы уточнить, какую модель вы имеете в виду?", tag: "Q&A" },
            { en: "address", ipa: "/əˈdres/", ru: "обратиться (к вопросу), рассмотреть", ex: "Let me address your concern directly.", exRu: "Позвольте ответить на ваше опасение напрямую.", tag: "Q&A" },
            { en: "elaborate", ipa: "/ɪˈlæbəreɪt/", ru: "развить мысль, уточнить", ex: "Could you elaborate on that point?", exRu: "Не могли бы вы развить эту мысль?", tag: "Q&A" },
            { en: "rephrase", ipa: "/ˌriːˈfreɪz/", ru: "перефразировать", ex: "Let me rephrase the question.", exRu: "Позвольте перефразировать вопрос.", tag: "Q&A" },
            { en: "off-topic", ipa: "/ˌɒf ˈtɒpɪk/", ru: "не по теме", ex: "That's a bit off-topic, but I'll answer briefly.", exRu: "Это немного не по теме, но я отвечу коротко.", tag: "Q&A" },
            { en: "get back to you", ipa: "/ˌɡet ˌbæk tə ˈjuː/", ru: "вернуться с ответом", ex: "I'll get back to you by email by Friday.", exRu: "Я вернусь к вам с ответом по почте до пятницы.", tag: "Q&A" },
            { en: "open the floor", ipa: "/ˌəʊpən ðə ˈflɔː/", ru: "предоставить слово для вопросов", ex: "I'd like to open the floor for questions.", exRu: "Я хотел бы открыть сессию вопросов.", tag: "Q&A" },
            { en: "point", ipa: "/pɔɪnt/", ru: "пункт, мысль", ex: "You raised a very important point.", exRu: "Вы подняли очень важный вопрос.", tag: "Q&A" },
            { en: "session", ipa: "/ˈseʃn/", ru: "сессия", ex: "The Q&A session lasts fifteen minutes.", exRu: "Сессия вопросов и ответов длится пятнадцать минут.", tag: "Q&A" }
          ],
          grammar: [
            {
              title: "Question forms: разделительные и косвенные вопросы",
              text: "Разделительный вопрос (tag): утверждение → ..., don't/doesn't/isn't/won't...?; отрицание → ..., do/does/is/will...?\nThe system works in winter, doesn't it?\nIt doesn't cover installation, does it?\nYou have tested the panel, haven't you?\n\nКосвенный вопрос: Could you tell me how the system behaves in winter? / Do you know when the warranty starts?\n\nУточняющий вопрос: You mentioned the warranty. Does it cover installation?",
              table: {
                head: ["Тип вопроса", "Схема", "Пример"],
                rows: [
                  ["Разделительный (+)", "утверждение, ..., вспомогательный глагол с not + местоимение?", "The system works, doesn't it?"],
                  ["Разделительный (−)", "отрицание, ..., вспомогательный глагол + местоимение?", "It doesn't cover installation, does it?"],
                  ["Косвенный", "Could you tell me + wh- + подлежащее + глагол?", "Could you tell me how the system behaves?"],
                  ["Уточняющий", "короткий вопрос по сказанному", "Does it cover installation?"]
                ]
              },
              tip: "В разделительном вопросе местоимение заменяет подлежащее: The panel works well, doesn't it? (не doesn't the panel)."
            },
            {
              title: "Как отвечать на вопросы аудитории",
              text: "Thank you for your question. / That's a good question.\nCould you clarify / rephrase / elaborate on...?\nLet me address that point. / You raised an important point.\nTo be honest, we haven't tested that yet, but...\nI don't have that figure now, but I'll get back to you by email.\nThat's a bit off-topic, but I'll answer briefly.\nThat's a great question — let's take it offline after the session.\nI'd like to open the floor for questions.",
              tip: "Формула ответа: поблагодарить → при необходимости уточнить вопрос → ответить коротко → при отсутствии данных пообещать вернуться с ответом."
            }
          ],
          dialogues: [
            {
              title: "Сессия вопросов и ответов",
              scene: "После презентации аудитория задаёт вопросы. Вы отвечаете.",
              lines: [
                { who: "A", en: "Thank you for the presentation. I'd like to open the floor for questions.", ru: "Спасибо за презентацию. Я хотел бы открыть сессию вопросов." },
                { who: "B", en: "Thank you. I have a question about the warranty. You mentioned two years. Does it cover installation?", ru: "Спасибо. У меня вопрос о гарантии. Вы упомянули два года. Она покрывает установку?" },
                { who: "A", en: "Thank you for your question. Yes, it does. The warranty covers both the equipment and our installation work.", ru: "Спасибо за вопрос. Да, покрывает. Гарантия распространяется и на оборудование, и на наши монтажные работы." },
                { who: "B", en: "And the system works in winter, doesn't it? Our site is in Siberia.", ru: "И система работает зимой, не так ли? Наш объект в Сибири." },
                { who: "A", en: "That's a good follow-up question. The operating temperature is from minus forty to plus fifty degrees, so it works in winter, doesn't it? Yes, it does.", ru: "Хороший уточняющий вопрос. Рабочая температура — от минус сорока до плюс пятидесяти градусов, так что зимой она работает, не так ли? Да, работает." },
                { who: "B", en: "One more question: how much does maintenance cost per year?", ru: "Ещё вопрос: сколько стоит обслуживание в год?" },
                { who: "A", en: "To be honest, I don't have the exact figure for your configuration now, but I'll get back to you by email by Friday. You raised an important point.", ru: "Честно говоря, точной цифры для вашей конфигурации у меня сейчас нет, но я вернусь к вам с ответом по почте до пятницы. Вы подняли важный вопрос." },
                { who: "B", en: "Thank you. And is it true that the panel can be controlled from a smartphone?", ru: "Спасибо. А правда, что щитом можно управлять со смартфона?" },
                { who: "A", en: "That's a bit off-topic, but I'll answer briefly: yes, our monitoring app is available for iOS and Android. Let's discuss the details after the session. Thank you, everyone.", ru: "Это немного не по теме, но отвечу коротко: да, наше приложение для мониторинга доступно для iOS и Android. Детали обсудим после сессии. Спасибо всем." }
              ],
              note: "Q&A: Thank you for your question → ответ → That's a good follow-up question → To be honest... → I'll get back to you by email → That's a bit off-topic."
            },
            {
              title: "Сложные вопросы",
              scene: "После презентации вас спрашивают о недостатках и конкурентах. Вы отвечаете дипломатично.",
              lines: [
                { who: "A", en: "Your competitor offers a similar panel twenty percent cheaper. How do you explain your price?", ru: "Ваш конкурент предлагает похожий щит на двадцать процентов дешевле. Как вы объясните свою цену?" },
                { who: "B", en: "Thank you for your question. Could you specify which competitor's model you mean? The prices differ a lot.", ru: "Спасибо за вопрос. Не могли бы вы уточнить, какую модель конкурента вы имеете в виду? Цены сильно различаются." },
                { who: "A", en: "I mean the basic model without monitoring.", ru: "Я имею в виду базовую модель без мониторинга." },
                { who: "B", en: "I see. Let me rephrase the comparison: our price includes monitoring, installation and a two-year warranty. Over five years, the total cost is likely to be lower because of energy savings.", ru: "Понятно. Позвольте перефразировать сравнение: наша цена включает мониторинг, установку и двухлетнюю гарантию. За пять лет общая стоимость, скорее всего, будет ниже за счёт экономии энергии." },
                { who: "A", en: "But your system is more complex. Isn't that a risk for our operators?", ru: "Но ваша система сложнее. Не является ли это риском для наших операторов?" },
                { who: "B", en: "You raised an important point. We haven't tested your operators on this interface yet, but the training takes only one day. Let me elaborate on how the onboarding works.", ru: "Вы подняли важный вопрос. Мы ещё не проверяли ваших операторов на этом интерфейсе, но обучение занимает всего один день. Позвольте подробнее рассказать, как проходит адаптация." },
                { who: "A", en: "And can the panel be integrated into our existing SCADA system?", ru: "А щит можно интегрировать в нашу существующую SCADA-систему?" },
                { who: "B", en: "That's a great question. It depends on the protocol version, so let's take it offline after the session — I don't want to guess. I'll get back to you with a technical answer tomorrow.", ru: "Отличный вопрос. Это зависит от версии протокола, поэтому давайте обсудим отдельно после сессии — не хочу гадать. Завтра вернусь к вам с техническим ответом." }
              ],
              note: "Сложный вопрос: specify → rephrase → address → elaborate → take it offline → get back to you."
            }
          ],
          listening: [
            {
              id: "igor-m10-w4-l1",
              title: "Вопросы после презентации",
              note: "Слушайте и запишите вопросы аудитории и ответы докладчика.",
              script: [
                { en: "Does the warranty cover installation? — Yes, it does.", ru: "Гарантия покрывает установку? — Да, покрывает." },
                { en: "The system works at minus forty degrees, doesn't it? — Yes, it does.", ru: "Система работает при минус сорока градусах, не так ли? — Да, работает." },
                { en: "How much does maintenance cost per year? — I don't have that figure now, but I'll get back to you by email by Friday.", ru: "Сколько стоит обслуживание в год? — Точной цифры сейчас нет, но я вернусь к вам с ответом по почте до пятницы." },
                { en: "Can the panel be integrated into SCADA? — That's a great question; let's take it offline after the session.", ru: "Щит можно интегрировать в SCADA? — Отличный вопрос; давайте обсудим отдельно после сессии." }
              ],
              qs: [
                { q: "Does the warranty cover installation?", options: ["Yes, it does", "No, it doesn't", "Only the equipment"], a: 0, explain: "Does the warranty cover installation? — Yes, it does." },
                { q: "What will the speaker do about the maintenance cost question?", options: ["Answer immediately", "Get back by email by Friday", "Ignore the question"], a: 1, explain: "I'll get back to you by email by Friday." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The system works in winter, ___ it?", options: ["doesn't", "does", "isn't"], a: 0, tag: "Вопросы", explain: "Утверждение → ..., doesn't it?" },
            { type: "gap", q: "It doesn't cover installation, ___ it? (tag)", a: "does", tag: "Вопросы", explain: "Отрицание → ..., does it?" },
            { type: "choice", q: "Could you ___ on that point? I'd like more details.", options: ["elaborate", "elaboration", "elaborated"], a: 0, tag: "Q&A", explain: "elaborate on — развить мысль." },
            { type: "gap", q: "Could you ___ which model you mean? (уточнить)", a: "specify", tag: "Лексика", explain: "specify — уточнить, указать." },
            { type: "choice", q: "That's a good question. I don't have the figure now, but I'll get ___ to you by email.", options: ["back", "off", "on"], a: 0, tag: "Q&A", explain: "get back to you — вернуться с ответом." },
            { type: "gap", q: "I'd like to open the ___ for questions. (слово для вопросов)", a: "floor", tag: "Q&A", explain: "open the floor — предоставить слово." },
            { type: "translate", q: "Спасибо за вопрос. Позвольте ответить на него в двух частях.", a: "Thank you for your question. Let me answer it in two parts.", accept: ["thank you for your question let me answer it in two parts", "thanks for your question let me answer it in two parts"], tag: "Перевод", explain: "Thank you for your question." },
            { type: "choice", q: "That's a bit ___-topic, but I'll answer briefly.", options: ["off", "of", "out"], a: 0, tag: "Лексика", explain: "off-topic — не по теме." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 10",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "The engineer ___ designed this system will present it.", options: ["who", "which", "whose"], a: 0, tag: "Relative clauses", explain: "О людях → who." },
          { type: "gap", q: "The panel ___ we installed last year has never failed. (which / that)", a: "which", accept: ["that"], tag: "Relative clauses", explain: "which / that." },
          { type: "choice", q: "The company ___ equipment we use is based in Germany.", options: ["whose", "who", "which"], a: 0, tag: "Relative clauses", explain: "whose equipment." },
          { type: "gap", q: "The site ___ the system is installed is in Kazan. (где)", a: "where", tag: "Relative clauses", explain: "where." },
          { type: "gap", q: "The results ___ (to obtain) during the test are shown below. (сокращённое придаточное)", a: "obtained", tag: "Relative clauses", explain: "The results obtained..." },
          { type: "choice", q: "The graph shows a steady upward ___ in demand.", options: ["trend", "trends", "trending"], a: 0, tag: "Графики", explain: "upward trend." },
          { type: "gap", q: "The vertical ___ shows temperature in degrees. (ось)", a: "axis", tag: "Лексика", explain: "vertical axis." },
          { type: "choice", q: "Sales are expected ___ by ten percent next year.", options: ["to grow", "grow", "growing"], a: 0, tag: "Прогнозы", explain: "be expected to grow." },
          { type: "choice", q: "There was a sharp ___ in demand in autumn.", options: ["rise", "raise", "arise"], a: 0, tag: "Графики", explain: "rise — рост." },
          { type: "translate", q: "По прогнозам, спрос удвоится к 2028 году.", a: "Demand is expected to double by 2028.", accept: ["demand is expected to double by 2028", "demand is forecast to double by 2028", "demand is projected to double by 2028"], tag: "Перевод", explain: "be expected to double." },
          { type: "choice", q: "___ the green button to start the system.", options: ["Press", "Presses", "Pressing"], a: 0, tag: "Повелительное", explain: "Press the green button." },
          { type: "gap", q: "As soon ___ the test finishes, the display shows the result. (как только)", a: "as", tag: "Последовательность", explain: "as soon as." },
          { type: "choice", q: "The system works in winter, ___ it?", options: ["doesn't", "does", "isn't"], a: 0, tag: "Вопросы", explain: "..., doesn't it?" },
          { type: "gap", q: "Could you ___ which model you mean? (уточнить)", a: "specify", tag: "Лексика", explain: "specify." },
          { type: "translate", q: "Спасибо за вопрос. Позвольте ответить на него в двух частях.", a: "Thank you for your question. Let me answer it in two parts.", accept: ["thank you for your question let me answer it in two parts", "thanks for your question let me answer it in two parts"], tag: "Перевод", explain: "Thank you for your question." }
        ]
      },
      tips: [
        "Структура презентации: hook → outline → key points с signposting → три takeaway. По 5 пунктов на слайд, раздаточные материалы — в конце.",
        "Описывая график, называйте оси, тренд, пик и цифры: The vertical axis shows..., there is a clear upward trend, sales peaked at..., is expected to grow by...",
        "На вопросе «не по теме» отвечайте коротко и предлагайте обсудить отдельно: That's a bit off-topic, but I'll answer briefly. Let's take it offline after the session."
      ]
    },
    {
      id: "m11",
      num: 11,
      title: "Месяц 11. Проекты, команда, координация",
      subtitle: "Планирование и этапы, совещание и протокол, конфликт и обратная связь, отчёт руководству",
      goal: "К концу месяца вы планируете этапы проекта, ведёте совещание и фиксируете договорённости в протоколе, даёте конструктивную обратную связь и докладываете руководству о статусе проекта языком цифр.",
      weeks: [
        {
          id: "m11w1",
          num: 1,
          title: "Неделя 1. Планирование и этапы",
          focus: "Придаточные времени (when, until, before, as soon as, once, by the time), 14 слов о планировании",
          plan: [
            { d: "Пн", t: "Словарь: этап, результат этапа, график, ресурсы", m: 20 },
            { d: "Вт", t: "Грамматика: придаточные времени и by / until / before", m: 20 },
            { d: "Ср", t: "Диалог 1 «Стартовое совещание: план проекта»", m: 20 },
            { d: "Чт", t: "Аудирование: план проекта", m: 15 },
            { d: "Пт", t: "Диалог 2 «Пересматриваем график» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "milestone", ipa: "/ˈmaɪlstəʊn/", ru: "этап, контрольная точка", ex: "The first milestone is the design approval.", exRu: "Первый этап — утверждение проекта.", tag: "планирование" },
            { en: "deliverable", ipa: "/dɪˈlɪvərəbl/", ru: "результат этапа", ex: "The key deliverable is the approved test report.", exRu: "Ключевой результат этапа — утверждённый протокол испытаний.", tag: "планирование" },
            { en: "timeline", ipa: "/ˈtaɪmlaɪn/", ru: "график, сроки", ex: "The project timeline has five stages.", exRu: "График проекта включает пять этапов.", tag: "планирование" },
            { en: "kick-off", ipa: "/ˈkɪk ɒf/", ru: "стартовое совещание, старт проекта", ex: "The kick-off meeting is on Monday.", exRu: "Стартовое совещание в понедельник.", tag: "планирование" },
            { en: "phase", ipa: "/feɪz/", ru: "фаза, этап", ex: "The design phase takes three weeks.", exRu: "Этап проектирования занимает три недели.", tag: "планирование" },
            { en: "dependency", ipa: "/dɪˈpendənsi/", ru: "зависимость между задачами", ex: "There is a dependency between delivery and installation.", exRu: "Есть зависимость между поставкой и установкой.", tag: "планирование" },
            { en: "resource", ipa: "/rɪˈzɔːs/", ru: "ресурс", ex: "We need more resources for the testing phase.", exRu: "Нам нужно больше ресурсов для этапа испытаний.", tag: "планирование" },
            { en: "allocate", ipa: "/ˈæləkeɪt/", ru: "выделять, распределять", ex: "Allocate two engineers to the installation.", exRu: "Выделите двух инженеров на установку.", tag: "планирование" },
            { en: "estimate", ipa: "/ˈestɪmeɪt/", ru: "оценка; оценивать", ex: "My estimate is four weeks for the design.", exRu: "По моей оценке, на проектирование нужно четыре недели.", tag: "планирование" },
            { en: "contingency", ipa: "/kənˈtɪndʒənsi/", ru: "запасной план, резерв на непредвиденное", ex: "We need a contingency plan in case of delays.", exRu: "Нам нужен запасной план на случай задержек.", tag: "планирование" },
            { en: "bottleneck", ipa: "/ˈbɒtlnek/", ru: "узкое место", ex: "Installation is the bottleneck of the project.", exRu: "Установка — узкое место проекта.", tag: "планирование" },
            { en: "progress", ipa: "/ˈprəʊɡres/", ru: "прогресс, продвижение", ex: "We are making good progress on the design.", exRu: "Мы хорошо продвигаемся по проектированию.", tag: "планирование" },
            { en: "sign off", ipa: "/ˌsaɪn ˈɒf/", ru: "утвердить, подписать (этап)", ex: "The client will sign off the design on Friday.", exRu: "Клиент утвердит проект в пятницу.", tag: "планирование" },
            { en: "scope creep", ipa: "/ˈskəʊp kriːp/", ru: "расползание объёма работ", ex: "Scope creep is the biggest risk in fixed-price projects.", exRu: "Расползание объёма работ — главный риск проектов с фиксированной ценой.", tag: "планирование" }
          ],
          grammar: [
            {
              title: "Придаточные времени: when, until, before, after, as soon as, once, by the time",
              text: "В придаточных времени будущее выражается через Present Simple — без will.\nWhen the design is approved, we will order the equipment.\nWe won't start the installation until the panels arrive.\nAs soon as the contract is signed, we will hold the kick-off meeting.\nBefore we begin the next phase, we will review the deliverables.\nOnce the tests are completed, the client will sign off the milestone.\nWhile the engineers are installing the panel, the client will prepare the training room.",
              table: {
                head: ["Союз", "Значение", "Пример"],
                rows: [
                  ["when", "когда", "When the design is approved, we will order the equipment."],
                  ["until", "до тех пор пока не", "We won't start until the panels arrive."],
                  ["as soon as / once", "как только", "Once the tests are completed, the client will sign off."],
                  ["before / while", "до / в то время как", "While the team is installing, the client will prepare the room."]
                ]
              },
              tip: "После этих союзов — Present Simple, даже если речь о будущем: When the design is approved (не will be approved), we will order..."
            },
            {
              title: "until, by, before, during — что выбрать",
              text: "until — до какого-то момента (действие длится или ждёт): We will wait until the panels arrive.\nby — не позднее какого-то момента: We will finish the first phase by Friday.\nbefore — раньше какого-то события: Before we begin the next phase, we will review the deliverables.\nduring — в течение, во время: During the installation the site will be closed.\n\nby the time + Present Simple, ... Future Perfect: By the time the equipment arrives, we will have prepared the site.",
              table: {
                head: ["Предлог / союз", "Значение", "Пример"],
                rows: [
                  ["until", "до (ждём, длится)", "We will wait until Monday."],
                  ["by", "не позднее", "We will finish the report by Monday."],
                  ["during + существительное", "во время", "During the installation the site will be closed."],
                  ["by the time + Present Simple", "к тому времени как", "By the time you arrive, we will have finished."]
                ]
              },
              tip: "by Friday — закончим к пятнице; until Friday — будем этим заниматься до пятницы."
            }
          ],
          dialogues: [
            {
              title: "Стартовое совещание: план проекта",
              scene: "Вы руководите стартовым совещанием по проекту модернизации щитовой завода.",
              lines: [
                { who: "A", en: "Good morning, everyone. Let's start the kick-off meeting. Our timeline has four phases.", ru: "Доброе утро всем. Начнём стартовое совещание. Наш график включает четыре этапа." },
                { who: "B", en: "What are the main milestones and deliverables?", ru: "Каковы основные этапы и их результаты?" },
                { who: "A", en: "The first milestone is the design approval. The deliverable is the approved scheme and equipment list.", ru: "Первый этап — утверждение проекта. Результат — утверждённая схема и перечень оборудования." },
                { who: "B", en: "How long will the design phase take?", ru: "Сколько займёт этап проектирования?" },
                { who: "A", en: "My estimate is three weeks. As soon as the design is approved, we will order the equipment.", ru: "По моей оценке, три недели. Как только проект утвердят, мы закажем оборудование." },
                { who: "B", en: "Is there any dependency we should know about?", ru: "Есть ли зависимости, о которых нам стоит знать?" },
                { who: "A", en: "Yes: we won't start the installation until the panels arrive. Installation is the bottleneck of the project, so we will allocate two extra engineers to that phase.", ru: "Да: мы не начнём установку, пока не прибудут щиты. Установка — узкое место проекта, поэтому мы выделим на этот этап двух дополнительных инженеров." },
                { who: "B", en: "And what if the panels arrive late?", ru: "А если щиты прибудут поздно?" },
                { who: "A", en: "We have a contingency plan: we will start with the cable trays and switchgear, which are already on site. Before we begin each phase, we will review the deliverables and check resources.", ru: "У нас есть запасной план: начнём с кабельных лотков и распределительных устройств, которые уже на объекте. Перед началом каждого этапа мы будем проверять результаты и ресурсы." },
                { who: "B", en: "Good. And when will the client sign off the whole project?", ru: "Хорошо. А когда клиент утвердит весь проект?" },
                { who: "A", en: "Once the tests are completed, the client will sign off the final milestone. I'll send the timeline today. Let's monitor scope creep closely — it is the biggest risk in fixed-price projects.", ru: "Как только испытания будут завершены, клиент утвердит финальный этап. График пришлю сегодня. Внимательно следим за расползанием объёма работ — это главный риск проектов с фиксированной ценой." }
              ],
              note: "Планирование: milestones, deliverables, timeline, kick-off, dependency, bottleneck, contingency, allocate, estimate, sign off, scope creep."
            },
            {
              title: "Пересматриваем график",
              scene: "Поставщик задерживает щиты. Вы и руководитель проекта решаете, как сохранить сроки.",
              lines: [
                { who: "A", en: "The supplier says the panels won't arrive until the 20th. How does that affect the timeline?", ru: "Поставщик говорит, что щиты прибудут только 20-го. Как это влияет на график?" },
                { who: "B", en: "We are two weeks behind schedule if we keep waiting. What can we do before the panels arrive?", ru: "Если мы просто будем ждать, мы отстанем на две недели. Что мы можем сделать до приезда щитов?" },
                { who: "A", en: "As soon as the cable trays are delivered, we can start laying the cables. That doesn't depend on the panels.", ru: "Как только придут кабельные лотки, мы можем начать прокладку кабеля. Это не зависит от щитов." },
                { who: "B", en: "Good. And when the panels arrive, we will work in two shifts until we catch up.", ru: "Хорошо. А когда прибудут щиты, мы будем работать в две смены, пока не наверстаем график." },
                { who: "A", en: "Will the client sign off the design this week?", ru: "Клиент утвердит проект на этой неделе?" },
                { who: "B", en: "Yes. Before we order anything else, we will confirm the equipment list with the client.", ru: "Да. Прежде чем заказывать что-то ещё, мы согласуем перечень оборудования с клиентом." },
                { who: "A", en: "And the commissioning date?", ru: "А дата ввода в эксплуатацию?" },
                { who: "B", en: "By the time the panels arrive, we will have finished all the preparation work. So we will still meet the commissioning date — if the supplier keeps the new promise.", ru: "К моменту приезда щитов мы закончим все подготовительные работы. Так что мы всё ещё успеем к дате ввода в эксплуатацию — если поставщик сдержит новое обещание." },
                { who: "A", en: "I'll call the supplier today and confirm the date in writing.", ru: "Я позвоню поставщику сегодня и подтвержу дату письменно." }
              ],
              note: "Придаточные времени: As soon as the trays are delivered..., when the panels arrive..., until we catch up, Before we order..., By the time the panels arrive, we will have finished..."
            }
          ],
          listening: [
            {
              id: "igor-m11-w1-l1",
              title: "План проекта",
              note: "Слушайте и запишите этапы проекта, узкое место и запасной план.",
              script: [
                { en: "The timeline has four phases: design, procurement, installation and commissioning.", ru: "График включает четыре этапа: проектирование, закупка, установка и ввод в эксплуатацию." },
                { en: "As soon as the design is approved, we will order the equipment.", ru: "Как только проект утвердят, мы закажем оборудование." },
                { en: "Installation is the bottleneck, so we will allocate two extra engineers to that phase.", ru: "Установка — узкое место, поэтому мы выделим на этот этап двух дополнительных инженеров." },
                { en: "We have a contingency plan in case of delays: we will start with the cable trays, which are already on site.", ru: "У нас есть запасной план на случай задержек: начнём с кабельных лотков, которые уже на объекте." }
              ],
              qs: [
                { q: "How many phases are there in the timeline?", options: ["Three", "Four", "Five"], a: 1, explain: "The timeline has four phases." },
                { q: "What is the bottleneck of the project?", options: ["Design", "Procurement", "Installation"], a: 2, explain: "Installation is the bottleneck." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "When the design ___ approved, we will order the equipment.", options: ["is", "will be", "was"], a: 0, tag: "Придаточные времени", explain: "После when — Present Simple: is." },
            { type: "gap", q: "We won't start the installation ___ the panels arrive. (до тех пор пока не)", a: "until", tag: "Придаточные времени", explain: "not ... until." },
            { type: "choice", q: "As soon as the contract ___ , we will hold the kick-off meeting.", options: ["is signed", "will be signed", "signed"], a: 0, tag: "Придаточные времени", explain: "После as soon as — Present Simple Passive: is signed." },
            { type: "gap", q: "Before we ___ (to begin) the next phase, we will review the deliverables. (Present Simple)", a: "begin", tag: "Придаточные времени", explain: "После before — Present Simple: begin." },
            { type: "choice", q: "The first ___ is the design approval.", options: ["milestone", "stone", "mile"], a: 0, tag: "Лексика", explain: "milestone — этап, контрольная точка." },
            { type: "gap", q: "We need a ___ plan in case of delays. (запасной, на непредвиденный случай)", a: "contingency", tag: "Лексика", explain: "contingency plan — запасной план." },
            { type: "translate", q: "К тому времени, как прибудет оборудование, мы подготовим площадку.", a: "By the time the equipment arrives, we will have prepared the site.", accept: ["by the time the equipment arrives we will have prepared the site", "by the time the equipment arrives, we will have prepared the site"], tag: "Перевод", explain: "by the time + Present Simple, Future Perfect." },
            { type: "choice", q: "Installation is the ___ of the project: everything depends on it.", options: ["bottleneck", "bottle", "neck"], a: 0, tag: "Лексика", explain: "bottleneck — узкое место." }
          ]
        },
        {
          id: "m11w2",
          num: 2,
          title: "Неделя 2. Совещание и протокол",
          focus: "Reported speech: глаголы передачи речи, 14 слов о совещании",
          plan: [
            { d: "Пн", t: "Словарь: участник, председатель, решение, единогласный", m: 20 },
            { d: "Вт", t: "Грамматика: косвенная речь с разными глаголами (advise, warn, promise, suggest...)", m: 20 },
            { d: "Ср", t: "Диалог 1 «Совещание по проекту»", m: 20 },
            { d: "Чт", t: "Аудирование: голосовое сообщение после совещания", m: 15 },
            { d: "Пт", t: "Диалог 2 «Читаем протокол совещания» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "attendee", ipa: "/əˌtenˈdiː/", ru: "участник (совещания)", ex: "All attendees received the agenda in advance.", exRu: "Все участники получили повестку заранее.", tag: "совещание" },
            { en: "chairperson", ipa: "/ˈtʃeəpɜːsn/", ru: "председательствующий", ex: "The chairperson opened the meeting at ten.", exRu: "Председательствующий открыл совещание в десять.", tag: "совещание" },
            { en: "agenda item", ipa: "/əˈdʒendə ˌaɪtəm/", ru: "пункт повестки", ex: "Let's move on to the next agenda item.", exRu: "Перейдём к следующему пункту повестки.", tag: "совещание" },
            { en: "decision", ipa: "/dɪˈsɪʒn/", ru: "решение", ex: "The decision was taken unanimously.", exRu: "Решение было принято единогласно.", tag: "совещание" },
            { en: "unanimous", ipa: "/juˈnænɪməs/", ru: "единогласный", ex: "The decision was unanimous.", exRu: "Решение было единогласным.", tag: "совещание" },
            { en: "vote", ipa: "/vəʊt/", ru: "голосовать; голосование", ex: "Let's vote on this option.", exRu: "Давайте проголосуем за этот вариант.", tag: "совещание" },
            { en: "raise", ipa: "/reɪz/", ru: "поднять (вопрос)", ex: "I'd like to raise an issue about the deadline.", exRu: "Я хотел бы поднять вопрос о сроке.", tag: "совещание" },
            { en: "issue", ipa: "/ˈɪʃuː/", ru: "вопрос, проблема", ex: "We discussed three issues at the meeting.", exRu: "На совещании мы обсудили три вопроса.", tag: "совещание" },
            { en: "come up with", ipa: "/ˌkʌm ˈʌp wɪð/", ru: "придумать, предложить", ex: "We came up with a solution together.", exRu: "Мы вместе придумали решение.", tag: "совещание" },
            { en: "agree on", ipa: "/əˈɡriː ɒn/", ru: "договориться о", ex: "We agreed on the new deadline.", exRu: "Мы договорились о новом сроке.", tag: "совещание" },
            { en: "disagree", ipa: "/ˌdɪsəˈɡriː/", ru: "не соглашаться", ex: "I'm afraid I disagree with this proposal.", exRu: "Боюсь, я не согласен с этим предложением.", tag: "совещание" },
            { en: "point out", ipa: "/ˌpɔɪnt ˈaʊt/", ru: "указать, отметить", ex: "She pointed out a risk in the schedule.", exRu: "Она указала на риск в графике.", tag: "совещание" },
            { en: "summarise", ipa: "/ˈsʌməraɪz/", ru: "подвести итог, резюмировать", ex: "Let me summarise the main decisions.", exRu: "Позвольте подвести итог основным решениям.", tag: "совещание" },
            { en: "wrap up", ipa: "/ˌræp ˈʌp/", ru: "завершить (совещание)", ex: "Let's wrap up the meeting in five minutes.", exRu: "Давайте завершим совещание через пять минут.", tag: "совещание" }
          ],
          grammar: [
            {
              title: "Косвенная речь: глаголы передачи речи",
              text: "said / told: He said (that) the panel had been delivered. / He told us (that) the installation would start on Monday.\nask + if / wh-: She asked if we had received the drawings.\nadvise + somebody + to: The engineer advised us to order the parts earlier.\nwarn + somebody + not to: He warned us not to start without a permit.\nremind + somebody + to: She reminded me to send the minutes.\npromise + to: The supplier promised to deliver on Friday.\nagree + to: We agreed to extend the deadline.\nrefuse + to: The contractor refused to change the price.\nsuggest + V-ing (или suggest that + sb + should + V): He suggested postponing the launch.",
              table: {
                head: ["Глагол", "Конструкция", "Пример"],
                rows: [
                  ["advise", "advise sb to do", "He advised us to test the panel first."],
                  ["warn", "warn sb not to do", "She warned us not to switch on the power."],
                  ["remind", "remind sb to do", "He reminded me to send the minutes."],
                  ["promise", "promise to do", "They promised to deliver on Friday."],
                  ["agree", "agree to do", "We agreed to extend the deadline."],
                  ["refuse", "refuse to do", "They refused to change the price."],
                  ["suggest", "suggest doing / suggest that ... should", "He suggested postponing the launch."]
                ]
              },
              tip: "После advise, warn, remind, promise, agree, refuse — to + глагол; после suggest — глагол с -ing или that + should."
            },
            {
              title: "Из прямой речи — в протокол совещания",
              text: "«The installation will start on Monday,» said the PM. → The project manager said (that) the installation would start on Monday.\n«Can you send the drawings?» she asked. → She asked if we could send the drawings.\n«Don't switch on the panel without testing,» he said. → He warned us not to switch on the panel without testing.\n«Let's meet on Friday,» she said. → She suggested meeting on Friday.\n«I'll check the readings,» he said. → He promised to check the readings.\n«You should order the parts earlier,» she said. → She advised us to order the parts earlier.",
              tip: "В протоколе прямую речь всегда переводите в косвенную: сказал → said that..., спросил → asked if..., предупредил → warned not to..., предложил → suggested -ing..."
            }
          ],
          dialogues: [
            {
              title: "Совещание по проекту",
              scene: "Вы ведёте совещание по проекту: пункты повестки, вопросы, решения.",
              lines: [
                { who: "A", en: "Good morning. Let's start. All attendees are here, so let's move on to the first agenda item: the installation delay.", ru: "Доброе утро. Начнём. Все участники на месте, поэтому перейдём к первому пункту повестки: задержка установки." },
                { who: "B", en: "I'd like to raise an issue: the switchgear will arrive two weeks late.", ru: "Я хотел бы поднять вопрос: распределительные устройства прибудут на две недели позже." },
                { who: "A", en: "Thank you. Who has any suggestions?", ru: "Спасибо. У кого есть предложения?" },
                { who: "C", en: "We could start with the cable trays, which are already on site, and work in two shifts later to catch up.", ru: "Мы могли бы начать с кабельных лотков, которые уже на объекте, а позже поработать в две смены, чтобы наверстать график." },
                { who: "B", en: "I'm afraid I disagree with the second part: two shifts will double our labour costs.", ru: "Боюсь, я не согласен со второй частью: две смены удвоят расходы на персонал." },
                { who: "C", en: "Let me point out that a two-week delay will cost us much more than overtime.", ru: "Позвольте заметить, что двухнедельная задержка обойдётся нам гораздо дороже сверхурочных." },
                { who: "A", en: "Both points are valid. Can we come up with a compromise? What if we work overtime only in the last week?", ru: "Обе точки зрения справедливы. Можем ли мы придумать компромисс? Что если мы будем работать сверхурочно только в последнюю неделю?" },
                { who: "B", en: "That works for me if the supplier confirms the new date in writing.", ru: "Меня это устроит, если поставщик подтвердит новую дату письменно." },
                { who: "A", en: "Then let's vote. All in favour? Good, the decision is unanimous. So we agree on the following: the cable trays start on Monday, and overtime is planned for the last week.", ru: "Тогда голосуем. Кто за? Хорошо, решение единогласное. Итак, договариваемся о следующем: лотки начинаем в понедельник, сверхурочные планируем на последнюю неделю." },
                { who: "A", en: "Let me summarise: the supplier confirms the date by Wednesday, and I circulate the minutes today. Let's wrap up the meeting. Thank you, everyone.", ru: "Подведу итог: поставщик подтверждает дату до среды, а я сегодня рассылаю протокол. Завершаем совещание. Спасибо всем." }
              ],
              note: "Лексика совещания: agenda item, raise an issue, disagree, point out, come up with, vote, unanimous, agree on, summarise, wrap up."
            },
            {
              title: "Читаем протокол совещания",
              scene: "Коллега не был на совещании. Вы пересказываете ему договорённости по протоколу.",
              lines: [
                { who: "A", en: "I missed the meeting yesterday. What did we decide?", ru: "Я пропустил вчерашнее совещание. Что мы решили?" },
                { who: "B", en: "The project manager said that the installation would start on Monday with the cable trays.", ru: "Руководитель проекта сказал, что установка начнётся в понедельник с кабельных лотков." },
                { who: "A", en: "And what about the switchgear delay?", ru: "А что с задержкой распределительных устройств?" },
                { who: "B", en: "The purchasing manager warned us not to plan any work that depends on the switchgear before the 20th.", ru: "Менеджер по закупкам предупредил нас не планировать работы, зависящие от распределительных устройств, раньше 20-го." },
                { who: "A", en: "Did anyone suggest working in two shifts?", ru: "Кто-нибудь предлагал работать в две смены?" },
                { who: "B", en: "Yes, the chief engineer suggested working overtime in the last week only. And the client's representative agreed to extend the testing window by three days.", ru: "Да, главный инженер предложил работать сверхурочно только в последнюю неделю. А представитель клиента согласился продлить окно испытаний на три дня." },
                { who: "A", en: "What are my tasks?", ru: "Какие задачи у меня?" },
                { who: "B", en: "The chairperson asked you to update the timeline by Wednesday. She also reminded us to send our progress reports every Friday.", ru: "Председательствующий попросил вас обновить график до среды. Она также напомнила нам присылать отчёты о прогрессе каждую пятницу." },
                { who: "A", en: "And did the supplier promise anything?", ru: "А поставщик что-нибудь обещал?" },
                { who: "B", en: "They promised to confirm the new delivery date in writing by Wednesday. And the contractor refused to change the price, so nobody raised that question again.", ru: "Они пообещали подтвердить новую дату поставки письменно до среды. А подрядчик отказался менять цену, поэтому этот вопрос больше никто не поднимал." }
              ],
              note: "Глаголы в протоколе: said, warned not to, suggested working, agreed to extend, asked to update, reminded to send, promised to confirm, refused to change."
            }
          ],
          listening: [
            {
              id: "igor-m11-w2-l1",
              title: "Голосовое сообщение после совещания",
              note: "Слушайте и запишите, что решили на совещании и какие задачи поставлены.",
              script: [
                { en: "The project manager said that the installation would start on Monday with the cable trays.", ru: "Руководитель проекта сказал, что установка начнётся в понедельник с кабельных лотков." },
                { en: "She warned us not to plan any work that depends on the switchgear before the 20th.", ru: "Она предупредила нас не планировать работы, зависящие от распределительных устройств, раньше 20-го." },
                { en: "The chief engineer suggested working overtime only in the last week.", ru: "Главный инженер предложил работать сверхурочно только в последнюю неделю." },
                { en: "The chairperson asked me to update the timeline by Wednesday and reminded everyone to send progress reports every Friday.", ru: "Председательствующий попросил меня обновить график до среды и напомнил всем присылать отчёты о прогрессе каждую пятницу." }
              ],
              qs: [
                { q: "What did the chief engineer suggest?", options: ["Working overtime only in the last week", "Hiring new contractors", "Changing the supplier"], a: 0, explain: "suggested working overtime only in the last week." },
                { q: "What must be updated by Wednesday?", options: ["The budget", "The timeline", "The purchase order"], a: 1, explain: "asked me to update the timeline by Wednesday." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The engineer advised us ___ the parts earlier.", options: ["to order", "order", "ordering"], a: 0, tag: "Косвенная речь", explain: "advise somebody to do something." },
            { type: "gap", q: "The supplier promised ___ (to deliver / delivering) on Friday.", a: "to deliver", tag: "Косвенная речь", explain: "promise to do." },
            { type: "choice", q: "The contractor refused ___ the price.", options: ["to change", "change", "changing"], a: 0, tag: "Косвенная речь", explain: "refuse to do." },
            { type: "gap", q: "He warned us ___ start without a permit. (not / to)", a: "not to", tag: "Косвенная речь", explain: "warn somebody not to do something." },
            { type: "choice", q: "She suggested ___ the launch until September.", options: ["postponing", "to postpone", "postpone"], a: 0, tag: "Косвенная речь", explain: "suggest + V-ing." },
            { type: "gap", q: "The chairperson asked if we ___ (to receive) the drawings. (Past Perfect)", a: "had received", tag: "Косвенная речь", explain: "have received → had received." },
            { type: "translate", q: "Он предложил перенести встречу на пятницу.", a: "He suggested postponing the meeting until Friday.", accept: ["he suggested postponing the meeting until friday", "he suggested postponing the meeting to friday", "he suggested that we should postpone the meeting until friday", "he suggested that we postpone the meeting until friday"], tag: "Перевод", explain: "suggest + V-ing." },
            { type: "choice", q: "Let me ___ the main decisions at the end of the meeting.", options: ["summarise", "summary", "summarised"], a: 0, tag: "Лексика", explain: "summarise — подвести итог." }
          ]
        },
        {
          id: "m11w3",
          num: 3,
          title: "Неделя 3. Конфликт и обратная связь",
          focus: "Softening language, конструктивная обратная связь, 14 слов о конфликтах и отзывах",
          plan: [
            { d: "Пн", t: "Словарь: конфликт, критика, конструктивный, компромисс", m: 20 },
            { d: "Вт", t: "Грамматика: смягчающие конструкции, формула обратной связи", m: 20 },
            { d: "Ср", t: "Диалог 1 «Разговор с подрядчиком: срыв срока»", m: 20 },
            { d: "Чт", t: "Аудирование: разговор с сотрудником", m: 15 },
            { d: "Пт", t: "Диалог 2 «Ошибка в схеме: обратная связь коллеге» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "conflict", ipa: "/ˈkɒnflɪkt/", ru: "конфликт, разногласие", ex: "We need to resolve the conflict between the two teams.", exRu: "Нам нужно уладить конфликт между двумя командами.", tag: "обратная связь" },
            { en: "misunderstand", ipa: "/ˌmɪsʌndəˈstænd/", ru: "неправильно понять", ex: "I think you misunderstood my point.", exRu: "Я думаю, вы неправильно поняли мою мысль.", tag: "обратная связь" },
            { en: "criticism", ipa: "/ˈkrɪtɪsɪzəm/", ru: "критика", ex: "Constructive criticism helps the team grow.", exRu: "Конструктивная критика помогает команде расти.", tag: "обратная связь" },
            { en: "constructive", ipa: "/kənˈstrʌktɪv/", ru: "конструктивный", ex: "I'd like to give you some constructive feedback.", exRu: "Я хотел бы дать вам конструктивную обратную связь.", tag: "обратная связь" },
            { en: "defensive", ipa: "/dɪˈfensɪv/", ru: "оборонительный, защитный", ex: "He became defensive when we discussed the mistake.", exRu: "Он стал защищаться, когда мы обсудили ошибку.", tag: "обратная связь" },
            { en: "perspective", ipa: "/pəˈspektɪv/", ru: "точка зрения, перспектива", ex: "Let's look at the problem from a different perspective.", exRu: "Давайте посмотрим на проблему с другой точки зрения.", tag: "обратная связь" },
            { en: "tension", ipa: "/ˈtenʃn/", ru: "напряжение", ex: "There is some tension between the design and production teams.", exRu: "Между командами проектировщиков и производства есть некоторое напряжение.", tag: "обратная связь" },
            { en: "mutual", ipa: "/ˈmjuːtʃuəl/", ru: "взаимный", ex: "We need to find a mutually acceptable solution.", exRu: "Нам нужно найти взаимоприемлемое решение.", tag: "обратная связь" },
            { en: "respect", ipa: "/rɪˈspekt/", ru: "уважение; уважать", ex: "Listen to your colleague and respect their opinion.", exRu: "Слушайте коллегу и уважайте его мнение.", tag: "обратная связь" },
            { en: "assume", ipa: "/əˈsjuːm/", ru: "предполагать", ex: "Don't assume you know the reason; ask.", exRu: "Не предполагайте, что знаете причину, — спросите.", tag: "обратная связь" },
            { en: "blunt", ipa: "/blʌnt/", ru: "резкий, прямой", ex: "He is very blunt when he gives feedback.", exRu: "Он очень резок, когда даёт обратную связь.", tag: "обратная связь" },
            { en: "delicate", ipa: "/ˈdelɪkət/", ru: "деликатный", ex: "This is a delicate topic for the team.", exRu: "Это деликатная тема для команды.", tag: "обратная связь" },
            { en: "praise", ipa: "/preɪz/", ru: "хвалить; похвала", ex: "Praise in public, criticise in private.", exRu: "Хвалите публично, критикуйте наедине.", tag: "обратная связь" },
            { en: "criticise", ipa: "/ˈkrɪtɪsaɪz/", ru: "критиковать", ex: "Criticise the work, not the person.", exRu: "Критикуйте работу, а не человека.", tag: "обратная связь" }
          ],
          grammar: [
            {
              title: "Softening language: как смягчить высказывание",
              text: "I'm afraid there is a problem with the deadline. (вместо There is a problem)\nIt seems that we may need two more days.\nWe have a slight issue with the cable delivery.\nI was wondering if you could help with the testing.\nCould you possibly check the drawings again?\nPerhaps we could meet halfway.\nWould you mind explaining your decision?\nI'd appreciate it if you could send the report today.\nThe result is not very accurate. / It's not quite ready yet.",
              table: {
                head: ["Прямо", "Смягчённо"],
                rows: [
                  ["This is wrong.", "I think there may be a small mistake here."],
                  ["You didn't send the report.", "I'm afraid we haven't received the report yet."],
                  ["Do it today.", "I'd appreciate it if you could do it today."],
                  ["The result is bad.", "The result is not very accurate yet."],
                  ["Explain your decision.", "Would you mind explaining your decision?"]
                ]
              },
              tip: "Смягчение — это не слабость: I'm afraid, it seems, a slight, perhaps, I was wondering звучат профессионально и снижают напряжение."
            },
            {
              title: "Конструктивная обратная связь: формула",
              text: "1. Факт (без обвинений): When the last batch was shipped, two cables were missing.\n2. Влияние: It caused a two-hour delay in installation.\n3. Предложение: Next time, could you double-check the packing list before dispatch?\n4. Поддержка: I know the schedule was tight, and I appreciate your effort.\n\nПолезные фразы: I noticed that... / It seems to me that... / What happened? / How can we avoid it next time? / Praise in public, criticise in private.",
              tip: "Говорите о факте и его последствиях, а не о человеке. Вместо «You are careless» — «When the cables were missing, the installation was delayed»."
            }
          ],
          dialogues: [
            {
              title: "Разговор с подрядчиком: срыв срока",
              scene: "Подрядчик задержал монтаж на два дня. Вы обсуждаете это, не обостряя конфликт.",
              lines: [
                { who: "A", en: "Sergey, I'd like to talk about the installation dates. When the panel arrived on Monday, the team was not on site yet.", ru: "Сергей, я хотел бы обсудить даты монтажа. Когда щит пришёл в понедельник, команды на объекте ещё не было." },
                { who: "B", en: "I know. I think you misunderstood our schedule: we planned to start on Wednesday.", ru: "Я знаю. Думаю, вы неправильно поняли наш график: мы планировали начать в среду." },
                { who: "A", en: "I'm afraid the contract says Monday. The two-day delay caused a problem for our commissioning date. How can we avoid it next time?", ru: "Боюсь, в договоре указан понедельник. Двухдневная задержка создала проблему с датой ввода в эксплуатацию. Как нам избежать этого в следующий раз?" },
                { who: "B", en: "The problem is that our team was finishing another site. It's a delicate situation for us.", ru: "Проблема в том, что наша команда заканчивала другой объект. Для нас это деликатная ситуация." },
                { who: "A", en: "I understand. Could you possibly confirm the start date two days in advance next time? That would help us a lot.", ru: "Понимаю. Не могли бы вы в следующий раз подтверждать дату начала за два дня? Это очень помогло бы нам." },
                { who: "B", en: "That's a fair point. We can do that. And what about the penalty?", ru: "Справедливое замечание. Мы можем так делать. А что со штрафом?" },
                { who: "A", en: "I'd rather find a mutual solution than apply a penalty. What if we don't charge the penalty, and you allocate one extra engineer to finish the testing by Friday?", ru: "Я предпочёл бы найти взаимное решение, чем применять штраф. Что если мы не начисляем неустойку, а вы выделяете дополнительного инженера, чтобы закончить испытания к пятнице?" },
                { who: "B", en: "That works for us. Thank you for your understanding.", ru: "Нам это подходит. Спасибо за понимание." },
                { who: "A", en: "Let's agree on Friday, then. I appreciate your flexibility, and I'm sure this conflict will only make our cooperation stronger.", ru: "Тогда договариваемся на пятницу. Я ценю вашу гибкость и уверен, что этот конфликт только укрепит наше сотрудничество." }
              ],
              note: "Смягчение: I'm afraid..., I think you misunderstood..., Could you possibly...?, I'd rather..., What if...? — и ни одного обвинения."
            },
            {
              title: "Ошибка в схеме: обратная связь коллеге",
              scene: "Молодой инженер допустил ошибку в схеме подключения. Вы даёте ему обратную связь.",
              lines: [
                { who: "A", en: "Anton, do you have five minutes? I'd like to give you some feedback on the wiring diagram.", ru: "Антон, у тебя есть пять минут? Я хотел бы дать обратную связь по схеме подключения." },
                { who: "B", en: "Yes, of course. Did I do something wrong?", ru: "Да, конечно. Я что-то сделал не так?" },
                { who: "A", en: "When the diagram was sent to the client, the phase sequence was mixed up on the second line. It caused a delay because the client asked us to revise it.", ru: "Когда схему отправили клиенту, на второй линии была перепутана последовательность фаз. Это вызвало задержку, потому что клиент попросил её переделать." },
                { who: "B", en: "Oh no, I'm sorry. I was in a hurry, and I didn't check it twice.", ru: "О нет, извините. Я торопился и не проверил её дважды." },
                { who: "A", en: "I understand, the schedule was tight. Next time, could you ask a colleague to review the diagram before sending it? A second pair of eyes usually helps.", ru: "Понимаю, график был плотный. В следующий раз ты мог бы попросить коллегу проверить схему перед отправкой? Второй взгляд обычно помогает." },
                { who: "B", en: "Yes, I'll do that. I feel bad about the delay.", ru: "Да, я так и сделаю. Мне неприятно из-за задержки." },
                { who: "A", en: "Don't be too hard on yourself. Your diagrams are usually very accurate, and the client liked the last project a lot. Let's look at the problem from a different perspective: now we have a review step in our process, and that will prevent similar mistakes.", ru: "Не будь к себе слишком строг. Твои схемы обычно очень точные, и клиенту очень понравился прошлый проект. Давайте посмотрим на проблему с другой стороны: теперь у нас в процессе есть этап проверки, и это предотвратит похожие ошибки." },
                { who: "B", en: "Thank you for the constructive feedback. I'll correct the diagram today.", ru: "Спасибо за конструктивную обратную связь. Я исправлю схему сегодня." },
                { who: "A", en: "Great. And thank you for reacting calmly — that's what respect in a team looks like.", ru: "Отлично. И спасибо, что спокойно отреагировал — именно так и выглядит уважение в команде." }
              ],
              note: "Формула обратной связи: факт (When the diagram was sent...) → влияние (It caused a delay...) → предложение (Next time, could you...?) → поддержка (Your diagrams are usually very accurate)."
            }
          ],
          listening: [
            {
              id: "igor-m11-w3-l1",
              title: "Разговор с сотрудником",
              note: "Слушайте и запишите, какую обратную связь получил сотрудник и что он пообещал сделать.",
              script: [
                { en: "I'd like to give you some feedback on the last batch. When it was shipped, two cables were missing.", ru: "Я хотел бы дать вам обратную связь по последней партии. Когда её отгружали, не хватало двух кабелей." },
                { en: "It caused a two-hour delay in installation, so next time, could you double-check the packing list before dispatch?", ru: "Это вызвало задержку установки на два часа, поэтому в следующий раз не могли бы вы перепроверять упаковочный лист перед отправкой?" },
                { en: "I know the schedule was tight, and I appreciate your effort.", ru: "Я знаю, что график был плотный, и ценю ваши усилия." },
                { en: "Thank you for the constructive feedback. I'll ask a colleague to review the packing list with me next time.", ru: "Спасибо за конструктивную обратную связь. В следующий раз я попрошу коллегу проверить упаковочный лист вместе со мной." }
              ],
              qs: [
                { q: "What was the problem with the last batch?", options: ["Two cables were missing", "The panel was damaged", "The invoice was wrong"], a: 0, explain: "When it was shipped, two cables were missing." },
                { q: "What did the employee promise to do?", options: ["To complain to the manager", "To ask a colleague to review the packing list", "To work overtime"], a: 1, explain: "I'll ask a colleague to review the packing list with me next time." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "___ afraid there is a slight problem with the deadline.", options: ["I'm", "I", "Me"], a: 0, tag: "Смягчение", explain: "I'm afraid — вежливое начало неприятной новости." },
            { type: "gap", q: "I was ___ if you could help with the testing. (вежливая просьба: wondering)", a: "wondering", tag: "Смягчение", explain: "I was wondering if you could... — не могли бы вы..." },
            { type: "choice", q: "This report is not very ___ — we need more data.", options: ["accurate", "accuracy", "accurately"], a: 0, tag: "Смягчение", explain: "not very accurate — не очень точный." },
            { type: "gap", q: "It's not ___ ready yet. (совсем, вполне)", a: "quite", tag: "Смягчение", explain: "not quite ready yet — ещё не совсем готово." },
            { type: "choice", q: "___ you mind explaining your decision?", options: ["Would", "Are", "Did"], a: 0, tag: "Смягчение", explain: "Would you mind + V-ing?" },
            { type: "gap", q: "I'd ___ it if you could send the report today. (был бы признателен)", a: "appreciate", tag: "Смягчение", explain: "I'd appreciate it if you could..." },
            { type: "translate", q: "Я думаю, здесь может быть небольшая ошибка.", a: "I think there may be a small mistake here.", accept: ["i think there may be a small mistake here", "i think there might be a small mistake here", "i think there's a small mistake here"], tag: "Перевод", explain: "there may be — возможно, есть." },
            { type: "choice", q: "Try to see the problem from a different ___ .", options: ["perspective", "perception", "percent"], a: 0, tag: "Лексика", explain: "from a different perspective — с другой точки зрения." }
          ]
        },
        {
          id: "m11w4",
          num: 4,
          title: "Неделя 4. Отчёт руководству",
          focus: "Passive + data, язык цифр, экзамен месяца",
          plan: [
            { d: "Пн", t: "Словарь: резюме для руководства, отклонение, фактические и плановые показатели", m: 20 },
            { d: "Вт", t: "Грамматика: пассив в отчётах, язык цифр и данных", m: 20 },
            { d: "Ср", t: "Диалог 1 «Отчёт руководству о статусе проекта»", m: 20 },
            { d: "Чт", t: "Аудирование: отчёт о статусе проекта", m: 15 },
            { d: "Пт", t: "Диалог 2 «Вопросы директора» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов месяца", m: 15 },
            { d: "Вс", t: "Экзамен месяца 11", m: 30 }
          ],
          vocab: [
            { en: "executive summary", ipa: "/ɪɡˌzekjətɪv ˈsʌməri/", ru: "резюме для руководства", ex: "The executive summary is one page long.", exRu: "Резюме для руководства занимает одну страницу.", tag: "отчёт" },
            { en: "key findings", ipa: "/ˌkiː ˈfaɪndɪŋz/", ru: "ключевые выводы", ex: "The key findings are presented on slide two.", exRu: "Ключевые выводы представлены на втором слайде.", tag: "отчёт" },
            { en: "figures", ipa: "/ˈfɪɡəz/", ru: "цифры, данные", ex: "According to the latest figures, the project is on track.", exRu: "Согласно последним данным, проект идёт по плану.", tag: "отчёт" },
            { en: "variance", ipa: "/ˈveəriəns/", ru: "отклонение от плана", ex: "The variance between the plan and the actual cost is three percent.", exRu: "Отклонение фактических затрат от плана — три процента.", tag: "отчёт" },
            { en: "actual", ipa: "/ˈæktʃuəl/", ru: "фактический", ex: "Actual costs were five percent lower than planned.", exRu: "Фактические затраты оказались на пять процентов ниже плановых.", tag: "отчёт" },
            { en: "planned", ipa: "/plænd/", ru: "плановый", ex: "The planned budget was two hundred thousand euros.", exRu: "Плановый бюджет составлял двести тысяч евро.", tag: "отчёт" },
            { en: "on track", ipa: "/ɒn ˈtræk/", ru: "в соответствии с планом, на верном пути", ex: "The project is on track to finish in June.", exRu: "Проект идёт по плану и завершится в июне.", tag: "отчёт" },
            { en: "at risk", ipa: "/ət ˈrɪsk/", ru: "под угрозой", ex: "The testing phase is at risk because of the delay.", exRu: "Этап испытаний под угрозой из-за задержки.", tag: "отчёт" },
            { en: "KPI", ipa: "/ˌkeɪ piː ˈaɪ/", ru: "ключевой показатель эффективности", ex: "Our main KPI is on-time delivery.", exRu: "Наш главный KPI — доставка в срок.", tag: "отчёт" },
            { en: "ROI", ipa: "/ˌɑːr əʊ ˈaɪ/", ru: "рентабельность инвестиций", ex: "The ROI of the upgrade is about thirty percent.", exRu: "Рентабельность инвестиций в модернизацию — около тридцати процентов.", tag: "отчёт" },
            { en: "cost overrun", ipa: "/ˈkɒst ˌəʊvərʌn/", ru: "перерасход бюджета", ex: "There was a five percent cost overrun in the first phase.", exRu: "На первом этапе был перерасход бюджета на пять процентов.", tag: "отчёт" },
            { en: "highlight", ipa: "/ˈhaɪlaɪt/", ru: "выделить, подчеркнуть", ex: "The report highlights three main risks.", exRu: "Отчёт выделяет три основных риска.", tag: "отчёт" },
            { en: "completion", ipa: "/kəmˈpliːʃn/", ru: "завершение", ex: "The completion of the project is planned for July.", exRu: "Завершение проекта запланировано на июль.", tag: "отчёт" },
            { en: "approval", ipa: "/əˈpruːvl/", ru: "утверждение, согласование", ex: "The design is waiting for the client's approval.", exRu: "Проект ожидает утверждения клиентом.", tag: "отчёт" }
          ],
          grammar: [
            {
              title: "Passive + data в отчётах руководству",
              text: "The project was completed two weeks ahead of schedule.\nThe first phase has been finished within budget.\nThe tests are being carried out by an independent laboratory.\nThe new deadline will be confirmed by Friday.\nCosts have been reduced by twelve percent.\nThe delay was caused by the late delivery of the switchgear.\nThe project is expected to be completed in July.",
              table: {
                head: ["Время / форма", "Пассив", "Пример"],
                rows: [
                  ["Past Simple", "was / were + V3", "The first phase was completed ahead of schedule."],
                  ["Present Perfect", "has / have been + V3", "Costs have been reduced by twelve percent."],
                  ["Present Continuous", "is / are being + V3", "The tests are being carried out now."],
                  ["Future Simple", "will be + V3", "The deadline will be confirmed on Friday."],
                  ["is expected to be + V3", "официальный прогноз", "The project is expected to be completed in July."]
                ]
              },
              tip: "В отчёте руководству пассив убирает исполнителя и оставляет факт: Costs have been reduced by 12% — звучит объективно."
            },
            {
              title: "Язык цифр и данных",
              text: "According to the figures, the project is on track.\nThe data shows that costs have decreased by twelve percent.\nActual costs were five percent lower than planned.\nThe variance between the plan and the actual cost is three percent.\nRevenue increased from 80 to 100 thousand euros, that is, by 25 percent.\nThe project is expected to be completed in July. / It is expected that the project will be completed in July.",
              table: {
                head: ["Выражение", "Значение", "Пример"],
                rows: [
                  ["by + %", "на сколько", "Costs have been reduced by 12%."],
                  ["from ... to ...", "от и до", "Revenue grew from 80 to 100 thousand."],
                  ["compared with", "по сравнению с", "Costs are 5% lower compared with last quarter."],
                  ["actual vs planned", "факт и план", "Actual costs were 5% lower than planned."]
                ]
              },
              tip: "Каждое утверждение в отчёте подкрепляйте цифрой: не «the project is doing well», а «the project is on track: 80% of tasks have been completed»."
            }
          ],
          dialogues: [
            {
              title: "Отчёт руководству о статусе проекта",
              scene: "Вы представляете директору ежемесячный отчёт о статусе проекта модернизации.",
              lines: [
                { who: "A", en: "Please give us the executive summary of the project status.", ru: "Пожалуйста, дайте краткое резюме статуса проекта." },
                { who: "B", en: "Overall, the project is on track. The first phase has been finished within budget, and the second phase is being completed now.", ru: "В целом проект идёт по плану. Первый этап завершён в рамках бюджета, второй этап сейчас завершается." },
                { who: "A", en: "What do the figures show?", ru: "Что показывают цифры?" },
                { who: "B", en: "According to the figures, eighty percent of the design work has been completed. Actual costs are three percent lower than planned, so the variance is within our limits.", ru: "Согласно цифрам, восемьдесят процентов проектных работ выполнено. Фактические затраты на три процента ниже плановых, так что отклонение в пределах нормы." },
                { who: "A", en: "Excellent. Are there any risks?", ru: "Отлично. Есть ли риски?" },
                { who: "B", en: "Yes. The testing phase is at risk because the switchgear will be delivered two weeks late. It was caused by a delay at the supplier's factory.", ru: "Да. Этап испытаний под угрозой, потому что распределительные устройства будут поставлены на две недели позже. Это вызвано задержкой на заводе поставщика." },
                { who: "A", en: "What is the impact on the budget?", ru: "Каково влияние на бюджет?" },
                { who: "B", en: "There is a possible cost overrun of four percent, but it is expected to be covered by overtime savings. Our ROI is still about thirty percent.", ru: "Возможен перерасход бюджета на четыре процента, но ожидается, что он будет покрыт за счёт экономии на сверхурочных. Наш ROI по-прежнему около тридцати процентов." },
                { who: "A", en: "What are the next steps?", ru: "Каковы следующие шаги?" },
                { who: "B", en: "The report highlights three main risks and three mitigation actions. The new deadline will be confirmed by Friday, and the client's approval is expected next week. The completion of the project is still planned for July.", ru: "Отчёт выделяет три основных риска и три меры по их снижению. Новый срок будет подтверждён до пятницы, а утверждение клиентом ожидается на следующей неделе. Завершение проекта по-прежнему запланировано на июль." }
              ],
              note: "Пассив + данные: has been finished, are being completed, was caused by, is expected to be covered, will be confirmed, is expected."
            },
            {
              title: "Вопросы директора",
              scene: "Директор задаёт уточняющие вопросы по отчёту.",
              lines: [
                { who: "A", en: "Has the design been approved by the client yet?", ru: "Проект уже утверждён клиентом?" },
                { who: "B", en: "Not yet. The design was sent on Monday, and it is being reviewed by the client's technical team at the moment.", ru: "Ещё нет. Проект был отправлен в понедельник, и сейчас его рассматривает техническая команда клиента." },
                { who: "A", en: "What about the KPI? Have we met our main KPI this quarter?", ru: "А что с KPI? Мы выполнили наш главный KPI в этом квартале?" },
                { who: "B", en: "Yes. On-time delivery has been improved to ninety-six percent. That is four percent above the target.", ru: "Да. Доставка в срок улучшена до девяноста шести процентов. Это на четыре процента выше плана." },
                { who: "A", en: "And why was the cost overrun not prevented?", ru: "А почему не удалось предотвратить перерасход?" },
                { who: "B", en: "The overrun was caused by the supplier's delay, not by our team. The variance has been analysed, and a contingency plan has already been prepared.", ru: "Перерасход вызван задержкой поставщика, а не нашей командой. Отклонение проанализировано, и запасной план уже подготовлен." },
                { who: "A", en: "When will the report be finalised?", ru: "Когда отчёт будет окончательно готов?" },
                { who: "B", en: "The final version will be submitted by Thursday. The key findings have been summarised on one page, and all the figures have been checked by the finance department.", ru: "Финальная версия будет предоставлена до четверга. Ключевые выводы изложены на одной странице, а все цифры проверены финансовым отделом." }
              ],
              note: "Вопросы в пассиве: Has the design been approved...? Was the overrun prevented? When will the report be finalised?"
            }
          ],
          listening: [
            {
              id: "igor-m11-w4-l1",
              title: "Отчёт о статусе проекта",
              note: "Слушайте и запишите, какой этап под угрозой и каковы цифры по затратам.",
              script: [
                { en: "The first phase has been finished within budget, and eighty percent of the design work has been completed.", ru: "Первый этап завершён в рамках бюджета, и восемьдесят процентов проектных работ выполнено." },
                { en: "Actual costs are three percent lower than planned, so the variance is within our limits.", ru: "Фактические затраты на три процента ниже плановых, так что отклонение в пределах нормы." },
                { en: "The testing phase is at risk because the switchgear will be delivered two weeks late.", ru: "Этап испытаний под угрозой, потому что распределительные устройства будут поставлены на две недели позже." },
                { en: "The new deadline will be confirmed by Friday, and the project is expected to be completed in July.", ru: "Новый срок будет подтверждён до пятницы, и ожидается, что проект будет завершён в июле." }
              ],
              qs: [
                { q: "Which phase is at risk?", options: ["The design phase", "The testing phase", "The procurement phase"], a: 1, explain: "The testing phase is at risk." },
                { q: "How do actual costs compare with the plan?", options: ["They are 3% lower", "They are 3% higher", "They are 13% higher"], a: 0, explain: "Actual costs are three percent lower than planned." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "The first phase ___ finished within budget.", options: ["has been", "have been", "was been"], a: 0, tag: "Пассив", explain: "The first phase → has been finished." },
            { type: "gap", q: "The tests ___ (to carry out) by an independent laboratory at the moment. (Present Continuous Passive)", a: "are being carried out", tag: "Пассив", explain: "are being carried out — проводятся сейчас." },
            { type: "choice", q: "The delay ___ caused by the late delivery of the switchgear.", options: ["was", "were", "is"], a: 0, tag: "Пассив", explain: "The delay was caused by..." },
            { type: "gap", q: "Costs have been reduced ___ twelve percent. (на)", a: "by", tag: "Цифры", explain: "reduce by twelve percent — сократить на двенадцать процентов." },
            { type: "choice", q: "The project is ___ track to finish in June.", options: ["on", "in", "at"], a: 0, tag: "Лексика", explain: "on track — по плану." },
            { type: "gap", q: "The testing phase is ___ risk because of the delay. (под)", a: "at", tag: "Лексика", explain: "at risk — под угрозой." },
            { type: "translate", q: "Ожидается, что проект будет завершён в июле.", a: "The project is expected to be completed in July.", accept: ["the project is expected to be completed in july", "it is expected that the project will be completed in july"], tag: "Перевод", explain: "is expected to be completed." },
            { type: "choice", q: "The report ___ three main risks.", options: ["highlights", "high", "highlight"], a: 0, tag: "Лексика", explain: "highlight — выделять, подчёркивать." }
          ]
        }
      ],
      exam: {
        title: "Экзамен месяца 11",
        note: "15 заданий, 25 минут. Проходной балл — 70%. Ошибки автоматически попадут в «Повторение».",
        items: [
          { type: "choice", q: "When the design ___ approved, we will order the equipment.", options: ["is", "will be", "was"], a: 0, tag: "Придаточные времени", explain: "После when — Present Simple." },
          { type: "gap", q: "We won't start the installation ___ the panels arrive. (до тех пор пока не)", a: "until", tag: "Придаточные времени", explain: "not ... until." },
          { type: "gap", q: "Before we ___ (to begin) the next phase, we will review the deliverables. (Present Simple)", a: "begin", tag: "Придаточные времени", explain: "После before — Present Simple." },
          { type: "choice", q: "The first ___ is the design approval.", options: ["milestone", "stone", "mile"], a: 0, tag: "Лексика", explain: "milestone." },
          { type: "gap", q: "We need a ___ plan in case of delays. (запасной)", a: "contingency", tag: "Лексика", explain: "contingency plan." },
          { type: "choice", q: "The engineer advised us ___ the parts earlier.", options: ["to order", "order", "ordering"], a: 0, tag: "Косвенная речь", explain: "advise sb to do." },
          { type: "choice", q: "She suggested ___ the launch until September.", options: ["postponing", "to postpone", "postpone"], a: 0, tag: "Косвенная речь", explain: "suggest + V-ing." },
          { type: "gap", q: "He warned us ___ start without a permit. (not / to)", a: "not to", tag: "Косвенная речь", explain: "warn sb not to do." },
          { type: "choice", q: "The contractor refused ___ the price.", options: ["to change", "change", "changing"], a: 0, tag: "Косвенная речь", explain: "refuse to do." },
          { type: "choice", q: "___ afraid there is a slight problem with the deadline.", options: ["I'm", "I", "Me"], a: 0, tag: "Смягчение", explain: "I'm afraid..." },
          { type: "gap", q: "I was ___ if you could help with the testing. (вежливая просьба)", a: "wondering", tag: "Смягчение", explain: "I was wondering if you could..." },
          { type: "choice", q: "The first phase ___ finished within budget.", options: ["has been", "have been", "was been"], a: 0, tag: "Пассив", explain: "has been finished." },
          { type: "gap", q: "The tests ___ (to carry out) by an independent laboratory at the moment. (Present Continuous Passive)", a: "are being carried out", tag: "Пассив", explain: "are being carried out." },
          { type: "choice", q: "The project is ___ track to finish in June.", options: ["on", "in", "at"], a: 0, tag: "Лексика", explain: "on track." },
          { type: "translate", q: "Ожидается, что проект будет завершён в июле.", a: "The project is expected to be completed in July.", accept: ["the project is expected to be completed in july", "it is expected that the project will be completed in july"], tag: "Перевод", explain: "is expected to be completed." }
        ]
      },
      tips: [
        "Планируя этапы, помните: after when / until / before / as soon as / once — Present Simple, а by Friday и until Friday — разные вещи.",
        "После совещания переводите прямую речь в протокол косвенной: said that..., asked if..., warned not to..., suggested -ing.",
        "Обратную связь давайте по формуле: факт → влияние → предложение → поддержка, а неприятные новости начинайте с I'm afraid..."
      ]
    },
    {
      id: "m12",
      num: 12,
      title: "Месяц 12. Год: симуляция собеседования и переговоров",
      subtitle: "Полная симуляция собеседования, переговоры с клиентом, презентация портфолио, финальный экзамен года",
      goal: "К концу месяца вы проходите полное собеседование и переговоры с клиентом, уверенно презентуете портфолио и подтверждаете на финальном экзамене, что готовы применять английский в работе каждый день.",
      weeks: [
        {
          id: "m12w1",
          num: 1,
          title: "Неделя 1. Полная симуляция собеседования",
          focus: "Повторение: Present Perfect / Past Simple / Present Perfect Continuous, STAR, вопросы работодателю; 14 слов о собеседовании",
          plan: [
            { d: "Пн", t: "Словарь: комиссия, интервьюер, компетенции, первое впечатление", m: 20 },
            { d: "Вт", t: "Повторение: времена в рассказе о себе, STAR, типичные вопросы", m: 25 },
            { d: "Ср", t: "Диалог 1 «Собеседование с комиссией» + роль", m: 30 },
            { d: "Чт", t: "Аудирование: фрагмент собеседования", m: 15 },
            { d: "Пт", t: "Диалог 2 «Разбор собеседования» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "panel interview", ipa: "/ˈpænl ˌɪntəvjuː/", ru: "собеседование с комиссией", ex: "The panel interview will last about an hour.", exRu: "Собеседование с комиссией продлится около часа.", tag: "собеседование" },
            { en: "assessor", ipa: "/əˈsesə/", ru: "интервьюер, оценивающий", ex: "Each assessor scores your answers separately.", exRu: "Каждый интервьюер оценивает ваши ответы отдельно.", tag: "собеседование" },
            { en: "competency-based question", ipa: "/kəmˈpetənsi beɪst ˌkwestʃən/", ru: "вопрос о компетенциях", ex: "Competency-based questions start with «Tell me about a time when...».", exRu: "Вопросы о компетенциях начинаются с «Расскажите о случае, когда...».", tag: "собеседование" },
            { en: "first impression", ipa: "/ˌfɜːst ɪmˈpreʃn/", ru: "первое впечатление", ex: "A firm handshake makes a good first impression.", exRu: "Уверенное рукопожатие производит хорошее первое впечатление.", tag: "собеседование" },
            { en: "small talk", ipa: "/ˈsmɔːl tɔːk/", ru: "светская беседа, small talk", ex: "The interview often starts with a few minutes of small talk.", exRu: "Собеседование часто начинается с пары минут светской беседы.", tag: "собеседование" },
            { en: "strengths and weaknesses", ipa: "/ˌstreŋθs ən ˈwiːknəsɪz/", ru: "сильные и слабые стороны", ex: "Be ready to discuss your strengths and weaknesses.", exRu: "Будьте готовы обсудить свои сильные и слабые стороны.", tag: "собеседование" },
            { en: "career goal", ipa: "/kəˈrɪə ɡəʊl/", ru: "карьерная цель", ex: "My career goal is to lead an engineering team.", exRu: "Моя карьерная цель — руководить инженерной командой.", tag: "собеседование" },
            { en: "handshake", ipa: "/ˈhændʃeɪk/", ru: "рукопожатие", ex: "A firm handshake shows confidence.", exRu: "Уверенное рукопожатие показывает уверенность в себе.", tag: "собеседование" },
            { en: "eye contact", ipa: "/ˈaɪ ˌkɒntækt/", ru: "зрительный контакт", ex: "Keep eye contact with the person who asks the question.", exRu: "Поддерживайте зрительный контакт с тем, кто задаёт вопрос.", tag: "собеседование" },
            { en: "follow-up email", ipa: "/ˈfɒləʊ ʌp ˌiːmeɪl/", ru: "письмо после собеседования", ex: "Send a short follow-up email within 24 hours.", exRu: "Отправьте короткое письмо с благодарностью в течение 24 часов.", tag: "собеседование" },
            { en: "candidate", ipa: "/ˈkændɪdət/", ru: "кандидат", ex: "The best candidate is not always the one with the longest resume.", exRu: "Лучший кандидат — не всегда тот, у кого длиннее резюме.", tag: "собеседование" },
            { en: "job description", ipa: "/ˈdʒɒb dɪˌskrɪpʃn/", ru: "описание вакансии", ex: "Match your answers to the job description.", exRu: "Соотносите свои ответы с описанием вакансии.", tag: "собеседование" },
            { en: "mock interview", ipa: "/ˌmɒk ˈɪntəvjuː/", ru: "пробное собеседование", ex: "Practise with a mock interview before the real one.", exRu: "Потренируйтесь на пробном собеседовании перед настоящим.", tag: "собеседование" },
            { en: "body language", ipa: "/ˈbɒdi ˌlæŋɡwɪdʒ/", ru: "язык тела", ex: "Positive body language matters as much as your words.", exRu: "Позитивный язык тела значит не меньше, чем ваши слова.", tag: "собеседование" }
          ],
          grammar: [
            {
              title: "Повторение: Present Perfect, Past Simple и Present Perfect Continuous",
              text: "Опыт к настоящему моменту → Present Perfect: I have worked in this field for ten years.\nЗаконченный период в прошлом → Past Simple: I worked as a technician from 2015 to 2019.\nПроцесс, который длится → Present Perfect Continuous: I have been working on a similar project since March.\n\nТипичные ошибки:\nI have seen him yesterday. → I saw him yesterday.\nI am working here for five years. → I have been working here for five years.\nI have been knowing him for years. → I have known him for years.",
              table: {
                head: ["Время", "Когда", "Пример для собеседования"],
                rows: [
                  ["Present Perfect", "опыт, результат к сейчас", "I have managed teams of up to ten people."],
                  ["Past Simple", "законченный период, детали", "I led a warehouse upgrade in 2024."],
                  ["Present Perfect Continuous", "длительный процесс", "I have been working with high-voltage equipment for eight years."]
                ]
              },
              tip: "В резюме и рассказе о себе держите одну линию: опыт (Present Perfect) → конкретный пример (Past Simple) → что делаете сейчас (Present Simple / Present Perfect Continuous)."
            },
            {
              title: "Повторение: ответы на типичные вопросы собеседования",
              text: "Tell me about yourself. → 90 секунд: сейчас → опыт → достижение с цифрой → зачем я здесь.\nTell me about a time when you solved a difficult problem. → STAR: Situation → Task → Action → Result.\nWhat is your biggest weakness? → I used to..., but I have learned to...\nWhy are you leaving your current job? → I'm looking for a role with more responsibility.\nWhere do you see yourself in five years? → In five years, I would like to...\nDo you have any questions for us? → 3 вопроса: обязанности, руководитель, следующие шаги.",
              table: {
                head: ["Вопрос", "Каркас ответа"],
                rows: [
                  ["What is your biggest weakness?", "I tend to..., so I now... (слабoсть + что с ней делаю)"],
                  ["Why are you leaving?", "I'm looking for... (без критики текущего работодателя)"],
                  ["Where do you see yourself in five years?", "In five years, I would like to..."],
                  ["Do you have any questions?", "What are the main duties? Who will I report to? What are the next steps?"]
                ]
              },
              tip: "На собеседовании с комиссией отвечайте сначала тому, кто задал вопрос, и коротко поддерживайте зрительный контакт с остальными."
            }
          ],
          dialogues: [
            {
              title: "Собеседование с комиссией",
              scene: "Полная симуляция: комиссия из трёх человек — HR-менеджер, технический директор и руководитель отдела.",
              lines: [
                { who: "A", en: "Good morning, Mr Petrov. Thank you for coming. Did you find our office easily?", ru: "Доброе утро, господин Петров. Спасибо, что пришли. Вы легко нашли наш офис?" },
                { who: "B", en: "Good morning! Yes, thank you. The directions in your email were very clear.", ru: "Доброе утро! Да, спасибо. Как добраться, в вашем письме было написано очень понятно." },
                { who: "A", en: "Great. Let's start with a general question: tell us about yourself.", ru: "Отлично. Начнём с общего вопроса: расскажите о себе." },
                { who: "B", en: "I'm an electrical engineer with ten years of experience in industrial maintenance. I'm currently working as a shift engineer at a food factory. I specialize in power distribution and preventive maintenance, and last year I reduced equipment downtime by twenty percent. I'm looking for a role with more responsibility and international projects.", ru: "Я инженер-электрик с десятью годами опыта в промышленном обслуживании. Сейчас работаю сменным инженером на пищевом заводе. Я специализируюсь на распределении электроэнергии и профилактическом обслуживании, а в прошлом году сократил простой оборудования на двадцать процентов. Я ищу должность с большей ответственностью и международными проектами." },
                { who: "C", en: "Thank you. Tell me about a time when you solved a difficult technical problem under time pressure.", ru: "Спасибо. Расскажите о случае, когда вы решили сложную техническую задачу в условиях нехватки времени." },
                { who: "B", en: "Last winter the main production line stopped on a Friday evening. My task was to restore power within two hours. I diagnosed the fault in fifteen minutes, isolated the faulty section and coordinated a mobile transformer from another plant. We restored power in one hour and forty minutes and saved about ten tonnes of frozen products.", ru: "Прошлой зимой главная линия остановилась в пятничный вечер. Моей задачей было восстановить питание за два часа. Я за пятнадцать минут диагностировал неисправность, отключил неисправный участок и организовал доставку мобильного трансформатора с другого завода. Мы восстановили питание за час сорок минут и спасли около десяти тонн замороженной продукции." },
                { who: "D", en: "Impressive. And what is your biggest weakness?", ru: "Впечатляет. А какова ваша самая большая слабость?" },
                { who: "B", en: "I used to take on too many tasks myself instead of delegating. I have learned to trust my team more, and now I assign clear owners and deadlines at every kick-off meeting.", ru: "Раньше я брал слишком много задач на себя вместо того, чтобы делегировать. Я научился больше доверять команде и теперь на каждом стартовом совещании назначаю ответственных и сроки." },
                { who: "A", en: "Thank you. Do you have any questions for us?", ru: "Спасибо. У вас есть вопросы к нам?" },
                { who: "B", en: "Yes. Could you tell me what the main duties of the role are, who I would be reporting to, and what the next steps are?", ru: "Да. Не могли бы вы рассказать, каковы основные обязанности на этой должности, кому я буду подчиняться и каковы следующие шаги?" },
                { who: "C", en: "You would report to me, and the next step is a technical interview on Thursday. Thank you for your time.", ru: "Вы будете подчиняться мне, а следующий шаг — техническое собеседование в четверг. Спасибо за уделённое время." }
              ],
              note: "Симуляция охватывает весь месяц 3: small talk, самопрезентация, STAR, слабость через used to / have learned, вопросы работодателю."
            },
            {
              title: "Разбор собеседования",
              scene: "После собеседования вы обсуждаете его с карьерным консультантом.",
              lines: [
                { who: "A", en: "How do you think the interview went?", ru: "Как вы думаете, как прошло собеседование?" },
                { who: "B", en: "I felt confident at the start, but I was a bit nervous when the technical director asked about my weakness.", ru: "В начале я чувствовал уверенность, но немного нервничал, когда технический директор спросил о моей слабости." },
                { who: "A", en: "You handled it well: you used the formula «I used to..., but I have learned to...». What about your first impression?", ru: "Вы хорошо справились: использовали формулу «Раньше я..., но я научился...». А что с первым впечатлением?" },
                { who: "B", en: "I greeted everyone with a firm handshake and kept eye contact. The small talk at the beginning helped me relax.", ru: "Я поздоровался со всеми уверенным рукопожатием и поддерживал зрительный контакт. Светская беседа в начале помогла расслабиться." },
                { who: "A", en: "Good. One thing to improve: when you talked about the warehouse project, you didn't mention the budget. Always give one or two figures.", ru: "Хорошо. Что можно улучшить: когда вы рассказывали о складском проекте, вы не назвали бюджет. Всегда приводите одну-две цифры." },
                { who: "B", en: "You're right. And should I send a follow-up email?", ru: "Вы правы. А стоит отправить письмо после собеседования?" },
                { who: "A", en: "Yes, within 24 hours. Keep it short: thank them for the interview, mention one point from the conversation and confirm your interest.", ru: "Да, в течение 24 часов. Сделайте его коротким: поблагодарите за собеседование, упомяните один момент из разговора и подтвердите заинтересованность." },
                { who: "B", en: "I'll also practise the whole interview once more as a mock interview before the technical round.", ru: "Я ещё раз отрепетирую всё собеседование как пробное перед техническим туром." }
              ],
              note: "Самоподготовка: первое впечатление, handshake, eye contact, small talk, цифры в ответах, follow-up email, mock interview."
            }
          ],
          listening: [
            {
              id: "igor-m12-w1-l1",
              title: "Фрагмент собеседования",
              note: "Слушайте и запишите, какой вопрос задали кандидату и какие цифры он назвал.",
              script: [
                { en: "Could you tell us about a project you led and the results you achieved?", ru: "Не могли бы вы рассказать о проекте, которым руководили, и о достигнутых результатах?" },
                { en: "Last year I led the installation of twelve distribution panels for a logistics centre.", ru: "В прошлом году я руководил установкой двенадцати распределительных щитов для логистического центра." },
                { en: "The project was completed two weeks ahead of schedule, and energy costs fell by fifteen percent.", ru: "Проект был завершён на две недели раньше срока, а затраты на энергию снизились на пятнадцать процентов." },
                { en: "If you joined our team, you would lead a similar project in our new plant.", ru: "Если бы вы присоединились к нашей команде, вы бы возглавили похожий проект на нашем новом заводе." }
              ],
              qs: [
                { q: "How many panels did the candidate install?", options: ["Ten", "Twelve", "Twenty"], a: 1, explain: "installation of twelve distribution panels." },
                { q: "What was the result of the project?", options: ["It was completed ahead of schedule and energy costs fell by 15%", "It was delayed by two weeks", "Energy costs rose by 15%"], a: 0, explain: "completed two weeks ahead of schedule, and energy costs fell by fifteen percent." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "I ___ in this field for ten years.", options: ["have worked", "worked last year", "am working yesterday"], a: 0, tag: "Времена", explain: "Опыт к настоящему моменту → Present Perfect: have worked." },
            { type: "gap", q: "I ___ (to work) as a technician from 2015 to 2019.", a: "worked", tag: "Времена", explain: "Законченный период в прошлом → Past Simple: worked." },
            { type: "choice", q: "I have been working on this project ___ March.", options: ["since", "for", "from"], a: 0, tag: "Времена", explain: "since March — с марта (точка отсчёта)." },
            { type: "gap", q: "Tell me about a time when you ___ (to solve) a difficult problem. (STAR: Past Simple)", a: "solved", tag: "Собеседование", explain: "Конкретный случай в прошлом → Past Simple: solved." },
            { type: "choice", q: "A firm ___ makes a good first impression.", options: ["handshake", "hands", "shake"], a: 0, tag: "Лексика", explain: "handshake — рукопожатие." },
            { type: "gap", q: "Questions about teamwork and problem solving are called ___-based questions. (компетенции)", a: "competency", tag: "Лексика", explain: "competency-based questions." },
            { type: "translate", q: "Я ищу должность с большей ответственностью и международными проектами.", a: "I'm looking for a role with more responsibility and international projects.", accept: ["i'm looking for a role with more responsibility and international projects", "i am looking for a role with more responsibility and international projects", "i am looking for a position with more responsibility and international projects", "i'm looking for a position with more responsibility and international projects"], tag: "Перевод", explain: "look for a role with..." },
            { type: "choice", q: "Send a short ___ email within 24 hours after the interview.", options: ["follow-up", "follow", "following"], a: 0, tag: "Лексика", explain: "follow-up email — письмо после собеседования." }
          ]
        },
        {
          id: "m12w2",
          num: 2,
          title: "Неделя 2. Симуляция переговоров с клиентом",
          focus: "Повторение: Conditionals 1 и 2, модальные глаголы, Future Perfect; 14 слов о переговорах",
          plan: [
            { d: "Пн", t: "Словарь: рычаг, тупик, спорный вопрос, запасной вариант", m: 20 },
            { d: "Вт", t: "Повторение: Conditionals 1 и 2, модальные глаголы в переговорах", m: 25 },
            { d: "Ср", t: "Диалог 1 «Переговоры: крупный контракт»", m: 30 },
            { d: "Чт", t: "Аудирование: фрагмент переговоров", m: 15 },
            { d: "Пт", t: "Диалог 2 «Разбор переговоров» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "leverage", ipa: "/ˈliːvərɪdʒ/", ru: "рычаг, козырь (в переговорах)", ex: "Our unique service gives us leverage in the negotiation.", exRu: "Наш уникальный сервис даёт нам козырь в переговорах.", tag: "переговоры" },
            { en: "deadlock", ipa: "/ˈdedlɒk/", ru: "тупик (в переговорах)", ex: "The talks reached a deadlock over the price.", exRu: "Переговоры зашли в тупик из-за цены.", tag: "переговоры" },
            { en: "deal-breaker", ipa: "/ˈdiːl ˌbreɪkə/", ru: "условие, из-за которого срывается сделка", ex: "The payment terms were a deal-breaker for the client.", exRu: "Условия оплаты были для клиента камнем преткновения.", tag: "переговоры" },
            { en: "sticking point", ipa: "/ˈstɪkɪŋ pɔɪnt/", ru: "спорный вопрос", ex: "The delivery date is the main sticking point.", exRu: "Дата поставки — главный спорный вопрос.", tag: "переговоры" },
            { en: "fallback", ipa: "/ˈfɔːlbæk/", ru: "запасной вариант", ex: "What is our fallback if the client says no?", exRu: "Каков наш запасной вариант, если клиент откажется?", tag: "переговоры" },
            { en: "bargaining power", ipa: "/ˈbɑːɡənɪŋ ˌpaʊə/", ru: "переговорная позиция, сила", ex: "Exclusive rights give us more bargaining power.", exRu: "Эксклюзивные права дают нам более сильную переговорную позицию.", tag: "переговоры" },
            { en: "sweetener", ipa: "/ˈswiːtənə/", ru: "дополнительная уступка, «пряник»", ex: "Free training can be a sweetener in the deal.", exRu: "Бесплатное обучение может стать дополнительной уступкой в сделке.", tag: "переговоры" },
            { en: "mutually beneficial", ipa: "/ˌmjuːtʃuəli ˌbenɪˈfɪʃl/", ru: "взаимовыгодный", ex: "We are looking for a mutually beneficial agreement.", exRu: "Мы ищем взаимовыгодное соглашение.", tag: "переговоры" },
            { en: "good faith", ipa: "/ˌɡʊd ˈfeɪθ/", ru: "добросовестность", ex: "We negotiate in good faith.", exRu: "Мы ведём переговоры добросовестно.", tag: "переговоры" },
            { en: "transparent", ipa: "/trænsˈpærənt/", ru: "прозрачный, открытый", ex: "Let's be transparent about our costs.", exRu: "Давайте будем открыты в отношении наших затрат.", tag: "переговоры" },
            { en: "final offer", ipa: "/ˌfaɪnl ˈɒfə/", ru: "окончательное предложение", ex: "This is our final offer.", exRu: "Это наше окончательное предложение.", tag: "переговоры" },
            { en: "red line", ipa: "/ˌred ˈlaɪn/", ru: "предел, «красная линия»", ex: "Safety is our red line in any project.", exRu: "Безопасность — наш предел в любом проекте.", tag: "переговоры" },
            { en: "relationship", ipa: "/rɪˈleɪʃnʃɪp/", ru: "отношения", ex: "We value long-term relationships more than one deal.", exRu: "Мы ценим долгосрочные отношения больше одной сделки.", tag: "переговоры" },
            { en: "align", ipa: "/əˈlaɪn/", ru: "согласовать, выровнять", ex: "We need to align expectations before we sign.", exRu: "Нам нужно согласовать ожидания до подписания.", tag: "переговоры" }
          ],
          grammar: [
            {
              title: "Повторение: Conditionals 1 и 2 в переговорах",
              text: "First Conditional — реальное условие: If you confirm by Friday, we will deliver in May.\nSecond Conditional — гипотетическое условие, мягче: If you confirmed by Friday, we would deliver in May.\n\nСравните:\nIf you sign today, we will give you a five percent discount. (реально)\nIf you signed a three-year contract, we would offer a bigger discount. (гипотеза, предмет торга)\nIf I were you, I would accept the offer. (совет)",
              table: {
                head: ["Ситуация", "Условие", "Фраза"],
                rows: [
                  ["реальное предложение", "If + Present Simple, will", "If you confirm today, we will start on Monday."],
                  ["предмет торга (гипотеза)", "If + Past Simple, would", "If you signed a three-year contract, we would offer a bigger discount."],
                  ["совет", "If I were you, I would...", "If I were you, I would accept the offer."]
                ]
              },
              tip: "Чем меньше уверенности в сделке, тем мягче условие: will → would."
            },
            {
              title: "Повторение: модальные глаголы в переговорах",
              text: "can / could — возможность и вежливость: We can deliver in four weeks. / Could you lower the price?\nmay / might — вероятность и осторожность: We might be able to offer a small discount.\nmust / have to — обязательство: The equipment must be installed before June. / We have to check with our lawyer.\nshould — рекомендация и ожидание: You should ask about the warranty. / The payment should be made within 30 days.\nwill / would — готовность и гипотеза: We will send the contract today. / We would be ready to sign if...",
              table: {
                head: ["Смысл", "Модальный глагол", "Пример"],
                rows: [
                  ["вежливая просьба", "Could you ...?", "Could you lower the price by five percent?"],
                  ["осторожное обещание", "might / may", "We might be able to offer free training."],
                  ["обязательство", "must / have to", "We have to check the terms with our lawyer."],
                  ["гипотеза, условие", "would", "We would be ready to sign if the price were lower."]
                ]
              },
              tip: "В переговорах редко говорят «We refuse». Говорят: I'm afraid we can't..., We might not be able to..., We would need to..."
            }
          ],
          dialogues: [
            {
              title: "Переговоры с клиентом: крупный контракт",
              scene: "Полная симуляция переговоров: клиент хочет скидку и сжатые сроки, вы защищаете условия и ищете взаимовыгодное решение.",
              lines: [
                { who: "A", en: "Thank you for meeting us. We are ready to place a large order, but your price is above our budget.", ru: "Спасибо, что встретились с нами. Мы готовы разместить крупный заказ, но ваша цена выше нашего бюджета." },
                { who: "B", en: "Thank you for your interest. Before we discuss the price, could you tell me which terms are most important for you?", ru: "Спасибо за интерес. Прежде чем обсуждать цену, не могли бы вы сказать, какие условия для вас важнее всего?" },
                { who: "A", en: "Delivery by June and a ten percent discount. Otherwise we will have to choose another supplier.", ru: "Поставка к июню и скидка десять процентов. Иначе нам придётся выбрать другого поставщика." },
                { who: "B", en: "I understand. If you ordered five hundred units, we would offer a ten percent discount. But the delivery date is a sticking point: our production capacity is full until May.", ru: "Понимаю. Если бы вы заказали пятьсот единиц, мы бы предложили скидку десять процентов. Но дата поставки — спорный вопрос: наши мощности загружены до мая." },
                { who: "A", en: "So what can you offer?", ru: "И что вы можете предложить?" },
                { who: "B", en: "We might be able to split the order: three hundred units in May and two hundred in June. And as a sweetener, we would include installation and staff training.", ru: "Мы могли бы разделить заказ: триста единиц в мае и двести в июне. А в качестве дополнительной уступки мы включили бы монтаж и обучение персонала." },
                { who: "A", en: "Hmm. June delivery is a deal-breaker for one of our projects. What if we paid thirty percent in advance?", ru: "Хм. Поставка в июне — камень преткновения для одного из наших проектов. Что если бы мы заплатили тридцать процентов предоплаты?" },
                { who: "B", en: "If you paid thirty percent in advance, we could move your order to the front of the queue. Then we would deliver the whole batch by the end of May.", ru: "Если бы вы заплатили тридцать процентов предоплаты, мы могли бы поставить ваш заказ в начало очереди. Тогда мы бы поставили всю партию к концу мая." },
                { who: "A", en: "That sounds like a way out of the deadlock. What about the discount?", ru: "Похоже на выход из тупика. А что со скидкой?" },
                { who: "B", en: "Let's be transparent: at this volume our maximum is eight percent. That is our final offer, and I think it is mutually beneficial: you get May delivery, and we get a reliable long-term partner.", ru: "Будем откровенны: на таком объёме наш максимум — восемь процентов. Это наше окончательное предложение, и я считаю его взаимовыгодным: вы получаете поставку в мае, а мы — надёжного долгосрочного партнёра." },
                { who: "A", en: "Eight percent, May delivery, installation included. Let's align the details and sign.", ru: "Восемь процентов, поставка в мае, монтаж включён. Давайте согласуем детали и подпишем." }
              ],
              note: "Симуляция переговоров: budget, sticking point, deal-breaker, deadlock, sweetener, transparent, final offer, mutually beneficial, align."
            },
            {
              title: "Разбор переговоров",
              scene: "После встречи вы разбираете её с руководителем: что сработало и что можно было сделать лучше.",
              lines: [
                { who: "A", en: "How did the negotiations go?", ru: "Как прошли переговоры?" },
                { who: "B", en: "We reached an agreement: eight percent discount, May delivery and installation included.", ru: "Мы пришли к соглашению: скидка восемь процентов, поставка в мае и монтаж включён." },
                { who: "A", en: "Good result. What was our leverage?", ru: "Хороший результат. В чём был наш козырь?" },
                { who: "B", en: "Our reputation and the fact that we could move the order forward if they paid in advance. We also offered a sweetener — free training — instead of a bigger discount.", ru: "Наша репутация и то, что мы могли продвинуть заказ, если они заплатят предоплату. Вместо большей скидки мы предложили дополнительную уступку — бесплатное обучение." },
                { who: "A", en: "Did they try to put pressure on you?", ru: "Они пытались на вас давить?" },
                { who: "B", en: "Yes, they mentioned another supplier. But I knew it was their fallback, so I stayed calm and asked about their priorities.", ru: "Да, упоминали другого поставщика. Но я знал, что это их запасной вариант, поэтому остался спокоен и спросил об их приоритетах." },
                { who: "A", en: "Did we cross any red lines?", ru: "Мы перешли какие-нибудь «красные линии»?" },
                { who: "B", en: "No. We were open about our costs, kept delivery in May and did not go below eight percent. And we agreed to align expectations in writing before signing.", ru: "Нет. Мы были открыты в отношении затрат, сохранили поставку в мае и не опустились ниже восьми процентов. И договорились согласовать ожидания письменно до подписания." },
                { who: "A", en: "Excellent. Remember: in negotiations, a good relationship and good faith matter more than winning every point.", ru: "Отлично. Помните: в переговорах хорошие отношения и добросовестность важнее, чем победа в каждом пункте." }
              ],
              note: "Разбор: leverage, sweetener, fallback, red lines, transparent, align expectations, good faith, relationship."
            }
          ],
          listening: [
            {
              id: "igor-m12-w2-l1",
              title: "Фрагмент переговоров",
              note: "Слушайте и запишите, что предложила каждая сторона и чем закончился спор.",
              script: [
                { en: "If you ordered five hundred units, we would offer a ten percent discount.", ru: "Если бы вы заказали пятьсот единиц, мы бы предложили скидку десять процентов." },
                { en: "The delivery date was the main sticking point, so we agreed to split the order into two shipments.", ru: "Дата поставки была главным спорным вопросом, поэтому мы согласились разделить заказ на две отгрузки." },
                { en: "If they paid thirty percent in advance, we could deliver the whole batch by the end of May.", ru: "Если бы они заплатили тридцать процентов предоплаты, мы могли бы поставить всю партию к концу мая." },
                { en: "Our final offer was eight percent with installation included, which was mutually beneficial.", ru: "Нашим окончательным предложением была скидка восемь процентов с включённым монтажом, что было взаимовыгодно." }
              ],
              qs: [
                { q: "What did the seller offer for five hundred units?", options: ["A ten percent discount", "Free equipment", "A longer warranty"], a: 0, explain: "If you ordered five hundred units, we would offer a ten percent discount." },
                { q: "What was the final offer?", options: ["Ten percent with delivery in June", "Eight percent with installation included", "Five percent with free training"], a: 1, explain: "Our final offer was eight percent with installation included." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "If you ___ by Friday, we will deliver in May.", options: ["confirm", "confirmed", "will confirm"], a: 0, tag: "Условные", explain: "Реальное условие → If + Present Simple: confirm." },
            { type: "gap", q: "If you confirmed by Friday, we ___ (to deliver) in May. (Second Conditional)", a: "would deliver", tag: "Условные", explain: "Гипотеза → would deliver." },
            { type: "choice", q: "The talks reached a ___ over the price, and neither side wanted to move.", options: ["deadlock", "deadline", "deal"], a: 0, tag: "Лексика", explain: "reach a deadlock — зайти в тупик." },
            { type: "gap", q: "The delivery date is the main ___ point in our negotiations. (спорный: sticking)", a: "sticking", tag: "Лексика", explain: "sticking point — спорный вопрос." },
            { type: "choice", q: "Our unique service gives us ___ in the negotiation.", options: ["leverage", "lever", "level"], a: 0, tag: "Лексика", explain: "leverage — рычаг, козырь." },
            { type: "gap", q: "What is our ___ if the client says no? (запасной вариант)", a: "fallback", tag: "Лексика", explain: "fallback — запасной вариант." },
            { type: "translate", q: "Мы ведём переговоры добросовестно и ищем взаимовыгодное соглашение.", a: "We negotiate in good faith and are looking for a mutually beneficial agreement.", accept: ["we negotiate in good faith and are looking for a mutually beneficial agreement", "we negotiate in good faith and look for a mutually beneficial agreement"], tag: "Перевод", explain: "in good faith — добросовестно." },
            { type: "choice", q: "Safety is our red ___ in any project: we never compromise on it.", options: ["line", "light", "sign"], a: 0, tag: "Лексика", explain: "red line — предел, красная линия." }
          ]
        },
        {
          id: "m12w3",
          num: 3,
          title: "Неделя 3. Презентация портфолио",
          focus: "Повторение: пассив, relative clauses, язык цифр; 14 слов о портфолио",
          plan: [
            { d: "Пн", t: "Словарь: портфолио, отзыв клиента, метрики, награда", m: 20 },
            { d: "Вт", t: "Повторение: пассив и relative clauses в описании проектов, язык цифр", m: 25 },
            { d: "Ср", t: "Диалог 1 «Презентация портфолио на собеседовании»", m: 30 },
            { d: "Чт", t: "Аудирование: мини-презентация проекта", m: 15 },
            { d: "Пт", t: "Диалог 2 «Вопросы по портфолио» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов + произношение", m: 10 },
            { d: "Вс", t: "Отдых", m: 0 }
          ],
          vocab: [
            { en: "portfolio", ipa: "/pɔːtˈfəʊliəʊ/", ru: "портфолио", ex: "My portfolio includes five completed projects.", exRu: "Моё портфолио включает пять завершённых проектов.", tag: "портфолио" },
            { en: "testimonial", ipa: "/ˌtestɪˈməʊniəl/", ru: "отзыв клиента", ex: "A short testimonial from the client adds credibility.", exRu: "Короткий отзыв клиента добавляет убедительности.", tag: "портфолио" },
            { en: "metric", ipa: "/ˈmetrɪk/", ru: "показатель, метрика", ex: "Include key metrics in every project description.", exRu: "Включайте ключевые показатели в описание каждого проекта.", tag: "портфолио" },
            { en: "before-and-after", ipa: "/bɪˌfɔːr ən ˈɑːftə/", ru: "«до и после»", ex: "Show a before-and-after comparison of the old and new panel.", exRu: "Покажите сравнение «до и после» для старого и нового щита.", tag: "портфолио" },
            { en: "role", ipa: "/rəʊl/", ru: "роль", ex: "Describe your specific role in each project.", exRu: "Опишите вашу конкретную роль в каждом проекте.", tag: "портфолио" },
            { en: "credibility", ipa: "/ˌkredəˈbɪləti/", ru: "убедительность, доверие", ex: "Testimonials add credibility to your portfolio.", exRu: "Отзывы клиентов добавляют портфолио убедительности.", tag: "портфолио" },
            { en: "showcase", ipa: "/ˈʃəʊkeɪs/", ru: "демонстрировать, показывать", ex: "This slide showcases our largest project.", exRu: "Этот слайд демонстрирует наш самый крупный проект.", tag: "портфолио" },
            { en: "snapshot", ipa: "/ˈsnæpʃɒt/", ru: "краткое описание, срез", ex: "Give a one-page snapshot of each project.", exRu: "Дайте краткое описание каждого проекта на одной странице.", tag: "портфолио" },
            { en: "contact details", ipa: "/ˈkɒntækt ˌdiːteɪlz/", ru: "контактные данные", ex: "Put your contact details on the last slide.", exRu: "Укажите контактные данные на последнем слайде.", tag: "портфолио" },
            { en: "lessons learned", ipa: "/ˌlesnz ˈlɜːnd/", ru: "извлечённые уроки", ex: "Add a slide with lessons learned from the project.", exRu: "Добавьте слайд с уроками, извлечёнными из проекта.", tag: "портфолио" },
            { en: "recognition", ipa: "/ˌrekəɡˈnɪʃn/", ru: "признание", ex: "The project received recognition from the industry association.", exRu: "Проект получил признание отраслевой ассоциации.", tag: "портфолио" },
            { en: "award", ipa: "/əˈwɔːd/", ru: "награда", ex: "Our panel won an industry award.", exRu: "Наш щит получил отраслевую награду.", tag: "портфолио" },
            { en: "project brief", ipa: "/ˈprɒdʒekt briːf/", ru: "краткое описание проекта", ex: "Start with a one-line project brief: client, task, result.", exRu: "Начните с краткого описания проекта в одну строку: клиент, задача, результат.", tag: "портфолио" },
            { en: "certificate", ipa: "/səˈtɪfɪkət/", ru: "сертификат", ex: "Attach copies of your certificates.", exRu: "Приложите копии ваших сертификатов.", tag: "портфолио" }
          ],
          grammar: [
            {
              title: "Повторение: пассив и relative clauses в описании проектов",
              text: "The panel, which was designed for a food factory, reduced downtime by thirty percent.\nThe project was completed ahead of schedule.\nThe system installed at the site has been operating for two years.\nThe results obtained during the tests are shown on this slide.\nThe solution that we proposed was accepted by the client.",
              table: {
                head: ["Конструкция", "Пример", "Зачем в портфолио"],
                rows: [
                  ["Passive", "The project was completed ahead of schedule.", "акцент на результате, а не на исполнителе"],
                  ["Relative clause", "The panel, which was designed for a food factory, ...", "добавляет контекст"],
                  ["Сокращённое придаточное", "The results obtained during the tests...", "звучит кратко и профессионально"],
                  ["Present Perfect Passive", "The system has been operating for two years.", "подчёркивает длительный результат"]
                ]
              },
              tip: "На слайде портфолио — максимум одна строка на проект: Client → Task → Result with a number."
            },
            {
              title: "Повторение: язык цифр и результатов",
              text: "Before the upgrade, downtime was twenty hours a month; after it, downtime has fallen to six hours.\nEnergy consumption was reduced by twenty-five percent.\nThe investment of 120,000 euros paid back in eighteen months.\nCompared with the old system, the new panel is thirty percent more efficient.\nThe project was delivered two weeks ahead of schedule and within budget.",
              table: {
                head: ["Выражение", "Значение", "Пример"],
                rows: [
                  ["before ... after ...", "до и после", "Before, downtime was 20 hours; after, it has fallen to 6."],
                  ["by + %", "на сколько", "Consumption was reduced by 25%."],
                  ["from ... to ...", "от и до", "Downtime fell from 20 to 6 hours."],
                  ["pay back in", "окупиться за", "The investment paid back in 18 months."]
                ]
              },
              tip: "Каждый проект в портфолио отвечает на три вопроса: какова была задача, что сделал лично я, какой измеримый результат."
            }
          ],
          dialogues: [
            {
              title: "Презентация портфолио на собеседовании",
              scene: "На техническом собеседовании вас просят рассказать о двух проектах из портфолио.",
              lines: [
                { who: "A", en: "We've looked at your portfolio. Could you walk us through one project that you are proud of?", ru: "Мы посмотрели ваше портфолио. Не могли бы вы провести нас по одному проекту, которым гордитесь?" },
                { who: "B", en: "Certainly. Let me give you a one-line project brief first: a food factory, an outdated distribution panel, and a thirty percent reduction in downtime.", ru: "Конечно. Сначала краткое описание в одну строку: пищевой завод, устаревший распределительный щит и сокращение простоя на тридцать процентов." },
                { who: "A", en: "What was your role?", ru: "Какова была ваша роль?" },
                { who: "B", en: "I was the lead engineer. I designed the new panel, which was assembled in our workshop, and I coordinated the installation with two contractors.", ru: "Я был ведущим инженером. Я спроектировал новый щит, который был собран в нашей мастерской, и координировал установку с двумя подрядчиками." },
                { who: "A", en: "Can you show the results in figures?", ru: "Можете показать результаты в цифрах?" },
                { who: "B", en: "Of course. On this slide you can see a before-and-after comparison. Before the upgrade, downtime was twenty hours a month. After it, downtime has fallen to six hours, and energy consumption was reduced by twenty-five percent. The investment paid back in eighteen months.", ru: "Конечно. На этом слайде — сравнение «до и после». До модернизации простой составлял двадцать часов в месяц. После — простой сократился до шести часов, а потребление энергии снизилось на двадцать пять процентов. Инвестиции окупились за восемнадцать месяцев." },
                { who: "A", en: "Impressive metrics. Is there a client testimonial?", ru: "Впечатляющие показатели. Есть отзыв клиента?" },
                { who: "B", en: "Yes, the plant manager wrote a short testimonial. It adds credibility to the results. And at the end of the portfolio you can find my certificates and contact details.", ru: "Да, директор завода написал короткий отзыв. Он добавляет убедительности результатам. А в конце портфолио вы найдёте мои сертификаты и контактные данные." },
                { who: "A", en: "And what lessons did you learn from that project?", ru: "А какие уроки вы извлекли из того проекта?" },
                { who: "B", en: "The main lesson learned was to check the existing cable load before ordering new equipment. Since then, I always start with an audit of the existing infrastructure.", ru: "Главный урок — проверять нагрузку на существующий кабель до заказа нового оборудования. С тех пор я всегда начинаю с обследования существующей инфраструктуры." }
              ],
              note: "Структура проекта в портфолио: project brief → role → before-and-after → metrics → testimonial → lessons learned → certificates."
            },
            {
              title: "Вопросы по портфолио",
              scene: "Интервьюер задаёт уточняющие вопросы по проектам.",
              lines: [
                { who: "A", en: "In the second project, the result was a fifteen percent cost reduction. How was that measured?", ru: "Во втором проекте результат — снижение затрат на пятнадцать процентов. Как это измерялось?" },
                { who: "B", en: "We compared the energy bills for six months before and six months after the upgrade. The figures were checked by the client's finance department.", ru: "Мы сравнили счета за энергию за шесть месяцев до и шесть месяцев после модернизации. Цифры проверил финансовый отдел клиента." },
                { who: "A", en: "Did you work alone on the design?", ru: "Вы работали над проектом один?" },
                { who: "B", en: "No, I led a team of three engineers. I was responsible for the concept and the final drawings, which were reviewed by an independent expert.", ru: "Нет, я руководил командой из трёх инженеров. Я отвечал за концепцию и финальные чертежи, которые проверил независимый эксперт." },
                { who: "A", en: "Would you do anything differently now?", ru: "Сейчас вы бы что-то сделали иначе?" },
                { who: "B", en: "Yes. We installed the monitoring system at the end of the project, but it would have been better to install it at the beginning, so we could collect data from day one. That's one of the lessons learned in my portfolio.", ru: "Да. Мы установили систему мониторинга в конце проекта, но лучше было бы установить её в начале, чтобы собирать данные с первого дня. Это один из уроков, указанных в моём портфолио." },
                { who: "A", en: "One last question: this project won an industry award, didn't it?", ru: "Последний вопрос: этот проект получил отраслевую награду, не так ли?" },
                { who: "B", en: "Yes, it did. The panel received recognition from the industry association, and that project is still featured on our company website.", ru: "Да, получил. Щит получил признание отраслевой ассоциации, и этот проект до сих пор представлен на сайте нашей компании." }
              ],
              note: "Вопросы по портфолио: How was that measured? Did you work alone? Would you do anything differently? ... didn't it?"
            }
          ],
          listening: [
            {
              id: "igor-m12-w3-l1",
              title: "Мини-презентация проекта",
              note: "Слушайте и запишите задачу проекта, роль кандидата и результат в цифрах.",
              script: [
                { en: "The project brief was simple: a textile factory needed to cut energy costs without stopping production.", ru: "Задача проекта была простой: текстильной фабрике нужно было сократить затраты на энергию, не останавливая производство." },
                { en: "I was the lead engineer, and I was responsible for the design and the commissioning of the new switchgear.", ru: "Я был ведущим инженером и отвечал за проектирование и ввод в эксплуатацию нового распределительного устройства." },
                { en: "The upgrade was completed in six weeks, two weeks ahead of schedule, and energy consumption fell by eighteen percent.", ru: "Модернизация была завершена за шесть недель, на две недели раньше срока, а потребление энергии упало на восемнадцать процентов." },
                { en: "The project received recognition from the industry association and paid back in less than two years.", ru: "Проект получил признание отраслевой ассоциации и окупился менее чем за два года." }
              ],
              qs: [
                { q: "How long did the upgrade take?", options: ["Six weeks", "Two weeks", "Eighteen weeks"], a: 0, explain: "completed in six weeks, two weeks ahead of schedule." },
                { q: "By how much did energy consumption fall?", options: ["By 8%", "By 18%", "By 80%"], a: 1, explain: "energy consumption fell by eighteen percent." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "My ___ includes five completed projects.", options: ["portfolio", "portfolios", "port"], a: 0, tag: "Лексика", explain: "portfolio — портфолио." },
            { type: "gap", q: "Include key ___ in every project description. (показатели, метрики)", a: "metrics", accept: ["metric"], tag: "Лексика", explain: "metrics — показатели." },
            { type: "choice", q: "A short ___ from the client adds credibility.", options: ["testimonial", "testament", "testing"], a: 0, tag: "Лексика", explain: "testimonial — отзыв клиента." },
            { type: "gap", q: "Show a ___-and-after comparison of the old and new panel. (до и после)", a: "before", tag: "Лексика", explain: "before-and-after comparison." },
            { type: "choice", q: "The panel, ___ was designed for a food factory, reduced downtime by thirty percent.", options: ["which", "that", "who"], a: 0, tag: "Relative clauses", explain: "В придаточном с запятыми that не используется." },
            { type: "gap", q: "Energy consumption was ___ (to reduce) by twenty-five percent. (Past Simple Passive)", a: "reduced", tag: "Пассив", explain: "was reduced by — был снижен на." },
            { type: "translate", q: "Проект был завершён с опережением графика.", a: "The project was completed ahead of schedule.", accept: ["the project was completed ahead of schedule", "the project was finished ahead of schedule"], tag: "Перевод", explain: "ahead of schedule — с опережением графика." },
            { type: "choice", q: "Add a slide with lessons ___ from the project.", options: ["learned", "learning", "learn"], a: 0, tag: "Лексика", explain: "lessons learned — извлечённые уроки." }
          ]
        },
        {
          id: "m12w4",
          num: 4,
          title: "Неделя 4. Финальный экзамен года",
          focus: "Итоговое повторение всего года и финальный экзамен (20 заданий)",
          plan: [
            { d: "Пн", t: "Словарь: цель, беглость, уверенность, привычка", m: 20 },
            { d: "Вт", t: "Повторение: карта времён и конструкций года", m: 25 },
            { d: "Ср", t: "Диалог 1 «Итоги года с наставником»", m: 20 },
            { d: "Чт", t: "Аудирование: итоги года", m: 15 },
            { d: "Пт", t: "Диалог 2 «Рассказ о годе обучения» + проверка недели", m: 25 },
            { d: "Сб", t: "Повторение слов года", m: 15 },
            { d: "Вс", t: "Финальный экзамен года (20 заданий)", m: 35 }
          ],
          vocab: [
            { en: "goal", ipa: "/ɡəʊl/", ru: "цель", ex: "My main goal for next year is to speak English fluently at work.", exRu: "Моя главная цель на следующий год — свободно говорить по-английски на работе.", tag: "итоги" },
            { en: "fluency", ipa: "/ˈfluːənsi/", ru: "беглость", ex: "Fluency comes with regular practice.", exRu: "Беглость приходит с регулярной практикой.", tag: "итоги" },
            { en: "fluent", ipa: "/ˈfluːənt/", ru: "беглый, свободный", ex: "I'd like to become fluent in English.", exRu: "Я хотел бы свободно владеть английским.", tag: "итоги" },
            { en: "confidence", ipa: "/ˈkɒnfɪdəns/", ru: "уверенность", ex: "This course has given me confidence in meetings.", exRu: "Этот курс дал мне уверенность на совещаниях.", tag: "итоги" },
            { en: "consistency", ipa: "/kənˈsɪstənsi/", ru: "последовательность, регулярность", ex: "Consistency is the key to learning a language.", exRu: "Регулярность — ключ к изучению языка.", tag: "итоги" },
            { en: "practice", ipa: "/ˈpræktɪs/", ru: "практика", ex: "Daily practice makes a big difference.", exRu: "Ежедневная практика даёт огромную разницу.", tag: "итоги" },
            { en: "vocabulary", ipa: "/vəˈkæbjələri/", ru: "словарный запас", ex: "My active vocabulary has grown a lot.", exRu: "Мой активный словарный запас сильно вырос.", tag: "итоги" },
            { en: "pronunciation", ipa: "/prəˌnʌnsiˈeɪʃn/", ru: "произношение", ex: "I have improved my pronunciation.", exRu: "Я улучшил своё произношение.", tag: "итоги" },
            { en: "comfort zone", ipa: "/ˈkʌmfət zəʊn/", ru: "зона комфорта", ex: "Speaking in public takes you out of your comfort zone.", exRu: "Публичные выступления выводят из зоны комфорта.", tag: "итоги" },
            { en: "next step", ipa: "/ˌnekst ˈstep/", ru: "следующий шаг", ex: "What is your next step in learning English?", exRu: "Каков ваш следующий шаг в изучении английского?", tag: "итоги" },
            { en: "motivation", ipa: "/ˌməʊtɪˈveɪʃn/", ru: "мотивация", ex: "Motivation is more important than talent.", exRu: "Мотивация важнее таланта.", tag: "итоги" },
            { en: "habit", ipa: "/ˈhæbɪt/", ru: "привычка", ex: "Make English a daily habit.", exRu: "Сделайте английский ежедневной привычкой.", tag: "итоги" },
            { en: "reflect", ipa: "/rɪˈflekt/", ru: "размышлять, подводить итоги", ex: "Take time to reflect on what you have achieved.", exRu: "Найдите время поразмышлять о том, чего вы достигли.", tag: "итоги" },
            { en: "opportunity", ipa: "/ˌɒpəˈtjuːnəti/", ru: "возможность", ex: "English opens new career opportunities.", exRu: "Английский открывает новые карьерные возможности.", tag: "итоги" }
          ],
          grammar: [
            {
              title: "Карта времён года",
              text: "Present Simple — привычки и факты: I check the panel every morning.\nPresent Continuous — сейчас или договорённость: We are testing the new relay on Monday.\nPresent Perfect — результат и опыт: I have installed more than fifty panels.\nPresent Perfect Continuous — процесс и длительность: I have been working on this project since March.\nPast Simple — законченное действие: We replaced the switchgear in 2024.\nPast Continuous — фон: I was checking the panel when I noticed a burnt terminal.\nPast Perfect — раньше другого прошлого: By the time the client called, we had found the fault.\nFuture (will / going to / Present Continuous) — прогноз, намерение, договорённость.\nFuture Perfect — завершится к моменту: By Friday, we will have signed the contract.",
              table: {
                head: ["Время", "Формула", "Пример"],
                rows: [
                  ["Present Simple", "V / V-s", "I test the system every month."],
                  ["Present Continuous", "am / is / are + V-ing", "We are installing the panel on Monday."],
                  ["Present Perfect", "have / has + V3", "I have reduced downtime by 20%."],
                  ["Present Perfect Continuous", "have / has been + V-ing", "I have been working here for ten years."],
                  ["Past Simple", "V2", "We installed the panel last year."],
                  ["Past Continuous", "was / were + V-ing", "I was checking the panel when the alarm went off."],
                  ["Past Perfect", "had + V3", "We had already found the fault before the client called."],
                  ["Future Perfect", "will have + V3", "By Friday, we will have signed the contract."]
                ]
              },
              tip: "Перед финальным экзаменом пройдитесь по этой таблице: одно правило — один пример из своей работы."
            },
            {
              title: "Карта конструкций года",
              text: "Passive voice: The panel is protected by an RCD. / The report was signed by the engineer. / The cables have been tested.\nConditionals: If the load is too high, the breaker will trip. / If we lowered the price, we would lose profit.\nReported speech: The supplier said that the panel would be delivered on Friday.\nRelative clauses: The engineer who designed this system will present it.\nModals: You must wear a helmet. / We might be able to offer a discount. / You should check the contract.\nGerund after prepositions: Thank you for calling. / Don't start work without isolating the circuit.\nTime clauses: When the contract is signed, we will start. / By the time the equipment arrives, we will have prepared the site.",
              table: {
                head: ["Конструкция", "Формула", "Пример"],
                rows: [
                  ["Passive", "be + V3", "The panel was replaced."],
                  ["First Conditional", "If + Present, will", "If the load is too high, the breaker will trip."],
                  ["Second Conditional", "If + Past, would", "If we lowered the price, we would lose profit."],
                  ["Reported speech", "said that + сдвиг времён", "He said the panel would be delivered."],
                  ["Relative clauses", "who / which / that / whose / where", "The engineer who designed the system..."],
                  ["Modals", "modal + V", "You mustn't touch a live conductor."],
                  ["Gerund after prepositions", "preposition + V-ing", "without isolating the circuit"],
                  ["Time clauses", "when / until / before / as soon as + Present", "When the design is approved, we will order..."]
                ]
              },
              tip: "Финальный экзамен проверяет все темы года. Если ошибка повторится — она снова попадёт в «Повторение», и вы сможете проработать её точечно."
            }
          ],
          dialogues: [
            {
              title: "Итоги года с наставником",
              scene: "Вы подводите итоги года обучения с наставником и планируете следующий год.",
              lines: [
                { who: "A", en: "So, a year of learning English is over. What has changed for you?", ru: "Итак, год изучения английского завершён. Что изменилось для вас?" },
                { who: "B", en: "A lot. I have learned over six hundred professional words and expressions, and I have become much more confident in meetings.", ru: "Многое. Я выучил более шестисот профессиональных слов и выражений и стал гораздо увереннее на совещаниях." },
                { who: "A", en: "What are you most proud of?", ru: "Чем вы больше всего гордитесь?" },
                { who: "B", en: "I'm proud of the fact that I have already passed an interview simulation in English and led a negotiation with a client. I used to be afraid of speaking, but now I see English as a working tool.", ru: "Я горжусь тем, что уже прошёл симуляцию собеседования на английском и провёл переговоры с клиентом. Раньше я боялся говорить, а теперь вижу в английском рабочий инструмент." },
                { who: "A", en: "What was the most difficult part?", ru: "Что было самым сложным?" },
                { who: "B", en: "Probably writing formal emails and understanding fast native speech. I have been practising listening every day since summer, and it has become much easier.", ru: "Наверное, писать формальные письма и понимать быструю речь носителей. С лета я практикую аудирование каждый день, и это стало намного легче." },
                { who: "A", en: "What is your next step?", ru: "Каков ваш следующий шаг?" },
                { who: "B", en: "My goal for next year is fluency. I have decided to read one technical article a week and to speak English with foreign colleagues whenever I can. Consistency is more important than talent.", ru: "Моя цель на следующий год — беглость. Я решил читать одну техническую статью в неделю и говорить по-английски с иностранными коллегами при любой возможности. Регулярность важнее таланта." },
                { who: "A", en: "Excellent plan. Good luck with the final exam!", ru: "Отличный план. Удачи на финальном экзамене!" }
              ],
              note: "Итоги года: have learned, have become, have already passed, used to be afraid, have been practising, my goal is fluency, consistency."
            },
            {
              title: "Рассказ о годе обучения",
              scene: "Финальное задание: короткий рассказ о том, как изменилась ваша работа за год. Прочитайте его вслух.",
              lines: [
                { who: "A", en: "A year ago, I could read technical documentation, but I could not say a word in a meeting.", ru: "Год назад я мог читать техническую документацию, но не мог сказать ни слова на совещании." },
                { who: "A", en: "Since then, I have studied every day, and I have built a vocabulary of more than six hundred professional terms.", ru: "С тех пор я занимался каждый день и накопил словарный запас более чем из шестисот профессиональных терминов." },
                { who: "A", en: "This year I have written dozens of business emails, presented two projects and negotiated with international suppliers.", ru: "В этом году я написал десятки деловых писем, представил два проекта и провёл переговоры с международными поставщиками." },
                { who: "A", en: "I have also learned to admit my mistakes in English, ask for feedback and explain technical solutions in simple words.", ru: "Я также научился признавать свои ошибки по-английски, просить обратную связь и объяснять технические решения простыми словами." },
                { who: "A", en: "Of course, I still make mistakes. But now I know that fluency is not about perfection — it is about communication and daily practice.", ru: "Конечно, я всё ещё делаю ошибки. Но теперь я знаю: беглость — это не про совершенство, а про общение и ежедневную практику." },
                { who: "B", en: "Wonderful. Your English has really become a working tool. Good luck with the final exam!", ru: "Замечательно. Ваш английский действительно стал рабочим инструментом. Удачи на финальном экзамене!" }
              ],
              note: "Рассказ построен на временах года: could (прошлое) → have studied, have built, have written, have negotiated (Present Perfect) → is about (Present Simple)."
            }
          ],
          listening: [
            {
              id: "igor-m12-w4-l1",
              title: "Итоги года",
              note: "Слушайте и запишите, чему научился автор за год и какова его цель.",
              script: [
                { en: "A year ago, I could not say a word in a meeting, but since then I have studied every day and built a vocabulary of more than six hundred professional terms.", ru: "Год назад я не мог сказать ни слова на совещании, но с тех пор занимался каждый день и накопил словарный запас более чем из шестисот профессиональных терминов." },
                { en: "This year I have written dozens of business emails and negotiated with international suppliers.", ru: "В этом году я написал десятки деловых писем и провёл переговоры с международными поставщиками." },
                { en: "I used to be afraid of speaking, but now I see English as a working tool.", ru: "Раньше я боялся говорить, но теперь вижу в английском рабочий инструмент." },
                { en: "My goal for next year is fluency: I have decided to read one technical article a week and to speak English with foreign colleagues whenever I can.", ru: "Моя цель на следующий год — беглость: я решил читать одну техническую статью в неделю и говорить по-английски с иностранными коллегами при любой возможности." }
              ],
              qs: [
                { q: "How many professional terms has the author learned?", options: ["About 60", "More than 600", "More than 6,000"], a: 1, explain: "more than six hundred professional terms." },
                { q: "What is the author's goal for next year?", options: ["To pass an exam", "To become fluent", "To move abroad"], a: 1, explain: "My goal for next year is fluency." }
              ]
            }
          ],
          quiz: [
            { type: "choice", q: "My main ___ for next year is to speak English fluently at work.", options: ["goal", "go", "going"], a: 0, tag: "Лексика", explain: "goal — цель." },
            { type: "gap", q: "___ is the key to learning a language. (Регулярность)", a: "consistency", tag: "Лексика", explain: "consistency — последовательность, регулярность." },
            { type: "choice", q: "I have been working on this project ___ March.", options: ["since", "for", "ago"], a: 0, tag: "Времена", explain: "since March." },
            { type: "gap", q: "By Friday, we ___ (to sign) the contract. (Future Perfect)", a: "will have signed", tag: "Времена", explain: "will have signed." },
            { type: "choice", q: "I used to ___ afraid of speaking English.", options: ["be", "being", "been"], a: 0, tag: "Конструкции", explain: "used to be — раньше был." },
            { type: "gap", q: "English opens new career ___ . (возможности)", a: "opportunities", accept: ["opportunity"], tag: "Лексика", explain: "opportunities — возможности." },
            { type: "translate", q: "Ежедневная практика даёт огромную разницу.", a: "Daily practice makes a big difference.", accept: ["daily practice makes a big difference", "everyday practice makes a big difference"], tag: "Перевод", explain: "make a difference — иметь значение, давать разницу." },
            { type: "choice", q: "Take time to ___ on what you have achieved.", options: ["reflect", "return", "react"], a: 0, tag: "Лексика", explain: "reflect on — поразмышлять о." }
          ]
        }
      ],
      exam: {
        title: "Финальный экзамен года",
        note: "20 заданий по всем темам года, 35 минут. Проходной балл — 70%. Ошибки попадут в «Повторение» — используйте их как финальный список тем для повторения.",
        items: [
          { type: "choice", q: "She ___ on site every morning.", options: ["work", "works", "working"], a: 1, tag: "Present Simple", explain: "She → works." },
          { type: "choice", q: "I ___ the report yesterday.", options: ["have sent", "sent", "send"], a: 1, tag: "Past Simple", explain: "yesterday → Past Simple: sent." },
          { type: "choice", q: "How long ___ you been working here?", options: ["have", "has", "are"], a: 0, tag: "Present Perfect Continuous", explain: "How long have you been working...?" },
          { type: "choice", q: "The wires ___ to the terminal block, so they are safe now.", options: ["are connected", "is connected", "connect"], a: 0, tag: "Пассив", explain: "Present Simple Passive: are connected." },
          { type: "choice", q: "Ten units ___ found to be defective during the inspection.", options: ["was", "were", "are"], a: 1, tag: "Пассив", explain: "Past Simple Passive: units → were found." },
          { type: "gap", q: "If the price were lower, we ___ (to sign) the contract today. (Second Conditional)", a: "would sign", tag: "Условные", explain: "If + Past Simple, would + глагол." },
          { type: "choice", q: "If the breaker ___, we will replace it.", options: ["trips", "will trip", "trip"], a: 0, tag: "Условные", explain: "После if — Present Simple: trips." },
          { type: "choice", q: "The supplier said that the panel ___ on Friday.", options: ["would be delivered", "will be delivered", "is delivered"], a: 0, tag: "Косвенная речь", explain: "will → would в косвенной речи." },
          { type: "gap", q: "By Friday, we ___ (to finish) the report. (Future Perfect)", a: "will have finished", tag: "Future Perfect", explain: "will have finished." },
          { type: "choice", q: "The engineer ___ designed this system will present it.", options: ["who", "which", "whose"], a: 0, tag: "Relative clauses", explain: "О людях → who." },
          { type: "choice", q: "You ___ touch a live conductor.", options: ["mustn't", "don't have to", "should"], a: 0, tag: "Модальные", explain: "Запрет → mustn't." },
          { type: "gap", q: "Don't start work without ___ (to isolate) the circuit.", a: "isolating", tag: "Герундий", explain: "without + V-ing." },
          { type: "gap", q: "The ___ is too high for this cable. (нагрузка)", a: "load", tag: "Лексика", explain: "load — нагрузка." },
          { type: "gap", q: "Our ___ line is 36,000 euros; we can't go lower. (предел цены)", a: "bottom", tag: "Лексика", explain: "bottom line — предел цены." },
          { type: "choice", q: "I'm ___ we can't offer a bigger discount.", options: ["afraid", "fear", "scared"], a: 0, tag: "Hedging", explain: "I'm afraid — вежливый отказ." },
          { type: "translate", q: "Не могли бы вы прислать нам обновлённое предложение?", a: "Could you please send us an updated quotation?", accept: ["could you please send us an updated quotation", "could you send us an updated quotation", "could you please send us an updated quote", "could you send us an updated quote"], tag: "Перевод", explain: "Could you please send us...?" },
          { type: "translate", q: "К пятнице мы подпишем договор.", a: "By Friday, we will have signed the contract.", accept: ["by friday we will have signed the contract", "we will have signed the contract by friday", "we'll have signed the contract by friday"], tag: "Перевод", explain: "by Friday + Future Perfect." },
          { type: "choice", q: "The project is ___ track to finish in June.", options: ["on", "in", "at"], a: 0, tag: "Лексика", explain: "on track — по плану." },
          { type: "gap", q: "The project is two weeks ___ schedule. (с отставанием)", a: "behind", tag: "Лексика", explain: "behind schedule." },
          { type: "translate", q: "Ожидается, что проект будет завершён в июле.", a: "The project is expected to be completed in July.", accept: ["the project is expected to be completed in july", "it is expected that the project will be completed in july"], tag: "Перевод", explain: "is expected to be completed." }
        ]
      },
      tips: [
        "Пройдите финальный экзамен без подсказок и постарайтесь набрать не меньше 85% — это ваш реальный уровень готовности.",
        "После экзамена вернитесь в «Повторение»: ошибки финального экзамена — это ваш личный список тем на следующий год.",
        "Не останавливайтесь: 15–20 минут английского в день (подкаст, статья, письмо коллеге) сохранят и приумножат результат года."
      ]
    }
  ],
  roadmap: []
};

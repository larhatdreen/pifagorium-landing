// Language translations
const translations = {
    ru: {
        // Navigation
        'logo': 'ПИФАГОРИУМ',
        'logo-alt': 'ПИФАГОРИУМ - Репетиторы в Новокузнецке',
        'nav-home': 'Главная',
        'nav-advantages': 'Преимущества',
        'nav-subjects': 'Направления',
        'nav-pricing': 'Условия',
        'nav-contact': 'Контакты',
        
        // Hero section
        'hero-title': 'Добро пожаловать в<br><span class="accent">ПИФАГОРИУМ</span>',
        'hero-subtitle': 'Репетиторское агентство нового поколения с инновационными методами обучения',
        'hero-cta': '🚀 Начать обучение',
        'stat-students': 'Учеников',
        'stat-teachers': 'Преподавателей',
        'stat-years': 'Лет опыта',
        
        // Advantages
        'advantages-title': 'Мы научим тебя любить учиться',
        'advantage-1-title': 'Опытные преподаватели',
        'advantage-1-desc': 'Наши репетиторы – это выпускники и студенты вузов, имеющие 80+ баллов за ЕГЭ',
        'advantage-2-title': 'Индивидуальный подход',
        'advantage-2-desc': 'Каждая программа адаптируется под потребности и цели конкретного ученика',
        'advantage-3-title': 'Гарантированный результат',
        'advantage-3-desc': 'Мы гарантируем улучшение знаний и повышение успеваемости наших учеников',
        'advantage-4-title': 'Гибкий график',
        'advantage-4-desc': 'Занятия проводятся в удобное для вас время, включая выходные и вечерние часы',
        'advantage-5-title': 'Онлайн и офлайн',
        'advantage-5-desc': 'Выберите формат обучения: очно или дистанционно через современные платформы',
        'advantage-6-title': 'Доступные цены',
        'advantage-6-desc': 'Качественное образование по справедливым ценам с возможностью гибкой оплаты',
        
        // Subjects
        'subjects-title': 'Наши направления',
        'subject-math': 'Математика',
        'subject-physics': 'Физика',
        'subject-chemistry': 'Химия',
        'subject-biology': 'Биология',
        'subject-russian': 'Русский язык',
        'subject-english': 'Английский язык',
        'subject-informatics': 'Информатика',
        'subject-literature': 'Литература',
        'subject-elementary': 'Начальные классы',
        
        // Teacher titles
        'math-title': 'Преподаватели математики',
        'physics-title': 'Преподаватели физики',
        'chemistry-title': 'Преподаватели химии',
        'biology-title': 'Преподаватели биологии',
        'russian-title': 'Преподаватели русского языка',
        'english-title': 'Преподаватели английского языка',
        'informatics-title': 'Преподаватели информатики',
        'literature-title': 'Преподаватели литературы',
        'elementary-title': 'Преподаватели начальных классов',
        
        // Teacher names
        'teacher-platonova': 'Платонова Наталья Эдуардовна',
        'teacher-larina': 'Ларина Алёна Сергеевна',
        'teacher-zaimenko': 'Заименко Арина Евгеньевна',
        'teacher-karavtseva': 'Каравцева Светлана Дмитриевна',
        'teacher-khomin': 'Хомин Артём Александрович',
        'teacher-ivanova': 'Иванова Софья Сергеевна',
        'teacher-oleynik': 'Олейник Екатерина Андреевна',
        'teacher-galkina': 'Галкина Вероника Евгеньевна',
        'teacher-belkova': 'Белькова Виктория Валерьевна',
        'teacher-morozova': 'Морозова Дарья Олеговна',
        'teacher-nesterenko': 'Нестеренко Иван Александрович',
        'teacher-vedishcheva': 'Ведищева София Сергеевна',
        'teacher-karacheva': 'Карачева Анастасия Сергеевна',
        'teacher-vlasova': 'Власова Анна Николаевна',
        'teacher-noname': 'NoName',
        
        // Teacher information labels
        'teacher-education': 'Образование',
        'teacher-experience': 'Опыт',
        'teacher-specialization': 'Специализация',
        'teacher-format': 'Формат занятий',
        'teacher-online': 'онлайн',
        'teacher-office-online': 'в офисе, онлайн',
        'teacher-office': 'в офисе',
        
        // Teacher specializations
        'spec-exam-prep': 'подготовка к экзаменам',
        'spec-elementary': 'младшие классы',
        'spec-algebra-geometry': 'алгебра, геометрия, подготовка к экзаменам',
        'spec-ege-oge': 'подготовка к ЕГЭ, ОГЭ, итоговому сочинению',
        'spec-school-program': 'помощь в усвоении школьной программы для 5-11 классов',
        'spec-school-program-1-9': 'помощь в усвоении школьной программы для 1 – 9 классов, разговорный английский',
        'spec-ege-oge-5-11': 'подготовка к ЕГЭ, ОГЭ, работа по школьной программе для 5 - 11 классов',
        'spec-inorganic-chemistry': 'неорганическая химия',
        'spec-biology-exam': 'подготовка к ОГЭ, ЕГЭ',
        'spec-informatics-exam': 'подготовка к ОГЭ, ЕГЭ',
        'spec-physics-5-9': 'помощь в усвоении и закреплении материала по темам 5-9 класса',
        'spec-elementary-prep': 'подготовка к школе, русский, математика',
        
        // Educational institutions
        'edu-kgpi-kemgu': 'КГПИ КемГУ',
        'edu-tgu': 'ТГУ',
        'edu-sfu': 'Сибирский Федеральный Университет',
        'edu-tgpu': 'ТГПУ',
        
        // Teacher qualifications
        'qual-math-info': 'Учитель математики и информатики',
        'qual-math-physics': 'Учитель математики и физики',
        'qual-russian-lit': 'Учитель русского языка и литературы',
        'qual-chemistry-bio': 'Учитель химии и биологии',
        'qual-physics-math': 'Учитель физики и математики',
        'qual-elementary': 'Начальное образование',
        'qual-economics': 'Экономика. Бизнес аналитика',
        'qual-linguistics': 'факультет лингвистики',
        
        // Work experience
        'exp-5-years': 'Успешно готовит учеников к ОГЭ и ЕГЭ более 5 лет',
        'exp-97-school': 'Действующий учитель по математике в 97 школе',
        'exp-ege-land': 'Имеет опыт работы в онлайн школе «ЕГЭЛЭНД»',
        'exp-tutor': 'Опытный репетитор по математике',
        'exp-young-specialist': 'Молодой специалист, способный быстро найти общий язык с учениками и сделать уроки яркими и эффективными',
        'exp-34-school': 'Действующий учитель по русскому языку в 34 школе (опыт работы: 4 года)',
        'exp-skyeng': 'Два года преподавала английский язык в онлайн школе Skyeng',
        'exp-11-lyceum': 'Действующий учитель химии и биологии в 11 лицее',
        'exp-4-years': 'Успешно готовит учеников к ОГЭ, ЕГЭ более 4 лет',
        'exp-high-scores': 'Успешно сдала ЕГЭ и ОГЭ на высокие баллы, знает все тонкости экзамена по информатике',
        'exp-26-school': 'Действующий учитель начальных классов в 26 школе (опыт работы: 4 года)',
        'exp-erudit': 'Имеет опыт работы в интеллектуальном клубе «Эрудит» репетитором по русскому языку, репетитором начальных классов. Работала с детьми с ОВЗ',
        'exp-elementary-tutor': 'Репетитор начальных классов',
        'exp-ovz': 'Работала с детьми с ОВЗ',
        
        // Graduation years
        'year-2023': '2023г.',
        'year-2024': '2024г.',
        'year-2025': '2025г.',
        'year-2026': '2026г.',
        'year-2027': '2027г.',
        
        // Pricing
        'pricing-individual-title': 'Индивидуальные занятия',
        'pricing-oge-title-1': 'Мини-группа',
        'pricing-oge-title-2': 'ОГЭ',
        'pricing-ege-title-1': 'Мини-группа',
        'pricing-ege-title-2': 'ЕГЭ',
        'pricing-per-hour': '/час',
        'pricing-per-month': '/месяц',
        
        // Pricing features
        'pricing-individual-1': 'Индивидуальный подход',
        'pricing-individual-2': 'Гибкое расписание',
        'pricing-individual-3': 'Занятие – 60 минут',
        'pricing-individual-4': 'Онлайн/оффлайн формат',
        'pricing-oge-1': 'Группы по 2 – 4 человека',
        'pricing-oge-2': '8 занятий по 60 мин',
        'pricing-oge-3': 'Онлайн/оффлайн формат',
        'pricing-oge-4': 'Абонемент на месяц',
        'pricing-ege-1': 'Группы по 2 – 4 человека',
        'pricing-ege-2': '8 занятий по 1,5 часа',
        'pricing-ege-3': 'Онлайн формат',
        'pricing-ege-4': 'Абонемент на месяц',
        
        // Contact info
        'contact-email': 'Email',
        'contact-working-hours': 'Часы работы',
        'contact-working-schedule': 'пн - сб 10.00 - 20.00',
        
        // FAQ answers
        'faq-price-answer': 'Стоимость зависит от формата: индивидуальные занятия - 1000₽/час, занятие в мини-группе по подготовке к ОГЭ – 650р/час, занятие в мини-группе по подготовке к ЕГЭ – 800р/1,5 час. Первое занятие со скидкой 50%!',
        'faq-guarantee-answer': 'Да! Мы гарантируем улучшение знаний и повышение успеваемости. Если результат не устроит - вернём деньги.',
        'elementary-title': 'Преподаватели начальных классов',
        
        // Pricing
        'pricing-title': 'Условия сотрудничества',
        'pricing-individual-title': 'Индивидуальные занятия',
        'pricing-group-title': 'Групповые занятия',
        'pricing-intensive-title': 'Интенсивные курсы',
        'pricing-per-hour': '/час',
        'pricing-per-month': '/месяц',
        'pricing-individual-1': 'Индивидуальный подход',
        'pricing-individual-2': 'Гибкое расписание',
        'pricing-individual-3': 'Занятие – 60 минут',
        'pricing-individual-4': 'Онлайн/оффлайн формат',
        'pricing-group-1': 'Группы до 4 человек',
        'pricing-group-2': 'Интерактивное обучение',
        'pricing-group-3': 'Доступная цена',
        'pricing-group-4': 'Мотивация в группе',
        'pricing-intensive-1': 'Подготовка к экзаменам',
        'pricing-intensive-2': '8 занятий в месяц',
        'pricing-intensive-3': 'Пробные тесты',
        'pricing-intensive-4': 'Гарантия результата',
        'how-we-work-title': 'Как мы работаем',
        'step-1-title': 'Консультация',
        'step-1-desc': 'Бесплатная консультация для определения уровня и целей',
        'step-2-title': 'Подбор преподавателя',
        'step-2-desc': 'Выбираем идеального репетитора под ваши потребности',
        'step-3-title': 'Пробное занятие',
        'step-3-desc': 'Первое занятие со скидкой 50% для знакомства',
        'step-4-title': 'Регулярные занятия',
        'step-4-desc': 'Систематическое обучение с отслеживанием прогресса',
        
        // Contact
        'contact-title': '🎯 Получить супер результат',
        'contact-subtitle': 'Запишитесь на бесплатную консультацию и получите персональный план обучения',
        'form-title': '🔥 Забронировать место',
        'form-subtitle': 'Заполните форму и получите скидку 50% на первое занятие!',
        'form-name': 'Ваше имя',
        'form-phone': 'Номер телефона',
        'form-subject': 'Предмет для изучения',
        'form-select-subject': 'Выберите предмет',
        'form-message': 'Дополнительная информация',
        'form-submit': '💎 Получить скидку 50%',
        'form-name-placeholder': 'Введите ваше имя',
        'form-phone-placeholder': '+7 (999) 123-45-67',
        'form-message-placeholder': 'Расскажите о ваших целях и текущем уровне знаний...',
        'benefit-1': 'Бесплатная консультация и тестирование',
        'benefit-2': 'Персональный план обучения',
        'benefit-3': 'Гарантия результата или возврат денег',
        'benefit-4': 'Первое занятие со скидкой 50%',
        'contact-phone': 'Телефон',
        'contact-telegram': 'Telegram',
        'contact-email': 'Email',
        'contact-hours': 'Часы работы',
        'contact-hours-time': 'Пн-Вс: 9:00 - 21:00',
        
        // Motivation Section
        'motivation-title': 'Мы научим тебя любить учиться ♥',
        'motivation-text-1': 'У знаний нет границ. Они помогают поверить в свои силы. Стать лучше.',
        'motivation-text-2': 'Внешне и внутренне. Чувствовать каждую формулу и преображать мир вокруг. Находить друзей и раскрепощаться. Ведь ученики - это семья, ритм жизни которой задает стремление к знаниям. Не важно, какой предмет ты изучаешь. Главное - двигайся вперед.',
        'motivation-text-3': 'Мы будем рады принять вас в нашу семью. Давайте вместе чувствовать радость открытий, импровизировать, познавать новые горизонты, радоваться успехам, ловить восхищенные взгляды и дарить улыбку.',
        'motivation-text-4': 'Давайте создавать истории успеха. Вместе.',
        'stat-success': 'Успешность сдачи ЕГЭ',
        
        // Inspiration Section
        'inspiration-title': '💫 Вдохновение к знаниям',
        'inspiration-text-1': 'Каждый ученик уникален. Мы верим, что в каждом человеке заложен огромный потенциал, который нужно лишь правильно раскрыть. Наша задача - не просто передать знания, а зажечь искру любознательности, которая будет гореть всю жизнь.',
        'inspiration-text-2': 'Образование - это не гонка, это путешествие. Путешествие к самому себе, к своим мечтам и целям. Мы создаем атмосферу, где ошибки становятся ступенями к успеху, а трудности - возможностями для роста.',
        'inspiration-text-3': '"Скажи мне - и я забуду, покажи мне - и я запомню, дай мне сделать - и я пойму." Этот древний принцип лежит в основе нашей методики. Мы не просто учим, мы вдохновляем на самостоятельные открытия.',
        
        // FAQ Section
        'faq-title': 'Остались вопросы?',
        'faq-question-1': 'Какая стоимость занятий?',
        'faq-answer-1': 'Стоимость зависит от формата: индивидуальные занятия - 1500₽/час, групповые - 800₽/час, интенсивные курсы - 15000₽/месяц. Первое занятие со скидкой 50%!',
        'faq-question-2': 'Можно ли заниматься онлайн?',
        'faq-answer-2': 'Конечно! Мы проводим занятия как очно, так и дистанционно через современные платформы. Качество обучения не страдает - у нас есть все необходимые инструменты для эффективного онлайн-обучения.',
        'faq-question-3': 'Как проходит подбор преподавателя?',
        'faq-answer-3': 'Мы учитываем ваши цели, уровень знаний, личностные особенности и предпочтения в стиле обучения. После бесплатной консультации подбираем идеального преподавателя именно для вас.',
        'faq-question-4': 'Есть ли гарантия результата?',
        'faq-answer-4': 'Да! Мы гарантируем улучшение знаний и повышение успеваемости. Если результат не устроит - вернём деньги. 95% наших учеников успешно сдают ЕГЭ.',
        'faq-question-5': 'Сколько учеников в группе?',
        'faq-answer-5': 'В групповых занятиях максимум 4 человека. Это оптимальное количество для качественного обучения, где каждый получает достаточно внимания преподавателя.',
        'faq-question-6': 'Можно ли изменить расписание?',
        'faq-answer-6': 'Конечно! У нас гибкое расписание. Занятия можно перенести, если предупредить за 24 часа. Работаем даже в выходные и вечерние часы.',

        // Founder
        'founder-title': 'История создательницы',
        'founder-name': 'Наталья Эдуардовна',
        'founder-story-1': 'В 2019 году, будучи опытным педагогом с многолетним стажем, Наталья Эдуардовна решила создать нечто особенное в мире образования. Вдохновленная философией древнегреческих мыслителей, она основала агентство "Пифагор".',
        'founder-story-2': 'Начав с небольшой группы преподавателей и горстки учеников, Наталья верила в силу индивидуального подхода и качественного образования. Её мечтой было создать место, где каждый ученик сможет раскрыть свой потенциал.',
        'founder-story-3': 'За пять лет работы агентство выросло в команду из более чем 50 преподавателей, которые помогли сотням учеников достичь своих целей. Принципы качества, индивидуальности и результативности остаются неизменными с первого дня.',
        'founder-story-4': '"Образование - это не просто передача знаний, это искусство пробуждения любознательности и стремления к совершенству", - говорит Наталья.',
        'founder-achievement-1': 'Магистр педагогических наук',
        'founder-achievement-2': 'Участница всероссийского конкурса «Педагогический дебют»',
        'founder-achievement-3': 'Более 100 успешных выпускников',
        
        // Join Team Section
        'join-title': '🌟 Присоединяйтесь к команде <span class="brand-name">ПИФАГОРИУМ</span>',
        'join-desc-1': 'Мы растем и ищем талантливых преподавателей! Если вы разделяете нашу философию качественного образования и хотите помогать ученикам достигать своих целей, мы будем рады видеть вас в нашей команде.',
        'join-desc-2': 'В <span class="brand-name">ПИФАГОРИУМ</span> вы найдете не просто работу, а возможность реализовать свой педагогический потенциал в дружной команде единомышленников. Мы ценим профессионализм, креативность и искреннее желание помочь каждому ученику.',
        'join-benefits-title': '💎 Что мы предлагаем:',
        'benefit-salary': 'Достойная оплата труда',
        'benefit-schedule': 'Гибкий график работы',
        'benefit-team': 'Дружная команда',
        'benefit-growth': 'Профессиональный рост',
        'benefit-online': 'Онлайн и офлайн формат',
        'benefit-support': 'Методическая поддержка',
        'join-requirements-title': '📋 Требования:',
        'requirement-1': 'Высшее педагогическое или профильное образование',
        'requirement-2': 'Опыт преподавания (приветствуется, но не обязателен)',
        'requirement-3': 'Любовь к своему предмету и желание делиться знаниями',
        'requirement-4': 'Ответственность и пунктуальность',
        'requirement-5': 'Готовность к профессиональному развитию',
        'join-btn-phone': '📞 Позвонить сейчас',
        'join-btn-telegram': '💬 Написать в Telegram',

        // Privacy Policy
        'privacy-notice': 'Отправляя заявку, вы даете согласие на обработку персональных данных.',
        'privacy-link': 'Подробнее',
        'privacy-title': '📋 Политика конфиденциальности',
        'privacy-intro': 'Просим ознакомиться',
        'privacy-collection-title': 'Какая информация подлежит сбору',
        'privacy-collection-text': 'Сбору подлежат только сведения, обеспечивающие возможность поддержки обратной связи с пользователем.',
        'privacy-auto-data': 'Некоторые действия пользователей автоматически сохраняются в журналах сервера:',
        'privacy-ip': 'IP-адрес',
        'privacy-browser': 'данные о типе браузера, надстройках, времени запроса и т. д.',
        'privacy-usage-title': 'Как используется полученная информация',
        'privacy-usage-text': 'Сведения, предоставленные пользователем, используются для связи с ним, в том числе для направления уведомлений об изменении статуса заявки.',
        'privacy-management-title': 'Управление личными данными',
        'privacy-management-text': 'Личные данные доступны для просмотра, изменения и удаления в почтовом сервисе пользователя.',
        'privacy-backup': 'В целях предотвращения случайного удаления или повреждения данных информация хранится в резервных копиях в течение 7 дней и может быть восстановлена по запросу пользователя.',
        'privacy-third-party-title': 'Предоставление данных третьим лицам',
        'privacy-third-party-intro': 'Личные данные пользователей могут быть переданы лицам, не связанным с настоящим сайтом, если это необходимо:',
        'privacy-law': 'для соблюдения закона, нормативно-правового акта, исполнения решения суда',
        'privacy-fraud': 'для выявления или воспрепятствования мошенничеству',
        'privacy-technical': 'для устранения технических неисправностей в работе сайта',
        'privacy-government': 'для предоставления информации на основании запроса уполномоченных государственных органов',
        'privacy-sale': 'В случае продажи настоящего сайта пользователи должны быть уведомлены об этом не позднее чем за 10 дней до совершения сделки.',
        'privacy-security-title': 'Безопасность данных',
        'privacy-security-intro': 'Администрация сайта принимает все меры для защиты данных пользователей от несанкционированного доступа, в частности:',
        'privacy-updates': 'регулярное обновление служб и систем управления сайтом и его содержимым',
        'privacy-encryption': 'шифровка архивных копий ресурса',
        'privacy-checks': 'регулярные проверки на предмет наличия вредоносных кодов',
        'privacy-server': 'использование для размещения сайта виртуального выделенного сервера',
        'privacy-collection-policy-title': 'Сбор информации',
        'privacy-no-auto-collection': 'Мы не собираем личную информацию о Вас с сайта, когда Вы заходите на сайт. Вы можете анонимно просматривать сайт.',
        'privacy-voluntary': 'Единственная личная информация о Вас, которую мы получаем, это те данные, которые Вы добровольно заполняете при заполнении форм.',
        'privacy-form-data': 'При заполнении форм на сайте у Вас запросят персональную информацию, такую как имя, номер телефона, электронную почту',
        'privacy-voluntary-provision': 'Предоставление такой информации в ответ на запрос осуществляется Вами исключительно добровольно',
        'privacy-usage-purpose': 'Предоставленная Вами информация используется для того, чтобы оказать Вам те услуги, которые Вы сами запрашиваете',
        'privacy-accept': 'Понятно',
        'benefit-1': 'Бесплатная консультация и тестирование',
        'benefit-2': 'Персональный план обучения',
        'benefit-3': 'Гарантия результата или возврат денег',
        'benefit-4': 'Первое занятие со скидкой 50%',
        
        // Form validation errors
        'error-name-short': 'Имя должно содержать минимум 2 символа',
        'error-name-long': 'Имя не может быть длиннее 48 символов',
        'error-phone-empty': 'Введите номер телефона',
        'error-phone-incomplete': 'Введите полный номер телефона',
        'error-phone-format': 'Формат: +7 (999) 123-45-67',
        'error-subject-empty': 'Выберите предмет для изучения',
        'error-message-long': 'Дополнительная информация не может быть длиннее 150 символов',
        
        'all-rights-reserved': 'Все права защищены',

        // Footer
        'footer-contact-title': 'Присоединяйтесь к нашей образовательной семье:',
        'footer-address-title': 'г. Новокузнецк',
        'footer-address-center': 'Центр',
        'footer-address-street': 'пр. Металлургов, 21, 3 этаж'
    },
    
    en: {
        // Navigation
        'logo': 'PIFAGORIUM',
        'logo-alt': 'PIFAGORIUM - Tutors in Novokuznetsk',
        'nav-home': 'Home',
        'nav-advantages': 'Advantages',
        'nav-subjects': 'Subjects',
        'nav-pricing': 'Pricing',
        'nav-contact': 'Contact',
        
        // Hero section
        'hero-title': 'Welcome to<br><span class="accent brand-name">PIFAGORIUM</span>',
        'hero-subtitle': 'Next-generation tutoring agency with innovative learning methods',
        'hero-cta': '🚀 Start Learning',
        'stat-students': 'Satisfied Students',
        'stat-teachers': 'Experienced Teachers', 
        'stat-years': 'Years of Successful Work',
        'stat-success': 'EGE Success Rate',
        
        // Motivation Section
        'motivation-title': 'We will teach you to love learning ♥',
        'motivation-text-1': 'Knowledge has no boundaries. It helps to believe in your strength. Become better.',
        'motivation-text-2': 'Externally and internally. Feel every formula and transform the world around. Find friends and loosen up. After all, students are a family whose rhythm of life is set by the pursuit of knowledge. It doesn\'t matter what subject you study. The main thing is to move forward.',
        'motivation-text-3': 'We will be happy to welcome you into our family. Let\'s feel the joy of discovery together, improvise, explore new horizons, rejoice in successes, catch admiring glances and give smiles.',
        'motivation-text-4': 'Let\'s create success stories. Together.',
        
        // Inspiration Section
        'inspiration-title': '💫 Inspiration for Knowledge',
        'inspiration-text-1': 'Every student is unique. We believe that every person has enormous potential that just needs to be properly unlocked. Our task is not just to transfer knowledge, but to ignite a spark of curiosity that will burn for life.',
        'inspiration-text-2': 'Education is not a race, it\'s a journey. A journey to yourself, to your dreams and goals. We create an atmosphere where mistakes become steps to success, and difficulties become opportunities for growth.',
        'inspiration-text-3': '"Tell me and I will forget, show me and I will remember, let me do and I will understand." This ancient principle is the basis of our methodology. We don\'t just teach, we inspire independent discoveries.',
        
        // Advantages
        'advantages-title': 'We will teach you to love learning',
        'advantage-1-title': 'Experienced Teachers',
        'advantage-1-desc': 'Our tutors are university graduates and students with 80+ points on the Unified State Exam',
        'advantage-2-title': 'Individual Approach',
        'advantage-2-desc': 'Each program is adapted to the needs and goals of a specific student',
        'advantage-3-title': 'Guaranteed Result',
        'advantage-3-desc': 'We guarantee improvement in knowledge and academic performance of our students',
        'advantage-4-title': 'Flexible Schedule',
        'advantage-4-desc': 'Classes are held at your convenience, including weekends and evenings',
        'advantage-5-title': 'Online and Offline',
        'advantage-5-desc': 'Choose your learning format: in-person or remotely via modern platforms',
        'advantage-6-title': 'Affordable Prices',
        'advantage-6-desc': 'Quality education at fair prices with flexible payment options',
        
        // Subjects
        'subjects-title': 'Our Subjects',
        'subject-math': 'Mathematics',
        'subject-physics': 'Physics',
        'subject-chemistry': 'Chemistry',
        'subject-biology': 'Biology',
        'subject-russian': 'Russian Language',
        'subject-english': 'English Language',
        'subject-informatics': 'Informatics',
        'subject-literature': 'Literature',
        'subject-elementary': 'Elementary Classes',
        
        // Teacher titles
        'math-title': 'Mathematics Teachers',
        'physics-title': 'Physics Teachers',
        'chemistry-title': 'Chemistry Teachers',
        'biology-title': 'Biology Teachers',
        'russian-title': 'Russian Language Teachers',
        'english-title': 'English Language Teachers',
        'informatics-title': 'Informatics Teachers',
        'literature-title': 'Literature Teachers',
        'elementary-title': 'Elementary Classes Teachers',
        
        // Teacher names
        'teacher-platonova': 'Platonova Natalya Eduardovna',
        'teacher-larina': 'Larina Alyona Sergeevna',
        'teacher-zaimenko': 'Zaimenko Arina Evgenievna',
        'teacher-karavtseva': 'Karavtseva Svetlana Dmitrievna',
        'teacher-khomin': 'Khomin Artem Alexandrovich',
        'teacher-ivanova': 'Ivanova Sofia Sergeevna',
        'teacher-oleynik': 'Oleynik Ekaterina Andreevna',
        'teacher-galkina': 'Galkina Veronika Evgenievna',
        'teacher-belkova': 'Belkova Victoria Valeryevna',
        'teacher-morozova': 'Morozova Darya Olegovna',
        'teacher-nesterenko': 'Nesterenko Ivan Alexandrovich',
        'teacher-vedishcheva': 'Vedishcheva Sofia Sergeevna',
        'teacher-karacheva': 'Karacheva Anastasia Sergeevna',
        'teacher-vlasova': 'Vlasova Anna Nikolaevna',
        'teacher-noname': 'NoName',
        
        // Teacher information labels
        'teacher-education': 'Education',
        'teacher-experience': 'Experience',
        'teacher-specialization': 'Specialization',
        'teacher-format': 'Lesson Format',
        'teacher-online': 'online',
        'teacher-office-online': 'in office, online',
        'teacher-office': 'in office',
        
        // Teacher specializations
        'spec-exam-prep': 'exam preparation',
        'spec-elementary': 'elementary classes',
        'spec-algebra-geometry': 'algebra, geometry, exam preparation',
        'spec-ege-oge': 'EGE, OGE, final essay preparation',
        'spec-school-program': 'help with school program for grades 5-11',
        'spec-school-program-1-9': 'help with school program for grades 1-9, conversational English',
        'spec-ege-oge-5-11': 'EGE, OGE preparation, school program work for grades 5-11',
        'spec-inorganic-chemistry': 'inorganic chemistry',
        'spec-biology-exam': 'OGE, EGE preparation',
        'spec-informatics-exam': 'OGE, EGE preparation',
        'spec-physics-5-9': 'help in mastering and consolidating material on topics of grades 5-9',
        'spec-elementary-prep': 'school preparation, Russian, mathematics',
        
        // Educational institutions
        'edu-kgpi-kemgu': 'KGPI KemSU',
        'edu-tgu': 'TSU',
        'edu-sfu': 'Siberian Federal University',
        'edu-tgpu': 'TSPU',
        
        // Teacher qualifications
        'qual-math-info': 'Mathematics and Informatics Teacher',
        'qual-math-physics': 'Mathematics and Physics Teacher',
        'qual-russian-lit': 'Russian Language and Literature Teacher',
        'qual-chemistry-bio': 'Chemistry and Biology Teacher',
        'qual-physics-math': 'Physics and Mathematics Teacher',
        'qual-elementary': 'Elementary Education',
        'qual-economics': 'Economics. Business Analytics',
        'qual-linguistics': 'Faculty of Linguistics',
        
        // Work experience
        'exp-5-years': 'Successfully prepares students for OGE and EGE for more than 5 years',
        'exp-97-school': 'Currently working as a mathematics teacher at school 97',
        'exp-ege-land': 'Has experience working at online school "EGELAND"',
        'exp-tutor': 'Experienced mathematics tutor',
        'exp-young-specialist': 'Young specialist, able to quickly find common ground with students and make lessons bright and effective',
        'exp-34-school': 'Currently working as a Russian language teacher at school 34 (work experience: 4 years)',
        'exp-skyeng': 'Taught English for two years at online school Skyeng',
        'exp-11-lyceum': 'Currently working as a chemistry and biology teacher at lyceum 11',
        'exp-4-years': 'Successfully prepares students for OGE, EGE for more than 4 years',
        'exp-high-scores': 'Successfully passed EGE and OGE with high scores, knows all the intricacies of the informatics exam',
        'exp-26-school': 'Currently working as an elementary school teacher at school 26 (work experience: 4 years)',
        'exp-erudit': 'Has experience working at intellectual club "Erudite" as a Russian language tutor, elementary school tutor. Worked with children with special needs',
        'exp-elementary-tutor': 'Elementary school tutor',
        'exp-ovz': 'Worked with children with special needs',
        
        // Graduation years
        'year-2023': '2023',
        'year-2024': '2024',
        'year-2025': '2025',
        'year-2026': '2026',
        'year-2027': '2027',
        
        'elementary-title': 'Elementary Classes Teachers',
        
        // Pricing
        'pricing-title': 'Terms of Cooperation',
        'pricing-individual-title': 'Individual Lessons',
        'pricing-oge-title-1': 'Mini-Group',
        'pricing-oge-title-2': 'OGE',
        'pricing-ege-title-1': 'Mini-Group',
        'pricing-ege-title-2': 'USE',
        'pricing-per-hour': '/hour',
        'pricing-per-month': '/month',
        'pricing-individual-1': 'Individual approach',
        'pricing-individual-2': 'Flexible schedule',
        'pricing-individual-3': 'Lesson – 60 minutes',
        'pricing-individual-4': 'Online/offline format',
        'pricing-oge-1': 'Groups of 2-4 people',
        'pricing-oge-2': '8 lessons of 60 min',
        'pricing-oge-3': 'Online/offline format',
        'pricing-oge-4': 'Monthly subscription',
        'pricing-ege-1': 'Groups of 2-4 people',
        'pricing-ege-2': '8 lessons of 1.5 hours',
        'pricing-ege-3': 'Online format',
        'pricing-ege-4': 'Monthly subscription',
        'how-we-work-title': 'How We Work',
        'step-1-title': 'Consultation',
        'step-1-desc': 'Free consultation to determine level and goals',
        'step-2-title': 'Teacher Selection',
        'step-2-desc': 'We choose the perfect tutor for your needs',
        'step-3-title': 'Trial Lesson',
        'step-3-desc': 'First lesson with 50% discount for acquaintance',
        'step-4-title': 'Regular Lessons',
        'step-4-desc': 'Systematic learning with progress tracking',
        
        // Contact
        'contact-title': '🎯 Get super results',
        'contact-subtitle': 'Sign up for a free consultation and get a personal learning plan',
        'form-name': 'Name',
        'form-phone': 'Phone',
        'form-subject': 'Subject',
        'form-select-subject': 'Select subject',
        'form-message': 'Message',
        'form-submit': 'Submit Application',
        'form-name-placeholder': 'Enter your name',
        'form-phone-placeholder': '+7 (999) 123-45-67',
        'form-message-placeholder': 'Tell us about your goals and current knowledge level...',
        'form-title': '🔥 Book a place',
        'form-subtitle': 'Fill out the form and get a 50% discount on your first lesson!',
        'contact-phone': 'Phone',
        'contact-telegram': 'Telegram',
        'contact-email': 'Email',
        'contact-working-hours': 'Working Hours',
        'contact-working-schedule': 'Mon-Sat: 10:00 - 20:00',
        'contact-hours': 'Working Hours',
        'contact-hours-time': 'Mon-Sun: 9:00 - 21:00',
        
        // Founder
        'founder-title': 'Founder\'s Story',
        'founder-name': 'Natalya Alexandrovna',
        'founder-story-1': 'In 2019, being an experienced teacher with many years of experience, Natalya Alexandrovna decided to create something special in the world of education. Inspired by the philosophy of ancient Greek thinkers, she founded the "Pythagoras" agency.',
        'founder-story-2': 'Starting with a small group of teachers and a handful of students, Natalya believed in the power of individual approach and quality education. Her dream was to create a place where every student could unlock their potential.',
        'founder-story-3': 'Over five years of work, the agency has grown into a team of more than 50 teachers who have helped hundreds of students achieve their goals. The principles of quality, individuality and effectiveness remain unchanged from day one.',
        'founder-story-4': '"Education is not just the transfer of knowledge, it is the art of awakening curiosity and striving for excellence," says Natalya.',
        'founder-achievement-1': 'Master of Pedagogical Sciences',
        'founder-achievement-2': 'Participant of the All-Russian competition "Pedagogical Debut"',
        'founder-achievement-3': 'More than 100 successful graduates',
        
        // Join Team Section
        'join-title': '🌟 Join the <span class="brand-name">PIFAGORIUM</span> team',
        'join-desc-1': 'We are growing and looking for talented teachers! If you share our philosophy of quality education and want to help students achieve their goals, we will be happy to see you on our team.',
        'join-desc-2': 'At <span class="brand-name">PIFAGORIUM</span> you will find not just a job, but an opportunity to realize your pedagogical potential in a friendly team of like-minded people. We value professionalism, creativity and a sincere desire to help every student.',
        'join-benefits-title': '💎 What we offer:',
        'benefit-salary': 'Decent salary',
        'benefit-schedule': 'Flexible work schedule',
        'benefit-team': 'Friendly team',
        'benefit-growth': 'Professional growth',
        'benefit-online': 'Online and offline format',
        'benefit-support': 'Methodological support',
        'join-requirements-title': '📋 Requirements:',
        'requirement-1': 'Higher pedagogical or specialized education',
        'requirement-2': 'Teaching experience (welcome, but not required)',
        'requirement-3': 'Love for your subject and desire to share knowledge',
        'requirement-4': 'Responsibility and punctuality',
        'requirement-5': 'Readiness for professional development',
        'join-btn-phone': '📞 Call now',
        'join-btn-telegram': '💬 Write to Telegram',
        
        // FAQ Section
        'faq-title': 'Any questions?',
        'faq-question-1': 'What is the cost of lessons?',
        'faq-answer-1': 'The cost depends on the format: individual lessons - 1000₽/hour, lesson in mini-group for OGE preparation – 650₽/hour, lesson in mini-group for EGE preparation – 800₽/1.5 hour. First lesson with 50% discount!',
        'faq-question-2': 'Can I study online?',
        'faq-answer-2': 'Of course! We conduct classes both in person and remotely through modern platforms. The quality of education does not suffer - we have all the necessary tools for effective online learning.',
        'faq-question-3': 'How does teacher selection work?',
        'faq-answer-3': 'We take into account your goals, level of knowledge, personal characteristics and preferences in learning style. After a free consultation, we select the perfect teacher for you.',
        'faq-question-4': 'Is there a guarantee of results?',
        'faq-answer-4': 'Yes! We guarantee improvement in knowledge and academic performance. If you are not satisfied with the result, we will refund your money.',
        'faq-question-5': 'How many students are in a group?',
        'faq-answer-5': 'Group classes have a maximum of 4 people. This is the optimal number for quality learning, where everyone gets enough attention from the teacher.',
        'faq-question-6': 'Can I change the schedule?',
        'faq-answer-6': 'Of course! We have a flexible schedule. Classes can be rescheduled if you notify us 24 hours in advance. We work even on weekends and evenings.',

        // Privacy Policy
        'privacy-notice': 'By submitting the application, you consent to the processing of personal data.',
        'privacy-link': 'Details',
        'privacy-title': '📋 Privacy Policy',
        'privacy-intro': 'Please read',
        'privacy-collection-title': 'What information is collected',
        'privacy-collection-text': 'Only information that provides the ability to maintain feedback with the user is collected.',
        'privacy-auto-data': 'Some user actions are automatically saved in server logs:',
        'privacy-ip': 'IP address',
        'privacy-browser': 'browser type data, add-ons, request time, etc.',
        'privacy-usage-title': 'How the information is used',
        'privacy-usage-text': 'Information provided by the user is used to communicate with them, including to send notifications about changes in application status.',
        'privacy-management-title': 'Personal data management',
        'privacy-management-text': 'Personal data is available for viewing, modification and deletion in the user\'s email service.',
        'privacy-backup': 'To prevent accidental deletion or damage to data, information is stored in backup copies for 7 days and can be restored at the user\'s request.',
        'privacy-third-party-title': 'Providing data to third parties',
        'privacy-third-party-intro': 'Users\' personal data may be transferred to persons not related to this site if it is necessary:',
        'privacy-law': 'to comply with the law, regulatory act, execution of a court decision',
        'privacy-fraud': 'to detect or prevent fraud',
        'privacy-technical': 'to eliminate technical malfunctions in the site',
        'privacy-government': 'to provide information based on a request from authorized government agencies',
        'privacy-sale': 'In case of sale of this site, users must be notified of this no later than 10 days before the transaction.',
        'privacy-security-title': 'Data security',
        'privacy-security-intro': 'The site administration takes all measures to protect user data from unauthorized access, in particular:',
        'privacy-updates': 'regular updating of services and site management systems and its content',
        'privacy-encryption': 'encryption of archive copies of the resource',
        'privacy-checks': 'regular checks for malicious code',
        'privacy-server': 'using a virtual dedicated server to host the site',
        'privacy-collection-policy-title': 'Information collection',
        'privacy-no-auto-collection': 'We do not collect personal information about you from the site when you visit the site. You can browse the site anonymously.',
        'privacy-voluntary': 'The only personal information about you that we receive is the data that you voluntarily fill in when filling out forms.',
        'privacy-form-data': 'When filling out forms on the site, you will be asked for personal information such as name, phone number, email',
        'privacy-voluntary-provision': 'Providing such information in response to a request is done by you exclusively voluntarily',
        'privacy-usage-purpose': 'The information you provide is used to provide you with the services that you yourself request',
        'privacy-accept': 'Understood',
        'benefit-1': 'Free consultation and testing',
        'benefit-2': 'Personal learning plan',
        'benefit-3': 'Result guarantee or money back',
        'benefit-4': 'First lesson with 50% discount',
        
        // Form validation errors
        'error-name-short': 'Name must contain at least 2 characters',
        'error-name-long': 'Name cannot be longer than 48 characters',
        'error-phone-empty': 'Enter phone number',
        'error-phone-incomplete': 'Enter complete phone number',
        'error-phone-format': 'Format: +7 (999) 123-45-67',
        'error-subject-empty': 'Select a subject to study',
        'error-message-long': 'Additional information cannot be longer than 150 characters',
        
        // Footer
        'footer-contact-title': 'Join our educational family:',
        'footer-address-title': 'Novokuznetsk',
        'footer-address-center': 'Center',
        'footer-address-street': 'Metallurgov Ave., 21, 3rd floor',
        'all-rights-reserved': 'All rights reserved'
    }
};

// Current language
let currentLang = 'ru';

// DOM Elements
const langButtons = document.querySelectorAll('.lang-btn');
const subjectIcons = document.querySelectorAll('.subject-icon');
const subjectContents = document.querySelectorAll('.subject-content');
const subjectsIcons = document.querySelector('.subjects-icons');
const contactForm = document.getElementById('contactForm');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('.nav');

// Language switching functionality
function switchLanguage(lang) {
    currentLang = lang;
    
    const languageToggle = document.querySelector('.language-toggle');
    
    // Update language buttons
    langButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });
    
    // Update toggle background animation
    if (languageToggle) {
        if (lang === 'en') {
            languageToggle.classList.add('en-active');
        } else {
            languageToggle.classList.remove('en-active');
        }
    }
    
    // Update all text elements
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.innerHTML = translations[lang][key];
            }
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-placeholder]').forEach(element => {
        const key = element.getAttribute('data-placeholder');
        if (translations[lang] && translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });
    
    // Update alt attributes
    document.querySelectorAll('[data-alt]').forEach(element => {
        const key = element.getAttribute('data-alt');
        if (translations[lang] && translations[lang][key]) {
            element.alt = translations[lang][key];
        }
    });
    
    // Update document language
    document.documentElement.lang = lang;
}

// Subject switching functionality
function switchSubject(subjectId) {
    const subjectsContent = document.querySelector('.subjects-content');
    const subjectsContainer = document.querySelector('.subjects-container');
    
    // Remove active class from all icons and contents
    subjectIcons.forEach(icon => icon.classList.remove('active'));
    subjectContents.forEach(content => content.classList.remove('active'));
    
    // Add active class to selected icon and content
    const selectedIcon = document.querySelector(`[data-subject="${subjectId}"]`);
    const selectedContent = document.getElementById(subjectId);
    
    if (selectedIcon && selectedContent) {
        selectedIcon.classList.add('active');
        selectedContent.classList.add('active');
        
        // Show teachers container with animation
        subjectsContent.classList.add('show');
        subjectsIcons.classList.add('show-teachers');
        subjectsContainer.classList.add('with-teachers');
        subjectsContainer.classList.remove('centered');
        
        // Add slide-in animation
        setTimeout(() => {
            selectedContent.style.animation = 'slideInRight 0.6s ease';
        }, 100);
    }
}

// Smooth scrolling functionality
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const sectionTop = section.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

// Form validation and submission functionality
function validateForm() {
    let isValid = true;
    
    // Clear all previous errors
    clearAllErrors();
    
    // Validate name
    const name = document.getElementById('name').value.trim();
    if (name.length < 2) {
        showError('name-error', translations[currentLang]['error-name-short']);
        isValid = false;
    } else if (name.length > 48) {
        showError('name-error', translations[currentLang]['error-name-long']);
        isValid = false;
    }
    
    // Validate phone
    const phone = document.getElementById('phone').value.trim();
    if (!phone) {
        showError('phone-error', translations[currentLang]['error-phone-empty']);
        isValid = false;
    } else if (phone.length < 18) {
        showError('phone-error', translations[currentLang]['error-phone-incomplete']);
        isValid = false;
    } else if (!/^\+7\s?\(\d{3}\)\s?\d{3}-\d{2}-\d{2}$/.test(phone)) {
        showError('phone-error', translations[currentLang]['error-phone-format']);
        isValid = false;
    }
    
    // Validate subject
    const subject = document.getElementById('subject').value;
    if (!subject) {
        showError('subject-error', translations[currentLang]['error-subject-empty']);
        isValid = false;
    }
    
    // Validate message (optional but check length if provided)
    const message = document.getElementById('message').value.trim();
    if (message && message.length > 150) {
        showError('message-error', translations[currentLang]['error-message-long']);
        isValid = false;
    }
    
    return isValid;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.classList.remove('show');
        element.textContent = '';
    });
}

function clearErrorOnFocus(inputId) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(inputId.replace('name', 'name-error').replace('phone', 'phone-error').replace('subject', 'subject-error').replace('message', 'message-error'));
    
    if (input && errorElement) {
        // Очищаем ошибку при фокусе
        input.addEventListener('focus', () => {
            errorElement.classList.remove('show');
        });
        
        // Валидируем при потере фокуса
        input.addEventListener('blur', () => {
            validateField(inputId);
        });
    }
}

function validateField(fieldId) {
    const input = document.getElementById(fieldId);
    const value = input.value.trim();
    
    switch(fieldId) {
        case 'name':
            if (value.length < 2) {
                showError('name-error', translations[currentLang]['error-name-short']);
            } else if (value.length > 48) {
                showError('name-error', translations[currentLang]['error-name-long']);
            }
            break;
            
        case 'phone':
            if (!value) {
                showError('phone-error', translations[currentLang]['error-phone-empty']);
            } else if (value.length < 18) {
                showError('phone-error', translations[currentLang]['error-phone-incomplete']);
            } else if (!/^\+7\s?\(\d{3}\)\s?\d{3}-\d{2}-\d{2}$/.test(value)) {
                showError('phone-error', translations[currentLang]['error-phone-format']);
            }
            break;
            
        case 'subject':
            if (!value) {
                showError('subject-error', translations[currentLang]['error-subject-empty']);
            }
            break;
            
        case 'message':
            if (value && value.length > 150) {
                showError('message-error', translations[currentLang]['error-message-long']);
            }
            break;
    }
}

function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    
    // Если номер начинается не с 7 или 8, добавляем 7
    if (value.length > 0 && value[0] !== '7' && value[0] !== '8') {
        value = '7' + value;
    }
    
    // Убираем первую цифру если это 8, заменяем на 7
    if (value.length > 0 && value[0] === '8') {
        value = '7' + value.substring(1);
    }
    
    // Форматируем номер
    if (value.length === 0) {
        input.value = '';
    } else if (value.length <= 1) {
        input.value = '+7 (';
    } else if (value.length <= 4) {
        input.value = `+7 (${value.substring(1, 4)}`;
    } else if (value.length <= 7) {
        input.value = `+7 (${value.substring(1, 4)}) ${value.substring(4, 7)}`;
    } else if (value.length <= 9) {
        input.value = `+7 (${value.substring(1, 4)}) ${value.substring(4, 7)}-${value.substring(7, 9)}`;
    } else if (value.length <= 11) {
        input.value = `+7 (${value.substring(1, 4)}) ${value.substring(4, 7)}-${value.substring(7, 9)}-${value.substring(9, 11)}`;
    } else {
        // Обрезаем до 11 цифр
        value = value.substring(0, 11);
        input.value = `+7 (${value.substring(1, 4)}) ${value.substring(4, 7)}-${value.substring(7, 9)}-${value.substring(9, 11)}`;
    }
}

function updateCharCounter() {
    const message = document.getElementById('message');
    const counter = document.getElementById('char-counter');
    if (message && counter) {
        const currentLength = message.value.length;
        counter.textContent = `${currentLength}/150`;
        
        if (currentLength > 140) {
            counter.style.color = '#ff6b6b';
        } else if (currentLength > 120) {
            counter.style.color = '#ffa726';
        } else {
            counter.style.color = 'rgba(255, 255, 255, 0.6)';
        }
    }
}



async function submitForm(formData) {
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    // Validate form before submission
    if (!validateForm()) {
        return;
    }
    
    // Отслеживание события отправки формы
    if (typeof gtag !== 'undefined') {
        gtag('event', 'form_submit', {
            event_category: 'Contact',
            event_label: 'Application Form',
            value: 1
        });
    }
    
    // Отслеживание события в Яндекс.Метрике
    if (typeof ym !== 'undefined') {
        ym(12345678, 'reachGoal', 'form_submit');
    }
    
    submitBtn.textContent = currentLang === 'ru' ? 'Отправляется...' : 'Sending...';
    submitBtn.disabled = true;
    
    try {
        // Отправляем данные через Telegram Bot API напрямую
        const botToken = '8302817143:AAHQq8Dl8fQaTMayumWPnaLo52Ws98_F9hw';
        const chatId = '492999470';
        
        const message = `
🎓 НОВАЯ ЗАЯВКА С САЙТА ПИФАГОРИУМ!

👤 Имя: ${formData.name}
📞 Телефон: ${formData.phone}
📚 Предмет: ${formData.subject}
💬 Сообщение: ${formData.message || 'Не указано'}
🌐 Язык: ${currentLang === 'ru' ? 'Русский' : 'English'}

⏰ Время: ${new Date().toLocaleString('ru-RU')}
        `;
        
        // Отправляем через Telegram Bot API
        const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: 'HTML'
            })
        });
        
        if (response.ok) {
            // Показываем сообщение об успехе
            alert(currentLang === 'ru' 
                ? 'Заявка отправлена! Мы свяжемся с вами в ближайшее время.' 
                : 'Application sent! We will contact you shortly.');
            
            // Сбрасываем форму
            contactForm.reset();
            clearAllErrors();
            updateCharCounter();
        } else {
            throw new Error('Ошибка отправки');
        }
        
    } catch (error) {
        console.error('Ошибка отправки:', error);
        
        // Fallback: сохраняем в localStorage и показываем инструкцию
        const applications = JSON.parse(localStorage.getItem('pendingApplications') || '[]');
        applications.push({
            ...formData,
            timestamp: new Date().toISOString(),
            status: 'pending'
        });
        localStorage.setItem('pendingApplications', JSON.stringify(applications));
        
        alert(currentLang === 'ru' 
            ? 'Заявка сохранена! Мы свяжемся с вами в ближайшее время.' 
            : 'Application saved! We will contact you shortly.');
        contactForm.reset();
        clearAllErrors();
        updateCharCounter();
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}



// Mobile menu functionality
function toggleMobileMenu() {
    nav.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
    
    // Close menu when clicking on a link
    if (nav.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Scroll animations
function animateOnScroll() {
    const elements = document.querySelectorAll('.advantage-card, .teacher-card, .pricing-card, .work-step');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('loading');
        }
    });
}

// Header scroll effect
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    const scrolled = window.scrollY > 50;
    
    if (scrolled) {
        header.classList.add('visible');
    } else {
        header.classList.remove('visible');
    }
}

// FAQ functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Initialize functionality
function init() {
    // Language switching event listeners
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            switchLanguage(btn.dataset.lang);
        });
    });
    
    // Subject switching event listeners
    subjectIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            switchSubject(icon.dataset.subject);
        });
    });
    
    // Form submission event listener
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            
            // Валидируем форму перед отправкой
            if (validateForm()) {
                submitForm(data);
            } else {
                console.log('Form validation failed');
            }
        });
    }
    
    // Mobile menu event listener
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Navigation links event listeners
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('href').substring(1);
            scrollToSection(sectionId);
            
            // Close mobile menu if open
            if (nav && nav.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Scroll event listeners
    window.addEventListener('scroll', () => {
        animateOnScroll();
        handleHeaderScroll();
    });
    
    // Initial animations
    animateOnScroll();
    
    // Set initial language
    switchLanguage('ru');
    
    // Initially hide teachers content and center icons
    const subjectsContent = document.querySelector('.subjects-content');
    const subjectsContainer = document.querySelector('.subjects-container');
    
    if (subjectsContent) {
        subjectsContent.classList.remove('show');
    }
    
    if (subjectsContainer) {
        subjectsContainer.classList.add('centered');
        subjectsContainer.classList.remove('with-teachers');
    }
    
    // Initialize FAQ
    initFAQ();
    
    // Initialize form validation
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');

    if (nameInput) {
        clearErrorOnFocus('name');
    }

    if (phoneInput) {
        clearErrorOnFocus('phone');
        phoneInput.addEventListener('input', (e) => formatPhoneNumber(e.target));
        phoneInput.addEventListener('focus', () => {
            if (!phoneInput.value) {
                phoneInput.value = '+7 (';
            }
        });
        phoneInput.addEventListener('blur', () => {
            // Если поле пустое или неполное, очищаем
            if (!phoneInput.value || phoneInput.value === '+7 (' || phoneInput.value.length < 18) {
                phoneInput.value = '';
            }
        });
    }

    if (messageInput) {
        clearErrorOnFocus('message');
        messageInput.addEventListener('input', updateCharCounter);
        updateCharCounter(); // Initial counter
    }
}

// Telegram Bot Integration (placeholder)
function sendToTelegramBot(data) {
    // This function would send data to your Telegram bot
    // You'll need to implement the actual bot integration
    const botToken = 'YOUR_BOT_TOKEN';
    const chatId = 'YOUR_CHAT_ID';
    
    const message = `
🎓 Новая заявка с сайта Пифагор!

👤 Имя: ${data.name}
📞 Телефон: ${data.phone}
📚 Предмет: ${data.subject}
💬 Сообщение: ${data.message || 'Не указано'}

⏰ Время подачи: ${new Date().toLocaleString('ru-RU')}
    `;
    
    // Here you would make an API call to Telegram
    // fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({
    //         chat_id: chatId,
    //         text: message,
    //         parse_mode: 'HTML'
    //     })
    // });
}

// Yandex Map initialization
function initYandexMap() {
    if (typeof ymaps !== 'undefined') {
        ymaps.ready(function () {
            const map = new ymaps.Map('yandex-map', {
                center: [53.753970, 87.117520], // Координаты Новокузнецка, пр. Металлургов, 21
                zoom: 16,
                controls: ['zoomControl', 'fullscreenControl']
            }, {
                searchControlProvider: 'yandex#search'
            });

            // Добавляем метку
            const placemark = new ymaps.Placemark([53.753970, 87.117520], {
                balloonContent: `
                    <div style="font-family: Inter, sans-serif; padding: 20px; background: #1a1a2e; color: white; border-radius: 15px; border: 2px solid #7CFC00;">
                        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 15px;">
                            <img src="assets/logo.png" alt="Пифагориум" style="height: 35px; width: auto; filter: drop-shadow(0 0 10px rgba(124, 252, 0, 0.5));">
                            <h3 style="color: #7CFC00; margin: 0; font-family: 'Unbounded', Arial, sans-serif; font-weight: 700; font-size: 1.2rem; text-transform: uppercase; letter-spacing: 1px;">ПИФАГОРИУМ</h3>
                        </div>
                        <p style="margin-bottom: 8px; color: #fff; font-weight: 500;"><strong>📍 Адрес:</strong> пр. Металлургов, 21, 3 этаж</p>
                        <p style="margin-bottom: 8px; color: #fff; font-weight: 500;"><strong>📞 Телефон:</strong> +7 (913) 304-14-41</p>
                        <p style="margin-bottom: 8px; color: #fff; font-weight: 500;"><strong>💬 Telegram:</strong> @platonovateacher</p>
                        <p style="color: #8A2BE2; font-weight: 600; margin: 0; text-align: center; margin-top: 10px;">✨ Репетиторское агентство ✨</p>
                    </div>
                `
            }, {
                preset: 'islands#icon',
                iconColor: '#7CFC00'
            });

            map.geoObjects.add(placemark);
            
            // Применяем темную тему
            map.container.fitToViewport();
            
            // Настройка контролов
            map.controls.get('zoomControl').options.set({
                size: 'small',
                position: { top: 10, right: 10 }
            });
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Initialize Yandex Map when API is loaded
if (typeof ymaps !== 'undefined') {
    initYandexMap();
} else {
    // Fallback if API is not loaded
    setTimeout(initYandexMap, 1000);
}

// Add some interactive effects
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.cursor');
    if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
});

// Add loading states for better UX
function showLoading(element) {
    element.style.opacity = '0.7';
    element.style.pointerEvents = 'none';
}

function hideLoading(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
}

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
        toggleMobileMenu();
    }
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('loading');
        }
    });
}, observerOptions);

// Observe all animatable elements
document.querySelectorAll('.advantage-card, .teacher-card, .pricing-card, .work-step').forEach(el => {
    observer.observe(el);
});

// Privacy Policy Modal functions
function openPrivacyPolicy(event) {
    event.preventDefault();
    const modal = document.getElementById('privacy-modal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Отслеживание события
        if (typeof gtag !== 'undefined') {
            gtag('event', 'privacy_policy_open', {
                event_category: 'Legal',
                event_label: 'Privacy Policy'
            });
        }
    }
}

function closePrivacyPolicy() {
    const modal = document.getElementById('privacy-modal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

// Close modal on outside click
document.addEventListener('click', (e) => {
    const modal = document.getElementById('privacy-modal');
    if (e.target === modal) {
        closePrivacyPolicy();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePrivacyPolicy();
    }
});

// Export functions for global use
window.scrollToSection = scrollToSection;
window.switchSubject = switchSubject;
window.switchLanguage = switchLanguage;
window.openPrivacyPolicy = openPrivacyPolicy;
window.closePrivacyPolicy = closePrivacyPolicy;

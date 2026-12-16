// Учебные сведения, которые колледж должен подтвердить, отмечены TODO.
export const program = [
  { title: '01 / Сети и системы', body: 'Модели сетевого взаимодействия, адресация, Linux и базовая настройка систем. TODO: сверить предметы и порядок обучения с официальным планом.' },
  { title: '02 / Защита приложений', body: 'Управление доступом, безопасная разработка, основы криптографии и анализ уязвимостей в учебной среде.' },
  { title: '03 / Мониторинг и расследование', body: 'События безопасности, основы работы SOC, реагирование на инциденты и цифровая криминалистика.' },
];

export const teachers = [
  { name: 'Доолос Айбек', role: 'Завуч · преподаватель кибербезопасности', subject: 'Кибербезопасность, инженерные дисциплины', bio: 'Преподавал физику, математику и инженерные дисциплины в колледже и университете; участвовал в разработке учебных программ и экзаменов.', image: '/images/teachers/aibek-doolos.jpg' },
  { name: 'Рамиль Салихар', role: 'Разработчик · преподаватель', subject: 'Программирование и разработка', bio: 'Участвовал в ICPC NERC Finals 2022 и основал Dev Club — сообщество разработчиков, работающих над реальными проектами.', image: '/images/teachers/ramil-salikhar.jpg' },
  { name: 'Нурлан Шайдуллаев', role: 'Генеральный директор E|C', subject: 'Computer Science и ICT', bio: 'Руководит колледжем. Вёл обучение Computer Science и ICT для преподавателей и программный буткемп на кампусе UCA в Нарыне.', image: '/images/teachers/nurlan.jpg' },
  { name: 'Элдар Уланов', role: 'Менеджер проектов · преподаватель', subject: 'Цифровая грамотность и Computer Literacy', bio: 'Сооснователь APRD и руководитель проектов в цифровых продуктах. Ведёт Computer Literacy в колледже.', image: '/images/teachers/eldar.jpg' },
  { name: 'Жибек Алыкулова', role: 'Руководитель программы «Менеджмент» · академический эдвайзер Enactus EC', subject: 'Менеджмент и наставничество', bio: 'Имеет опыт учебной, методической и административной работы. В публикации Enactus EC отмечена как «Лучший академический эдвайзер года».', image: '/images/teachers/zhibek-alykulova.jpg' },
  { name: 'Нуржан Бексултанова', role: 'Преподаватель химии', subject: 'Химия', bio: 'Разрабатывала учебные материалы, участвовала в научных проектах, рецензировании статей и организации международных конференций.', image: '/images/teachers/nurzhan-beksultanova.jpg' },
  { name: 'Зумрад Уйсал', role: 'Преподаватель английского языка', subject: 'Английский для учёбы и работы', bio: 'Получила Master of Arts in Teaching в AUCA. Более 25 лет работала в международных образовательных учреждениях.', image: '/images/teachers/zumrad-uysal.jpg' },
  { name: 'Жылдыз Бийгелдиева', role: 'Преподаватель английского языка', subject: 'Английский и академическое наставничество', bio: 'Более 10 лет преподаёт в международной среде. Работала в Кыргызстане, Лаосе и США, руководила командой Model United Nations.', image: '/images/teachers/jyldyz-biigeldieva.jpg' },
  { name: 'Мунара Бекболотова', role: 'Психолог · профориентолог', subject: 'Профориентация и поддержка студентов', bio: 'Психологическое образование получила в Istanbul University. Консультирует студентов, родителей и педагогов.', image: '/images/teachers/munara-bekbolotova.jpg' },
];

export const careers = [
  { title: 'Аналитик SOC', body: 'Следит за событиями безопасности, проверяет оповещения и помогает реагировать на инциденты.' },
  { title: 'Инженер по защите', body: 'Настраивает доступы, укрепляет системы и поддерживает безопасные конфигурации.' },
  { title: 'Специалист по цифровой криминалистике', body: 'Изучает цифровые следы и восстанавливает ход инцидента.' },
  { title: 'Специалист по безопасности приложений', body: 'Проверяет программные продукты и помогает разработчикам устранять уязвимости.' },
];

export const codeExamples = [
  {
    id: 'argon2-passwords',
    tab: 'Пароли · Python',
    language: 'Python / Argon2id',
    filename: 'auth/passwords.py',
    title: 'Храни только проверяемый хэш',
    explanation: 'PasswordHasher создаёт уникальную соль и кодированную строку Argon2id. Сохраняй её вместо исходного пароля; подбирай параметры под сервер и измеряй время проверки.',
    code: `from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

hasher = PasswordHasher()
saved_hash = hasher.hash(password)

try:
    hasher.verify(saved_hash, submitted_password)
    authenticated = True
except VerifyMismatchError:
    authenticated = False`,
    walkthrough: [
      { code: 'PasswordHasher()', explanation: 'Используй библиотеку, созданную для парольного хэширования, и проверь её параметры для своей нагрузки.' },
      { code: 'hasher.hash(password)', explanation: 'Библиотека создаёт соль и кодированный хэш. В базу попадает только saved_hash.' },
      { code: 'hasher.verify(saved_hash, submitted_password)', explanation: 'Сравнение выполняется библиотекой; не расшифровывай и не сравнивай хэш вручную.' },
      { code: 'VerifyMismatchError', explanation: 'Неверный пароль — ожидаемый результат проверки. Обработай его без раскрытия деталей учётной записи.' },
    ],
  },
  {
    id: 'sql-parameters',
    tab: 'SQL · JavaScript',
    language: 'JavaScript / PostgreSQL',
    filename: 'queries/users.js',
    title: 'Передавай данные отдельно от запроса',
    explanation: 'Плейсхолдер $1 остаётся частью SQL-шаблона, а email передаётся отдельным параметром драйверу базы данных.',
    code: `const result = await db.query(
  "SELECT id, email FROM users WHERE email = $1",
  [email]
);`,
    walkthrough: [
      { code: 'db.query(...)', explanation: 'Драйвер отправляет запрос в базу данных, не собирая его конкатенацией строк.' },
      { code: '$1', explanation: 'Плейсхолдер обозначает позицию значения, но не позволяет вводу изменить структуру SQL.' },
      { code: '[email]', explanation: 'Значение передаётся отдельно и связывается с плейсхолдером драйвером.' },
    ],
  },
  {
    id: 'react-text',
    tab: 'XSS · React',
    language: 'React / JSX',
    filename: 'components/Comment.jsx',
    title: 'Показывай пользовательский текст как текст',
    explanation: 'React экранирует строку при выводе через JSX. Не вставляй непроверенную строку через dangerouslySetInnerHTML.',
    code: `function Comment({ message }) {
  return <p className="comment">{message}</p>;
}`,
    walkthrough: [
      { code: 'message', explanation: 'Значение приходит из данных, которые пользователь может контролировать.' },
      { code: '{message}', explanation: 'JSX отображает строку как текст. Теги из строки не выполняются как HTML.' },
      { code: 'dangerouslySetInnerHTML', explanation: 'Этот API меняет обычный текстовый вывод на вставку HTML; не передавай туда непроверенный ввод.' },
    ],
  },
  {
    id: 'log-review',
    tab: 'SOC · Python',
    language: 'Python 3',
    filename: 'analysis/failed_logins.py',
    title: 'Замечай повторяющиеся ошибки входа',
    explanation: 'Пример разбирает только учебные события в памяти. Порог — повод проверить журнал по процедуре команды, а не автоматически блокировать пользователя.',
    code: `from collections import Counter

events = [
    {"source": "lab-device-01", "status": "failed"}
    for _ in range(5)
]
failed = [event for event in events
          if event["status"] == "failed"]
counts = Counter(event["source"] for event in failed)

for source, count in counts.items():
    if count >= 5:
        print(f"Review {source}: {count} failures")`,
    walkthrough: [
      { code: 'events', explanation: 'Пример использует локальные тестовые события, а не подключается к реальному журналу.' },
      { code: 'Counter(...)', explanation: 'Подсчёт помогает заметить повторение; сам по себе порог не доказывает атаку.' },
      { code: 'Review source', explanation: 'Это сигнал для ручной проверки и согласованной процедуры, а не автоматической блокировки.' },
    ],
  },
];

export const codeQuiz = [
  {
    prompt: 'Как безопаснее передать email в запрос базы данных?',
    options: [
      'db.query("SELECT * FROM users WHERE email = " + email)',
      'db.query("SELECT * FROM users WHERE email = $1", [email])',
    ],
    answer: 1,
    explanation: 'Параметр связывается отдельно от SQL-шаблона и не может изменить его структуру.',
  },
  {
    prompt: 'Как показать пользовательский комментарий в React?',
    options: [
      'return <p>{comment}</p>;',
      'return <div dangerouslySetInnerHTML={{ __html: comment }} />;',
    ],
    answer: 0,
    explanation: 'JSX выводит строку как текст. Не вставляй непроверенный ввод как готовую HTML-разметку.',
  },
  {
    prompt: 'Что сохранить в записи пользователя?',
    options: [
      'password',
      'hasher.hash(password)',
    ],
    answer: 1,
    explanation: 'Храни результат медленного парольного хэширования, а исходный пароль не записывай.',
  },
];

export const secureCodeChecklist = [
  { id: 'bound-values', label: 'Передавать значения параметрами, а не склеивать с SQL.' },
  { id: 'safe-output', label: 'Показывать недоверенный текст с контекстным экранированием.' },
  { id: 'password-hash', label: 'Хранить парольный хэш, а не исходный пароль.' },
  { id: 'least-access', label: 'Давать сервису только нужные права доступа.' },
  { id: 'clean-logs', label: 'Не записывать пароли, токены и ключи в журналы.' },
];

export const partners = [
  { name: 'Beeline', image: '/images/partners/beeline.webp' },
  { name: 'EPAM', image: '/images/partners/epam.webp' },
  { name: 'DemirBank', image: '/images/partners/demir.webp' },
  { name: 'Bakai Bank', image: '/images/partners/bakai.webp' },
  { name: 'KTRK', image: '/images/partners/ktrk.webp' },
  { name: 'Kyrgyz Concept', image: '/images/partners/krjc.webp' },
  { name: 'High Technology Park', image: '/images/partners/htp.webp' },
  { name: 'APRD', image: '/images/partners/aprd.webp' },
];

// Это учебные концепции проектов, а не заявления о завершённых работах студентов.
export const projects = [
  { id: 'night-watch', label: 'Мониторинг', title: 'Ночной дозор', body: 'Концепция панели для просмотра учебных журналов входа и поиска необычных повторов.', image: '/images/students/campus4.jpg', imageAlt: 'Студенты вместе работают за ноутбуком' },
  { id: 'phishing-radar', label: 'Обучение', title: 'Фишинг-радар', body: 'Идея тренажёра, который помогает проверять отправителя и замечать давление в подозрительных письмах.', image: '/images/students/campus2.jpg', imageAlt: 'Студенты обсуждают учебную задачу' },
  { id: 'access-map', label: 'Приватность', title: 'Карта доступа', body: 'Макет схемы ролей и разрешений для учебной команды.', image: '/images/students/campus1.jpg', imageAlt: 'Учебное пространство инженерного колледжа' },
];

export const news = [
  { id: 'icpc-nerc', category: 'Соревнования', date: '4 ноября 2026', title: 'Команда колледжа вышла в финал ICPC NERC', body: 'Команда EC_CompetitivePromptEngineers заняла 12-е место из 50 на ICPC Kyrgyzstan 2026 и вышла в финал Северной Евразии. Это достижение в программировании и командной работе.' },
  { id: 'jaratman-2026', category: 'Хакатоны', date: '2026', title: 'Хакатон «Жаратман 20.26»', body: 'Участники работают в командах и превращают идеи в прототипы. Дата и подробности события публикуются колледжем отдельно.', source: 'https://www.instagram.com/engineering.college.la/reel/DfmNi02uFrR/' },
  { id: 'malaysia-education', category: 'Встречи', date: '25 ноября 2026', title: 'Встреча об образовании в Малайзии', body: 'Колледж провёл встречу с SECOM и представителями университетов Monash, Nottingham, UTP и Taylor’s.', source: 'https://www.instagram.com/engineering.college.la/reel/DgMyGcqOR9y/' },
  { id: 'enactus-pre-expo', category: 'Сообщество', date: '2026', title: 'Enactus EC готовится к PRE-EXPO', body: 'Студенческая команда развивает социальные бизнес-идеи и готовит проекты к PRE-EXPO.', source: 'https://www.instagram.com/enactus_ec/reel/Dgw5g7IvWDc/' },
];

export const tips = [
  { label: '01 / ПАРОЛИ', title: 'Создавай уникальные пароли', body: 'Используй длинный пароль или фразу и не повторяй её на разных сайтах. Менеджер паролей помогает хранить уникальные данные.' },
  { label: '02 / ФИШИНГ', title: 'Проверь отправителя', body: 'Не переходи по ссылке из срочного письма. Открой приложение или сайт привычным способом и проверь сообщение там.' },
  { label: '03 / 2FA', title: 'Включи второй фактор', body: 'Добавь приложение-аутентификатор, ключ доступа или другой второй фактор, если сервис его поддерживает.' },
  { label: '04 / ОБНОВЛЕНИЯ', title: 'Обновляй устройства', body: 'Обновления закрывают известные ошибки. Установи их для телефона, компьютера и приложений.' },
  { label: '05 / РЕЗЕРВ', title: 'Сохраняй резервные копии', body: 'Храни дополнительную копию важных файлов отдельно от основного устройства.' },
];

export const quiz = [
  { title: 'Письмо якобы от поддержки просит переслать код входа.', answer: true, why: 'Код входа нельзя передавать. Свяжись с поддержкой через официальный сайт или приложение.' },
  { title: 'Ты самостоятельно открыл официальное приложение и проверил статус своего обращения.', answer: false, why: 'Ты перешёл к сервису привычным способом, а не по ссылке из сообщения.' },
  { title: 'Письмо обещает стипендию, если сегодня загрузить паспорт по неизвестной ссылке.', answer: true, why: 'Срочность, запрос чувствительных данных и неизвестный адрес требуют независимой проверки.' },
];

export const ctfChallenges = [
  { id: 'header', title: 'Заголовок письма', prompt: 'Адрес отправителя заканчивается на college.edu.kg, а ссылка ведёт на college-help.example. Что проверишь первым?', answer: 'Открой официальный сайт вручную и уточни сообщение через известный контакт. Текст ссылки может отличаться от настоящего адреса.', tag: 'Фишинг' },
  { id: 'logs', title: 'След в журнале', prompt: 'В учебном журнале пять неудачных входов с одного адреса за минуту, затем успешный вход. Какой безопасный следующий шаг?', answer: 'Зафиксируй время и адрес, проверь события в учебной среде и сообщи ответственному. Не блокируй реальные учётные записи без согласованной процедуры.', tag: 'Анализ' },
  { id: 'access', title: 'Лишний доступ', prompt: 'Учебный сервис даёт всем пользователям право редактировать настройки. Какой принцип поможет сузить доступ?', answer: 'Принцип наименьших привилегий: каждому пользователю нужны только права для его задачи.', tag: 'Защита' },
];

export const achievements = [
  { label: 'Программирование', title: 'Выход в финал ICPC NERC', body: 'Результат команды колледжа на ICPC Kyrgyzstan 2026: 12-е место из 50 и выход в финал Северной Евразии.' },
];

export const faq = [
  ['Нужно ли уметь программировать заранее?', 'Учебные материалы можно начинать с основ. Точные вступительные требования уточни у приёмной комиссии.'],
  ['Где посмотреть учебный план?', 'Открой раздел «Программа». Предметы, отмеченные как демонстрационные, колледж должен сверить с официальным планом.'],
  ['Что можно попробовать сейчас?', 'В практикуме есть проверка пароля, короткий квиз о фишинге и лаборатория защитного кода.'],
  ['Куда написать вопрос?', 'Позвони или напиши по контактам колледжа. Форма на этом учебном сайте показывает локальную проверку и не отправляет данные.'],
];

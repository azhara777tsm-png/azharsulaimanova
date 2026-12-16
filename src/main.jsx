import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { program, teachers, careers, codeExamples, codeQuiz, secureCodeChecklist, projects, news, tips, quiz, faq, partners, ctfChallenges, achievements } from './data';
import { passwordLevel, questionErrors } from './security';
import './style.css';
import './cover.css';
import './home-guide.css';
import './green-theme.css';
import './code-lab.css';
import collegeMark from './assets/college-mark.svg';

document.documentElement.style.setProperty(
  '--mountain-image',
  `url("${import.meta.env.BASE_URL}images/mountains/mountains-fog.jpg")`,
);

const college = {
  name: 'Инженерный колледж',
  website: 'https://college.edu.kg/',
  admissions: 'https://college.edu.kg/admissions',
  courses: 'https://ocs.college.edu.kg/course/index.php?categoryid=3&lang=ru',
  instagram: 'https://www.instagram.com/engineering.college.la/',
  address: 'г. Бишкек, ул. Сухэ Батора, 23',
  phone: '+996 226 14 22 22',
  email: 'info@college.edu.kg',
};

const nav = [
  ['/about', 'О направлении'], ['/program', 'Программа'], ['/teachers', 'Преподаватели'], ['/code', 'Код'], ['/projects', 'Проекты'], ['/news', 'Новости'], ['/lab', 'Практикум'], ['/ctf', 'CTF'], ['/contacts', 'Контакты'],
];

function Brand() {
  return <Link className="brand" to="/" aria-label="E|C Cybersecurity — на главную"><span className="brand-mark" aria-hidden="true">E|C</span><span className="brand-name">CYBER<br />SECURITY</span></Link>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  useEffect(() => setOpen(false), [pathname]);
  const menuButton = useRef(null);

  function handleEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      menuButton.current?.focus();
    }
  }

  return <header className={isHome ? 'header cover-header' : 'header'} onKeyDown={handleEscape}>
    <div className="wrap nav-wrap">
      {isHome ? <Link className="college-brand" to="/" aria-label={college.name}>
        <img src={collegeMark} width="37" height="22" alt="" /><span>{college.name}</span>
      </Link> : <Brand />}
      <button ref={menuButton} className="menu" type="button" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? 'Закрыть' : 'Меню'}<span className="menu-icon" aria-hidden="true"><i /><i /></span>
      </button>
      <nav id="navigation" className={open ? 'nav open' : 'nav'} aria-label="Главная навигация">
        <div className="nav-links">
          {nav.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>)}
        </div>
        {isHome ? <a className="nav-apply" href={college.admissions} target="_blank" rel="noopener" onClick={() => setOpen(false)}>Поступить <span aria-hidden="true">↗</span></a>
          : <Link className="nav-apply" to="/admission" onClick={() => setOpen(false)}>Поступить <span aria-hidden="true">↗</span></Link>}
      </nav>
    </div>
  </header>;
}

function Footer() {
  return <footer><div className="wrap footer"><Brand /><div className="footer-contact"><span>ПРИЁМНАЯ КОМИССИЯ</span><a href={`tel:${college.phone.replaceAll(' ', '')}`}>{college.phone}</a><a href={`mailto:${college.email}`}>{college.email}</a><small>{college.address}</small></div><p>Инженерный колледж · кибербезопасность</p><nav aria-label="Дополнительные разделы">
    <Link to="/career">Карьера</Link><Link to="/code">Код</Link><Link to="/contacts">Контакты</Link>
  </nav></div></footer>;
}

function Page({ kicker, title, intro, children }) {
  return <main id="main" className="wrap page"><p className="eyebrow">{kicker}</p><h1>{title}</h1>{intro && <p className="intro">{intro}</p>}{children}</main>;
}

function Card({ item }) {
  return <article className="card">
    {item.image && <img className="card-image" src={item.image} alt={item.imageAlt || ''} loading="lazy" />}
    {item.date && <time className="card-date">{item.date}</time>}
    {item.label && <p className="eyebrow">{item.label}</p>}<h3>{item.title}</h3><p>{item.body}</p>
    {item.to && <Link className="text-link" to={item.to}>Подробнее <span aria-hidden="true">↗</span><span className="sr"> о разделе «{item.title}»</span></Link>}
  </article>;
}

function Cards({ items }) {
  return <div className="card-grid">{items.map(item => <Card key={item.title} item={item} />)}</div>;
}

function FAQ({ onHome = false }) {
  return <section className={onHome ? 'faq home-faq' : 'faq'}>
    <div className="faq-heading">
      <h2>Частые вопросы</h2>
      {onHome && <Link className="faq-contact" to="/contacts">Задать свой вопрос <span aria-hidden="true">↗</span></Link>}
    </div>
    <div className="faq-questions">
      {faq.map(([question, answer]) =>
        <details key={question} name={onHome ? 'home-questions' : undefined}>
          <summary>{question}</summary><p>{answer}</p>
        </details>
      )}
    </div>
  </section>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-heading">
    <div className="hero-landscape" aria-hidden="true" />
    <h1 id="hero-heading" className="hero-title" aria-label="Кибербезопасность">CYBER</h1>
    <div className="hero-landscape hero-foreground" aria-hidden="true" />
    <div className="hero-vignette" aria-hidden="true" />
    <div className="hero-terminal" aria-hidden="true">
      <div className="terminal-top"><span><i /> SAFE LAB / LIVE</span><span>01 — 03</span></div>
      <pre><code><span className="token-keyword">const</span> query = <span className="token-string">"... $1"</span>;
<span className="token-keyword">await</span> db.query(query, [email]);
<span className="token-comment">// input stays data</span></code></pre>
      <div className="terminal-bottom"><span>PARAMETERIZED</span><span className="terminal-ok">● READY</span></div>
    </div>
    <div className="hero-content">
      <p className="hero-subject">Кибербезопасность · E|C</p>
      <p className="hero-lead">Сети, безопасный код и расследование цифровых угроз</p>
      <Link className="hero-cta" to="/program">Изучить программу <span aria-hidden="true">↗</span></Link>
    </div>
    <div className="hero-footer">
      <Link className="hero-college-site" to="/about">О направлении <span aria-hidden="true">↗</span></Link>
      <a href={college.instagram} target="_blank" rel="noopener noreferrer">E|C в Instagram <span aria-hidden="true">↗</span></a>
    </div>
  </section>;
}

const homeRoutes = [
  { image: 'network', title: 'Учебный план', body: 'Посмотри темы по курсам и семестрам.', to: '/program' },
  { image: 'workshop', title: 'Преподаватели', body: 'Познакомься с командой и наставниками E|C.', to: '/teachers' },
  { image: 'practice', title: 'Безопасность для всех', body: 'Проверь учебный пароль и распознай подозрительное сообщение.', to: '/lab' },
];

function HomeGuide() {
  return <div className="home-guide">
    <ul className="home-topics wrap" aria-label="Темы направления">
      <li>Сети и Linux</li><li>Цифровая криминалистика</li><li>Защита данных</li>
    </ul>
    <div className="wrap home-guide-inner">
      <section aria-labelledby="home-routes-heading">
        <div className="home-guide-heading">
          <h2 id="home-routes-heading">С чего начать</h2>
          <p>Познакомься с программой, посмотри студенческие работы или попробуй себя в практикуме.</p>
        </div>
        <div className="home-routes">
          {homeRoutes.map(item => <Link className="home-route" key={item.to} to={item.to} aria-label={item.title}>
            <div className={`home-route-image image-${item.image}`} aria-hidden="true" />
            <div className="home-route-copy">
              <h3>{item.title}</h3><p>{item.body}</p>
            </div>
            <span className="home-route-arrow" aria-hidden="true">↗</span>
          </Link>)}
        </div>
      </section>
      <FAQ onHome />
    </div>
  </div>;
}

function Home() {
  return <main id="main">
    <Hero />
    <HomeCodePeek />
    <HomeGuide />
  </main>;
}

function HomeCodePeek() {
  const queryExample = codeExamples.find(item => item.id === 'sql-parameters');
  return <section className="code-peek wrap" aria-labelledby="code-peek-heading">
    <div className="code-peek-copy">
      <p className="eyebrow">SECURE BY DESIGN / 03 ПАТТЕРНА</p>
      <h2 id="code-peek-heading">Хороший код — часть защиты</h2>
      <p>Параметры вместо SQL-склейки, безопасный вывод текста, внимательный разбор журналов.</p>
      <Link className="button" to="/code">Открыть лабораторию кода <span aria-hidden="true">↗</span></Link>
    </div>
    <div className="code-peek-window" aria-label="Пример параметризованного SQL-запроса">
      <div className="code-peek-bar"><span><i /> {queryExample.filename}</span><span>JavaScript</span></div>
      <pre><code>{queryExample.code}</code></pre>
      <div className="code-peek-status"><span>● ЗАПРОС ГОТОВ</span><span>ВВОД ПЕРЕДАН ОТДЕЛЬНО</span></div>
    </div>
  </section>;
}

function About() {
  return <Page kicker="/ О НАПРАВЛЕНИИ" title="Защищать цифровой мир" intro="Кибербезопасность соединяет сети, код и анализ. Учись замечать риск, укреплять системы и разбирать инциденты в безопасной учебной среде.">
    <Cards items={program} /><p className="note">TODO: подтвердить у колледжа продолжительность обучения, состав дисциплин и требования к поступлению.</p>
    <section className="mission-card"><span className="eyebrow">ПОДХОД E|C</span><h2>Понимать систему. Защищать людей.</h2><p>Практика строится на учебных стендах и задачах, для которых есть разрешение. Любое тестирование чужой системы без согласия владельца недопустимо.</p><Link className="text-link" to="/lab">Открыть безопасный практикум ↗</Link></section>
    <div className="actions"><Link className="button" to="/program">Смотреть программу →</Link><Link className="button ghost" to="/teachers">Преподаватели</Link><Link className="button ghost" to="/career">Карьера</Link></div>
  </Page>;
}

function TeacherCard({ teacher, onOpen }) {
  return <article className="teacher-card">
    <button className="teacher-photo" type="button" onClick={() => onOpen({ src: teacher.image, alt: `Портрет: ${teacher.name}` })} aria-label={`Увеличить фото: ${teacher.name}`}>
      <img src={teacher.image} alt={`Портрет: ${teacher.name}`} loading="lazy" /><span>Открыть фото ↗</span>
    </button>
    <div className="teacher-copy"><p className="eyebrow">{teacher.subject}</p><h2>{teacher.name}</h2><p className="teacher-role">{teacher.role}</p><p>{teacher.bio}</p></div>
  </article>;
}

function PhotoLightbox({ photo, onClose }) {
  useEffect(() => {
    if (!photo) return undefined;
    function handleKey(event) { if (event.key === 'Escape') onClose(); }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [photo, onClose]);
  if (!photo) return null;
  return <div className="photo-modal" role="dialog" aria-modal="true" aria-label="Фото преподавателя" onClick={onClose}>
    <button className="photo-modal-close" type="button" aria-label="Закрыть фото" onClick={onClose}>×</button>
    <img src={photo.src} alt={photo.alt} onClick={event => event.stopPropagation()} />
  </div>;
}

function Teachers() {
  const [photo, setPhoto] = useState(null);
  const closePhoto = () => setPhoto(null);
  return <Page kicker="/ КОМАНДА" title="Люди, которые помогают расти" intro="Преподаватели и наставники E|C. Фото и биографии предоставлены владельцем сайта.">
    <div className="teacher-grid">{teachers.map(teacher => <TeacherCard key={teacher.name} teacher={teacher} onOpen={setPhoto} />)}</div>
    <PhotoLightbox photo={photo} onClose={closePhoto} />
  </Page>;
}

function Program() {
  const [selected, setSelected] = useState(0);
  return <Page kicker="/ УЧЕБНЫЙ ПЛАН" title="От систем к защите" intro="Выбери курс, чтобы посмотреть учебные темы. План отмечен как демонстрационный до подтверждения колледжем.">
    <div className="filters" aria-label="Курс обучения">{program.map((item, index) => <button type="button" key={item.title} aria-pressed={index === selected} onClick={() => setSelected(index)}>{index + 1} курс</button>)}</div>
    <div aria-live="polite"><Card item={program[selected]} /></div>
  </Page>;
}

const codeTokenPattern = /(\/\/.*|#.*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][\w.-]*|\/>|\b(?:const|await|function|return|from|import|for|if|in|print|async|def|let|var|new|class)\b|\b\d+\b)/g;

function CodeLine({ value }) {
  const pieces = value.split(codeTokenPattern);
  return <span className="code-line">{pieces.map((piece, index) => {
    if (!piece) return null;
    let type = '';
    if (/^(\/\/|#)/.test(piece)) type = 'comment';
    else if (/^["'`]/.test(piece)) type = 'string';
    else if (/^<\/?|^\/>/.test(piece)) type = 'tag';
    else if (/^\d+$/.test(piece)) type = 'number';
    else if (/^(const|await|function|return|from|import|for|if|in|print|async|def|let|var|new|class)$/.test(piece)) type = 'keyword';
    return type ? <span className={`token-${type}`} key={index}>{piece}</span> : piece;
  })}</span>;
}

function CodeQuiz() {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const question = codeQuiz[step];

  function choose(index) {
    setAnswer(index);
    if (index === question.answer) setScore(current => current + 1);
  }

  function next() {
    setStep(current => current + 1);
    setAnswer(null);
  }

  function restart() {
    setStep(0);
    setAnswer(null);
    setScore(0);
  }

  return <section className="code-quiz" aria-labelledby="code-quiz-heading">
    <div className="code-quiz-heading"><div><p className="eyebrow">ПРОВЕРЬ СВОЙ ВЫБОР</p><h2 id="code-quiz-heading">Защита в нескольких строках</h2></div><span>{question ? `${step + 1} / ${codeQuiz.length}` : `${score} / ${codeQuiz.length}`}</span></div>
    {question ? <>
      <h3>{question.prompt}</h3>
      <div className="code-quiz-options" role="group" aria-label="Варианты ответа">
        {question.options.map((option, index) => <button key={option} type="button" aria-pressed={answer === index} disabled={answer !== null} onClick={() => choose(index)}>
          <span>{index === 0 ? 'A' : 'B'}</span><code>{option}</code>
        </button>)}
      </div>
      {answer !== null && <div className="code-quiz-feedback" role="status"><p><strong>{answer === question.answer ? 'Верно. ' : 'Разбор. '}</strong>{question.explanation}</p><button className="text-button" type="button" onClick={next}>{step === codeQuiz.length - 1 ? 'Показать результат' : 'Следующий вопрос'} →</button></div>}
    </> : <div className="code-quiz-result" role="status"><p>Результат: <strong>{score} из {codeQuiz.length}</strong></p><button className="button compact" type="button" onClick={restart}>Пройти ещё раз</button></div>}
  </section>;
}

function SecureChecklist() {
  const [checked, setChecked] = useState([]);
  function toggle(id) {
    setChecked(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  }
  return <section className="secure-checklist" aria-labelledby="secure-checklist-heading">
    <div className="checklist-heading"><div><p className="eyebrow">ПЕРЕД КОММИТОМ</p><h2 id="secure-checklist-heading">Пять быстрых проверок</h2></div><span aria-live="polite">{checked.length} / {secureCodeChecklist.length}</span></div>
    <div className="checklist-progress" role="progressbar" aria-label="Готовность безопасного кода" aria-valuemin={0} aria-valuemax={secureCodeChecklist.length} aria-valuenow={checked.length}><span style={{ width: `${(checked.length / secureCodeChecklist.length) * 100}%` }} /></div>
    <div className="checklist-items">{secureCodeChecklist.map(item => <label className={checked.includes(item.id) ? 'secure-check-row is-checked' : 'secure-check-row'} key={item.id}>
      <input type="checkbox" checked={checked.includes(item.id)} onChange={() => toggle(item.id)} />
      <span>{item.label}</span>
    </label>)}</div>
    {checked.length === secureCodeChecklist.length && <p className="checklist-complete" role="status">Проверки отмечены. Перед выпуском всё равно проверь код и настройки на сервере.</p>}
    <small>Отметки живут только в этой вкладке.</small>
  </section>;
}

function CodeLab() {
  const [selected, setSelected] = useState(0);
  const [copyMessage, setCopyMessage] = useState('');
  const [sample, setSample] = useState('<img src=x onerror=alert(1)>');
  const example = codeExamples[selected];

  async function copyExample() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(example.code);
      setCopyMessage('Код скопирован');
    } catch {
      setCopyMessage('Выдели код и скопируй вручную');
    }
  }

  function selectExample(index) {
    setSelected(index);
    setCopyMessage('');
  }

  function handleTabKey(event, index) {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % codeExamples.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + codeExamples.length) % codeExamples.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = codeExamples.length - 1;
    else return;
    event.preventDefault();
    selectExample(next);
    event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[next]?.focus();
  }

  return <Page kicker="/ ЛАБОРАТОРИЯ КОДА" title="Код с защитой внутри" intro="Четыре коротких паттерна для паролей, баз данных, интерфейсов и анализа событий. Примеры учебные: проверяй их на тестовых данных.">
    <section className="code-workbench" aria-label="Примеры защитного кода">
      <div className="code-tabs" role="tablist" aria-label="Выбери пример кода">
        {codeExamples.map((item, index) => <button key={item.id} id={`code-tab-${item.id}`} type="button" role="tab" aria-selected={selected === index} aria-controls="code-panel" tabIndex={selected === index ? 0 : -1} onKeyDown={event => handleTabKey(event, index)} onClick={() => selectExample(index)}>{item.tab}</button>)}
      </div>
      <div className="code-window">
        <div className="code-window-bar"><span className="code-file"><i />{example.filename}</span><span className="code-language">{example.language}</span><button className="copy-code" type="button" onClick={copyExample}>Копировать ↗</button></div>
        <pre id="code-panel" role="tabpanel" aria-labelledby={`code-tab-${example.id}`} tabIndex={0}><code>{example.code.split('\n').map((line, index) => <CodeLine key={index} value={line || '\u00a0'} />)}</code></pre>
        <div className="code-window-foot"><span>УЧЕБНЫЙ ПРИМЕР · БЕЗ СЕКРЕТОВ</span><span className="copy-status" role="status" aria-live="polite">{copyMessage || 'ПЕРЕМЕННЫЕ — ТОЛЬКО ДАННЫЕ'}</span></div>
      </div>
      <aside className="code-explainer"><p className="eyebrow">{example.language}</p><h2>{example.title}</h2><p>{example.explanation}</p></aside>
    </section>
    <details className="code-walkthrough">
      <summary><span>Разобрать пример по шагам</span><span aria-hidden="true">＋</span></summary>
      <ol>{example.walkthrough.map((item, index) => <li key={item.code}><span>{String(index + 1).padStart(2, '0')}</span><div><code>{item.code}</code><p>{item.explanation}</p></div></li>)}</ol>
    </details>
    <section className="xss-demo" aria-labelledby="xss-demo-heading">
      <div className="xss-demo-copy"><p className="eyebrow">ИНТЕРАКТИВНАЯ ПРОВЕРКА</p><h2 id="xss-demo-heading">Строка или разметка?</h2><p>Попробуй вставить HTML. React выведет ввод как обычный текст — он не станет исполняемой разметкой.</p><label htmlFor="safe-preview-input">Учебный ввод</label><textarea id="safe-preview-input" rows={3} maxLength={300} value={sample} onChange={event => setSample(event.target.value)} /><small>Ввод остаётся в этой вкладке и никуда не отправляется.</small></div>
      <div className="safe-preview"><div className="safe-preview-head"><span><i /> ПРЕДПРОСМОТР</span><span>TEXT NODE</span></div><p>{sample || 'Текст появится здесь'}</p><div className="safe-preview-foot">ЭКРАНИРУЕМЫЙ ВЫВОД <span>● SAFE</span></div></div>
    </section>
    <CodeQuiz />
    <SecureChecklist />
  </Page>;
}

function Projects() {
  const [filter, setFilter] = useState('Все');
  const [photo, setPhoto] = useState(null);
  const labels = ['Все', ...new Set(projects.map(item => item.label))];
  const closePhoto = () => setPhoto(null);
  return <Page kicker="/ ГАЛЕРЕЯ" title="Проекты студентов" intro="Концепции учебных проектов по мониторингу, фишингу и контролю доступа. Замените их на подтверждённые работы студентов перед публикацией.">
    <div className="filters" aria-label="Категория проекта">{labels.map(label => <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}</div>
    <div className="project-grid" aria-live="polite">{projects.filter(item => filter === 'Все' || filter === item.label).map(item => <article className="project-card" key={item.id}>
      <button className="project-image" type="button" onClick={() => setPhoto({ src: item.image, alt: item.imageAlt })} aria-label={`Увеличить фото: ${item.title}`}><img src={item.image} alt={item.imageAlt} loading="lazy" /><span>Увеличить ↗</span></button>
      <div><p className="eyebrow">{item.label} · Учебная концепция</p><h2>{item.title}</h2><p>{item.body}</p></div>
    </article>)}</div>
    <PhotoLightbox photo={photo} onClose={closePhoto} />
  </Page>;
}

function Career() {
  return <Page kicker="/ КАРЬЕРА" title="Навыки для работы с защитой" intro="Куда можно двигаться после освоения сетей, систем и безопасной разработки.">
    <Cards items={careers} />
    <section className="partners-panel"><div><p className="eyebrow">ИНДУСТРИЯ РЯДОМ</p><h2>Партнёрская сеть колледжа</h2><p>Компании показаны по материалам E|C. Наличие конкретных стажировок по кибербезопасности нужно уточнять у колледжа.</p></div>
      <div className="partner-logos">{partners.map(partner => <figure key={partner.name}><img src={partner.image} alt={partner.name} loading="lazy" /><figcaption>{partner.name}</figcaption></figure>)}</div>
    </section>
    <p className="note">TODO: добавить подтверждённые вакансии, наставников и условия стажировок для этого направления.</p>
  </Page>;
}

function NewsDetail() {
  const { id } = useParams();
  const item = news.find(entry => entry.id === id);
  if (!item) return <NotFound />;
  return <Page kicker={`${item.category} · ${item.date}`} title={item.title} intro={item.body}>
    {item.source && <a className="text-link" href={item.source} target="_blank" rel="noopener noreferrer">Публикация E|C ↗</a>}
    <p className="note">Материал относится к жизни колледжа и технологического сообщества, а не к отчёту о соревновании по кибербезопасности.</p>
    <Link className="text-link" to="/news">← Все новости</Link>
  </Page>;
}

function NewsPage() {
  const [category, setCategory] = useState('Все');
  const categories = ['Все', ...new Set(news.map(item => item.category))];
  const items = news.filter(item => category === 'Все' || item.category === category).map(item => ({ ...item, label: item.category, to: `/news/${item.id}` }));
  return <Page kicker="/ СОБЫТИЯ E|C" title="Новости и соревнования" intro="События колледжа и технологического сообщества. Каждая карточка открывает отдельную страницу публикации.">
    <div className="filters" aria-label="Категория новостей">{categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <div className="card-grid" aria-live="polite">{items.map(item => <Card key={item.id} item={item} />)}</div>
  </Page>;
}

function PasswordMeter() {
  const [value, setValue] = useState('');
  const [visible, setVisible] = useState(false);
  const level = passwordLevel(value);
  return <section className="panel"><h2>Проверка пароля</h2><p>Введи учебный пример. Проверка происходит в браузере, ввод не отправляется и не сохраняется.</p>
    <label htmlFor="password-demo">Учебный пароль</label>
    <div className="input-row"><input id="password-demo" type={visible ? 'text' : 'password'} value={value} onChange={event => setValue(event.target.value)} autoComplete="off" spellCheck={false} maxLength={256} /><button className="button ghost compact" aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? 'Скрыть' : 'Показать'}</button></div>
    <div className={'meter level-' + level} aria-hidden="true"><span /><span /><span /></div>
    <p aria-live="polite">{['Шкала ждёт ввода', 'Слабый — добавь длину и убери очевидные шаблоны', 'Средний — попробуй более длинную фразу', 'Надёжный по оценке шкалы — используй уникальный пароль'][level]}</p>
  </section>;
}

function PhishingQuiz() {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const item = quiz[step];
  function choose(choice) {
    setAnswer(choice);
    if (choice === item.answer) setScore(score + 1);
  }
  function next() {
    setStep(step + 1);
    setAnswer(null);
  }
  function restart() {
    setStep(0);
    setAnswer(null);
    setScore(0);
  }
  return <section className="panel"><h2>Найди фишинг</h2>{item ? <>
    <p className="eyebrow">СЦЕНАРИЙ {step + 1} / {quiz.length}</p><p>{item.title}</p>
    <div className="actions"><button className="button compact" disabled={answer !== null} onClick={() => choose(true)}>Подозрительно</button><button className="button ghost compact" disabled={answer !== null} onClick={() => choose(false)}>Обычная ситуация</button></div>
    {answer !== null && <><p role="status"><strong>{answer === item.answer ? 'Верно. ' : 'Разберёмся. '}</strong>{item.why}</p><button className="text-button" onClick={next}>{step === quiz.length - 1 ? 'Показать результат' : 'Следующий сценарий'} →</button></>}
  </> : <><p role="status">Результат · {score} из {quiz.length}</p><button className="button compact" onClick={restart}>Пройти ещё раз</button></>}</section>;
}

function Lab() {
  return <Page kicker="/ ПРАКТИКУМ" title="Безопасность для всех" intro="Пять привычек для защиты аккаунтов и два коротких упражнения."><Cards items={tips} /><div className="lab-grid"><PasswordMeter /><PhishingQuiz /></div></Page>;
}

function CTF() {
  const [revealed, setRevealed] = useState([]);
  function reveal(id) { setRevealed(current => current.includes(id) ? current : [...current, id]); }
  return <Page kicker="/ CTF · УЧЕБНАЯ ПРАКТИКА" title="Ищи сигнал в деталях" intro="Короткие безопасные задания развивают внимательность к письмам, журналам и настройкам доступа. Они выполняются только на этой странице.">
    <div className="ctf-grid">{ctfChallenges.map((challenge, index) => <article className="ctf-card" key={challenge.id}>
      <p className="eyebrow">{String(index + 1).padStart(2, '0')} / {challenge.tag}</p><h2>{challenge.title}</h2><p>{challenge.prompt}</p>
      {revealed.includes(challenge.id) ? <p className="ctf-answer" role="status">{challenge.answer}</p> : <button className="button compact" type="button" onClick={() => reveal(challenge.id)}>Показать разбор</button>}
    </article>)}</div>
    <section className="achievement-panel"><p className="eyebrow">ДОСТИЖЕНИЕ СТУДЕНТОВ E|C</p>{achievements.map(item => <article key={item.title}><span>{item.label}</span><h2>{item.title}</h2><p>{item.body}</p>{item.source && <a className="text-link" href={item.source} target="_blank" rel="noopener noreferrer">Источник E|C ↗</a>}</article>)}</section>
  </Page>;
}

const fields = [
  { name: 'name', label: 'Имя', autoComplete: 'name', maxLength: 100, required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 254, required: true },
  { name: 'phone', label: 'Телефон (необязательно)', type: 'tel', autoComplete: 'tel', maxLength: 24, required: false },
  { name: 'message', label: 'Вопрос', maxLength: 2000, required: true },
];

function QuestionForm() {
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const nextErrors = questionErrors(values);
    setErrors(nextErrors);
    setSuccess(false);
    const first = Object.keys(nextErrors)[0];
    if (first) {
      form.elements.namedItem(first).focus();
      return;
    }
    setSuccess(true);
    form.reset();
  }
  return <form className="panel form" onSubmit={submit} noValidate>
    <h2>Задать вопрос</h2><p>Демо формы. После проверки данные никуда не отправляются.</p>
    {fields.map(({ name, label, required, ...props }) => {
      const Field = name === 'message' ? 'textarea' : 'input';
      return <div className="field" key={name}><label htmlFor={name}>{label}</label><Field id={name} name={name} required={required} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? name + '-error' : undefined} {...props} />{errors[name] && <small id={name + '-error'}>{errors[name]}</small>}</div>;
    })}
    <button className="button" type="submit">Проверить форму ↗</button>
    {success && <p role="status">Поля проверены. Это демонстрационная форма: сообщение не отправлялось.</p>}
  </form>;
}

function Contacts() {
  const mapQuery = encodeURIComponent(college.address + ', Bishkek');
  return <Page kicker="/ КОНТАКТЫ" title="Связь с колледжем" intro="Приёмная комиссия E|C: позвони, напиши письмо или оставь вопрос в форме.">
    <div className="contact-layout"><section className="contact-panel" aria-label="Контакты приёмной комиссии">
      <p className="eyebrow">ПРИЁМНАЯ КОМИССИЯ</p><h2>На связи</h2><address>{college.address}</address>
      <a className="contact-detail" href={`tel:${college.phone.replaceAll(' ', '')}`}><span>Телефон</span><strong>{college.phone}</strong></a>
      <a className="contact-detail" href={`mailto:${college.email}`}><span>Электронная почта</span><strong>{college.email}</strong></a>
      <a className="button contact-email" href={`mailto:${college.email}`}>Написать в приёмную <span aria-hidden="true">↗</span></a>
      <div className="map-frame"><iframe title="Карта: улица Сухэ Батора, 23, Бишкек" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
    </section><QuestionForm /></div><FAQ />
  </Page>;
}

function Admission() {
  return <Page kicker="/ ПОСТУПЛЕНИЕ" title="Твой следующий шаг" intro="Познакомься с программой и подготовь вопросы о приёме. Официальные сроки и список документов уточняются."><Cards items={[
    { title: 'Посмотри учебный план', body: 'Сравни темы по курсам.', to: '/program' },
    { title: 'Попробуй практикум', body: 'Проверь учебный пароль и пройди квиз.', to: '/lab' },
    { title: 'Подготовь вопрос', body: 'Проверь, как работает форма обратной связи.', to: '/contacts' },
  ]} /><FAQ /></Page>;
}

function NotFound() {
  return <Page kicker="/ 404" title="Страница потерялась"><Link className="button" to="/">На главную →</Link></Page>;
}

function App() {
  const { pathname } = useLocation();
  const content = useRef(null);
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      window.scrollTo(0, 0);
      content.current.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname]);
  return <><a href="#main" className="skip" onClick={event => { event.preventDefault(); content.current.focus(); }}>К содержанию</a><Header /><div ref={content} tabIndex={-1} className="route-content"><Routes>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/program" element={<Program />} />
    <Route path="/teachers" element={<Teachers />} /><Route path="/career" element={<Career />} />
    <Route path="/projects" element={<Projects />} /><Route path="/code" element={<CodeLab />} /><Route path="/lab" element={<Lab />} /><Route path="/ctf" element={<CTF />} />
    <Route path="/news" element={<NewsPage />} />
    <Route path="/news/:id" element={<NewsDetail />} /><Route path="/contacts" element={<Contacts />} /><Route path="/admission" element={<Admission />} />
    <Route path="*" element={<NotFound />} />
  </Routes></div><Footer /></>;
}

createRoot(document.getElementById('root')).render(<HashRouter><App /></HashRouter>);


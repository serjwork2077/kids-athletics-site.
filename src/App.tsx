import { useState } from 'react'
import { Menu, X, ArrowRight, Trophy, PersonStanding, HeartPulse, Users, ChevronDown, Instagram, Send, Play, CheckCircle2 } from 'lucide-react'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

const directions = [
  { title: 'Бег', age: 'Скорость и выносливость', image: asset('images/running.jpg'), icon: '↗' },
  { title: 'Прыжки', age: 'Координация и сила', image: asset('images/jumping.jpg'), icon: '↗' },
  { title: 'Эстафеты', age: 'Командный дух', image: asset('images/relay.jpg'), icon: '↗' },
  { title: 'Общая физическая подготовка', age: 'Сила, ловкость и гибкость', image: asset('images/fitness.jpg'), icon: '↗' },
]
const coaches = [
  { name: 'Анна Сергеевна Иванова', role: 'Тренер высшей категории по лёгкой атлетике', image: asset('images/coach-anna.jpg') },
  { name: 'Дмитрий Андреевич Петров', role: 'Тренер первой категории по лёгкой атлетике', image: asset('images/coach-dmitry.jpg') },
  { name: 'Елена Викторовна Смирнова', role: 'Тренер по ОФП и растяжке', image: asset('images/coach-elena.jpg') },
]
const benefits = [
  { title: 'Профессиональные тренеры', Icon: Trophy },
  { title: 'Развитие координации', Icon: PersonStanding },
  { title: 'Здоровье и физическая форма', Icon: HeartPulse },
  { title: 'Дружная команда', Icon: Users },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ parent: '', age: '', phone: '', time: '', comment: '' })
  const openForm = () => { setSent(false); setFormOpen(true); setMenuOpen(false) }
  const closeMenu = () => setMenuOpen(false)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }
  const nav = [['О школе', '#about'], ['Направления', '#directions'], ['Тренеры', '#coaches'], ['Расписание', '#schedule'], ['Контакты', '#contacts']]
  return <div className="site-shell">
    <header className="header">
      <a className="brand" href="#top" aria-label="На главную"><img src={asset('images/logo.webp')} alt="Логотип секции лёгкой атлетики" /><span><b>ЛЁГКАЯ<br/>АТЛЕТИКА</b><small>ДЕТСКАЯ СЕКЦИЯ</small></span></a>
      <nav className="desktop-nav">{nav.map(([label, href]) => <a key={href} href={href}>{label}{label === 'О школе' || label === 'Направления' ? <ChevronDown size={13}/> : null}</a>)}</nav>
      <button className="btn btn-lime header-cta" onClick={openForm}>Записаться на пробное занятие <ArrowRight size={16}/></button>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Открыть меню">{menuOpen ? <X/> : <Menu/>}</button>
      {menuOpen && <nav className="mobile-nav">{nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}<button className="btn btn-lime" onClick={openForm}>Записаться <ArrowRight size={16}/></button></nav>}
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-photo" />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow light">ДЕТСКАЯ СЕКЦИЯ · 6–14 ЛЕТ</span>
          <h1>БОЛЬШЕ,<br/>ЧЕМ ПРОСТО БЕГ</h1>
          <p>Помогаем детям расти сильными, уверенными и открывать свои спортивные возможности.</p>
          <button className="btn btn-lime" onClick={openForm}>Попробовать бесплатно <ArrowRight size={17}/></button>
        </div>
        <div className="hero-mark">MOVE<br/><span>YOUR</span><br/>WAY.</div>
        <div className="hero-bottomline"><span>ДВИЖЕНИЕ</span><i/><span>ХАРАКТЕР</span><i/><span>КОМАНДА</span></div>
      </section>

      <section className="benefits wrap" id="about">
        {benefits.map(({title, Icon}) => <div className="benefit" key={title}><Icon/><strong>{title}</strong></div>)}
      </section>

      <section className="section wrap directions" id="directions">
        <div className="section-intro">
          <span className="eyebrow">НАПРАВЛЕНИЯ ТРЕНИРОВОК</span>
          <h2>Выбирай<br/>своё направление</h2>
          <p>Комплексные тренировки для детей от 6 до 14 лет.</p>
          <a className="text-link" href="#schedule">Как проходят занятия <ArrowRight size={16}/></a>
        </div>
        <div className="direction-grid">{directions.map((item, i) => <article className="direction-card" key={item.title}>
          <img src={item.image} alt={item.title} />
          <div className="card-overlay"><span className="card-index">0{i+1}</span><h3>{item.title}</h3><p>{item.age}</p><span className="circle-arrow">{item.icon}</span></div>
        </article>)}</div>
      </section>

      <section className="section coaches-section" id="coaches">
        <div className="wrap coaches-layout">
          <div className="section-intro"><span className="eyebrow">НАШИ ТРЕНЕРЫ</span><h2>Профессионалы,<br/>которые вдохновляют</h2><p>Опытные тренеры с любовью к спорту и детям.</p><a className="text-link" href="#contacts">Познакомиться с командой <ArrowRight size={16}/></a></div>
          <div className="coach-grid">{coaches.map((coach, i) => <article className="coach-card" key={coach.name}><div className="coach-image"><img src={coach.image} alt={coach.name}/><span>0{i+1}</span></div><div className="coach-info"><h3>{coach.name}</h3><p>{coach.role}</p></div></article>)}</div>
        </div>
      </section>

      <section className="stats">
        <div className="stats-bg"/>
        <div className="wrap stats-inner">
          <div className="stats-heading"><span className="eyebrow light">НАШИ ДОСТИЖЕНИЯ</span><h2>Растём.<br/>Побеждаем.</h2></div>
          <div className="stat"><strong>150<span>+</span></strong><p>воспитанников<br/>в секции</p></div>
          <div className="stat"><strong>30<span>+</span></strong><p>призовых мест<br/>на соревнованиях</p></div>
          <div className="stat"><strong>5 <small>лет</small></strong><p>успешной<br/>работы</p></div>
          <div className="trophy-art"><Trophy size={78}/></div>
        </div>
        <p className="demo-note">* Цифры демонстрационные — замените на подтверждённые данные секции.</p>
      </section>

      <section className="section wrap team-section" id="schedule">
        <div className="section-intro"><span className="eyebrow">НАША КОМАНДА</span><h2>Спорт.<br/>Дружба.<br/>Развитие.</h2><p>Яркие моменты наших тренировок, соревнований и командных побед.</p><button className="text-link button-link" onClick={() => document.getElementById('gallery')?.scrollIntoView({behavior:'smooth'})}>Смотреть галерею <ArrowRight size={16}/></button></div>
        <div className="gallery" id="gallery"><img className="gallery-large" src={asset('images/team.jpg')} alt="Команда юных спортсменов"/><img src={asset('images/relay-team.jpg')} alt="Эстафета"/><img src={asset('images/high-jump.jpg')} alt="Тренировка по прыжкам"/></div>
      </section>

      <section className="final-cta">
        <div className="final-image"/>
        <div className="final-shade"/>
        <div className="wrap final-inner"><span className="eyebrow light">ТВОЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ</span><h2>Первый шаг к большим<br/>победам начинается здесь!</h2><button className="btn btn-lime" onClick={openForm}>Записаться на занятие <ArrowRight size={17}/></button></div>
      </section>
    </main>

    <footer className="footer" id="contacts">
      <div className="wrap footer-inner">
        <a className="brand brand-footer" href="#top"><img src={asset('images/logo.webp')} alt=""/><span><b>ЛЁГКАЯ<br/>АТЛЕТИКА</b><small>ДЕТСКАЯ СЕКЦИЯ</small></span></a>
        <div className="footer-nav">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
        <div className="socials"><a href="#" aria-label="Социальная сеть"><Instagram/></a><a href="#" aria-label="Telegram"><Send/></a><a href="#" aria-label="Видео"><Play/></a></div>
        <p className="footer-motto">Быть сильным —<br/>значит быть счастливым!</p>
      </div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Детская секция лёгкой атлетики</span><span>Демонстрационный проект сайта</span></div>
    </footer>

    {formOpen && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setFormOpen(false) }}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <button className="modal-close" onClick={() => setFormOpen(false)} aria-label="Закрыть"><X/></button>
        {!sent ? <><span className="eyebrow">ПЕРВОЕ ЗАНЯТИЕ — ЗНАКОМСТВО</span><h2 id="form-title">Записаться на пробную тренировку</h2><p className="modal-lead">Оставьте контакты — мы свяжемся с вами и ответим на вопросы.</p>
          <form onSubmit={submit}>
            <label>Имя родителя<input required value={form.parent} onChange={e=>setForm({...form,parent:e.target.value})} placeholder="Как к вам обращаться"/></label>
            <div className="form-row"><label>Возраст ребёнка<input required type="number" min="6" max="14" value={form.age} onChange={e=>setForm({...form,age:e.target.value})} placeholder="Например, 9"/></label><label>Телефон<input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+7 ___ ___-__-__"/></label></div>
            <label>Удобное время для связи<select value={form.time} onChange={e=>setForm({...form,time:e.target.value})}><option value="">Выберите время</option><option>Утром</option><option>Днём</option><option>Вечером</option></select></label>
            <label>Комментарий<textarea value={form.comment} onChange={e=>setForm({...form,comment:e.target.value})} placeholder="Дополнительная информация (необязательно)"/></label>
            <button className="btn btn-lime form-submit" type="submit">Отправить заявку <ArrowRight size={17}/></button>
            <small className="form-disclaimer">Сейчас форма работает в демонстрационном режиме: данные не отправляются на сервер.</small>
          </form>
        </> : <div className="success-state"><CheckCircle2 size={54}/><h2>Спасибо за заявку!</h2><p>Форма прошла проверку. Для реального приёма заявок необходимо подключить почту, Telegram или CRM.</p><button className="btn btn-blue" onClick={()=>setFormOpen(false)}>Закрыть</button></div>}
      </div>
    </div>}
  </div>
}
export default App

import { useEffect, useState } from 'react'
import { awards, jobs, links, metrics, projects, stack, ui, type Lang } from './content'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'es' || saved === 'en') return saved
  } catch { /* storage bloqueado: usa el idioma del navegador */ }
  return navigator.language.startsWith('es') ? 'es' : 'en'
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* sin storage */ }
  }, [lang])

  return (
    <>
      <header className="top">
        <a href="#inicio" className="brand">AT<span>.</span></a>
        <nav>
          <a href="#proyectos">{ui.projects[lang]}</a>
          <a href="#experiencia">{ui.experience[lang]}</a>
          <a href="#stack">{ui.stack[lang]}</a>
          <button className="lang" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} aria-label="Cambiar idioma / Change language">
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero">
          <p className="eyebrow">{ui.location[lang]}</p>
          <h1>Alejandro Torres<br /><em>{ui.role[lang]}</em></h1>
          <p className="lead">{ui.tagline[lang]}</p>
          <div className="cta">
            <a className="btn primary" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <ul className="metrics">
            {metrics.map(m => (
              <li key={m.value}><strong>{m.value}</strong><span>{m.label[lang]}</span></li>
            ))}
          </ul>
        </section>

        <section id="proyectos">
          <h2>{ui.projects[lang]}</h2>
          <p className="note">{ui.confidential[lang]}</p>
          <div className="projects">
            {projects.map(p => (
              <article key={p.name} className="card">
                <p className="kind">{p.kind[lang]}</p>
                <h3>{p.name}</h3>
                <p>{p.summary[lang]}</p>
                <ul className="points">{p.points[lang].map(x => <li key={x}>{x}</li>)}</ul>
                <ul className="tags">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experiencia">
          <h2>{ui.experience[lang]}</h2>
          <p className="company">Quálitas Compañía de Seguros · Perú</p>
          <ol className="timeline">
            {jobs.map(j => (
              <li key={j.title.en}>
                <div className="when">{j.dates[lang]}</div>
                <div><h3>{j.title[lang]}</h3><p>{j.text[lang]}</p></div>
              </li>
            ))}
          </ol>
          <h3 className="sub">{ui.awards[lang]}</h3>
          <ul className="awards">{awards.map(a => <li key={a.en}>{a[lang]}</li>)}</ul>
        </section>

        <section id="stack">
          <h2>{ui.stack[lang]}</h2>
          <div className="stack">
            {stack.map(s => (
              <div key={s.group.en}>
                <h3>{s.group[lang]}</h3>
                <ul className="tags">{s.items.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="contact">
          <h2>{ui.contact[lang]}</h2>
          <p>{ui.contactText[lang]}</p>
          <a className="btn primary" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn →</a>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Alejandro Torres Espinoza</footer>
    </>
  )
}

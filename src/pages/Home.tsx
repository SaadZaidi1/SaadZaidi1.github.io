import { lazy, Suspense } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { capabilities, experience, projects } from '../data'

const ScoutScene = lazy(() => import('../components/ScoutScene').then(m => ({ default: m.ScoutScene })))

const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-8%' }, transition: { duration: .65, ease: [.2, .7, .2, 1] as const } }

export function Home() {
  const reduced = useReducedMotion()
  return <main id="main">
    <section className="hero shell">
      <div className="hero-copy">
        <motion.div className="kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .5 }}><span>FIELD NOTE / 001</span><span>30 NOV 2026</span></motion.div>
        <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [.2, .7, .2, 1] }}>
          I build systems<br />that <em>see</em>, reason<br />and survive reality.
        </motion.h1>
        <motion.p className="hero-deck" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25, duration: .7 }}>AI and software engineer working across computer vision, production ML, and the backend infrastructure that makes models useful.</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }}>
          <a className="button primary" href="#work">Inspect the work <span>↘</span></a>
          <a className="button text" href="/Saad_Zaidi_Resume.pdf" download>Download CV <span>↓</span></a>
        </motion.div>
        <div className="hero-foot"><span>FAST NUCES · CS ’27</span><span>Karachi, Pakistan</span></div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .2, duration: .9 }}>
        <div className="visual-label"><span>LIVE SUBJECT</span><b>CV–READY</b></div>
        {reduced ? <img className="scout-fallback" src="/scout-01.png" alt="Scout-01, a mechanical computer vision field robot" /> : <Suspense fallback={<img className="scout-fallback" src="/scout-01.png" alt="Scout-01, a mechanical computer vision field robot" />}><ScoutScene /></Suspense>}
        <div className="axis x">X / 04.22</div><div className="axis y">Y / 17.08</div>
      </motion.div>
    </section>

    <motion.section className="system-plate shell" {...reveal} aria-labelledby="system-title">
      <div className="system-caption">
        <span>OPERATING MODEL / 001</span>
        <strong id="system-title">THE WHOLE SYSTEM</strong>
        <p>A model becomes useful when the product, data, infrastructure, and feedback loop work together.</p>
        <div className="system-legend"><i /> LIVE PATH <i /> ASYNC PATH</div>
      </div>
      <div className="topology" aria-label="System topology from user interface through API, model runtime, background queue, database, and monitoring">
        <div className="topology-grid" aria-hidden="true" />
        <div className="topology-node node-client"><small>01 / INPUT</small><b>INTERFACE</b><span>React · WhatsApp · video</span></div>
        <div className="topology-node node-api"><small>02 / CONTROL</small><b>API</b><span>Auth · validation · routing</span></div>
        <div className="topology-node node-model"><small>03 / INTELLIGENCE</small><b>MODEL RUNTIME</b><span>Vision · ML · LLM</span></div>
        <div className="topology-node node-queue"><small>04 / ASYNC</small><b>JOB QUEUE</b><span>Schedules · retries · workers</span></div>
        <div className="topology-node node-data"><small>05 / MEMORY</small><b>POSTGRES</b><span>State · events · migrations</span></div>
        <div className="topology-node node-observe"><small>06 / FEEDBACK</small><b>OBSERVABILITY</b><span>Tests · logs · explanations</span></div>
        <svg className="topology-lines" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
          <path d="M175 120H390" /><path d="M570 120H800" /><path d="M480 185V360" />
          <path className="async" d="M390 400H220V480H405" /><path className="async" d="M575 400H800V480H590" />
          <circle className="signal s1" r="6" cx="175" cy="120" /><circle className="signal s2" r="6" cx="480" cy="185" />
        </svg>
      </div>
    </motion.section>

    <section className="manifesto shell" aria-label="Engineering approach">
      <p>MODEL OUTPUT IS ONLY THE START.</p>
      <div>Good engineering includes the data gap, the failed webhook, the slow frame, the confused user—and the system that still works afterward.</div>
    </section>

    <section className="work shell" id="work">
      <motion.div className="section-heading" {...reveal}><span>01 / SELECTED MISSIONS</span><h2>Built past<br />the demo.</h2><p>Three systems where model choice, product behavior, and infrastructure had to agree.</p></motion.div>
      <div className="project-list">
        {projects.map((project, i) => <motion.article className={`project-card ${project.accent}`} key={project.slug} {...reveal} transition={{ ...reveal.transition, delay: i * .05 }}>
          <Link className="project-hit" to={`/work/${project.slug}`} aria-label={`Read ${project.title} case study`} />
          <div className="project-index"><b>{project.index}</b><span>{project.status}</span></div>
          <div className="project-main"><p className="mono">{project.eyebrow}</p><h3>{project.title}</h3><p>{project.summary}</p><ul>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div>
          <div className="project-proof">{project.metrics.slice(0, 2).map(metric => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}<span className="case-link">Open field notes ↗</span></div>
        </motion.article>)}
      </div>
    </section>

    <section className="log shell" id="experience">
      <motion.div className="section-heading compact" {...reveal}><span>02 / FIELD LOG</span><h2>Work in<br />the wild.</h2></motion.div>
      <div className="log-list">{experience.map((item, i) => <motion.article key={item.role} {...reveal}>
        <span className="log-no">0{i + 1}</span><time>{item.date}</time><div><h3>{item.role}</h3><p>{item.company}</p></div><p>{item.note}</p>
      </motion.article>)}</div>
    </section>

    <section className="profile shell" id="about">
      <motion.div className="profile-copy" {...reveal}><span className="mono">03 / OPERATING RANGE</span><h2>From raw signal<br />to running service.</h2><p>I learn by shipping complete systems: schema design and model training, APIs and payments, evaluation and deployment. The interesting work lives between the disciplines.</p></motion.div>
      <div className="capability-grid">{capabilities.map(cap => <motion.div key={cap.no} {...reveal}><span>{cap.no}</span><h3>{cap.title}</h3><p>{cap.text}</p></motion.div>)}</div>
    </section>

    <section className="contact shell" id="contact">
      <div className="contact-stamp">AVAILABLE<br />FOR GOOD<br />PROBLEMS</div>
      <div><span className="mono">04 / START A CONVERSATION</span><h2>Have a hard system<br />to make real?</h2><a className="mail" href="mailto:saadzaidi129@gmail.com">saadzaidi129@gmail.com <span>↗</span></a></div>
      <div className="contact-links"><a href="https://github.com/SaadZaidi1" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com/in/saad-zaidi-42a253357" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="/Saad_Zaidi_Resume.pdf" download>Résumé ↓</a></div>
    </section>
    <footer className="shell"><span>© 2026 SAAD ZAIDI</span><span>DESIGNED LIKE A FIELD INSTRUMENT</span><a href="#main">BACK TO TOP ↑</a></footer>
  </main>
}

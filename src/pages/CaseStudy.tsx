import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data'

function Pipeline({ slug }: { slug: string }) {
  const content = slug === 'cnc-monitoring'
    ? [['SIGNAL', 'Force · vibration · acoustic'], ['FEATURES', 'FFT · statistical · mechanical'], ['LAYER 01', 'LSTM anomaly detector'], ['LAYER 02', 'CNN + XGBoost wear stage'], ['LAYER 03', 'Physics + BiLSTM remaining life'], ['OUTPUT', 'Alerts · SHAP · decision support']]
    : slug === 'anchor-ai'
      ? [['INPUT', 'WhatsApp · SMS · web'], ['IDENTITY', 'OAuth · OTP · JWT'], ['CORE', 'Tasks · context · AI pipeline'], ['CLOCK', 'Scheduled check-ins'], ['MONEY', 'Signed Paddle webhooks'], ['OUTPUT', 'Actionable daily support']]
      : [['FRAME', 'Live or recorded video'], ['ROUTE A', 'YOLO objects'], ['ROUTE B', 'MediaPipe pose'], ['ROUTE C', 'LSTM sequence'], ['NORMALIZE', 'Behavior-level signals'], ['OUTPUT', 'Safety events · dashboard']]
  return <div className="pipeline">{content.map((item, i) => <div className="pipe-node" key={item[0]}><span>{String(i + 1).padStart(2, '0')} / {item[0]}</span><strong>{item[1]}</strong>{i < content.length - 1 && <i>↓</i>}</div>)}</div>
}

export function CaseStudy() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Saad Zaidi`
      const meta = document.querySelector('meta[name="description"]')
      meta?.setAttribute('content', project.summary)
    }
  }, [project])

  if (!project) return <main id="main" className="not-found shell"><p className="mono">404 / NO SIGNAL</p><h1>That field note does not exist.</h1><Link className="button primary" to="/">Return home</Link></main>

  const currentIndex = projects.indexOf(project)
  const next = projects[(currentIndex + 1) % projects.length]
  return <main id="main" className={`case ${project.accent}`}>
    <header className="case-hero shell">
      <div className="case-top"><Link to="/#work">← All projects</Link><span>{project.status}</span></div>
      <p className="mono">FIELD NOTE / {project.index} · {project.eyebrow}</p>
      <h1>{project.title}</h1>
      <p className="case-intro">{project.summary}</p>
      <div className="case-metrics">{project.metrics.map(metric => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
      <div className="case-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </header>

    <section className="case-grid shell">
      <aside><span>THE PROBLEM</span><b>01</b></aside>
      <div className="case-copy"><h2>The hard part was not the headline.</h2><p>{project.challenge}</p></div>
    </section>

    <section className="case-diagram shell">
      <div className="diagram-title"><span>02 / SYSTEM MAP</span><h2>From input<br />to decision.</h2><p>A compact view of the system boundary. Hover each stage to inspect the path.</p></div>
      <Pipeline slug={project.slug} />
    </section>

    <section className="case-grid approach shell">
      <aside><span>ENGINEERING</span><b>03</b></aside>
      <div className="case-copy"><h2>Designed as a system,<br />not a model in isolation.</h2><ol>{project.approach.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol></div>
    </section>

    <section className="outcome shell">
      <span className="mono">04 / CURRENT READOUT</span><blockquote>{project.outcome}</blockquote>
      {project.links.length > 0 && <div className="outcome-links">{project.links.map(link => <a className="button primary" href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label} ↗</a>)}</div>}
    </section>

    <Link className="next-case" to={`/work/${next.slug}`}><span>NEXT FIELD NOTE / {next.index}</span><strong>{next.title}</strong><i>↗</i></Link>
  </main>
}

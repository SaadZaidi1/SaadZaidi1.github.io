import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const slides = [
  { id: 'ship', no: '01', verb: 'SHIP', title: 'Anchor AI', note: 'Production AI agent', status: 'LIVE', slug: 'anchor-ai' },
  { id: 'model', no: '02', verb: 'MODEL', title: 'CNC Intelligence', note: '18 GB industrial telemetry', status: 'VALIDATED', slug: 'cnc-monitoring' },
  { id: 'see', no: '03', verb: 'SEE', title: 'Safety Vision', note: 'Five-behavior pipeline', status: 'IN PROGRESS', slug: 'workplace-safety' },
]

function AnchorView() {
  return <div className="proof-view anchor-view">
    <div className="proof-window-bar"><span>ANCHOR / DAILY LOOP</span><i /><i /><i /></div>
    <div className="anchor-layout">
      <div className="chat-stack">
        <div className="chat incoming"><small>08:30 / ANCHOR</small><p>Good morning. What would make today feel successful?</p></div>
        <div className="chat outgoing"><small>YOU</small><p>Finish the deployment and prepare for my review.</p></div>
        <div className="chat incoming steps"><small>08:31 / PLAN GENERATED</small><p><b>01</b> Run the final checks</p><p><b>02</b> Deploy the build</p><p><b>03</b> Draft review notes</p></div>
      </div>
      <div className="anchor-rail">
        <span>NEXT CHECK-IN</span><strong>12:30</strong>
        <div className="rail-flow"><i>AUTH</i><i>AI</i><i>QUEUE</i><i>WA</i></div>
        <p>OAuth / billing / schedules<br />18-table PostgreSQL schema</p>
      </div>
    </div>
  </div>
}

function CncView() {
  return <div className="proof-view cnc-view">
    <div className="proof-window-bar"><span>CNC / LIVE SIGNAL</span><b>RUN 0842</b></div>
    <div className="signal-labels"><span>FORCE</span><span>VIBRATION</span><span>ACOUSTIC</span></div>
    <svg className="signal-chart" viewBox="0 0 800 300" preserveAspectRatio="none" aria-label="Animated CNC sensor signals">
      <polyline className="signal-a" points="0,76 35,62 90,70 145,55 180,74 235,110 270,66 325,38 365,78 410,92 465,64 515,75 560,38 610,64 650,95 700,60 750,78 800,55" />
      <polyline className="signal-b" points="0,154 40,135 75,174 110,148 150,117 180,180 220,150 265,117 300,186 345,142 390,98 430,178 470,146 510,115 555,170 600,143 645,118 690,174 730,140 770,115 800,148" />
      <polyline className="signal-c" points="0,236 30,220 55,251 82,232 115,211 145,257 176,230 210,200 240,260 275,228 310,192 342,263 380,224 420,184 450,258 490,226 530,197 565,250 605,222 650,196 690,247 730,216 765,190 790,226 800,220" />
    </svg>
    <div className="cnc-metrics"><div><small>ANOMALY F1</small><strong>.932</strong><span>+43.3%</span></div><div><small>WEAR ACC.</small><strong>87.95%</strong><span>3 stages</span></div><div><small>R2 LIFE</small><strong>.593</strong><span>+21.9%</span></div></div>
    <div className="cnc-pipeline"><span>FFT + STATS</span><b>+</b><span>LSTM AE</span><b>+</b><span>CNN + XGB</span><b>+</b><span>BiLSTM</span></div>
  </div>
}

function SafetyView() {
  return <div className="proof-view safety-view">
    <div className="proof-window-bar"><span>CAM 04 / FLOOR A</span><b>14:32:08</b></div>
    <div className="factory-frame">
      <div className="factory-grid" />
      <div className="worker one"><i className="head" /><i className="body" /></div>
      <div className="worker two"><i className="head" /><i className="body" /></div>
      <div className="detection det-one"><span>BODY STATE / 0.96</span></div>
      <div className="detection det-two"><span>PHONE / 0.94</span></div>
      <div className="safety-status"><i /> MONITORING 5 BEHAVIORS</div>
    </div>
    <div className="model-router"><div><span>OBJECT</span><b>YOLO</b><small>phone / smoke / fire</small></div><div><span>POSE</span><b>MEDIAPIPE</b><small>body state</small></div><div><span>SEQUENCE</span><b>LSTM</b><small>guard behavior</small></div></div>
  </div>
}

export function ProofReel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setActive(value => (value + 1) % slides.length), 6500)
    return () => window.clearInterval(timer)
  }, [paused])

  const slide = slides[active]
  return <div className={`proof-reel is-${slide.id}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
    <div className="proof-meta"><span>SELECTED PROOF / {slide.no}</span><b>{slide.status}</b></div>
    <AnimatePresence mode="wait">
      <motion.div key={slide.id} className="proof-stage" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .42, ease: [.2, .7, .2, 1] }}>
        {slide.id === 'ship' ? <AnchorView /> : slide.id === 'model' ? <CncView /> : <SafetyView />}
      </motion.div>
    </AnimatePresence>
    <div className="proof-controls" role="tablist" aria-label="Selected project previews">
      {slides.map((item, index) => <button key={item.id} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)}>
        <span>{item.no}</span><strong>{item.verb}</strong><small>{item.title}</small><i />
      </button>)}
    </div>
    <div className="proof-caption"><span>{slide.note}</span><Link to={`/work/${slide.slug}`}>Explore the case study +</Link></div>
  </div>
}

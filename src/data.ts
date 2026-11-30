export type Metric = { value: string; label: string }
export type Project = {
  slug: string
  index: string
  title: string
  eyebrow: string
  summary: string
  status: string
  accent: 'orange' | 'blue' | 'green'
  tags: string[]
  metrics: Metric[]
  challenge: string
  approach: string[]
  outcome: string
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    slug: 'anchor-ai', index: '01', title: 'Anchor AI', eyebrow: 'Production AI · Full-stack SaaS',
    summary: 'An ADHD accountability agent that turns a conversation into a dependable daily operating system.',
    status: 'Live in production', accent: 'orange',
    tags: ['FastAPI', 'PostgreSQL', 'WhatsApp', 'Paddle', 'Docker'],
    metrics: [{ value: '18', label: 'database tables' }, { value: '164', label: 'backend commits' }, { value: '24/7', label: 'scheduled workflow' }],
    challenge: 'People with ADHD do not need another passive task list. Anchor had to initiate the conversation, remember context, break work into achievable steps, and remain dependable when billing, messaging, or AI providers misbehaved.',
    approach: [
      'Designed a FastAPI service around explicit domains for authentication, tasks, conversations, subscriptions, and scheduled check-ins.',
      'Connected Google OAuth, phone verification, WhatsApp/SMS delivery, and AI-driven micro-step generation behind one REST API.',
      'Made payment webhooks signed and idempotent, with structured monitoring and resilient background scheduling.'
    ],
    outcome: 'A deployed product that handles the unglamorous production edges—identity, asynchronous delivery, recurring work, payments, storage, and observability—not just the LLM call.',
    links: [
      { label: 'Visit product', href: 'https://anchorai.online' },
      { label: 'Backend source', href: 'https://github.com/SaadZaidi1/Anchor-AI-Backend' },
      { label: 'Frontend source', href: 'https://github.com/SaadZaidi1/Anchor-AI-Frontend' }
    ]
  },
  {
    slug: 'cnc-monitoring', index: '02', title: 'CNC process intelligence', eyebrow: 'Applied ML · Industrial telemetry',
    summary: 'A three-layer monitoring pipeline that converts noisy machining signals into explainable decisions.',
    status: 'Validated system', accent: 'blue',
    tags: ['PyTorch', 'XGBoost', 'FFT', 'SHAP', '18 GB data'],
    metrics: [{ value: '.932', label: 'anomaly F1' }, { value: '87.95%', label: 'wear accuracy' }, { value: '.593', label: 'R² remaining life' }],
    challenge: 'Raw force, vibration, acoustic, and machine-setting data are high-volume and noisy. One model could not responsibly answer anomaly, wear-stage, and remaining-life questions at once.',
    approach: [
      'Engineered more than 1,000 statistical, FFT, and mechanical features from 18 GB of sensor data.',
      'Separated the problem into an LSTM autoencoder, a 1D-CNN plus XGBoost classifier, and a physics-informed BiLSTM ensemble.',
      'Attached SHAP explanations to predictions so operators can inspect why the system raised an alert.'
    ],
    outcome: 'All three layers improved over their original baselines: anomaly detection by 43.3%, tool-wear classification by 3.0%, and remaining-life prediction by 21.9%.',
    links: [{ label: 'Inspect repository', href: 'https://github.com/SaadZaidi1/intelligent-cnc-monitoring' }]
  },
  {
    slug: 'workplace-safety', index: '03', title: 'Workplace safety vision', eyebrow: 'Computer vision · Human activity',
    summary: 'A modular visual safety system where each behavior gets the model best suited to the evidence.',
    status: 'In progress · The Disrupt Labs', accent: 'green',
    tags: ['YOLO', 'MediaPipe', 'LSTM', 'OpenCV', 'Flask'],
    metrics: [{ value: '05', label: 'safety behaviors' }, { value: '03', label: 'model families' }, { value: '01', label: 'modular pipeline' }],
    challenge: 'Phone use, body state, smoke, fire, and guard behavior do not look alike in data. Treating them as one detection problem would hide the temporal and pose information some cases require.',
    approach: [
      'Use object detection for phones, smoke, and fire; pose landmarks for body state; and frame-sequence learning for guard verification.',
      'Source, record, annotate, and normalize datasets per behavior instead of forcing one shared training distribution.',
      'Keep model outputs modular so the Flask, PostgreSQL, and dashboard integration can evolve independently.'
    ],
    outcome: 'The system is under active development. This case study intentionally documents architecture and reasoning only; no employer footage, private data, or unpublished performance claims are shown.',
    links: []
  }
]

export const experience = [
  { date: 'Sep 2026 — now', role: 'Computer Vision Intern', company: 'The Disrupt Labs', note: 'Building modular activity-recognition systems for industrial safety.' },
  { date: 'Jun — Aug 2026', role: 'AI / ML Intern', company: 'Saltec', note: 'Built hybrid anomaly detection across 20+ telecom power use cases.' },
  { date: '2025 — 2026', role: 'Freelance Software Developer', company: 'Independent', note: 'Owned architecture, deployment, and support for full-stack client products.' }
]

export const capabilities = [
  { no: 'A', title: 'See', text: 'Detection, pose, temporal video, OpenCV, YOLO, MediaPipe' },
  { no: 'B', title: 'Reason', text: 'PyTorch, TensorFlow, XGBoost, SHAP, RAG, evaluation' },
  { no: 'C', title: 'Ship', text: 'FastAPI, Flask, Node, PostgreSQL, Celery, Redis, Docker' },
  { no: 'D', title: 'Operate', text: 'Testing, monitoring, payments, CI/CD, Linux, cloud deployment' }
]

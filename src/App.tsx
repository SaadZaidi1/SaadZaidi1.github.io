import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Home } from './pages/Home'
import { CaseStudy } from './pages/CaseStudy'

function Frame() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const isHome = location.pathname === '/'
    if (isHome) {
      document.title = 'Saad Zaidi — AI & Software Engineer'
      document.querySelector('meta[name="description"]')?.setAttribute('content', 'Saad Zaidi builds computer vision systems, production ML pipelines, and the backends around them.')
    }
  }, [location.pathname])

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header">
      <Link className="wordmark" to="/" aria-label="Saad Zaidi, home"><span>SZ</span><small>AI / SWE<br />KHI, PK</small></Link>
      <nav aria-label="Primary navigation">
        <a href="/#work">Work</a><a href="/#experience">Log</a><a href="/#about">Profile</a><a href="/#contact">Contact</a>
      </nav>
      <a className="availability" href="mailto:saadzaidi129@gmail.com"><i /> Open to work</a>
    </header>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work/:slug" element={<CaseStudy />} />
      <Route path="*" element={<Home />} />
    </Routes>
  </>
}

export default function App() { return <Frame /> }

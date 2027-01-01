import emailjs from '@emailjs/browser'
import {
  SiCplusplus, SiDjango, SiDocker, SiFastapi, SiGit, SiGithub, SiHtml5,
  SiHuggingface, SiJavascript, SiJupyter, SiLangchain, SiLanggraph, SiMysql, SiNextdotjs,
  SiOpencv, SiPandas, SiPostgresql, SiPython, SiReact, SiTailwindcss,
  SiTypescript, SiNodedotjs,
} from '@icons-pack/react-simple-icons'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'

type ContactIconName = 'facebook' | 'linkedin' | 'github' | 'email' | 'phone' | 'location'

function ContactIcon({ name }: { name: ContactIconName }) {
  const paths: Record<ContactIconName, ReactNode> = {
    facebook: <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3h2.8v8h3.4Z" />,
    linkedin: <><path d="M5.3 8.2A2.1 2.1 0 1 0 5.3 4a2.1 2.1 0 0 0 0 4.2ZM3.5 20h3.6v-9.8H3.5V20ZM10.2 20h3.6v-5.4c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V20h3.6v-6c0-3-0.6-4.2-3.4-4.2-1.4 0-2.5.8-3.1 1.5v-1.1h-4.6V20Z" /></>,
    github: <path d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 0 1.5 1 1.5 1 .9 1.6 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.6-4.6 4.9.4.3.7 1 .7 2v3c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2Z" />,
    email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    phone: <path d="M6.6 3h3l1.5 4.2-2.2 1.7a16 16 0 0 0 6.2 6.2l1.7-2.2 4.2 1.5v3a3 3 0 0 1-3.3 3A15.7 15.7 0 0 1 3.6 6.3 3 3 0 0 1 6.6 3Z" />,
    location: <><path d="M20 10c0 5.5-8 11-8 11S4 15.5 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill={name === 'facebook' || name === 'linkedin' || name === 'github' ? 'currentColor' : 'none'} stroke={name === 'facebook' || name === 'linkedin' || name === 'github' ? 'none' : 'currentColor'} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

const skillGroups = [
  {
    title: 'Frontend',
    icon: '◇',
    skills: [
      { name: 'HTML', icon: SiHtml5, color: '#e34f26' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
      { name: 'React', icon: SiReact, color: '#61dafb' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
    ],
  },
  {
    title: 'Backend',
    icon: '▤',
    skills: [
      { name: 'Django', icon: SiDjango, color: '#0c8c5a' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
    ],
  },
  {
    title: 'Database',
    icon: '▱',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169e1' },
      { name: 'MySQL', icon: SiMysql, color: '#4479a1' },
    ],
  },
  {
    title: 'DevOps',
    icon: '◇',
    skills: [
      { name: 'Docker', icon: SiDocker, color: '#2496ed' },
      { name: 'Git', icon: SiGit, color: '#f05032' },
      { name: 'GitHub', icon: SiGithub, color: '#ffffff' },
    ],
  },
  {
    title: 'AI / ML',
    icon: '✦',
    skills: [
      { name: 'LLM', icon: SiHuggingface, color: '#ffd21e' },
      { name: 'RAG', icon: SiLangchain, color: '#1c3c3c' },
      { name: 'LangGraph', icon: SiLangchain, color: '#1c3c3c' },
      { name: 'AI Agent', icon: SiHuggingface, color: '#ffd21e' },
    ],
  },
]

function SkillsGrid() {
  return (
    <div className="skills-grid">
      {skillGroups.map((group) => (
        <section className="skill-group" key={group.title}>
          <h3><span>{group.icon}</span>{group.title}</h3>
          <div className="skill-list">
            {group.skills.map(({ name, icon: Icon, color }) => (
              <div className="skill-item" key={name}>
                <Icon aria-hidden="true" style={{ color }} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

const projects = [
  {
    title: 'AI Research Assistant', repo: 'AI-Research-assistant', type: 'AI Agent',
    description: 'An autonomous research agent that searches, evaluates sources, identifies gaps, and generates structured reports.',
    tags: ['TypeScript', 'AI Agent', 'LangGraph'], url: 'https://github.com/Biren26/AI-Research-assistant',
  },
  {
    title: 'Face Recognition', repo: 'Face-Recognition', type: 'Computer Vision',
    description: 'Face detection and recognition for user authentication and authorization.',
    tags: ['Python', 'OpenCV', 'Computer Vision'], url: 'https://github.com/Biren26/Face-Recognition',
  },
  {
    title: 'SmallBazar', repo: 'SmallBazar', type: 'Web Development',
    description: 'A small e-commerce application for browsing and managing online shopping.',
    tags: ['JavaScript', 'E-commerce'], url: 'https://github.com/Biren26/SmallBazar',
  },
  { title: 'Heart Disease Prediction', repo: 'Logistic_Regression_Model', type: 'Machine Learning', description: 'Logistic regression prediction based on symptoms and patient features.', tags: ['Python', 'Jupyter', 'ML'], url: 'https://github.com/Biren26/Logistic_Regression_Model' },
  { title: 'Data Pipeline', repo: 'Data_Pipeline', type: 'Data Science', description: 'A complete data cleaning, preparation, and analysis workflow.', tags: ['Python', 'Pandas', 'Jupyter'], url: 'https://github.com/Biren26/Data_Pipeline' },
  { title: 'ChatBot', repo: 'ChatBot', type: 'Web Development', description: 'A lightweight JavaScript chatbot application.', tags: ['JavaScript', 'Chatbot'], url: 'https://github.com/Biren26/ChatBot' },
  { title: 'Django Backend', repo: 'Django-', type: 'Backend', description: 'Backend development project built with Django.', tags: ['Python', 'Django'], url: 'https://github.com/Biren26/Django-' },
  { title: 'Rock Paper Scissors', repo: 'Rock-Paper-Scissor', type: 'Web Game', description: 'A browser-based Rock Paper Scissors game.', tags: ['JavaScript', 'Game'], url: 'https://github.com/Biren26/Rock-Paper-Scissor' },
  { title: 'Stickman Love Story', repo: 'Stickman-love-story', type: 'Graphics', description: 'An animated story created using C++ graphics.', tags: ['C++', 'Animation'], url: 'https://github.com/Biren26/Stickman-love-story' },
  { title: 'Spirograph', repo: 'Spirograph', type: 'Creative Coding', description: 'Python graphics code for generating spirograph patterns.', tags: ['Python', 'Graphics'], url: 'https://github.com/Biren26/Spirograph' },
  { title: 'Alien Shooting', repo: 'Alien-shooting', type: 'Game', description: 'A space shooting game in which the player destroys alien enemies.', tags: ['Python', 'Game'], url: 'https://github.com/Biren26/Alien-shooting' },
  { title: 'Document Chatbot — RAG', repo: 'document-chatbot-rag', type: 'Generative AI', description: 'Upload and converse with documents using retrieval-augmented generation and an LLM.', tags: ['TypeScript', 'RAG', 'AI Agent'], url: 'https://github.com/Biren26/document-chatbot-rag' },
  { title: 'Mood Activity Recommender', repo: 'Mood-activity-recommender', type: 'Recommendation System', description: 'Recommends activities based on the user’s current mood and preferences.', tags: ['TypeScript', 'ML', 'Recommender'], url: 'https://github.com/Biren26/Mood-activity-recommender' },
  { title: 'Knova', repo: 'AMAYKJHA/knova', type: 'Collaborative AI Platform', description: 'Telemetry-driven educational content recommendation platform with personalized feeds, quizzes, and learning resources.', tags: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL'], url: 'https://github.com/AMAYKJHA/knova' },
  { title: 'LifeLink', repo: 'LifeLink-Project', type: 'Healthcare Collaboration', description: 'A digital blood bank platform connecting blood donors, hospitals, and blood banks with request and inventory management.', tags: ['JavaScript', 'Node.js', 'PostgreSQL'], url: 'https://github.com/coprashant/LifeLink-Project' },
  { title: 'KYC Document Verification', repo: 'Document-verification', type: 'Collaborative AI System', description: 'Driving-license document classification and OCR-based information extraction for identity verification.', tags: ['Python', 'Computer Vision', 'OCR'], url: 'https://github.com/Biren26/Document-verification' },
]

const techLogos: Record<string, { icon: typeof SiPython; color: string }> = {
  Python: { icon: SiPython, color: '#3776ab' },
  TypeScript: { icon: SiTypescript, color: '#3178c6' },
  'AI Agent': { icon: SiHuggingface, color: '#ffd21e' },
  LangGraph: { icon: SiLangchain, color: '#4f9f8c' },
  OpenCV: { icon: SiOpencv, color: '#5c3ee8' },
  'Computer Vision': { icon: SiOpencv, color: '#5c3ee8' },
  JavaScript: { icon: SiJavascript, color: '#f7df1e' },
  Jupyter: { icon: SiJupyter, color: '#f37626' },
  Pandas: { icon: SiPandas, color: '#e70488' },
  Django: { icon: SiDjango, color: '#44b78b' },
  'C++': { icon: SiCplusplus, color: '#00599c' },
  FastAPI: { icon: SiFastapi, color: '#009688' },
  'Next.js': { icon: SiNextdotjs, color: '#ffffff' },
  PostgreSQL: { icon: SiPostgresql, color: '#4169e1' },
  'Node.js': { icon: SiNodedotjs, color: '#5fa04e' },
  RAG: { icon: SiLangchain, color: '#4f9f8c' },
  ML: { icon: SiHuggingface, color: '#ffd21e' },
  Recommender: { icon: SiHuggingface, color: '#ffd21e' },
  OCR: { icon: SiOpencv, color: '#5c3ee8' },
}

function TechTags({ tags }: { tags: string[] }) {
  return (
    <div className="tags tech-tags">
      {tags.map((tag) => {
        const tech = techLogos[tag]
        const Icon = tech?.icon
        return <span key={tag}>{Icon && <Icon style={{ color: tech.color }} aria-hidden="true" />}{tag}</span>
      })}
    </div>
  )
}

function ProjectArtwork({ index, title }: { index: number; title: string }) {
  if (index === 0) return (
    <div className="project-scene research-scene">
      <div className="research-sidebar"><i /><i /><i /><i /></div>
      <div className="research-main">
        <span className="scene-kicker">Research Assistant</span>
        <strong>What would you like to research?</strong>
        <div className="research-sources"><i>PLAN</i><i>SEARCH</i><i>SYNTHESIZE</i></div>
        <div className="research-input">Generate a research report <b>→</b></div>
      </div>
      <div className="research-report"><span /><span /><span /><span /></div>
    </div>
  )

  if (index === 1) return (
    <div className="project-scene face-scene">
      <div className="camera-feed">
        <img src="/profile.png" alt="" />
        <span className="face-box"><i /><i /><i /><i /></span>
        <small>FACE DETECTED</small>
      </div>
      <div className="face-status">
        <span>Recognition status</span>
        <strong><i /> Identity matched</strong>
        <b>98.7%</b>
      </div>
    </div>
  )

  if (index === 2) return (
    <div className="project-scene shop-scene">
      <div className="shop-nav"><strong>small bazar</strong><span>New arrivals　 Cart (2)</span></div>
      <div className="shop-products">
        {[['HEADPHONES', '♫'], ['SNEAKERS', '↟'], ['WATCH', '◷']].map(([name, icon]) => (
          <div className="shop-product" key={name}><span>{icon}</span><small>{name}</small><b>$49.00</b></div>
        ))}
      </div>
    </div>
  )

  if (index === 3) return (
    <div className="project-scene health-scene">
      <div className="health-score"><span>HEART RISK</span><strong>Low</strong><b>12%</b></div>
      <svg viewBox="0 0 500 180" aria-hidden="true">
        <path d="M0 95h80l12-2 12-27 18 67 20-109 20 92 14-21h60l11-2 13-30 18 73 20-111 19 91 15-20h88" />
      </svg>
      <div className="health-metrics"><span>AGE <b>52</b></span><span>BP <b>124</b></span><span>CHOLESTEROL <b>198</b></span></div>
    </div>
  )

  if (index === 4) return (
    <div className="project-scene pipeline-scene">
      <div className="pipeline-node input">RAW DATA<small>12,840 rows</small></div><b>→</b>
      <div className="pipeline-node process">CLEAN<small>validate · transform</small></div><b>→</b>
      <div className="pipeline-node output">INSIGHTS<small>charts · export</small></div>
      <div className="pipeline-bars"><i /><i /><i /><i /><i /><i /></div>
    </div>
  )

  if (index === 5) return (
    <div className="project-scene chat-scene">
      <div className="chat-title"><i /> Assistant <span>online</span></div>
      <div className="chat-bubble user">Can you help me get started?</div>
      <div className="chat-bubble bot">Absolutely. Tell me what you’d like to build.</div>
      <div className="chat-compose">Type your message… <b>➤</b></div>
    </div>
  )

  if (index === 6) return (
    <div className="project-scene django-scene">
      <div className="code-window">
        <span>views.py</span>
        <code><b>class</b> ProductViewSet(ModelViewSet):</code>
        <code>　queryset = Product.objects.<i>all</i>()</code>
        <code>　serializer_class = ProductSerializer</code>
      </div>
      <div className="api-status"><i /> API ONLINE <b>200 OK</b></div>
    </div>
  )

  if (index === 7) return (
    <div className="project-scene rps-scene">
      <span className="rps-score">YOU 3　—　2 CPU</span>
      <img src="/projects/rock.png" alt="" />
      <b>VS</b>
      <img src="/projects/paper.png" alt="" />
      <span className="rps-choice">ROCK　　PAPER　　SCISSORS</span>
    </div>
  )

  if (index === 8) return (
    <div className="project-scene story-scene">
      <div className="story-sun" /><div className="story-ground" />
      <svg viewBox="0 0 500 250" aria-hidden="true">
        <circle cx="190" cy="85" r="15" /><path d="m190 100v70m0-45-45 25m45-25 40 24m-40 21-28 52m28-52 28 52" />
        <circle cx="320" cy="85" r="15" /><path d="m320 100v70m0-45-40 24m40-24 42 26m-42 19-28 52m28-52 28 52M224 165c27-38 62-39 85-2" />
      </svg>
      <span>EVERY FRAME TELLS A STORY</span>
    </div>
  )

  if (index === 9) return (
    <div className="project-scene spiro-scene">
      <svg viewBox="0 0 500 270" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx="250" cy="135" rx="148" ry="49" transform={`rotate(${i * 11.25} 250 135)`} />)}
      </svg>
      <div className="spiro-controls"><span>RADIUS 148</span><span>LOOPS 16</span><span>PALETTE</span></div>
    </div>
  )

  if (index === 11) return (
    <div className="project-scene document-scene">
      <div className="document-file"><i /><i /><i /><small>research.pdf</small></div>
      <div className="document-arrows">→　RETRIEVE　→</div>
      <div className="document-chat">
        <span>DOCUMENT ASSISTANT</span>
        <strong>What is the main finding?</strong>
        <p>The document concludes that retrieval context improves answer accuracy…</p>
        <div>Ask a question <b>➤</b></div>
      </div>
    </div>
  )

  if (index === 12) return (
    <div className="project-scene mood-scene">
      <div className="mood-faces"><button>☹</button><button>😐</button><button className="selected">☺</button></div>
      <strong>How are you feeling?</strong>
      <div className="activity-picks"><span>♪<small>Music</small></span><span>↟<small>Walk</small></span><span>✎<small>Journal</small></span></div>
    </div>
  )

  if (index === 13) return (
    <div className="project-scene knova-scene">
      <div className="knova-nav"><strong>knova</strong><span>Discover　Learning　Quiz</span></div>
      <div className="knova-hero"><div><small>YOUR DAILY FEED</small><strong>Learn smarter,<br />grow faster.</strong><button>Start learning</button></div><div className="knova-bulb">✦</div></div>
      <div className="knova-cards"><i /><i /><i /></div>
    </div>
  )

  if (index === 14) return (
    <div className="project-scene lifelink-scene">
      <div className="blood-mark">♥</div>
      <div className="lifelink-copy"><span>LIFELINK EMERGENCY NETWORK</span><strong>Every drop<br />connects a life.</strong></div>
      <div className="blood-stats"><span><b>O+</b> 24 donors</span><span><b>AB−</b> 8 donors</span><span><b>86</b> requests</span></div>
    </div>
  )

  if (index === 15) return (
    <div className="project-scene kyc-scene">
      <div className="kyc-document"><span>DRIVING LICENSE</span><b>NP</b><div className="kyc-photo">◉</div><i /><i /><i /></div>
      <div className="kyc-scan"><span>DOCUMENT SCAN</span><strong>Verification complete</strong><div><i /> Classification matched</div><div><i /> OCR extracted</div><div><i /> Identity verified</div></div>
    </div>
  )

  return (
    <div className="project-scene alien-scene" style={{ backgroundImage: "url('/projects/alien-background.png')" }}>
      <span className="game-score">SCORE 002450</span>
      <div className="aliens">👾　👾　👾　👾</div>
      <img src="/projects/alien-player.png" alt="" />
      <div className="game-lives">♥ ♥ ♥</div>
      <small className="scene-project-title">{title}</small>
    </div>
  )
}

function App() {
  const [activePanel, setActivePanel] = useState<'about' | 'projects' | 'skills' | 'cv' | 'contact' | null>(null)
  const [contactView, setContactView] = useState<'links' | 'email'>('links')
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [emailError, setEmailError] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const syncPanel = () => {
      const hash = window.location.hash.slice(1)
      setActivePanel(hash === 'about' || hash === 'projects' || hash === 'skills' || hash === 'cv' || hash === 'contact' ? hash : null)
    }
    syncPanel()
    window.addEventListener('popstate', syncPanel)
    window.addEventListener('hashchange', syncPanel)
    document.body.style.overflow = activePanel ? 'hidden' : ''

    return () => {
      window.removeEventListener('popstate', syncPanel)
      window.removeEventListener('hashchange', syncPanel)
      document.body.style.overflow = ''
    }
  }, [activePanel])

  const openPanel = (panel: 'about' | 'projects' | 'skills' | 'cv' | 'contact') => {
    window.history.pushState(null, '', `#${panel}`)
    setActivePanel(panel)
    setMobileMenuOpen(false)
    if (panel === 'contact') {
      setContactView('links')
      setEmailStatus('idle')
      setEmailError('')
    }
  }

  const closePanel = () => {
    window.history.pushState(null, '', window.location.pathname)
    setActivePanel(null)
    setContactView('links')
    setEmailStatus('idle')
    setMobileMenuOpen(false)
  }

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setEmailStatus('sending')
    setEmailError('')

    try {
      await emailjs.sendForm(
        'service_8j9k6rc',
        'template_go95grn',
        form,
        { publicKey: 'dvuLo2AfcREY5Kdiy' },
      )
      form.reset()
      setEmailStatus('sent')
    } catch (error) {
      const detail = error instanceof Error ? error.message
        : error instanceof emailjs.EmailJSResponseStatus ? error.text
        : 'An unexpected error occurred.'
      setEmailError(detail)
      setEmailStatus('error')
    }
  }

  return (
    <>
      <main>
        <header className="nav">
          <a className="brand" href="#home" aria-label="Birendra home">
            Birendra<span>.</span>
          </a>
          <nav className={mobileMenuOpen ? 'mobile-open' : ''} aria-label="Main navigation">
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#about" onClick={(event) => { event.preventDefault(); openPanel('about') }}>About</a>
            <a href="#projects" onClick={(event) => { event.preventDefault(); openPanel('projects') }}>Projects</a>
            <a href="#skills" onClick={(event) => { event.preventDefault(); openPanel('skills') }}>Skills</a>
            <a href="#cv" onClick={(event) => { event.preventDefault(); openPanel('cv') }}>CV</a>
            <a className="mobile-contact-link" href="#contact" onClick={(event) => { event.preventDefault(); openPanel('contact') }}>Contact</a>
          </nav>
          <button
            type="button"
            className="mobile-menu-button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>
          <a className="nav-contact" href="#contact" onClick={(event) => { event.preventDefault(); openPanel('contact') }}>
            Contact <b>↗</b>
          </a>
        </header>

        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Computer Engineering Student</p>
            <h1>Hello!</h1>
            <p className="intro">
              I build thoughtful software and machine learning solutions,
              turning complex ideas into practical digital experiences.
            </p>
            <div className="hero-actions">
              <button type="button" className="hero-primary" onClick={() => openPanel('projects')}>
                Explore My Work <span aria-hidden="true">→</span>
              </button>
              <button type="button" onClick={() => openPanel('about')}>Learn More</button>
            </div>
          </div>

          <div className="portrait-wrap" aria-label="Portrait of Birendra Rawat">
            <div className="portrait-arch">
              <img src="/profile.png" alt="Birendra Rawat" />
            </div>
          </div>
        </section>

        <section className="partners" aria-label="Technology specialties">
          <p>CURRENT FOCUS</p>
          <div className="technology-logos">
            <span className="postgres-logo" title="PostgreSQL"><SiPostgresql /> <small>PostgreSQL</small></span>
            <span className="nextjs-logo" title="Next.js"><SiNextdotjs /> <small>Next.js</small></span>
            <span className="fastapi-logo" title="FastAPI"><SiFastapi /> <small>FastAPI</small></span>
            <span className="llm-logo" title="LLM"><SiHuggingface /> <small>LLM</small></span>
            <span className="agent-logo" title="AI Agent"><SiLanggraph /> <small>AI Agent</small></span>
          </div>
        </section>

        <section className="about">
          <p className="section-label">ABOUT ME</p>
          <h2>
            I build practical software with <em>curiosity, code, and artificial intelligence.</em>
          </h2>
          <p className="about-body">
            I'm Birendra Rawat, a Computer Engineering student passionate about
            full-stack applications, backend systems, machine learning, RAG, and
            AI-powered agents. I’m continuously learning through hands-on projects
            and looking for opportunities to contribute and grow as a Software Engineer.
          </p>
          <button type="button" className="about-more" onClick={() => openPanel('about')}>
            Read my story <span>↗</span>
          </button>
        </section>

        <section className="projects" id="projects">
          <div className="section-heading">
            <div>
              <p className="section-label">SELECTED WORK</p>
              <h2>Projects</h2>
            </div>
            <button type="button" onClick={() => openPanel('projects')}>All projects <b>↗</b></button>
          </div>
          <div className="project-marquee">
            <div className="project-track">
              {[...projects, ...projects].map((project, index) => (
                <article className="project-card" key={`${project.repo}-${index}`}>
                  <div className="project-number">{String((index % projects.length) + 1).padStart(2, '0')}</div>
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <TechTags tags={project.tags} />
                  <a href={project.url} target="_blank" rel="noreferrer"><SiGithub /> View on GitHub <b>↗</b></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills" id="skills">
          <div className="skills-heading">
            <p className="section-label">TECHNICAL SKILLS</p>
            <h2>Tools I work with</h2>
            <p>Technologies I use across frontend, backend, data, infrastructure, and AI.</p>
            <button type="button" className="about-more" onClick={() => openPanel('skills')}>View skills <span>↗</span></button>
          </div>
          <SkillsGrid />
        </section>

      </main>

      {activePanel && (
        <div className="page-panel" role="dialog" aria-modal="true" aria-label={activePanel === 'projects' ? 'Projects' : activePanel === 'cv' ? 'Curriculum vitae' : activePanel === 'skills' ? 'Technical skills' : activePanel === 'about' ? 'About Birendra' : 'Contact Birendra'}>
          <header className="nav persistent-nav">
            <a className="brand" href="#" onClick={(event) => { event.preventDefault(); closePanel() }} aria-label="Birendra home">
              Birendra<span>.</span>
            </a>
            <nav className={mobileMenuOpen ? 'mobile-open' : ''} aria-label="Panel navigation">
              <a href="#" onClick={(event) => { event.preventDefault(); closePanel() }}>Home</a>
              <a className={activePanel === 'about' ? 'active' : ''} href="#about" onClick={(event) => { event.preventDefault(); openPanel('about') }}>About</a>
              <a className={activePanel === 'projects' ? 'active' : ''} href="#projects" onClick={(event) => { event.preventDefault(); openPanel('projects') }}>Projects</a>
              <a className={activePanel === 'skills' ? 'active' : ''} href="#skills" onClick={(event) => { event.preventDefault(); openPanel('skills') }}>Skills</a>
              <a className={activePanel === 'cv' ? 'active' : ''} href="#cv" onClick={(event) => { event.preventDefault(); openPanel('cv') }}>CV</a>
              <a className="mobile-contact-link" href="#contact" onClick={(event) => { event.preventDefault(); openPanel('contact') }}>Contact</a>
            </nav>
            <button
              type="button"
              className="mobile-menu-button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span /><span /><span />
            </button>
            <a className="nav-contact" href="#contact" onClick={(event) => { event.preventDefault(); openPanel('contact') }}>
              Contact <b>↗</b>
            </a>
          </header>

          {activePanel === 'about' ? (
            <article className="about-page">
              <header className="about-page-header">
                <p className="section-label">ABOUT ME</p>
                <h1>Building software with curiosity and purpose.</h1>
                <p>Computer Engineering student · Backend &amp; AI enthusiast</p>
              </header>
              <div className="about-page-layout">
                <div className="about-page-copy">
                  <p>I'm Birendra Rawat, a Computer Engineering student passionate about building software and exploring the possibilities of artificial intelligence.</p>
                  <p>I enjoy turning ideas into practical applications, from developing full-stack web applications and designing backend systems to experimenting with Retrieval-Augmented Generation (RAG) and AI-powered agents.</p>
                  <p>My interests lie in understanding how things work beneath the surface — designing APIs, working with databases, exploring machine learning, and connecting different technologies to build meaningful solutions.</p>
                  <p>I'm continuously learning, experimenting with new technologies, and challenging myself through hands-on projects. Currently, I'm looking for opportunities where I can contribute, collaborate, and grow as a Software Engineer.</p>
                </div>
                <aside className="about-focus">
                  <p className="section-label">CURRENTLY EXPLORING</p>
                  <div><span>01</span>Backend Engineering</div>
                  <div><span>02</span>AI Agents</div>
                  <div><span>03</span>Machine Learning</div>
                  <div><span>04</span>Full-Stack Development</div>
                </aside>
              </div>
            </article>
          ) : activePanel === 'projects' ? (
            <article className="projects-page">
              <header className="projects-page-header">
                <p className="section-label">GITHUB PROJECTS</p>
                <h1>Selected work and experiments.</h1>
                <p>Web applications, AI research, computer vision, machine learning, data pipelines, and creative coding.</p>
                <a href="https://github.com/Biren26" target="_blank" rel="noreferrer">Open GitHub profile <span>↗</span></a>
              </header>
              <div className="project-gallery">
                {projects.map((project, index) => (
                  <article className={`gallery-card tone-${index % 4}`} key={project.repo}>
                    <div className="gallery-visual">
                      <span className="gallery-index">0{index + 1}</span>
                      <ProjectArtwork index={index} title={project.title} />
                    </div>
                    <div className="gallery-content">
                      <p className="project-type">{project.type}</p>
                      <h2>{project.title}</h2>
                      <p>{project.description}</p>
                      <TechTags tags={project.tags} />
                      <a href={project.url} target="_blank" rel="noreferrer"><SiGithub /> View on GitHub <b>↗</b></a>
                    </div>
                  </article>
                ))}
              </div>
            </article>
          ) : activePanel === 'skills' ? (
            <article className="skills-page">
              <header className="skills-page-header">
                <p className="section-label">TECHNICAL SKILLS</p>
                <h1>Tools and technologies I work with.</h1>
                <p>A focused overview of frontend, backend, databases, DevOps, and AI technologies.</p>
              </header>
              <SkillsGrid />
            </article>
          ) : activePanel === 'cv' ? (
            <article className="resume-page">
              <header className="resume-header">
                <div>
                  <p className="section-label">CURRICULUM VITAE</p>
                  <h1>Birendra Rawat</h1>
                  <p className="resume-role">Computer Engineering Student · Software Developer</p>
                </div>
                <div className="resume-contact">
                  <a href="mailto:birenrawat3@gmail.com">birenrawat3@gmail.com</a>
                  <a href="tel:+9779745631742">+977-9745631742</a>
                  <span>Nepal</span>
                </div>
              </header>

              <div className="resume-layout">
                <aside>
                  <section>
                    <h2>Education</h2>
                    <h3>B.E. Computer Engineering</h3>
                    <p>Thapathali Campus<br />Tribhuvan University, Nepal</p>
                    <span>2023 — Present</span>
                  </section>
                  <section>
                    <h2>Technical Skills</h2>
                    <h3>Languages</h3>
                    <p>Python, JavaScript, TypeScript, C++</p>
                    <h3>Frontend</h3>
                    <p>React, Next.js, HTML5, CSS3, Tailwind CSS</p>
                    <h3>Backend &amp; Data</h3>
                    <p>FastAPI, Django, Node.js, Express.js, PostgreSQL, SQL</p>
                    <h3>Machine Learning</h3>
                    <p>Scikit-learn, CNN, Logistic Regression, TF-IDF, Pandas, NumPy</p>
                  </section>
                </aside>

                <div className="resume-main">
                  <section>
                    <h2>About</h2>
                    <p>Computer Engineering student interested in software development, machine learning, and data science. Experienced in building web applications, backend systems, and machine learning projects through academic and personal work.</p>
                  </section>
                  <section>
                    <h2>Selected Projects</h2>
                    <div className="resume-project">
                      <div><h3>Knova</h3><span>Python · FastAPI · Next.js · PostgreSQL</span></div>
                      <p>Educational content platform with personalized feeds for posts, MCQs, and flashcards using interaction telemetry, content retrieval, and collaborative filtering.</p>
                    </div>
                    <div className="resume-project">
                      <div><h3>License KYC Verification</h3><span>Python · CNN · EasyOCR · Flask</span></div>
                      <p>Driving license verification using CNN document classification, OCR extraction, preprocessing, and information validation.</p>
                    </div>
                    <div className="resume-project">
                      <div><h3>LifeLink</h3><span>Node.js · Express · PostgreSQL</span></div>
                      <p>Digital blood bank platform connecting donors, hospitals, and blood banks with inventory and request tracking.</p>
                    </div>
                    <div className="resume-project">
                      <div><h3>More Projects</h3><span>Python · JavaScript · C++</span></div>
                      <p>SmallBazar, Face Recognition System, Heart Disease Prediction, Data Pipeline Analysis, Alien Shooting, ChatBot, and Stickman Love Story.</p>
                    </div>
                  </section>
                </div>
              </div>

              <footer className="resume-footer">
                <span>Open to internships and collaborative projects.</span>
                <a href="/Birendra_cv.pdf" download>Download PDF <b>↓</b></a>
              </footer>
            </article>
          ) : (
            <section className="contact-page">
              {contactView === 'links' ? (
                <div className="connect-interface">
                  <header className="connect-header">
                    <p className="section-label">LET’S CONNECT</p>
                    <h1>Contact Me</h1>
                    <p>Get in touch and let’s connect.</p>
                  </header>
                  <div className="connect-card">
                    <h2>Available for collaborations</h2>
                    <p className="availability">Ready for freelance work and new opportunities</p>
                    <div className="contact-grid">
                      <a href="https://www.facebook.com/biren.rawat.748438" target="_blank" rel="noreferrer" className="contact-method facebook">
                        <span className="contact-icon"><ContactIcon name="facebook" /></span><strong>Facebook</strong><small>Biren Rawat</small>
                      </a>
                      <a href="https://www.linkedin.com/in/birendra-rawat-8a0328315/" target="_blank" rel="noreferrer" className="contact-method linkedin">
                        <span className="contact-icon"><ContactIcon name="linkedin" /></span><strong>LinkedIn</strong><small>Birendra Rawat</small>
                      </a>
                      <a href="https://github.com/Biren26" target="_blank" rel="noreferrer" className="contact-method github">
                        <span className="contact-icon"><ContactIcon name="github" /></span><strong>GitHub</strong><small>Biren26</small>
                      </a>
                      <button type="button" className="contact-method email" onClick={() => setContactView('email')}>
                        <span className="contact-icon"><ContactIcon name="email" /></span><strong>Email</strong><small>birenrawat3@gmail.com</small>
                      </button>
                      <a href="tel:+9779745631742" className="contact-method phone">
                        <span className="contact-icon"><ContactIcon name="phone" /></span><strong>Phone</strong><small>+977 9745631742</small>
                      </a>
                      <a className="contact-method location" href="https://www.google.com/maps/search/?api=1&query=Kathmandu%2C%20Nepal" target="_blank" rel="noreferrer">
                        <span className="contact-icon"><ContactIcon name="location" /></span><strong>Location</strong><small>Kathmandu, Nepal</small>
                      </a>
                    </div>
                    <button type="button" className="email-cta" onClick={() => setContactView('email')}>Send me an email</button>
                  </div>
                </div>
              ) : (
                <div className="email-interface">
                  <div className="email-heading">
                    <span className="email-heading-icon"><ContactIcon name="email" /></span>
                    <p className="section-label">EMAIL</p>
                    <h1>Send me a message</h1>
                    <p>Your message goes directly to birenrawat3@gmail.com.</p>
                  </div>
                  <form onSubmit={sendEmail}>
                    <label>Name<input name="name" type="text" placeholder="Your name" required /></label>
                    <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
                    <label>Message<textarea name="message" rows={6} placeholder="Tell me about your project..." required /></label>
                    <button type="submit" disabled={emailStatus === 'sending'}>
                      {emailStatus === 'sending' ? 'Sending…' : 'Send message'} <span>↗</span>
                    </button>
                    {emailStatus === 'sent' && <p className="form-status success" role="status">Message sent successfully. Thank you!</p>}
                    {emailStatus === 'error' && <p className="form-status error" role="alert">Message could not be sent: {emailError} Please try again or <a href="mailto:birenrawat3@gmail.com">email me directly</a>.</p>}
                  </form>
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </>
  )
}

export default App

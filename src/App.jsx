import { useEffect, useState } from 'react'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="m5 10 3.333 3.333L15 6.667" />
    </svg>
  )
}

function SparkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m12 2 1.94 7.06L21 11l-7.06 1.94L12 20l-1.94-7.06L3 11l7.06-1.94L12 2Z" />
      <path d="m19 16 .97 2.03L22 19l-2.03.97L19 22l-.97-2.03L16 19l2.03-.97L19 16Z" />
    </svg>
  )
}

function ThemeIcon({ theme }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      {theme === 'dark' ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </>
      ) : (
        <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
      )}
    </svg>
  )
}

function App() {
  const [theme, setTheme] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label={content.navigation.homeLabel}>
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
            </span>
            <span>{content.brand.name}</span>
          </a>
          <nav className="main-nav" aria-label={content.navigation.label}>
            {content.navigation.links.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-pressed={theme === 'dark'}
              aria-label={
                theme === 'dark'
                  ? content.navigation.themeToLight
                  : content.navigation.themeToDark
              }
              onClick={() =>
                setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
              }
            >
              <ThemeIcon theme={theme} />
            </button>
            <a className="header-cta" href="#waitlist">
              {content.navigation.cta}
              <ArrowIcon />
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section section-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              {content.hero.eyebrow}
            </p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="primary-button" href="#waitlist">
              {content.hero.button}
              <ArrowIcon />
            </a>
            <p className="hero-note">
              <SparkIcon />
              {content.hero.note}
            </p>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="device-card">
              <div className="device-topline">
                <span className="device-brand">{content.brand.name}</span>
                <span className="device-menu">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="device-image">
                <div className="image-glow" />
                <div className="appliance">
                  <span className="appliance-top" />
                  <span className="appliance-door">
                    <span />
                  </span>
                  <span className="appliance-foot" />
                </div>
                <span className="image-spark spark-one">✦</span>
                <span className="image-spark spark-two">✦</span>
              </div>
              <div className="device-caption">
                <span className="caption-icon">
                  <SparkIcon />
                </span>
                <span>{content.hero.preview.title}</span>
                <span className="caption-status">{content.hero.preview.status}</span>
              </div>
              <div className="device-result">
                <span className="result-label">{content.hero.preview.resultLabel}</span>
                <strong>{content.hero.preview.result}</strong>
                <span className="result-meter">
                  <i />
                </span>
                <span className="result-footnote">
                  <CheckIcon />
                  {content.hero.preview.footnote}
                </span>
              </div>
            </div>
            <div className="floating-note">
              <span className="floating-check">
                <CheckIcon />
              </span>
              <span>{content.hero.preview.floatingNote}</span>
            </div>
            <span className="visual-decoration decoration-top" />
            <span className="visual-decoration decoration-bottom" />
          </div>
        </section>

        <section className="problem-section section-shell" id="problem">
          <div className="section-heading">
            <p className="eyebrow">{content.problem.eyebrow}</p>
            <h2>{content.problem.title}</h2>
            <p>{content.problem.description}</p>
          </div>
          <div className="problem-grid">
            {content.problem.cards.map((card, index) => (
              <article className="problem-card" key={card.title}>
                <span className={`problem-icon problem-icon-${index + 1}`}>
                  <span aria-hidden="true">{card.symbol}</span>
                </span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="card-arrow" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="steps-section" id="how-it-works">
          <div className="section-shell steps-inner">
            <div className="section-heading">
              <p className="eyebrow">{content.steps.eyebrow}</p>
              <h2>{content.steps.title}</h2>
              <p>{content.steps.description}</p>
            </div>
            <div className="steps-grid">
              {content.steps.items.map((step, index) => (
                <article className="step-card" key={step.title}>
                  <div className={`step-illustration step-illustration-${index + 1}`}>
                    <span className="step-number">0{index + 1}</span>
                    <span className="step-symbol" aria-hidden="true">
                      {step.symbol}
                    </span>
                    {index < content.steps.items.length - 1 && (
                      <span className="step-connector" aria-hidden="true">
                        <ArrowIcon />
                      </span>
                    )}
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section-shell" id="faq">
          <div className="section-heading">
            <p className="eyebrow">{content.faq.eyebrow}</p>
            <h2>{content.faq.title}</h2>
          </div>
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="insights-section section-shell" id="what-you-get">
          <div className="insights-copy">
            <p className="eyebrow">{content.insights.eyebrow}</p>
            <h2>{content.insights.title}</h2>
            <p className="section-description">{content.insights.description}</p>
            <ul className="insight-list">
              {content.insights.items.map((item) => (
                <li key={item}>
                  <span className="check-mark">
                    <CheckIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="insights-visual" aria-hidden="true">
            <div className="report-card">
              <div className="report-header">
                <span className="report-icon">
                  <SparkIcon />
                </span>
                <span>{content.insights.preview.title}</span>
                <span className="report-dots">···</span>
              </div>
              <div className="report-line report-line-short" />
              <div className="report-diagnosis">
                <span className="diagnosis-badge">
                  <CheckIcon />
                </span>
                <span>
                  <small>{content.insights.preview.label}</small>
                  <strong>{content.insights.preview.result}</strong>
                </span>
              </div>
              <div className="report-separator" />
              <div className="report-summary">
                <span className="summary-icon">✓</span>
                <span>{content.insights.preview.summary}</span>
              </div>
              <div className="report-lines">
                <i />
                <i />
              </div>
            </div>
            <div className="cost-card">
              <span className="cost-icon">₩</span>
              <span>
                <small>{content.insights.preview.costLabel}</small>
                <strong>{content.insights.preview.cost}</strong>
              </span>
              <span className="cost-trend">↗</span>
            </div>
            <span className="insights-spark" />
          </div>
        </section>

        <Waitlist content={content.waitlist} />
      </main>

      <footer className="site-footer">
        <div className="footer-inner section-shell">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
            </span>
            <span>{content.brand.name}</span>
          </a>
          <p>{content.footer.copyright}</p>
          <a href="#home">{content.footer.backToTop}<ArrowIcon /></a>
        </div>
      </footer>
    </>
  )
}

export default App

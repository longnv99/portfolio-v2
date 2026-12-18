import { person, mascot, skills, toolNotes, contact, milestones } from '@/lib/content'
import calendar from '@/lib/calendar.json'
import { Letter, Notebook, Sleepy, Toolbox } from './Drawings'
import { CopyEmail } from './CopyEmail'
import { Arrow, Github, Paw } from './Icons'
import { Cat } from './Cat'

function Crossing() {
  return (
    <div className="crossing" aria-hidden="true">
      <Paw />
      <Paw />
      <Paw />
    </div>
  )
}
export function Below() {
  return (
    <>
      <Crossing />
      <section id="about" className="about split">
        <div>
          <h2>
            Behind the{' '}
            <span className="ink">
              keyboard
              <svg viewBox="0 0 190 15" aria-hidden="true">
                <path
                  data-draw=""
                  pathLength="1"
                  d="M5 10Q35 2 87 8T184 7"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
          {person.about.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <details>
            <summary>Who’s the real developer?</summary>
            <p>
              Bug is my black cat and {mascot.title}. I write the code. He tests it one paw at a time.
            </p>
          </details>
        </div>
        <figure>
          <Notebook />
          <figcaption>{mascot.story}</figcaption>
        </figure>
      </section>
      <Crossing />
      <div className="split history">
        <section id="experience">
          <h2>My journey</h2>
          <ol reversed>
            {milestones.map(({ period, role, company, text }) => (
              <li key={period} className="timeline-item">
                <svg
                  className="time-line"
                  aria-hidden="true"
                  viewBox="0 0 20 100"
                  preserveAspectRatio="none"
                >
                  <path
                    pathLength="1"
                    data-draw=""
                    d="M10 100 C17 76 3 71 10 43 S5 15 10 0"
                    stroke="var(--accent)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
                <Paw />
                <strong>{period}</strong>
                <h3>
                  <span>{role}</span> <span>at {company}</span>
                </h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
        <section id="skills">
          <div className="tools-heading">
            <h2>Snoopy’s toolbox</h2>
            <Toolbox />
          </div>
          <dl>
            {Object.entries(skills).map(([name, tools]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  {tools.map((tool) => (
                    <button
                      type="button"
                      key={tool}
                      disabled
                      data-tool={tool}
                      data-note={toolNotes[tool as keyof typeof toolNotes]}
                      aria-pressed="false"
                    >
                      <span>{tool}</span>
                    </button>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="tool-note" role="status">
            Pick a tool to see where it fits. Use arrow keys to explore.
          </p>
        </section>
      </div>
      <Crossing />
      <section id="github">
        <div className="section-head">
          <h2>Bug’s Adventure</h2>
          <a href={person.github} className="plain">
            View GitHub <Arrow />
          </a>
        </div>
        <figure>
          <div className="trail" aria-hidden="true">
            <div className="chase">
              <Paw />
              <Paw />
              <Paw />
              <Cat />
              <span className="butterfly" />
            </div>
          </div>
          <div className="weeks" data-first={calendar.first} data-last={calendar.last}>
            <div
              className="calendar"
              role="img"
              aria-label="Daily public GitHub contributions. Taller, darker green keys indicate more activity."
            >
              {Array.from({ length: 12 }, (_, i) => (
                <span
                  aria-hidden="true"
                  key={i}
                  style={{ backgroundPosition: (i / 11) * 100 + '% center' }}
                />
              ))}
            </div>
            <input
              disabled
              aria-label="Guide Bug along the contribution weeks"
              type="range"
              min="0"
              max={Math.floor((calendar.days + new Date(calendar.first).getUTCDay() - 1) / 7)}
              defaultValue="0"
            />
          </div>
          <figcaption>
            <span className="week-label">GitHub contributions</span>
            <span className="sep"> · </span>Updated{' '}
            <time dateTime={calendar.last}>
              {new Date(calendar.last).toLocaleDateString('en-GB', {
                dateStyle: 'medium',
                timeZone: 'UTC',
              })}
            </time>
          </figcaption>
        </figure>
      </section>
      <Crossing />
      <section id="contact" className="split">
        <div>
          <h2>Let’s build something</h2>
          <p>{contact}</p>
          <div className="contact-links">
            <div data-island="email" data-email={person.email}>
              <CopyEmail email={person.email} />
            </div>
            <a href={person.github} className="plain">
              <Github /> GitHub <Arrow />
            </a>
          </div>
        </div>
        <div className="post">
          <Letter />
          <div className="mail-stop" data-stop="letter" />
        </div>
      </section>
    </>
  )
}
export function Footer() {
  return (
    <footer className="shell">
      <div>
        <Sleepy />
        <strong>{mascot.footer}</strong>
      </div>

      <div>
        © {new Date().getFullYear()} Snoopy{' '}
        <a className="plain" href="#top">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

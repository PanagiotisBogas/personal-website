import { Fragment, useEffect, useState } from "react";
import { ArrowIcon, GitHubIcon, LinkedInIcon } from "./components/Icons";
import { history, person, procedures, record, sections, stack } from "./content";

const REV = "2026.12";

function useCurrentSection() {
  const [current, setCurrent] = useState(null);
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setCurrent(visible[0].target.id);
        } else if (window.scrollY < 200) {
          setCurrent(null);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return current;
}

function Index({ current, onPick, details = false }) {
  return (
    <ol className="index">
      {sections.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className={`index__link ink-${s.ink}`}
            aria-current={current === s.id ? "location" : undefined}
            onClick={onPick}
          >
            <span className="code">{s.code}</span>
            <span className="index__label">
              {s.label}
              {details && <small className="index__detail">{s.detail}</small>}
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function App() {
  const current = useCurrentSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const cur = sections.find((s) => s.id === current);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="strip">
        <a className="strip__id" href="#top">
          RB / panagiotis-bogka <span className="strip__rev">rev {REV}</span>
        </a>
        <nav className="strip__nav" aria-label="Contents">
          <Index current={current} />
        </nav>
        <div className="strip__phone">
          {cur && <span className={`code strip__here ink-${cur.ink}`}>{cur.code}</span>}
          <button
            type="button"
            className="strip__menu"
            aria-expanded={menuOpen}
            aria-controls="phone-contents"
            onClick={() => setMenuOpen((o) => !o)}
          >
            Contents
            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
              <path d={menuOpen ? "M2 8l4-4 4 4" : "M2 4l4 4 4-4"} fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        {menuOpen && (
          <nav id="phone-contents" className="strip__drawer" aria-label="Contents">
            <Index current={current} onPick={() => setMenuOpen(false)} />
          </nav>
        )}
      </header>

      <main id="main">
        <section className="owner" id="top" aria-labelledby="name">
          <div className="owner__main">
            <h1 id="name" className="name">
              Panagiotis
              <br />
              Bogka
            </h1>
            <p className="role">
              {person.role}
              <span>{person.employer} · {person.location}</span>
            </p>
            <p className="summary">{person.summary}</p>

            <div className="actions">
              <a className="btn btn--solid" href={person.links.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon /> Escalate: get in touch
              </a>
              <a className="btn btn--line" href={person.links.github} target="_blank" rel="noreferrer">
                <GitHubIcon /> GitHub
              </a>
            </div>

            <dl className="record">
              {record.map(([k, v]) => (
                <div key={k}>
                  <dt className="label">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              <div>
                <dt className="label">Stack</dt>
                <dd className="stack">
                  {stack.map(([t, ink], i) => (
                    <Fragment key={t}>
                      <span className="stack__item">
                        <span className={`ink-${ink}`}>{t}</span>
                        {i < stack.length - 1 && "\u00a0·"}
                      </span>{" "}
                    </Fragment>
                  ))}
                </dd>
              </div>
            </dl>

          </div>

          <aside className="owner__index" aria-labelledby="procedures-title">
            <h2 id="procedures-title" className="index__title">Procedures in this runbook</h2>
            <Index current={current} details />
            <figure className="uptime">
              <div className="uptime__bar" aria-hidden="true">
                <i className="bg-sec" style={{ flex: 6 }} />
                <i className="bg-sec" style={{ flex: 12 }} />
                <i className="bg-rel" style={{ flex: 12 }} />
              </div>
              <figcaption>
                <span className="code">Jul 2024</span>
                <span>Service history at Pfizer: security automation, then SRE</span>
                <span className="code">now</span>
              </figcaption>
            </figure>
          </aside>
        </section>

        {procedures.map((p) => (
          <section key={p.id} className={`proc proc--${p.ink}`} id={p.id.toLowerCase()} aria-labelledby={`${p.id}-t`}>
            <div className="gutter">
              <span className={`code gutter__code ink-${p.ink}`}>{p.id}</span>
              <span className="gutter__scope">Scope: {p.scope}</span>
            </div>
            <div className="proc__body">
              <h2 id={`${p.id}-t`} className="h2">
                <span className={`code h2__code ink-${p.ink}`} aria-hidden="true">{p.id}</span>
                {p.title}
              </h2>
              <p className="lede">{p.summary}</p>
              <div className="work">
                <h3 className="label work__head">Work at Pfizer</h3>
                <ul className="work__list">
                  {p.work.map(([title, body]) => (
                    <li key={title} className="work__item">
                      <strong className="work__title">{title}</strong>
                      <p className="work__body">{body}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <table className="tools">
                <caption className="sr-only">{p.scope} tools</caption>
                <thead>
                  <tr>
                    <th scope="col" className="label">Tool</th>
                    <th scope="col" className="label">Used for</th>
                  </tr>
                </thead>
                <tbody>
                  {p.tools.map(([tool, use]) => (
                    <tr key={tool}>
                      <td className="tools__tool">
                        <span className={`tick bg-${p.ink}`} aria-hidden="true" />
                        {tool}
                      </td>
                      <td className="tools__use">{use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <section className="proc proc--ink" id="rb-04" aria-labelledby="rb-04-t">
          <div className="gutter">
            <span className="code gutter__code">RB-04</span>
            <span className="gutter__scope">Changelog, newest first</span>
          </div>
          <div className="proc__body">
            <h2 id="rb-04-t" className="h2">
              <span className="code h2__code" aria-hidden="true">RB-04</span>
              Service history
            </h2>
            <ol className="log">
              {history.map((h) => (
                <li key={h.code} className="log__row">
                  <span className={`code log__code ink-${h.ink}`}>{h.code}</span>
                  <span className="code log__when">{h.when}</span>
                  <span className="log__what">
                    {h.what}
                    <small>{h.where}</small>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="proc proc--ink escalate" id="rb-05" aria-labelledby="rb-05-t">
          <div className="gutter">
            <span className="code gutter__code">RB-05</span>
            <span className="gutter__scope">Final step</span>
          </div>
          <div className="proc__body">
            <h2 id="rb-05-t" className="escalate__title">
              <span className="code h2__code" aria-hidden="true">RB-05</span>
              Escalate
            </h2>
            <p className="lede">Something worth talking about? Here is the escalation policy.</p>
            <ol className="policy">
              <li>
                <span className="label policy__lvl">Level 1</span>
                <a href={person.links.linkedin} target="_blank" rel="noreferrer" className="policy__link">
                  <LinkedInIcon width="22" height="22" />
                  <span>
                    Message me on LinkedIn
                    <small>The quickest way to reach me</small>
                  </span>
                  <ArrowIcon />
                </a>
              </li>
              <li>
                <span className="label policy__lvl">Level 2</span>
                <a href={person.links.github} target="_blank" rel="noreferrer" className="policy__link">
                  <GitHubIcon width="22" height="22" />
                  <span>
                    View my GitHub
                    <small>github.com/PanagiotisBogas</small>
                  </span>
                  <ArrowIcon />
                </a>
              </li>
            </ol>
          </div>
        </section>
      </main>

      <footer className="foot">
        <span>End of runbook · <span className="code">rev {REV}</span></span>
        <span>© {new Date().getFullYear()} {person.name} · {person.location}</span>
      </footer>
    </>
  );
}

import { content, links, type Lang, type Project } from "../content";

/** Selo com as iniciais enquanto a empresa não tem logo em /public/logos. */
function initials(company: string): string {
  return company
    .split(/[\s—.-]+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

function Metrics({ items }: { items: Project["metrics"] }) {
  if (items.length === 0) return null;
  return (
    <dl className="metrics">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Cards({ projects }: { projects: Project[] }) {
  return (
    <div className="grid">
      {projects.map((p) => (
        <article key={p.name} className="project">
          {p.shots && (
            <div className="shots">
              {p.shots.map((src) => (
                <img key={src} src={src} alt="" width={600} height={1298} loading="lazy" />
              ))}
            </div>
          )}
          <h3>
            {p.url ? (
              <a href={p.url} target="_blank" rel="noreferrer">
                {p.name} ↗
              </a>
            ) : (
              p.name
            )}
          </h3>
          <p className="tagline">{p.tagline}</p>
          <p>{p.description}</p>
          <Metrics items={p.metrics} />
          <Tags items={p.tags} />
        </article>
      ))}
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const c = content[lang];
  const f = c.featured;

  return (
    <>
      <a className="skip" href="#main">
        {lang === "pt" ? "Pular para o conteúdo" : "Skip to content"}
      </a>
      <header className="top">
        <div className="wrap bar">
          <a className="brand" href={`/${lang}/`}>
            Victor Castro
          </a>
          <nav aria-label="Main">
            <a href="#experience">{c.nav.experience}</a>
            <a href="#about">{c.nav.about}</a>
            <a href="#contact">{c.nav.contact}</a>
          </nav>
          <div className="lang" aria-label={c.langLabel}>
            <a href="/en/" aria-current={lang === "en" ? "true" : undefined}>
              EN
            </a>
            <a href="/pt/" aria-current={lang === "pt" ? "true" : undefined}>
              PT
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="wrap">
        <section className="hero">
          <p className="hello">{c.hero.hello}</p>
          <h1>{c.hero.title}</h1>
          <p className="lead">{c.hero.text}</p>
          <div className="ctas">
            <a className="btn primary" href="#contact">
              {c.hero.ctaContact}
            </a>
            <a className="btn" href="#experience">
              {c.hero.ctaExperience}
            </a>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-head">
            <div>
              <h2>{c.experience.title}</h2>
              <p className="muted">{c.experience.subtitle}</p>
            </div>
            <a className="btn small" href={c.experience.cvHref} download>
              {c.experience.cv} ↓
            </a>
          </div>
          <ol className="timeline">
            {c.experience.jobs.map((job) => (
              <li key={job.company} className="job">
                <div className="job-side">
                  <div className="job-side-inner">
                    <h3>
                      {job.logo ? (
                        <img className="logo" src={job.logo} alt="" width={28} height={28} />
                      ) : (
                        <span className="logo mono" aria-hidden="true">
                          {initials(job.company)}
                        </span>
                      )}
                      <span>{job.company}</span>
                    </h3>
                    <p className="period">{job.period}</p>
                    <p className="place">{job.place}</p>
                  </div>
                </div>
                <div className="job-body">
                <p className="role">{job.role}</p>
                <p className="blurb">{job.blurb}</p>
                <ul className="bullets">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <ul className="tags" aria-label="Stack">
                  {job.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {job.company === "SAACI Labs" && (
                  <div id="projects" className="within">
                    <article className="featured">
                      <div className="featured-text">
                        <h3>{f.project.name}</h3>
                        <p className="tagline">{f.project.tagline}</p>
                        <p>{f.project.description}</p>
                        <Metrics items={f.project.metrics} />
                        <Tags items={f.project.tags} />
                      </div>
                      <figure className="mock" aria-label={f.caption}>
                        <ol className="steps">
                          {f.steps.map((s, i) => (
                            <li key={s} style={{ animationDelay: `${i * 0.6}s` }}>
                              <span>{i + 1}</span>
                              {s}
                            </li>
                          ))}
                        </ol>
                        <div className="card">
                          <div className="card-head">
                            <div>
                              <strong>{f.mock.job}</strong>
                              <small>{f.mock.company}</small>
                            </div>
                            <span className="score">{f.mock.score}</span>
                          </div>
                          <ul className="reasons">
                            {f.mock.reasons.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                          <p className="resume">{f.mock.resume}</p>
                          <p className="status">
                            <span className="dot" /> {f.mock.status}
                          </p>
                        </div>
                        <figcaption>{f.caption}</figcaption>
                      </figure>
                    </article>
                    <Cards projects={c.products} />
                    <h4>{c.games.title}</h4>
                    <Cards projects={c.games.projects} />
                  </div>
                )}
                {job.company === "CNPq" && (
                  <div className="within">
                    <Cards projects={[c.research]} />
                  </div>
                )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="section">
          <h2>{c.about.title}</h2>
          {c.about.paragraphs.map((p) => (
            <p key={p} className="prose">
              {p}
            </p>
          ))}
        </section>

        <section id="contact" className="section">
          <h2>{c.contact.title}</h2>
          <p className="prose">{c.contact.text}</p>
          <ul className="contact">
            <li>
              <a href={links.email}>✉ {links.emailText}</a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={links.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="wrap foot">
        <a href={`/${lang}/`}>Victor Castro</a>
        <span>© {new Date().getFullYear()} {c.footer}</span>
      </footer>
    </>
  );
}

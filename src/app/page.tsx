import Image from "next/image";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Flip from "@/components/Flip";
import {
  site,
  about,
  experience,
  education,
  projects,
  skills,
  achievements,
  philosophy,
} from "@/data/site";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const T = ({
  i,
  c = "",
  children,
}: {
  i: number;
  c?: string;
  children: React.ReactNode;
}) => (
  <p className={`t ${c}`} style={{ "--i": i } as React.CSSProperties}>
    {children}
  </p>
);
const pad = (n: number) => String(n).padStart(2, "0");

const Head = ({
  n,
  label,
  t,
  id,
  desc,
}: {
  n: string;
  label: string;
  t: string;
  id: string;
  desc?: string;
}) => (
  <header className="head">
    <span className="rule" data-rule aria-hidden="true" />
    <p className="mono" data-reveal>
      Chapter {n} — {label}
    </p>
    <h2 id={`${id}-h`} data-reveal>
      {t}
    </h2>
    {desc && (
      <p className="head-d" data-reveal>
        {desc}
      </p>
    )}
  </header>
);

export default function Home() {
  const [first, last] = site.name.split(" ");
  const feat = projects.filter((p) => p.big);
  const rest = projects.filter((p) => !p.big);
  return (
    <>
      <Motion />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <section id="top" className="hero" aria-label="Introduction">
          <div className="wrap heroGrid">
            <div>
              <p className="mono" data-hero>
                Chapter 01 — Introduction
              </p>
              <h1>
                <span className="w">
                  <span data-word>{first}</span>
                </span>{" "}
                <span className="w">
                  <span data-word>{last}</span>
                </span>
              </h1>
              <p className="lead" data-hero>
                Building scalable applications and intelligent digital
                experiences.
              </p>
              <p className="sub" data-hero>
                Computer Science &amp; Engineering student at IIIT Sonepat, from
                full-stack platforms to RAG pipelines and agentic AI systems,
                building software that combines performance, usability and
                thoughtful engineering.
              </p>
              <div className="cta" data-hero>
                <a className="btn primary resume" href={site.resume} {...ext}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                    <path d="M14 3v5h5M9 13h6M9 17h6" />
                  </svg>
                  View Resume
                </a>
                <a className="btn" href="#contact">
                  Let&apos;s Connect
                </a>
              </div>
              <p className="social mono" data-hero>
                <a href={site.github} {...ext}>
                  GitHub
                </a>
                <a href={site.linkedin} {...ext}>
                  LinkedIn
                </a>
                <a href={`mailto:${site.email}`}>Email</a>
              </p>
            </div>
            <div className="stage">
              <Flip
                className="portrait heroImg"
                label="Rajan Kumar, show profile details"
                morph="/images/hero-strips.jpg"
                panel={
                  <>
                    <T i={0} c="big">
                      {site.name}
                    </T>
                    <T i={1}>Full-Stack Developer &amp; AI Engineer</T>
                    <T i={2}>B.Tech CSE, IIIT Sonepat</T>
                    <T i={3} c="mono">
                      MERN Stack · Backend Engineering · Generative AI · RAG
                    </T>
                  </>
                }
              >
                <Image
                  src="/images/hero.jpg"
                  alt="Portrait of Rajan Kumar"
                  fill
                  priority
                  sizes="(min-width:900px) 45vw, 90vw"
                />
              </Flip>
            </div>
          </div>
          <a className="scroll mono wrap" href="#about" data-hero>
            Scroll to discover ↓
          </a>
        </section>

        <section id="about" aria-labelledby="about-h">
          <div className="wrap">
            <Head
              n="02"
              label="About"
              t="Engineering with curiosity"
              id="about"
            />
            <div className="split">
              <div data-reveal>
                <Flip
                  className="portrait small"
                  label="Rajan Kumar, show education summary"
                  panel={
                    <>
                      <T i={0} c="mono">
                        Education
                      </T>
                      <T i={1} c="big">
                        IIIT Sonepat
                      </T>
                      <T i={2}>
                        B.Tech, Computer Science &amp; Engineering · 2023–2027
                      </T>
                      <T i={3} c="mono">
                        CGPA 8.5/10 · 600+ DSA problems solved
                      </T>
                    </>
                  }
                >
                  <Image
                    src="/images/about.jpg"
                    alt="Rajan Kumar in a tuxedo, studio portrait"
                    fill
                    sizes="(min-width:900px) 30vw, 90vw"
                  />
                </Flip>
              </div>
              <div>
                {about.map((p, i) => (
                  <p key={i} className="prose" data-reveal>
                    {p}
                  </p>
                ))}
                <h3 className="mono sub-h" data-reveal>
                  Principles
                </h3>
                <ol className="pr">
                  {philosophy.map((p, i) => (
                    <li key={p} data-reveal>
                      <span className="mono">{pad(i + 1)}</span>
                      {p}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="education" aria-labelledby="education-h">
          <div className="wrap">
            <Head
              n="03"
              label="Education"
              t="Where the foundations were built"
              id="education"
            />
            <ol className="tl">
              {education.map((e) => (
                <li key={e.name} data-reveal>
                  <p className="mono">{e.period}</p>
                  <div>
                    <h3>{e.name}</h3>
                    <p className="deg">{e.degree}</p>
                    <p className="mono">{e.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-h">
          <div className="wrap">
            <Head
              n="04"
              label="Experience"
              t="Building in production environments"
              id="experience"
            />
            {experience.map((x) => (
              <article className="xp" key={x.org} data-reveal>
                <div>
                  <p className="mono">{x.dates}</p>
                  <p className="org">{x.org}</p>
                </div>
                <div>
                  <h3>{x.role}</h3>
                  <p className="tags mono">{x.stack.join(" · ")}</p>
                </div>
                <ul>
                  {x.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-h">
          <div className="wrap">
            <Head
              n="05"
              label="Technical expertise"
              t="The toolkit, by domain"
              id="skills"
            />
            <dl className="sk">
              {skills.map((g) => (
                <div key={g.group} data-reveal>
                  <dt className="mono">{g.group}</dt>
                  <dd>
                    {g.items.map((i) => (
                      <span key={i}>{i}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-h">
          <div className="wrap">
            <Head
              n="06"
              label="Selected projects"
              t="Engineering, in practice"
              id="projects"
              desc="Backend systems, full-stack products and AI projects. Each one links to its source on GitHub."
            />
            {feat.map((p, i) => (
              <article
                key={p.name}
                className={`case${i % 2 ? " flip" : ""}`}
                data-reveal
              >
                <Flip
                  className="plate"
                  label={`${p.name}, show tech stack`}
                  panel={
                    <>
                      <T i={0} c="mono">
                        Built with
                      </T>
                      {p.stack.map((s, k) => (
                        <T key={s} i={k + 1}>
                          {s}
                        </T>
                      ))}
                    </>
                  }
                >
                  <span className="num">{pad(i + 1)}</span>
                  <span className="mono">{p.cat}</span>
                </Flip>
                <div>
                  <div className="meta">
                    <span className="mono">
                      Project {pad(i + 1)} / {pad(projects.length)}
                    </span>
                    <span className="mono">{p.cat}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p className="d">{p.desc}</p>
                  <div className="grp">
                    <h4 className="mono">Features</h4>
                    <ul>
                      {p.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="grp">
                    <h4 className="mono">Built with</h4>
                    <div className="chips">
                      {p.stack.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <a className="link" href={p.href} {...ext}>
                    View on GitHub ↗
                  </a>
                </div>
              </article>
            ))}
            <h3 className="mono sub-h" data-reveal>
              More work
            </h3>
            <ul className="mini">
              {rest.map((p, i) => (
                <li key={p.name} data-reveal>
                  <a href={p.href} {...ext}>
                    <span className="mono">{pad(feat.length + i + 1)}</span>
                    <h3>{p.name}</h3>
                    <span className="mono c">{p.cat}</span>
                    <span className="arr" aria-hidden="true">
                      ↗
                    </span>
                    <div className="more">
                      <p>
                        {p.desc}
                        {p.stack.length ? ` — ${p.stack.join(", ")}` : ""}
                      </p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="achievements" aria-labelledby="achievements-h">
          <div className="wrap">
            <Head
              n="07"
              label="Achievements"
              t="Milestones and recognition"
              id="achievements"
              desc="Competitive programming, innovation challenges, national examinations and scholarships."
            />
            <ul className="ach">
              {achievements.map((a) => (
                <li key={a.title} data-reveal>
                  <span className="fig">{a.figure}</span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="end" aria-labelledby="contact-h">
          <div className="wrap">
            <Head
              n="08"
              label="The next chapter"
              t="Let's Build Something Meaningful"
              id="contact"
            />
            <p className="prose" data-reveal>
              I&apos;m always interested in connecting with developers,
              engineers and people building innovative products. Whether
              it&apos;s a collaboration, an interesting project, or a
              conversation about software engineering and AI, feel free to reach
              out.
            </p>
            <div className="cta" data-reveal>
              <a className="btn primary" href={`mailto:${site.email}`}>
                Get In Touch
              </a>
            </div>
            <p className="social mono" data-reveal>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.linkedin} {...ext}>
                LinkedIn
              </a>
              <a href={site.github} {...ext}>
                GitHub
              </a>
            </p>
          </div>
        </section>
      </main>
      <footer className="foot">
        <div className="wrap mono">
          <span>© 2026 {site.name}</span>
          <span>Built with Next.js · SCSS</span>
        </div>
      </footer>
    </>
  );
}

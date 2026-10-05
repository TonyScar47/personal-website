import Link from 'next/link';
import Prompt from '@/components/Prompt';
import Typewriter from '@/components/Typewriter';
import { GitHubIcon, LinkedInIcon, GmailIcon, AwardIcon } from '@/components/Icons';
import { social, projects, roles, skills } from '@/lib/data';

export default function Home() {
  return (
    <>
      <section className="hero container">
        <Prompt path="~" command="./whoami" />
        <h1 className="hero__name">
          TonyScar<span className="accent">47</span>
        </h1>
        <p className="hero__tag">
          Antonio Scarano. I break, build, and automate things. Computer Science &amp; Automation
          Engineering student at the Polytechnic University of Bari and CTF player.
        </p>

        <div className="term">
          <div className="term__bar">
            <span className="term__dot dot--r" />
            <span className="term__dot dot--y" />
            <span className="term__dot dot--g" />
            <span className="term__title">roles — zsh</span>
          </div>
          <div className="term__body">
            <div className="line">
              <span className="prompt">$</span> cat roles.txt
            </div>
            <div className="line roles">
              <Typewriter words={roles} />
              <span className="cursor" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="social">
          <a href={social.github} target="_blank" rel="me noopener"><GitHubIcon /> GitHub</a>
          <a href={social.linkedin} target="_blank" rel="me noopener"><LinkedInIcon /> LinkedIn</a>
          <a href={social.credly} target="_blank" rel="me noopener"><AwardIcon /> Credly</a>
          <a href={`mailto:${social.email}`}><GmailIcon /> Email</a>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <Prompt command="cat about.md" />
          <h2>About</h2>
          <div className="about__grid">
            <div>
              <p>
                I&apos;m <strong>Antonio Scarano</strong>, a Computer Science &amp; Automation
                Engineering student at the <strong>Polytechnic University of Bari</strong>. I like
                understanding how systems work by taking them apart, and CTFs are where I practice
                it.
              </p>
              <p>
                In 2026 I was selected among the top students at PoliBa for{' '}
                <strong>CINI CyberChallenge.IT</strong> and qualified as a{' '}
                <strong>National Finalist</strong>. The training covered Jeopardy and Attack/Defense
                challenges, along with the theory behind common software vulnerabilities and how to
                defend against them.
              </p>
              <p>
                Right now I&apos;m writing up the challenges I solved during training, keeping my
                Arch Linux setup public, and working through security courses.
              </p>
            </div>
            <div className="stack">
              <h3>Core stack</h3>
              <div className="chips">
                {skills.core.map((skill) => (
                  <span className="chip" key={skill}>{skill}</span>
                ))}
              </div>
              <h3>Security</h3>
              <div className="chips">
                {skills.security.map((skill) => (
                  <span className="chip" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="container">
          <Prompt command="ls ~/projects" />
          <h2>Projects</h2>
          <div className="grid grid--3">
            {projects.map((p) => (
              <article className={p.featured ? 'card card--featured' : 'card'} key={p.name}>
                <div className="card__head">
                  <span className="card__title">
                    <a href={p.href} target="_blank" rel="noopener">{p.name}</a>
                  </span>
                  {p.featured && <span className="badge-featured">featured</span>}
                </div>
                <p className="card__desc">{p.desc}</p>
                <div className="card__meta">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="more-link">
            <Link href="/projects">→ timeline view</Link>
          </p>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <Prompt command="./contact.sh" />
          <h2>Get in touch</h2>
          <p className="muted contact__text">
            Open to CTF teams and cybersecurity opportunities. Email or LinkedIn is the fastest way
            to reach me.
          </p>
          <div className="social">
            <a href={`mailto:${social.email}`}><GmailIcon /> {social.email}</a>
            <a href={social.linkedin} target="_blank" rel="me noopener"><LinkedInIcon /> LinkedIn</a>
            <a href={social.github} target="_blank" rel="me noopener"><GitHubIcon /> GitHub</a>
          </div>
        </div>
      </section>
    </>
  );
}

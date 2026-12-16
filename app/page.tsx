import Link from 'next/link';
import Desktop from '@/components/Desktop';
import ParityBoard from '@/components/ParityBoard';
import Window from '@/components/Window';
import { challenges, site, skills, social } from '@/lib/data';

export default function Home() {
  return (
    <>
      <div className="tiles tiles--intro">
        <Window area="intro" active>
          <h1>{site.name}</h1>
          <p className="lead">
            I study Computer Science and Automation Engineering at the Polytechnic University of
            Bari. I like understanding how systems work by taking them apart, and CTFs are where
            I practise it.
          </p>
          <p>
            In 2026 I was selected at PoliBa for CyberChallenge.IT, the cybersecurity training
            programme run by CINI, and qualified as a national finalist.
          </p>
          <ul className="links" role="list">
            <li><a href={social.github} rel="me">GitHub</a></li>
            <li><a href={social.linkedin} rel="me">LinkedIn</a></li>
            <li><a href={`mailto:${social.email}`}>Email</a></li>
          </ul>
        </Window>

        <Window area="desktop" as="div" className="window--flush">
          <Desktop sizes="(max-width: 900px) 100vw, 45vw" />
        </Window>

        <Window area="now">
          <h2>Right now</h2>
          <p>
            I&apos;m writing up the challenges I solved during training, keeping my Arch Linux
            setup public, and working through security courses.
          </p>
        </Window>
      </div>

      <div className="heading">
        <h2>Three challenges from the training</h2>
        <p>One each from network, hardware and web, with the step that solved it.</p>
      </div>
      <div className="tiles tiles--challenges">
        {challenges.map((challenge) => (
          <Window as="article" key={challenge.name}>
            <h3>{challenge.name}</h3>
            <p className="category">{challenge.category}</p>
            {challenge.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {challenge.board && <ParityBoard />}
            <p className="more">
              <a href={challenge.href}>Read the {challenge.name} writeup</a>
            </p>
          </Window>
        ))}
      </div>

      <div className="tiles tiles--end">
        <Window>
          <h2>What I work with</h2>
          <dl className="skills">
            {skills.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
          <p className="more">
            <Link href="/projects">See the projects</Link>
          </p>
        </Window>
        <Window>
          <h2 id="contact">Get in touch</h2>
          <p>
            I&apos;m open to CTF teams and cybersecurity opportunities. Email or LinkedIn is the
            fastest way to reach me.
          </p>
          <p>
            <a className="email" href={`mailto:${social.email}`}>{social.email}</a>
          </p>
        </Window>
      </div>
    </>
  );
}

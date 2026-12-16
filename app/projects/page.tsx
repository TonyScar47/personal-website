import type { Metadata } from 'next';
import Desktop from '@/components/Desktop';
import Window from '@/components/Window';
import { projects, social } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Projects by Antonio Scarano: CyberChallenge.IT writeups, an automated Arch Linux setup and a Windows 11 theming guide.',
};

export default function ProjectsPage() {
  return (
    <>
      <div className="heading heading--page">
        <h1>Projects</h1>
        <p>
          The code and the documentation are on <a href={social.github}>GitHub</a>.
        </p>
      </div>
      <div className="tiles tiles--projects">
        {projects.map((project, index) => (
          <Window
            as="article"
            key={project.name}
            active={index === 0}
            className={project.screenshot ? 'window--wide' : undefined}
          >
            <div className="stack">
              <h2>{project.name}</h2>
              <p className="lead">{project.summary}</p>
              {project.details.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="more">
                <a href={project.href}>Open {project.name} on GitHub</a>
              </p>
            </div>
            {project.screenshot && <Desktop sizes="(max-width: 900px) 100vw, 50vw" lazy />}
          </Window>
        ))}
      </div>
    </>
  );
}

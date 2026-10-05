import type { Metadata } from 'next';
import Prompt from '@/components/Prompt';
import { projects } from '@/lib/data';
import styles from './projects.module.css';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Projects by Antonio Scarano (TonyScar47): CTF writeups, Linux ricing and automation.',
};

export default function ProjectsPage() {
  return (
    <section className="section">
      <div className="container">
        <Prompt path="~/projects" command="git log --graph" />
        <h2>Projects</h2>

        <div className={styles.timeline}>
          {projects.map((p, i) => {
            const side = i % 2 === 0 ? styles.right : styles.left;
            return (
              <div className={`${styles.item} ${side}`} key={p.name}>
                <span className={styles.node}>{String(i + 1).padStart(2, '0')}</span>
                <article className={styles.card}>
                  <div className={styles.cardHead}>
                    <a className={styles.title} href={p.href} target="_blank" rel="noopener">
                      {p.name}
                    </a>
                    {p.featured && <span className="badge-featured">featured</span>}
                  </div>
                  <p className={styles.desc}>{p.desc}</p>
                  <div className={styles.tags}>
                    {p.tags.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

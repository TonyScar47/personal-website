import type { Metadata } from 'next';
import Prompt from '@/components/Prompt';
import { certificates, courses, social, type Credential } from '@/lib/data';
import styles from './certificates.module.css';

export const metadata: Metadata = {
  title: 'Certificates & Courses',
  description: 'Certificates and courses completed by Antonio Scarano (TonyScar47).',
};

function groupByIssuer(items: Credential[]) {
  const groups = new Map<string, Credential[]>();
  for (const item of items) {
    groups.set(item.issuer, [...(groups.get(item.issuer) ?? []), item]);
  }
  return Array.from(groups);
}

function CredentialCard({ item, showIssuer = false }: { item: Credential; showIssuer?: boolean }) {
  return (
    <article className={styles.card}>
      <img src={item.image} alt={item.name} width={76} height={76} className={styles.img} />
      <div className={styles.body}>
        <p className={styles.name}>{item.name}</p>
        {showIssuer && <p className={styles.issuer}>{item.issuer}</p>}
        {item.date && <p className={styles.date}>Issued {item.date}</p>}
      </div>
    </article>
  );
}

export default function CertificatesPage() {
  return (
    <section className="section">
      <div className="container">
        <Prompt path="~/certs" command="ls -la" />
        <h2>Certificates &amp; Courses</h2>

        <div className={styles.group}>
          <h3 className={styles.heading}>Certificates</h3>
          {groupByIssuer(certificates).map(([issuer, items]) => (
            <div className={styles.issuerGroup} key={issuer}>
              <h4 className={styles.issuerName}>{issuer}</h4>
              <div className={styles.grid}>
                {items.map((item) => (
                  <CredentialCard key={item.name} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.group}>
          <h3 className={styles.heading}>Courses</h3>
          <div className={styles.grid}>
            {courses.map((item) => (
              <CredentialCard key={item.name} item={item} showIssuer />
            ))}
          </div>
        </div>

        <p className="more-link">
          <a href={social.credly} target="_blank" rel="noopener">→ view badges on Credly</a>
        </p>
      </div>
    </section>
  );
}
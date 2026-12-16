import type { Metadata } from 'next';
import Credentials from '@/components/Credentials';
import Window from '@/components/Window';
import { certificates, courses, social } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Certificates',
  description: 'Certificates and courses completed by Antonio Scarano.',
};

export default function CertificatesPage() {
  return (
    <>
      <div className="heading heading--page">
        <h1>Certificates</h1>
        <p>
          All of them, small ones included: my CV only lists the main ones. The badges are also on{' '}
          <a href={social.credly}>Credly</a>.
        </p>
      </div>
      <div className="tiles">
        <Window active>
          <h2 className="visually-hidden">Certificates by issuer</h2>
          <Credentials issuers={certificates} />
        </Window>
        <Window>
          <h2>Courses</h2>
          <Credentials issuers={courses} />
        </Window>
      </div>
    </>
  );
}

import Link from 'next/link';
import Prompt from '@/components/Prompt';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <Prompt path="~" command="cat 404" />
        <h2>404: not found</h2>
        <p className="muted">This page doesn&apos;t exist.</p>
        <p className="more-link">
          <Link href="/">← back home</Link>
        </p>
      </div>
    </section>
  );
}

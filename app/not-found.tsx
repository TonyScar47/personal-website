import Link from 'next/link';
import Window from '@/components/Window';

export default function NotFound() {
  return (
    <Window active>
      <h1>There is no page here</h1>
      <p>The link may be old, or the address may have a typo.</p>
      <p>
        <Link href="/">Go to the home page</Link>
      </p>
    </Window>
  );
}

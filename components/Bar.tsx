'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/lib/data';

const links = [
  { href: '/', label: 'home' },
  { href: '/projects', label: 'projects' },
  { href: '/certificates', label: 'certificates' },
];

export default function Bar() {
  const pathname = usePathname();

  return (
    <header className="bar">
      <p className="bar__name">{site.handle}</p>
      <nav aria-label="Main">
        <ul className="bar__links">
          {links.map(({ href, label }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link href={href} aria-current={active ? 'page' : undefined}>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

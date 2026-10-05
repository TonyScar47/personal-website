'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/#about', label: 'about' },
  { href: '/projects', label: 'projects' },
  { href: '/certificates', label: 'certificates' },
  { href: '/#contact', label: 'contact' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="nav">
      <div className="nav__inner">
        <Link href="/" className="nav__brand">
          <span className="sigil">~/</span>TonyScar47
        </Link>
        <div className="nav__links">
          {links.map(({ href, label }) => {
            const isAnchor = href.includes('#');
            const active = !isAnchor && pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                data-anchor={isAnchor || undefined}
                aria-current={active ? 'page' : undefined}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

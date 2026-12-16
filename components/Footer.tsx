import { site } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {site.name}</p>
      <p>The gaps, borders and colours come from my Hyprland config.</p>
    </footer>
  );
}

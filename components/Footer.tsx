export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span>© {new Date().getFullYear()} Antonio Scarano</span>
        <span>built with next.js, themed with catppuccin mocha</span>
      </div>
    </footer>
  );
}

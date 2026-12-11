import { brand, nav } from '@/data/content';
import { Icon } from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <a href="#home" className="footer-brand" aria-label="3 Monkeys Lembongan, back to top">
          <img src="/images/logo-monkeys-aqua.png" width="600" height="160" alt="" />
          <span className="footer-brand-name">3 Monkeys Lembongan</span>
        </a>
        <nav className="footer-nav" aria-label="Footer">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="footer-contact">
          <a href={brand.phoneHref} className="footer-phone">{brand.phone}</a>
          <a href={brand.instagram} target="_blank" rel="noopener" aria-label="Instagram">
            <Icon name="instagram" size={22} />
          </a>
          <a href={brand.facebook} target="_blank" rel="noopener" aria-label="Facebook">
            <Icon name="facebook" size={22} />
          </a>
        </div>
        <p className="footer-copy">© 2026<span className="copy-name"> 3 Monkeys Lembongan</span></p>
      </div>
    </footer>
  );
}

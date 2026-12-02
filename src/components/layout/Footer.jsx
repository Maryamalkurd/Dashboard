import { Facebook, Instagram, Youtube } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext.jsx';

const COLUMNS = [
  { title: 'footer.product', links: ['footer.allModules', 'footer.crm', 'footer.billing', 'footer.reporting'] },
  { title: 'footer.community', links: ['footer.service', 'footer.profile', 'footer.training', 'footer.resources'] },
  { title: 'footer.support', links: ['footer.guides', 'footer.contact', 'footer.status'] },
];

export default function Footer() {
  const { t } = useSettings();
  return (
    <footer className="footer">
      <div className="footer__cols">
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2>{t(col.title)}</h2>
            <ul>
              {col.links.map((l) => (
                <li key={l}><a href="#top" onClick={(e) => e.preventDefault()}>{t(l)}</a></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h2>{t('footer.follow')}</h2>
          <div className="footer__social">
            <a href="#top" onClick={(e) => e.preventDefault()} aria-label="Facebook"><Facebook size={18} /></a>
            <a href="#top" onClick={(e) => e.preventDefault()} aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#top" onClick={(e) => e.preventDefault()} aria-label="YouTube"><Youtube size={18} /></a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <span className="brand"><span>H</span>ighnous</span>
        <small className="muted">© {new Date().getFullYear()} Highnous. {t('footer.rights')}</small>
      </div>
    </footer>
  );
}

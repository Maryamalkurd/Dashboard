import { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext.jsx';
import useDismiss from '../../hooks/useDismiss.js';
import { MAIN_NAV } from './navConfig.js';

/** Desktop secondary navigation with dropdown groups. On small screens the Sidebar takes over. */
export default function SubNav() {
  const { t } = useSettings();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(null), []);
  useDismiss(ref, close, open !== null);
  useEffect(close, [pathname, close]);

  return (
    <nav className="subnav" aria-label={t('nav.main')}>
      <ul ref={ref}>
        {MAIN_NAV.map((item) =>
          item.children ? (
            <li key={item.key} className="subnav__group">
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={open === item.key}
                onClick={() => setOpen((cur) => (cur === item.key ? null : item.key))}
              >
                {t(item.key)}
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              {open === item.key && (
                <ul className="popover popover--narrow popover--start menu-list">
                  {item.children.map((c) => (
                    <li key={c.key}>
                      <NavLink to={c.to}>{t(c.key)}</NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ) : (
            <li key={item.key}>
              <NavLink to={item.to} end={item.to === '/'}>
                {t(item.key)}
              </NavLink>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

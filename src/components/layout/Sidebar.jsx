import { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext.jsx';
import { APP_NAV, MAIN_NAV } from './navConfig.js';

const flatten = (items) => items.flatMap((i) => (i.children ? i.children.map((c) => ({ ...c, icon: i.icon })) : [i]));

export default function Sidebar({ open, onClose }) {
  const { t } = useSettings();
  const { pathname } = useLocation();
  const closeRef = useRef(null);

  useEffect(onClose, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const renderGroup = (title, items) => (
    <div className="sidebar__group">
      <h2>{title}</h2>
      <ul>
        {flatten(items).map(({ key, to, icon: Icon }) => (
          <li key={key}>
            <NavLink to={to} end={to === '/'}>
              <Icon size={18} aria-hidden="true" />
              {t(key)}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <div className={`scrim ${open ? 'is-open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`sidebar ${open ? 'is-open' : ''}`} aria-label={t('nav.main')} aria-hidden={!open}>
        <div className="sidebar__head">
          <span className="brand"><span>H</span>ighnous</span>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label={t('common.close')} tabIndex={open ? 0 : -1}>
            <X size={20} />
          </button>
        </div>
        {renderGroup(t('nav.main'), MAIN_NAV)}
        {renderGroup(t('nav.apps'), APP_NAV)}
      </aside>
    </>
  );
}

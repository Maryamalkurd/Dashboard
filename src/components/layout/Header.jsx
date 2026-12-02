import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Check, Globe, LogOut, Menu, Moon, RotateCcw, Search, Sun, User, Users, X, Settings } from 'lucide-react';
import { LANGUAGES, useSettings } from '../../context/SettingsContext.jsx';
import { useData } from '../../context/DataContext.jsx';
import useDismiss from '../../hooks/useDismiss.js';
import Avatar from '../ui/Avatar.jsx';
import ContactsPanel from './ContactsPanel.jsx';

export default function Header({ onOpenSidebar }) {
  const { t, lang, setLang, theme, toggleTheme } = useSettings();
  const {
    query, setQuery, notifications, readNotification, readAllNotifications,
    clearNotifications, resetDemoData,
  } = useData();

  const [open, setOpen] = useState(null);
  const actionsRef = useRef(null);
  const searchRef = useRef(null);

  const close = useCallback(() => setOpen(null), []);
  useDismiss(actionsRef, close, open !== null);
  const toggle = (id) => setOpen((cur) => (cur === id ? null : id));

  // Press "/" anywhere to jump to search.
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName ?? '';
      if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const unread = notifications.filter((n) => !n.read).length;

  const trigger = (id, label, icon, extra) => (
    <button
      type="button"
      className={`icon-btn ${open === id ? 'is-open' : ''}`}
      onClick={() => toggle(id)}
      aria-haspopup="true"
      aria-expanded={open === id}
      aria-label={label}
    >
      {icon}
      {extra}
    </button>
  );

  return (
    <header className="header">
      <div className="header__bar">
        <button type="button" className="icon-btn" onClick={onOpenSidebar} aria-label={t('header.openMenu')}>
          <Menu size={20} />
        </button>

        <Link to="/" className="brand" aria-label="Highnous">
          <span>H</span>ighnous
        </Link>

        <label className="search">
          <Search size={16} aria-hidden="true" />
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            aria-label={t('search.placeholder')}
          />
          {query ? (
            <button type="button" className="icon-btn icon-btn--tiny" onClick={() => setQuery('')} aria-label={t('common.clear')}>
              <X size={14} />
            </button>
          ) : (
            <kbd aria-hidden="true">/</kbd>
          )}
        </label>

        <div className="header__actions" ref={actionsRef}>
          <div className="anchor">
            {trigger('notifications', t('header.notifications'), <Bell size={19} />,
              unread > 0 && <span className="pip" aria-label={t('header.unread', { n: unread })}>{unread}</span>)}
            {open === 'notifications' && (
              <div className="popover popover--wide">
                <div className="popover__head">
                  <strong>{t('header.notifications')}</strong>
                  <span>
                    <button type="button" className="link-btn" onClick={readAllNotifications}>{t('header.markAllRead')}</button>
                    <button type="button" className="link-btn" onClick={clearNotifications}>{t('header.clearAll')}</button>
                  </span>
                </div>
                {notifications.length === 0 ? (
                  <p className="muted popover__empty">{t('header.noNotifications')}</p>
                ) : (
                  <ul className="notif-list">
                    {notifications.map((n) => (
                      <li key={n.id}>
                        <button type="button" className={n.read ? '' : 'is-unread'} onClick={() => readNotification(n.id)}>
                          <Avatar name={n.name} size={38} />
                          <span>
                            <strong>{n.name}</strong>
                            <small>{n.text}</small>
                          </span>
                          <time>{n.time}</time>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="anchor">
            {trigger('language', t('header.language'), <Globe size={19} />)}
            {open === 'language' && (
              <div className="popover popover--narrow">
                <ul className="menu-list">
                  {LANGUAGES.map((l) => (
                    <li key={l.code}>
                      <button
                        type="button"
                        onClick={() => { setLang(l.code); close(); }}
                        aria-current={lang === l.code}
                      >
                        {l.label}
                        {lang === l.code && <Check size={16} aria-hidden="true" />}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('settings.light') : t('settings.dark')}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <div className="anchor">
            {trigger('settings', t('header.settings'), <Settings size={19} />)}
            {open === 'settings' && (
              <div className="popover popover--narrow">
                <ul className="menu-list">
                  <li>
                    <button type="button" onClick={toggleTheme}>
                      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                      {theme === 'dark' ? t('settings.light') : t('settings.dark')}
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => { resetDemoData(); close(); }}>
                      <RotateCcw size={16} />
                      {t('settings.reset')}
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>

          <div className="anchor">
            {trigger('contacts', t('contacts.title'), <Users size={19} />)}
            {open === 'contacts' && (
              <div className="popover popover--wide">
                <ContactsPanel />
              </div>
            )}
          </div>

          <div className="anchor">
            <button
              type="button"
              className="avatar-btn"
              onClick={() => toggle('profile')}
              aria-haspopup="true"
              aria-expanded={open === 'profile'}
              aria-label={t('header.profile')}
            >
              <Avatar name="Alex Morgan" size={34} />
            </button>
            {open === 'profile' && (
              <div className="popover popover--narrow">
                <div className="profile-card">
                  <strong>Alex Morgan</strong>
                  <small className="muted">alex@highnous.example</small>
                </div>
                <ul className="menu-list">
                  <li><button type="button" onClick={close}><User size={16} />{t('header.profile')}</button></li>
                  <li><button type="button" onClick={close}><LogOut size={16} />{t('header.signOut')}</button></li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

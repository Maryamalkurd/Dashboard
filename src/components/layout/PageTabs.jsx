import { NavLink } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext.jsx';
import { PAGE_TABS } from './navConfig.js';

export default function PageTabs() {
  const { t } = useSettings();
  return (
    <nav className="tabs" aria-label={t('nav.sections')}>
      {PAGE_TABS.map((tab) => (
        <NavLink key={tab.to} to={tab.to} end={tab.to === '/'}>
          {t(tab.key)}
        </NavLink>
      ))}
    </nav>
  );
}

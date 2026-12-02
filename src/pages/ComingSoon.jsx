import { Link, useParams } from 'react-router-dom';
import { Construction } from 'lucide-react';
import { useSettings } from '../context/SettingsContext.jsx';
import { SLUG_TITLES } from '../components/layout/navConfig.js';
import EmptyState from '../components/ui/EmptyState.jsx';

/** Placeholder for navigation entries that have no screen yet (the original linked them to "#"). */
export default function ComingSoon() {
  const { slug } = useParams();
  const { t } = useSettings();
  const title = SLUG_TITLES[slug] ? t(SLUG_TITLES[slug]) : slug.replace(/-/g, ' ');

  return (
    <div className="card">
      <EmptyState icon={Construction} title={title} text={t('soon.text')} />
      <p className="center"><Link to="/" className="btn btn--primary">{t('soon.back')}</Link></p>
    </div>
  );
}

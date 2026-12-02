import { useSettings } from '../context/SettingsContext.jsx';
import { matchesQuery, useData } from '../context/DataContext.jsx';
import { activities } from '../data/mock.js';
import Avatar from '../components/ui/Avatar.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import { Inbox } from 'lucide-react';

export default function Activities() {
  const { t } = useSettings();
  const { query } = useData();
  const rows = activities.filter((a) => matchesQuery(query, a.who, a.action, a.target));

  return (
    <div className="stack">
      <PageHeader title={t('tab.activities')} subtitle={t('activities.subtitle')} />
      <div className="card">
        {rows.length === 0 ? (
          <EmptyState icon={Inbox} title={t('common.noResults')} />
        ) : (
          <ol className="timeline">
            {rows.map((a) => (
              <li key={a.id} className={`timeline__item tone-${a.tone}`}>
                <Avatar name={a.who} size={36} />
                <div>
                  <p>
                    <strong>{a.who}</strong> {a.action} <strong>{a.target}</strong>
                  </p>
                  <small className="muted">{a.time}</small>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

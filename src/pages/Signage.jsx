import { useState } from 'react';
import { Monitor } from 'lucide-react';
import { useSettings } from '../context/SettingsContext.jsx';
import { matchesQuery, useData } from '../context/DataContext.jsx';
import { seedScreens } from '../data/mock.js';
import Badge from '../components/ui/Badge.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

export default function Signage() {
  const { t } = useSettings();
  const { query } = useData();
  const [screens, setScreens] = useState(seedScreens);
  const visible = screens.filter((s) => matchesQuery(query, s.name, s.location));
  const toggle = (id) => setScreens((list) => list.map((s) => (s.id === id ? { ...s, online: !s.online } : s)));

  return (
    <div className="stack">
      <PageHeader title={t('tab.signage')} subtitle={t('signage.subtitle', { online: screens.filter((s) => s.online).length, total: screens.length })} />
      <div className="grid grid--deals">
        {visible.map((s) => (
          <article key={s.id} className="card screen">
            <Monitor size={30} aria-hidden="true" />
            <div>
              <strong>{s.name}</strong>
              <p className="muted">{s.location}</p>
            </div>
            <Badge tone={s.online ? 'success' : 'danger'}>{s.online ? t('signage.online') : t('signage.offline')}</Badge>
            <button type="button" className="btn" onClick={() => toggle(s.id)}>
              {s.online ? t('signage.turnOff') : t('signage.turnOn')}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

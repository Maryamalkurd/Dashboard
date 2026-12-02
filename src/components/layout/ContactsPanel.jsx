import { useMemo, useState } from 'react';
import { MessageSquare, Phone, Search } from 'lucide-react';
import { contacts } from '../../data/mock.js';
import { useSettings } from '../../context/SettingsContext.jsx';
import Avatar from '../ui/Avatar.jsx';
import Segmented from '../ui/Segmented.jsx';

export default function ContactsPanel() {
  const { t } = useSettings();
  const [tab, setTab] = useState('friends');
  const [q, setQ] = useState('');

  const list = useMemo(
    () =>
      contacts.filter((c) => {
        const inTab = tab === 'active' ? c.online : c.group === tab;
        return inTab && c.name.toLowerCase().includes(q.trim().toLowerCase());
      }),
    [tab, q],
  );

  return (
    <div className="contacts">
      <label className="field field--icon">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('contacts.search')}
          aria-label={t('contacts.search')}
        />
      </label>
      <Segmented
        label={t('contacts.title')}
        value={tab}
        onChange={setTab}
        options={[
          { value: 'friends', label: t('contacts.friends') },
          { value: 'other', label: t('contacts.other') },
          { value: 'active', label: t('contacts.active') },
        ]}
      />
      <ul className="contacts__list">
        {list.length === 0 && <li className="muted contacts__empty">{t('common.noResults')}</li>}
        {list.map((c) => (
          <li key={c.id}>
            <Avatar name={c.name} size={36} online={c.online} />
            <span className="contacts__name">{c.name}</span>
            <button type="button" className="icon-btn" aria-label={`${t('contacts.message')} ${c.name}`}>
              <MessageSquare size={16} />
            </button>
            <button type="button" className="icon-btn icon-btn--success" aria-label={`${t('contacts.call')} ${c.name}`}>
              <Phone size={16} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

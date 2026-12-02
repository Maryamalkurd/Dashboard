import { useState } from 'react';
import { useSettings } from '../context/SettingsContext.jsx';
import { matchesQuery, useData } from '../context/DataContext.jsx';
import { seedOffers } from '../data/mock.js';
import Badge from '../components/ui/Badge.jsx';
import DataTable from '../components/ui/DataTable.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Segmented from '../components/ui/Segmented.jsx';

const TONE = { active: 'success', expired: 'danger', draft: 'neutral' };

export default function Offers() {
  const { t, money, date } = useSettings();
  const { query } = useData();
  const [tab, setTab] = useState('active');
  const rows = seedOffers.filter((o) => o.status === tab && matchesQuery(query, o.title, o.client, o.id));

  const columns = [
    { key: 'id', label: '#', sortable: true },
    { key: 'title', label: t('offers.offer'), sortable: true },
    { key: 'client', label: t('table.client'), sortable: true },
    { key: 'value', label: t('table.amount'), sortable: true, align: 'end', render: (r) => money(r.value) },
    { key: 'expires', label: t('offers.expires'), sortable: true, render: (r) => date(r.expires) },
    { key: 'status', label: t('table.status'), render: (r) => <Badge tone={TONE[r.status]}>{t(`offers.${r.status}`)}</Badge> },
  ];

  return (
    <div className="stack">
      <PageHeader
        title={t('tab.offers')}
        actions={
          <Segmented
            label={t('table.status')}
            value={tab}
            onChange={setTab}
            options={['active', 'expired', 'draft'].map((s) => ({ value: s, label: t(`offers.${s}`) }))}
          />
        }
      />
      <div className="card">
        <DataTable columns={columns} rows={rows} empty={t('common.noResults')} />
      </div>
    </div>
  );
}

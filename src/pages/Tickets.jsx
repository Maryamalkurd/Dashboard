import { useState } from 'react';
import { useSettings } from '../context/SettingsContext.jsx';
import { matchesQuery, useData } from '../context/DataContext.jsx';
import { seedTickets } from '../data/mock.js';
import Badge from '../components/ui/Badge.jsx';
import DataTable from '../components/ui/DataTable.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Segmented from '../components/ui/Segmented.jsx';

const PRIORITY_TONE = { high: 'danger', medium: 'warning', low: 'neutral' };
const PRIORITY_RANK = { high: 3, medium: 2, low: 1 };
const STATUSES = ['open', 'progress', 'resolved'];

export default function Tickets() {
  const { t } = useSettings();
  const { query } = useData();
  const [tickets, setTickets] = useState(seedTickets);
  const [filter, setFilter] = useState('all');

  const rows = tickets.filter(
    (x) => (filter === 'all' || x.status === filter) && matchesQuery(query, x.subject, x.requester, x.id),
  );
  const setStatus = (id, status) => setTickets((list) => list.map((x) => (x.id === id ? { ...x, status } : x)));

  const columns = [
    { key: 'id', label: '#', sortable: true },
    { key: 'subject', label: t('tickets.subject'), sortable: true },
    { key: 'requester', label: t('tickets.requester'), sortable: true },
    {
      key: 'priority', label: t('tickets.priority'), sortable: true,
      sortValue: (r) => PRIORITY_RANK[r.priority],
      render: (r) => <Badge tone={PRIORITY_TONE[r.priority]}>{t(`priority.${r.priority}`)}</Badge>,
    },
    {
      key: 'status', label: t('table.status'),
      render: (r) => (
        <select className="select-inline" value={r.status} onChange={(e) => setStatus(r.id, e.target.value)} aria-label={`${t('table.status')} ${r.id}`}>
          {STATUSES.map((s) => <option key={s} value={s}>{t(`tickets.${s}`)}</option>)}
        </select>
      ),
    },
  ];

  return (
    <div className="stack">
      <PageHeader
        title={t('tab.tickets')}
        actions={
          <Segmented
            label={t('table.status')}
            value={filter}
            onChange={setFilter}
            options={[{ value: 'all', label: t('common.all') }, ...STATUSES.map((s) => ({ value: s, label: t(`tickets.${s}`) }))]}
          />
        }
      />
      <div className="card">
        <DataTable columns={columns} rows={rows} initialSort={{ key: 'priority', dir: 'desc' }} empty={t('common.noResults')} />
      </div>
    </div>
  );
}

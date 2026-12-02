import { useMemo } from 'react';
import { useSettings } from '../context/SettingsContext.jsx';
import { matchesQuery, useData } from '../context/DataContext.jsx';
import Badge from '../components/ui/Badge.jsx';
import DataTable from '../components/ui/DataTable.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

const TONE = { paid: 'success', pending: 'warning', overdue: 'danger' };

export default function Billing() {
  const { t, money, date } = useSettings();
  const { invoices, markInvoicePaid, query } = useData();

  const totals = useMemo(() => {
    const sum = (s) => invoices.filter((i) => i.status === s).reduce((a, i) => a + i.amount, 0);
    return { paid: sum('paid'), pending: sum('pending'), overdue: sum('overdue') };
  }, [invoices]);

  const rows = invoices.filter((i) => matchesQuery(query, i.id, i.client));

  const columns = [
    { key: 'id', label: t('billing.invoice'), sortable: true },
    { key: 'client', label: t('table.client'), sortable: true },
    { key: 'due', label: t('billing.due'), sortable: true, render: (r) => date(r.due) },
    { key: 'amount', label: t('table.amount'), sortable: true, align: 'end', render: (r) => money(r.amount) },
    { key: 'status', label: t('table.status'), sortable: true, render: (r) => <Badge tone={TONE[r.status]}>{t(`billing.${r.status}`)}</Badge> },
    {
      key: 'actions', label: t('table.action'), align: 'end',
      render: (r) =>
        r.status === 'paid' ? null : (
          <button type="button" className="btn btn--small" onClick={() => markInvoicePaid(r.id)}>{t('billing.markPaid')}</button>
        ),
    },
  ];

  return (
    <div className="stack">
      <PageHeader title={t('tab.billing')} subtitle={t('billing.subtitle')} />
      <div className="grid grid--three">
        {['paid', 'pending', 'overdue'].map((s) => (
          <div key={s} className={`card summary tone-${TONE[s]}`}>
            <span className="muted">{t(`billing.${s}`)}</span>
            <strong>{money(totals[s])}</strong>
          </div>
        ))}
      </div>
      <div className="card">
        <DataTable columns={columns} rows={rows} initialSort={{ key: 'due', dir: 'asc' }} empty={t('common.noResults')} />
      </div>
    </div>
  );
}

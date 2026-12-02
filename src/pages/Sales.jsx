import { useMemo, useState } from 'react';
import { Plus, Trash2, TrendingUp } from 'lucide-react';
import { useSettings } from '../context/SettingsContext.jsx';
import { matchesQuery, useData } from '../context/DataContext.jsx';
import { STAGES } from '../data/mock.js';
import Avatar from '../components/ui/Avatar.jsx';
import Badge from '../components/ui/Badge.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Modal from '../components/ui/Modal.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import { Inbox } from 'lucide-react';

const STAGE_TONE = { won: 'success', p90: 'info', p70: 'accent', p50: 'warning', contact: 'neutral' };

function DealForm({ onSubmit, onCancel }) {
  const { t } = useSettings();
  const [form, setForm] = useState({ title: '', company: '', amount: '', stage: 'contact' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const valid = form.title.trim() && Number(form.amount) > 0;

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) onSubmit({ ...form, title: form.title.trim(), company: form.company.trim(), amount: Number(form.amount) });
      }}
    >
      <label>{t('deal.title')}<input autoFocus value={form.title} onChange={set('title')} maxLength={80} required /></label>
      <label>{t('deal.company')}<input value={form.company} onChange={set('company')} maxLength={80} /></label>
      <div className="form__row">
        <label>{t('deal.amount')}<input type="number" min="1" step="1" value={form.amount} onChange={set('amount')} required /></label>
        <label>
          {t('deal.stage')}
          <select value={form.stage} onChange={set('stage')}>
            {STAGES.map((s) => <option key={s} value={s}>{t(`stage.${s}`)}</option>)}
          </select>
        </label>
      </div>
      <div className="form__actions">
        <button type="button" className="btn" onClick={onCancel}>{t('common.cancel')}</button>
        <button type="submit" className="btn btn--primary" disabled={!valid}>{t('common.save')}</button>
      </div>
    </form>
  );
}

export default function Sales() {
  const { t, number, date } = useSettings();
  const { deals, addDeal, removeDeal, query } = useData();
  const [stageFilter, setStageFilter] = useState(null);
  const [adding, setAdding] = useState(false);

  const totals = useMemo(
    () => STAGES.map((s) => ({ stage: s, sum: deals.filter((d) => d.stage === s).reduce((a, d) => a + d.amount, 0) })),
    [deals],
  );
  const visible = deals.filter(
    (d) => (!stageFilter || d.stage === stageFilter) && matchesQuery(query, d.title, d.company),
  );

  return (
    <div className="stack">
      <PageHeader
        title={t('tab.sales')}
        subtitle={t('sales.subtitle')}
        actions={
          <button type="button" className="btn btn--primary" onClick={() => setAdding(true)}>
            <Plus size={16} aria-hidden="true" /> {t('deal.new')}
          </button>
        }
      />

      <div className="grid grid--stages">
        {totals.map(({ stage, sum }) => (
          <button
            key={stage}
            type="button"
            className={`card stage ${stageFilter === stage ? 'is-active' : ''}`}
            onClick={() => setStageFilter((cur) => (cur === stage ? null : stage))}
            aria-pressed={stageFilter === stage}
          >
            <span>
              <strong>{t(`stage.${stage}`)}</strong>
              <small>{number(sum)} SEK</small>
            </span>
            <TrendingUp size={26} aria-hidden="true" />
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={Inbox} title={t('common.noResults')} />
      ) : (
        <div className="grid grid--deals">
          {visible.map((d) => (
            <article key={d.id} className="card deal">
              <header>
                <span title={d.note || undefined}><Avatar name={d.company || d.title} size={44} /></span>
                <button type="button" className="icon-btn icon-btn--danger" onClick={() => removeDeal(d.id)} aria-label={`${t('common.delete')} ${d.title}`}>
                  <Trash2 size={16} />
                </button>
              </header>
              <div>
                <strong>{d.title}</strong>
                <p className="muted">{d.company}</p>
              </div>
              <footer>
                <Badge tone={STAGE_TONE[d.stage]}>{t(`stage.${d.stage}`)}</Badge>
                <span className="deal__amount">{number(d.amount)} SEK</span>
                <small className="muted">{date(d.date)}</small>
              </footer>
              {d.note && <p className="deal__note muted">{d.note}</p>}
            </article>
          ))}
        </div>
      )}

      {adding && (
        <Modal title={t('deal.new')} onClose={() => setAdding(false)}>
          <DealForm onCancel={() => setAdding(false)} onSubmit={(deal) => { addDeal(deal); setAdding(false); }} />
        </Modal>
      )}
    </div>
  );
}

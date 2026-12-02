import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { ShoppingCart, Trash2, TrendingUp } from 'lucide-react';
import { useSettings } from '../context/SettingsContext.jsx';
import { matchesQuery, useData } from '../context/DataContext.jsx';
import { channelSeries, ordersSpark, projects, revenueSeries } from '../data/mock.js';
import Badge from '../components/ui/Badge.jsx';
import Card from '../components/ui/Card.jsx';
import DataTable from '../components/ui/DataTable.jsx';
import Segmented from '../components/ui/Segmented.jsx';
import StatCard from '../components/ui/StatCard.jsx';
import TaskList from '../components/TaskList.jsx';

const ACCENT = '#7466f0';
const GREEN = '#22a06b';
const TOOLTIP = {
  contentStyle: {
    background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 13,
  },
  cursor: { stroke: 'var(--border)' },
};
const PROJECT_TONE = { development: 'info', uiux: 'danger', marketing: 'success', seo: 'warning' };

export default function Dashboard() {
  const { t, money, number, date } = useSettings();
  const { clients, removeClient, query } = useData();
  const [range, setRange] = useState(12);
  const [status, setStatus] = useState('all');

  const series = useMemo(() => revenueSeries.slice(-range), [range]);
  const rows = useMemo(
    () =>
      clients.filter(
        (c) => (status === 'all' || c.status === status) && matchesQuery(query, c.name, c.company),
      ),
    [clients, status, query],
  );
  const projectRows = useMemo(
    () => projects.filter((p) => matchesQuery(query, p.name, p.client)),
    [query],
  );

  const clientColumns = [
    { key: 'id', label: '#', sortable: true },
    { key: 'name', label: t('table.name'), sortable: true },
    { key: 'company', label: t('table.company'), sortable: true },
    { key: 'start', label: t('table.startDate'), sortable: true, render: (r) => date(r.start) },
    {
      key: 'status', label: t('table.status'), sortable: true,
      render: (r) => <Badge tone={r.status === 'open' ? 'success' : 'danger'}>{t(`status.${r.status}`)}</Badge>,
    },
    { key: 'amount', label: t('table.amount'), sortable: true, align: 'end', render: (r) => money(r.amount) },
    {
      key: 'actions', label: t('table.action'), align: 'end',
      render: (r) => (
        <button type="button" className="icon-btn icon-btn--danger" onClick={() => removeClient(r.id)} aria-label={`${t('common.delete')} ${r.name}`}>
          <Trash2 size={16} />
        </button>
      ),
    },
  ];

  const projectColumns = [
    { key: 'id', label: '#' },
    { key: 'name', label: t('table.project') },
    { key: 'client', label: t('table.client') },
    { key: 'type', label: t('table.type'), align: 'end', render: (r) => <Badge tone={PROJECT_TONE[r.type]}>{t(`type.${r.type}`)}</Badge> },
  ];

  return (
    <div className="stack">
      <div className="grid grid--stats">
        <StatCard label={t('stat.newClients')} value={555} suffix="k" delta={12.4} percent={64} color="#2892d7" />
        <StatCard label={t('stat.totalSales')} value={9980.9} decimals={2} prefix="$" delta={-3.1} percent={50} color="#ee5151" />
        <StatCard label={t('stat.totalProfit')} value={88899} prefix="$" delta={5.8} percent={33} color="#f5a524" />
        <StatCard label={t('stat.newInvoices')} value={1805} prefix="$" delta={9.2} percent={70} color="#759f44" />
      </div>

      <div className="grid grid--main">
        <Card
          title={t('chart.revenue')}
          actions={
            <Segmented
              label={t('chart.range')}
              value={range}
              onChange={setRange}
              options={[
                { value: 3, label: t('chart.3m') },
                { value: 6, label: t('chart.6m') },
                { value: 12, label: t('chart.12m') },
              ]}
            />
          }
        >
          <div className="chart chart--lg">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="gSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={ACCENT} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={ACCENT} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={GREEN} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={GREEN} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `${number(v / 1000)}k`} />
                <Tooltip {...TOOLTIP} formatter={(v, name) => [money(v), t(`chart.${name}`)]} />
                <Area type="monotone" dataKey="sales" stroke={ACCENT} strokeWidth={2.5} fill="url(#gSales)" />
                <Area type="monotone" dataKey="profit" stroke={GREEN} strokeWidth={2.5} fill="url(#gProfit)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="legend">
            <span><i style={{ background: ACCENT }} />{t('chart.sales')}</span>
            <span><i style={{ background: GREEN }} />{t('chart.profit')}</span>
          </div>
        </Card>

        <Card className="orders">
          <span className="orders__icon"><ShoppingCart size={26} aria-hidden="true" /></span>
          <h3>{t('stat.newOrders')}</h3>
          <p className="orders__value">
            {number(600006)} <TrendingUp size={20} className="text-success" aria-hidden="true" />
          </p>
          <div className="chart chart--sm" aria-hidden="true">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ordersSpark}>
                <Line type="monotone" dataKey="v" stroke={GREEN} strokeWidth={2.5} dot={false} isAnimationActive />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid--two">
        <Card title={t('chart.channels')}>
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channelSeries} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="channel" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip {...TOOLTIP} cursor={{ fill: 'var(--accent-soft)' }} formatter={(v) => [number(v), t('chart.orders')]} />
                <Bar dataKey="value" fill={ACCENT} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title={t('tasks.title')} actions={<Link to="/todo" className="link-btn">{t('common.viewAll')}</Link>}>
          <TaskList compact />
        </Card>
      </div>

      <Card
        title={t('table.statistics')}
        actions={
          <Segmented
            label={t('table.status')}
            value={status}
            onChange={setStatus}
            options={[
              { value: 'all', label: t('common.all') },
              { value: 'open', label: t('status.open') },
              { value: 'closed', label: t('status.closed') },
            ]}
          />
        }
      >
        <DataTable columns={clientColumns} rows={rows} empty={t('common.noResults')} />
      </Card>

      <Card title={t('table.projects')}>
        <DataTable columns={projectColumns} rows={projectRows} empty={t('common.noResults')} />
      </Card>
    </div>
  );
}

import { TrendingDown, TrendingUp } from 'lucide-react';
import useCountUp from '../../hooks/useCountUp.js';
import { useSettings } from '../../context/SettingsContext.jsx';
import ProgressRing from './ProgressRing.jsx';

export default function StatCard({ label, value, decimals = 0, prefix = '', suffix = '', delta, percent, color }) {
  const { number, t } = useSettings();
  const shown = useCountUp(value);
  const up = delta >= 0;
  const Trend = up ? TrendingUp : TrendingDown;

  return (
    <article className="card stat">
      <div className="stat__body">
        <span className="stat__label">{label}</span>
        <strong className="stat__value">
          {prefix}
          {number(shown, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
          {suffix}
        </strong>
        <span className={`stat__delta ${up ? 'is-up' : 'is-down'}`}>
          <Trend size={14} aria-hidden="true" />
          {up ? '+' : ''}
          {delta}% <span className="muted">{t('stat.fromLastMonth')}</span>
        </span>
      </div>
      <ProgressRing percent={percent} color={color} label={label} />
    </article>
  );
}

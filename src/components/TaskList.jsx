import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useSettings } from '../context/SettingsContext.jsx';
import { matchesQuery, useData } from '../context/DataContext.jsx';
import Badge from './ui/Badge.jsx';

const DUE_TONE = { today: 'danger', tomorrow: 'warning', week: 'info', later: 'neutral' };
export const DUE_OPTIONS = ['today', 'tomorrow', 'week', 'later'];

/** Task list shared by the dashboard widget (compact) and the To Do page. */
export default function TaskList({ compact = false, filter = 'all' }) {
  const { t } = useSettings();
  const { tasks, addTask, toggleTask, removeTask, query } = useData();
  const [title, setTitle] = useState('');
  const [due, setDue] = useState('today');

  const visible = tasks.filter(
    (x) =>
      matchesQuery(query, x.title) &&
      (filter === 'all' || (filter === 'done' ? x.done : !x.done)),
  );
  const doneCount = tasks.filter((x) => x.done).length;

  const submit = (e) => {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    addTask(clean, due);
    setTitle('');
  };

  return (
    <div className="tasks">
      <form className="tasks__add" onSubmit={submit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t('tasks.placeholder')}
          aria-label={t('tasks.placeholder')}
          maxLength={120}
        />
        {!compact && (
          <select value={due} onChange={(e) => setDue(e.target.value)} aria-label={t('tasks.due')}>
            {DUE_OPTIONS.map((d) => <option key={d} value={d}>{t(`due.${d}`)}</option>)}
          </select>
        )}
        <button type="submit" className="btn btn--primary" disabled={!title.trim()}>
          <Plus size={16} aria-hidden="true" />
          <span className={compact ? 'sr-only' : ''}>{t('tasks.add')}</span>
        </button>
      </form>

      <div className="tasks__progress" aria-hidden="true">
        <i style={{ width: tasks.length ? `${(doneCount / tasks.length) * 100}%` : 0 }} />
      </div>
      <p className="muted tasks__count">{t('tasks.progress', { done: doneCount, total: tasks.length })}</p>

      {visible.length === 0 ? (
        <p className="muted tasks__empty">{t('tasks.empty')}</p>
      ) : (
        <ul className="tasks__list">
          {visible.map((task) => (
            <li key={task.id} className={task.done ? 'is-done' : ''}>
              <label>
                <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
                <span>{task.title}</span>
              </label>
              <Badge tone={task.done ? 'neutral' : DUE_TONE[task.due]}>{t(`due.${task.due}`)}</Badge>
              <button type="button" className="icon-btn icon-btn--danger icon-btn--tiny" onClick={() => removeTask(task.id)} aria-label={`${t('common.delete')}: ${task.title}`}>
                <Trash2 size={15} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import { useState } from 'react';
import { useSettings } from '../context/SettingsContext.jsx';
import { useData } from '../context/DataContext.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Segmented from '../components/ui/Segmented.jsx';
import TaskList from '../components/TaskList.jsx';

export default function Todo() {
  const { t } = useSettings();
  const { tasks, clearDone } = useData();
  const [filter, setFilter] = useState('all');
  const hasDone = tasks.some((x) => x.done);

  return (
    <div className="stack">
      <PageHeader
        title={t('tab.todo')}
        actions={
          <>
            <Segmented
              label={t('tasks.filter')}
              value={filter}
              onChange={setFilter}
              options={[
                { value: 'all', label: t('common.all') },
                { value: 'active', label: t('tasks.active') },
                { value: 'done', label: t('tasks.done') },
              ]}
            />
            <button type="button" className="btn" onClick={clearDone} disabled={!hasDone}>
              {t('tasks.clearDone')}
            </button>
          </>
        }
      />
      <div className="card card--narrow">
        <TaskList filter={filter} />
      </div>
    </div>
  );
}

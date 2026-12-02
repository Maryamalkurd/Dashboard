import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import {
  seedClients,
  seedDeals,
  seedInvoices,
  seedNotifications,
  seedTasks,
} from '../data/mock.js';

const DataContext = createContext(null);

let nextId = Date.now();
const uid = () => (nextId += 1);

export function DataProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage('hn.tasks', seedTasks);
  const [deals, setDeals] = useLocalStorage('hn.deals', seedDeals);
  const [clients, setClients] = useLocalStorage('hn.clients', seedClients);
  const [invoices, setInvoices] = useLocalStorage('hn.invoices', seedInvoices);
  const [notifications, setNotifications] = useState(seedNotifications);
  // Global search shared by the header and every page that lists records.
  const [query, setQuery] = useState('');

  const addTask = useCallback(
    (title, due = 'today') => setTasks((list) => [{ id: uid(), title, due, done: false }, ...list]),
    [setTasks],
  );
  const toggleTask = useCallback(
    (id) => setTasks((list) => list.map((x) => (x.id === id ? { ...x, done: !x.done } : x))),
    [setTasks],
  );
  const removeTask = useCallback((id) => setTasks((list) => list.filter((x) => x.id !== id)), [setTasks]);
  const clearDone = useCallback(() => setTasks((list) => list.filter((x) => !x.done)), [setTasks]);

  const addDeal = useCallback(
    (deal) =>
      setDeals((list) => [
        { id: uid(), date: new Date().toISOString().slice(0, 10), note: '', ...deal },
        ...list,
      ]),
    [setDeals],
  );
  const removeDeal = useCallback((id) => setDeals((list) => list.filter((x) => x.id !== id)), [setDeals]);

  const removeClient = useCallback((id) => setClients((list) => list.filter((x) => x.id !== id)), [setClients]);

  const markInvoicePaid = useCallback(
    (id) => setInvoices((list) => list.map((x) => (x.id === id ? { ...x, status: 'paid' } : x))),
    [setInvoices],
  );

  const readNotification = useCallback(
    (id) => setNotifications((list) => list.map((n) => (n.id === id ? { ...n, read: true } : n))),
    [],
  );
  const readAllNotifications = useCallback(
    () => setNotifications((list) => list.map((n) => ({ ...n, read: true }))),
    [],
  );
  const clearNotifications = useCallback(() => setNotifications([]), []);

  const resetDemoData = useCallback(() => {
    setTasks(seedTasks);
    setDeals(seedDeals);
    setClients(seedClients);
    setInvoices(seedInvoices);
    setNotifications(seedNotifications);
  }, [setTasks, setDeals, setClients, setInvoices]);

  const value = useMemo(
    () => ({
      query, setQuery,
      tasks, addTask, toggleTask, removeTask, clearDone,
      deals, addDeal, removeDeal,
      clients, removeClient,
      invoices, markInvoicePaid,
      notifications, readNotification, readAllNotifications, clearNotifications,
      resetDemoData,
    }),
    [
      query, tasks, deals, clients, invoices, notifications,
      addTask, toggleTask, removeTask, clearDone, addDeal, removeDeal, removeClient,
      markInvoicePaid, readNotification, readAllNotifications, clearNotifications, resetDemoData,
    ],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside <DataProvider>');
  return ctx;
};

/** True when any of the given values contains the (case-insensitive) search query. */
export const matchesQuery = (query, ...values) => {
  const q = query.trim().toLowerCase();
  return !q || values.some((v) => String(v ?? '').toLowerCase().includes(q));
};

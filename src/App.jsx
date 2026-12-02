import { useCallback, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useSettings } from './context/SettingsContext.jsx';
import Footer from './components/layout/Footer.jsx';
import Header from './components/layout/Header.jsx';
import PageTabs from './components/layout/PageTabs.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import SubNav from './components/layout/SubNav.jsx';
import Activities from './pages/Activities.jsx';
import Billing from './pages/Billing.jsx';
import ComingSoon from './pages/ComingSoon.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Offers from './pages/Offers.jsx';
import Sales from './pages/Sales.jsx';
import Signage from './pages/Signage.jsx';
import Tickets from './pages/Tickets.jsx';
import Todo from './pages/Todo.jsx';

export default function App() {
  const { t } = useSettings();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  return (
    <div className="app" id="top">
      <a className="skip-link" href="#content">{t('common.skip')}</a>
      <Header onOpenSidebar={() => setSidebarOpen(true)} />
      <SubNav />
      <Sidebar open={sidebarOpen} onClose={closeSidebar} />

      <main id="content" className="main" tabIndex={-1}>
        <PageTabs />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/signage" element={<Signage />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/m/:slug" element={<ComingSoon />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

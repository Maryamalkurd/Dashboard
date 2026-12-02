import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { DataProvider } from './context/DataContext.jsx';
import { SettingsProvider } from './context/SettingsContext.jsx';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SettingsProvider>
      <DataProvider>
        <BrowserRouter basename="/Dashboard">
          <App />
        </BrowserRouter>
      </DataProvider>
    </SettingsProvider>
  </StrictMode>,
);

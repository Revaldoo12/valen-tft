import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { LangProvider } from './context/LangContext';
import { PlusProvider } from './context/PlusContext';
import './styles/tokens.css';
import './styles/app.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LangProvider>
      <PlusProvider>
        <App />
      </PlusProvider>
    </LangProvider>
  </React.StrictMode>
);

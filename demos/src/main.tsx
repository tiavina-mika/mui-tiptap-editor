import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';
// after the application, hence after the styles of the editor that it overrides
import './styles/app.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

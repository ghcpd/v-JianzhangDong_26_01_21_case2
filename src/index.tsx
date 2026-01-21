/**
 * ============================================================================
 * APPLICATION ENTRY POINT
 * ============================================================================
 * 
 * React application bootstrap file.
 * Sets up React 18's createRoot and renders the App component.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Get root element
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to find the root element');
}

// Create React 18 root
const root = ReactDOM.createRoot(rootElement);

// Render app
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

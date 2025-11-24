import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Find the root element in the HTML
const rootElement = document.getElementById('root');

// Throw an error if the root element is not found, as the app cannot mount without it
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Create a React root and render the App component
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
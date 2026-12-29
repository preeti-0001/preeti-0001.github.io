import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/atkinson-hyperlegible-next/wght.css';
import './styles.css';
import App from './App';
import { profileFor } from './profiles';

const profile = profileFor(window.location.pathname);
document.title = `Preeti Dudi, ${profile.role}`;

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App profile={profile} />
  </React.StrictMode>
);

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/cinzel/latin-600.css';
import '@fontsource/cinzel/latin-700.css';
import '@fontsource/great-vibes/latin-400.css';
import '@fontsource-variable/manrope/wght.css';
import './styles/variables.css';
import './styles/global.css';
import './styles/animations.css';
import './styles/opening.css';
import './styles/sections.css';
import './styles/responsive.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

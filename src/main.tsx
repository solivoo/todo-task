import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import config from 'devextreme/core/config';
import 'devextreme/dist/css/dx.material.blue.light.css';
import { licenseKey } from '../devxtreme-licence.ts';
config({ licenseKey: licenseKey })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)



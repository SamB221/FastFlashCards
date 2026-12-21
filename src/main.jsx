import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider } from './AuthContext.jsx';
import './index.css';
import App from './App.jsx';

document.body.classList.toggle('darkmode', localStorage.getItem('darkmode') === 'active');

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AuthProvider>
            <App />
        </AuthProvider>
    </StrictMode>,
);

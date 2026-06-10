import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ThemeContextProvider } from './context/ThemeContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import {Toaster} from "react-hot-toast"

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <AuthProvider>
        <ThemeContextProvider>
            <App />
            <Toaster position="top-right" />
        </ThemeContextProvider>
        </AuthProvider>
    </BrowserRouter>,
)
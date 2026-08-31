import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ActivityProvider } from './context/ActivityContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { PermissionProvider } from './context/PermissionContext.jsx'
import { ProductProvider } from './context/ProductContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
      <AuthProvider>
        <PermissionProvider>
          <ActivityProvider>
            <ProductProvider>
              <App />
            </ProductProvider>
          </ActivityProvider>
        </PermissionProvider>
      </AuthProvider>
    </ToastProvider>
  </StrictMode>
)

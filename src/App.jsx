import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { getHomePath, PERMISSIONS } from './constants/permissions'
import { useAuth } from './context/AuthContext'
import { usePermissions } from './context/PermissionContext'
import { GuestRoute, ProtectedRoute } from './components/auth/ProtectedRoute'
import { Layout } from './components/layout/Layout'
import { Login } from './pages/auth/Login'
import { RoleLogin } from './pages/auth/RoleLogin'
import { Dashboard } from './pages/dashboard/Dashboard'
import { ProductList } from './pages/products/ProductList'
import { ProductDetails } from './pages/products/ProductDetails'
import { ProductForm } from './pages/products/ProductForm'
import { Team } from './pages/team/Team'

function HomeRedirect() {
  const { user } = useAuth()
  const { rolePermissions } = usePermissions()
  return <Navigate to={getHomePath(user.role, rolePermissions)} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route
            path="/login/:role"
            element={
              <GuestRoute>
                <RoleLogin />
              </GuestRoute>
            }
          />
          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<HomeRedirect />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute permission={PERMISSIONS.DASHBOARD}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/products"
              element={
                <ProtectedRoute permission={PERMISSIONS.VIEW_RECORDS}>
                  <ProductList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/products/new"
              element={
                <ProtectedRoute permission={PERMISSIONS.CREATE_RECORDS}>
                  <ProductForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/products/:id"
              element={
                <ProtectedRoute permission={PERMISSIONS.VIEW_RECORDS}>
                  <ProductDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/products/:id/edit"
              element={
                <ProtectedRoute permission={PERMISSIONS.EDIT_RECORDS}>
                  <ProductForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/team"
              element={
                <ProtectedRoute permission={PERMISSIONS.PEOPLE} adminOnly>
                  <Team />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Route>
      </Routes>
    </BrowserRouter>
  )
}

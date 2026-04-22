import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import ProtectedRoute from './ProtectedRoute';
import Login from './Login';
import { AdminDashboard, StaffDashboard, UserDashboard } from './Dashboards';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Admin Route */}
        <Route 
          path="/admin-dashboard" 
          element={
            <ProtectedRoute allowedRoles={['Admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Staff Route */}
        <Route 
          path="/staff-dashboard" 
          element={
            <ProtectedRoute allowedRoles={['Staff', 'Admin']}>
              <StaffDashboard />
            </ProtectedRoute>
          } 
        />

        {/* User Route */}
        <Route 
          path="/user-dashboard" 
          element={
            <ProtectedRoute allowedRoles={['User', 'Staff', 'Admin']}>
              <UserDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Default catch-all */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
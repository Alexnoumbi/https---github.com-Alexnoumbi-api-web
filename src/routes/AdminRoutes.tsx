import { Routes, Route } from 'react-router-dom';
import PrivateRoute from '../components/PrivateRoute';
import AdminLayout from '../layouts/AdminLayout';
import AdminDashboard from '../pages/Admin/AdminDashboard';
import AdminMonitoring from '../pages/Admin/AdminMonitoring';
import AdminReports from '../pages/Admin/AdminReports';

const AdminRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route
          path="dashboard"
          element={
            <PrivateRoute roles={['admin']}>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="system"
          element={
            <PrivateRoute roles={['admin']}>
              <AdminMonitoring />
            </PrivateRoute>
          }
        />
        <Route
          path="reports"
          element={
            <PrivateRoute roles={['admin']}>
              <AdminReports />
            </PrivateRoute>
          }
        />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;

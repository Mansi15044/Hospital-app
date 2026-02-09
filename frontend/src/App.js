import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from "./components/ProtectedRoute"; 
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

// Dashboards
import SuperDashboard from "./pages/superadmin/Dashboard";
import AdminDashboard from "./pages/admin/AdminDashboard"; // Use your updated Admin file
import PatientDashboard from "./pages/patient/PatientDashboard";

// Management Components
import DoctorManage from "./pages/admin/DoctorManage"; 
import PatientList from "./pages/admin/PatientList";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* 1. Public Routes */}
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* 2. Protected Patient Routes: Limited to personal data only */}
          <Route element={<ProtectedRoute allowedRoles={['patient']} />}>
            <Route path="/patient" element={<PatientDashboard />} />
            {/* Future: Add /patient/appointments here */}
          </Route>

          {/* 3. Protected Admin Routes: Controls doctors and users */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/doctors" element={<DoctorManage />} />
            <Route path="/admin/patients" element={<PatientList />} />
          </Route>

          {/* 4. Protected Super Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['superadmin']} />}>
            <Route path="/super" element={<SuperDashboard />} />
          </Route>

          {/* 5. Fallback Route */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, loading } = useContext(AuthContext);

    // Don't do anything while the app is still checking for a saved user
    if (loading) return null;

    // If no user is logged in, redirect to the login page [cite: 100]
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // If the user's role is not allowed (e.g., a Patient trying to enter /admin), 
    // send them to their own home [cite: 152-153, 184]
    if (!allowedRoles.includes(user.role)) {
        const homePath = user.role === 'patient' ? '/patient' : '/admin';
        return <Navigate to={homePath} replace />;
    }

    // Otherwise, show the protected page
    return <Outlet />;
};

export default ProtectedRoute;
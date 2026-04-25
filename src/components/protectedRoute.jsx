import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { toast } from 'sonner';

const ProtectedRoute = ({ children }) => {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        if (!user) {
            toast.error("Access denied. Please login first!");
            navigate('/login');
        }
    }, [user, navigate]);

    if (!user) {
        return null; 
    }

    return children;
};

export default ProtectedRoute;
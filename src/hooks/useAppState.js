import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';

export const useAppState = () => {
  const auth = useAuth();
  const app = useApp();
  
  return {
    ...auth,
    ...app,
    isAdmin: auth.user?.role === 'teacher',
  };
};
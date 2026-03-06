import { useAppContext } from '../context/AppContext';

export const useAuth = () => {
  const {
    isAuthenticated,
    userRole,
    handleLogin,
    handleLogout,
    handleChangeRole,
  } = useAppContext();

  return {
    isAuthenticated,
    userRole,
    login: handleLogin,
    logout: handleLogout,
    changeRole: handleChangeRole,
  };
};

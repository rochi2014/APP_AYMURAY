import { useAppContext } from '../context/AppContext';

export const useProfile = () => {
  const {
    userProfile,
    showEditProfile,
    setShowEditProfile,
    handleUpdateProfile,
  } = useAppContext();

  return {
    userProfile,
    showEditProfile,
    setShowEditProfile,
    updateProfile: handleUpdateProfile,
  };
};

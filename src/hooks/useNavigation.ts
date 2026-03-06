import { useAppContext } from '../context/AppContext';

export const useNavigation = () => {
  const {
    currentView,
    activeTab,
    handleNavigate,
    handleTabChange,
    handleGoToPlaza,
    handleGoToInicio,
    handleBack,
  } = useAppContext();

  return {
    currentView,
    activeTab,
    navigate: handleNavigate,
    changeTab: handleTabChange,
    goToPlaza: handleGoToPlaza,
    goToInicio: handleGoToInicio,
    goBack: handleBack,
  };
};

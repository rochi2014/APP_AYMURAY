import { useAppContext } from '../context/AppContext';

export const usePublications = () => {
  const {
    publications,
    selectedPublication,
    showPublicationModal,
    setSelectedPublication,
    setShowPublicationModal,
    handleAddPublication,
    handleLikePublication,
    handleCommentPublication,
  } = useAppContext();

  return {
    publications,
    selectedPublication,
    showPublicationModal,
    setSelectedPublication,
    setShowPublicationModal,
    addPublication: handleAddPublication,
    likePublication: handleLikePublication,
    commentPublication: handleCommentPublication,
  };
};

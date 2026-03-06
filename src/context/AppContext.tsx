import { createContext, useContext, useState, ReactNode } from 'react';
import { UserRole, Publication, Notification, UserProfile, View } from '../types';

interface AppContextType {
  // Authentication
  isAuthenticated: boolean;
  userRole: UserRole | null;
  setIsAuthenticated: (value: boolean) => void;
  setUserRole: (role: UserRole | null) => void;
  handleLogin: (role: string) => void;
  handleLogout: () => void;
  handleChangeRole: (newRole: UserRole) => void;
  
  // Navigation
  activeTab: string;
  currentView: View;
  setActiveTab: (tab: string) => void;
  setCurrentView: (view: View) => void;
  handleTabChange: (tab: string) => void;
  handleNavigate: (view: string) => void;
  handleGoToPlaza: () => void;
  handleGoToInicio: () => void;
  handleBack: () => void;
  
  // Publications
  publications: Publication[];
  setPublications: (publications: Publication[]) => void;
  selectedPublication: Publication | null;
  setSelectedPublication: (publication: Publication | null) => void;
  showPublicationModal: boolean;
  setShowPublicationModal: (show: boolean) => void;
  handleAddPublication: (newPub: Omit<Publication, 'id' | 'author' | 'avatar' | 'role' | 'timestamp' | 'likes' | 'comments' | 'isLiked' | 'location'>) => void;
  handleLikePublication: (publicationId: string) => void;
  handleCommentPublication: (publicationId: string) => void;
  
  // Notifications
  notifications: Notification[];
  setNotifications: (notifications: Notification[]) => void;
  unreadCount: number;
  setUnreadCount: (count: number) => void;
  handleMarkAsRead: (notificationId: string) => void;
  handleMarkAllAsRead: () => void;
  handleDeleteNotification: (notificationId: string) => void;
  
  // User Profile
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
  showEditProfile: boolean;
  setShowEditProfile: (show: boolean) => void;
  handleUpdateProfile: (updatedProfile: UserProfile) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider = ({ children }: AppProviderProps) => {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  
  // Navigation state
  const [activeTab, setActiveTab] = useState<string>('inicio');
  const [currentView, setCurrentView] = useState<View>('inicio');
  
  // Publications state
  const [publications, setPublications] = useState<Publication[]>([
    {
      id: '1',
      author: 'María González',
      avatar: 'MG',
      role: 'Productora',
      title: 'Lechuga Batavia disponible',
      description: '¡Excelente temporada! La técnica de riego por goteo funcionó perfectamente. 150 kg lista para envío a Bogotá.',
      category: 'Cosecha disponible',
      image: 'https://images.unsplash.com/photo-1748342319942-223b99937d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      location: 'Zipaquirá',
      timestamp: 'Hace 2 horas',
      likes: 24,
      comments: 8,
      isLiked: false,
    },
    {
      id: '2',
      author: 'Carlos Ramírez',
      avatar: 'CR',
      role: 'Productor',
      title: 'Venta exitosa de Tomate',
      description: 'Gracias a AymurAI conecté directo con Restaurante El Fogón. Sin intermediarios, mejor precio. ¡Muy recomendado!',
      category: 'Oferta especial',
      location: 'Chía',
      timestamp: 'Hace 5 horas',
      likes: 18,
      comments: 5,
      isLiked: false,
    },
  ]);
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);
  const [showPublicationModal, setShowPublicationModal] = useState(false);
  
  // Notifications state
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'like',
      title: 'Nueva interacción',
      description: 'A María González le gustó tu publicación',
      timestamp: 'Hace 5 min',
      isRead: false,
      icon: '❤️',
    },
    {
      id: '2',
      type: 'comment',
      title: 'Nuevo comentario',
      description: 'Carlos comentó en tu cosecha de tomates',
      timestamp: 'Hace 1 hora',
      isRead: false,
      icon: '💬',
    },
    {
      id: '3',
      type: 'publication',
      title: 'Nueva publicación',
      description: 'Hay 3 nuevas ofertas en tu zona',
      timestamp: 'Hace 3 horas',
      isRead: false,
      icon: '📢',
    },
  ]);
  const [unreadCount, setUnreadCount] = useState(3);
  
  // User Profile state
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Juan Rodríguez',
    phone: '+57 300 123 4567',
    email: 'juan.rodriguez@email.com',
    location: 'Zipaquirá, Cundinamarca',
    bio: 'Productor agrícola con 15 años de experiencia en cultivos orgánicos',
    role: 'Productor Agrícola',
  });
  const [showEditProfile, setShowEditProfile] = useState(false);

  // Authentication handlers
  const handleLogin = (role: string) => {
    setUserRole(role as UserRole);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setActiveTab('inicio');
    setCurrentView('inicio');
  };

  const handleChangeRole = (newRole: UserRole) => {
    setUserRole(newRole);
    setActiveTab('inicio');
    setCurrentView('inicio');
  };

  // Navigation handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentView(tab as View);
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view as View);
  };

  const handleGoToPlaza = () => {
    setActiveTab('plaza');
    setCurrentView('plaza');
  };

  const handleGoToInicio = () => {
    setActiveTab('inicio');
    setCurrentView('inicio');
  };

  const handleBack = () => {
    const navigationMap: Record<string, View> = {
      'cultivos': 'inicio',
      'ofertas': 'inicio',
      'finanzas': 'inicio',
      'perfil': 'inicio',
      'notificaciones': 'inicio',
      'plaza': 'inicio',
      'detalle-cultivo': 'cultivos',
      'registrar-cultivo': 'cultivos',
      'crear-oferta': 'ofertas',
      'detalle-oferta': 'ofertas',
      'editar-perfil': 'perfil',
      'mi-finca': 'perfil',
      'configuracion': 'perfil',
      'ayuda': 'perfil',
      'registrar-practica': 'plaza',
      'agendar-practica': 'plaza',
      'ver-tecnica': 'plaza',
      'ver-producto': 'plaza',
      'ver-oferta': 'plaza',
      'crear-oferta-especial': 'plaza',
      'ver-asociaciones': 'plaza',
      'ver-contenido': 'plaza',
    };

    const backView = navigationMap[currentView] || 'inicio';
    setCurrentView(backView);
    
    if (['inicio', 'plaza', 'finanzas', 'perfil', 'notificaciones'].includes(backView)) {
      setActiveTab(backView);
    }
  };

  // Publication handlers
  const handleAddPublication = (newPub: Omit<Publication, 'id' | 'author' | 'avatar' | 'role' | 'timestamp' | 'likes' | 'comments' | 'isLiked' | 'location'>) => {
    const publication: Publication = {
      ...newPub,
      id: Date.now().toString(),
      author: userProfile.name,
      avatar: userProfile.name.split(' ').map(n => n[0]).join(''),
      role: userProfile.role,
      timestamp: 'Ahora',
      likes: 0,
      comments: 0,
      isLiked: false,
      location: userProfile.location.split(',')[0],
    };
    setPublications([publication, ...publications]);
    
    const notification: Notification = {
      id: Date.now().toString(),
      type: 'publication',
      title: 'Publicación creada',
      description: `Tu publicación "${publication.title}" fue publicada exitosamente`,
      timestamp: 'Ahora',
      isRead: false,
      icon: '✅',
    };
    setNotifications([notification, ...notifications]);
    setUnreadCount(unreadCount + 1);
  };

  const handleLikePublication = (publicationId: string) => {
    setPublications(publications.map(pub => {
      if (pub.id === publicationId) {
        return {
          ...pub,
          likes: pub.isLiked ? pub.likes - 1 : pub.likes + 1,
          isLiked: !pub.isLiked,
        };
      }
      return pub;
    }));
  };

  const handleCommentPublication = (publicationId: string) => {
    setPublications(publications.map(pub => {
      if (pub.id === publicationId) {
        return {
          ...pub,
          comments: pub.comments + 1,
        };
      }
      return pub;
    }));
  };

  // Notification handlers
  const handleMarkAsRead = (notificationId: string) => {
    setNotifications(notifications.map(notif => {
      if (notif.id === notificationId && !notif.isRead) {
        setUnreadCount(Math.max(0, unreadCount - 1));
        return { ...notif, isRead: true };
      }
      return notif;
    }));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, isRead: true })));
    setUnreadCount(0);
  };

  const handleDeleteNotification = (notificationId: string) => {
    const notif = notifications.find(n => n.id === notificationId);
    if (notif && !notif.isRead) {
      setUnreadCount(Math.max(0, unreadCount - 1));
    }
    setNotifications(notifications.filter(n => n.id !== notificationId));
  };

  // Profile handlers
  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
    
    const notification: Notification = {
      id: Date.now().toString(),
      type: 'system',
      title: 'Perfil actualizado',
      description: 'Tu información de perfil se actualizó correctamente',
      timestamp: 'Ahora',
      isRead: false,
      icon: '✅',
    };
    setNotifications([notification, ...notifications]);
    setUnreadCount(unreadCount + 1);
  };

  const value: AppContextType = {
    isAuthenticated,
    userRole,
    setIsAuthenticated,
    setUserRole,
    handleLogin,
    handleLogout,
    handleChangeRole,
    activeTab,
    currentView,
    setActiveTab,
    setCurrentView,
    handleTabChange,
    handleNavigate,
    handleGoToPlaza,
    handleGoToInicio,
    handleBack,
    publications,
    setPublications,
    selectedPublication,
    setSelectedPublication,
    showPublicationModal,
    setShowPublicationModal,
    handleAddPublication,
    handleLikePublication,
    handleCommentPublication,
    notifications,
    setNotifications,
    unreadCount,
    setUnreadCount,
    handleMarkAsRead,
    handleMarkAllAsRead,
    handleDeleteNotification,
    userProfile,
    setUserProfile,
    showEditProfile,
    setShowEditProfile,
    handleUpdateProfile,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

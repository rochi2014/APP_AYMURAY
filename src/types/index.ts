// Types and interfaces for AymurAI application

export type View = 
  | 'inicio' 
  | 'plaza' 
  | 'notificaciones' 
  | 'finanzas' 
  | 'perfil' 
  | 'cultivos' 
  | 'detalle-cultivo' 
  | 'registrar-cultivo' 
  | 'trazabilidad'
  | 'colaboradores' 
  | 'crear-oferta' 
  | 'detalle-oferta' 
  | 'editar-perfil' 
  | 'mi-finca' 
  | 'configuracion' 
  | 'ayuda' 
  | 'ofertas' 
  | 'registrar-practica'
  | 'agendar-practica' 
  | 'ver-tecnica' 
  | 'ver-producto' 
  | 'ver-oferta' 
  | 'crear-oferta-especial' 
  | 'ver-asociaciones' 
  | 'ver-contenido';

export type UserRole = 
  | 'productor' 
  | 'consumidor' 
  | 'proveedor' 
  | 'colaborador' 
  | 'transportador' 
  | 'centro-acopio' 
  | 'asociacion';

export interface Publication {
  id: string;
  author: string;
  avatar: string;
  role: string;
  title: string;
  description: string;
  category: string;
  image?: string;
  location?: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked: boolean;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'publication' | 'system';
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  icon: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  location: string;
  bio: string;
  role: string;
}

export interface NavigationProps {
  onNavigate?: (view: string) => void;
  onBack?: () => void;
  onGoToPlaza?: () => void;
  onGoToInicio?: () => void;
}

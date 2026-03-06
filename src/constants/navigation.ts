import { View } from '../types';

export const NAVIGATION_MAP: Record<string, View> = {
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

export const MAIN_TABS = ['inicio', 'plaza', 'finanzas', 'perfil', 'notificaciones'];

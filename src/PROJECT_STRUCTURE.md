# 📁 Estructura del Proyecto AymurAI

## 🏗️ Arquitectura General

```
aymurai/
├── 📱 App.tsx                      # Componente principal con Provider
├── 🎨 styles/
│   └── globals.css                 # Estilos globales y variables CSS
│
├── 📊 types/
│   └── index.ts                    # Tipos TypeScript globales (View, UserRole, Publication, etc.)
│
├── 🔄 context/
│   └── AppContext.tsx              # Context API para estado global de la aplicación
│
├── 🪝 hooks/
│   ├── index.ts                    # Exportaciones de todos los hooks
│   ├── useAuth.ts                  # Hook para autenticación
│   ├── useNavigation.ts            # Hook para navegación
│   ├── usePublications.ts          # Hook para publicaciones
│   ├── useNotifications.ts         # Hook para notificaciones
│   └── useProfile.ts               # Hook para perfil de usuario
│
├── 📄 pages/
│   ├── index.ts                    # Exportaciones de todas las páginas
│   ├── auth/
│   │   └── LoginPage.tsx          # Página de login
│   ├── dashboards/
│   │   ├── index.ts               # Exportaciones de dashboards
│   │   ├── ProductorDashboardPage.tsx
│   │   ├── ConsumidorDashboardPage.tsx
│   │   └── [otros dashboards]
│   └── plaza/
│       └── PlazaPage.tsx          # Página de la plaza (red social)
│
├── 🧩 components/
│   ├── layout/                     # Componentes de layout
│   │   └── BottomNavigation.tsx   # Navegación inferior
│   │
│   ├── common/                     # Componentes reutilizables
│   │   ├── StatCard.tsx           # Tarjetas de estadísticas
│   │   ├── AlertCard.tsx          # Tarjetas de alertas
│   │   ├── QuickActionButton.tsx  # Botones de acción rápida
│   │   └── [otros componentes comunes]
│   │
│   ├── features/                   # Componentes específicos de funcionalidades
│   │   ├── cultivos/
│   │   │   ├── CultivosCRUD.tsx
│   │   │   ├── CultivosView.tsx
│   │   │   └── CultivoCropCard.tsx
│   │   ├── ofertas/
│   │   │   ├── OfertasCRUD.tsx
│   │   │   └── OfertasView.tsx
│   │   ├── finanzas/
│   │   │   └── FinanzasView.tsx
│   │   ├── perfil/
│   │   │   ├── PerfilView.tsx
│   │   │   └── EditProfileModal.tsx
│   │   ├── notificaciones/
│   │   │   └── NotificacionesView.tsx
│   │   ├── plaza/
│   │   │   ├── PlazaView.tsx
│   │   │   ├── CreatePublicationModal.tsx
│   │   │   ├── PublicationDetail.tsx
│   │   │   ├── FeedComunidadCard.tsx
│   │   │   ├── FeedCosechasCard.tsx
│   │   │   ├── FeedLogisticaCard.tsx
│   │   │   ├── FeedOfertasCard.tsx
│   │   │   ├── FeedProveedoresCard.tsx
│   │   │   ├── FeedRecomendacionCard.tsx
│   │   │   └── FeedTipsCard.tsx
│   │   ├── chat/
│   │   │   ├── ChatList.tsx
│   │   │   └── Chat.tsx
│   │   ├── marketplace/
│   │   │   ├── ConsumidorMarketplace.tsx
│   │   │   ├── ShoppingCart.tsx
│   │   │   └── ProductMap.tsx
│   │   ├── colaboradores/
│   │   │   └── ColaboradoresCRUD.tsx
│   │   └── practicas/
│   │       └── PracticasAgricolas.tsx
│   │
│   ├── ui/                         # Componentes de UI (shadcn/ui)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── dialog.tsx
│   │   ├── [otros componentes UI]
│   │   └── utils.ts
│   │
│   ├── figma/                      # Componentes de Figma
│   │   └── ImageWithFallback.tsx
│   │
│   ├── views/                      # Vistas específicas de roles
│   │   ├── HomeView.tsx
│   │   ├── ProducersView.tsx
│   │   ├── ConsumersView.tsx
│   │   ├── SuppliersView.tsx
│   │   ├── HarvestWorkersView.tsx
│   │   ├── TransportView.tsx
│   │   ├── CollectionCentersView.tsx
│   │   ├── OffersDemandsView.tsx
│   │   └── PaymentsView.tsx
│   │
│   └── [Componentes legacy - pendientes de reorganización]
│       ├── Dashboard.tsx
│       ├── ProductorDashboard.tsx
│       ├── ConsumidorDashboard.tsx
│       ├── ProveedorDashboard.tsx
│       ├── ColaboradorDashboard.tsx
│       ├── TransportadorDashboard.tsx
│       ├── CentroAcopioDashboard.tsx
│       ├── AsociacionDashboard.tsx
│       └── [otros...]
│
├── 🛠️ utils/
│   ├── index.ts                    # Exportaciones de utilidades
│   ├── formatters.ts               # Funciones de formateo (fechas, moneda, números)
│   └── validators.ts               # Funciones de validación
│
├── 📌 constants/
│   ├── index.ts                    # Exportaciones de constantes
│   └── navigation.ts               # Constantes de navegación
│
├── 🔌 services/                    # (Futura implementación)
│   ├── api.ts                      # Cliente API base
│   ├── auth.service.ts             # Servicio de autenticación
│   ├── publications.service.ts     # Servicio de publicaciones
│   └── [otros servicios]
│
├── 🎯 routes/                      # (Futura implementación)
│   └── index.ts                    # Configuración de rutas
│
├── 🖼️ assets/                      # (Futura implementación)
│   ├── images/
│   ├── icons/
│   └── fonts/
│
└── 📚 guidelines/
    └── Guidelines.md               # Guías de desarrollo

```

## 📦 Descripción de Directorios

### `/types`
Contiene todas las definiciones de tipos TypeScript utilizadas en la aplicación:
- `View`: Tipos de vistas disponibles
- `UserRole`: Roles de usuario (productor, consumidor, etc.)
- `Publication`: Estructura de publicaciones
- `Notification`: Estructura de notificaciones
- `UserProfile`: Estructura del perfil de usuario
- `NavigationProps`: Props para componentes de navegación

### `/context`
Implementación del Context API para estado global:
- **AppContext**: Maneja autenticación, navegación, publicaciones, notificaciones y perfil
- Provee hooks personalizados para acceder al estado

### `/hooks`
Custom hooks para encapsular lógica reutilizable:
- `useAuth`: Manejo de autenticación
- `useNavigation`: Manejo de navegación
- `usePublications`: Operaciones con publicaciones
- `useNotifications`: Manejo de notificaciones
- `useProfile`: Gestión de perfil

### `/pages`
Componentes de página principales:
- `/auth`: Páginas de autenticación
- `/dashboards`: Dashboards específicos por rol
- `/plaza`: Red social de la comunidad

### `/components`
Componentes organizados por función:
- `/layout`: Navegación y estructura
- `/common`: Componentes reutilizables
- `/features`: Componentes específicos de funcionalidades
- `/ui`: Biblioteca de componentes UI (shadcn)
- `/figma`: Componentes importados de Figma
- `/views`: Vistas específicas de roles

### `/utils`
Funciones de utilidad:
- `formatters.ts`: Formateo de fechas, moneda, números
- `validators.ts`: Validación de datos

### `/constants`
Constantes de la aplicación:
- `navigation.ts`: Mapas de navegación y tabs

### `/services` (Futura implementación)
Servicios para comunicación con APIs y lógica de negocio

### `/routes` (Futura implementación)
Configuración de React Router para navegación

### `/assets` (Futura implementación)
Recursos estáticos (imágenes, iconos, fuentes)

## 🎯 Principios de Organización

1. **Separación de responsabilidades**: Cada directorio tiene un propósito específico
2. **Reutilización**: Componentes comunes en `/components/common`
3. **Escalabilidad**: Estructura preparada para crecimiento
4. **Mantenibilidad**: Código organizado y fácil de encontrar
5. **Type Safety**: TypeScript para prevenir errores

## 🚀 Próximos Pasos de Migración

1. ✅ Crear estructura de carpetas
2. ✅ Implementar Context API
3. ✅ Crear custom hooks
4. ✅ Definir tipos globales
5. 🔄 Mover componentes legacy a estructura organizada
6. 🔄 Implementar servicios API
7. 🔄 Configurar React Router
8. 🔄 Añadir assets organizados

## 💡 Uso de Hooks Personalizados

```typescript
// En cualquier componente
import { useAuth, useNavigation, usePublications } from './hooks';

function MyComponent() {
  const { userRole, logout } = useAuth();
  const { navigate, goBack } = useNavigation();
  const { publications, likePublication } = usePublications();
  
  // Usar funcionalidades del contexto de forma limpia
}
```

## 🎨 Convenciones de Código

- **Componentes**: PascalCase (ej: `ProductorDashboard.tsx`)
- **Hooks**: camelCase con prefijo 'use' (ej: `useAuth.ts`)
- **Utilidades**: camelCase (ej: `formatters.ts`)
- **Constantes**: UPPER_SNAKE_CASE dentro de archivos
- **Tipos**: PascalCase (ej: `UserRole`, `Publication`)

---

**Versión**: 1.0.0  
**Última actualización**: 2026-03-06  
**Proyecto**: AymurAI - Plataforma AgriTech

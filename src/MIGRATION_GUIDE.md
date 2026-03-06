# 🔄 Guía de Migración - AymurAI

## 📋 Índice

1. [Introducción](#introducción)
2. [Estado Actual](#estado-actual)
3. [Plan de Migración](#plan-de-migración)
4. [Ejemplos de Uso](#ejemplos-de-uso)
5. [Checklist](#checklist)

---

## 🎯 Introducción

Esta guía documenta el proceso de migración de AymurAI desde una estructura plana a una arquitectura profesional y escalable.

### Objetivos

✅ Separar responsabilidades  
✅ Mejorar mantenibilidad  
✅ Facilitar testing  
✅ Preparar para escalabilidad  
✅ Mantener funcionalidad existente  

---

## 📊 Estado Actual

### ✅ Implementado

#### Context API
```typescript
// /context/AppContext.tsx - Centraliza todo el estado global
- Authentication (login, logout, roles)
- Navigation (tabs, views, routing)
- Publications (CRUD, likes, comments)
- Notifications (read, delete, unread count)
- User Profile (edit, update)
```

#### Custom Hooks
```typescript
// /hooks/
useAuth()           // Manejo de autenticación
useNavigation()     // Navegación entre vistas
usePublications()   // Operaciones con publicaciones
useNotifications()  // Gestión de notificaciones
useProfile()        // Perfil de usuario
```

#### Tipos TypeScript
```typescript
// /types/index.ts
View, UserRole, Publication, Notification, UserProfile, NavigationProps
```

#### Utilidades
```typescript
// /utils/
formatters.ts       // Formateo de datos
validators.ts       // Validación de datos
```

#### Constantes
```typescript
// /constants/
navigation.ts       // Mapas de navegación
```

### 🔄 En Progreso

- Reorganización de componentes en carpetas semánticas
- Creación de estructura `/pages`
- Re-exports para mantener compatibilidad

### 🔮 Pendiente

- Servicios API (`/services`)
- React Router (`/routes`)
- Assets organizados (`/assets`)

---

## 📅 Plan de Migración

### Fase 1: Organización de Componentes (Esta semana)

#### 1.1 Crear `/components/common`

Mover componentes reutilizables:

```bash
# Componentes a mover:
/components/StatCard.tsx         → /components/common/StatCard.tsx
/components/AlertCard.tsx        → /components/common/AlertCard.tsx
/components/QuickActionButton.tsx → /components/common/QuickActionButton.tsx
/components/CultivoCropCard.tsx  → /components/common/CultivoCropCard.tsx
/components/AgroRedLogo.tsx      → /components/common/AgroRedLogo.tsx
```

**Pasos:**
1. Crear carpeta `/components/common`
2. Mover archivos
3. Actualizar imports en archivos que los usan
4. Verificar que todo funcione

**Ejemplo de actualización de imports:**

```typescript
// Antes
import { StatCard } from './components/StatCard';

// Después
import { StatCard } from './components/common/StatCard';
```

#### 1.2 Crear `/components/features`

Organizar componentes por funcionalidad:

```bash
/components/features/
├── cultivos/
│   ├── CultivosCRUD.tsx
│   ├── CultivosView.tsx
│   └── CultivoCropCard.tsx
│
├── ofertas/
│   ├── OfertasCRUD.tsx
│   └── OfertasView.tsx
│
├── plaza/
│   ├── PlazaView.tsx
│   ├── CreatePublicationModal.tsx
│   ├── PublicationDetail.tsx
│   ├── FeedComunidadCard.tsx
│   ├── FeedCosechasCard.tsx
│   ├── FeedLogisticaCard.tsx
│   ├── FeedOfertasCard.tsx
│   ├── FeedProveedoresCard.tsx
│   ├── FeedRecomendacionCard.tsx
│   └── FeedTipsCard.tsx
│
├── finanzas/
│   └── FinanzasView.tsx
│
├── perfil/
│   ├── PerfilView.tsx
│   └── EditProfileModal.tsx
│
├── notificaciones/
│   └── NotificacionesView.tsx
│
├── chat/
│   ├── ChatList.tsx
│   └── Chat.tsx
│
├── marketplace/
│   ├── ConsumidorMarketplace.tsx
│   ├── ShoppingCart.tsx
│   └── ProductMap.tsx
│
├── colaboradores/
│   └── ColaboradoresCRUD.tsx
│
└── practicas/
    └── PracticasAgricolas.tsx
```

#### 1.3 Organizar `/pages`

Mover dashboards y vistas principales:

```bash
/pages/
├── auth/
│   └── LoginPage.tsx
│
├── dashboards/
│   ├── ProductorDashboardPage.tsx
│   ├── ConsumidorDashboardPage.tsx
│   ├── ProveedorDashboardPage.tsx
│   ├── ColaboradorDashboardPage.tsx
│   ├── TransportadorDashboardPage.tsx
│   ├── CentroAcopioDashboardPage.tsx
│   └── AsociacionDashboardPage.tsx
│
└── [features]/
    ├── CultivosPage.tsx
    ├── OfertasPage.tsx
    ├── FinanzasPage.tsx
    ├── PerfilPage.tsx
    └── NotificacionesPage.tsx
```

#### 1.4 Crear `/components/layout`

Componentes de estructura:

```bash
/components/layout/
├── BottomNavigation.tsx      # Ya existe como re-export
├── Header.tsx               # Nuevo
├── Sidebar.tsx              # Nuevo
└── Layout.tsx               # Nuevo - Wrapper principal
```

---

### Fase 2: Servicios API (Próxima semana)

#### 2.1 Estructura de Servicios

```bash
/services/
├── api.ts                    # Cliente base Axios/Fetch
├── auth.service.ts           # Autenticación
├── publications.service.ts   # Publicaciones
├── notifications.service.ts  # Notificaciones
├── cultivos.service.ts       # Cultivos
├── ofertas.service.ts        # Ofertas
├── finanzas.service.ts       # Finanzas
└── profile.service.ts        # Perfil
```

#### 2.2 Ejemplo de Servicio

```typescript
// /services/api.ts
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const apiClient = {
  get: async (endpoint: string) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    return response.json();
  },
  post: async (endpoint: string, data: any) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
  // ... put, delete, etc.
};

// /services/publications.service.ts
import { apiClient } from './api';
import { Publication } from '../types';

export const publicationsService = {
  getAll: async (): Promise<Publication[]> => {
    return apiClient.get('/publications');
  },
  
  create: async (publication: Omit<Publication, 'id'>): Promise<Publication> => {
    return apiClient.post('/publications', publication);
  },
  
  like: async (id: string): Promise<void> => {
    return apiClient.post(`/publications/${id}/like`, {});
  },
  
  comment: async (id: string, comment: string): Promise<void> => {
    return apiClient.post(`/publications/${id}/comment`, { comment });
  },
};
```

---

### Fase 3: React Router (Semana 3)

#### 3.1 Configuración de Rutas

```typescript
// /routes/index.ts
import { createBrowserRouter } from 'react-router';
import { ProtectedRoute } from './ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <ProtectedRoute><HomePage /></ProtectedRoute>,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'dashboard',
        element: <ProtectedRoute><DashboardPage /></ProtectedRoute>,
      },
      {
        path: 'plaza',
        element: <ProtectedRoute><PlazaPage /></ProtectedRoute>,
      },
      // ... más rutas
    ],
  },
]);
```

#### 3.2 Actualizar App.tsx

```typescript
// App.tsx con React Router
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  );
}

export default App;
```

---

## 💡 Ejemplos de Uso

### Antes de la Migración

```typescript
// App.tsx (Código monolítico)
function App() {
  const [publications, setPublications] = useState([...]);
  const [notifications, setNotifications] = useState([...]);
  const [userProfile, setUserProfile] = useState({...});
  
  const handleAddPublication = (pub) => { /* ... */ };
  const handleLikePublication = (id) => { /* ... */ };
  // ... 50+ líneas más de lógica
  
  return (
    <div>
      <PlazaView 
        publications={publications}
        onAddPublication={handleAddPublication}
        onLikePublication={handleLikePublication}
        // ... 10+ props más
      />
    </div>
  );
}
```

### Después de la Migración

```typescript
// App.tsx (Limpio y organizado)
import { AppProvider } from './context/AppContext';
import { AppContent } from './AppContent';

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

// Componente usando hooks
function PlazaPage() {
  const { publications, likePublication, addPublication } = usePublications();
  const { navigate } = useNavigation();
  
  return (
    <PlazaView 
      publications={publications}
      onLike={likePublication}
      onAdd={addPublication}
      onNavigate={navigate}
    />
  );
}
```

### Uso de Custom Hooks

```typescript
// En cualquier componente
import { useAuth, useNavigation, usePublications } from '../hooks';

function MyComponent() {
  // Authentication
  const { userRole, logout } = useAuth();
  
  // Navigation
  const { navigate, goBack } = useNavigation();
  
  // Publications
  const { publications, likePublication } = usePublications();
  
  return (
    <div>
      <h1>Bienvenido, {userRole}</h1>
      {publications.map(pub => (
        <PublicationCard 
          key={pub.id}
          publication={pub}
          onLike={() => likePublication(pub.id)}
        />
      ))}
      <Button onClick={goBack}>Volver</Button>
    </div>
  );
}
```

---

## ✅ Checklist de Migración

### Fase 1: Organización de Componentes

- [x] Crear estructura de carpetas
- [x] Implementar Context API
- [x] Crear custom hooks
- [x] Definir tipos TypeScript
- [x] Crear utilidades
- [x] Actualizar App.tsx para usar Context
- [ ] Mover componentes a `/components/common`
- [ ] Crear `/components/features` y organizar
- [ ] Mover dashboards a `/pages/dashboards`
- [ ] Crear componentes de layout
- [ ] Actualizar todos los imports
- [ ] Verificar funcionalidad

### Fase 2: Servicios API

- [ ] Crear estructura `/services`
- [ ] Implementar cliente API base
- [ ] Crear servicio de autenticación
- [ ] Crear servicio de publicaciones
- [ ] Crear servicio de notificaciones
- [ ] Crear servicios restantes
- [ ] Integrar servicios con Context
- [ ] Testing de servicios

### Fase 3: React Router

- [ ] Instalar React Router
- [ ] Crear configuración de rutas
- [ ] Implementar rutas protegidas
- [ ] Implementar lazy loading
- [ ] Migrar navegación actual a Router
- [ ] Actualizar Context para trabajar con Router
- [ ] Testing de navegación

### Fase 4: Assets y Optimización

- [ ] Crear estructura `/assets`
- [ ] Organizar imágenes
- [ ] Organizar iconos SVG
- [ ] Implementar lazy loading de imágenes
- [ ] Optimizar bundle size
- [ ] Implementar code splitting
- [ ] Performance audit

---

## 🎓 Mejores Prácticas

### 1. Mantener Compatibilidad

```typescript
// Crear re-exports temporales para mantener imports antiguos
// /components/StatCard.tsx (deprecado)
export { StatCard } from './common/StatCard';
// Luego actualizar gradualmente los imports
```

### 2. Testing Incremental

```bash
# Después de cada cambio
1. Verificar compilación: npm run build
2. Probar funcionalidad afectada
3. Commit cambios incrementales
```

### 3. Documentar Cambios

```typescript
// Agregar comentarios en código migrado
/**
 * @deprecated Use usePublications hook instead
 * @see /hooks/usePublications.ts
 */
```

### 4. Mantener Estado Funcional

- No romper funcionalidad existente
- Migrar incrementalmente
- Testear cada fase antes de continuar

---

## 🚨 Precauciones

### Archivos Protegidos

❌ **NO MODIFICAR:**
- `/components/figma/ImageWithFallback.tsx`
- `/components/ui/*` (componentes shadcn)

### Verificar Antes de Eliminar

Antes de eliminar archivos legacy:
1. Verificar que no hay imports activos
2. Buscar referencias en todo el proyecto
3. Probar funcionalidad relacionada
4. Mantener backup

### Testing Continuo

Después de cada migración:
- ✅ Compilación exitosa
- ✅ Login funcional
- ✅ Navegación entre vistas
- ✅ Publicaciones (crear, like, comentar)
- ✅ Notificaciones
- ✅ Edición de perfil

---

## 📚 Recursos

- [React Context API](https://react.dev/reference/react/useContext)
- [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [React Router](https://reactrouter.com/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Vite](https://vitejs.dev/guide/)

---

**Última actualización**: 2026-03-06  
**Estado**: Fase 1 en progreso  
**Próxima revisión**: Después de completar organización de componentes

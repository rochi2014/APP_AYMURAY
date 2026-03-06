# ⚡ Referencia Rápida - AymurAI

## 🎯 Estructura en 60 Segundos

```
aymurai/
│
├── 📱 App.tsx                  # Entry point con AppProvider
│
├── 🎨 styles/                  # Estilos globales
├── 📊 types/                   # TypeScript types
├── 🔄 context/                 # Estado global (AppContext)
├── 🪝 hooks/                   # Custom hooks
├── 🛠️ utils/                   # Utilidades
├── 📌 constants/               # Constantes
│
├── 📄 pages/                   # Páginas principales
│   ├── auth/
│   ├── dashboards/
│   └── plaza/
│
└── 🧩 components/
    ├── layout/                 # Navegación, Headers
    ├── common/                 # Componentes reutilizables
    ├── features/               # Por funcionalidad (cultivos, ofertas, etc)
    ├── ui/                     # shadcn/ui components
    ├── figma/                  # De Figma
    └── views/                  # Vistas por rol
```

---

## 🪝 Hooks Disponibles

```typescript
import { 
  useAuth,           // ✅ Autenticación
  useNavigation,     // ✅ Navegación
  usePublications,   // ✅ Publicaciones
  useNotifications,  // ✅ Notificaciones
  useProfile         // ✅ Perfil
} from './hooks';
```

### useAuth
```typescript
const { 
  isAuthenticated,  // boolean
  userRole,         // UserRole | null
  login,            // (role: string) => void
  logout,           // () => void
  changeRole        // (role: UserRole) => void
} = useAuth();
```

### useNavigation
```typescript
const { 
  currentView,      // View
  activeTab,        // string
  navigate,         // (view: string) => void
  changeTab,        // (tab: string) => void
  goToPlaza,        // () => void
  goToInicio,       // () => void
  goBack            // () => void
} = useNavigation();
```

### usePublications
```typescript
const { 
  publications,          // Publication[]
  selectedPublication,   // Publication | null
  showPublicationModal,  // boolean
  setSelectedPublication,
  setShowPublicationModal,
  addPublication,        // (pub) => void
  likePublication,       // (id) => void
  commentPublication     // (id) => void
} = usePublications();
```

### useNotifications
```typescript
const { 
  notifications,      // Notification[]
  unreadCount,        // number
  markAsRead,         // (id) => void
  markAllAsRead,      // () => void
  deleteNotification  // (id) => void
} = useNotifications();
```

### useProfile
```typescript
const { 
  userProfile,        // UserProfile
  showEditProfile,    // boolean
  setShowEditProfile, // (show: boolean) => void
  updateProfile       // (profile: UserProfile) => void
} = useProfile();
```

---

## 📊 Tipos TypeScript

```typescript
// Vistas disponibles
type View = 'inicio' | 'plaza' | 'cultivos' | 'ofertas' | 'finanzas' | 'perfil' | ...

// Roles de usuario
type UserRole = 'productor' | 'consumidor' | 'proveedor' | 'colaborador' | 
                'transportador' | 'centro-acopio' | 'asociacion'

// Publicación
interface Publication {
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

// Notificación
interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'publication' | 'system';
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  icon: string;
}

// Perfil de usuario
interface UserProfile {
  name: string;
  phone: string;
  email: string;
  location: string;
  bio: string;
  role: string;
}
```

---

## 🛠️ Utilidades Disponibles

### Formatters

```typescript
import { 
  formatRelativeTime,  // (date) => 'Hace 2 horas'
  formatCurrency,      // (1000) => '$1.000'
  formatNumber,        // (1000000) => '1.000.000'
  getInitials,         // ('Juan Pérez') => 'JP'
  truncateText         // (text, 50) => 'text...'
} from './utils';
```

### Validators

```typescript
import { 
  isValidEmail,   // (email) => boolean
  isValidPhone,   // (phone) => boolean
  isRequired,     // (value) => boolean
  hasMinLength,   // (value, min) => boolean
  hasMaxLength    // (value, max) => boolean
} from './utils';
```

---

## 🎨 Variables CSS

```css
/* En globals.css */
:root {
  --color-primary: #059669;      /* Verde agrícola */
  --color-secondary: #F59E0B;    /* Amarillo cosecha */
  --color-accent: #3B82F6;       /* Azul ciudad */
  --color-error: #DC2626;        /* Rojo alerta */
  --color-success: #10B981;      /* Verde éxito */
  --color-warning: #F59E0B;      /* Amarillo advertencia */
  --color-info: #3B82F6;         /* Azul información */
  --color-background: #f9fafb;   /* Gris claro */
}
```

**Uso en Tailwind:**
```tsx
<div className="bg-[var(--color-primary)]">
  <h1 className="text-[var(--color-secondary)]">Título</h1>
</div>
```

---

## 📝 Ejemplo Completo de Componente

```typescript
import { useAuth, useNavigation, usePublications } from '../hooks';
import { formatCurrency, formatRelativeTime } from '../utils';

function MiComponente() {
  // Hooks
  const { userRole } = useAuth();
  const { navigate, goBack } = useNavigation();
  const { publications, likePublication } = usePublications();
  
  // Handlers
  const handleLike = (id: string) => {
    likePublication(id);
  };
  
  const handleNavigate = () => {
    navigate('cultivos');
  };
  
  return (
    <div className="p-4">
      <h1>Bienvenido, {userRole}</h1>
      
      {publications.map(pub => (
        <div key={pub.id} className="card">
          <h2>{pub.title}</h2>
          <p>{pub.description}</p>
          <span>{formatRelativeTime(pub.timestamp)}</span>
          <button onClick={() => handleLike(pub.id)}>
            ❤️ {pub.likes}
          </button>
        </div>
      ))}
      
      <button onClick={handleNavigate}>Ir a Cultivos</button>
      <button onClick={goBack}>Volver</button>
    </div>
  );
}

export default MiComponente;
```

---

## 🚀 Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Preview build
npm run preview

# Lint
npm run lint

# Type check
npm run type-check
```

---

## 📁 Dónde Crear Nuevos Archivos

### Nuevo Componente Reutilizable
```
/components/common/MiComponente.tsx
```

### Nuevo Componente de Funcionalidad
```
/components/features/[funcionalidad]/MiComponente.tsx
Ejemplo: /components/features/cultivos/NuevoCultivoForm.tsx
```

### Nueva Página
```
/pages/[categoria]/MiPagina.tsx
Ejemplo: /pages/dashboards/AdminDashboard.tsx
```

### Nuevo Hook
```
/hooks/useMiFuncionalidad.ts
# Recuerda exportarlo en /hooks/index.ts
```

### Nueva Utilidad
```
/utils/miUtilidad.ts
# Recuerda exportarla en /utils/index.ts
```

### Nuevo Tipo
```
# Agregar al archivo /types/index.ts
export interface MiTipo { ... }
```

---

## 🎯 Flujo de Trabajo Típico

### 1. Crear Nueva Funcionalidad

```typescript
// 1. Definir tipo en /types/index.ts
export interface MiNuevaEntidad {
  id: string;
  nombre: string;
  // ...
}

// 2. Agregar estado en /context/AppContext.tsx
const [misDatos, setMisDatos] = useState<MiNuevaEntidad[]>([]);

// 3. Crear hook en /hooks/useMisDatos.ts
export const useMisDatos = () => {
  const { misDatos, ... } = useAppContext();
  return { misDatos, ... };
};

// 4. Crear componente en /components/features/mi-feature/
function MiComponente() {
  const { misDatos } = useMisDatos();
  // ...
}
```

### 2. Agregar Nueva Vista

```typescript
// 1. Agregar tipo en /types/index.ts
type View = ... | 'mi-nueva-vista';

// 2. Crear página en /pages/
export function MiNuevaPagina() { ... }

// 3. Agregar caso en App.tsx renderView()
case 'mi-nueva-vista':
  return <MiNuevaPagina />;
```

---

## ⚠️ Recordatorios

### ❌ NO HACER
- No modificar `/components/figma/ImageWithFallback.tsx`
- No modificar componentes de `/components/ui/*` (shadcn)
- No crear estado local si puede ser global

### ✅ SÍ HACER
- Usar hooks personalizados
- Mantener componentes pequeños y reutilizables
- Documentar código complejo
- Seguir convenciones de nombres
- Actualizar esta documentación

---

## 🆘 Troubleshooting

### Error: "useAppContext must be used within AppProvider"
```typescript
// Asegúrate que App.tsx tiene:
function App() {
  return (
    <AppProvider>
      {/* tus componentes */}
    </AppProvider>
  );
}
```

### Imports no funcionan
```typescript
// Verifica rutas relativas correctas
// Desde /pages/dashboards/MiDashboard.tsx:
import { useAuth } from '../../hooks';  // ✅ Correcto
import { useAuth } from '../hooks';     // ❌ Incorrecto
```

### TypeScript Errors
```bash
# Re-iniciar TypeScript server en VS Code
Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

---

## 📞 Contacto y Soporte

- 📄 [README.md](./README.md) - Documentación completa
- 🏗️ [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Estructura detallada
- 🌳 [FOLDER_TREE.md](./FOLDER_TREE.md) - Árbol de archivos
- 🔄 [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md) - Guía de migración

---

**Versión**: 1.0.0  
**Última actualización**: 2026-03-06  
**Proyecto**: AymurAI 🌾

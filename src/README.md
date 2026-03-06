# 🌾 AymurAI - Plataforma AgriTech

## 📖 Descripción

AymurAI es una aplicación móvil y web responsive que conecta productores rurales con consumidores urbanos, integrando logística, trazabilidad, finanzas y tecnología agrícola.

### ✨ Características Principales

- 🚜 **7 Roles de Usuario**: Productor, Consumidor, Proveedor de Agroinsumos, Colaborador Agrícola, Transportador, Centro de Acopio, Asociación de Productores
- 📱 **Mobile-First Design**: Optimizado para dispositivos móviles
- 🌐 **Red Social Agrícola**: Plaza comunitaria para compartir conocimientos
- 📊 **Dashboards Personalizados**: Métricas específicas por rol
- 💰 **Gestión Financiera**: Seguimiento de ingresos y gastos
- 🌱 **Trazabilidad**: Seguimiento completo de cultivos
- 🛒 **Marketplace**: Conexión directa productor-consumidor
- 🔔 **Notificaciones en Tiempo Real**: Sistema de alertas inteligente

## 🏗️ Tecnologías

- **React** (TypeScript)
- **Tailwind CSS v4**
- **Context API** para gestión de estado
- **Vite** como bundler
- **shadcn/ui** para componentes UI

## 📁 Estructura del Proyecto

```
aymurai/
├── App.tsx                 # Componente principal
├── types/                  # Definiciones TypeScript
├── context/                # Context API global
├── hooks/                  # Custom React Hooks
├── pages/                  # Páginas principales
├── components/             # Componentes React
│   ├── layout/            # Componentes de layout
│   ├── common/            # Componentes reutilizables
│   ├── features/          # Componentes de funcionalidades
│   └── ui/                # Biblioteca UI (shadcn)
├── utils/                  # Funciones de utilidad
├── constants/              # Constantes de la aplicación
└── styles/                 # Estilos globales
```

Ver [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) para detalles completos.

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

### Build

```bash
npm run build
```

## 📚 Uso de Hooks Personalizados

### useAuth
```typescript
import { useAuth } from './hooks';

function MyComponent() {
  const { userRole, isAuthenticated, login, logout } = useAuth();
  
  // Usar autenticación
}
```

### useNavigation
```typescript
import { useNavigation } from './hooks';

function MyComponent() {
  const { navigate, goBack, currentView } = useNavigation();
  
  // Navegar entre vistas
  navigate('cultivos');
}
```

### usePublications
```typescript
import { usePublications } from './hooks';

function MyComponent() {
  const { publications, likePublication, addPublication } = usePublications();
  
  // Gestionar publicaciones
}
```

### useNotifications
```typescript
import { useNotifications } from './hooks';

function MyComponent() {
  const { notifications, unreadCount, markAsRead } = useNotifications();
  
  // Gestionar notificaciones
}
```

### useProfile
```typescript
import { useProfile } from './hooks';

function MyComponent() {
  const { userProfile, updateProfile } = useProfile();
  
  // Gestionar perfil
}
```

## 🎨 Sistema de Diseño

### Paleta de Colores

- **Verde Agrícola**: `#059669` (Color principal)
- **Amarillo/Naranja Cosecha**: `#F59E0B`
- **Azul Ciudad**: `#3B82F6`
- **Rojo Alerta**: `#DC2626`

### Variables CSS

Las variables están definidas en `/styles/globals.css`:

```css
:root {
  --color-primary: #059669;
  --color-secondary: #F59E0B;
  --color-accent: #3B82F6;
  --color-error: #DC2626;
  --color-background: #f9fafb;
}
```

## 🔐 Roles de Usuario

### 1. Productor
- Dashboard de cultivos
- Gestión de ofertas
- Trazabilidad de productos
- Métricas de producción

### 2. Consumidor
- Marketplace de productos
- Carrito de compras
- Seguimiento de pedidos
- Comunicación con productores

### 3. Proveedor de Agroinsumos
- Catálogo de productos
- Gestión de inventario
- Ofertas especiales
- Red de clientes

### 4. Colaborador Agrícola
- Tareas asignadas
- Registro de actividades
- Calendario de prácticas
- Métricas de desempeño

### 5. Transportador
- Rutas de entrega
- Gestión de pedidos
- Tracking en tiempo real
- Optimización logística

### 6. Centro de Acopio
- Recepción de productos
- Control de calidad
- Almacenamiento
- Distribución

### 7. Asociación de Productores
- Gestión de miembros
- Recursos compartidos
- Capacitaciones
- Ventas colectivas

## 🛠️ Funcionalidades Principales

### Plaza (Red Social)
- Publicaciones de la comunidad
- Sistema de likes y comentarios
- Categorías: Cosechas, Ofertas, Tips, Comunidad
- Filtros por tipo de contenido

### Cultivos
- CRUD de cultivos
- Trazabilidad completa
- Prácticas agrícolas
- Calendario de actividades

### Ofertas
- Crear y gestionar ofertas
- Demandas de mercado
- Conexión directa productor-consumidor
- Negociación de precios

### Finanzas
- Dashboard de ingresos/gastos
- Gráficas de tendencias
- Reportes financieros
- Proyecciones

### Notificaciones
- Notificaciones en tiempo real
- Contador de no leídas
- Categorización por tipo
- Acciones rápidas

## 🔄 Estado de la Aplicación

El estado global se maneja con Context API:

- **Authentication**: Login, roles, permisos
- **Navigation**: Rutas, vistas, navegación
- **Publications**: CRUD de publicaciones, likes, comentarios
- **Notifications**: Sistema de notificaciones
- **User Profile**: Datos del usuario, edición de perfil

## 📱 Responsive Design

- **Mobile First**: Optimizado para dispositivos móviles
- **Tablet**: Adaptación para tablets
- **Desktop**: Vista expandida para escritorio
- **Navegación**: Bottom navigation en móvil, sidebar en desktop

## ♿ Accesibilidad

- Iconos intuitivos para baja alfabetización digital
- Contraste de colores adecuado
- Tamaños de fuente legibles
- Navegación simplificada

## 🌐 Conectividad Limitada

- Diseño optimizado para conexiones lentas
- Carga progresiva de contenido
- Caché de datos esenciales
- Modo offline (futura implementación)

## 🚧 Próximas Funcionalidades

- [ ] React Router para navegación avanzada
- [ ] Integración con Supabase
- [ ] Modo offline
- [ ] Notificaciones push
- [ ] Chat en tiempo real mejorado
- [ ] Pasarela de pagos
- [ ] Geolocalización avanzada
- [ ] Analytics y métricas

## 📄 Licencia

Proyecto privado - Todos los derechos reservados

## 👥 Equipo

AymurAI - Conectando el campo con la ciudad 🌾🏙️

---

**Versión**: 1.0.0  
**Última actualización**: 2026-03-06

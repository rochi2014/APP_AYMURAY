# 📂 Estructura de Carpetas - AymurAI

## 🌳 Árbol Completo del Proyecto

```
aymurai/
│
├── 📱 App.tsx                          # Punto de entrada de la aplicación
├── 📘 README.md                        # Documentación principal
├── 📋 PROJECT_STRUCTURE.md             # Documentación de estructura
├── 📋 FOLDER_TREE.md                   # Este archivo
├── 📄 Attributions.md                  # Atribuciones
│
├── 📁 types/                           # ✅ NUEVA ESTRUCTURA
│   └── 📄 index.ts                     # Tipos TypeScript globales
│                                       # - View, UserRole, Publication
│                                       # - Notification, UserProfile
│
├── 📁 context/                         # ✅ NUEVA ESTRUCTURA
│   └── 📄 AppContext.tsx               # Context API para estado global
│                                       # - Authentication
│                                       # - Navigation
│                                       # - Publications
│                                       # - Notifications
│                                       # - User Profile
│
├── 📁 hooks/                           # ✅ NUEVA ESTRUCTURA
│   ├── 📄 index.ts                     # Exportaciones de hooks
│   ├── 📄 useAuth.ts                   # Hook de autenticación
│   ├── 📄 useNavigation.ts             # Hook de navegación
│   ├── 📄 usePublications.ts           # Hook de publicaciones
│   ├── 📄 useNotifications.ts          # Hook de notificaciones
│   └── 📄 useProfile.ts                # Hook de perfil
│
├── 📁 utils/                           # ✅ NUEVA ESTRUCTURA
│   ├── 📄 index.ts                     # Exportaciones de utilidades
│   ├── 📄 formatters.ts                # Formateo de datos
│   │                                   # - formatRelativeTime()
│   │                                   # - formatCurrency()
│   │                                   # - formatNumber()
│   │                                   # - getInitials()
│   └── 📄 validators.ts                # Validación de datos
│                                       # - isValidEmail()
│                                       # - isValidPhone()
│                                       # - isRequired()
│
├── 📁 constants/                       # ✅ NUEVA ESTRUCTURA
│   ├── 📄 index.ts                     # Exportaciones de constantes
│   └── 📄 navigation.ts                # Constantes de navegación
│                                       # - NAVIGATION_MAP
│                                       # - MAIN_TABS
│
├── 📁 pages/                           # ✅ NUEVA ESTRUCTURA (Parcial)
│   ├── 📄 index.ts                     # Exportaciones de páginas
│   │
│   ├── 📁 auth/
│   │   └── 📄 LoginPage.tsx            # Página de login
│   │
│   ├── 📁 dashboards/
│   │   ├── 📄 index.ts
│   │   ├── 📄 ProductorDashboardPage.tsx
│   │   └── 📄 ConsumidorDashboardPage.tsx
│   │
│   └── 📁 plaza/
│       └── 📄 PlazaPage.tsx            # Página de red social
│
├── 📁 components/                      # Componentes React
│   │
│   ├── 📁 layout/                      # ✅ NUEVA ESTRUCTURA (Parcial)
│   │   └── 📄 BottomNavigation.tsx     # Re-export del componente original
│   │
│   ├── 📁 common/                      # 🔄 PENDIENTE DE MIGRACIÓN
│   │   # Aquí se moverán los componentes reutilizables:
│   │   # - StatCard.tsx
│   │   # - AlertCard.tsx
│   │   # - QuickActionButton.tsx
│   │   # - CultivoCropCard.tsx
│   │
│   ├── 📁 features/                    # 🔄 PENDIENTE DE MIGRACIÓN
│   │   # Aquí se organizarán componentes por funcionalidad:
│   │   │
│   │   ├── 📁 cultivos/
│   │   │   # - CultivosCRUD.tsx
│   │   │   # - CultivosView.tsx
│   │   │   # - CultivoCropCard.tsx
│   │   │
│   │   ├── 📁 ofertas/
│   │   │   # - OfertasCRUD.tsx
│   │   │   # - OfertasView.tsx
│   │   │
│   │   ├── 📁 plaza/
│   │   │   # - PlazaView.tsx
│   │   │   # - CreatePublicationModal.tsx
│   │   │   # - PublicationDetail.tsx
│   │   │   # - Feed*Card.tsx (todos los feeds)
│   │   │
│   │   ├── 📁 finanzas/
│   │   ├── 📁 perfil/
│   │   ├── 📁 notificaciones/
│   │   ├── 📁 chat/
│   │   ├── 📁 marketplace/
│   │   ├── 📁 colaboradores/
│   │   └── 📁 practicas/
│   │
│   ├── 📁 ui/                          # ✅ Componentes shadcn/ui
│   │   ├── 📄 accordion.tsx
│   │   ├── 📄 alert-dialog.tsx
│   │   ├── 📄 alert.tsx
│   │   ├── 📄 avatar.tsx
│   │   ├── 📄 badge.tsx
│   │   ├── 📄 button.tsx
│   │   ├── 📄 card.tsx
│   │   ├── 📄 dialog.tsx
│   │   ├── 📄 input.tsx
│   │   ├── 📄 select.tsx
│   │   ├── 📄 tabs.tsx
│   │   ├── 📄 textarea.tsx
│   │   ├── 📄 toast.tsx
│   │   └── ... (50+ componentes UI)
│   │
│   ├── 📁 figma/                       # ✅ Componentes de Figma
│   │   └── 📄 ImageWithFallback.tsx    # (Protegido)
│   │
│   ├── 📁 views/                       # ✅ Vistas específicas de roles
│   │   ├── 📄 HomeView.tsx
│   │   ├── 📄 ProducersView.tsx
│   │   ├── 📄 ConsumersView.tsx
│   │   ├── 📄 SuppliersView.tsx
│   │   ├── 📄 HarvestWorkersView.tsx
│   │   ├── 📄 TransportView.tsx
│   │   ├── 📄 CollectionCentersView.tsx
│   │   ├── 📄 OffersDemandsView.tsx
│   │   └── 📄 PaymentsView.tsx
│   │
│   └── 📁 [legacy]/                    # 🔄 Componentes pendientes de reorganización
│       ├── 📄 AgroRedLogo.tsx
│       ├── 📄 AlertCard.tsx
│       ├── 📄 AsociacionDashboard.tsx
│       ├── 📄 BottomNavigation.tsx
│       ├── 📄 CentroAcopioDashboard.tsx
│       ├── 📄 Chat.tsx
│       ├── 📄 ChatList.tsx
│       ├── 📄 ColaboradorDashboard.tsx
│       ├── 📄 ColaboradoresCRUD.tsx
│       ├── 📄 ConsumidorDashboard.tsx
│       ├── 📄 ConsumidorMarketplace.tsx
│       ├── 📄 CreatePublicationModal.tsx
│       ├── 📄 CultivoCropCard.tsx
│       ├── 📄 CultivosCRUD.tsx
│       ├── 📄 CultivosView.tsx
│       ├── 📄 Dashboard.tsx
│       ├── 📄 EditProfileModal.tsx
│       ├── 📄 FeedComunidadCard.tsx
│       ├── 📄 FeedCosechasCard.tsx
│       ├── 📄 FeedLogisticaCard.tsx
│       ├── 📄 FeedOfertasCard.tsx
│       ├── 📄 FeedProveedoresCard.tsx
│       ├── 📄 FeedRecomendacionCard.tsx
│       ├── 📄 FeedTipsCard.tsx
│       ├── 📄 FinanzasView.tsx
│       ├── 📄 LoginView.tsx
│       ├── 📄 NotificacionesView.tsx
│       ├── 📄 OfertasCRUD.tsx
│       ├── 📄 OfertasView.tsx
│       ├── 📄 PerfilView.tsx
│       ├── 📄 PlazaView.tsx
│       ├── 📄 PracticasAgricolas.tsx
│       ├── 📄 ProductMap.tsx
│       ├── 📄 ProductorDashboard.tsx
│       ├── 📄 ProveedorDashboard.tsx
│       ├── 📄 PublicationDetail.tsx
│       ├── 📄 QuickActionButton.tsx
│       ├── 📄 ShoppingCart.tsx
│       ├── 📄 StatCard.tsx
│       └── 📄 TransportadorDashboard.tsx
│
├── 📁 services/                        # 🔮 FUTURA IMPLEMENTACIÓN
│   # Servicios para APIs y lógica de negocio
│   ├── 📄 api.ts                       # Cliente API base
│   ├── 📄 auth.service.ts              # Autenticación
│   ├── 📄 publications.service.ts      # Publicaciones
│   ├── 📄 notifications.service.ts     # Notificaciones
│   ├── 📄 cultivos.service.ts          # Cultivos
│   ├── 📄 ofertas.service.ts           # Ofertas
│   └── 📄 finanzas.service.ts          # Finanzas
│
├── 📁 routes/                          # 🔮 FUTURA IMPLEMENTACIÓN
│   └── 📄 index.ts                     # Configuración React Router
│
├── 📁 assets/                          # 🔮 FUTURA IMPLEMENTACIÓN
│   ├── 📁 images/                      # Imágenes estáticas
│   ├── 📁 icons/                       # Iconos SVG
│   └── 📁 fonts/                       # Fuentes personalizadas
│
├── 📁 styles/                          # ✅ Estilos globales
│   └── 📄 globals.css                  # Variables CSS, Tailwind, estilos base
│
└── 📁 guidelines/                      # ✅ Documentación
    └── 📄 Guidelines.md                # Guías de desarrollo

```

## 📊 Resumen de Estado

### ✅ Completado (Nueva Estructura)
- `/types` - Tipos TypeScript globales
- `/context` - Context API implementado
- `/hooks` - 5 custom hooks creados
- `/utils` - Formatters y validators
- `/constants` - Constantes de navegación
- `/pages` (parcial) - Estructura base creada

### 🔄 En Progreso
- `/components/layout` - Re-exports creados, pendiente migración completa
- `/components/common` - Pendiente de crear y poblar
- `/components/features` - Pendiente de organizar componentes legacy

### 🔮 Pendiente de Implementación
- `/services` - Servicios API
- `/routes` - React Router
- `/assets` - Recursos estáticos
- Migración completa de componentes legacy

## 🎯 Próximos Pasos

### Fase 1: Organizar Componentes (Prioridad Alta)
1. Mover componentes a `/components/common`:
   - StatCard.tsx
   - AlertCard.tsx
   - QuickActionButton.tsx
   - CultivoCropCard.tsx
   - AgroRedLogo.tsx

2. Crear estructura `/components/features`:
   ```
   features/
   ├── cultivos/
   ├── ofertas/
   ├── plaza/
   ├── finanzas/
   ├── perfil/
   ├── notificaciones/
   ├── chat/
   ├── marketplace/
   ├── colaboradores/
   └── practicas/
   ```

3. Mover dashboards a `/pages/dashboards`

### Fase 2: Servicios API (Prioridad Media)
1. Crear estructura `/services`
2. Implementar cliente API base
3. Crear servicios específicos por funcionalidad

### Fase 3: React Router (Prioridad Media)
1. Configurar React Router
2. Crear rutas protegidas
3. Implementar lazy loading

### Fase 4: Assets y Optimización (Prioridad Baja)
1. Organizar assets estáticos
2. Optimizar imágenes
3. Implementar caché

## 📝 Notas

- Los archivos marcados con ✅ están en su ubicación final
- Los archivos marcados con 🔄 están en transición
- Los archivos marcados con 🔮 están pendientes de crear
- Los componentes legacy funcionan correctamente pero necesitan reorganización
- La migración es incremental y no rompe funcionalidad existente

---

**Estado**: Estructura base implementada  
**Próximo milestone**: Organización completa de componentes  
**Versión**: 1.0.0

import { useAppContext, AppProvider } from './context/AppContext';
import { BottomNavigation } from './components/BottomNavigation';
import { ProductorDashboard } from './components/ProductorDashboard';
import { ConsumidorDashboard } from './components/ConsumidorDashboard';
import { ProveedorDashboard } from './components/ProveedorDashboard';
import { ColaboradorDashboard } from './components/ColaboradorDashboard';
import { TransportadorDashboard } from './components/TransportadorDashboard';
import { CentroAcopioDashboard } from './components/CentroAcopioDashboard';
import { AsociacionDashboard } from './components/AsociacionDashboard';
import { PlazaView } from './components/PlazaView';
import { CultivosView } from './components/CultivosView';
import { OfertasView } from './components/OfertasView';
import { FinanzasView } from './components/FinanzasView';
import { PerfilView } from './components/PerfilView';
import { NotificacionesView } from './components/NotificacionesView';
import { LoginView } from './components/LoginView';
import { CultivosCRUD } from './components/CultivosCRUD';
import { OfertasCRUD } from './components/OfertasCRUD';
import { PracticasAgricolas } from './components/PracticasAgricolas';
import { ColaboradoresCRUD } from './components/ColaboradoresCRUD';
import { DatabaseArchitectureDiagram } from './components/DatabaseArchitectureDiagram';

function AppContent() {
  const {
    isAuthenticated,
    userRole,
    currentView,
    activeTab,
    handleLogin,
    handleLogout,
    handleChangeRole,
    handleTabChange,
    handleNavigate,
    handleGoToPlaza,
    handleGoToInicio,
    handleBack,
    publications,
    handleAddPublication,
    handleLikePublication,
    handleCommentPublication,
    notifications,
    handleMarkAsRead,
    handleMarkAllAsRead,
    handleDeleteNotification,
    unreadCount,
    userProfile,
    handleUpdateProfile,
  } = useAppContext();

  // Mostrar login si no está autenticado
  if (!isAuthenticated) {
    return <LoginView onLogin={handleLogin} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'database-architecture':
        return <DatabaseArchitectureDiagram />;
      case 'inicio':
        // Renderizar dashboard específico según el rol del usuario
        switch (userRole) {
          case 'productor':
            return <ProductorDashboard onNavigate={handleNavigate} onGoToPlaza={handleGoToPlaza} />;
          case 'consumidor':
            return <ConsumidorDashboard onNavigate={handleNavigate} onGoToPlaza={handleGoToPlaza} />;
          case 'proveedor':
            return <ProveedorDashboard onNavigate={handleNavigate} onGoToPlaza={handleGoToPlaza} />;
          case 'colaborador':
            return <ColaboradorDashboard onNavigate={handleNavigate} onGoToPlaza={handleGoToPlaza} />;
          case 'transportador':
            return <TransportadorDashboard onNavigate={handleNavigate} onGoToPlaza={handleGoToPlaza} />;
          case 'centro-acopio':
            return <CentroAcopioDashboard onNavigate={handleNavigate} onGoToPlaza={handleGoToPlaza} />;
          case 'asociacion':
            return <AsociacionDashboard onNavigate={handleNavigate} onGoToPlaza={handleGoToPlaza} />;
          default:
            return <ProductorDashboard onNavigate={handleNavigate} onGoToPlaza={handleGoToPlaza} />;
        }
      case 'plaza':
        return (
          <PlazaView 
            onNavigate={handleNavigate} 
            onGoToInicio={handleGoToInicio}
            userRole={userRole || 'productor'}
            currentUser={userProfile.name}
            publications={publications}
            onAddPublication={handleAddPublication}
            onLikePublication={handleLikePublication}
            onCommentPublication={handleCommentPublication}
          />
        );
      case 'cultivos':
        return <CultivosCRUD onBack={handleBack} />;
      case 'ofertas':
        return <OfertasCRUD onBack={handleBack} />;
      case 'registrar-practica':
        return <PracticasAgricolas onBack={handleBack} />;
      case 'colaboradores':
        return <ColaboradoresCRUD onBack={handleBack} />;
      case 'finanzas':
        return <FinanzasView onBack={handleBack} />;
      case 'perfil':
        return (
          <PerfilView 
            onBack={handleBack} 
            onNavigate={handleNavigate} 
            onLogout={handleLogout} 
            onChangeRole={handleChangeRole} 
            userRole={userRole || undefined}
            userProfile={userProfile}
            onUpdateProfile={handleUpdateProfile}
          />
        );
      case 'notificaciones':
        return (
          <NotificacionesView 
            onBack={handleBack}
            notifications={notifications}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
            onDelete={handleDeleteNotification}
          />
        );
      
      // Vistas adicionales con mensaje placeholder
      case 'detalle-cultivo':
      case 'registrar-cultivo':
      case 'trazabilidad':
      case 'crear-oferta':
      case 'detalle-oferta':
      case 'editar-perfil':
      case 'mi-finca':
      case 'configuracion':
      case 'ayuda':
      case 'agendar-practica':
      case 'ver-tecnica':
      case 'ver-producto':
      case 'ver-oferta':
      case 'crear-oferta-especial':
      case 'ver-asociaciones':
      case 'ver-contenido':
        return (
          <div className="min-h-screen bg-[var(--color-background)] pb-20 px-4">
            <div className="max-w-screen-lg mx-auto pt-6">
              <button
                onClick={handleBack}
                className="text-gray-600 hover:text-gray-900 mb-6"
              >
                ← Volver
              </button>
              <div className="bg-white rounded-xl p-8 text-center shadow-sm border border-gray-100">
                <div className="text-6xl mb-4">🚧</div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  {currentView.split('-').map(word => 
                    word.charAt(0).toUpperCase() + word.slice(1)
                  ).join(' ')}
                </h2>
                <p className="text-gray-600">Esta vista está en desarrollo</p>
              </div>
            </div>
          </div>
        );
      default:
        return <ProductorDashboard onNavigate={handleNavigate} onGoToPlaza={handleGoToPlaza} />;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      {renderView()}
      <BottomNavigation 
        activeTab={activeTab} 
        onTabChange={handleTabChange}
        userRole={userRole}
        onLogout={handleLogout}
        unreadCount={unreadCount}
      />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
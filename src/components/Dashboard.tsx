import { useState } from 'react';
import { Search, Bell, Mail, Home, Sprout, ShoppingCart, TrendingDown, Users, Truck, Warehouse, CreditCard, Settings, Plus, Package } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import logoImage from 'figma:asset/6e88065566268657961ba6bb64d8dc5140f6b7d7.png';
import { HomeView } from './views/HomeView';
import { ProducersView } from './views/ProducersView';
import { ConsumersView } from './views/ConsumersView';
import { SuppliersView } from './views/SuppliersView';
import { HarvestWorkersView } from './views/HarvestWorkersView';
import { TransportView } from './views/TransportView';
import { CollectionCentersView } from './views/CollectionCentersView';
import { OffersDemandsView } from './views/OffersDemandsView';
import { PaymentsView } from './views/PaymentsView';

export function Dashboard() {
  const [activeMenu, setActiveMenu] = useState('Inicio');

  const renderContent = () => {
    switch (activeMenu) {
      case 'Inicio':
        return <HomeView />;
      case 'Productores':
        return <ProducersView />;
      case 'Consumidores':
        return <ConsumersView />;
      case 'Proveedores':
        return <SuppliersView />;
      case 'Colaboradores Cosecha':
        return <HarvestWorkersView />;
      case 'Transportadores':
        return <TransportView />;
      case 'Centros de Acopio':
        return <CollectionCentersView />;
      case 'Ofertas':
        return <OffersDemandsView />;
      case 'Demandas':
        return <OffersDemandsView />;
      case 'Pagos':
        return <PaymentsView />;
      case 'Configuración':
        return (
          <div className="text-center py-20">
            <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl text-gray-600 mb-2">Configuración</h2>
            <p className="text-gray-500">Ajustes de la plataforma solo para desarrolladores</p>
          </div>
        );
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <img src={logoImage} alt="AgroRed" className="w-10 h-10" />
            <span className="text-[#2d8659] text-xl">AgroRed</span>
          </div>
          
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Buscar cultivo de revo, [Nombre del Usuario]"
              className="pl-10 bg-gray-50 border-gray-200"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Sprout className="w-5 h-5 text-[#2d8659]" />
          <button className="relative p-2 hover:bg-gray-100 rounded-full">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="relative p-2 hover:bg-gray-100 rounded-full">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Mail className="w-5 h-5 text-gray-600" />
          </button>
          <div className="w-10 h-10 rounded-full bg-[#f4a460] flex items-center justify-center">
            <span className="text-white">👨‍🌾</span>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)] p-4">
          <nav className="space-y-2">
            <button
              onClick={() => setActiveMenu('Inicio')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === 'Inicio'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Home className="w-5 h-5" />
              <span>Inicio</span>
            </button>

            <button
              onClick={() => setActiveMenu('Productores')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === 'Productores'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Sprout className="w-5 h-5" />
              <span>Productores</span>
            </button>

            <button
              onClick={() => setActiveMenu('Consumidores')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === 'Consumidores'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Users className="w-5 h-5" />
              <span>Consumidores</span>
            </button>

            <button
              onClick={() => setActiveMenu('Proveedores')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === 'Proveedores'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Truck className="w-5 h-5" />
              <span>Proveedores</span>
            </button>

            <button
              onClick={() => setActiveMenu('Colaboradores Cosecha')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === 'Colaboradores Cosecha'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Users className="w-5 h-5" />
              <span>Colaboradores Cosecha</span>
            </button>

            <button
              onClick={() => setActiveMenu('Transportadores')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === 'Transportadores'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Truck className="w-5 h-5" />
              <span>Transportadores</span>
            </button>

            <button
              onClick={() => setActiveMenu('Centros de Acopio')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === 'Centros de Acopio'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Warehouse className="w-5 h-5" />
              <span>Centros de Acopio</span>
            </button>

            <button
              onClick={() => setActiveMenu('Ofertas')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === 'Ofertas'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Ofertas</span>
            </button>

            <button
              onClick={() => setActiveMenu('Demandas')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === 'Demandas'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <TrendingDown className="w-5 h-5" />
              <span>Demandas</span>
            </button>

            <button
              onClick={() => setActiveMenu('Pagos')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === 'Pagos'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              <span>Pagos</span>
            </button>

            <button
              onClick={() => setActiveMenu('Configuración')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeMenu === 'Configuración'
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span>Configuración</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-[#2d8659] hover:bg-[#246b47] text-white rounded-full shadow-lg flex items-center justify-center transition-colors">
        <Plus className="w-6 h-6" />
      </button>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        © 2025 AgroRed - Innovación para el campo
      </footer>
    </div>
  );
}
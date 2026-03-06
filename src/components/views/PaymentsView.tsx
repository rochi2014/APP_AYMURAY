import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Search, CreditCard, DollarSign, TrendingUp, Calendar, Download, Filter } from 'lucide-react';

const transactions = [
  {
    id: 'TRX-001',
    date: '23 Oct 2024, 10:30 AM',
    type: 'Venta',
    description: 'Venta de Papa Criolla - Supermercados La Canasta',
    amount: 2500000,
    method: 'Tarjeta de Crédito',
    status: 'Completado',
    buyer: 'Supermercados La Canasta',
    seller: 'Finca La Esperanza'
  },
  {
    id: 'TRX-002',
    date: '23 Oct 2024, 09:15 AM',
    type: 'Compra',
    description: 'Compra de Fertilizante - Agroinsumos del Valle',
    amount: 850000,
    method: 'PSE',
    status: 'Completado',
    buyer: 'Finca La Esperanza',
    seller: 'Agroinsumos del Valle'
  },
  {
    id: 'TRX-003',
    date: '22 Oct 2024, 03:45 PM',
    type: 'Servicio',
    description: 'Transporte de mercancía - AgroExpress',
    amount: 320000,
    method: 'Transferencia Bancaria',
    status: 'Pendiente',
    buyer: 'Distribuidora AgroMax',
    seller: 'Transportes AgroExpress'
  },
  {
    id: 'TRX-004',
    date: '22 Oct 2024, 11:20 AM',
    type: 'Venta',
    description: 'Venta de Café Pergamino - Distribuidora AgroMax',
    amount: 4500000,
    method: 'Tarjeta de Débito',
    status: 'Completado',
    buyer: 'Distribuidora AgroMax',
    seller: 'Hacienda El Café'
  },
  {
    id: 'TRX-005',
    date: '21 Oct 2024, 02:30 PM',
    type: 'Comisión',
    description: 'Comisión Centro de Acopio - La Cosecha',
    amount: 180000,
    method: 'Efectivo',
    status: 'Completado',
    buyer: 'Centro de Acopio La Cosecha',
    seller: 'Varios Productores'
  },
  {
    id: 'TRX-006',
    date: '21 Oct 2024, 10:00 AM',
    type: 'Venta',
    description: 'Venta de Tomate Cherry - Restaurante El Buen Sabor',
    amount: 680000,
    method: 'Nequi',
    status: 'Completado',
    buyer: 'Restaurante El Buen Sabor',
    seller: 'Invernadero Verde Valle'
  }
];

export function PaymentsView() {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Venta':
        return 'bg-green-100 text-green-800';
      case 'Compra':
        return 'bg-blue-100 text-blue-800';
      case 'Servicio':
        return 'bg-purple-100 text-purple-800';
      case 'Comisión':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completado':
        return 'bg-green-100 text-green-800';
      case 'Pendiente':
        return 'bg-yellow-100 text-yellow-800';
      case 'Fallido':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl mb-2">Gestión de Pagos</h1>
          <p className="text-gray-600">
            Administra todas las transacciones y medios de pago de la plataforma
          </p>
        </div>
        <Button className="bg-[#2d8659] hover:bg-[#246b47]">
          <Download className="w-4 h-4 mr-2" />
          Exportar Reporte
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl">$45.8M</p>
              <p className="text-sm text-gray-600">Ingresos del Mes</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl">1,234</p>
              <p className="text-sm text-gray-600">Transacciones</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl">+28%</p>
              <p className="text-sm text-gray-600">Crecimiento</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl">15</p>
              <p className="text-sm text-gray-600">Pagos Pendientes</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Payment Methods */}
      <Card className="p-6">
        <h2 className="text-xl mb-4">Métodos de Pago Disponibles</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <CreditCard className="w-6 h-6 text-blue-600" />
            <div>
              <p className="text-sm">Tarjetas</p>
              <p className="text-xs text-gray-600">Crédito/Débito</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <DollarSign className="w-6 h-6 text-green-600" />
            <div>
              <p className="text-sm">PSE</p>
              <p className="text-xs text-gray-600">Transferencia</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <CreditCard className="w-6 h-6 text-purple-600" />
            <div>
              <p className="text-sm">Nequi</p>
              <p className="text-xs text-gray-600">Billetera Digital</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <DollarSign className="w-6 h-6 text-orange-600" />
            <div>
              <p className="text-sm">Efectivo</p>
              <p className="text-xs text-gray-600">En centros de acopio</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Buscar transacciones por ID, descripción o usuario..."
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filtros
        </Button>
      </div>

      {/* Transactions List */}
      <div className="space-y-4">
        {transactions.map((transaction) => (
          <Card key={transaction.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg">{transaction.id}</h3>
                  <Badge className={getTypeColor(transaction.type)}>
                    {transaction.type}
                  </Badge>
                  <Badge className={getStatusColor(transaction.status)}>
                    {transaction.status}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{transaction.description}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Fecha</p>
                    <p>{transaction.date}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Método de Pago</p>
                    <p>{transaction.method}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Comprador</p>
                    <p>{transaction.buyer}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Vendedor</p>
                    <p>{transaction.seller}</p>
                  </div>
                </div>
              </div>
              <div className="text-right ml-6">
                <p className="text-2xl text-[#2d8659] mb-2">
                  {formatCurrency(transaction.amount)}
                </p>
                <Button variant="outline" size="sm">
                  Ver Detalles
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

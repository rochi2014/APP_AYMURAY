import { useState } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Search, TrendingUp, TrendingDown, Plus, MapPin, Calendar, Package } from 'lucide-react';

const offers = [
  {
    id: 1,
    type: 'offer',
    product: 'Papa Criolla',
    quantity: '500 kg',
    price: '$2,500/kg',
    seller: 'Juan García',
    location: 'Cundinamarca',
    date: 'Hace 2 horas',
    status: 'Disponible',
    quality: 'Premium'
  },
  {
    id: 2,
    type: 'offer',
    product: 'Tomate Cherry',
    quantity: '200 kg',
    price: '$3,800/kg',
    seller: 'María López',
    location: 'Boyacá',
    date: 'Hace 5 horas',
    status: 'Disponible',
    quality: 'Estándar'
  },
  {
    id: 3,
    type: 'offer',
    product: 'Café Pergamino',
    quantity: '1,000 kg',
    price: '$12,500/kg',
    seller: 'Carlos Rodríguez',
    location: 'Caldas',
    date: 'Hace 1 día',
    status: 'Disponible',
    quality: 'Premium'
  },
  {
    id: 4,
    type: 'offer',
    product: 'Maíz Amarillo',
    quantity: '2,000 kg',
    price: '$1,800/kg',
    seller: 'Pedro Martínez',
    location: 'Tolima',
    date: 'Hace 2 días',
    status: 'Disponible',
    quality: 'Estándar'
  }
];

const demands = [
  {
    id: 5,
    type: 'demand',
    product: 'Aguacate Hass',
    quantity: '1,500 kg',
    price: '$5,000/kg',
    buyer: 'Distribuidora AgroMax',
    location: 'Bogotá',
    date: 'Hace 3 horas',
    status: 'Urgente',
    delivery: '30 Oct 2024'
  },
  {
    id: 6,
    type: 'demand',
    product: 'Plátano Hartón',
    quantity: '3,000 kg',
    price: '$1,200/kg',
    buyer: 'Comercializadora El Campo',
    location: 'Medellín',
    date: 'Hace 1 día',
    status: 'Normal',
    delivery: '5 Nov 2024'
  },
  {
    id: 7,
    type: 'demand',
    product: 'Zanahoria',
    quantity: '800 kg',
    price: '$1,500/kg',
    buyer: 'Mercados Unidos',
    location: 'Cali',
    date: 'Hace 2 días',
    status: 'Normal',
    delivery: '10 Nov 2024'
  }
];

export function OffersDemandsView() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl mb-2">Ofertas y Demandas</h1>
          <p className="text-gray-600">Encuentra las mejores oportunidades de compra y venta</p>
        </div>
        <Button className="bg-[#2d8659] hover:bg-[#246b47]">
          <Plus className="w-4 h-4 mr-2" />
          Publicar Oferta
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl">24</p>
              <p className="text-sm text-gray-600">Ofertas Activas</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl">15</p>
              <p className="text-sm text-gray-600">Demandas Activas</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl">8</p>
              <p className="text-sm text-gray-600">Mis Ofertas</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Buscar productos, ubicaciones o vendedores..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="offers" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="offers">Ofertas de Venta</TabsTrigger>
          <TabsTrigger value="demands">Demandas de Compra</TabsTrigger>
        </TabsList>

        <TabsContent value="offers" className="space-y-4 mt-6">
          {offers.map((offer) => (
            <Card key={offer.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl">{offer.product}</h3>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {offer.quality}
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-800">
                      {offer.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Por: {offer.seller}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl text-[#2d8659] mb-1">{offer.price}</p>
                  <p className="text-sm text-gray-600">{offer.quantity} disponibles</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{offer.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{offer.date}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button className="bg-[#2d8659] hover:bg-[#246b47] flex-1">
                  Hacer Oferta
                </Button>
                <Button variant="outline">
                  Ver Detalles
                </Button>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="demands" className="space-y-4 mt-6">
          {demands.map((demand) => (
            <Card key={demand.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl">{demand.product}</h3>
                    <Badge className={
                      demand.status === 'Urgente'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-blue-100 text-blue-800'
                    }>
                      {demand.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Comprador: {demand.buyer}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl text-[#2d8659] mb-1">{demand.price}</p>
                  <p className="text-sm text-gray-600">{demand.quantity} solicitados</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{demand.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Entrega: {demand.delivery}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button className="bg-[#2d8659] hover:bg-[#246b47] flex-1">
                  Responder Demanda
                </Button>
                <Button variant="outline">
                  Ver Detalles
                </Button>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}

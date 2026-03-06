import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Search, Plus, Warehouse, MapPin, Clock, Phone, Mail, Package, CheckCircle } from 'lucide-react';

const centers = [
  {
    id: 1,
    name: 'Centro de Acopio La Cosecha',
    manager: 'Luis Fernando Rojas',
    location: 'Bogotá, Cundinamarca',
    address: 'Calle 45 #23-10, Paloquemao',
    email: 'contacto@lacosecha.com',
    phone: '+57 601 234 5678',
    capacity: '50,000 kg',
    currentStock: '32,000 kg',
    services: ['Recepción', 'Verificación', 'Despacho', 'Refrigeración'],
    schedule: 'Lun-Sáb: 6:00 AM - 8:00 PM',
    commission: '8%',
    productsHandled: ['Frutas', 'Verduras', 'Hortalizas'],
    status: 'Activo',
    verified: true,
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBzdG9yYWdlfGVufDF8fHx8MTc2MTI0NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    name: 'Acopio AgroValle',
    manager: 'Carmen Silva Martínez',
    location: 'Cali, Valle del Cauca',
    address: 'Av. 3 Norte #45-67, Santa Mónica',
    email: 'info@agrovalle.com',
    phone: '+57 602 345 6789',
    capacity: '35,000 kg',
    currentStock: '18,000 kg',
    services: ['Recepción', 'Verificación', 'Despacho', 'Empaque'],
    schedule: 'Lun-Dom: 5:00 AM - 9:00 PM',
    commission: '7%',
    productsHandled: ['Granos', 'Café', 'Cacao'],
    status: 'Activo',
    verified: true,
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBzdG9yYWdlfGVufDF8fHx8MTc2MTI0NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    name: 'Punto de Acopio El Campo',
    manager: 'Roberto Hernández',
    location: 'Medellín, Antioquia',
    address: 'Carrera 50 #80-15, Barrio Caribe',
    email: 'servicios@elcampo.com',
    phone: '+57 604 456 7890',
    capacity: '25,000 kg',
    currentStock: '15,000 kg',
    services: ['Recepción', 'Verificación', 'Despacho'],
    schedule: 'Lun-Sáb: 7:00 AM - 7:00 PM',
    commission: '9%',
    productsHandled: ['Plátano', 'Yuca', 'Tubérculos'],
    status: 'Activo',
    verified: true,
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBzdG9yYWdlfGVufDF8fHx8MTc2MTI0NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    name: 'Acopio Directo Norte',
    manager: 'María Eugenia López',
    location: 'Bucaramanga, Santander',
    address: 'Calle 36 #15-20, Cabecera',
    email: 'contacto@acopiodirecto.com',
    phone: '+57 607 567 8901',
    capacity: '40,000 kg',
    currentStock: '28,000 kg',
    services: ['Recepción', 'Verificación', 'Despacho', 'Refrigeración', 'Control de Calidad'],
    schedule: 'Lun-Dom: 24 horas',
    commission: '6.5%',
    productsHandled: ['Lácteos', 'Cárnicos', 'Huevos'],
    status: 'Activo',
    verified: true,
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBzdG9yYWdlfGVufDF8fHx8MTc2MTI0NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function CollectionCentersView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl mb-2">Centros de Acopio</h1>
          <p className="text-gray-600">
            Puntos de recepción y distribución directa sin intermediación
          </p>
        </div>
        <Button className="bg-[#2d8659] hover:bg-[#246b47]">
          <Plus className="w-4 h-4 mr-2" />
          Registrar Centro
        </Button>
      </div>

      {/* Info Card */}
      <Card className="p-4 bg-green-50 border-green-200">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-6 h-6 text-green-600" />
          <div>
            <h3 className="font-semibold mb-1">Beneficios de los Centros de Acopio</h3>
            <p className="text-sm text-gray-700">
              • Eliminan intermediarios y conectan directamente productores con consumidores
              <br />• Verifican el estado y calidad de los productos
              <br />• Generan empleo para personas que trabajan desde casa
              <br />• Cobran solo una comisión por servicio de acopio y despacho
            </p>
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Warehouse className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl">48</p>
              <p className="text-sm text-gray-600">Centros Activos</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl">1,234</p>
              <p className="text-sm text-gray-600">Productos en Acopio</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl">892</p>
              <p className="text-sm text-gray-600">Entregas Hoy</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl">18</p>
              <p className="text-sm text-gray-600">Ciudades</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Buscar centros de acopio por nombre, ubicación o productos..."
          className="pl-10"
        />
      </div>

      {/* Centers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {centers.map((center) => (
          <Card key={center.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video relative overflow-hidden">
              <img
                src={center.image}
                alt={center.name}
                className="w-full h-full object-cover"
              />
              {center.verified && (
                <Badge className="absolute top-3 right-3 bg-green-100 text-green-800">
                  Verificado
                </Badge>
              )}
            </div>
            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-xl mb-1">{center.name}</h3>
                <p className="text-sm text-gray-600">Administrador: {center.manager}</p>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{center.address}, {center.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>{center.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{center.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{center.schedule}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">Capacidad Total</p>
                  <p className="text-sm">{center.capacity}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">Stock Actual</p>
                  <p className="text-sm">{center.currentStock}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">Comisión</p>
                  <p className="text-sm text-[#2d8659]">{center.commission}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">Estado</p>
                  <p className="text-sm text-green-600">{center.status}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Servicios:</p>
                <div className="flex flex-wrap gap-2">
                  {center.services.map((service, idx) => (
                    <Badge key={idx} variant="secondary">
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Productos que maneja:</p>
                <div className="flex flex-wrap gap-2">
                  {center.productsHandled.map((product, idx) => (
                    <Badge key={idx} className="bg-green-100 text-green-800">
                      {product}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button className="bg-[#2d8659] hover:bg-[#246b47] flex-1">
                  Solicitar Acopio
                </Button>
                <Button variant="outline">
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

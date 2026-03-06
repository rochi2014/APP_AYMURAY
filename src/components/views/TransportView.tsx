import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Search, Plus, Truck, MapPin, Star, Phone, Mail, Package, Clock } from 'lucide-react';

const transporters = [
  {
    id: 1,
    name: 'Transportes AgroExpress',
    driver: 'Roberto Jiménez',
    vehicleType: 'Camión Refrigerado',
    capacity: '5,000 kg',
    location: 'Bogotá, Cundinamarca',
    email: 'contacto@agroexpress.com',
    phone: '+57 601 234 5678',
    rating: 4.8,
    completedTrips: 234,
    status: 'Disponible',
    certifications: ['Trazabilidad', 'Refrigeración'],
    coverage: ['Cundinamarca', 'Boyacá', 'Meta'],
    image: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVjayUyMGRlbGl2ZXJ5fGVufDF8fHx8MTc2MTI0NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    name: 'Logística del Campo',
    driver: 'Sandra Pérez',
    vehicleType: 'Camioneta Carga',
    capacity: '2,000 kg',
    location: 'Medellín, Antioquia',
    email: 'info@logisticadelcampo.com',
    phone: '+57 604 345 6789',
    rating: 4.9,
    completedTrips: 189,
    status: 'Disponible',
    certifications: ['Trazabilidad', 'BPT'],
    coverage: ['Antioquia', 'Caldas', 'Risaralda'],
    image: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVjayUyMGRlbGl2ZXJ5fGVufDF8fHx8MTc2MTI0NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    name: 'FlotaAgro',
    driver: 'Miguel Ángel Torres',
    vehicleType: 'Camión Estándar',
    capacity: '8,000 kg',
    location: 'Cali, Valle del Cauca',
    email: 'servicios@flotaagro.com',
    phone: '+57 602 456 7890',
    rating: 4.7,
    completedTrips: 312,
    status: 'En Ruta',
    certifications: ['Trazabilidad'],
    coverage: ['Valle', 'Cauca', 'Nariño'],
    image: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVjayUyMGRlbGl2ZXJ5fGVufDF8fHx8MTc2MTI0NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    name: 'RutaVerde Transportes',
    driver: 'Carolina Gómez',
    vehicleType: 'Furgón Refrigerado',
    capacity: '3,500 kg',
    location: 'Bucaramanga, Santander',
    email: 'contacto@rutaverde.com',
    phone: '+57 607 567 8901',
    rating: 4.6,
    completedTrips: 156,
    status: 'Disponible',
    certifications: ['Trazabilidad', 'Refrigeración', 'BPT'],
    coverage: ['Santander', 'Norte de Santander', 'Cesar'],
    image: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVjayUyMGRlbGl2ZXJ5fGVufDF8fHx8MTc2MTI0NjU2Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function TransportView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl mb-2">Transportadores</h1>
          <p className="text-gray-600">
            Servicios de transporte certificados con trazabilidad y puntualidad
          </p>
        </div>
        <Button className="bg-[#2d8659] hover:bg-[#246b47]">
          <Plus className="w-4 h-4 mr-2" />
          Registrar Transportador
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Truck className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl">89</p>
              <p className="text-sm text-gray-600">Transportadores Activos</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl">67</p>
              <p className="text-sm text-gray-600">Disponibles</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl">345</p>
              <p className="text-sm text-gray-600">Entregas en Curso</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl">4.7</p>
              <p className="text-sm text-gray-600">Calificación Promedio</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Buscar transportadores por nombre, ubicación o cobertura..."
          className="pl-10"
        />
      </div>

      {/* Transporters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {transporters.map((transporter) => (
          <Card key={transporter.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video relative overflow-hidden">
              <img
                src={transporter.image}
                alt={transporter.name}
                className="w-full h-full object-cover"
              />
              <Badge
                className={`absolute top-3 right-3 ${
                  transporter.status === 'Disponible'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                {transporter.status}
              </Badge>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-xl mb-1">{transporter.name}</h3>
                  <p className="text-sm text-gray-600">Conductor: {transporter.driver}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span>{transporter.rating}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">Tipo de Vehículo</p>
                  <p className="text-sm">{transporter.vehicleType}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">Capacidad</p>
                  <p className="text-sm">{transporter.capacity}</p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{transporter.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>{transporter.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{transporter.phone}</span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Certificaciones:</p>
                <div className="flex flex-wrap gap-2">
                  {transporter.certifications.map((cert, idx) => (
                    <Badge key={idx} variant="secondary">
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Cobertura:</p>
                <div className="flex flex-wrap gap-2">
                  {transporter.coverage.map((area, idx) => (
                    <Badge key={idx} className="bg-blue-100 text-blue-800">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <div className="text-center">
                  <p className="text-2xl text-[#2d8659] mb-1">{transporter.completedTrips}</p>
                  <p className="text-xs text-gray-600">Viajes Completados</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  className="bg-[#2d8659] hover:bg-[#246b47] flex-1"
                  disabled={transporter.status !== 'Disponible'}
                >
                  Solicitar Servicio
                </Button>
                <Button variant="outline">
                  Ver Perfil
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

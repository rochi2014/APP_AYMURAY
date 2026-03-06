import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Search, Plus, Users, Calendar, Star, MapPin, Phone, Mail, Briefcase } from 'lucide-react';

const workers = [
  {
    id: 1,
    name: 'Carlos Mendoza',
    specialty: 'Cosecha de Café',
    experience: '8 años',
    location: 'Caldas, Colombia',
    email: 'carlos.mendoza@email.com',
    phone: '+57 316 123 4567',
    rating: 4.8,
    completedJobs: 45,
    availability: 'Disponible',
    skills: ['Café', 'Cacao', 'Frutas'],
    avatar: '👨‍🌾'
  },
  {
    id: 2,
    name: 'María Gutiérrez',
    specialty: 'Recolección de Hortalizas',
    experience: '5 años',
    location: 'Boyacá, Colombia',
    email: 'maria.gutierrez@email.com',
    phone: '+57 320 234 5678',
    rating: 4.9,
    completedJobs: 38,
    availability: 'Disponible',
    skills: ['Tomate', 'Papa', 'Zanahoria'],
    avatar: '👩‍🌾'
  },
  {
    id: 3,
    name: 'Jorge Ramírez',
    specialty: 'Cosecha de Granos',
    experience: '10 años',
    location: 'Tolima, Colombia',
    email: 'jorge.ramirez@email.com',
    phone: '+57 315 345 6789',
    rating: 4.7,
    completedJobs: 67,
    availability: 'Ocupado',
    skills: ['Arroz', 'Maíz', 'Trigo'],
    avatar: '👨‍🌾'
  },
  {
    id: 4,
    name: 'Ana López',
    specialty: 'Producción Pecuaria',
    experience: '6 años',
    location: 'Antioquia, Colombia',
    email: 'ana.lopez@email.com',
    phone: '+57 318 456 7890',
    rating: 4.6,
    completedJobs: 32,
    availability: 'Disponible',
    skills: ['Aves', 'Porcinos', 'Bovinos'],
    avatar: '👩‍🌾'
  },
  {
    id: 5,
    name: 'Pedro Vargas',
    specialty: 'Cosecha de Frutas',
    experience: '7 años',
    location: 'Valle del Cauca, Colombia',
    email: 'pedro.vargas@email.com',
    phone: '+57 312 567 8901',
    rating: 4.8,
    completedJobs: 51,
    availability: 'Disponible',
    skills: ['Aguacate', 'Mango', 'Cítricos'],
    avatar: '👨‍🌾'
  }
];

export function HarvestWorkersView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl mb-2">Colaboradores de Cosecha</h1>
          <p className="text-gray-600">
            Trabajadores registrados para labores de cosecha y producción pecuaria
          </p>
        </div>
        <Button className="bg-[#2d8659] hover:bg-[#246b47]">
          <Plus className="w-4 h-4 mr-2" />
          Registrar Colaborador
        </Button>
      </div>

      {/* Alert */}
      <Card className="p-4 bg-yellow-50 border-yellow-200">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 text-yellow-600">⚠️</div>
          <div>
            <p className="text-sm">
              <span className="font-semibold">Nota importante:</span> Se está evaluando los riesgos fiscales 
              por contratación. Asegúrese de cumplir con todas las normativas laborales vigentes.
            </p>
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl">234</p>
              <p className="text-sm text-gray-600">Colaboradores Registrados</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl">187</p>
              <p className="text-sm text-gray-600">Disponibles</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl">89</p>
              <p className="text-sm text-gray-600">Trabajos en Curso</p>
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
          placeholder="Buscar colaboradores por nombre, especialidad o ubicación..."
          className="pl-10"
        />
      </div>

      {/* Workers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workers.map((worker) => (
          <Card key={worker.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-3xl">
                {worker.avatar}
              </div>
              <div className="flex-1">
                <h3 className="text-lg mb-1">{worker.name}</h3>
                <p className="text-sm text-gray-600">{worker.specialty}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">{worker.rating}</span>
                </div>
              </div>
            </div>

            <Badge
              className={
                worker.availability === 'Disponible'
                  ? 'bg-green-100 text-green-800 mb-4'
                  : 'bg-gray-100 text-gray-800 mb-4'
              }
            >
              {worker.availability}
            </Badge>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Briefcase className="w-4 h-4" />
                <span>Experiencia: {worker.experience}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{worker.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span className="truncate">{worker.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{worker.phone}</span>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-2">Habilidades:</p>
              <div className="flex flex-wrap gap-2">
                {worker.skills.map((skill, idx) => (
                  <Badge key={idx} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <div className="text-center">
                <p className="text-2xl text-[#2d8659] mb-1">{worker.completedJobs}</p>
                <p className="text-xs text-gray-600">Trabajos Completados</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                className="bg-[#2d8659] hover:bg-[#246b47] flex-1"
                disabled={worker.availability !== 'Disponible'}
              >
                Contratar
              </Button>
              <Button variant="outline" size="sm">
                Ver Perfil
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

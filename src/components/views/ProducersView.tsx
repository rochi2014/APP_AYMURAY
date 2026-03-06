import { useState } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { Alert, AlertDescription } from '../ui/alert';
import { Switch } from '../ui/switch';
import { 
  Search, Plus, Users, TrendingUp, Award, MapPin, Leaf, Star, Bell, 
  Video, Settings, Trash2, Edit, Eye, AlertTriangle, Package, 
  CalendarClock, ShoppingCart, TrendingDown, CheckCircle2, X, Upload,
  Tractor, BarChart3, Activity
} from 'lucide-react';

// Tipos de datos
type ProducerType = 'pequeño' | 'mediano' | 'grande';
type PlanType = 'basica' | 'tecnificado' | 'gran-productor';
type TerrainType = 'pendiente' | 'semiplano' | 'plano' | 'mixto';
type CropStage = 'siembra' | 'dias-sembrado' | 'cosecha';
type HarvestFrequency = 'diaria' | 'semanal' | 'mensual' | 'anual';

interface Producer {
  id: number;
  name: string;
  owner: string;
  location: string;
  products: string[];
  area: string;
  certification: string;
  rating: number;
  activeOrders: number;
  totalSales: number;
  verified: boolean;
  image: string;
  plan: PlanType;
  producerType: ProducerType;
}

interface Crop {
  id: number;
  name: string;
  variety: string;
  stage: CropStage;
  quantity: number;
  startDate: string;
  harvestDate: string;
  frequency: HarvestFrequency;
  avgProduction: number;
  currentStock: number;
  status: 'activo' | 'cosecha' | 'finalizado';
}

interface Notification {
  id: number;
  type: 'solicitud' | 'alerta' | 'precio' | 'colaborador' | 'reconexion' | 'sobreproduccion';
  title: string;
  message: string;
  date: string;
  read: boolean;
  urgent: boolean;
}

const producers: Producer[] = [
  {
    id: 1,
    name: 'Finca La Esperanza',
    owner: 'Juan García Pérez',
    location: 'Cundinamarca, Colombia',
    products: ['Papa', 'Tomate', 'Zanahoria'],
    area: '15 Ha',
    certification: 'Orgánico Certificado',
    rating: 4.8,
    activeOrders: 12,
    totalSales: 45,
    verified: true,
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3RhdG8lMjBmaWVsZHxlbnwxfHx8fDE3NjExNDg5MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    plan: 'tecnificado',
    producerType: 'mediano'
  },
  {
    id: 2,
    name: 'Hacienda El Café',
    owner: 'María López Silva',
    location: 'Caldas, Colombia',
    products: ['Café Pergamino', 'Plátano'],
    area: '25 Ha',
    certification: 'Fair Trade',
    rating: 4.9,
    activeOrders: 8,
    totalSales: 89,
    verified: true,
    image: 'https://images.unsplash.com/photo-1652248920808-2246c8011c2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWR8ZW58MXx8fHwxNzYxMDY0ODkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    plan: 'gran-productor',
    producerType: 'grande'
  }
];

const mockCrops: Crop[] = [
  {
    id: 1,
    name: 'Tomate',
    variety: 'Chonto',
    stage: 'cosecha',
    quantity: 5000,
    startDate: '2024-08-15',
    harvestDate: '2024-11-20',
    frequency: 'semanal',
    avgProduction: 25,
    currentStock: 1250,
    status: 'activo'
  },
  {
    id: 2,
    name: 'Papa',
    variety: 'Criolla',
    stage: 'dias-sembrado',
    quantity: 10000,
    startDate: '2024-10-01',
    harvestDate: '2025-01-15',
    frequency: 'mensual',
    avgProduction: 30,
    currentStock: 0,
    status: 'activo'
  }
];

const mockNotifications: Notification[] = [
  {
    id: 1,
    type: 'solicitud',
    title: 'Nueva solicitud de compra',
    message: 'Consumidor interesado en 500 kg de tomate',
    date: '2024-11-04 10:30',
    read: false,
    urgent: true
  },
  {
    id: 2,
    type: 'alerta',
    title: 'Cosecha próxima',
    message: 'Su cultivo de tomate estará listo en 5 días. Se necesitan 8 colaboradores.',
    date: '2024-11-04 08:00',
    read: false,
    urgent: true
  },
  {
    id: 3,
    type: 'sobreproduccion',
    title: 'Alerta de sobreproducción',
    message: 'Se detectó sobreproducción de papa en Cundinamarca. Considere ofertas especiales.',
    date: '2024-11-03 15:20',
    read: true,
    urgent: false
  },
  {
    id: 4,
    type: 'precio',
    title: 'Variación de precios',
    message: 'El precio del tomate aumentó 15% en su región',
    date: '2024-11-03 12:00',
    read: true,
    urgent: false
  }
];

const regionalCrops = [
  { name: 'Papa', demand: 'Alta', producers: 45, avgPrice: 2500, trend: 'up' },
  { name: 'Tomate', demand: 'Media', producers: 32, avgPrice: 3200, trend: 'stable' },
  { name: 'Café', demand: 'Alta', producers: 67, avgPrice: 8500, trend: 'up' },
  { name: 'Plátano', demand: 'Media', producers: 28, avgPrice: 1800, trend: 'down' },
  { name: 'Zanahoria', demand: 'Baja', producers: 15, avgPrice: 2100, trend: 'stable' }
];

const planDetails = {
  basica: {
    name: 'Básica',
    price: 'Gratis',
    description: 'Apoyo a pequeños productores',
    features: ['Registro de productos', 'Publicar ofertas básicas', 'Gestión de inventario', 'Notificaciones básicas']
  },
  tecnificado: {
    name: 'Productor Tecnificado',
    price: '$6,000/mes',
    description: 'Funcionalidades avanzadas para administrar su finca',
    features: ['Todo de plan básico', 'Videos demostrativos', 'Estadísticas regionales', 'Alertas de cosecha', 'Gestión de colaboradores']
  },
  'gran-productor': {
    name: 'Gran Productor',
    price: '$15,000/mes',
    description: 'Máximo alcance y funcionalidades',
    features: ['Todo de plan tecnificado', 'Mayor visibilidad', 'Análisis de mercado', 'Soporte prioritario', 'Gestión multi-finca']
  }
};

export function ProducersView() {
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showFarmModal, setShowFarmModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCropModal, setShowCropModal] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [showLossModal, setShowLossModal] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('basica');

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl mb-2">Productores</h1>
          <p className="text-gray-600">
            Gestión completa de cuentas, fincas, productos y cosechas
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            className="relative"
            onClick={() => {/* Ver notificaciones */}}
          >
            <Bell className="w-4 h-4 mr-2" />
            Notificaciones
            {unreadCount > 0 && (
              <Badge className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center p-0">
                {unreadCount}
              </Badge>
            )}
          </Button>
          <Dialog open={showRegisterModal} onOpenChange={setShowRegisterModal}>
            <DialogTrigger asChild>
              <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                <Plus className="w-4 h-4 mr-2" />
                Registrar Productor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Productor</DialogTitle>
                <DialogDescription>Complete la información del productor</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="tipo-plan">Tipo de Plan</Label>
                    <Select>
                      <SelectTrigger id="tipo-plan">
                        <SelectValue placeholder="Seleccionar plan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="basica">Básica (Gratis)</SelectItem>
                        <SelectItem value="tecnificado">Productor Tecnificado ($6,000)</SelectItem>
                        <SelectItem value="gran-productor">Gran Productor ($15,000)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="tipo-productor">Tipo de Productor</Label>
                    <Select>
                      <SelectTrigger id="tipo-productor">
                        <SelectValue placeholder="Seleccionar tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pequeño">Pequeño Productor</SelectItem>
                        <SelectItem value="mediano">Mediano Productor</SelectItem>
                        <SelectItem value="grande">Gran Productor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nombre">Nombre Completo</Label>
                    <Input id="nombre" placeholder="Juan García Pérez" />
                  </div>
                  <div>
                    <Label htmlFor="identificacion">Identificación</Label>
                    <Input id="identificacion" placeholder="1234567890" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="genero">Género</Label>
                    <Select>
                      <SelectTrigger id="genero">
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="masculino">Masculino</SelectItem>
                        <SelectItem value="femenino">Femenino</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="fecha-nacimiento">Fecha de Nacimiento</Label>
                    <Input id="fecha-nacimiento" type="date" />
                  </div>
                  <div>
                    <Label htmlFor="celular">Celular</Label>
                    <Input id="celular" placeholder="3001234567" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="departamento">Departamento</Label>
                    <Input id="departamento" placeholder="Cundinamarca" />
                  </div>
                  <div>
                    <Label htmlFor="municipio">Municipio</Label>
                    <Input id="municipio" placeholder="Mosquera" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input id="email" type="email" placeholder="correo@ejemplo.com" />
                  </div>
                  <div>
                    <Label htmlFor="whatsapp">WhatsApp</Label>
                    <Input id="whatsapp" placeholder="3001234567" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Switch id="tiene-vehiculo" />
                    <Label htmlFor="tiene-vehiculo">¿Tiene vehículo?</Label>
                  </div>
                  <div>
                    <Label htmlFor="tipo-vehiculo">Tipo de Vehículo</Label>
                    <Input id="tipo-vehiculo" placeholder="Camioneta" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="usuario">Usuario</Label>
                    <Input id="usuario" placeholder="jgarcia" />
                  </div>
                  <div>
                    <Label htmlFor="clave">Contraseña</Label>
                    <Input id="clave" type="password" placeholder="••••••••" />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline" onClick={() => setShowRegisterModal(false)}>
                    Cancelar
                  </Button>
                  <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                    Registrar Productor
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl">248</p>
              <p className="text-sm text-gray-600">Productores Activos</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl">187</p>
              <p className="text-sm text-gray-600">Certificados</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl">1,245</p>
              <p className="text-sm text-gray-600">Órdenes Activas</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl">2,450 Ha</p>
              <p className="text-sm text-gray-600">Área Total</p>
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="productores" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="productores">Productores</TabsTrigger>
          <TabsTrigger value="cuenta">Mi Cuenta</TabsTrigger>
          <TabsTrigger value="productos">Productos</TabsTrigger>
          <TabsTrigger value="cosechas">Cosechas</TabsTrigger>
          <TabsTrigger value="notificaciones">
            Notificaciones {unreadCount > 0 && `(${unreadCount})`}
          </TabsTrigger>
        </TabsList>

        {/* Tab: Productores */}
        <TabsContent value="productores" className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Buscar productores por nombre, ubicación o productos..."
              className="pl-10"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {producers.map((producer) => (
              <Card key={producer.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={producer.image}
                    alt={producer.name}
                    className="w-full h-full object-cover"
                  />
                  {producer.verified && (
                    <Badge className="absolute top-3 right-3 bg-green-100 text-green-800">
                      Verificado
                    </Badge>
                  )}
                  <Badge className="absolute top-3 left-3 bg-blue-100 text-blue-800">
                    {planDetails[producer.plan].name}
                  </Badge>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl mb-1">{producer.name}</h3>
                      <p className="text-sm text-gray-600">{producer.owner}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span>{producer.rating}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{producer.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Leaf className="w-4 h-4" />
                      <span>Área: {producer.area}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Award className="w-4 h-4" />
                      <span>{producer.certification}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-2">Productos:</p>
                    <div className="flex flex-wrap gap-2">
                      {producer.products.map((product, idx) => (
                        <Badge key={idx} variant="secondary">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 pt-4 border-t border-gray-200">
                    <div className="text-center">
                      <p className="text-xl text-[#2d8659]">{producer.activeOrders}</p>
                      <p className="text-xs text-gray-600">Órdenes Activas</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xl text-[#2d8659]">{producer.totalSales}</p>
                      <p className="text-xs text-gray-600">Ventas Totales</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button className="bg-[#2d8659] hover:bg-[#246b47] flex-1">
                      Ver Productos
                    </Button>
                    <Button variant="outline">
                      Contactar
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Tab: Mi Cuenta */}
        <TabsContent value="cuenta" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Perfil del Productor */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl">Perfil del Productor</h3>
                  <p className="text-sm text-gray-600">Información personal y de cuenta</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>Tipo de Productor</Label>
                  <Badge className="ml-2">Mediano</Badge>
                </div>
                <div>
                  <Label>Plan Actual</Label>
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      <p>{planDetails.tecnificado.name}</p>
                      <p className="text-sm text-gray-600">{planDetails.tecnificado.price}</p>
                    </div>
                    <Dialog open={showPlanModal} onOpenChange={setShowPlanModal}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          Cambiar Plan
                        </Button>
                      </DialogTrigger>
                    </Dialog>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  <Edit className="w-4 h-4 mr-2" />
                  Editar Perfil
                </Button>

                <Button variant="outline" className="w-full text-blue-600 border-blue-600 hover:bg-blue-50">
                  Recuperar Usuario/Clave
                </Button>

                <Button variant="outline" className="w-full text-red-600 border-red-600 hover:bg-red-50">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Eliminar Cuenta
                </Button>
              </div>
            </Card>

            {/* Datos de la Finca */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Tractor className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl">Datos de la Finca</h3>
                  <p className="text-sm text-gray-600">Información de su propiedad</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Nombre:</span>
                  <span>Finca La Esperanza</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Extensión:</span>
                  <span>15 Hectáreas</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Ubicación:</span>
                  <span>Cundinamarca</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tipo de terreno:</span>
                  <span>Semiplano</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fácil acceso:</span>
                  <Badge>Sí</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Empleados promedio:</span>
                  <span>12 por cosecha</span>
                </div>
              </div>

              <Dialog open={showFarmModal} onOpenChange={setShowFarmModal}>
                <DialogTrigger asChild>
                  <Button className="w-full bg-[#2d8659] hover:bg-[#246b47]">
                    <Edit className="w-4 h-4 mr-2" />
                    Actualizar Datos de Finca
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Datos de la Finca</DialogTitle>
                    <DialogDescription>Información de su propiedad agrícola</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div>
                      <Label htmlFor="nombre-finca">Nombre de la Finca</Label>
                      <Input id="nombre-finca" placeholder="Finca La Esperanza" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="extension">Extensión</Label>
                        <Input id="extension" type="number" placeholder="15" />
                      </div>
                      <div>
                        <Label htmlFor="unidad">Unidad</Label>
                        <Select>
                          <SelectTrigger id="unidad">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hectareas">Hectáreas</SelectItem>
                            <SelectItem value="metros">Metros Cuadrados</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="vereda">Vereda</Label>
                        <Input id="vereda" placeholder="El Carmen" />
                      </div>
                      <div>
                        <Label htmlFor="municipio-finca">Municipio</Label>
                        <Input id="municipio-finca" placeholder="Mosquera" />
                      </div>
                      <div>
                        <Label htmlFor="departamento-finca">Departamento</Label>
                        <Input id="departamento-finca" placeholder="Cundinamarca" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="tipo-terreno">Tipo de Terreno</Label>
                        <Select>
                          <SelectTrigger id="tipo-terreno">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pendiente">Pendiente</SelectItem>
                            <SelectItem value="semiplano">Semiplano</SelectItem>
                            <SelectItem value="plano">Plano</SelectItem>
                            <SelectItem value="mixto">Mixto</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="empleados">Promedio de Empleados por Cosecha</Label>
                        <Input id="empleados" type="number" placeholder="12" />
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch id="facil-acceso" />
                      <Label htmlFor="facil-acceso">Finca de fácil acceso</Label>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                      <Button variant="outline" onClick={() => setShowFarmModal(false)}>
                        Cancelar
                      </Button>
                      <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                        Guardar Datos
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </Card>

            {/* Videos Demostrativos */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Video className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl">Videos Demostrativos</h3>
                  <p className="text-sm text-gray-600">Muestra tu finca a los compradores</p>
                </div>
              </div>

              {selectedPlan === 'basica' ? (
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Esta funcionalidad está disponible desde el plan Productor Tecnificado.
                    <Button 
                      variant="link" 
                      className="text-[#2d8659] p-0 h-auto ml-1"
                      onClick={() => setShowPlanModal(true)}
                    >
                      Actualizar plan
                    </Button>
                  </AlertDescription>
                </Alert>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                      <Video className="w-8 h-8 text-gray-400" />
                    </div>
                    <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                      <Video className="w-8 h-8 text-gray-400" />
                    </div>
                  </div>
                  <Dialog open={showVideoModal} onOpenChange={setShowVideoModal}>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-[#2d8659] hover:bg-[#246b47]">
                        <Upload className="w-4 h-4 mr-2" />
                        Subir Video
                      </Button>
                    </DialogTrigger>
                  </Dialog>
                  <p className="text-xs text-gray-500 text-center">
                    Máximo 3 videos de 60 segundos cada uno
                  </p>
                </div>
              )}
            </Card>

            {/* Configuración */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Settings className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-xl">Configuración</h3>
                  <p className="text-sm text-gray-600">Preferencias de notificaciones</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="notif-solicitudes">Solicitudes de productos</Label>
                  <Switch id="notif-solicitudes" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="notif-alertas">Alertas de cosecha</Label>
                  <Switch id="notif-alertas" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="notif-precios">Variación de precios</Label>
                  <Switch id="notif-precios" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="notif-colaboradores">Colaboradores disponibles</Label>
                  <Switch id="notif-colaboradores" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="notif-sobre">Alertas de sobreproducción</Label>
                  <Switch id="notif-sobre" defaultChecked />
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Tab: Productos */}
        <TabsContent value="productos" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl">Gestión de Productos</h2>
            <Dialog open={showProductModal} onOpenChange={setShowProductModal}>
              <DialogTrigger asChild>
                <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                  <Plus className="w-4 h-4 mr-2" />
                  Registrar Producto
                </Button>
              </DialogTrigger>
            </Dialog>
          </div>

          {/* Cultivos Regionales */}
          {selectedPlan !== 'basica' && (
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="w-6 h-6 text-[#2d8659]" />
                <div>
                  <h3 className="text-xl">Cultivos Registrados en la Región</h3>
                  <p className="text-sm text-gray-600">Demanda y precios actuales</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3">Producto</th>
                      <th className="text-center py-3">Demanda</th>
                      <th className="text-center py-3">Productores</th>
                      <th className="text-right py-3">Precio Prom.</th>
                      <th className="text-center py-3">Tendencia</th>
                    </tr>
                  </thead>
                  <tbody>
                    {regionalCrops.map((crop, idx) => (
                      <tr key={idx} className="border-b hover:bg-gray-50">
                        <td className="py-3">{crop.name}</td>
                        <td className="text-center">
                          <Badge 
                            className={
                              crop.demand === 'Alta' ? 'bg-green-100 text-green-800' :
                              crop.demand === 'Media' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }
                          >
                            {crop.demand}
                          </Badge>
                        </td>
                        <td className="text-center">{crop.producers}</td>
                        <td className="text-right">${crop.avgPrice.toLocaleString()}/kg</td>
                        <td className="text-center">
                          {crop.trend === 'up' && <TrendingUp className="w-5 h-5 text-green-600 inline" />}
                          {crop.trend === 'down' && <TrendingDown className="w-5 h-5 text-red-600 inline" />}
                          {crop.trend === 'stable' && <Activity className="w-5 h-5 text-gray-600 inline" />}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {/* Lista de Productos Registrados */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <Package className="w-10 h-10 text-green-600" />
                <div>
                  <h4>Tomate</h4>
                  <p className="text-sm text-gray-600">Chonto</p>
                  <Badge className="mt-1 bg-green-100 text-green-800">Activo</Badge>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <Package className="w-10 h-10 text-yellow-600" />
                <div>
                  <h4>Papa</h4>
                  <p className="text-sm text-gray-600">Criolla</p>
                  <Badge className="mt-1 bg-yellow-100 text-yellow-800">En cultivo</Badge>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <Package className="w-10 h-10 text-orange-600" />
                <div>
                  <h4>Zanahoria</h4>
                  <p className="text-sm text-gray-600">Chantenay</p>
                  <Badge className="mt-1 bg-blue-100 text-blue-800">Planeado</Badge>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Tab: Cosechas */}
        <TabsContent value="cosechas" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl">Gestión de Cosechas</h2>
            <div className="flex gap-2">
              <Dialog open={showCropModal} onOpenChange={setShowCropModal}>
                <DialogTrigger asChild>
                  <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                    <Plus className="w-4 h-4 mr-2" />
                    Iniciar Cultivo
                  </Button>
                </DialogTrigger>
              </Dialog>
              <Dialog open={showOfferModal} onOpenChange={setShowOfferModal}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Nueva Oferta
                  </Button>
                </DialogTrigger>
              </Dialog>
              <Dialog open={showLossModal} onOpenChange={setShowLossModal}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="text-red-600 border-red-600">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Reportar Pérdidas
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>
          </div>

          {/* Cosechas Activas */}
          <div className="space-y-4">
            {mockCrops.map((crop) => (
              <Card key={crop.id} className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="md:col-span-2">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl mb-1">{crop.name} - {crop.variety}</h3>
                        <Badge className={
                          crop.status === 'activo' ? 'bg-green-100 text-green-800' :
                          crop.status === 'cosecha' ? 'bg-orange-100 text-orange-800' :
                          'bg-gray-100 text-gray-800'
                        }>
                          {crop.status === 'activo' ? 'En Cultivo' :
                           crop.status === 'cosecha' ? 'En Cosecha' :
                           'Finalizado'}
                        </Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-sm text-gray-600">Fecha de siembra</p>
                        <p>{crop.startDate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Fecha estimada cosecha</p>
                        <p>{crop.harvestDate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Cantidad de plantas</p>
                        <p>{crop.quantity.toLocaleString()} unidades</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Frecuencia de cosecha</p>
                        <p className="capitalize">{crop.frequency}</p>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2 grid grid-cols-2 gap-4">
                    <Card className="p-4 bg-green-50">
                      <p className="text-sm text-gray-600 mb-1">Producción estimada</p>
                      <p className="text-2xl text-green-600">
                        {(crop.quantity * crop.avgProduction / 1000).toLocaleString()} kg
                      </p>
                    </Card>
                    <Card className="p-4 bg-blue-50">
                      <p className="text-sm text-gray-600 mb-1">Stock actual</p>
                      <p className="text-2xl text-blue-600">{crop.currentStock} kg</p>
                    </Card>
                    <Card className="p-4 bg-orange-50">
                      <p className="text-sm text-gray-600 mb-1">Promedio por planta</p>
                      <p className="text-2xl text-orange-600">{crop.avgProduction} kg</p>
                    </Card>
                    <Card className="p-4 bg-purple-50">
                      <p className="text-sm text-gray-600 mb-1">Etapa</p>
                      <p className="text-lg text-purple-600 capitalize">
                        {crop.stage === 'siembra' ? 'Siembra' :
                         crop.stage === 'dias-sembrado' ? 'Crecimiento' :
                         'Cosecha'}
                      </p>
                    </Card>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Crear Oferta
                  </Button>
                  <Button variant="outline">
                    <CalendarClock className="w-4 h-4 mr-2" />
                    Programar Cosecha
                  </Button>
                  {crop.status === 'cosecha' && (
                    <Button variant="outline" className="text-green-600 border-green-600">
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Finalizar Cosecha
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Tab: Notificaciones */}
        <TabsContent value="notificaciones" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl">Centro de Notificaciones</h2>
            <Button variant="outline" onClick={() => {
              setNotifications(prev => prev.map(n => ({ ...n, read: true })));
            }}>
              Marcar todas como leídas
            </Button>
          </div>

          <div className="space-y-3">
            {notifications.map((notif) => (
              <Card 
                key={notif.id} 
                className={`p-4 ${!notif.read ? 'bg-blue-50 border-blue-200' : ''} ${notif.urgent ? 'border-l-4 border-l-red-500' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      notif.type === 'solicitud' ? 'bg-green-100' :
                      notif.type === 'alerta' ? 'bg-orange-100' :
                      notif.type === 'sobreproduccion' ? 'bg-red-100' :
                      notif.type === 'precio' ? 'bg-blue-100' :
                      'bg-gray-100'
                    }`}>
                      {notif.type === 'solicitud' && <ShoppingCart className="w-5 h-5 text-green-600" />}
                      {notif.type === 'alerta' && <CalendarClock className="w-5 h-5 text-orange-600" />}
                      {notif.type === 'sobreproduccion' && <AlertTriangle className="w-5 h-5 text-red-600" />}
                      {notif.type === 'precio' && <TrendingUp className="w-5 h-5 text-blue-600" />}
                      {notif.type === 'colaborador' && <Users className="w-5 h-5 text-purple-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4>{notif.title}</h4>
                        {notif.urgent && <Badge className="bg-red-100 text-red-800">Urgente</Badge>}
                        {!notif.read && <Badge className="bg-blue-100 text-blue-800">Nueva</Badge>}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{notif.message}</p>
                      <p className="text-xs text-gray-500">{notif.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {!notif.read && (
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => markAsRead(notif.id)}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </Button>
                    )}
                    <Button size="sm" variant="ghost">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Modal: Cambiar Plan */}
      <Dialog open={showPlanModal} onOpenChange={setShowPlanModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Cambiar Plan de Suscripción</DialogTitle>
            <DialogDescription>Seleccione el plan que mejor se adapte a sus necesidades</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {Object.entries(planDetails).map(([key, plan]) => (
              <Card 
                key={key}
                className={`p-4 cursor-pointer transition-all ${
                  selectedPlan === key ? 'border-2 border-green-600 bg-green-50' : 'hover:border-gray-400'
                }`}
                onClick={() => setSelectedPlan(key as PlanType)}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-lg">{plan.name}</h4>
                    <p className="text-2xl text-[#2d8659] mt-1">{plan.price}</p>
                  </div>
                  {selectedPlan === key && (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-3">{plan.description}</p>
                <div className="space-y-1">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowPlanModal(false)}>
                Cancelar
              </Button>
              <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                Confirmar Cambio
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal: Datos de la Finca */}
      <Dialog open={showFarmModal} onOpenChange={setShowFarmModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Datos de la Finca</DialogTitle>
            <DialogDescription>Información de su propiedad agrícola</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="nombre-finca">Nombre de la Finca</Label>
              <Input id="nombre-finca" placeholder="Finca La Esperanza" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="extension">Extensión</Label>
                <Input id="extension" type="number" placeholder="15" />
              </div>
              <div>
                <Label htmlFor="unidad">Unidad</Label>
                <Select>
                  <SelectTrigger id="unidad">
                    <SelectValue placeholder="Seleccionar" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hectareas">Hectáreas</SelectItem>
                    <SelectItem value="metros">Metros Cuadrados</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="vereda">Vereda</Label>
                <Input id="vereda" placeholder="El Carmen" />
              </div>
              <div>
                <Label htmlFor="municipio-finca">Municipio</Label>
                <Input id="municipio-finca" placeholder="Mosquera" />
              </div>
              <div>
                <Label htmlFor="departamento-finca">Departamento</Label>
                <Input id="departamento-finca" placeholder="Cundinamarca" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="tipo-terreno">Tipo de Terreno</Label>
                <Select>
                  <SelectTrigger id="tipo-terreno">
                    <SelectValue placeholder="Seleccionar" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pendiente">Pendiente</SelectItem>
                    <SelectItem value="semiplano">Semiplano</SelectItem>
                    <SelectItem value="plano">Plano</SelectItem>
                    <SelectItem value="mixto">Mixto</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="empleados">Promedio de Empleados por Cosecha</Label>
                <Input id="empleados" type="number" placeholder="12" />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="facil-acceso" />
              <Label htmlFor="facil-acceso">Finca de fácil acceso</Label>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowFarmModal(false)}>
                Cancelar
              </Button>
              <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                Guardar Datos
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal: Registrar Producto */}
      <Dialog open={showProductModal} onOpenChange={setShowProductModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar Producto Agrícola</DialogTitle>
            <DialogDescription>Producto que sembrará o producirá</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="tipo-cultivo">Tipo</Label>
              <Select>
                <SelectTrigger id="tipo-cultivo">
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cultivo">Cultivo Agrícola</SelectItem>
                  <SelectItem value="pecuario">Producción Pecuaria</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="nombre-producto">Nombre del Producto</Label>
              <Input id="nombre-producto" placeholder="Tomate" />
            </div>
            <div>
              <Label htmlFor="variedad">Variedad</Label>
              <Input id="variedad" placeholder="Chonto" />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowProductModal(false)}>
                Cancelar
              </Button>
              <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                Registrar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal: Iniciar Cultivo */}
      <Dialog open={showCropModal} onOpenChange={setShowCropModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Iniciar Nueva Producción</DialogTitle>
            <DialogDescription>Detalles del cultivo o producción</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="producto-select">Producto</Label>
              <Select>
                <SelectTrigger id="producto-select">
                  <SelectValue placeholder="Seleccionar producto registrado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tomate">Tomate - Chonto</SelectItem>
                  <SelectItem value="papa">Papa - Criolla</SelectItem>
                  <SelectItem value="zanahoria">Zanahoria - Chantenay</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="etapa">Etapa</Label>
              <Select>
                <SelectTrigger id="etapa">
                  <SelectValue placeholder="Seleccionar etapa" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="siembra">Iniciando siembra</SelectItem>
                  <SelectItem value="dias-sembrado">Ya tiene días de sembrado</SelectItem>
                  <SelectItem value="cosecha">Está en temporada de cosecha</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="cantidad">Cantidad de Plantas/Animales</Label>
                <Input id="cantidad" type="number" placeholder="5000" />
              </div>
              <div>
                <Label htmlFor="promedio-prod">Producción Prom. por Unidad (kg)</Label>
                <Input id="promedio-prod" type="number" placeholder="25" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fecha-inicio">Fecha de Inicio</Label>
                <Input id="fecha-inicio" type="date" />
              </div>
              <div>
                <Label htmlFor="duracion">Duración de Cosecha (días)</Label>
                <Input id="duracion" type="number" placeholder="30" />
              </div>
            </div>

            <div>
              <Label htmlFor="frecuencia">Frecuencia de Cosecha</Label>
              <Select>
                <SelectTrigger id="frecuencia">
                  <SelectValue placeholder="Seleccionar frecuencia" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="diaria">Diaria</SelectItem>
                  <SelectItem value="semanal">Semanal</SelectItem>
                  <SelectItem value="mensual">Mensual</SelectItem>
                  <SelectItem value="anual">Anual</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Alert>
              <AlertDescription>
                Producción estimada: <strong>125,000 kg</strong> durante el periodo de cosecha
              </AlertDescription>
            </Alert>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowCropModal(false)}>
                Cancelar
              </Button>
              <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                Iniciar Cultivo
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal: Nueva Oferta */}
      <Dialog open={showOfferModal} onOpenChange={setShowOfferModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Oferta de Producto</DialogTitle>
            <DialogDescription>Ofrezca su producción al mercado</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="cultivo-oferta">Cultivo</Label>
              <Select>
                <SelectTrigger id="cultivo-oferta">
                  <SelectValue placeholder="Seleccionar cultivo activo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tomate-1">Tomate - Chonto (1250 kg disponibles)</SelectItem>
                  <SelectItem value="papa-1">Papa - Criolla (En cultivo)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="cantidad-oferta">Cantidad (kg)</Label>
                <Input id="cantidad-oferta" type="number" placeholder="500" />
              </div>
              <div>
                <Label htmlFor="precio-oferta">Precio por kg</Label>
                <Input id="precio-oferta" type="number" placeholder="3200" />
              </div>
            </div>

            <div>
              <Label htmlFor="lote">Número de Lote</Label>
              <Input id="lote" placeholder="LOTE-2024-11-001" />
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="oferta-especial" />
              <Label htmlFor="oferta-especial">Oferta especial por sobreproducción</Label>
            </div>

            <div>
              <Label htmlFor="descuento">Descuento por volumen (%)</Label>
              <Input id="descuento" type="number" placeholder="10" />
            </div>

            <div>
              <Label htmlFor="notas">Notas adicionales</Label>
              <Textarea id="notas" placeholder="Producto fresco, cosechado hoy..." />
            </div>

            <Alert>
              <AlertDescription>
                Tendrá 24 horas para modificar esta oferta después de publicarla
              </AlertDescription>
            </Alert>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowOfferModal(false)}>
                Cancelar
              </Button>
              <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                Publicar Oferta
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal: Reportar Pérdidas */}
      <Dialog open={showLossModal} onOpenChange={setShowLossModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reportar Pérdidas</DialogTitle>
            <DialogDescription>Registre pérdidas en su producción</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="cultivo-perdida">Cultivo Afectado</Label>
              <Select>
                <SelectTrigger id="cultivo-perdida">
                  <SelectValue placeholder="Seleccionar cultivo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tomate-1">Tomate - Chonto</SelectItem>
                  <SelectItem value="papa-1">Papa - Criolla</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="cantidad-perdida">Cantidad Perdida (kg)</Label>
              <Input id="cantidad-perdida" type="number" placeholder="150" />
            </div>

            <div>
              <Label htmlFor="causa">Causa de la Pérdida</Label>
              <Select>
                <SelectTrigger id="causa">
                  <SelectValue placeholder="Seleccionar causa" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="plagas">Plagas</SelectItem>
                  <SelectItem value="averias">Averías / Daño en transporte</SelectItem>
                  <SelectItem value="robos">Robos</SelectItem>
                  <SelectItem value="clima">Condiciones climáticas</SelectItem>
                  <SelectItem value="otro">Otro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="fecha-perdida">Fecha</Label>
              <Input id="fecha-perdida" type="date" />
            </div>

            <div>
              <Label htmlFor="descripcion-perdida">Descripción</Label>
              <Textarea id="descripcion-perdida" placeholder="Describa lo sucedido..." />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setShowLossModal(false)}>
                Cancelar
              </Button>
              <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                Registrar Pérdida
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal: Cambiar Plan */}
      <Dialog open={showPlanModal} onOpenChange={setShowPlanModal}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Cambiar Tipo de Cuenta</DialogTitle>
            <DialogDescription>Seleccione el plan que mejor se adapte a sus necesidades</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-4 py-4">
            {Object.entries(planDetails).map(([key, plan]) => (
              <Card 
                key={key}
                className={`p-6 cursor-pointer transition-all ${
                  selectedPlan === key ? 'border-[#2d8659] border-2 bg-green-50' : 'hover:border-gray-400'
                }`}
                onClick={() => setSelectedPlan(key as PlanType)}
              >
                <div className="text-center mb-4">
                  <h3 className="text-xl mb-2">{plan.name}</h3>
                  <p className="text-2xl text-[#2d8659] mb-2">{plan.price}</p>
                  <p className="text-sm text-gray-600">{plan.description}</p>
                </div>
                <div className="space-y-2">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowPlanModal(false)}>
              Cancelar
            </Button>
            <Button className="bg-[#2d8659] hover:bg-[#246b47]">
              Cambiar a {planDetails[selectedPlan].name}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal: Subir Video */}
      <Dialog open={showVideoModal} onOpenChange={setShowVideoModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Subir Video Demostrativo</DialogTitle>
            <DialogDescription>Muestra tu finca a potenciales compradores</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-sm text-gray-600 mb-2">
                Arrastra y suelta tu video aquí o haz clic para seleccionar
              </p>
              <p className="text-xs text-gray-500">
                Máximo 60 segundos, formato MP4, máximo 100 MB
              </p>
              <Button variant="outline" className="mt-4">
                Seleccionar Video
              </Button>
            </div>

            <div>
              <Label htmlFor="titulo-video">Título del Video</Label>
              <Input id="titulo-video" placeholder="Tour por mi finca de tomates" />
            </div>

            <div>
              <Label htmlFor="descripcion-video">Descripción</Label>
              <Textarea 
                id="descripcion-video" 
                placeholder="Describe qué se puede ver en el video..."
              />
            </div>

            <Alert>
              <AlertDescription>
                Videos de alta calidad pueden aumentar hasta un 40% las posibilidades de venta
              </AlertDescription>
            </Alert>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowVideoModal(false)}>
                Cancelar
              </Button>
              <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                <Upload className="w-4 h-4 mr-2" />
                Subir Video
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

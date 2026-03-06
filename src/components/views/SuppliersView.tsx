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
  Search, Plus, Package, TrendingUp, Award, Star, MapPin, Mail, Phone, Eye,
  BarChart3, Users, Calendar, MessageCircle, Upload, ExternalLink, User,
  Sparkles, TrendingDown, DollarSign, Bell, Filter, Download
} from 'lucide-react';

interface Supplier {
  id: number;
  name: string;
  category: string;
  description: string;
  location: string;
  email: string;
  phone: string;
  products: string[];
  rating: number;
  totalAds: number;
  activeAds: number;
  verified: boolean;
  image: string;
  views: number;
  clicks: number;
  plan: 'gratuito' | 'basico' | 'premium';
}

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  unit: string;
  stock: string;
  image: string;
  views: number;
  clicks: number;
}

interface RegionalDemand {
  region: string;
  product: string;
  demand: string;
  producers: number;
}

const suppliers: Supplier[] = [
  {
    id: 1,
    name: 'Agroinsumos del Valle',
    category: 'Fertilizantes y Agroquímicos',
    description: 'Distribuidor líder en fertilizantes orgánicos y químicos certificados',
    location: 'Cali, Valle del Cauca',
    email: 'contacto@agroinsumosvalle.com',
    phone: '+57 602 234 5678',
    products: ['Fertilizantes', 'Fungicidas', 'Herbicidas', 'Insecticidas'],
    rating: 4.7,
    totalAds: 45,
    activeAds: 12,
    verified: true,
    image: 'https://images.unsplash.com/photo-1613062500018-7b2515c9c40b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBzdXBwbGllc3xlbnwxfHx8fDE3NjEyNDY1NjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    views: 1245,
    clicks: 342,
    plan: 'premium'
  },
  {
    id: 2,
    name: 'Semillas Premium Colombia',
    category: 'Semillas Certificadas',
    description: 'Semillas de alta calidad con certificación internacional',
    location: 'Medellín, Antioquia',
    email: 'ventas@semillaspremium.com',
    phone: '+57 604 345 6789',
    products: ['Semillas Hortalizas', 'Semillas Granos', 'Semillas Forrajes'],
    rating: 4.9,
    totalAds: 38,
    activeAds: 15,
    verified: true,
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3RhdG8lMjBmaWVsZHxlbnwxfHx8fDE3NjExNDg5MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    views: 2156,
    clicks: 589,
    plan: 'premium'
  },
  {
    id: 3,
    name: 'Maquinaria Agrícola S.A.',
    category: 'Equipos y Maquinaria',
    description: 'Venta y alquiler de maquinaria agrícola de última generación',
    location: 'Bogotá, Cundinamarca',
    email: 'info@maquinariagricola.com',
    phone: '+57 601 456 7890',
    products: ['Tractores', 'Cosechadoras', 'Sistemas de Riego', 'Herramientas'],
    rating: 4.6,
    totalAds: 28,
    activeAds: 9,
    verified: true,
    image: 'https://images.unsplash.com/photo-1592348665283-ab41f858f1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVhdCUyMGZhcm18ZW58MXx8fHwxNzYxMDY4ODQxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    views: 987,
    clicks: 234,
    plan: 'basico'
  },
  {
    id: 4,
    name: 'TecnoAgro Sistemas',
    category: 'Tecnología Agrícola',
    description: 'Soluciones tecnológicas para agricultura de precisión',
    location: 'Pereira, Risaralda',
    email: 'contacto@tecnoagro.com',
    phone: '+57 606 567 8901',
    products: ['Drones', 'Sensores', 'Software', 'Monitoreo'],
    rating: 4.8,
    totalAds: 22,
    activeAds: 8,
    verified: true,
    image: 'https://images.unsplash.com/photo-1661264047307-4d692250a7ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBncmVlbmhvdXNlfGVufDF8fHx8MTc2MTE0ODczMnww&ixlib=rb-4.1.0&q=80&w=1080',
    views: 1543,
    clicks: 412,
    plan: 'premium'
  }
];

const regionalDemands: RegionalDemand[] = [
  { region: 'Cundinamarca', product: 'Papa', demand: 'Alta', producers: 234 },
  { region: 'Antioquia', product: 'Café', demand: 'Muy Alta', producers: 456 },
  { region: 'Valle del Cauca', product: 'Caña de Azúcar', demand: 'Media', producers: 189 },
  { region: 'Tolima', product: 'Arroz', demand: 'Alta', producers: 312 },
  { region: 'Caldas', product: 'Plátano', demand: 'Media', producers: 156 },
];

export function SuppliersView() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isRecoverOpen, setIsRecoverOpen] = useState(false);
  const [isCreateAdOpen, setIsCreateAdOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl mb-2">Proveedores de Agroinsumos</h1>
          <p className="text-gray-600">
            Proveedores certificados que ofrecen productos para tecnificación responsable del campo
          </p>
        </div>
        <div className="flex gap-3">
          <Dialog open={isRecoverOpen} onOpenChange={setIsRecoverOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <User className="w-4 h-4 mr-2" />
                Recuperar Clave
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Recuperar Clave/Usuario</DialogTitle>
                <DialogDescription>
                  Ingresa tu correo electrónico para recuperar tu acceso
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Correo Electrónico</Label>
                  <Input type="email" placeholder="tu@email.com" />
                </div>
                <Button className="w-full bg-[#2d8659] hover:bg-[#246b47]">
                  Enviar Instrucciones
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isRegisterOpen} onOpenChange={setIsRegisterOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Registrar Proveedor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Proveedor</DialogTitle>
                <DialogDescription>
                  Completa la información para crear una cuenta de proveedor
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Nombre de la Empresa</Label>
                    <Input placeholder="Razón social" />
                  </div>
                  <div>
                    <Label>Categoría</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fertilizantes">Fertilizantes</SelectItem>
                        <SelectItem value="semillas">Semillas</SelectItem>
                        <SelectItem value="maquinaria">Maquinaria</SelectItem>
                        <SelectItem value="tecnologia">Tecnología</SelectItem>
                        <SelectItem value="otros">Otros</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Descripción del Negocio</Label>
                  <Textarea placeholder="Describe los productos y servicios que ofreces" rows={3} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>NIT</Label>
                    <Input placeholder="Número de identificación tributaria" />
                  </div>
                  <div>
                    <Label>Representante Legal</Label>
                    <Input placeholder="Nombre completo" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Correo Electrónico</Label>
                    <Input type="email" placeholder="correo@empresa.com" />
                  </div>
                  <div>
                    <Label>Teléfono</Label>
                    <Input placeholder="+57 XXX XXX XXXX" />
                  </div>
                </div>

                <div>
                  <Label>Ubicación</Label>
                  <Input placeholder="Ciudad, Departamento" />
                </div>

                <Alert>
                  <Sparkles className="w-4 h-4" />
                  <AlertDescription>
                    Iniciamos con un <strong>plan gratuito temporal</strong> para que explores la plataforma.
                  </AlertDescription>
                </Alert>

                <Button className="w-full bg-[#2d8659] hover:bg-[#246b47]">
                  Crear Cuenta de Proveedor
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isCreateAdOpen} onOpenChange={setIsCreateAdOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                <Plus className="w-4 h-4 mr-2" />
                Publicar Anuncio
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Crear Nuevo Anuncio</DialogTitle>
                <DialogDescription>
                  Publica tus productos para que los productores los encuentren
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Nombre del Producto/Servicio</Label>
                  <Input placeholder="Ej: Fertilizante orgánico premium" />
                </div>

                <div>
                  <Label>Categoría</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fertilizantes">Fertilizantes</SelectItem>
                      <SelectItem value="semillas">Semillas</SelectItem>
                      <SelectItem value="herramientas">Herramientas</SelectItem>
                      <SelectItem value="equipos">Equipos</SelectItem>
                      <SelectItem value="servicios">Servicios</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Descripción Detallada</Label>
                  <Textarea placeholder="Describe las características, beneficios y usos del producto" rows={4} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Precio</Label>
                    <Input type="number" placeholder="Precio en COP" />
                  </div>
                  <div>
                    <Label>Unidad</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kg">Kilogramo</SelectItem>
                        <SelectItem value="lt">Litro</SelectItem>
                        <SelectItem value="unidad">Unidad</SelectItem>
                        <SelectItem value="bulto">Bulto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Stock Disponible</Label>
                  <Input placeholder="Cantidad disponible" />
                </div>

                <div>
                  <Label>Imagen del Producto</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#2d8659] transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Click para subir imagen</p>
                    <p className="text-xs text-gray-400">PNG, JPG hasta 5MB</p>
                  </div>
                </div>

                <Button className="w-full bg-[#2d8659] hover:bg-[#246b47]">
                  Publicar Anuncio
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Proveedores</TabsTrigger>
          <TabsTrigger value="my-ads">Mis Anuncios</TabsTrigger>
          <TabsTrigger value="analytics">Analíticas</TabsTrigger>
          <TabsTrigger value="regional">Demanda Regional</TabsTrigger>
          <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl">156</p>
                  <p className="text-sm text-gray-600">Proveedores Activos</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl">432</p>
                  <p className="text-sm text-gray-600">Anuncios Activos</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl">128</p>
                  <p className="text-sm text-gray-600">Certificados</p>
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
              placeholder="Buscar proveedores por nombre, categoría o productos..."
              className="pl-10"
            />
          </div>

          {/* Suppliers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {suppliers.map((supplier) => (
              <Card key={supplier.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={supplier.image}
                    alt={supplier.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 flex gap-2">
                    {supplier.verified && (
                      <Badge className="bg-green-100 text-green-800">
                        Verificado
                      </Badge>
                    )}
                    <Badge className="bg-purple-100 text-purple-800 capitalize">
                      {supplier.plan}
                    </Badge>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl mb-1">{supplier.name}</h3>
                      <Badge className="bg-blue-100 text-blue-800 mb-2">
                        {supplier.category}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span>{supplier.rating}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-4">{supplier.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{supplier.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail className="w-4 h-4" />
                      <span>{supplier.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{supplier.phone}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-2">Productos ofrecidos:</p>
                    <div className="flex flex-wrap gap-2">
                      {supplier.products.map((product, idx) => (
                        <Badge key={idx} variant="secondary">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 pt-4 border-t border-gray-200">
                    <div className="text-center">
                      <p className="text-xl text-[#2d8659]">{supplier.activeAds}</p>
                      <p className="text-xs text-gray-600">Anuncios Activos</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xl text-[#2d8659]">{supplier.totalAds}</p>
                      <p className="text-xs text-gray-600">Anuncios Totales</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button className="bg-[#2d8659] hover:bg-[#246b47] flex-1">
                      Ver Catálogo
                    </Button>
                    <Button variant="outline">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Contactar
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* My Ads Tab */}
        <TabsContent value="my-ads" className="space-y-6">
          <Card className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl">Mis Anuncios Publicados</h2>
              <Button className="bg-[#2d8659] hover:bg-[#246b47]" onClick={() => setIsCreateAdOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Crear Anuncio
              </Button>
            </div>
            <Alert>
              <Package className="w-4 h-4" />
              <AlertDescription>
                Aquí puedes gestionar todos tus anuncios, ver estadísticas y editar información.
              </AlertDescription>
            </Alert>
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No tienes anuncios publicados aún</p>
            </div>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Eye className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl">5,234</p>
                  <p className="text-sm text-gray-600">Visualizaciones Totales</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl">1,456</p>
                  <p className="text-sm text-gray-600">Clics en Anuncios</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl">28%</p>
                  <p className="text-sm text-gray-600">Tasa de Conversión</p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <h2 className="text-2xl mb-4">Panel de Visualizaciones por Anuncio</h2>
            <div className="space-y-4">
              {suppliers.slice(0, 4).map((supplier) => (
                <div key={supplier.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <img src={supplier.image} alt={supplier.name} className="w-16 h-16 object-cover rounded" />
                    <div>
                      <h3 className="font-medium">{supplier.name}</h3>
                      <p className="text-sm text-gray-600">{supplier.category}</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="text-center">
                      <p className="text-xl text-[#2d8659]">{supplier.views}</p>
                      <p className="text-xs text-gray-600">Visualizaciones</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xl text-blue-600">{supplier.clicks}</p>
                      <p className="text-xs text-gray-600">Clics</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Regional Demand Tab */}
        <TabsContent value="regional" className="space-y-6">
          <Alert>
            <TrendingUp className="w-4 h-4" />
            <AlertDescription>
              Aquí puedes ver qué productos se cultivan en cada región y cuál es la demanda actual de agroinsumos.
            </AlertDescription>
          </Alert>

          <Card className="p-6">
            <h2 className="text-2xl mb-4">Demanda por Región</h2>
            <div className="space-y-3">
              {regionalDemands.map((demand, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <h3 className="font-medium">{demand.region}</h3>
                      <p className="text-sm text-gray-600">Producto principal: {demand.product}</p>
                    </div>
                    <Badge className={
                      demand.demand === 'Muy Alta' ? 'bg-red-100 text-red-800' :
                      demand.demand === 'Alta' ? 'bg-orange-100 text-orange-800' :
                      'bg-blue-100 text-blue-800'
                    }>
                      Demanda: {demand.demand}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{demand.producers} productores activos en la región</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="p-6">
            <h2 className="text-2xl mb-4">Notificaciones</h2>
            <div className="text-center py-12">
              <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No tienes notificaciones nuevas</p>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
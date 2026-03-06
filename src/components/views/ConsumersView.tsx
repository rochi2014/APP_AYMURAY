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
  Search, Plus, ShoppingCart, Users, Package, MapPin, Mail, Phone, Star, Heart,
  MessageCircle, Video, Camera, Clock, CheckCircle, TruckIcon, AlertTriangle, 
  Eye, Leaf, Award, Filter, Download, Bell, User, Settings as SettingsIcon
} from 'lucide-react';

interface Consumer {
  id: number;
  name: string;
  type: 'Natural' | 'Jurídica';
  category: string;
  representative: string;
  location: string;
  email: string;
  phone: string;
  activeOrders: number;
  totalPurchases: number;
  status: string;
  verified: boolean;
  preferences: string[];
  rating: number;
}

interface Product {
  id: number;
  name: string;
  producer: string;
  type: 'Orgánico' | 'Tradicional';
  price: number;
  quantity: string;
  location: string;
  rating: number;
  image: string;
  certifications: string[];
}

interface Order {
  id: string;
  products: string[];
  producer: string;
  date: string;
  status: 'En Proceso' | 'En Camino' | 'Entregado' | 'Cancelado';
  total: number;
  estimatedDelivery: string;
}

const consumers: Consumer[] = [
  {
    id: 1,
    name: 'Supermercados La Canasta',
    type: 'Jurídica',
    category: 'Retail',
    representative: 'Laura Ramírez',
    location: 'Bogotá, Cundinamarca',
    email: 'compras@lacanasta.com',
    phone: '+57 601 234 5678',
    activeOrders: 25,
    totalPurchases: 145,
    status: 'Activo',
    verified: true,
    preferences: ['Orgánicos', 'Frutas', 'Verduras'],
    rating: 4.8
  },
  {
    id: 2,
    name: 'Distribuidora AgroMax',
    type: 'Jurídica',
    category: 'Distribuidor',
    representative: 'Pedro Sánchez',
    location: 'Medellín, Antioquia',
    email: 'pedidos@agromax.com',
    phone: '+57 604 345 6789',
    activeOrders: 18,
    totalPurchases: 89,
    status: 'Activo',
    verified: true,
    preferences: ['Granos', 'Café'],
    rating: 4.9
  },
  {
    id: 3,
    name: 'Restaurante El Buen Sabor',
    type: 'Jurídica',
    category: 'Restaurante',
    representative: 'Ana Morales',
    location: 'Cali, Valle del Cauca',
    email: 'chef@elbuensabor.com',
    phone: '+57 602 456 7890',
    activeOrders: 12,
    totalPurchases: 67,
    status: 'Activo',
    verified: true,
    preferences: ['Orgánicos', 'Hortalizas'],
    rating: 4.7
  },
  {
    id: 4,
    name: 'Jorge Martínez',
    type: 'Natural',
    category: 'Consumidor Final',
    representative: 'Jorge Martínez',
    location: 'Barranquilla, Atlántico',
    email: 'jorge.martinez@email.com',
    phone: '+57 605 567 8901',
    activeOrders: 3,
    totalPurchases: 12,
    status: 'Activo',
    verified: false,
    preferences: ['Frutas', 'Verduras'],
    rating: 4.5
  },
  {
    id: 5,
    name: 'Mercados Frescos del Valle',
    type: 'Jurídica',
    category: 'Mayorista',
    representative: 'Claudia Vargas',
    location: 'Palmira, Valle del Cauca',
    email: 'gerencia@mercadosfrescos.com',
    phone: '+57 602 678 9012',
    activeOrders: 30,
    totalPurchases: 234,
    status: 'Activo',
    verified: true,
    preferences: ['Todos'],
    rating: 4.9
  }
];

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Papa Criolla Orgánica',
    producer: 'Finca La Esperanza',
    type: 'Orgánico',
    price: 3500,
    quantity: '500 kg',
    location: 'Cundinamarca',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3RhdG8lMjBmaWVsZHxlbnwxfHx8fDE3NjExNDg5MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    certifications: ['Orgánico Certificado', 'BPA']
  },
  {
    id: 2,
    name: 'Café Premium',
    producer: 'Hacienda El Café',
    type: 'Tradicional',
    price: 12500,
    quantity: '100 kg',
    location: 'Caldas',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1652248920808-2246c8011c2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWR8ZW58MXx8fHwxNzYxMDY0ODkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    certifications: ['Fair Trade', 'Rainforest Alliance']
  },
  {
    id: 3,
    name: 'Tomate Cherry Orgánico',
    producer: 'Invernadero Verde',
    type: 'Orgánico',
    price: 4200,
    quantity: '300 kg',
    location: 'Antioquia',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1683008952458-dc02ac67f382?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHRvbWF0b2VzfGVufDF8fHx8MTc2MTEzNzU4MXww&ixlib=rb-4.1.0&q=80&w=1080',
    certifications: ['Orgánico Certificado']
  }
];

export function ConsumersView() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedConsumer, setSelectedConsumer] = useState<Consumer | null>(null);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isRecoverOpen, setIsRecoverOpen] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [isProductSearchOpen, setIsProductSearchOpen] = useState(false);
  const [cart, setCart] = useState<Product[]>([]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl mb-2">Consumidores</h1>
          <p className="text-gray-600">
            Personas naturales y jurídicas que reciben productos con calidad e inocuidad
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
              <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                <Plus className="w-4 h-4 mr-2" />
                Registrar Consumidor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Consumidor</DialogTitle>
                <DialogDescription>
                  Completa la información para crear una cuenta de consumidor
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Tipo de Persona</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="natural">Natural</SelectItem>
                        <SelectItem value="juridica">Jurídica</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Categoría</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="distribuidor">Distribuidor</SelectItem>
                        <SelectItem value="restaurante">Restaurante</SelectItem>
                        <SelectItem value="consumidor">Consumidor Final</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Nombre/Razón Social</Label>
                  <Input placeholder="Nombre completo o razón social" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Identificación/NIT</Label>
                    <Input placeholder="Número de documento" />
                  </div>
                  <div>
                    <Label>Representante Legal</Label>
                    <Input placeholder="Nombre del representante" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Correo Electrónico</Label>
                    <Input type="email" placeholder="correo@ejemplo.com" />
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

                <div>
                  <Label>Dirección de Entrega</Label>
                  <Textarea placeholder="Dirección completa para entregas" />
                </div>

                <Button className="w-full bg-[#2d8659] hover:bg-[#246b47]">
                  Crear Cuenta de Consumidor
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Consumidores</TabsTrigger>
          <TabsTrigger value="marketplace">Buscar Productos</TabsTrigger>
          <TabsTrigger value="cart">Mi Carrito</TabsTrigger>
          <TabsTrigger value="orders">Mis Pedidos</TabsTrigger>
          <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl">1,456</p>
                  <p className="text-sm text-gray-600">Consumidores Activos</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl">845</p>
                  <p className="text-sm text-gray-600">Órdenes en Proceso</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl">3,245</p>
                  <p className="text-sm text-gray-600">Entregas Realizadas</p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl">324</p>
                  <p className="text-sm text-gray-600">Empresas</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Buscar consumidores por nombre, ubicación o tipo..."
              className="pl-10"
            />
          </div>

          {/* Consumers List */}
          <div className="space-y-4">
            {consumers.map((consumer) => (
              <Card key={consumer.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl">{consumer.name}</h3>
                      <Badge variant="outline">{consumer.type}</Badge>
                      <Badge className="bg-blue-100 text-blue-800">
                        {consumer.category}
                      </Badge>
                      {consumer.verified && (
                        <Badge className="bg-green-100 text-green-800">
                          Verificado
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      Representante: {consumer.representative}
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{consumer.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span>{consumer.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{consumer.phone}</span>
                      </div>
                    </div>

                    <div className="mb-3">
                      <p className="text-xs text-gray-500 mb-2">Preferencias:</p>
                      <div className="flex flex-wrap gap-2">
                        {consumer.preferences.map((pref, idx) => (
                          <Badge key={idx} variant="secondary">
                            {pref}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-gray-50 rounded-lg p-3 text-center">
                        <p className="text-xl text-[#2d8659] mb-1">{consumer.activeOrders}</p>
                        <p className="text-xs text-gray-600">Órdenes Activas</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 text-center">
                        <p className="text-xl text-[#2d8659] mb-1">{consumer.totalPurchases}</p>
                        <p className="text-xs text-gray-600">Compras Totales</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <p className="text-xl text-[#2d8659]">{consumer.rating}</p>
                        </div>
                        <p className="text-xs text-gray-600">Calificación</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 ml-6">
                    <Button className="bg-[#2d8659] hover:bg-[#246b47]">
                      Ver Historial
                    </Button>
                    <Button variant="outline">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Contactar
                    </Button>
                    <Button variant="outline">
                      Ver Órdenes
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Marketplace Tab */}
        <TabsContent value="marketplace" className="space-y-6">
          <Alert>
            <Leaf className="w-4 h-4" />
            <AlertDescription>
              Encuentra productos directamente de los productores. Puedes filtrar por tipo (Orgánico/Tradicional), ubicación y ofertas especiales.
            </AlertDescription>
          </Alert>

          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Buscar productos por nombre, productor o ubicación..."
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-3 right-3 bg-green-100 text-green-800">
                    {product.type}
                  </Badge>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg">{product.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Por: {product.producer}</p>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <MapPin className="w-4 h-4" />
                    <span>{product.location}</span>
                  </div>

                  <div className="mb-3">
                    <p className="text-xs text-gray-500 mb-1">Certificaciones:</p>
                    <div className="flex flex-wrap gap-1">
                      {product.certifications.map((cert, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <p className="text-2xl text-[#2d8659]">
                        ${product.price.toLocaleString()}/kg
                      </p>
                      <p className="text-xs text-gray-600">{product.quantity} disponibles</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-[#2d8659] hover:bg-[#246b47]">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Agregar
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Conoce al Productor</DialogTitle>
                          <DialogDescription>
                            Información detallada del productor y su finca
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <img
                              src={product.image}
                              alt={product.producer}
                              className="w-full h-64 object-cover rounded-lg"
                            />
                            <div>
                              <h3 className="text-xl mb-2">{product.producer}</h3>
                              <p className="text-sm text-gray-600 mb-4">
                                Finca dedicada a la producción de productos de alta calidad con prácticas sostenibles.
                              </p>
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4 text-gray-400" />
                                  <span className="text-sm">{product.location}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Award className="w-4 h-4 text-gray-400" />
                                  <span className="text-sm">{product.certifications.join(', ')}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <h4 className="mb-2">Videos y Fotos de la Finca</h4>
                            <div className="grid grid-cols-3 gap-3">
                              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                                <Video className="w-8 h-8 text-gray-400" />
                              </div>
                              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                                <Camera className="w-8 h-8 text-gray-400" />
                              </div>
                              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                                <Camera className="w-8 h-8 text-gray-400" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Cart Tab */}
        <TabsContent value="cart" className="space-y-6">
          <Card className="p-6">
            <h2 className="text-2xl mb-4">Mi Carrito de Compras</h2>
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">Tu carrito está vacío</p>
                <Button 
                  className="bg-[#2d8659] hover:bg-[#246b47]"
                  onClick={() => setActiveTab('marketplace')}
                >
                  Explorar Productos
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Cart items would go here */}
                <div className="border-t pt-4">
                  <div className="flex justify-between text-xl mb-4">
                    <span>Total:</span>
                    <span className="text-[#2d8659]">$0</span>
                  </div>
                  <Button className="w-full bg-[#2d8659] hover:bg-[#246b47]">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Finalizar Compra
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders" className="space-y-6">
          <Card className="p-6">
            <h2 className="text-2xl mb-4">Mis Pedidos</h2>
            <div className="space-y-4">
              <Alert className="bg-blue-50 border-blue-200">
                <Clock className="w-4 h-4 text-blue-600" />
                <AlertDescription>
                  Aquí puedes ver el estado de todos tus pedidos, calificar productores y transportadores.
                </AlertDescription>
              </Alert>
              
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No tienes pedidos activos</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl">Notificaciones</h2>
              <Dialog open={isPreferencesOpen} onOpenChange={setIsPreferencesOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <SettingsIcon className="w-4 h-4 mr-2" />
                    Preferencias
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Preferencias de Productos</DialogTitle>
                    <DialogDescription>
                      Configura qué tipo de productos y ofertas quieres recibir
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label>Productos Orgánicos</Label>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Productos Tradicionales</Label>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Ofertas Especiales</Label>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Nuevos Productores</Label>
                      <Switch />
                    </div>
                    <Button className="w-full bg-[#2d8659] hover:bg-[#246b47]">
                      Guardar Preferencias
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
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
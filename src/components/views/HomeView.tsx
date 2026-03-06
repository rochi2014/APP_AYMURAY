import { Card } from '../ui/card';
import { Plus, Leaf, Wheat, Droplets } from 'lucide-react';

const mockNews = [
  {
    id: 1,
    title: 'Tendencias de precios del café',
    image: 'https://images.unsplash.com/photo-1683008952458-dc02ac67f382?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHRvbWF0b2VzfGVufDF8fHx8MTc2MTEzNzU4MXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Tendencias de precios café',
    image: 'https://images.unsplash.com/photo-1652248920808-2246c8011c2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWR8ZW58MXx8fHwxNzYxMDY0ODkwfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    title: 'Reporte de clima para la semana',
    image: 'https://images.unsplash.com/photo-1661264047307-4d692250a7ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBncmVlbmhvdXNlfGVufDF8fHx8MTc2MTE0ODczMnww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function HomeView() {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Producción en Curso */}
        <Card className="p-6">
          <h2 className="text-xl mb-6">Producción en Curso</h2>
          <div className="flex justify-around items-center mb-4">
            {/* Papa */}
            <div className="flex flex-col items-center">
              <div className="relative w-24 h-24">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#2d8659"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 40 * 0.7} ${2 * Math.PI * 40}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Leaf className="w-8 h-8 text-[#2d8659]" />
                </div>
              </div>
              <p className="text-sm mt-2">Papa</p>
              <p className="text-xs text-gray-500">70% Crecimiento</p>
            </div>

            {/* Trigo */}
            <div className="flex flex-col items-center">
              <div className="relative w-24 h-24">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#f4a460"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 40 * 0.45} ${2 * Math.PI * 40}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Wheat className="w-8 h-8 text-[#f4a460]" />
                </div>
              </div>
              <p className="text-sm mt-2">15 Días</p>
              <p className="text-xs text-gray-500">Días para Cosecha</p>
            </div>

            {/* Tomate */}
            <div className="flex flex-col items-center">
              <div className="relative w-24 h-24">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#3b82f6"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 40 * 0.3} ${2 * Math.PI * 40}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Droplets className="w-8 h-8 text-[#3b82f6]" />
                </div>
              </div>
              <p className="text-sm mt-2">Tomate</p>
              <p className="text-xs text-gray-500">En Riego</p>
            </div>
          </div>
          <a href="#" className="text-[#2d8659] text-sm hover:underline">
            Ver todos mis cultivos
          </a>
        </Card>

        {/* Ventas y Pedidos */}
        <Card className="p-6">
          <h2 className="text-xl mb-6">Ventas y Pedidos</h2>
          <div className="flex justify-around items-center">
            <div className="text-center">
              <p className="text-3xl text-[#f4a460] mb-1">$XXXXX</p>
              <p className="text-sm text-gray-600">Ingreso Mensual</p>
            </div>
            <div className="w-px h-16 bg-gray-200"></div>
            <div className="text-center">
              <p className="text-3xl text-[#f4a460] mb-1">5</p>
              <p className="text-sm text-gray-600">Pedidos Pendientes</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Próximas Acciones */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Próximas Acciones</h2>
          <ol className="space-y-3 text-sm text-gray-700">
            <li>1. Inspeccionar riego en lote #3</li>
            <li>2. Responder 3 ofertas de compra</li>
            <li>3. Pago a proveedor de insumos (23/Oct)</li>
          </ol>
        </Card>

        {/* Noticias y Actualizaciones */}
        <Card className="p-6">
          <h2 className="text-xl mb-4">Noticias y Actualizaciones</h2>
          <div className="grid grid-cols-3 gap-3">
            {mockNews.map((news) => (
              <div key={news.id} className="cursor-pointer group">
                <div className="aspect-square rounded-lg overflow-hidden mb-2">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <p className="text-xs text-gray-700 line-clamp-2">{news.title}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

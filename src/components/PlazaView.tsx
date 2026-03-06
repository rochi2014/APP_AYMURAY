import { Search, Bell, MessageSquare, Home, Plus } from 'lucide-react';
import { useState } from 'react';
import logoAymur from "figma:asset/5e2a1738c4353c542512f013a99c12f1b8c63c78.png";
import { FeedCosechasCard } from './FeedCosechasCard';
import { FeedRecomendacionCard } from './FeedRecomendacionCard';
import { FeedComunidadCard } from './FeedComunidadCard';
import { FeedProveedoresCard } from './FeedProveedoresCard';
import { FeedOfertasCard } from './FeedOfertasCard';
import { FeedLogisticaCard } from './FeedLogisticaCard';
import { FeedTipsCard } from './FeedTipsCard';
import { CreatePublicationModal } from './CreatePublicationModal';
import { PublicationDetail } from './PublicationDetail';

interface Publication {
  id: string;
  author: string;
  avatar: string;
  role: string;
  title: string;
  description: string;
  category: string;
  image?: string;
  location?: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked: boolean;
}

interface PlazaViewProps {
  onNavigate: (view: string) => void;
  onGoToInicio: () => void;
  userRole?: string;
  currentUser?: string;
  publications?: Publication[];
  onAddPublication?: (pub: any) => void;
  onLikePublication?: (id: string) => void;
  onCommentPublication?: (id: string) => void;
}

export function PlazaView({ onNavigate, onGoToInicio, userRole, currentUser, publications = [], onAddPublication, onLikePublication, onCommentPublication }: PlazaViewProps) {
  // Mock data para el feed
  const cosechas = [
    {
      id: 1,
      nombre: 'Tomate Chonto',
      imagen: 'https://images.unsplash.com/photo-1585428311604-98738fc5687a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      estado: 'crecimiento' as const,
      progreso: 65
    },
    {
      id: 2,
      nombre: 'Papa Criolla',
      imagen: 'https://images.unsplash.com/photo-1659260966971-ea0d82e9f28b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      estado: 'cosecha' as const,
      progreso: 100
    },
    {
      id: 3,
      nombre: 'Zanahoria',
      imagen: 'https://images.unsplash.com/photo-1748342319942-223b99937d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      estado: 'siembra' as const,
      progreso: 20
    }
  ];

  const actividadesComunidad = [
    {
      id: 1,
      usuario: 'María González',
      ubicacion: 'Zipaquirá',
      tiempo: 'Hace 2 horas',
      accion: 'cosechó 150 kg de Lechuga Batavia',
      descripcion: '¡Excelente temporada! La técnica de riego por goteo funcionó perfectamente. Lista para envío a Bogotá.',
      imagen: 'https://images.unsplash.com/photo-1748342319942-223b99937d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      likes: 24,
      comentarios: 8
    },
    {
      id: 2,
      usuario: 'Carlos Ramírez',
      ubicacion: 'Chía',
      tiempo: 'Hace 5 horas',
      accion: 'completó una venta de 200 kg de Tomate',
      descripcion: 'Gracias a AymurAI conecté directo con Restaurante El Fogón. Sin intermediarios, mejor precio. ¡Muy recomendado!',
      likes: 18,
      comentarios: 5
    }
  ];

  const productos = [
    {
      id: 1,
      nombre: 'Fertilizante Orgánico Premium',
      proveedor: 'AgroInsumos SA',
      precio: '$85,000',
      imagen: 'https://images.unsplash.com/photo-1759411364609-aeb30eb034e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      recomendado: true,
      cultivo: 'Tomate'
    },
    {
      id: 2,
      nombre: 'Sistema de Riego por Goteo',
      proveedor: 'TecnoAgro',
      precio: '$450,000',
      imagen: 'https://images.unsplash.com/photo-1655980235599-8e3d642e4993?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      recomendado: true,
      cultivo: 'Papa'
    },
    {
      id: 3,
      nombre: 'Semillas Certificadas Zanahoria',
      proveedor: 'Semillas del Campo',
      precio: '$35,000',
      imagen: 'https://images.unsplash.com/photo-1692369584496-3216a88f94c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      recomendado: false
    }
  ];

  const ofertas = [
    {
      id: 1,
      producto: 'Papa Criolla - Sobreproducción',
      descuento: '20%',
      precioAntes: '$3,200/kg',
      precioAhora: '$2,560/kg',
      imagen: 'https://images.unsplash.com/photo-1659260966971-ea0d82e9f28b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      tiempoRestante: '2 días',
      vendedor: 'Finca El Rosal',
      ubicacion: 'Zipaquirá'
    },
    {
      id: 2,
      producto: 'Lechuga Hidropónica',
      descuento: '15%',
      precioAntes: '$4,200/kg',
      precioAhora: '$3,570/kg',
      imagen: 'https://images.unsplash.com/photo-1748342319942-223b99937d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      tiempoRestante: '12 horas',
      vendedor: 'Verde Natural',
      ubicacion: 'Chía'
    }
  ];

  const transportadores = [
    {
      id: 1,
      nombre: 'TransAgro Express',
      vehiculo: 'Camión refrigerado 3.5 ton',
      zona: 'Sabana de Bogotá',
      calificacion: 4.8,
      viajes: 156,
      disponible: true,
      precio: 'Desde $120,000'
    },
    {
      id: 2,
      nombre: 'Logística Verde',
      vehiculo: 'Camioneta 1 ton',
      zona: 'Zipaquirá - Bogotá',
      calificacion: 4.9,
      viajes: 203,
      disponible: true,
      precio: 'Desde $80,000'
    }
  ];

  const tips = [
    {
      id: 1,
      tipo: 'video' as const,
      titulo: 'Control orgánico de plagas en tomate',
      descripcion: 'Aprende a proteger tus cultivos sin químicos con técnicas naturales probadas.',
      imagen: 'https://images.unsplash.com/photo-1585428311604-98738fc5687a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      duracion: '8:45',
      autor: 'Ing. Pedro Martínez'
    },
    {
      id: 2,
      tipo: 'historia' as const,
      titulo: 'De 1 hectárea a 10: historia de Juan Rodríguez',
      descripcion: 'Cómo un productor de Zipaquirá multiplicó su producción usando tecnología.',
      imagen: 'https://images.unsplash.com/photo-1659260966971-ea0d82e9f28b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      autor: 'AymurAI'
    }
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);
  const [showPublicationDetail, setShowPublicationDetail] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmitPublication = (pub: any) => {
    if (onAddPublication) {
      onAddPublication(pub);
    }
    handleCloseModal();
  };

  const handleOpenPublicationDetail = (publication: Publication) => {
    setSelectedPublication(publication);
    setShowPublicationDetail(true);
  };

  const handleClosePublicationDetail = () => {
    setShowPublicationDetail(false);
    setSelectedPublication(null);
  };

  const handleLike = (pubId: string) => {
    if (onLikePublication) {
      onLikePublication(pubId);
    }
  };

  const handleComment = (pubId: string) => {
    if (onCommentPublication) {
      onCommentPublication(pubId);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header fijo */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-screen-lg mx-auto px-4 py-3">
          {/* Logo y botón ir a inicio */}
          <div className="flex items-center gap-3 mb-3">
            <img src={logoAymur} alt="AymurAI" className="w-10 h-10 object-contain" />
            <h1 className="text-lg font-bold text-gray-900 flex-1">Plaza Agrícola</h1>
            <button
              onClick={onGoToInicio}
              className="bg-[var(--color-agricultural-green)] text-white font-semibold px-4 py-2 rounded-full text-sm hover:bg-[#3d6626] transition-colors flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              Ir a Inicio
            </button>
          </div>

          {/* Barra de búsqueda */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar cosechas, proveedores, insumos..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border-0 rounded-full focus:outline-none focus:ring-2 focus:ring-[var(--color-agricultural-green)] focus:bg-white"
            />
          </div>

          {/* Iconos de notificaciones y mensajes */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => onNavigate('notificaciones')}
              className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-200 transition-colors relative"
            >
              <Bell className="w-5 h-5" />
              <span className="text-sm">Notificaciones</span>
              <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-200 transition-colors">
              <MessageSquare className="w-5 h-5" />
              <span className="text-sm">Mensajes</span>
            </button>
          </div>
        </div>
      </div>

      {/* Feed - Scroll vertical infinito */}
      <div className="max-w-screen-lg mx-auto px-4 py-4">
        {/* Publicaciones de usuarios */}
        {publications.length > 0 && (
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Publicaciones Recientes</h2>
            {publications.map((pub) => (
              <div key={pub.id} className="bg-white rounded-xl shadow-sm border border-gray-200 mb-4 overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] rounded-full flex items-center justify-center text-white font-bold">
                      {pub.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-gray-900">{pub.author}</h3>
                        <span className="text-xs text-gray-500">• {pub.timestamp}</span>
                      </div>
                      <p className="text-sm text-gray-600">{pub.role} • {pub.location}</p>
                      <span className="inline-block mt-1 text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                        {pub.category}
                      </span>
                    </div>
                  </div>
                  
                  <h4 className="font-bold text-gray-900 mb-2">{pub.title}</h4>
                  <p className="text-gray-700 mb-3">{pub.description}</p>
                  
                  {pub.image && (
                    <img 
                      src={pub.image} 
                      alt={pub.title}
                      className="w-full h-48 object-cover rounded-lg mb-3 cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => handleOpenPublicationDetail(pub)}
                    />
                  )}
                  
                  <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
                    <button 
                      onClick={() => handleLike(pub.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                        pub.isLiked 
                          ? 'bg-red-50 text-red-600' 
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <span className="text-lg">{pub.isLiked ? '❤️' : '🤍'}</span>
                      <span className="font-semibold">{pub.likes}</span>
                    </button>
                    <button 
                      onClick={() => handleOpenPublicationDetail(pub)}
                      className="flex items-center gap-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-lg transition-all"
                    >
                      <MessageSquare className="w-5 h-5" />
                      <span className="font-semibold">{pub.comments}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mis Cosechas */}
        <FeedCosechasCard
          cosechas={cosechas}
          onVerDetalle={(id) => onNavigate('detalle-cultivo')}
          onRegistrarPractica={(id) => onNavigate('registrar-practica')}
          onOfertar={(id) => onNavigate('crear-oferta')}
        />

        {/* Recomendación inteligente */}
        <FeedRecomendacionCard
          titulo="Momento ideal para fertilizar"
          descripcion="Tu cultivo de Tomate Chonto está en fase de crecimiento. Recomendamos aplicar fertilizante orgánico en los próximos 3 días."
          cultivo="Tomate Chonto"
          tipo="tecnica"
          onVerMas={() => onNavigate('ver-tecnica')}
          onAgendar={() => onNavigate('agendar-practica')}
        />

        {/* Actividad de la comunidad */}
        {actividadesComunidad.map((actividad) => (
          <FeedComunidadCard key={actividad.id} actividad={actividad} />
        ))}

        {/* Proveedores e insumos */}
        <FeedProveedoresCard
          productos={productos}
          onVerOferta={(id) => onNavigate('ver-producto')}
          onContactar={(id) => console.log('Contactar proveedor', id)}
        />

        {/* Ofertas del día */}
        <FeedOfertasCard
          ofertas={ofertas}
          onVerOferta={(id) => onNavigate('ver-oferta')}
        />

        {/* Alerta de sobreproducción */}
        <FeedRecomendacionCard
          titulo="⚠️ Alerta de sobreproducción"
          descripcion="Se proyecta sobreproducción de Tomate en 45 días. Crea una oferta especial ahora y asegura compradores."
          cultivo="Tomate Chonto"
          tipo="alerta"
          onVerMas={() => onNavigate('crear-oferta-especial')}
        />

        {/* Logística y transporte */}
        <FeedLogisticaCard
          transportadores={transportadores}
          onContactar={(id) => console.log('Contactar transportador', id)}
        />

        {/* Tips y buenas prácticas */}
        <FeedTipsCard
          tips={tips}
          onVerContenido={(id) => onNavigate('ver-contenido')}
        />

        {/* Sugerencia para crear asociación */}
        <FeedRecomendacionCard
          titulo="💡 Únete a una asociación"
          descripcion="Hay 3 productores de Papa en tu zona. Asociándote podrías negociar mejor precio y compartir transporte."
          cultivo="Papa Criolla"
          tipo="sugerencia"
          onVerMas={() => onNavigate('ver-asociaciones')}
        />

        {/* Indicador de fin de feed */}
        <div className="text-center py-8">
          <p className="text-gray-400 text-sm">¡Estás al día! 🎉</p>
          <p className="text-gray-500 text-xs mt-1">Vuelve pronto para más novedades</p>
        </div>
      </div>

      {/* Botón flotante para crear publicación */}
      <button
        onClick={handleOpenModal}
        className="fixed bottom-24 right-5 bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 z-30"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Modal para crear publicación */}
      {isModalOpen && (
        <CreatePublicationModal
          onClose={handleCloseModal}
          onSubmit={handleSubmitPublication}
          userRole={userRole || 'productor'}
        />
      )}

      {/* Detalle de publicación */}
      {showPublicationDetail && selectedPublication && (
        <PublicationDetail
          publication={selectedPublication}
          onClose={handleClosePublicationDetail}
          onLike={() => {
            handleLike(selectedPublication.id);
          }}
          onComment={() => {
            handleComment(selectedPublication.id);
          }}
          currentUser={currentUser || 'Usuario'}
        />
      )}
    </div>
  );
}
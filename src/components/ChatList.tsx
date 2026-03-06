import { Search, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

interface ChatContact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
}

interface ChatListProps {
  onBack: () => void;
  onSelectChat: (contact: ChatContact) => void;
}

export function ChatList({ onBack, onSelectChat }: ChatListProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const contacts: ChatContact[] = [
    {
      id: '1',
      name: 'María González',
      avatar: 'MG',
      lastMessage: 'Perfecto! Me interesan 60 kg...',
      timestamp: '10:35',
      unread: 2,
      online: true,
    },
    {
      id: '2',
      name: 'Carlos Méndez',
      avatar: 'CM',
      lastMessage: 'Gracias por la info!',
      timestamp: 'Ayer',
      unread: 0,
      online: false,
    },
    {
      id: '3',
      name: 'Ana López',
      avatar: 'AL',
      lastMessage: '¿Tienen fresas disponibles?',
      timestamp: 'Ayer',
      unread: 1,
      online: true,
    },
    {
      id: '4',
      name: 'Transportes Rápidos',
      avatar: 'TR',
      lastMessage: 'Confirmado el envío para mañana',
      timestamp: '23 Dic',
      unread: 0,
      online: false,
    },
    {
      id: '5',
      name: 'Pedro Sánchez',
      avatar: 'PS',
      lastMessage: '¿Cuánto cuesta el transporte?',
      timestamp: '22 Dic',
      unread: 0,
      online: false,
    },
  ];

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white px-4 pt-6 pb-8 sticky top-0 z-40">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="p-1 hover:bg-white/20 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold">Mensajes</h1>
            <p className="text-white/80 text-sm">{contacts.filter(c => c.unread > 0).length} conversaciones nuevas</p>
          </div>
        </div>

        {/* Búsqueda */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar conversaciones..."
            className="w-full pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-gray-900"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="max-w-screen-lg mx-auto -mt-4">
        <div className="bg-white rounded-t-3xl shadow-lg">
          {filteredContacts.map((contact, index) => (
            <button
              key={contact.id}
              onClick={() => onSelectChat(contact)}
              className={`w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors ${
                index !== filteredContacts.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] rounded-full flex items-center justify-center text-white font-bold">
                  {contact.avatar}
                </div>
                {contact.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>

              <div className="flex-1 text-left">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-gray-900">{contact.name}</h3>
                  <span className="text-xs text-gray-500">{contact.timestamp}</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600 truncate flex-1">
                    {contact.lastMessage}
                  </p>
                  {contact.unread > 0 && (
                    <div className="ml-2 bg-[var(--color-agricultural-green)] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">
                      {contact.unread}
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}

          {filteredContacts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400">No se encontraron conversaciones</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

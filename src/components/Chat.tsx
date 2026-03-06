import { X, Send, Phone, Video, MoreVertical, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other';
  timestamp: string;
}

interface ChatProps {
  contactName: string;
  contactAvatar: string;
  onClose: () => void;
}

export function Chat({ contactName, contactAvatar, onClose }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hola! Vi tu publicación de tomates orgánicos',
      sender: 'other',
      timestamp: '10:30',
    },
    {
      id: '2',
      text: '¡Hola! Sí, tengo disponibles 150 kg',
      sender: 'me',
      timestamp: '10:32',
    },
    {
      id: '3',
      text: '¿Cuál es el precio por kilo?',
      sender: 'other',
      timestamp: '10:33',
    },
    {
      id: '4',
      text: 'El precio es $3,500 por kilo. Para compras mayores a 50 kg hay descuento',
      sender: 'me',
      timestamp: '10:34',
    },
    {
      id: '5',
      text: 'Perfecto! Me interesan 60 kg. ¿Hacen entregas?',
      sender: 'other',
      timestamp: '10:35',
    },
  ]);

  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, message]);
    setNewMessage('');

    // Simular respuesta automática
    setTimeout(() => {
      const autoReply: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Gracias por tu mensaje. Te responderé pronto.',
        sender: 'other',
        timestamp: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, autoReply]);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">
            {contactAvatar}
          </div>
          <div>
            <h2 className="font-bold">{contactName}</h2>
            <p className="text-xs text-white/80">En línea</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <Phone className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <Video className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Date Separator */}
          <div className="flex items-center justify-center">
            <div className="bg-white px-4 py-1 rounded-full text-xs text-gray-600 shadow-sm">
              Hoy
            </div>
          </div>

          {/* Messages */}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                  message.sender === 'me'
                    ? 'bg-[var(--color-agricultural-green)] text-white'
                    : 'bg-white text-gray-900 shadow-sm'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === 'me' ? 'text-white/70' : 'text-gray-500'
                  }`}
                >
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <form onSubmit={handleSendMessage} className="bg-white border-t border-gray-200 p-4">
        <div className="max-w-3xl mx-auto flex gap-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Escribe un mensaje..."
            className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="w-12 h-12 bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white rounded-full flex items-center justify-center hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* Quick Replies (optional) */}
      <div className="bg-gray-50 border-t border-gray-200 p-3">
        <div className="max-w-3xl mx-auto flex gap-2 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setNewMessage('¿Cuál es el precio?')}
            className="flex-shrink-0 bg-white border border-gray-200 px-4 py-2 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            ¿Cuál es el precio?
          </button>
          <button
            onClick={() => setNewMessage('¿Hacen entregas?')}
            className="flex-shrink-0 bg-white border border-gray-200 px-4 py-2 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            ¿Hacen entregas?
          </button>
          <button
            onClick={() => setNewMessage('¿Tienen disponible?')}
            className="flex-shrink-0 bg-white border border-gray-200 px-4 py-2 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            ¿Tienen disponible?
          </button>
        </div>
      </div>
    </div>
  );
}

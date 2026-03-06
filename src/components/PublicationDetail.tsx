import { X, Heart, MessageCircle, Share2, MapPin, Clock, User } from 'lucide-react';
import { useState } from 'react';

interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
}

interface PublicationDetailProps {
  publication: {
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
  };
  onClose: () => void;
  onLike: () => void;
  onComment?: () => void;
  currentUser: string;
}

export function PublicationDetail({ publication, onClose, onLike, onComment, currentUser }: PublicationDetailProps) {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'María González',
      avatar: 'MG',
      content: '¡Excelente producto! ¿Cuál es el precio por kilo?',
      timestamp: 'Hace 2 horas',
    },
    {
      id: '2',
      author: 'Carlos Méndez',
      avatar: 'CM',
      content: 'Me interesa, ¿hacen entregas a domicilio?',
      timestamp: 'Hace 5 horas',
    },
  ]);

  const [newComment, setNewComment] = useState('');

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      author: currentUser,
      avatar: currentUser.split(' ').map(n => n[0]).join(''),
      content: newComment,
      timestamp: 'Justo ahora',
    };

    setComments([comment, ...comments]);
    setNewComment('');
    
    // Notificar al componente padre
    if (onComment) {
      onComment();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl w-full sm:max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold">
              {publication.avatar}
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{publication.author}</h3>
              <p className="text-xs text-gray-600">{publication.role}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          {/* Image */}
          {publication.image && (
            <img
              src={publication.image}
              alt={publication.title}
              className="w-full h-64 object-cover"
            />
          )}

          {/* Publication Info */}
          <div className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-[var(--color-agricultural-green)]/10 text-[var(--color-agricultural-green)] px-3 py-1 rounded-full text-xs font-semibold">
                {publication.category}
              </span>
              <span className="text-xs text-gray-500">{publication.timestamp}</span>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              {publication.title}
            </h2>

            <p className="text-gray-700 mb-4 leading-relaxed">
              {publication.description}
            </p>

            {publication.location && (
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <MapPin className="w-4 h-4" />
                <span>{publication.location}</span>
              </div>
            )}

            {/* Interaction Stats */}
            <div className="flex items-center gap-6 py-4 border-y border-gray-200 mb-6">
              <button
                onClick={onLike}
                className="flex items-center gap-2 hover:text-red-500 transition-colors"
              >
                <Heart
                  className={`w-5 h-5 ${
                    publication.isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'
                  }`}
                />
                <span className="font-semibold text-gray-900">{publication.likes}</span>
              </button>
              <div className="flex items-center gap-2 text-gray-600">
                <MessageCircle className="w-5 h-5" />
                <span className="font-semibold text-gray-900">{comments.length}</span>
              </div>
              <button className="flex items-center gap-2 text-gray-600 hover:text-[var(--color-agricultural-green)] transition-colors ml-auto">
                <Share2 className="w-5 h-5" />
                <span className="font-semibold">Compartir</span>
              </button>
            </div>

            {/* Comments Section */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4 text-lg">
                Comentarios ({comments.length})
              </h3>

              <div className="space-y-4 mb-6">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {comment.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="bg-gray-100 rounded-2xl px-4 py-3">
                        <p className="font-semibold text-gray-900 text-sm mb-1">
                          {comment.author}
                        </p>
                        <p className="text-gray-700 text-sm">{comment.content}</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 ml-4">{comment.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Comment Input - Fixed at bottom */}
        <form onSubmit={handleAddComment} className="p-4 border-t border-gray-200 bg-white">
          <div className="flex gap-3">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Escribe un comentario..."
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
            />
            <button
              type="submit"
              disabled={!newComment.trim()}
              className="px-6 py-3 bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-semibold rounded-full hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Enviar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

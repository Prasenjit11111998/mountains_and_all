import React from 'react';
import { motion } from 'framer-motion';
import { Album } from '../../data/albums';
import { ArrowLeft, X } from 'lucide-react';
import { Button } from '../../components/ui/Button';

interface PhotoGridProps {
  album: Album;
  onBack: () => void;
}

const PhotoGrid: React.FC<PhotoGridProps> = ({ album, onBack }) => {
  const [selectedPhoto, setSelectedPhoto] = React.useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <div className="mb-8 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full bg-white shadow-sm">
          <ArrowLeft size={24} />
        </Button>
        <div>
          <h2 className="text-3xl font-heading font-bold">{album.title}</h2>
          <p className="text-secondary">{album.description}</p>
        </div>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
        {album.photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="break-inside-avoid rounded-[2rem] overflow-hidden cursor-zoom-in group relative"
            onClick={() => setSelectedPhoto(photo.url)}
          >
            <img
              src={photo.url}
              alt={photo.caption}
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-white font-bold text-sm">{photo.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button 
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
          >
            <X size={40} />
          </button>
          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            src={selectedPhoto}
            alt="Full screen"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </div>
  );
};

export default PhotoGrid;

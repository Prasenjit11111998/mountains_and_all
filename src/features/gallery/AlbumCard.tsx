import React from 'react';
import { motion } from 'framer-motion';
import { Album } from '../../data/albums';
import { MapPin, Calendar } from 'lucide-react';

interface AlbumCardProps {
  album: Album;
  onClick: (album: Album) => void;
}

const AlbumCard: React.FC<AlbumCardProps> = ({ album, onClick }) => {
  return (
    <motion.div
      layoutId={`album-${album.id}`}
      onClick={() => onClick(album)}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group cursor-pointer bg-white rounded-[2.5rem] p-4 shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-land"
    >
      <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-4 relative">
        <img
          src={album.cover}
          alt={album.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="bg-white/90 backdrop-blur text-primary px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            View Album
          </span>
        </div>
      </div>
      
      <div className="px-2 pb-2">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-heading font-bold text-primary group-hover:text-earth transition-colors">
            {album.title}
          </h3>
          <span className="bg-background px-3 py-1 rounded-full text-xs font-bold text-secondary">
            {album.photos.length} Photos
          </span>
        </div>
        
        <div className="flex items-center gap-4 text-secondary text-sm font-bold">
          <div className="flex items-center gap-1">
            <MapPin size={14} />
            <span>{album.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{album.date}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AlbumCard;

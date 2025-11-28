import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { albums, Album } from '../data/albums';
import AlbumCard from '../features/gallery/AlbumCard';
import PhotoGrid from '../features/gallery/PhotoGrid';

const Gallery = () => {
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);

  return (
    <div className="pt-32 pb-20 min-h-screen container-custom">
      <AnimatePresence mode="wait">
        {!selectedAlbum ? (
          /* Album List View: Shows all available albums */
          <motion.div
            key="album-list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-heading font-extrabold mb-6">
                Photo <span className="text-earth">Albums</span>
              </h1>
              <p className="text-xl text-secondary max-w-2xl mx-auto font-bold">
                Collections of moments from our favorite places.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {albums.map((album) => (
                <AlbumCard 
                  key={album.id} 
                  album={album} 
                  onClick={setSelectedAlbum} 
                />
              ))}
            </div>
          </motion.div>
        ) : (
          /* Photo Grid View: Shows photos within a selected album */
          <motion.div
            key="photo-grid"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <PhotoGrid 
              album={selectedAlbum} 
              onBack={() => setSelectedAlbum(null)} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;

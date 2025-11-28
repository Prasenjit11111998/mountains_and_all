import React from 'react';
import { motion } from 'framer-motion';

const posts = [
  {
    id: 1,
    title: "The Silence of the Alps",
    excerpt: "Experiencing the profound quiet of the high mountains in winter.",
    date: "Oct 12, 2023",
    color: "bg-snow"
  },
  {
    id: 2,
    title: "Packing Light for Heavy Terrain",
    excerpt: "Essential gear guide for multi-day treks in challenging conditions.",
    date: "Nov 05, 2023",
    color: "bg-sky"
  },
  {
    id: 3,
    title: "Chasing Northern Lights",
    excerpt: "A photographer's guide to capturing the aurora borealis.",
    date: "Dec 20, 2023",
    color: "bg-land"
  },
  {
    id: 4,
    title: "The Art of Solitude",
    excerpt: "Why we seek isolation in nature and what it teaches us.",
    date: "Jan 15, 2024",
    color: "bg-earth text-white"
  }
];

const Blog = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen container-custom">
      <h1 className="text-5xl md:text-6xl font-heading font-extrabold mb-12 text-center">
        Travel <span className="text-land">Stories</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ rotate: index % 2 === 0 ? -2 : 2, scale: 1.02 }}
            className={`p-8 rounded-[2.5rem] ${post.color} ${post.color.includes('text-white') ? '' : 'text-primary'} shadow-lg cursor-pointer min-h-[300px] flex flex-col justify-between`}
          >
            <div>
              <span className="font-bold opacity-60 uppercase tracking-wider text-sm">{post.date}</span>
              <h2 className="text-3xl font-heading font-bold mt-4 mb-4 leading-tight">{post.title}</h2>
              <p className="font-medium opacity-80 text-lg">{post.excerpt}</p>
            </div>
            <div className="mt-8 flex justify-end">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                →
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Blog;

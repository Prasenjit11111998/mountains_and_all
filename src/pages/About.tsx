import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen container-custom">
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-heading font-extrabold mb-6">
          Our <span className="text-earth">Journey</span>
        </h1>
        <p className="text-xl text-secondary max-w-2xl mx-auto font-bold">
          Two explorers, one camera, and a whole lot of mountains.
        </p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-land/30 -translate-x-1/2 rounded-full" />

        {[1, 2, 3].map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className={`relative flex items-center gap-8 mb-24 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
          >
            <div className="w-1/2 flex justify-center">
              <div className={`w-full max-w-sm bg-white p-4 rounded-[2rem] shadow-xl rotate-${index % 2 === 0 ? '3' : '-3'} hover:rotate-0 transition-transform duration-500`}>
                <div className="aspect-square rounded-[1.5rem] overflow-hidden bg-gray-200 mb-4">
                  {/* Placeholder for personal photo */}
                  <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold">
                    Photo {item}
                  </div>
                </div>
                <p className="font-heading font-bold text-center text-lg">
                  {item === 1 ? 'Where it started' : item === 2 ? 'First Summit' : 'Current Adventure'}
                </p>
              </div>
            </div>
            
            <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-earth rounded-full border-4 border-white shadow-lg z-10" />
            
            <div className="w-1/2 px-8">
              <span className="text-land font-extrabold text-xl mb-2 block">202{item + 1}</span>
              <h3 className="text-3xl font-heading font-bold mb-4">Chapter {item}</h3>
              <p className="text-secondary text-lg leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco.
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default About;

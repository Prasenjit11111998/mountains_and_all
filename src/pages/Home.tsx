import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { ArrowRight, ArrowDown, MapPin } from 'lucide-react';

const Home = () => {
  // Parallax scroll effects for hero section
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const rotate = useTransform(scrollY, [0, 500], [0, 10]);

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section: Main landing area with parallax background */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 md:pt-20">
        {/* Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-land/30 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-sky/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-8xl font-heading font-extrabold text-primary leading-[0.9] mb-6">
              Explore <br />
              <span className="text-earth">Wild</span> <br />
              <span className="text-land">Places.</span>
            </h1>
            <p className="text-xl text-secondary mb-8 max-w-md font-bold">
              A playful journey through the mountains and valleys. Find your next adventure with us.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="shadow-xl shadow-primary/20">Start Journey</Button>
              <Button variant="outline" size="lg">Read Stories</Button>
            </div>
          </motion.div>

          <motion.div 
            style={{ y: y2, rotate }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden border-4 border-white shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000" 
                alt="Hero" 
                className="w-full h-auto object-cover"
              />
            </div>
            <motion.div 
              style={{ y: y1 }}
              className="absolute -bottom-10 -left-10 z-0 w-full h-full bg-earth rounded-[3rem] opacity-20" 
            />
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary/50"
        >
          <ArrowDown size={32} />
        </motion.div>
      </div>
      
      {/* Travel Journal Section: Scrapbook-style polaroid photos */}
      <section className="py-20 container-custom relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-primary mb-3">
              Travel <span className="text-earth">Memories</span>
            </h2>
            <p className="text-secondary font-bold italic">Snapshots from our adventures</p>
          </div>
          <a href="/gallery" className="text-primary font-bold hover:text-earth flex items-center gap-2 mt-4 md:mt-0 underline decoration-land decoration-2 underline-offset-4">
            See full gallery <ArrowRight size={20} />
          </a>
        </div>

        {/* Polaroid-style scattered photos */}
        <div className="relative min-h-[600px] md:min-h-[500px]">
          {/* Photo 1 - Switzerland */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            className="absolute top-0 left-0 md:left-[5%] w-[85%] md:w-[28%] cursor-pointer"
            style={{ rotate: -3 }}
          >
            <div className="bg-white p-4 shadow-2xl">
              <div className="aspect-square overflow-hidden mb-3">
                <img 
                  src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800"
                  alt="Alpine Valley"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center font-handwriting">
                <p className="text-lg font-bold text-primary mb-1">Alpine Valley</p>
                <p className="text-sm text-secondary flex items-center justify-center gap-1">
                  <MapPin size={14} />
                  Switzerland
                </p>
              </div>
              {/* Tape effect */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-amber-100/60 rotate-1 shadow-sm"></div>
            </div>
          </motion.div>

          {/* Photo 2 - Norway */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            className="absolute top-[280px] md:top-[50px] left-[10%] md:left-[36%] w-[85%] md:w-[28%] cursor-pointer"
            style={{ rotate: 4 }}
          >
            <div className="bg-white p-4 shadow-2xl">
              <div className="aspect-square overflow-hidden mb-3">
                <img 
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800"
                  alt="Northern Lights"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center font-handwriting">
                <p className="text-lg font-bold text-primary mb-1">Northern Lights</p>
                <p className="text-sm text-secondary flex items-center justify-center gap-1">
                  <MapPin size={14} />
                  Norway
                </p>
              </div>
              {/* Tape effect */}
              <div className="absolute -top-3 right-8 w-16 h-6 bg-amber-100/60 -rotate-12 shadow-sm"></div>
            </div>
          </motion.div>

          {/* Photo 3 - Patagonia */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            className="absolute top-[560px] md:top-[20px] left-[5%] md:left-[67%] w-[85%] md:w-[28%] cursor-pointer"
            style={{ rotate: -5 }}
          >
            <div className="bg-white p-4 shadow-2xl">
              <div className="aspect-square overflow-hidden mb-3">
                <img 
                  src="https://images.unsplash.com/photo-1454441871374-ee210269c003?auto=format&fit=crop&q=80&w=800"
                  alt="Patagonia"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center font-handwriting">
                <p className="text-lg font-bold text-primary mb-1">Patagonia</p>
                <p className="text-sm text-secondary flex items-center justify-center gap-1">
                  <MapPin size={14} />
                  Argentina
                </p>
              </div>
              {/* Washi tape effect */}
              <div className="absolute -top-2 left-12 w-20 h-5 bg-sky/40 rotate-6 shadow-sm"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Editorial Stories Section: Magazine-style asymmetric layout */}
      <section className="py-24 relative overflow-hidden">
        <div className="container-custom">
          <div className="mb-16 text-center">
            <p className="text-earth font-bold text-sm uppercase tracking-wider mb-2">From The Journal</p>
            <h2 className="text-5xl md:text-6xl font-heading font-extrabold text-primary">
              Latest <span className="text-land">Stories</span>
            </h2>
          </div>
          
          {/* Asymmetric grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Featured Story - Large */}
            <motion.article 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-[2rem] aspect-[4/5] md:aspect-[3/4] mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=1200"
                  alt="Featured Story"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Color overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent group-hover:from-primary/60 transition-all duration-500"></div>
                
                {/* Text overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 text-white">
                  <span className="inline-block px-4 py-2 bg-land text-primary font-bold text-xs uppercase tracking-wider rounded-full mb-4">
                    Featured
                  </span>
                  <h3 className="text-3xl md:text-5xl font-heading font-extrabold mb-4 leading-tight">
                    Packing for the Unknown
                  </h3>
                  <p className="text-white/90 font-medium text-lg mb-6 line-clamp-2 max-w-xl">
                    Everything you need to know about preparing for your next big mountain adventure. Essential gear, pro tips, and lessons learned.
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="font-bold">Sarah Mitchell</span>
                    <span className="w-1 h-1 bg-white/60 rounded-full"></span>
                    <span className="text-white/80">8 min read</span>
                  </div>
                </div>
              </div>
            </motion.article>

            {/* Secondary Stories - Compact */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {/* Story 2 */}
              <motion.article
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="group cursor-pointer"
              >
                <div className="flex gap-6">
                  <div className="w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&q=80&w=400"
                      alt="Chasing Auroras"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-earth font-bold text-xs uppercase tracking-wider">Travel Guide</span>
                    <h4 className="text-2xl font-heading font-bold text-primary mt-2 mb-3 group-hover:text-earth transition-colors">
                      Chasing Auroras
                    </h4>
                    <p className="text-secondary text-sm font-medium line-clamp-2 mb-3">
                      A photographer's guide to capturing the northern lights in their full glory.
                    </p>
                    <span className="text-xs text-secondary font-bold">5 min read</span>
                  </div>
                </div>
              </motion.article>

              {/* Divider */}
              <div className="h-px bg-primary/10"></div>

              {/* Story 3 */}
              <motion.article
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="group cursor-pointer"
              >
                <div className="flex gap-6">
                  <div className="w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=400"
                      alt="Solo Travel Tips"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="text-earth font-bold text-xs uppercase tracking-wider">Adventure</span>
                    <h4 className="text-2xl font-heading font-bold text-primary mt-2 mb-3 group-hover:text-earth transition-colors">
                      Solo Travel Tips
                    </h4>
                    <p className="text-secondary text-sm font-medium line-clamp-2 mb-3">
                      Building confidence and finding yourself through solo mountain adventures.
                    </p>
                    <span className="text-xs text-secondary font-bold">6 min read</span>
                  </div>
                </div>
              </motion.article>

              {/* View All Link */}
              <motion.a
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                href="/blog" 
                className="inline-flex items-center gap-2 text-primary font-bold hover:text-earth transition-colors pt-4 group"
              >
                <span className="text-lg underline decoration-land decoration-2 underline-offset-4">View all stories</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Decorative background element */}
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-snow rounded-full blur-3xl opacity-50 -z-10"></div>
      </section>
    </div>
  );
};

export default Home;

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Mountain, Home, Image, BookOpen, User } from 'lucide-react';
import { cn } from '../../lib/utils';

const Navbar = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [prevScroll, setPrevScroll] = useState(0);
  const location = useLocation();

  // Scroll detection logic to hide navbar on scroll down
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = prevScroll;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setPrevScroll(latest);
  });

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Gallery', path: '/gallery', icon: Image },
    { name: 'Blog', path: '/blog', icon: BookOpen },
    { name: 'About', path: '/about', icon: User },
  ];

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 w-full z-50 py-4 container-custom"
    >
      <div className="bg-white/80 backdrop-blur-lg border-2 border-primary/5 rounded-full px-6 py-3 flex items-center justify-between shadow-lg shadow-primary/5">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-primary text-white rounded-full group-hover:rotate-12 transition-transform">
            <Mountain size={20} />
          </div>
          <span className="text-xl font-heading font-extrabold tracking-tight text-primary hidden sm:block">
            Mountains and all.
          </span>
        </Link>

        <div className="flex items-center gap-2 md:gap-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link key={item.name} to={item.path} className="relative group">
                <div className={cn(
                  "p-3 rounded-full transition-all duration-300 flex items-center gap-2",
                  isActive ? "bg-primary text-white" : "hover:bg-land/20 text-primary"
                )}>
                  <Icon size={20} />
                  <span className={cn(
                    "font-bold text-sm overflow-hidden transition-all duration-300",
                    isActive ? "w-auto opacity-100 ml-1" : "w-0 opacity-0 group-hover:w-auto group-hover:opacity-100 group-hover:ml-1"
                  )}>
                    {item.name}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

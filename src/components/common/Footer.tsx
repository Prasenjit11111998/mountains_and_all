import React from 'react';
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-16 mt-auto rounded-t-[3rem]">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div>
            <h2 className="text-3xl font-heading font-extrabold mb-4 text-land">Mountains and all.</h2>
            <p className="text-gray-400 max-w-xs mx-auto md:mx-0">
              Capturing the playful spirit of nature. Join our community of happy explorers.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-start gap-4">
            <h3 className="font-bold text-lg">Connect</h3>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook, Mail].map((Icon, i) => (
                <a key={i} href="#" className="p-3 bg-white/10 rounded-full hover:bg-land hover:text-primary transition-all hover:scale-110">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start gap-4">
            <h3 className="font-bold text-lg">Newsletter</h3>
            <div className="flex w-full max-w-xs gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-1 bg-white/10 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-land"
              />
              <button className="bg-land text-primary px-6 py-2 rounded-full font-bold hover:bg-white transition-colors">
                Go
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Mountains and all. Made with joy.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

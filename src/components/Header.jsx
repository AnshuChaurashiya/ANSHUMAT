import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { FiSun, FiMoon, FiMenu, FiX, FiInstagram,FiFacebook , FiYoutube, FiTwitter, FiLinkedin } from 'react-icons/fi';
 

const Header = () => {
  const { isDark, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Causes', href: '#causes' },
    { name: 'Pages', href: '#pages' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>


      {/* Main Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
            ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl'
            : 'bg-transparent'
          }`}
      >
        <nav className="container-custom">
          <div className="flex items-center justify-between  p-2 px-4 sm:px-6 lg:px-8">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-1">

              <div className="w-10 h-10 bg-gradient-to-br text-white from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-lg">
                AF
              </div>

              <div className="flex flex-col">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                  ANSHUMAT
                </span>
                <span className="text-sm font-medium text-black-600 dark:text-orange-400 -mt-1">
                  FOUNDATION
                </span>
              </div>
            </motion.div>








            {/* CTA Button & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:block bg-gradient-to-r from-orange-600 to-red-600 text-white px-5 py-2 rounded-full shadow-lg hover:shadow-xl text-sm transition-all duration-300"
              >
                DONATE NOW
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="p-2 rounded-full shadow-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
              >
                {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className=" p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
              >
                {isMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
              </motion.button>
            </div>
          </div>

          

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className=" bg-white lg:w-[30%] z-50 lg:fixed lg:right-3  dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg"
              >
                <div className="px-4 py-6 space-y-2">
                  {navItems.map((item, index) => (
                    <motion.button
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => scrollToSection(item.href)}
                      className="block w-full text-left px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg transition-colors duration-300"
                    >
                      {item.name}
                    </motion.button>
                  ))}
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navItems.length * 0.1 }}
                    className="w-full mt-4 bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg"
                  >
                    DONATE NOW
                  </motion.button>
                </div>

              <div className="flex items-center justify-center flex-wrap space-x-4 mb-3">
              <motion.button className=" h-10 w-10  bg-gradient-to-br text-white from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-lg hover:scale-105"> <FiInstagram size={20} /></motion.button>
              <motion.button className=" h-10 w-10  bg-gradient-to-br text-white from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-lg hover:scale-105"> <FiFacebook size={20} /></motion.button>
              <motion.button className=" h-10 w-10  bg-gradient-to-br text-white from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-lg hover:scale-105"> <FiYoutube size={20} /></motion.button>
              <motion.button className=" h-10 w-10  bg-gradient-to-br text-white from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-lg hover:scale-105"> <FiTwitter size={20} /></motion.button>
              <motion.button className=" h-10 w-10  bg-gradient-to-br text-white from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-lg hover:scale-105"> <FiLinkedin size={20} /></motion.button>
            </div>

          
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>
    </>
  );
};

export default Header;


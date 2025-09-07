import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiTwitter, FiYoutube, FiInstagram, FiLinkedin, FiHeart, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    'Our Foundation': [
      { name: 'About us', href: '#about' },
      { name: 'Recent Causes', href: '#causes' },
      { name: 'Our Volunteers', href: '#' },
      { name: 'Events', href: '#' },
    ],
    'Get Involved': [
      { name: 'Become a Volunteer', href: '#causes' },
      { name: 'Partner With Us', href: '#causes' },
      { name: 'Donate', href: '#contact' },
      { name: 'Host an Event', href: '#' },
    ],
    'Resources': [
      { name: 'Help Center', href: '#' },
      { name: 'Contact Us', href: '#contact' },
      { name: 'Donation Method', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: FiFacebook, href: '#', label: 'Facebook' },
    { icon: FiTwitter, href: '#', label: 'Twitter' },
    { icon: FiYoutube, href: '#', label: 'YouTube' },
    { icon: FiInstagram, href: '#', label: 'Instagram' },
    { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-black/95"></div>
      
      <div className="container-custom relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-16"
        >
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Foundation Info */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Anshumat Foundation</h3>
                <p className="text-orange-400 font-medium">Educate. Employ. Empower.</p>
              </div>
              <div className="space-y-3 text-gray-300">
                <div>
                  <p className="font-medium mb-1">Head Office:</p>
                  <p className="text-sm">New Bidhan Polly, Bonsol, Durgapur, West Bengal 713363 India</p>
                </div>
                <div>
                  <p className="font-medium mb-1">Mail :</p>
                  <p className="text-sm">contact [@] anshumat.org</p>
                </div>
              </div>
            </motion.div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <motion.div key={title} variants={itemVariants}>
                <h3 className="font-semibold text-white mb-6">{title}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-gray-300 hover:text-orange-400 transition-colors duration-300"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Bottom Footer */}
          <motion.div
            variants={itemVariants}
            className="border-t border-gray-700 pt-8"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between">
              {/* Social Media */}
              <div className="flex items-center space-x-4 mb-6 lg:mb-0">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-orange-600 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>

              {/* Legal Links */}
              <div className="flex flex-wrap items-center justify-center gap-4 mb-6 lg:mb-0">
                <button className="text-gray-400 hover:text-orange-400 transition-colors duration-300 text-sm">
                  Privacy Policy
                </button>
                <span className="text-gray-600">|</span>
                <button className="text-gray-400 hover:text-orange-400 transition-colors duration-300 text-sm">
                  Terms & Condition
                </button>
                <span className="text-gray-600">|</span>
                <button className="text-gray-400 hover:text-orange-400 transition-colors duration-300 text-sm">
                  Legal disclaimer
                </button>
                <span className="text-gray-600">|</span>
                <button className="text-gray-400 hover:text-orange-400 transition-colors duration-300 text-sm">
                  Payment, Donation, Cancellation & Refund Policy
                </button>
                <span className="text-gray-600">|</span>
                <button className="text-gray-400 hover:text-orange-400 transition-colors duration-300 text-sm">
                  IP Rights
                </button>
              </div>

              {/* Copyright */}
              <div className="text-center lg:text-right">
                <p className="text-gray-400 text-sm mb-2">
                  © 2024 - 2025. All rights reserved, Anshumat Foundation.
                </p>
                <p className="text-gray-500 text-xs mb-2">
                  Registered under Section 8 as a Non-Profit Organization.
                </p>
                <p className="text-gray-500 text-xs mb-2">
                  CIN: U88900WB2024NPL275378 || DARPAN Registration: WB/2025/0487412
                </p>
                <p className="text-gray-500 text-xs">
                  Crafted with <FiHeart className="inline text-red-500" /> and dedication to illuminate lives and inspire futures.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50"
      >
        <FiArrowUp size={20} />
      </motion.button>
    </footer>
  );
};

export default Footer;

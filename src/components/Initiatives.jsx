import React from 'react';
import { motion } from 'framer-motion';
// import { FiUsers, FiHeart, FiArrowRight } from 'react-icons/fi';

const Initiatives = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="causes" className="section-padding bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Recent <span className="text-gradient">Initiatives</span>
          </motion.h2>
          <motion.h3 variants={itemVariants} className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Starting Small. Dreaming Big. Acting Now.
          </motion.h3>
          <motion.p variants={itemVariants} className="text-sm text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Anshumat Foundation is just getting started — but we're already on the ground, piloting powerful ideas and building early impact. 
            These first initiatives are laying the foundation for long-term change across Learning, Livelihood, and Leadership.
          </motion.p>
        </motion.div>

      

          </div>
    </section>
  );
};

export default Initiatives;

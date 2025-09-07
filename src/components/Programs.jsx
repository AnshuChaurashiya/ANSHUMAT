import React from 'react';
import { motion } from 'framer-motion';
import {   FiArrowRight } from 'react-icons/fi';
import { programs } from './Data';

const Programs = () => {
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
    <section id="programs" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className=" mb-10  "
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
            Recent <span className="text-gradient"> Initiatves</span>
          </motion.h2>
          <h1  variants={itemVariants} className=' md:text-4xl text-orange-600 dark:text-orange-400 mb-3'>Starting Small. Dreaming Big. Acting Now.</h1>

          <motion.p variants={itemVariants} className="text-sm md:text-lg text-gray-600 dark:text-gray-300 mb-5   mx-auto">
           Anshumat Foundation is just getting started — but we’re already on the ground, piloting powerful ideas and building early impact. These first initiatives are laying the foundation for long-term change across Learning, Livelihood, and Leadership.
          </motion.p>
        </motion.div>



        {/* card */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {programs.map((program) => (
            <motion.div
              key={program.title}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
            >
              <div className="mb-4">
                <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                  {program.hashtag}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {program.title}
                  </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {program.description}
                </p>
                
                <div className="space-y-3 mb-6">
                {program.metrics.map((metric, metricIndex) => (
                  <div key={metricIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    {metric.icon}
                    <span className="ml-3">{metric.text}</span>
                  </div>
                ))}
                </div>


                
              {program.progress && (
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                      Achievement
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {program.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`bg-gradient-to-r ${program.color} h-2 rounded-full transition-all duration-1000`}
                      style={{ width: `${program.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
                
              {program.cta && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full bg-gradient-to-r ${program.color} text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2`}
                >
                  <span>{program.cta}</span>
                  <FiArrowRight />
                </motion.button>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Programs;

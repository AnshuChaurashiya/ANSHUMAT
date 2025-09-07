import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiBriefcase, FiZap,  } from 'react-icons/fi';

const Mission = () => {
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

  const img = [
    {img: "https://demo.bosathemes.com/bosa/charity-fundraiser/wp-content/uploads/sites/70/2022/11/img5.png"},
    {img: "https://anshumat.org/wp-content/uploads/2022/11/img8.png"},
    {img: "https://demo.bosathemes.com/bosa/charity-fundraiser/wp-content/uploads/sites/70/2022/11/img7.png"},
    {img: "https://demo.bosathemes.com/bosa/charity-fundraiser/wp-content/uploads/sites/70/2022/11/img6.png"},
    {img: "https://anshumat.org/wp-content/uploads/2022/11/img8.png"},
  ]

  return (
    <section id="about" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - About Us */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="mb-2">
              <span className="text-red-600 dark:text-red-400 font-semibold text-3xl lg:text-4xl uppercase tracking-wider">
                About Us
              </span>
            </motion.div>
            
            <motion.h2 
              variants={itemVariants} 
              className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3 leading-tight"
            >
              Illuminating Lives. Enabling Futures. Empowering Change.
            </motion.h2>
            
            <motion.div 
              variants={itemVariants}
              className="w-16 h-1 bg-gradient-to-r from-orange-500 to-red-600 mb-2"
            ></motion.div>
            
            <motion.div variants={itemVariants} className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                We Believe:
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <FiAward className="text-green-600 dark:text-green-400" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Education is the first step toward freedom.
                  </p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <FiBriefcase className="text-orange-600 dark:text-orange-400" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Skills create dignity and income.
                  </p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <FiZap className="text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Empowerment fuels leadership and self-reliance.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold py-4 px-8 rounded-full text-sm shadow-lg hover:shadow-xl transition-all duration-300"
            >
              EXPLORE OPPORTUNITIES
            </motion.button>
          </motion.div>

          {/* Right Column - Hope Funds & Image */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative bg-gray-100 p-2 rounded-2xl"
          >
            <motion.div variants={itemVariants} className="">
              <div className=" flex items-center justify-between p-1">
                 <img className='w-40' src="https://anshumat.org/wp-content/uploads/2022/11/img6.png" alt="" />
                 <div className="flex gap-2 items-center py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-4 rounded-full">
                   <h1 className="md:text-2xl text-sm font-bold ">25+</h1>
                  <h4 className="md:text-lg text-sm font-medium">YEARS OF CARE</h4>
                 </div>
              </div>
              
            
            </motion.div>
            
           
            {/* Large Image Placeholder */}
            <motion.div 
              variants={itemVariants}
              className=" w-full h-96 overflow-hidden bg-gray-200 dark:bg-gray-700 rounded-xl flex items-center justify-center"
            >
             
                <div className=" w-full">
                 <img className='' src="https://anshumat.org/wp-content/uploads/2025/06/img6-683x1024.jpeg" alt="" />
                
               </div>
            </motion.div>
              
          </motion.div>

        </div>

        {/* Bottom Section - Partnerships */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 text-center mb-4"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4"
          >
            Powered by Purposeful Partnerships
          </motion.h3>
          <motion.p 
            variants={itemVariants}
            className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Together with mission-aligned organizations, platforms, and changemakers, we're building a more inclusive, skilled, and empowered future.
          </motion.p>
        </motion.div>

        <div className="md:flex justify-center items-center gap-3  grid grid-cols-2 ">
          {img.map((img, index) => (
              <img className=' shrink-0 rounded-lg shadow-lg border ' key={index} src={img.img} alt="" />
           ))}

        </div>
      </div>
    </section>
  );
};

export default Mission;
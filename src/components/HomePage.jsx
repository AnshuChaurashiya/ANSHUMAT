import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay, } from 'react-icons/fi';
import { Cards } from './Data';
import { FaHeart } from "react-icons/fa";


const HomePage = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  // const floatingVariants = {
  //   animate: {
  //     y: [-10, 10, -10],
  //     transition: {
  //       duration: 4,
  //       repeat: Infinity,
  //       ease: 'easeInOut',
  //     },
  //   },
  // };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">

      <div className="container-custom section-padding relative z-10 pt-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-5xl mx-auto"
        >


          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight"
          >
            <span className=" text-gradient">Educate.</span>
            <br />
            <span className=" text-gradient">Employ.</span>
            <br />
            <span className=" text-gradient">Empower.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-sm md:text-lg  text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            We are a not-for-profit committed to creating brighter futures through education,
            digital literacy, skill development, and leadership programs across India.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex   sm:flex-row items-center justify-center gap-6 mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('#contact')}
              className="bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2 text-lg"
            >
              <span>DONATE NOW</span>
              <FiArrowRight />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('#mission')}
              className="bg-white dark:bg-gray-800 text-orange-600 dark:text-orange-400 font-semibold py-4 px-4 rounded-full border-2 border-orange-600 dark:border-orange-400 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2 text-lg"
            >
              <FiPlay />
            </motion.button>
          </motion.div>




          {/* Mission Cards */}
          <div className="w-full">
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 bg-gray-200 text-black p-5 rounded-xl   md:grid-cols-3 w-full gap-8 max-w-8xl mx-auto">
              {Cards.map((mission) => (
                <motion.div
                  key={mission.title}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="text-center  relative p-2 rounded-2xl bg-white dark:bg-gray-800 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
                >
                  <div className={`w-16 h-16 shadow-xl p-2 dark:text-white absolute top-2 left-3 rounded-full flex items-center justify-center text-white mx-auto mb-6  shadow-orange-300`}>
                    {mission.icon}
                  </div>
                  <h3 className="text-2xl mt-5 font-bold text-gray-900 dark:text-white mb-4">
                    {mission.title}.
                  </h3>
                  <p className="text-gray-600 text-sm dark:text-gray-300 mb-6 leading-relaxed">
                    {mission.description}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-red-600 dark:text-red-400 font-semibold hover:text-red-700 dark:hover:text-red-300 transition-colors duration-300"
                  >
                    {mission.action}
                  </motion.button>
                </motion.div>
              ))}
            </motion.div>
              <div className=" flex w-fit p-3 justify-center gap-5 bg-gray-300 mt-3 rounded-full m-auto items-center">
                <div className="flex items-center">
                <FaHeart className=" text-red-500 text-3xl md:text-4xl" />
                <h3 className=""> Giving Back By Being Part Of The Mission </h3>

                </div>
                <button className=' bg-white py-1 px-3 rounded-full'> BECOME A VOLUNTEER </button>
              </div>


          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default HomePage;


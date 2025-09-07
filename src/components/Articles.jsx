import React from 'react'
import { motion } from 'framer-motion';

function Articles() {
  return (
   <>
       <section className="py-16 px-6 lg:px-20 dark:bg-black bg-gray-200 p-5 m-auto rounded-2xl w-[95%]">
            <div className="max-w-5xl mx-auto text-center">
              <motion.h3
                className="text-4xl text-gradient"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                FROM BLOG
              </motion.h3>
              <motion.h2
                className="text-3xl md:text-4xl dark:text-white font-bold mt-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                News & Articles
              </motion.h2>
              <p className="mt-4 text-gray-600 max-w-2xl dark:text-gray-400  mx-auto">
                Stories that Inspire. Ideas that Drive Change. Stay updated with the latest insights,
                impact stories, and innovations from the ground.
              </p>
            </div>
    
            {/* Blog Card */}
            <div className="max-w-5xl mx-auto mt-12 grid md:grid-cols-2 gap-8 items-center">
              <motion.img
                src="https://anshumat.org/wp-content/uploads/2022/11/img16-768x512.jpeg"
                alt="Children in classroom"
                className="rounded-lg shadow-md"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              />
    
              <div className="text-left">
                <span className="text-sm text-red-500 font-medium">Charity</span>
                <h3 className="text-2xl font-bold mt-2 text-gradient ">
                  We make a Difference in Families
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Explore how we’re building education, skills, and empowerment to uplift lives.
                </p>
              </div>
            </div>
          </section>
   </>
  )
}

export default Articles
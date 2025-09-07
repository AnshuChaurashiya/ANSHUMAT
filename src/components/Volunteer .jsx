

import { motion } from "framer-motion";

const Volunteer = () => {
  return (
    <div className="w-full">
      {/* Volunteer with Purpose Section */}
      <section className="section-padding bg-gradient-secondary">
        <div className=" dark:bg-black bg-gray-200 p-5 rounded-2xl  mx-auto">
          <motion.h2
            className="text-3xl md:text-4xl font-bold flex items-center gap-2"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl  text-orange-600 dark:text-orange-400 ">🙌
                <span className="text-4xl text-gradient" >Volunteer with Purpose</span>
                </h2> 
          </motion.h2>

          <p className="mt-4 font-semibold dark:text-white text-gray-700">
            Mentor. Teach. Lead. Uplift.
          </p>
          <p className="text-gray-600 mt-2 dark:text-white max-w-3xl">
            From local events to digital learning to grassroots leadership — every action matters.
          </p>

          <ul className="mt-6 space-y-2 dark:text-white text-gray-700">
            <li>✅ Make a direct impact in someone's learning, growth, or livelihood.</li>
            <li>✅ Share your skills through mentoring, teaching, or community engagement.</li>
            <li>✅ Be part of a mission-driven network creating real change on the ground.</li>
          </ul>

          <motion.button
            className="mt-8 btn-primary rounded-full text-white  "
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Become a Volunteer
          </motion.button>
        </div>
      </section>

      {/* Partner With Us Section */}
      <section className="py-16 px-6 md:py-6 lg:px-10">
        <div className=" dark:bg-black bg-gray-200 p-5 rounded-2xl  mx-auto">
          <motion.h2
            className="text-3xl md:text-4xl font-bold flex items-center gap-2"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl  text-orange-600 dark:text-orange-400 ">🤝
                <span className="text-4xl text-gradient">Partner With Us</span>
                </h1> 
          </motion.h2>

          <p className="mt-4 font-semibold dark:text-white text-gray-700">
            Collaborate. Fund. Build. Scale.
          </p>
          <p className="dark:text-white text-gray-700 mt-2 max-w-3xl">
            We team up with aligned organizations, funders, and innovators to co-create scalable
            programs, tech platforms, and community solutions.
          </p>


            <ul className="mt-6 space-y-2 dark:text-white text-gray-700">
            <li>✅ Co-create scalable programs in education, employment, and digital access.</li>
            <li>✅ Collaborate on tech-for-good platforms with measurable community outcomes.</li>
            <li>✅ Amplify your CSR goals with transparent, impact-first partnerships.</li>
          </ul>


           <motion.button
            className="mt-8 btn-primary rounded-full text-white  "
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Become a Partner
          </motion.button>

        </div>
      </section>

      
    </div>
  );
};

export default Volunteer;

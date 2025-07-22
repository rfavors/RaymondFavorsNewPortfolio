import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import profileImage from "@assets/3dPixarOFmeInwhiteSuitTransparentbkgrnd_1753141930596.png";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
              The <span className="neon-cyan">Geektrepreneur</span>
            </h2>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                From bootstrapped hustle to digital empire builder, I've navigated the convergence of technology and entrepreneurship for over a decade. As a visionary geek and AI systems architect, I transform complex business challenges into streamlined, automated solutions.
              </p>
              <p>
                My journey spans from grassroots startups to enterprise-level implementations, always with one mission: making advanced technology accessible and profitable for forward-thinking entrepreneurs.
              </p>
              <motion.div
                className="grid grid-cols-2 gap-8 mt-12"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="text-center">
                  <motion.div
                    className="text-4xl font-bold neon-cyan mb-2"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 }}
                  >
                    500+
                  </motion.div>
                  <div className="text-gray-400">Businesses Transformed</div>
                </div>
                <div className="text-center">
                  <motion.div
                    className="text-4xl font-bold neon-purple mb-2"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 }}
                  >
                    $50M+
                  </motion.div>
                  <div className="text-gray-400">Revenue Generated</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div
            className="order-1 lg:order-2 text-center"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="w-80 h-80 rounded-full mx-auto border-4 border-neon-cyan/30 shadow-2xl overflow-hidden bg-gradient-to-br from-gray-100/10 to-gray-200/10 relative"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(0, 255, 255, 0.3)",
                  "0 0 40px rgba(0, 255, 255, 0.6)",
                  "0 0 20px rgba(0, 255, 255, 0.3)",
                ],
              }}
              transition={{
                boxShadow: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            >
              <motion.img
                src={profileImage}
                alt="Raymond E. Favors - Professional Portrait"
                className="absolute object-cover"
                style={{ 
                  width: '120%',
                  height: '120%',
                  top: '30px',
                  left: '-20px',
                  objectPosition: 'center top'
                }}
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  scale: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              />
            </motion.div>
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="flex justify-center space-x-6">
                <motion.a
                  href="https://www.linkedin.com/in/raymond-favors-81b77580/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-neon-cyan transition-colors text-2xl"
                  whileHover={{ scale: 1.2 }}
                >
                  <i className="fab fa-linkedin"></i>
                </motion.a>
                <motion.a
                  href="https://www.facebook.com/profile.php?id=61574957735101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-neon-cyan transition-colors text-2xl"
                  whileHover={{ scale: 1.2 }}
                >
                  <i className="fab fa-facebook"></i>
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/thegeektrepreneur/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-neon-cyan transition-colors text-2xl"
                  whileHover={{ scale: 1.2 }}
                >
                  <i className="fab fa-instagram"></i>
                </motion.a>
                <motion.a
                  href="https://x.com/Koollbreezze"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-neon-cyan transition-colors text-2xl"
                  whileHover={{ scale: 1.2 }}
                >
                  <i className="fab fa-twitter"></i>
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

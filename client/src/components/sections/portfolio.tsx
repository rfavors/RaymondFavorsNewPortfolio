import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const portfolioItems = [
    {
      title: "AI Analytics Dashboard",
      description: "Real-time business intelligence platform with predictive analytics",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      color: "neon-cyan"
    },
    {
      title: "Automation Workflow",
      description: "End-to-end process automation reducing manual work by 80%",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      color: "neon-purple"
    },
    {
      title: "AI E-commerce Platform",
      description: "Intelligent product recommendations increasing sales by 180%",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      color: "electric-blue"
    },
    {
      title: "Smart CRM System",
      description: "Customer relationship management with AI-driven insights",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      color: "neon-cyan"
    },
    {
      title: "Content Marketing Suite",
      description: "AI-powered content creation and distribution platform",
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      color: "neon-purple"
    },
    {
      title: "AI Mobile Application",
      description: "Cross-platform mobile app with machine learning features",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      color: "electric-blue"
    }
  ];

  return (
    <section id="portfolio" className="py-24 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            Portfolio <span className="neon-cyan">Showcase</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A glimpse into successful projects and transformative solutions delivered across various industries
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-gray-700/20 hover:border-opacity-60 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                whileHover={{ scale: 1.1 }}
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <motion.div
                className="absolute bottom-4 left-4 right-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm">
                  {item.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
        
        {/* Skool Community Section */}
        <motion.div
          className="mt-24 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-3xl border border-neon-cyan/20 p-12 backdrop-blur-sm">
            <motion.div
              className="mb-8"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-display text-3xl md:text-4xl font-bold mb-6 text-white">
                Join the <span className="neon-cyan">Geektrepreneur Academy</span>
              </h3>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                The Tree of Justice - HQ for Digital rebels, A.I. tinkers, and Code slingers. Connect with like-minded entrepreneurs and master cutting-edge AI strategies. The Geeks Shall Inherit the Work!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
                <div className="flex items-center text-neon-cyan">
                  <i className="fas fa-users mr-2"></i>
                  <span className="font-semibold">Private Community</span>
                </div>
                <div className="flex items-center text-neon-purple">
                  <i className="fas fa-dollar-sign mr-2"></i>
                  <span className="font-semibold">$29/month</span>
                </div>
                <div className="flex items-center text-electric-blue">
                  <i className="fas fa-code mr-2"></i>
                  <span className="font-semibold">AI & Code Training</span>
                </div>
              </div>
            </motion.div>
            
            <motion.a
               href="https://www.skool.com/the-geektrepreneurs-6291"
               target="_blank"
               rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-neon-cyan to-electric-blue text-deep-black px-10 py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-neon-cyan/25 transition-all duration-300 transform hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <i className="fas fa-graduation-cap mr-3"></i>
              Join Geektrepreneur Academy
              <i className="fas fa-external-link-alt ml-3 text-sm"></i>
            </motion.a>
            
            <p className="text-sm text-gray-400 mt-4">
              Free to join • Instant access • No spam, just value
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

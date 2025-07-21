import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Ecosystem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const brands = [
    {
      name: "The Geektrepreneur",
      url: "https://thegeektrepreneur.com",
      icon: "fas fa-user-tie",
      description: "Central platform for entrepreneurial insights, AI strategies, and business transformation content.",
      color: "neon-cyan",
      label: "Main Hub"
    },
    {
      name: "Smart CRM Suite",
      url: "https://smartcrmsuite.com",
      icon: "fas fa-users",
      description: "Intelligent customer relationship management with AI-powered insights and automation.",
      color: "neon-purple",
      label: "Customer Management"
    },
    {
      name: "The SEO Fixer",
      url: "https://theseofixer.com",
      icon: "fas fa-search",
      description: "Advanced SEO tools and strategies to dominate search rankings and drive organic traffic.",
      color: "electric-blue",
      label: "SEO Optimization"
    },
    {
      name: "Geek Mail Pro",
      url: "https://geekmailpro.com",
      icon: "fas fa-envelope",
      description: "Professional email marketing platform with AI-powered personalization and automation.",
      color: "neon-cyan",
      label: "Email Marketing"
    },
    {
      name: "Niche Nabber",
      url: "https://nichenabber.com",
      icon: "fas fa-bullseye",
      description: "Advanced market research and niche identification tools for profitable business opportunities.",
      color: "neon-purple",
      label: "Market Research"
    },
    {
      name: "Slangtrepreneur",
      url: "https://slangtrepreneur.com",
      icon: "fas fa-comments",
      description: "Cultural insights and trend analysis for entrepreneurs targeting diverse markets and communities.",
      color: "electric-blue",
      label: "Culture & Trends"
    }
  ];

  return (
    <section id="ecosystem" className="py-24 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            Brand <span className="neon-cyan">Ecosystem</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A comprehensive suite of specialized platforms and tools designed to empower your digital transformation
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {brands.map((brand, index) => (
            <motion.a
              key={brand.name}
              href={brand.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-gradient-to-br from-deep-black to-dark-charcoal border border-gray-700/30 rounded-2xl p-8 hover:border-opacity-60 transition-all duration-300 block"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center mb-6">
                <motion.div
                  className={`w-12 h-12 bg-${brand.color} rounded-xl flex items-center justify-center mr-4`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <i className={`${brand.icon} text-xl ${brand.color === 'neon-cyan' ? 'text-deep-black' : 'text-white'}`}></i>
                </motion.div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {brand.name}
                  </h3>
                  <p className={`${brand.color} text-sm`}>
                    {brand.label}
                  </p>
                </div>
              </div>
              
              <p className="text-gray-300 text-sm mb-4">
                {brand.description}
              </p>
              
              <div className={`${brand.color} text-sm font-semibold group-hover:text-white transition-colors`}>
                Visit Platform <i className="fas fa-external-link-alt ml-2"></i>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

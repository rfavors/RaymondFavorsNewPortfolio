import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: "fas fa-robot",
      title: "AI Business Consulting",
      description: "Strategic AI implementation roadmaps tailored to your industry, helping you identify opportunities and mitigate risks in the AI-driven economy.",
      color: "neon-cyan",
      bgColor: "from-neon-cyan to-electric-blue"
    },
    {
      icon: "fas fa-cogs",
      title: "Automation Strategy",
      description: "End-to-end automation solutions that eliminate repetitive tasks, reduce human error, and scale your operations exponentially.",
      color: "neon-purple",
      bgColor: "from-neon-purple to-neon-cyan"
    },
    {
      icon: "fas fa-tools",
      title: "AI Tools Setup",
      description: "Complete implementation of AI-powered tools and platforms, from ChatGPT integrations to custom machine learning models.",
      color: "electric-blue",
      bgColor: "from-electric-blue to-neon-purple"
    },
    {
      icon: "fas fa-chart-line",
      title: "Content & Funnel Optimization",
      description: "AI-driven content creation and conversion funnel optimization that turns prospects into customers with precision targeting.",
      color: "neon-cyan",
      bgColor: "from-neon-cyan to-neon-purple"
    },
    {
      icon: "fas fa-rocket",
      title: "Digital Product Development",
      description: "Full-stack development of AI-enhanced digital products, SaaS platforms, and innovative solutions that generate recurring revenue.",
      color: "neon-purple",
      bgColor: "from-neon-purple to-electric-blue"
    },
    {
      icon: "fas fa-bullhorn",
      title: "Online Marketing",
      description: "Comprehensive digital marketing strategies including social media marketing campaigns and professional video ad creation to maximize your brand reach and engagement.",
      color: "electric-blue",
      bgColor: "from-electric-blue to-neon-cyan"
    }
  ];

  return (
    <section id="services" className="py-24 bg-dark-charcoal relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            AI Services & <span className="neon-purple">Solutions</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Cutting-edge AI strategies designed to revolutionize your business operations and accelerate growth
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative bg-deep-black/50 backdrop-blur-lg border border-gray-700/30 rounded-2xl p-8 hover:border-opacity-60 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${service.bgColor} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`}></div>
              
              <div className="relative z-10">
                <motion.div
                  className={`w-16 h-16 bg-gradient-to-r ${service.bgColor} rounded-2xl flex items-center justify-center mb-6`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <i className={`${service.icon} text-2xl text-deep-black`}></i>
                </motion.div>
                
                <h3 className="font-display text-2xl font-bold mb-4 text-white">
                  {service.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

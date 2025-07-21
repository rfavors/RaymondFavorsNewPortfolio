import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CEO, TechStartup Inc",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b68997e7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
      content: "Raymond's AI automation strategy increased our operational efficiency by 300% while reducing costs by 40%. His insights into emerging technologies gave us a competitive edge we never thought possible.",
      color: "neon-cyan"
    },
    {
      name: "Marcus Rodriguez",
      role: "Founder, Digital Ventures",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
      content: "Working with Raymond was transformative. His systematic approach to AI implementation helped us scale from $100K to $2.5M in annual revenue within 18 months. Absolutely game-changing.",
      color: "neon-purple"
    },
    {
      name: "Jessica Park",
      role: "CMO, Innovation Labs",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
      content: "Raymond's content optimization and AI-driven marketing funnels improved our conversion rates by 250%. His strategic vision helped us stay ahead of industry trends and dominate our market.",
      color: "electric-blue"
    }
  ];

  const stats = [
    { value: "95%", label: "Client Satisfaction", color: "neon-cyan" },
    { value: "300%", label: "Average ROI Increase", color: "neon-purple" },
    { value: "72hrs", label: "Average Response Time", color: "electric-blue" },
    { value: "24/7", label: "Support Available", color: "neon-cyan" }
  ];

  return (
    <section id="testimonials" className="py-24 bg-dark-charcoal relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            Client <span className="neon-purple">Results</span> & Testimonials
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real transformations from businesses that embraced the future of AI-powered operations
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="bg-deep-black/70 backdrop-blur-lg border border-gray-700/20 rounded-2xl p-8"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.avatar}
                  alt={`${testimonial.name} - ${testimonial.role}`}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-white">{testimonial.name}</h4>
                  <p className={`text-sm ${testimonial.color}`}>{testimonial.role}</p>
                </div>
              </div>
              
              <div className="mb-4">
                <div className={`flex ${testimonial.color} mb-2`}>
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star"></i>
                  ))}
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed text-sm">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          className="grid md:grid-cols-4 gap-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
            >
              <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

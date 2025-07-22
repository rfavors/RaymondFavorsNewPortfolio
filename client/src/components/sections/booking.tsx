import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Booking() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: "fas fa-clock",
      text: "60-minute deep dive consultation"
    },
    {
      icon: "fas fa-video",
      text: "Virtual meeting via Zoom/Teams"
    },
    {
      icon: "fas fa-chart-line",
      text: "Custom AI strategy roadmap"
    },
    {
      icon: "fas fa-handshake",
      text: "No-commitment initial consultation"
    }
  ];

  const coverage = [
    "• Current business challenges and opportunities",
    "• AI implementation strategy for your industry",
    "• ROI projections and timeline estimates",
    "• Next steps for digital transformation"
  ];

  return (
    <section id="contact" className="py-24 bg-dark-charcoal relative" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            Book Your <span className="neon-cyan">Consultation</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to transform your business with AI? Let's discuss your vision and create a roadmap to success.
          </p>
        </motion.div>
        
        <motion.div
          className="bg-deep-black/70 backdrop-blur-lg border border-neon-cyan/20 rounded-3xl p-8 lg:p-12"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="font-display text-2xl font-bold mb-6 text-white">
                Schedule Your Strategy Session
              </h3>
              
              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.text}
                    className="flex items-center text-gray-300"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  >
                    <i className={`${feature.icon} text-neon-cyan mr-3`}></i>
                    <span>{feature.text}</span>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                className="bg-gradient-to-r from-neon-cyan/10 to-electric-blue/10 rounded-xl p-6 border border-neon-cyan/20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <h4 className="font-semibold neon-cyan mb-2">What We'll Cover:</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  {coverage.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.3, delay: 1 + index * 0.1 }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="bg-white rounded-2xl p-8 text-center">
                <div className="text-gray-600 mb-4">
                  <motion.i
                    className="fas fa-calendar-alt text-4xl mb-4 neon-cyan"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  ></motion.i>
                  <h4 className="font-bold text-xl text-gray-800 mb-2">Book Your Time Slot</h4>
                  <p className="text-gray-600 mb-4">Choose a time that works best for you</p>
                  
                  <motion.a
                    href="https://calendly.com/rfavors"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-gradient-to-r from-neon-cyan to-electric-blue text-deep-black py-2 px-6 rounded-lg font-semibold transition-all duration-300 mb-4"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book Now!
                  </motion.a>
                </div>
                
                <div className="space-y-4">
                  <motion.a
                    href="https://calendly.com/rfavors"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-gradient-to-r from-neon-cyan to-electric-blue text-deep-black py-3 px-6 rounded-xl font-semibold transition-all duration-300 text-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Schedule on Calendly
                  </motion.a>
                  <p className="text-sm text-gray-500">
                    Available Monday-Friday, 9AM-6PM EST
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

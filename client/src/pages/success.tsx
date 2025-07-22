import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useEffect } from "react";

export default function Success() {
  const [location] = useLocation();
  
  useEffect(() => {
    // Check if we should redirect to Calendly
    const searchParams = new URLSearchParams(location.split('?')[1] || '');
    const shouldRedirect = searchParams.get('redirect') === 'calendly';
    
    if (shouldRedirect) {
      // Show success message briefly, then redirect to Calendly
      const timer = setTimeout(() => {
        window.location.href = "https://calendly.com/rfavors";
      }, 3000); // 3 second delay to show success message
      
      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-deep-black">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-deep-black via-dark-charcoal to-deep-black"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.1),transparent_70%)]"></div>
      
      <div className="relative z-10 container mx-auto px-6 py-12 flex items-center justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-8"
          >
            <div className="w-24 h-24 bg-gradient-to-r from-neon-cyan to-electric-blue rounded-full flex items-center justify-center mx-auto">
              <i className="fas fa-check text-4xl text-deep-black"></i>
            </div>
          </motion.div>

          {/* Success Message */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Payment Successful!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-xl text-gray-300 mb-8"
          >
            Thank you for booking your Premium A.I. Deep Dive Consultation!
          </motion.p>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-gradient-to-r from-neon-purple/20 to-electric-blue/20 border border-neon-purple rounded-xl p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-neon-purple mb-4">Redirecting to Calendly...</h2>
            <div className="space-y-4 text-left">
              <div className="flex items-start">
                <i className="fas fa-calendar-alt text-neon-cyan mt-1 mr-3"></i>
                <div>
                  <h3 className="font-semibold text-white">Schedule Your Session Now</h3>
                  <p className="text-gray-300">You'll be redirected to Calendly in a few seconds to book your preferred time slot.</p>
                </div>
              </div>
              <div className="flex items-start">
                <i className="fas fa-envelope text-neon-cyan mt-1 mr-3"></i>
                <div>
                  <h3 className="font-semibold text-white">Email Confirmation</h3>
                  <p className="text-gray-300">You'll receive a payment confirmation email within 15 minutes.</p>
                </div>
              </div>
              <div className="flex items-start">
                <i className="fas fa-clipboard-list text-neon-cyan mt-1 mr-3"></i>
                <div>
                  <h3 className="font-semibold text-white">What's Included</h3>
                  <p className="text-gray-300">1-hour consultation + written action plan + tools checklist.</p>
                </div>
              </div>
            </div>

            {/* Manual Calendly Button */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-400 mb-3">Not redirected automatically?</p>
              <motion.a
                href="https://calendly.com/rfavors"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-neon-cyan to-electric-blue text-deep-black py-2 px-6 rounded-lg font-semibold transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Click Here to Schedule
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mb-8"
          >
            <p className="text-gray-300 mb-4">
              Questions? Contact Raymond directly:
            </p>
            <div className="flex justify-center space-x-6">
              <a href="mailto:raymond@thegeektrepreneur.com" className="text-neon-cyan hover:text-electric-blue transition-colors">
                <i className="fas fa-envelope mr-2"></i>
                raymond@thegeektrepreneur.com
              </a>
              <a href="tel:866-358-3662" className="text-neon-cyan hover:text-electric-blue transition-colors">
                <i className="fas fa-phone mr-2"></i>
                866-358-3662
              </a>
            </div>
          </motion.div>

          {/* Return Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            <Link href="/">
              <motion.button
                className="bg-gradient-to-r from-neon-cyan to-electric-blue text-deep-black py-3 px-8 rounded-xl font-bold text-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Return to Portfolio
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
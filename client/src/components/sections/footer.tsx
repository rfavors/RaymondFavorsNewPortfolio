import { motion } from "framer-motion";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const quickLinks = [
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "ecosystem", label: "Brand Ecosystem" },
    { id: "testimonials", label: "Client Results" },
    { id: "contact", label: "Book Consultation" },
  ];

  const socialLinks = [
    { icon: "fab fa-linkedin", href: "https://www.linkedin.com/in/raymond-favors-81b77580/", label: "LinkedIn" },
    { icon: "fab fa-facebook", href: "https://www.facebook.com/profile.php?id=61574957735101", label: "Facebook" },
    { icon: "fab fa-instagram", href: "https://www.instagram.com/thegeektrepreneur/", label: "Instagram" },
    { icon: "fab fa-twitter", href: "https://x.com/Koollbreezze", label: "X (Twitter)" },
  ];

  const contactInfo = [
    { icon: "fas fa-envelope", text: "raymond@thegeektrepreneur.com" },
    { icon: "fas fa-phone", text: "866-358-3662" },
    { icon: "fas fa-map-marker-alt", text: "Available Worldwide" },
  ];

  return (
    <footer className="bg-deep-black border-t border-neon-cyan/20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="font-display text-2xl font-bold neon-cyan mb-4">
              Raymond E. Favors
            </div>
            <p className="text-gray-300 text-sm mb-6 max-w-md">
              Future-Ready Business Architect specializing in AI-powered strategies, automation, and digital transformation for forward-thinking entrepreneurs.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-neon-cyan transition-colors text-xl"
                  whileHover={{ scale: 1.2 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <i className={social.icon}></i>
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <motion.button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-neon-cyan transition-colors text-left"
                    whileHover={{ x: 5 }}
                  >
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h4 className="font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm">
              {contactInfo.map((info, index) => (
                <motion.li
                  key={index}
                  className="text-gray-400"
                  whileHover={{ x: 5 }}
                >
                  <i className={`${info.icon} text-neon-cyan mr-2`}></i>
                  {info.text}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
        
        <motion.div
          className="border-t border-neon-cyan/20 mt-12 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-gray-400 text-sm">
            © 2024 Raymond E. Favors. All rights reserved. | 
            <span className="neon-cyan"> The Geektrepreneur</span> | 
            Future-Ready Business Architecture
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

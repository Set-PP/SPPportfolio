import { motion } from "framer-motion";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-4" data-testid="footer-title">Set P.</h3>
          <p className="text-primary-foreground/80 mb-6">
            Architectural Designer & 3D Visualization Specialist
          </p>
          <div className="flex justify-center space-x-6 mb-8 flex-wrap">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-primary-foreground/80 hover:text-accent transition-colors duration-300"
                data-testid={`footer-link-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="border-t border-primary-foreground/20 pt-8">
            <p className="text-primary-foreground/60" data-testid="footer-copyright">
              &copy; 2024 Set P. All rights reserved. | Designed with passion for
              architectural excellence
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

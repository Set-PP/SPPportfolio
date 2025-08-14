import { motion } from "framer-motion";
import {
  Compass,
  Box,
  Home,
  Wrench,
  Palette,
  Video,
  Check,
} from "lucide-react";
import { profileConfig } from "@/config/profile";

export default function ServicesSection() {
  const services = [
    {
      icon: Compass,
      ...profileConfig.services.servicesList[0],
    },
    {
      icon: Box,
      ...profileConfig.services.servicesList[1],
    },
    {
      icon: Home,
      ...profileConfig.services.servicesList[2],
    },
    {
      icon: Wrench,
      ...profileConfig.services.servicesList[3],
    },
    {
      icon: Palette,
      ...profileConfig.services.servicesList[4],
    },
    {
      icon: Video,
      ...profileConfig.services.servicesList[5],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="services" className="py-20" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-primary mb-4" data-testid="services-title">
            {profileConfig.services.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {profileConfig.services.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group service-card"
              data-testid={`service-card-${index}`}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="text-accent text-4xl mb-6"
              >
                <service.icon />
              </motion.div>
              <h3 className="text-xl font-semibold text-primary mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6">{service.description}</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <Check className="text-accent mr-2" size={16} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

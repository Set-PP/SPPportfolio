import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function PortfolioSection() {
  const portfolioProjects = [
    {
      id: 1,
      title: "4D X8D Contemporary Residential Building",
      description:
        "A stunning contemporary residential project featuring modern architectural elements and sustainable design principles.",
      image:
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Residential", "Contemporary", "3D Modeling"],
    },
    {
      id: 2,
      title: "2.5 Story Residential Project",
      description:
        "An innovative multi-level residential design that maximizes space efficiency while maintaining aesthetic appeal.",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Multi-Story", "Residential", "Space Planning"],
    },
    {
      id: 3,
      title: "PROJECT NANSHAE (22 x40')",
      description:
        "A compact yet comprehensive residential project designed to maximize functionality within limited space constraints.",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Compact Design", "Residential", "Efficient Layout"],
    },
    {
      id: 4,
      title: "Luxury Villa Resort",
      description:
        "Exclusive residential complex featuring luxury amenities and breathtaking architectural design.",
      image:
        "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Luxury", "Resort", "3D Rendering"],
    },
    {
      id: 5,
      title: "Minimalist Apartments",
      description:
        "A modern apartment complex emphasizing clean lines and minimalist design principles.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Minimalist", "Apartments", "Modern"],
    },
    {
      id: 6,
      title: "Urban Townhouses",
      description:
        "Contemporary townhouse development designed for urban living with modern amenities.",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Urban", "Townhouses", "Development"],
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
    <section
      id="portfolio"
      className="py-20 bg-muted/30"
      data-testid="portfolio-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-primary mb-4" data-testid="portfolio-title">
            Portfolio
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore my latest architectural projects and 3D visualizations
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {portfolioProjects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group portfolio-card"
              data-testid={`portfolio-card-${index}`}
            >
              <div className="relative overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-500"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"
                >
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-lg font-semibold mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm">{project.description}</p>
                  </div>
                </motion.div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-primary mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className="bg-accent/10 text-accent"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300"
            data-testid="view-all-projects-button"
          >
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

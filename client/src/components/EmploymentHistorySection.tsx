import { motion } from "framer-motion";
import { Building, Compass, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function EmploymentHistorySection() {
  const employmentHistory = [
    {
      icon: Building,
      title: "Founder | ZawG Design Studio",
      duration: "February 2019 - Present",
      description:
        "As the founder of Zaw G Design Studio, I have successfully delivered over 200 architectural designs and high-quality renderings alongside my expert team. With our extensive experience and skilled professionals, we are committed to providing exceptional projects that exceed client expectations.",
      tags: ["Leadership", "Project Management", "Team Building"],
      current: true,
    },
    {
      icon: Compass,
      title: "Architectural Designer | Zaw G",
      duration: "February 2019 - Present",
      description:
        "As a Designer and Drafter I created over 200 Residential Design for Construction Company, B2B Projects and Freelance.",
      tags: ["Residential Design", "B2B Projects", "Freelance"],
      current: true,
    },
    {
      icon: Rocket,
      title: "Founder | Zaw G Design Studio",
      duration: "February 2018 - Present",
      description:
        "Established the foundation of my architectural design practice, focusing on residential projects and building a strong client base through quality work and professional service.",
      tags: ["Startup", "Business Development", "Client Relations"],
      current: false,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      className="py-20 bg-muted/30"
      data-testid="employment-history-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-primary mb-4" data-testid="employment-title">
            Employment History
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional journey and career progression
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-accent hidden md:block"></div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-12"
            >
              {employmentHistory.map((job, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative flex items-start space-x-6"
                  data-testid={`employment-item-${index}`}
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold z-10 ${
                      job.current ? "bg-accent" : "bg-muted-foreground"
                    }`}
                  >
                    <job.icon />
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="flex-1"
                  >
                    <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-2 flex-col sm:flex-row gap-2">
                          <h3 className="text-xl font-semibold text-primary">
                            {job.title}
                          </h3>
                          <span
                            className={`font-medium text-sm ${
                              job.current ? "text-accent" : "text-muted-foreground"
                            }`}
                          >
                            {job.duration}
                          </span>
                        </div>
                        <p className="text-muted-foreground mb-4">
                          {job.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {job.tags.map((tag, tagIndex) => (
                            <Badge
                              key={tagIndex}
                              variant="secondary"
                              className={
                                job.current
                                  ? "bg-accent/10 text-accent"
                                  : "bg-muted text-muted-foreground"
                              }
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

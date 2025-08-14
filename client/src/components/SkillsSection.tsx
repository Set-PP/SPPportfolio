import { motion } from "framer-motion";

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Design Software",
      skills: [
        { name: "Autodesk AutoCAD", level: 95 },
        { name: "SketchUp", level: 90 },
        { name: "Lumion", level: 88 },
      ],
    },
    {
      title: "Specializations",
      skills: [
        { name: "Architectural Design", level: 95 },
        { name: "Residential Design", level: 92 },
        { name: "Interior Design", level: 85 },
      ],
    },
    {
      title: "Technical Skills",
      skills: [
        { name: "Construction", level: 90 },
        { name: "3D Modeling", level: 93 },
        { name: "Visualization", level: 91 },
      ],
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

  const categoryVariants = {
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
    <section className="py-20" data-testid="skills-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-primary mb-4" data-testid="skills-title">
            Skills & Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive technical skills across architectural design and
            visualization
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={categoryVariants}
              className="space-y-6"
              data-testid={`skill-category-${categoryIndex}`}
            >
              <h3 className="text-xl font-semibold text-primary">
                {category.title}
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-primary font-medium">
                        {skill.name}
                      </span>
                      <span className="text-accent text-sm">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.3 + skillIndex * 0.1,
                          ease: "easeOut",
                        }}
                        className="skill-progress"
                        data-testid={`skill-progress-${categoryIndex}-${skillIndex}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

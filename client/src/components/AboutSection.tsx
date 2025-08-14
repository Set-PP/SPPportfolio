import { motion } from "framer-motion";
import { GraduationCap, Languages, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutSection() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <section
      id="about"
      className="py-20 bg-muted/30"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-primary mb-4" data-testid="about-title">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about transforming architectural concepts into stunning
            visual experiences
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-12"
        >
          {/* Education Card */}
          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-8">
                <div className="text-accent text-3xl mb-4">
                  <GraduationCap />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4" data-testid="education-title">
                  Education
                </h3>
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">
                    Bachelor of Engineering (BEng)
                  </h4>
                  <p className="text-muted-foreground">Civil Engineering</p>
                  <p className="text-muted-foreground">
                    Technological University (Kyaukse)
                  </p>
                  <p className="text-sm text-accent">2009-2019</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Languages Card */}
          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-8">
                <div className="text-accent text-3xl mb-4">
                  <Languages />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4" data-testid="languages-title">
                  Languages
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-primary">Burmese</span>
                      <span className="text-accent text-sm">Native</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="skill-progress"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-primary">English</span>
                      <span className="text-accent text-sm">Conversational</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "80%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.7 }}
                        className="skill-progress"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Experience Card */}
          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-8">
                <div className="text-accent text-3xl mb-4">
                  <Briefcase />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4" data-testid="experience-title">
                  Experience
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-primary">
                      Founder & Designer
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      ZawG Design Studio
                    </p>
                    <p className="text-accent text-sm">2018 - Present</p>
                  </div>
                  <div className="border-l-2 border-accent pl-4">
                    <p className="text-muted-foreground text-sm">
                      Successfully delivered over 200 architectural designs and
                      high-quality renderings alongside my expert team.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

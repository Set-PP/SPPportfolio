import { motion } from "framer-motion";
import { MapPin, Clock, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profileConfig } from "@/config/profile";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="pt-16 min-h-screen flex items-center justify-center relative overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={profileConfig.hero.backgroundImage}
          alt="Professional designer workspace"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/90"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Location and Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-4 text-sm text-muted-foreground"
            >
              <div className="flex items-center space-x-2">
                <MapPin className="text-accent" size={16} />
                <span>{profileConfig.personal.location}</span>
              </div>
              <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full">
                Available
              </span>
              <Button variant="ghost" size="sm" className="p-1 h-auto">
                <Share2 size={16} />
              </Button>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl lg:text-6xl font-bold text-primary leading-tight"
              data-testid="hero-title"
            >
              {profileConfig.hero.headline}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-muted-foreground leading-relaxed max-w-2xl"
              data-testid="hero-description"
            >
              {profileConfig.hero.description}
            </motion.p>

            {/* Rate and Availability */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-6"
            >
              <div className="flex items-center space-x-2">
                <span className="text-3xl font-bold text-accent">{profileConfig.personal.rate}</span>
                <span className="text-muted-foreground">/hr</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Clock className="text-accent" size={20} />
                <span>{profileConfig.personal.availability}</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex space-x-4"
            >
              <Button
                size="lg"
                onClick={() => scrollToSection("portfolio")}
                className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                data-testid="view-portfolio-button"
              >
                View Portfolio
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                data-testid="contact-me-button"
              >
                Contact Me
              </Button>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-80 h-80 mx-auto">
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/40 rounded-full"
              />
              <img
                src={profileConfig.personal.profileImage}
                alt={`${profileConfig.personal.name} - Professional Headshot`}
                className="relative z-10 w-72 h-72 rounded-full object-cover shadow-2xl mx-auto mt-4 ml-4"
                data-testid="profile-image"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Profile Configuration - Edit this file to update all content on your portfolio website

export const profileConfig = {
  // Personal Information
  personal: {
    name: "Set Paing Phyo",
    title: "Architectural Designer & 3D Visualization",
    location: "Baga 84 Sel baung Street Bawgawaddy, Bawgawaddy Quarter, Kyaukse, 05151, Burma(Myanmar)",
    email: "setpaingphyo2010@gmail.com",
    phone: "+959976916333",
    rate: "$20.00",
    availability: "More than 30 hrs/week",
    profileImage: "/assets/profile.png",
    socialLinks: {
      facebook: "https://www.facebook.com/set.paingphyo.49534/",
      linkedin: "https://www.facebook.com/set.paingphyo.49534/",
      instagram: "https://www.facebook.com/set.paingphyo.49534/",
      twitter: "https://www.facebook.com/set.paingphyo.49534/"
    },
    // To use your own profile photo, replace the URL above with your image URL
    // Or upload your photo to attached_assets folder and use: import profileImg from "@assets/your-photo.jpg"
  },

  // Hero Section
  hero: {
    headline: "Architectural Designer & 3D Visualization",
    description: "I'm a passionate designer with expertise in creating stunning 3D models and architectural visualizations that bring design concepts to life. With a keen eye for detail and a deep understanding of spatial design principles, I transform architectural ideas into photorealistic renderings and immersive 3D experiences.",
    backgroundImage: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  },

  // About Section
  about: {
    title: "About Me",
    subtitle: "Passionate about transforming architectural concepts into stunning visual experiences",
    education: {
      degree: "Bachelor of Engineering (BEng)",
      field: "Civil Engineering",
      institution: "Technological University (Kyaukse)",
      years: "2009-2019"
    },
    languages: [
      { name: "Burmese", level: "Native", percentage: 100 },
      { name: "English", level: "Conversational", percentage: 80 }
    ],
    experience: {
      position: "Founder & Designer",
      company: "ZawG Design Studio",
      duration: "2018 - Present",
      description: "Successfully delivered over 200 architectural designs and high-quality renderings alongside my expert team."
    }
  },

  // Services Section
  services: {
    title: "My Core Services",
    subtitle: "Comprehensive architectural design solutions from concept to visualization",
    servicesList: [
      {
        title: "Architectural Design & Planning",
        description: "Complete architectural design solutions from initial concept development to detailed construction drawings and planning documentation.",
        features: ["Concept Development", "Technical Drawings", "Planning Applications"]
      },
      {
        title: "3D Modeling & Visualization",
        description: "High-quality 3D models and photorealistic renderings that bring your architectural concepts to life with stunning detail.",
        features: ["3D Modeling", "Photorealistic Rendering", "Virtual Walkthroughs"]
      },
      {
        title: "Residential Design",
        description: "Specialized in residential architecture from single-family homes to multi-story residential complexes with modern design principles.",
        features: ["Single-Family Homes", "Multi-Story Buildings", "Interior Layout"]
      },
      {
        title: "Construction Documentation",
        description: "Comprehensive construction drawings and documentation to ensure seamless project execution and building compliance.",
        features: ["Working Drawings", "Specifications", "Code Compliance"]
      },
      {
        title: "Interior Design",
        description: "Complete interior design solutions that harmonize functionality and aesthetics to create inspiring living and working spaces.",
        features: ["Space Planning", "Material Selection", "Furniture Layout"]
      },
      {
        title: "Animation & Presentation",
        description: "Dynamic architectural animations and professional presentations that effectively communicate your design vision to clients and stakeholders.",
        features: ["3D Animations", "Fly-through Videos", "Presentation Design"]
      }
    ]
  },

  // Portfolio Section
  portfolio: {
    title: "Portfolio",
    subtitle: "Explore my latest architectural projects and 3D visualizations",
    projects: [
      {
        title: "4D X8D Contemporary Residential Building",
        description: "A stunning contemporary residential project featuring modern architectural elements and sustainable design principles.",
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        tags: ["Residential", "Contemporary", "3D Modeling"]
      },
      {
        title: "2.5 Story Residential Project",
        description: "An innovative multi-level residential design that maximizes space efficiency while maintaining aesthetic appeal.",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        tags: ["Multi-Story", "Residential", "Space Planning"]
      },
      {
        title: "PROJECT NANSHAE (22 x40')",
        description: "A compact yet comprehensive residential project designed to maximize functionality within limited space constraints.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        tags: ["Compact Design", "Residential", "Efficient Layout"]
      },
      {
        title: "Luxury Villa Resort",
        description: "Exclusive residential complex featuring luxury amenities and breathtaking architectural design.",
        image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        tags: ["Luxury", "Resort", "3D Rendering"]
      },
      {
        title: "Minimalist Apartments",
        description: "A modern apartment complex emphasizing clean lines and minimalist design principles.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        tags: ["Minimalist", "Apartments", "Modern"]
      },
      {
        title: "Urban Townhouses",
        description: "Contemporary townhouse development designed for urban living with modern amenities.",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        tags: ["Urban", "Townhouses", "Development"]
      }
    ]
  },

  // Skills Section
  skills: {
    title: "Skills & Expertise",
    subtitle: "Comprehensive technical skills across architectural design and visualization",
    categories: [
      {
        title: "Design Software",
        skills: [
          { name: "Autodesk AutoCAD", level: 95 },
          { name: "SketchUp", level: 90 },
          { name: "Lumion", level: 88 }
        ]
      },
      {
        title: "Specializations",
        skills: [
          { name: "Architectural Design", level: 95 },
          { name: "Residential Design", level: 92 },
          { name: "Interior Design", level: 85 }
        ]
      },
      {
        title: "Technical Skills",
        skills: [
          { name: "Construction", level: 90 },
          { name: "3D Modeling", level: 93 },
          { name: "Visualization", level: 91 }
        ]
      }
    ]
  },

  // Employment History
  employment: {
    title: "Employment History",
    subtitle: "Professional journey and career progression",
    history: [
      {
        title: "Founder | ZawG Design Studio",
        duration: "February 2019 - Present",
        description: "As the founder of Zaw G Design Studio, I have successfully delivered over 200 architectural designs and high-quality renderings alongside my expert team. With our extensive experience and skilled professionals, we are committed to providing exceptional projects that exceed client expectations.",
        tags: ["Leadership", "Project Management", "Team Building"],
        current: true
      },
      {
        title: "Architectural Designer | Zaw G",
        duration: "February 2019 - Present",
        description: "As a Designer and Drafter I created over 200 Residential Design for Construction Company, B2B Projects and Freelance.",
        tags: ["Residential Design", "B2B Projects", "Freelance"],
        current: true
      },
      {
        title: "Founder | Zaw G Design Studio",
        duration: "February 2018 - Present",
        description: "Established the foundation of my architectural design practice, focusing on residential projects and building a strong client base through quality work and professional service.",
        tags: ["Startup", "Business Development", "Client Relations"],
        current: false
      }
    ]
  },

  // Contact Information
  contact: {
    title: "Get In Touch",
    subtitle: "Ready to bring your architectural vision to life? Let's discuss your project",
    info: [
      {
        title: "Email",
        value: "setpaingphyo2010@gmail.com"
      },
      {
        title: "Phone",
        value: "+959976916333"
      },
      {
        title: "Location",
        value: "Baga 84 Sel baung Street Bawgawaddy, Bawgawaddy Quarter, Kyaukse, 05151, Burma(Myanmar)"
      },
      {
        title: "Availability",
        value: "More than 30 hrs/week"
      },
      {
        title: "Hourly Rate",
        value: "$20.00/hr"
      },
      {
        title: "Languages",
        value: "English (Conversational), Burmese (Native)"
      }
    ],
    form: {
      title: "Send Me a Message",
      projectTypes: [
        { value: "residential", label: "Residential Design" },
        { value: "visualization", label: "3D Visualization" },
        { value: "planning", label: "Architectural Planning" },
        { value: "interior", label: "Interior Design" },
        { value: "documentation", label: "Construction Documentation" }
      ]
    },
    backgroundImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
  },

  // Footer
  footer: {
    subtitle: "Architectural Designer & 3D Visualization Specialist",
    copyright: "© 2024 Set P. All rights reserved. | Designed with passion for architectural excellence"
  }
};

export default profileConfig;
interface ExtractedData {
  personal: {
    name: string;
    title: string;
    summary: string;
    email: string;
    phone: string;
    location: string;
    photo: string;
    initials: string;
    tagline: string;
  };
  experience: Array<{
    company: string;
    position: string;
    duration: string;
    description: string;
    location?: string;
  }>;
  education: Array<{
    institution: string;
    degree: string;
    year: string;
    location?: string;
  }>;
  skills: string[];
  projects: Array<{
    title: string;
    description: string;
    technologies?: string[];
    url?: string;
  }>;
  contact: {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    website: string;
  };
}

/**
 * Generate VersionKAZ portfolio from extracted CV data
 * Maps to the original portfolio.json structure
 */
export function generateVersionKAZ(extractedData: ExtractedData) {
  return {
    site: {
      brand: extractedData.personal.initials || "JD",
      tagline: extractedData.personal.tagline || "Creating Value",
      title: extractedData.personal.name || "Professional",
      description: extractedData.personal.title || "Experienced Professional",
      footerYear: new Date().getFullYear()
    },
    hero: {
      eyebrow: extractedData.personal.name?.toUpperCase() || "PROFESSIONAL",
      phrases: extractedData.skills.slice(0, 4).map(s => s.toUpperCase()) || ["INNOVATION", "LEADERSHIP", "STRATEGY", "EXCELLENCE"],
      avatar: extractedData.personal.photo || "/default-avatar.png",
      subline: extractedData.personal.title?.toUpperCase() || "PROFESSIONAL",
      ctas: [
        { label: "View Projects", href: "#projects", primary: true },
        { label: "Contact", href: "#contact", primary: true }
      ]
    },
    about: {
      title: "Experience & Expertise",
      paragraphs: [
        extractedData.personal.summary || "Experienced professional with proven track record of delivering results.",
        "Focused on creating value through innovative solutions and strategic thinking."
      ]
    },
    experiences: extractedData.experience.map(exp => ({
      company: exp.company,
      position: exp.position,
      duration: exp.duration,
      description: exp.description,
      location: exp.location || ""
    })),
    education: extractedData.education.map(edu => ({
      institution: edu.institution,
      degree: edu.degree,
      year: edu.year,
      location: edu.location || ""
    })),
    projects: extractedData.projects.length > 0 ? extractedData.projects.map(proj => ({
      title: proj.title,
      description: proj.description,
      technologies: proj.technologies || [],
      url: proj.url || "",
      image: "/project-placeholder.png"
    })) : [
      {
        title: "Professional Portfolio",
        description: "Comprehensive showcase of professional experience and skills",
        technologies: extractedData.skills.slice(0, 5),
        url: "",
        image: "/project-placeholder.png"
      }
    ],
    contact: {
      email: extractedData.contact.email || extractedData.personal.email,
      phone: extractedData.contact.phone || extractedData.personal.phone,
      linkedin: extractedData.contact.linkedin || "",
      github: extractedData.contact.github || "",
      website: extractedData.contact.website || "",
      location: extractedData.personal.location || ""
    },
    skills: extractedData.skills.map(skill => ({
      name: skill,
      level: 85, // Default level
      category: categorizeSkill(skill)
    })),
    stats: [
      { label: "Years Experience", value: calculateExperience(extractedData.experience) },
      { label: "Projects Completed", value: extractedData.projects.length || "10+" },
      { label: "Skills Mastered", value: extractedData.skills.length },
      { label: "Education", value: extractedData.education.length }
    ]
  };
}

/**
 * Generate VersionN1 portfolio - Alternative minimal layout
 */
export function generateVersionN1(extractedData: ExtractedData) {
  return {
    meta: {
      title: `${extractedData.personal.name} - ${extractedData.personal.title}`,
      description: extractedData.personal.summary,
      theme: "minimal",
      layout: "single-column"
    },
    header: {
      name: extractedData.personal.name,
      title: extractedData.personal.title,
      avatar: extractedData.personal.photo || "/default-avatar.png",
      contact: {
        email: extractedData.contact.email || extractedData.personal.email,
        phone: extractedData.contact.phone || extractedData.personal.phone,
        location: extractedData.personal.location
      }
    },
    sections: {
      summary: {
        title: "Professional Summary",
        content: extractedData.personal.summary || "Experienced professional committed to excellence and innovation."
      },
      experience: {
        title: "Professional Experience",
        items: extractedData.experience.map(exp => ({
          title: exp.position,
          organization: exp.company,
          period: exp.duration,
          description: exp.description,
          location: exp.location
        }))
      },
      education: {
        title: "Education",
        items: extractedData.education.map(edu => ({
          title: edu.degree,
          organization: edu.institution,
          period: edu.year,
          location: edu.location
        }))
      },
      skills: {
        title: "Core Competencies",
        categories: categorizeSkills(extractedData.skills)
      },
      projects: {
        title: "Notable Projects",
        items: extractedData.projects.length > 0 ? extractedData.projects : [
          {
            title: "Professional Development",
            description: "Continuous learning and skill enhancement",
            technologies: extractedData.skills.slice(0, 3)
          }
        ]
      }
    },
    footer: {
      social: {
        linkedin: extractedData.contact.linkedin,
        github: extractedData.contact.github,
        website: extractedData.contact.website
      },
      copyright: `© ${new Date().getFullYear()} ${extractedData.personal.name}. All rights reserved.`
    }
  };
}

/**
 * Categorize skills into technical categories
 */
function categorizeSkill(skill: string): string {
  const skillLower = skill.toLowerCase();
  
  if (skillLower.includes('javascript') || skillLower.includes('react') || skillLower.includes('node') || skillLower.includes('html') || skillLower.includes('css')) {
    return 'Frontend Development';
  }
  if (skillLower.includes('python') || skillLower.includes('java') || skillLower.includes('sql') || skillLower.includes('database')) {
    return 'Backend Development';
  }
  if (skillLower.includes('aws') || skillLower.includes('docker') || skillLower.includes('kubernetes') || skillLower.includes('cloud')) {
    return 'DevOps & Cloud';
  }
  if (skillLower.includes('design') || skillLower.includes('figma') || skillLower.includes('photoshop')) {
    return 'Design';
  }
  if (skillLower.includes('management') || skillLower.includes('leadership') || skillLower.includes('strategy')) {
    return 'Management';
  }
  
  return 'Technical Skills';
}

/**
 * Categorize skills into groups for VersionN1
 */
function categorizeSkills(skills: string[]): Record<string, string[]> {
  const categories: Record<string, string[]> = {
    'Technical Skills': [],
    'Tools & Platforms': [],
    'Soft Skills': [],
    'Languages': []
  };

  skills.forEach(skill => {
    const category = categorizeSkill(skill);
    if (!categories[category]) {
      categories[category] = [];
    }
    categories[category].push(skill);
  });

  return categories;
}

/**
 * Calculate years of experience from experience array
 */
function calculateExperience(experiences: Array<{ duration: string }>): string {
  if (experiences.length === 0) return "0";
  
  // Simple calculation - count unique years mentioned
  const years = new Set<number>();
  experiences.forEach(exp => {
    const yearMatches = exp.duration.match(/\d{4}/g);
    if (yearMatches) {
      yearMatches.forEach(year => years.add(parseInt(year)));
    }
  });
  
  if (years.size >= 2) {
    const sortedYears = Array.from(years).sort((a, b) => a - b);
    const firstYear = sortedYears[0];
    const lastYear = sortedYears[sortedYears.length - 1];
    if (firstYear && lastYear) {
      const experienceYears = lastYear - firstYear;
      return `${experienceYears}+`;
    }
  }
  
  return `${experiences.length}+`;
}
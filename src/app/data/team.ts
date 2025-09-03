export const teamMembers = [
  {
    slug: "alice-johnson",
    name: "Alice Johnson",
    role: "Frontend Developer",
    bio: "Passionate about building sleek and responsive UIs.",
    image: "/images/team/dummy1.jpg",
    skills: ["React", "Next.js", "TailwindCSS"],
    projects: [
      { title: "Portfolio Website", description: "Personal portfolio built with Next.js." },
      { title: "E-commerce UI", description: "Responsive shopping platform design." },
    ],
    socials: {
      github: "https://github.com/alice",
      linkedin: "https://linkedin.com/in/alice",
    },
  },
  {
    slug: "areb-shaikh",
    name: "Areb Shaikh",
    role: "Backend Developer",
    bio: "Loves APIs, databases, and scalable systems.",
    image: "/images/team/ArebShaikh.jpeg",
    skills: ["Node.js", "Express", "PostgreSQL"],
    projects: [
      { title: "API Gateway", description: "Microservices gateway with authentication." },
      { title: "Chat App Backend", description: "Real-time chat system with WebSocket." },
    ],
    socials: {
      github: "https://github.com/michael",
      linkedin: "https://linkedin.com/in/michael",
    },
  },
  {
    slug: "sophia-lee",
    name: "Sophia Lee",
    role: "AI Engineer",
    bio: "Exploring AI-powered solutions for modern businesses.",
    image: "/images/team/dummy3.jpg",
    skills: ["Python", "TensorFlow", "LLMs"],
    projects: [
      { title: "Chatbot", description: "Custom AI chatbot for e-commerce support." },
      { title: "Image Classifier", description: "Deep learning model for images." },
    ],
    socials: {
      github: "https://github.com/sophia",
      linkedin: "https://linkedin.com/in/sophia",
    },
  },
];

export type TeamMember = typeof teamMembers[number];

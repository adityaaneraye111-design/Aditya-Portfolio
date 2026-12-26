import type {
  Experience,
  Project,
  Certification,
  SocialLinks,
  Testimonial,
} from "@shared/schema";

/* =========================================================
   PERSONAL INFORMATION
   ========================================================= */

export const personalInfo = {
  name: "Aditya Aneraye",

  tagline: "Third-Year B.Tech CSE Student | Aspiring Software Developer",

  subtitle: "Java • Python • Web Development • Data Structures & Algorithms",

  introduction:
    "I'm a Computer Science and Engineering student who enjoys building practical software, learning new technologies, and helping create a stronger coding community on campus. I currently serve as a GeeksforGeeks Campus Mantri.",
 
    location: "Maharashtra, India",
  
    education: {
    
      degree: "Bachelor of Technology (B.Tech) – Computer Science and Engineering",
  
      institution: "M.B.E.S. College of Engineering, Ambajogai",
  
      university: "Dr. Babasaheb Ambedkar Technological University (DBATU), Lonere",
 
      duration: "Expected 2028",
  
      result: "CGPA: 7.61 (as listed in my resume)",
  },

  about: {
    background:
      "I'm a third-year B.Tech Computer Science and Engineering student at M.B.E.S. College of Engineering, Ambajogai, affiliated with Dr. Babasaheb Ambedkar Technological University. I enjoy software development, especially Java, Python, frontend development, databases, and problem solving. Alongside academics, I serve as a GeeksforGeeks Campus Mantri, where I promote technical learning and help students connect with coding opportunities.",
    values: [
      {
        title: "Continuous Learning",
        description:
          "I keep learning through courses, certifications, technical events, and hands-on projects.",
      },
      {
        title: "Problem Solving",
        description:
          "I enjoy practising DSA and breaking programming challenges into clear steps.",
      },
      {
        title: "Community Building",
        description:
          "I like bringing students together through technical sessions, awareness drives, and coding activities.",
      },
      {
        title: "Practical Development",
        description:
          "I turn concepts into useful projects and focus on writing understandable, maintainable code.",
      },
    ],
    goals:
      "My goal is to grow as a software developer, strengthen my problem-solving and full-stack development skills, and contribute to meaningful projects while learning from experienced engineers.",
    interests: [
      "Java",
      "Python",
      "C Programming",
      "HTML & CSS",
      "JavaScript",
      "Web Development",
      "MySQL",
      "MongoDB",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "REST APIs",
      "Cloud & Generative AI",
    ],
  },
};

/* =========================================================
   LEADERSHIP & EXPERIENCE
   ========================================================= */

export const experiences: Experience[] = [

  // =======================================================
  // GEEKSFORGEEKS - CAMPUS MANTRI
  // =======================================================

  {
    id: "geeksforgeeks-campus-mantri",
    role: "Campus Mantri (Campus Ambassador)",
    company: "GeeksforGeeks | M.B.E.S. College of Engineering, Ambajogai",
    duration: "January 2026 – Present",
    startDate: "January 2026",
    endDate: "Present",
    responsibilities: [
      "Represent GeeksforGeeks at the college level and promote coding, problem-solving, courses, and technical learning opportunities.",
      "Coordinate campus awareness and engagement activities to encourage students to participate in coding and technology initiatives.",
      "Support student outreach, campaign promotions, and communication across campus communities.",
      "Help organize technical sessions and activities that connect students with learning resources and industry-oriented skills.",
    ],
    achievements: [
      "Achieved All India Rank 2 in the GeeksforGeeks Campus Mantri Program.",
      "Received a Letter of Recommendation from GeeksforGeeks.",
      "Organized and led a college-wide hackathon with 100+ participants.",
      "Solved 250+ GeeksforGeeks Problem of the Day challenges.",
    ],
     skills: [
      "Leadership",
      "Community Management",
      "Marketing",
      "Communication",
      "Event Management"
    ]
  },
  // =======================================================
  // TATA - CYBERSECURITY ANALYST JOB SIMULATION
  // =======================================================

  {
    id: "tata-cybersecurity",
    role: "Cybersecurity Analyst Job Simulation",
    company: "Tata",
    duration: "December 2025",
    startDate: "Dec 2025",
    endDate: "Dec 2025",
    provider: "Forage",
    completionDate: "December 2025",
    credentialId: "EkMxgAt8GBiwgW9ac",
    credentialUrl: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_6940d79b48cd4cf0b7a3ed9f_1766215155020_completion_certificate.pdf",

    responsibilities: [
      "Completed a virtual Cybersecurity Analyst job simulation offered by Tata through Forage.",
      "Explored cybersecurity concepts and security analysis activities.",
      "Worked through practical tasks designed to simulate real-world cybersecurity responsibilities."
    ],

    achievements: [
      "Successfully completed Tata Cybersecurity Analyst Job Simulation."
    ],
     skills: [
      "Cybersecurity",
      "Security Analysis",
      "Problem Solving",
      "Analytical Thinking"
    ]
  },

   // =======================================================
  // DELOITTE AUSTRALIA - CYBER JOB SIMULATION
  // =======================================================

   {
    id: "deloitte-cyber",
    role: "Cyber Job Simulation",
    company: "Deloitte Australia",
    duration: "December 2025",
    startDate: "Dec 2025",
    endDate: "Dec 2025",
    provider: "Forage",
    completionDate: "December 2025",
    credentialId: "ilvPTiTXvdxTJrunr",
    credentialUrl: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_6940d79b48cd4cf0b7a3ed9f_1765859072209_completion_certificate.pdf",

    responsibilities: [
      "Completed Deloitte Australia's Cyber Job Simulation through Forage.",
      "Gained virtual experience with cybersecurity-related activities.",
      "Practiced analytical thinking and problem-solving through simulated workplace tasks."
    ],

    achievements: [
      "Successfully completed Deloitte Australia Cyber Job Simulation."
    ],

    skills: [
      "Cybersecurity",
      "Analytical Thinking",
      "Problem Solving",
      "Risk Awareness"
    ]
  }
];

/* =========================================================
   PROJECTS
   ========================================================= */

export const projects: Project[] = [
  {
    id: "grocery-shop-management-system",
    title: "Grocery Shop Management System",
    description:
      "A database-focused project designed to help a grocery shop organize product information, inventory, stock quantities, and billing records using MySQL.",
    technologies: ["MySQL", "SQL", "Database Management"],
    highlights: [
      "Organizes grocery product and item records.",
      "Maintains stock and quantity information.",
      "Uses SQL queries to manage and retrieve shop data.",
      "Includes billing-related records as described in the project summary.",
    ],
    category: "software",
    githubUrl: "https://github.com/adityaaneraye111-design/grocery-billing-system",
    demoUrl: "",
    imageUrl: "",
  },
 {
  id: "automated-certificate-generation",
  title: "Automated Certificate Generation & Distribution",
  description:
    "A Python-based automation system that generates personalized certificates using candidate registration data and automatically distributes them via email, reducing manual effort and streamlining certificate management.",
  technologies: [
    "Python",
    "Microsoft Excel",
    "Microsoft Word",
    "Email Automation (SMTP)"
  ],
  highlights: [
    "Automatically generates personalized certificates using candidate details.",
    "Processes candidate registration and attendance data from Excel sheets.",
    "Uses predefined Word templates to generate certificates.",
    "Automatically distributes generated certificates through email.",
    "Supports bulk certificate generation and organized certificate storage."
  ],
  category: "software",
  githubUrl: "https://github.com/adityaaneraye111-design/Automated-Certificate-Generation-and-Distribution",
  demoUrl: "",
  imageUrl: "",
},
{
  id: "personal-portfolio-website",
  title: "Personal Portfolio Website",
  description:
    "A responsive personal portfolio website developed to showcase my technical skills, projects, certifications, achievements, and professional journey. Features a functional contact form with email integration and a deployed production environment.",
  technologies: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "Resend Email API",
    "Git & GitHub"
  ],
  highlights: [
    "Developed a responsive and modern portfolio website.",
    "Integrated frontend and backend functionality.",
    "Implemented a working contact form using Resend Email API.",
    "Configured backend email handling using Node.js and Express.js.",
    "Deployed the application using Render.",
    "Managed project source code and version control using GitHub."
  ],
  category: "web",
  githubUrl: "https://github.com/adityaaneraye111-design/Aditya-Portfolio",
  demoUrl: "https://aditya-portfolio-x7ep.onrender.com",
  imageUrl: "",
},
{
  id: "github-profile",
  title: "GitHub Profile",
  description:
    "My GitHub profile showcases my coding journey, technical projects, repositories, and continuous learning in software development and programming.",
  technologies: [
    "GitHub",
    "Git",
    "Java",
    "Python",
    "Web Development"
  ],
  highlights: [
    "Showcases my personal and academic projects.",
    "Maintains repositories with source code and documentation.",
    "Demonstrates practical implementation of programming concepts.",
    "Highlights continuous learning and development activities."
  ],
  category: "software",
  githubUrl: "https://github.com/adityaaneraye111-design",
  demoUrl: "",
  imageUrl: "",
},
];

/* =========================================================
   CERTIFICATIONS & LEARNING
   ========================================================= */

export const certifications: Certification[] = [
  {
    id: "industry-led-skill-programme",
    name: "Industry-Led Skill Programme Certification – 72.67%",
    provider: "MEPSC – Management & Entrepreneurship and Professional Skills Council",
    year: "Completed",
    credentialUrl: "",
  },
  {
    id: "microsoft-ai-agent-builder",
    name: "Microsoft Certified: AI Agent Builder Associate (AB-620) – Score: 892/1000",
    provider: "Microsoft",
    year: "Completed",
    credentialUrl: "https://learn.microsoft.com/en-us/users/AdityaParameshwarAneraye-4416/credentials/3BC780ACCA1EF614?ref=https%3a%2f%2fwww.linkedin.com%2f",
  },
  {
    id: "core-cs-interview-preparation",
    name: "Core Computer Science for Interview Preparation",
    provider: "GeeksforGeeks",
    year: "Completed",
    credentialUrl: "",
  },
  {
    id: "java-programming-gfg",
    name: "Java Programming Course",
    provider: "GeeksforGeeks",
    year: "Completed",
    credentialUrl: "https://media.geeksforgeeks.org/courses/certificates/0a83c0f5778c35028cfb4d2555a2b55f.pdf",
  },
  {
    id: "mongodb-core-concepts",
    name: "MongoDB Overview: Core Concepts and Architecture",
    provider: "MongoDB",
    year: "Completed",
    credentialUrl: "https://learn.mongodb.com/c/r1_ysXLjTCOcsQ8CohR31A",
  },
  {
    id: "python-programming-gfg",
    name: "Python Programming Course",
    provider: "GeeksforGeeks",
    year: "Completed",
    credentialUrl: "https://media.geeksforgeeks.org/courses/certificates/6391139234dd4ccf94d2a17e4384c632.pdf",
  },
  {
    id: "aws-cloud-practitioner-gfg",
    name: "AWS Cloud Practitioner Certification",
    provider: "GeeksforGeeks",
    year: "Completed",
    credentialUrl: "https://media.geeksforgeeks.org/courses/certificates/e42597a3865df32f19abca4975b8b588.pdf",
  },
  {
    id: "snowflake-intro-gfg",
    name: "Intro to Snowflake for Devs, Data Scientists, Data Engineers",
    provider: "GeeksforGeeks",
    year: "July 2026",
    credentialUrl: "https://media.geeksforgeeks.org/courses/certificates/583bfa17fb36b9beae2bc73dea3efbb4.pdf",
  },
  {
    id: "power-bi-get-started",
    name: "Get Started Building with Power BI",
    provider: "Microsoft",
    year: "2025",
    credentialUrl: "https://learn.microsoft.com/api/achievements/share/en-us/AdityaParameshwarAneraye-4416/URRTTFT3?sharingId=7EAEDF611E3F0A4E",
  },
  {
    id: "power-bi-data-analysis",
    name: "Discover Data Analysis",
    provider: "Microsoft",
    year: "2025",
    credentialUrl: "https://learn.microsoft.com/api/achievements/share/en-us/AdityaParameshwarAneraye-4416/2DDNWGHV?sharingId=7EAEDF611E3F0A4E",
  },
  {
    id: "Relational to Document Model",
    name: "Relational to Document Model: Core Concepts and Architecture",
    provider: "MongoDB",
    year: "2026",
    credentialUrl: "https://learn.mongodb.com/c/K6woJYKXSJK4cIjnyGflUA",
  },
];

/* =========================================================
   SOCIAL / PROFESSIONAL LINKS
   ========================================================= */

export const socialLinks: SocialLinks = {
  linkedin: "https://www.linkedin.com/in/aditya-aneraye/",
  geeksforgeeks: "https://www.geeksforgeeks.org/profile/adityaaneraye?tab=activity",
  email: "adiyaaneraye111@gmail.com",
  phone: "7499219750",
};

/* =========================================================
   TESTIMONIALS
   ========================================================= */

export const testimonials: Testimonial[] = [
  {
    id: "mentor-feedback",
    name: "Shivam Mishra",
    role: "GeeksforGeeks Mentor",
    company: "GeeksforGeeks",
    quote:
      "Add genuine feedback about your leadership, dedication, communication, and contribution as a Campus Mantri.",
    imageUrl: "",
  },
  {
    id: "faculty-feedback",
    name: "Sushil Kulkarni / Head of Department",
    role: "HOD / Senior Faculty",
    company: "M.B.E.S. College of Engineering",
    quote:
      "Add genuine feedback about your academic performance, technical skills, teamwork, and involvement in college activities.",
    imageUrl: "",
  },
];

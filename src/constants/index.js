import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";

export const HERO_CONTENT =
  "I'm Yohannes Tarekegn, an IT Officer with a Bachelor's degree in Information Technology. I keep daily IT operations running, from computers, networks and printers to CCTV systems, and I build modern web applications with React, TypeScript and Node.js. I also have training in cybersecurity fundamentals.";

export const ABOUT_TEXT =
  "I'm an IT professional based in Addis Ababa and a 2024 Information Technology graduate of Jimma University. I currently work as an IT Officer at DMC Real Estate, where I troubleshoot computers, maintain LAN and Wi-Fi networks, configure routers and switches, and support printers and CCTV systems. Alongside IT support, I build responsive web apps with React, Next.js, TypeScript and Node.js, and I completed a four-month cybersecurity fundamentals training covering network security, threat analysis and the OWASP Top 10. I'm open to remote and Addis Ababa-based roles in IT support, systems and networking, and frontend development.";

export const EXPERIENCES = [
  {
    year: "Nov 2026 - Present",
    role: "IT Officer",
    company: "DMC Real Estate",
    description: `Troubleshoot and resolve desktop, Windows and hardware issues, and support staff with their daily IT needs. Diagnose LAN, Ethernet, Wi-Fi and internet problems, configure routers and switches (including TP-Link Archer C86 administration), and support CCTV, NVR and IP camera networks. Install and troubleshoot printers, work with Ethernet and fiber-optic cabling, and keep network documentation and troubleshooting records.`,
    technologies: ["Windows 10/11", "LAN & Wi-Fi", "Routers & Switches", "CCTV / NVR", "Printers"],
  },
  {
    year: "Jan 2025 - May 2025",
    role: "Human Resources Officer",
    company: "Private Company",
    description: `Supported recruitment and candidate screening, coordinated interviews and employee onboarding, and maintained employee records and HR documentation.`,
    technologies: ["Recruitment", "Onboarding", "HR Records"],
  },
  {
    year: "Jun 2023 - Sep 2024",
    role: "IT & Frontend Development Intern",
    company: "TechStart Solutions",
    description: `Built responsive web application features with React.js, JavaScript, TypeScript, HTML and CSS. Improved website performance and cross-browser compatibility, collaborated with developers using Git and GitHub, and supported IT operations and technical documentation.`,
    technologies: ["React.js", "JavaScript", "TypeScript", "Git & GitHub"],
  },
];

export const SKILLS = [
  {
    category: "IT Support & Infrastructure",
    items: [
      "Windows 10/11 Troubleshooting",
      "Hardware & Software Support",
      "Help Desk & User Support",
      "Printer Troubleshooting",
      "LAN & Ethernet",
      "Wi-Fi Troubleshooting",
      "Router & Switch Configuration",
      "CCTV & NVR Fundamentals",
      "Network Cabling",
    ],
  },
  {
    category: "Frontend Development",
    items: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "Redux",
      "HTML5 & CSS3",
      "TailwindCSS",
      "Framer Motion",
    ],
  },
  {
    category: "Backend & Database",
    items: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    category: "Cybersecurity",
    items: [
      "Network Security Fundamentals",
      "OWASP Top 10",
      "Threat Analysis",
      "Secure Coding Practices",
    ],
  },
];

export const PROJECTS = [
  {
    title: "Full-Stack E-Commerce Platform",
    image: project1,
    description:
      "A full-stack e-commerce web application with product listing, a shopping cart and user authentication.",
    technologies: ["React.js", "Node.js", "MongoDB", "Redux", "TailwindCSS"],
  },
  {
    title: "Interactive Task Management Dashboard",
    image: project2,
    description:
      "A dashboard for managing and tracking tasks, with a smooth animated interface.",
    technologies: ["React.js", "TypeScript", "Framer Motion"],
  },
  {
    title: "Professional Portfolio Website",
    image: project3,
    description:
      "A personal portfolio website showcasing projects, skills and contact information.",
    technologies: ["React.js", "Next.js", "TailwindCSS", "Framer Motion"],
  },
];

export const CONTACT = {
  address: "Addis Ababa, Ethiopia",
  phoneNo: "+251 98 847 3836",
  email: "yojo3570@gmail.com",
};

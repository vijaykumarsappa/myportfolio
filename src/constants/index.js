import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";
import project4 from "../assets/projects/project-4.jpg";
import project5 from "../assets/projects/Project-5.png";
import project6 from "../assets/projects/Project-6.png";


export const HERO_CONTENT = `I am a passionate Front end developer with a knack for crafting robust and scalable web applications. With 3.8+ years of hands-on experience, I have honed my skills in front-end technologies like React and Next.js, as well as UI/UX tool like Figma. My goal is to leverage my expertise to create innovative solutions that drive business growth and deliver exceptional user experiences.`;

export const ABOUT_TEXT = `I am a dedicated and versatile Front end developer with a passion for creating efficient and user-friendly web applications. With 3.8+ years of professional experience, I have worked with a variety of technologies, including React, Next.js . My journey in web development began with a deep curiosity for how things work, and it has evolved into a career where I continuously strive to learn and adapt to new challenges. I thrive in collaborative environments and enjoy solving complex problems to deliver high-quality solutions. Outside of coding, I enjoy staying active, exploring new technologies, and contributing to open-source projects.`;

export const EXPERIENCES = [
  {
    year: "Dec-2025 to Present",
    role: "Front End Developer",
    company: "Nano Kernel Ltd.",
    description: `Own the frontend development and maintenance of two Central Government of India projects, DCI and VPA, built from scratch using a microservices-based architecture. Develop an AIoT Enterprise Data Management and Analytics Platform with React.js, creating scalable modules, reusable components, and responsive interfaces. Build real-time monitoring dashboards with KPI cards, time-series visualizations, historical trends, and system health monitoring. Develop asset registration, provisioning, configuration, and remote command interfaces with execution status tracking and history. Implement automated fixed-time and astronomical scheduling interfaces, timetable management, and execution monitoring. Build data analysis, billing, cost-savings, and ROI visualization modules, as well as event monitoring, alarms, and notification dashboards. Develop AI/ML prediction dashboards, anomaly visualizations, and a RAG-based conversational interface with document upload, knowledge-base management, and contextual search. Integrate frontend applications with Python/FastAPI backend services and multiple REST APIs, including authentication, role-based access control (RBAC), and administrative interfaces. Independently manage frontend architecture, application functionality, state management, validation, error handling, debugging, testing, performance improvements, and reusable component development. Manage Git/GitHub workflows, including branching, pull requests, code reviews, conflict resolution, and merging, while maintaining code quality across projects. Coordinate directly with government officers, project stakeholders, and backend developers to gather requirements, resolve integration issues, and deliver features.`,
    technologies: ["ReactJs", "NextJS", "TailwindCss", "Shadcn"],
  },
  
  {
    year: "Feb-2025 to Oct-2025",
    role: "Front End Developer",
    company: "Abwa Wellness.",
    description: `Developed a web application from scratch using Next.js, translating Figma designs into clean, responsive, and production-ready code with pixel-perfect UI. Transformed Figma UI/UX designs into fully functional components using modern React and Next.js best practices, ensuring design accuracy and responsiveness across devices. Independently handled the end-to-end development process, from project setup and component architecture to feature implementation and deployment. Proactively identified and resolved bugs and UI inconsistencies during development, ensuring a smooth user experience and meeting tight project timelines.`,
    technologies: ["ReactJs", "NextJS", "TailwindCss", "MUI"],
  },
  
  {
    year: "Nov-2022 to Dec-2024",
    role: "Front End Developer",
    company: "MaxisIt Inc.",
    description: `Designed and developed responsive, user-friendly web application using
modern libraries like React Created detailed Figma designs before transitioning to development to ensure a clear visual and functional blueprint. Collaborated with backend developers to ensure server-side logic Implemented state management using Redux to handle application-wide data flow and ensure predictable state updates. Ensured cross-browser compatibility and mobile responsiveness across a variety of devices. Utilized REST APIs to fetch and display dynamic data from backend services.`,
    technologies: ["ReactJs", "NextJS", "TailwindCss", "Bootstarp"],
  },
];

export const PROJECTS = [

  {
    title: "VYKSA – Business Software Ecosystem",
    
    category: "Personal project",
    description:
      "Conceptualized and developed Vyksa, a business software ecosystem for HRMS, team collaboration, and project management, using a reusable-component React.js and Vite frontend. Designed an AI-powered HRMS concept to support employee queries, HR workflows, and business operations. Designed the backend architecture and used AI-assisted development tools to build backend services, APIs, and database structures. Managed end-to-end product development, including requirements, application design, frontend-backend integration, testing, debugging, and deployment. Deployed frontend applications with AWS Amplify and backend services on AWS EC2 using Docker, and planned experiences for web, desktop (Windows, macOS, and Linux), and mobile (Android and iOS).",
    technologies: ["React.js", "Vite", "AWS", "Docker", "AI-powered HRMS"],
    links: [
      { label: "Vyksa", url: "https://vyksa.site" },
      { label: "Vyksa HRMS", url: "https://hrms.vyksa.site" },
    ],
  },
  {
    title: "Astro + Strapi Business Website",
    category: "Personal project",
    description:
      "Built a business website with Astro, Tailwind CSS, and TypeScript, integrating Strapi as a headless CMS through REST APIs. Implemented reusable content sections and build-time content fetching to deliver CMS-managed pages, then deployed the website to Netlify.",
    technologies: ["Astro", "Strapi", "Tailwind CSS", "TypeScript", "REST API", "Netlify"],
    links: [
      { label: "Vyksa", url: "https://vyksa.site" },
    ],
  },
  // {
  //   title: "Food website",
  //   image: project5,
  //   description:
  //     "A restaurant website showcasing a variety of dishes offered, along with their pricing. ",
  //   technologies: ["HTML", "CSS"],
  //   link: "https://vijaysfood.netlify.app/",
  // },
  // {
  //   title: "Worlds Tour",
  //   image: project6,
  //   description:
  //     "A vacation website showcasing various tours with detailed pricing offered by the company.",
  //   technologies: ["HTML", "CSS", "Bootstrap"],
  //   link: "https://raosworldtours.netlify.app/",
  // },
  
];

export const CONTACT = {
  address: "House No:513B Gachibowli Hyderabad",
  phoneNo: "9059760222 ",
  email: "vijaykumarsappa@gmail.com",
};

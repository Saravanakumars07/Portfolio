import { Project, EducationItem, Skill, ExperienceItem } from './types';

export const PERSONAL_DETAILS = {
  name: "SARAVANAKUMAR S",
  role: "Full Stack Developer | DevOps Engineer",
  phone: "+91 9787665899",
  location: "Chennai, India",
  email: "ssaravanakumarsk07@gmail.com",
  about: "Full Stack Developer with 4+ years IT experience in DevOps, AWS, building platforms with 99.9% uptime.",
  linkedin: "https://www.linkedin.com/in/saravanakumar-sk-s/",
  github: "https://github.com/Saravanakumars07"
};

export const SKILLS: Skill[] = [
  { name: "JavaScript (ES6+)", percentage: 95 },
  { name: "React.js / Next.js", percentage: 92 },
  { name: "Node.js / Express.js", percentage: 88 },
  { name: "MongoDB / MySQL", percentage: 85 },
  { name: "Python", percentage: 75 },
  { name: "AWS (EC2, ELB, IAM, VPC)", percentage: 80 },
  { name: "Docker / Kubernetes / Jenkins", percentage: 82 },
  { name: "Git / GitHub", percentage: 90 }
];

export const CATEGORIES = ["All", "Frontend", "Backend", "Full Stack", "MERN", "JavaScript", "React"];
export const PROJECTS: Project[] = [
  { id: 'enterprise-platform', title: "Enterprise Service Reliability Platform", category: ["Full Stack", "MERN", "React", "JavaScript"], description: "Full-stack workflow automation with React, Node.js, MySQL & MongoDB. Cut manual effort by 60%, sustained 99.9% reliability.", tech: ["React.js", "Redux", "Node.js", "MySQL", "MongoDB"], image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800", githubLink: "https://github.com/Saravanakumars07" },
  { id: 'qtify', title: "QTIFY - Music Streaming App", category: ["Frontend", "React", "JavaScript"], description: "Spotify-like UI built with ReactJS, Swiper, CSS Modules & API integration.", tech: ["React.js", "Swiper", "CSS Modules"], image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800", githubLink: "https://github.com/Saravanakumars07/L-square-QTify", liveLink: "https://l-square-q-tify-edb1.vercel.app/" },
  { id: 'qkart-frontend', title: "QKart - E-Commerce Frontend", category: ["Full Stack", "MERN", "React", "JavaScript", "Frontend"], description: "Scalable E-Commerce frontend with React Hooks, JWT auth, cart & checkout.", tech: ["React.js", "Hooks", "JWT"], image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800", githubLink: "https://github.com/Saravanakumars07" },
  { id: 'qkart-backend', title: "QKart Backend", category: ["Backend", "MERN", "Full Stack", "JavaScript"], description: "Node.js/Express backend with Mongoose ODM, JOI validation & REST APIs.", tech: ["Node.js", "Express", "MongoDB", "JOI"], image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800", githubLink: "https://github.com/Saravanakumars07" },
  { id: 'cicd-pipeline', title: "CI/CD Automation Pipeline", category: ["Backend", "Full Stack", "JavaScript"], description: "Jenkins CI/CD with Docker, Kubernetes and AWS. Reduced deployment time by 40%.", tech: ["Jenkins", "Docker", "Kubernetes", "AWS"], image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800", githubLink: "https://github.com/Saravanakumars07" },
  { id: 'api-testing', title: "REST API Testing Suite", category: ["Backend", "JavaScript"], description: "API validation using Postman & Swagger with SQL reconciliation and BVA test design.", tech: ["Postman", "Swagger", "SQL", "Jira"], image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800", githubLink: "https://github.com/Saravanakumars07" },
  { id: 'qtripdynamic', title: "QTripDynamic - Travel Booking", category: ["Full Stack", "JavaScript", "Frontend"], description: "Travel booking platform with filtering, booking flow & localStorage.", tech: ["JavaScript", "HTML5", "CSS3", "Bootstrap"], image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800", githubLink: "https://github.com/Saravanakumars07" },
  { id: 'xboard', title: "XBoard - News Feed App", category: ["Frontend", "JavaScript"], description: "Dynamic news board fetching live RSS feeds, Bootstrap Accordion, ES6+.", tech: ["JavaScript ES6+", "Bootstrap"], image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800", githubLink: "https://github.com/Saravanakumars07" },
  { id: 'xcruise', title: "XCruise - Travel Landing Page", category: ["Frontend", "JavaScript"], description: "Responsive cruise booking landing page with HTML5, CSS3 Grid/Flexbox.", tech: ["HTML5", "CSS3", "Flexbox"], image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800", githubLink: "https://github.com/Saravanakumars07" },
  { id: 'qtripstatic', title: "QTripStatic", category: ["Frontend", "JavaScript"], description: "Static responsive travel website with HTML, CSS Flexbox, Bootstrap.", tech: ["HTML5", "CSS3", "Bootstrap"], image: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800", githubLink: "https://github.com/Saravanakumars07" },
  { id: 'portfolio', title: "Portfolio Website", category: ["Frontend", "React", "JavaScript"], description: "Personal portfolio showcasing full-stack, QA automation and DevOps experience.", tech: ["React.js", "TypeScript", "Tailwind CSS"], image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800", githubLink: "https://github.com/Saravanakumars07", liveLink: "https://portfolio-rho-dusky-96.vercel.app/" }
];
export const EDUCATION: EducationItem[] = [
  { id: '1', institution: "University of Madras", degree: "Bachelor of Science", stream: "Electronics and Communication Science ", years: "2021 - 2023" },
   { id: '2', institution: "Polytechnic College", degree: "Diploma", stream: "Electrical and Electronics Engineering", years: "2014 - 2017" },
];

export const EXPERIENCES: ExperienceItem[] = [
  { id: 'exp-1', company: "Azbil India Pvt Ltd", role: "Software Engineer – Full Stack Development & DevOps", location: "Chennai, India", duration: "Apr 2024 – Present", description: ["Architected DevOps workflows for enterprise service reliability platform maintaining 99.9% uptime and SLA compliance.", "Designed CI/CD pipelines using Jenkins/Git reducing deployment times by 40%.", "Orchestrated containerized microservices on Kubernetes with pod troubleshooting.", "Provisioned AWS infrastructure EC2, ELB, IAM, VPC, Security Groups.", "Engineered RESTful APIs using Node.js, Express.js, MongoDB.", "Built monitoring with Prometheus/CloudWatch and Shell scripts automating 60% manual tasks."] },
  { id: 'exp-2', company: "ISS India Pvt. Ltd.", role: "DevOps Engineer — Infrastructure Support Associate", location: "Chennai, India", duration: "May 2023 – Mar 2024", description: ["Delivered L2 infrastructure support for automation systems.", "Managed DEV/UAT/PROD eliminating drift.", "Triaged incidents via Jira/ServiceNow reducing MTTR.", "Administered Linux servers, patching and network diagnosis."] },
  { id: 'exp-3', company: "Shabari Facility Services Pvt. Ltd", role: "Project Engineer", location: "Chennai, India", duration: "Aug 2018 – Jan 2020", description: ["Supervised BMS infrastructure using Honeywell HVAC, Fire Safety.", "Commanded incident response ensuring availability.", "Automated health checks and KPI reporting."] }
  
];
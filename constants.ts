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

export const CATEGORIES = ["All","Frontend","Backend","Full Stack","MERN","React","JavaScript","MongoDB","SQL","AI","Games","DevOps","QA Automation"] as const;

const GH = "https://github.com/Saravanakumars07";
export const PROJECTS: Project[] = [
  {id:'enterprise-platform',title:"Enterprise Service Reliability Platform",category:["Full Stack","MERN","React","JavaScript","MongoDB","SQL"],description:"Workflow automation with React, Node.js, MySQL & MongoDB. Cut manual effort by 60%, 99.9% reliability.",tech:["React.js","Node.js","MySQL","MongoDB"],image:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",githubLink:GH},
  {id:'blog-app',title:"Blog App",category:["Full Stack","MERN","React","JavaScript","MongoDB","Backend"],description:"Blog application with create, read, update and delete posts.",tech:["React.js","Node.js","Express.js","MongoDB"],image:"https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",githubLink:`${GH}/BlongApp`},
  {id:'chat',title:"Chat App",category:["Full Stack","MERN","React","JavaScript","MongoDB","Backend"],description:"Real-time chat application with messaging UI.",tech:["React.js","Node.js","Socket.io","MongoDB"],image:"https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&q=80",githubLink:`${GH}/Chat`},
  {id:'task-manager',title:"Task Manager",category:["Full Stack","MERN","React","JavaScript","MongoDB","Backend"],description:"Task management app with CRUD, status tracking and priority.",tech:["React.js","Node.js","Express.js","MongoDB"],image:"https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",githubLink:`${GH}/TaskManager`},
  {id:'recommendation-ai-chatbot',title:"Recommendation AI Chatbot",category:["Full Stack","AI","React","JavaScript","Backend"],description:"AI chatbot that recommends products based on user queries.",tech:["React.js","Node.js","AI API"],image:"https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&q=80",githubLink:`${GH}/Recommendation-AI-Chatbot`},
  {id:'product-recommendation-ai',title:"Product Recommendation AI",category:["AI","Frontend","React","JavaScript"],description:"AI-based product recommendation interface.",tech:["React.js","JavaScript","AI"],image:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",githubLink:`${GH}/Product-Recommendation-AI`},
  {id:'restaurant-reservation',title:"Restaurant Reservation Application",category:["Full Stack","MERN","React","JavaScript","MongoDB","Backend"],description:"Table reservation system with booking flow.",tech:["React.js","Node.js","MongoDB"],image:"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",githubLink:`${GH}/Restaurant-Reservation-Application`},
  {id:'fitness-tracker',title:"Fitness Tracker",category:["Frontend","React","JavaScript"],description:"Track workouts, activity and fitness progress.",tech:["React.js","JavaScript"],image:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",githubLink:`${GH}/FitneesTracker`},
  {id:'expense-tracker-v2',title:"Expense Tracker v2",category:["Frontend","React","JavaScript"],description:"Expense tracking with wallet balance, charts and localStorage.",tech:["React.js","JavaScript","localStorage"],image:"https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",githubLink:`${GH}/Expense-Tracker-v2`},
  {id:'qkart-frontend',title:"QKart - E-Commerce Frontend",category:["Frontend","React","JavaScript"],description:"E-commerce frontend with JWT auth, cart & checkout.",tech:["React.js","Hooks","JWT"],image:"https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80",githubLink:`${GH}/Qkart-Frontend`},
  {id:'qtify',title:"QTIFY - Music Streaming App",category:["Frontend","React","JavaScript"],description:"Spotify-like UI with Swiper, CSS Modules & API integration.",tech:["React.js","Swiper","CSS Modules"],image:"https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",githubLink:`${GH}/L-square-QTify`,liveLink:"https://l-square-q-tify-edb1.vercel.app/"},
 {id:'student-registration',title:"Student Registration Form",category:["Frontend","JavaScript"],description:"Student registration form with validation.",tech:["HTML5","CSS3","JavaScript"],image:"https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80&auto=format&fit=crop",githubLink:`${GH}/Student-Registration-Form`},
  {id:'student-entry-teacher',title:"Student Entry Form for Teacher",category:["Frontend","JavaScript"],description:"Teacher dashboard form to add and manage student entries.",tech:["HTML5","CSS3","JavaScript"],image:"https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",githubLink:`${GH}/student-entry-form-for-the-teacher`},
  {id:'drag-drop',title:"Drag & Drop App",category:["Frontend","React","JavaScript"],description:"Drag and drop board for organizing items/tasks.",tech:["React.js","JavaScript"],image:"https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80",githubLink:`${GH}/Drag-drop-app`},
  {id:'snakes-ladders',title:"Snakes & Ladders Game",category:["Games","Frontend","JavaScript"],description:"Classic Snakes & Ladders board game in the browser.",tech:["JavaScript","HTML5","CSS3"],image:"https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=800&q=80",githubLink:`${GH}/Snakes-Ladders-Game`},
  {id:'sudoku-validator',title:"Sudoku Validator",category:["Games","Frontend","JavaScript"],description:"Validates Sudoku board rows, columns and 3x3 grids.",tech:["JavaScript","HTML5","CSS3"],image:"https://images.unsplash.com/photo-1586165368502-1bad197a6461?w=800&q=80",githubLink:`${GH}/Sudoku-Validator`},
  {id:'tic-tac-toe',title:"Tic Tac Toe Game",category:["Games","Frontend","JavaScript"],description:"Two-player Tic Tac Toe with win detection.",tech:["JavaScript","HTML5","CSS3"],image:"https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=800&q=80",githubLink:`${GH}/Tic-Tac-Toe-Game`},
  {id:'cicd-pipeline',title:"CI/CD Automation Pipeline",category:["Backend","DevOps","JavaScript"],description:"Jenkins CI/CD with Docker, Kubernetes and AWS. Deployment time reduced by 40%.",tech:["Jenkins","Docker","Kubernetes","AWS"],image:"https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80",githubLink:GH},
  {id:'api-testing',title:"REST API Testing Suite",category:["Backend","QA Automation","JavaScript","SQL"],description:"API validation using Postman & Swagger with SQL reconciliation.",tech:["Postman","Swagger","SQL","Jest"],image:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",githubLink:GH},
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
export const site = {
  name: 'Rajan Kumar',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  email: 'rajan23081@gmail.com',
  github: 'https://github.com/iiitianrajan',
  linkedin: 'https://www.linkedin.com/in/rajan-cse',
  resume: 'https://drive.google.com/file/d/1r9d6nJliSKGk20N9att81mstvt2bGWwc/view?usp=sharing',
  title: 'Rajan Kumar | Full-Stack Developer & AI Engineer',
  description: 'Explore the portfolio of Rajan Kumar, a Computer Science student at IIIT Sonepat specializing in full-stack development, backend engineering, Generative AI, RAG, and Agentic AI.',
  keywords: ['Rajan Kumar','IIIT Sonepat','Full Stack Developer','AI Engineer','MERN Stack Developer','Next.js Developer','TypeScript Developer','Backend Developer','Generative AI','RAG','Agentic AI'],
};
export const about = [
  "I'm a Computer Science & Engineering student at the Indian Institute of Information Technology, Sonepat. I work across the full development lifecycle: responsive interfaces, backend APIs, databases, authentication and deployment.",
  "My primary stack is React, Next.js, TypeScript, Node.js and Express.js. Alongside it, I'm deeply interested in Machine Learning, Generative AI, Retrieval-Augmented Generation and Agentic AI.",
  "I also practice Data Structures and Algorithms, with 600+ problems solved across LeetCode and GeeksforGeeks. My goal is to become a software engineer who can design, build and scale reliable products.",
];
export const experience = [
  { org: 'VDG Industries Limited', role: 'Software Development Engineer Intern', dates: 'Jun 2026 – Aug 2026', stack: ['React.js','TypeScript','Node.js','Express.js','MongoDB','PostgreSQL','Docker','CI/CD'], points: ['Developed full-stack applications using React.js, TypeScript, Node.js and Express.js.','Integrated MongoDB, PostgreSQL, authentication systems, Docker and CI/CD workflows.','Improved backend reliability through modular architecture, API optimization and structured error handling.','Worked on application development, backend engineering and deployment workflows.'] },
  { org: 'Labmentix Pvt. Ltd.', role: 'Web Development Intern', dates: 'May 2026 – Jul 2026', stack: ['MongoDB','Express.js','React','Node.js','REST APIs','JWT','Multer','Vercel','Git / GitHub'], points: ['Developed MERN stack applications with REST APIs and JWT authentication.','Implemented file uploads using Multer, PDF processing and digital signature functionality.','Deployed applications using Vercel and integrated third-party services and asynchronous workflows.','Managed development workflows using Git and GitHub.'] },
];
export const education = [
  { name: 'Indian Institute of Information Technology, Sonepat', degree: 'B.Tech, Computer Science & Engineering', period: '2023 – 2027', note: 'CGPA 8.5/10 · Sonipat, Haryana' },
  { name: 'Laxmi Narayan Dubey College, Motihari', degree: 'Class XII, BSEB', period: '2019 – 2021', note: '81.80%' },
  { name: 'Nand High School, Sugauli, East Champaran', degree: 'Class X, BSEB', period: '2018 – 2019', note: '72.40%' },
];
const gh = site.github;
export const projects = [
  { name: 'VideoRAG', cat: 'AI · Generative AI · RAG', stack: ['RAG','Transcription','Summarization'], desc: 'Makes video and audio content searchable and easier to understand through transcription, summarization and Retrieval-Augmented Generation, with conversational interaction over processed content.', features: ['Video and audio processing with speech transcription','AI-generated summaries and information extraction','Retrieval-Augmented Generation for conversational interaction with content'], href: gh + '/videoRAG', big: true },

  { name: 'Multi-Agent System', cat: 'Agentic AI', stack: ['Agentic workflows'], desc: 'Explores agentic workflows and multi-agent system design: AI orchestration and autonomous task solving.', features: [], href: gh + '/multi-agent-system' },

  { name: 'LedgerCore', cat: 'Backend Engineering · Financial Systems', stack: ['Node.js','Express.js','MongoDB','JWT','Cookie Auth'], desc: 'A modular backend system for account management, authentication and financial transaction workflows, focused on secure architecture, reusable services and reliable transaction management.', features: ['JWT and cookie-based sessions with token blacklisting','Account management APIs and transaction workflows','Reusable CRUD services and centralized error handling','Layered architecture with email integration'], href: gh + '/LedgerCore', big: true },

  { name: 'SoulToConnect', cat: 'Full-Stack · Service Marketplace', stack: ['MongoDB','Express.js','React.js','Node.js','Tailwind CSS','Razorpay'], desc: 'An astrology service platform connecting users with verified pandits and astrologers. Built by a 2-member team.', features: ['JWT authentication and role-based access control','Pandit/astrologer profiles, booking and scheduling','Reviews and ratings, Razorpay payments'], href: gh + '/MinorProject', big: true },


  { name: 'Airbnb Clone', cat: 'Full-Stack · Property Rental', stack: ['Node.js','Express.js','MongoDB','Cloudinary','Bootstrap'], desc: 'A property rental application with listings, authentication, CRUD operations and Cloudinary image uploads, built on MVC architecture.', features: [], href: gh + '/MajorProject' },

  { name: 'Network Security', cat: 'Cybersecurity · Computer Networks', stack: [], desc: 'A technical project focused on network security concepts and practical implementation.', features: [], href: gh + '/networksecurity' },
  
];
export const skills = [
  { group: 'Languages', items: ['Java','JavaScript','TypeScript','Python','C','SQL'] },
  { group: 'Frontend', items: ['React.js','Next.js','HTML5','CSS3','Tailwind CSS','Bootstrap'] },
  { group: 'Backend', items: ['Node.js','Express.js','REST APIs','Socket.IO','JWT','Session & Cookie Auth'] },
  { group: 'Databases', items: ['MongoDB','PostgreSQL','MySQL','SQLite','Redis'] },
  { group: 'AI / ML', items: ['Machine Learning','NLP','Generative AI','RAG','Agentic AI','AI Agents','Scikit-learn','LangChain','LangGraph','Hugging Face','FAISS'] },
  { group: 'DevOps & Cloud', items: ['Docker','Kubernetes','CI/CD','AWS','GitHub Actions','Terraform'] },
  { group: 'CS Fundamentals', items: ['DSA','OOP','Operating Systems','Computer Networks','DBMS'] },
  { group: 'Tools', items: ['Git','GitHub','Linux','VS Code','Postman','pgAdmin 4','MySQL Workbench'] },
];
export const achievements = [
  { figure: '600+', title: 'DSA problems solved', text: 'Solved across LeetCode and GeeksforGeeks.' },
  { figure: 'Top 100', title: 'Global Innovation Challenge', text: 'Shortlisted among the Top 100 teams at Design Thinking Day 2026, CMR University.' },
  { figure: '97th', title: 'Percentile, JEE Main 2023', text: 'Among the top 3% of candidates nationwide.' },
  { figure: '2023–27', title: 'Reliance Foundation Scholarship', text: 'Awarded for academic merit and excellence in technology.' },
];
export const philosophy = ['Solve complex problems with curiosity and experimentation.','Keep learning, continuously.','Build practical, scalable software.','Value clean code and maintainable architecture.','Strong fundamentals make reliable systems.'];

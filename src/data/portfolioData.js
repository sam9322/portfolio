export const personalInfo = {
  name: "Samiksha Walbe",
  role: "AI/ML Engineer & Web Developer",
  tagline: "Building intelligent machine learning systems, AI-powered applications, and modern responsive web solutions.",
  bio: "Software Developer & Web Developer specializing in Python, React.js, C++, Machine Learning, Deep Learning, and Generative AI. Passionate about solving complex problems, building intelligent software products, and creating seamless user experiences.",
  location: "Nanded, Maharashtra, India",
  email: "samikshawalbe3516@gmail.com",
  phone: "+91 9322946822",
  availableForHire: true,
  resumeUrl: "https://drive.google.com/file/d/1LnJaqQEJRxyiOIu41FyWpNLAai8qzOzp/view?usp=drive_link",
  socials: {
    github: "https://github.com/sam9322",
    linkedin: "https://www.linkedin.com/in/samiksha-walbe",
    twitter: "https://twitter.com",
    dribbble: "https://dribbble.com"
  },
  stats: [
    { label: "Core Projects", value: "2+" },
    { label: "Certifications", value: "3" },
    { label: "ML & AI Models", value: "5+" },
    { label: "Academic CGPA", value: "B.Tech" }
  ]
};

export const skillsData = [
  {
    category: "Programming & Web Tech",
    icon: "Code2",
    description: "Core programming languages and web application technologies",
    skills: [
      { name: "Python", level: 92, icon: "FileCode" },
      { name: "C++", level: 85, icon: "Code" },
      { name: "React.js", level: 88, icon: "Atom" },
      { name: "HTML5 / CSS3", level: 95, icon: "Layout" },
      { name: "Responsive Web Design", level: 92, icon: "Layout" }
    ]
  },
  {
    category: "AI, ML & Generative AI",
    icon: "Cpu",
    description: "Artificial intelligence models, data science, and neural networks",
    skills: [
      { name: "Machine Learning & Deep Learning", level: 90, icon: "Cpu" },
      { name: "Data Analysis & Preprocessing", level: 88, icon: "Database" },
      { name: "Model Evaluation & Feature Engineering", level: 85, icon: "Zap" },
      { name: "Generative AI Tools & Prompt Engineering", level: 88, icon: "Sparkles" },
      { name: "OpenCV Computer Vision", level: 84, icon: "Eye" }
    ]
  },
  {
    category: "Databases & Dev Tools",
    icon: "Server",
    description: "Database management, version control, and development environments",
    skills: [
      { name: "MySQL", level: 85, icon: "Database" },
      { name: "Firebase", level: 88, icon: "Cloud" },
      { name: "Git & GitHub", level: 88, icon: "GitBranch" },
      { name: "VS Code", level: 92, icon: "Terminal" },
      { name: "Google Colab & Jupyter Notebook", level: 90, icon: "Terminal" }
    ]
  },
  {
    category: "Soft Skills & Abilities",
    icon: "Wrench",
    description: "Professional interpersonal and problem-solving competencies",
    skills: [
      { name: "Problem Solving & Critical Thinking", level: 95, icon: "CheckCircle2" },
      { name: "Communication Skills", level: 90, icon: "MessageSquare" },
      { name: "Teamwork & Collaboration", level: 92, icon: "User" },
      { name: "Adaptability & Time Management", level: 90, icon: "Clock" }
    ]
  }
];

export const experienceData = [
  {
    id: 1,
    role: "Machine Learning Intern",
    company: "Future Interns",
    period: "May 2026 – June 2026",
    location: "Remote / India",
    description: "Engaged in hands-on AI & Machine Learning project development, predictive modeling, data cleaning, and model performance optimization.",
    highlights: [
      "Preprocessed and cleaned real-world machine learning datasets for training pipelines",
      "Built predictive models using Python and applied supervised learning algorithms",
      "Performed feature engineering, cross-validation, and hyperparameter model evaluation",
      "Collaborated on AI/ML project workflows and intelligent software solutions"
    ]
  }
];

export const educationData = [
  {
    id: 1,
    degree: "B.Tech in Computer Science & Engineering (AI & ML)",
    institution: "Matoshri Pratishthan School of Engineering, Nanded (DBATU University)",
    period: "2023 – Present",
    grade: "Pursuing",
    description: "Specializing in Artificial Intelligence, Machine Learning, Deep Learning, Data Structures & Algorithms, and Software Engineering."
  },
  {
    id: 2,
    degree: "Higher Secondary Certificate (HSC) — Science",
    institution: "Narhar Kurundkar Uchha Madhyamik Vidyalaya, Kurunda (Maharashtra Board)",
    period: "2021 – 2023",
    grade: "Passed with Science Stream",
    description: "Focused on Physics, Chemistry, and Higher Mathematics."
  }
];

export const certificationsData = [
  {
    id: 1,
    title: "Machine Learning Internship",
    issuer: "Future Interns",
    date: "2026",
    credential: "Verified ML Internship Certificate"
  },
  {
    id: 2,
    title: "Full Stack Web Development Internship Program",
    issuer: "Edureka",
    date: "June 2024",
    credential: "Full Stack Web Development Specialization"
  },
  {
    id: 3,
    title: "Introduction to Front-End Development",
    issuer: "Simplilearn",
    date: "April 2025",
    credential: "Front-End Engineering Foundations"
  }
];

export const projectsData = [
  {
    id: 1,
    title: "Face Recognition Attendance System",
    category: "AI & ML",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    description: "AI-powered automated attendance system utilizing Python, OpenCV, Machine Learning algorithms, and Firebase real-time database.",
    tags: ["Python", "OpenCV", "Machine Learning", "Firebase", "Real-Time AI"],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    featured: true,
    fullDetails: {
      problem: "Traditional manual attendance marking is time-consuming, prone to human error, and lacks automated real-time verification.",
      solution: "Developed an intelligent facial detection and recognition model with OpenCV and trained classifiers to automatically log student attendance into Firebase database.",
      keyFeatures: [
        "Real-time face detection & biometric verification",
        "Automated attendance logging into Firebase database",
        "High accuracy model trained with OpenCV algorithms",
        "Performance optimized for low latency recognition"
      ]
    }
  },
  {
    id: 2,
    title: "Attendance Management System",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    description: "Responsive web application built with HTML5, CSS3, JavaScript, Bootstrap, and Firebase for real-time attendance management and reporting.",
    tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Firebase"],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    featured: true,
    fullDetails: {
      problem: "Institutions needed an intuitive, accessible web dashboard to manage student records and attendance reports on all devices.",
      solution: "Engineered a responsive frontend interface backed by Firebase authentication and real-time database sync for instant data retrieval.",
      keyFeatures: [
        "Firebase User Authentication & Role Access",
        "Real-time database record management",
        "Automated attendance report generation",
        "User-friendly responsive Bootstrap interface"
      ]
    }
  }
];

export const servicesData = [
  {
    id: 1,
    title: "Machine Learning & AI Development",
    icon: "Cpu",
    description: "Building predictive ML models, dataset preprocessing pipelines, OpenCV computer vision applications, and Generative AI prompt solutions.",
    features: ["Supervised & Unsupervised ML Models", "Dataset Cleaning & Feature Engineering", "OpenCV Face Recognition & Detection"]
  },
  {
    id: 2,
    title: "React.js & Web Development",
    icon: "Code",
    description: "Crafting modern, responsive Single Page Applications (SPAs) using React.js, HTML5, CSS3, JavaScript, and Bootstrap.",
    features: ["Component-Driven React UIs", "Mobile Responsive Web Design", "Firebase Database & Auth Integration"]
  },
  {
    id: 3,
    title: "Python & C++ Software Development",
    icon: "Terminal",
    description: "Developing clean, structured backend software logic, data analysis scripts, and algorithm implementations using Python and C++.",
    features: ["Object-Oriented Programming (OOP)", "Data Structures & Algorithm Logic", "Data Analysis with Colab & Jupyter"]
  },
  {
    id: 4,
    title: "Database Management & APIs",
    icon: "Server",
    description: "Designing structured MySQL database schemas and integrating Firebase real-time database and cloud storage APIs.",
    features: ["MySQL Relational Databases", "Firebase Realtime DB Sync", "RESTful API Data Handling"]
  }
];

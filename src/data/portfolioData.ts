import {
  Project,
  SkillCategory,
  MLConcept,
  TimelineItem,
  EducationItem,
  CertificationItem,
  AchievementItem,
  DeveloperProfile,
  GitHubRepo,
  StatItem,
} from "../types/index";

export const personalInfo = {
  name: "Farjana Akter Mim",
  shortName: "Farjana Mim",
  title: "Computer Science & Engineering Student",
  subtitle: "Aspiring Full-Stack Developer | ML Enthusiast",
  tagline:
    "I'm a CSE student passionate about web development, software engineering, machine learning, and building practical projects to solve real-world problems.",
  aboutBio: [
    "I’m a Computer Science and Engineering student who enjoys turning ideas into practical projects. I’m currently building my skills in web development, software engineering, machine learning, and problem solving through coursework and hands-on projects.",
    "My learning journey includes developing web applications, exploring machine learning workflows, working with computer graphics, digital image processing, and embedded systems, and continuously improving my programming skills.",
  ],
  email: "farjanaaktermim330@gmail.com",
  github: "https://github.com/Farjana02mim",
  linkedin: "https://www.linkedin.com/in/farjana-akter-mim-1206a636b",
  location: "Bangladesh",
  status: "CSE Student • Open for Internships & Projects",
  resumeAvailable: true,
  resumePath: "/resume/Farjana_Akter_Mim_Resume.pdf",
  profileImagePath: "/images/profile.png",
};

export const quickStats: StatItem[] = [
  {
    label: "Academic & Personal Projects",
    value: "18+",
    subtext: "Web, ML, Graphics & Embedded",
    icon: "FolderGit2",
  },
  {
    label: "Technologies Learned",
    value: "15+",
    subtext: "React, Node, Python, C++, Arduino",
    icon: "Layers",
  },
  {
    label: "GitHub Repositories",
    value: "20+",
    subtext: "Open-source project code",
    icon: "GitPullRequest",
  },
  {
    label: "Currently Exploring",
    value: "ML & Full-Stack",
    subtext: "Hands-on practical systems",
    icon: "Sparkles",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    icon: "Code2",
    description:
      "Core programming languages practiced through academic coursework, problem solving, and projects.",
    skills: [
      { name: "C", level: "Proficient", tag: "Procedural & Memory" },
      { name: "C++", level: "Proficient", tag: "OOP & Algorithms" },
      { name: "Python", level: "Proficient", tag: "ML & Scripting" },
      { name: "Java", level: "Proficient", tag: "OOP" },
      { name: "JavaScript", level: "Proficient", tag: "ES6+ & Web" },
      {
        name: "Assembly Language",
        level: "Developing",
        tag: "Low-Level Programming",
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "Layout",
    description:
      "Modern technologies used for building responsive, accessible, and interactive user interfaces.",
    skills: [
      { name: "HTML", level: "Proficient", tag: "Semantic Markup" },
      { name: "CSS", level: "Proficient", tag: "Responsive Layouts" },
      {
        name: "TypeScript",
        level: "Proficient",
        tag: "JavaScript + Type System",
      },
      { name: "JavaScript", level: "Proficient", tag: "DOM & Logic" },
      { name: "React", level: "Proficient", tag: "Component Architecture" },
      { name: "Vite", level: "Proficient", tag: "Fast Build Tool" },
      { name: "Tailwind CSS", level: "Proficient", tag: "Utility Styling" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: "Server",
    description:
      "Server-side programming, RESTful API design, database schemas, and service integration.",
    skills: [
      { name: "Node.js", level: "Developing", tag: "Runtime Environment" },
      {
        name: "Express.js",
        level: "Developing",
        tag: "REST Routing Framework",
      },
      { name: "REST API", level: "Developing", tag: "Endpoint Architecture" },
      { name: "MongoDB", level: "Developing", tag: "NoSQL Database" },
    ],
  },
  {
    id: "ml",
    title: "Machine Learning & Data",
    icon: "BrainCircuit",
    description:
      "Data analysis, numerical computing, machine learning pipelines, and model evaluation.",
    skills: [
      { name: "Python", level: "Proficient", tag: "Core Language" },
      { name: "Pandas", level: "Developing", tag: "Data Manipulation" },
      { name: "NumPy", level: "Developing", tag: "Numerical Arrays" },
      { name: "Scikit-learn", level: "Developing", tag: "ML Algorithms" },
      { name: "Matplotlib", level: "Developing", tag: "Data Visualization" },
      {
        name: "Data Preprocessing",
        level: "Developing",
        tag: "Pipelines & Scaling",
      },
      {
        name: "Model Evaluation",
        level: "Developing",
        tag: "Metrics & Validation",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    icon: "Wrench",
    description:
      "Version control, development environments, cloud notebooks, and platforms.",
    skills: [
      { name: "Git", level: "Proficient", tag: "Version Control" },
      { name: "GitHub", level: "Proficient", tag: "Code Collaboration" },
      { name: "Firebase", level: "Currently Learning", tag: "Auth & Storage" },
      {
        name: "Jupyter Notebook",
        level: "Developing",
        tag: "Data Experiments",
      },
      { name: "Google Colab", level: "Developing", tag: "Cloud GPU/Notebook" },
      { name: "Linux", level: "Currently Learning", tag: "CLI & Environment" },
    ],
  },
  {
    id: "other",
    title: "Other Areas",
    icon: "Layers",
    description:
      "Specialized academic computing domains, embedded systems, and systems engineering coursework.",
    skills: [
      { name: "Computer Graphics", level: "Developing", tag: "2D/3D & OpenGL" },
      {
        name: "Digital Image Processing",
        level: "Developing",
        tag: "Filters & Transformations",
      },
      {
        name: "Microprocessors and Microcontrollers",
        level: "Developing",
        tag: "Architecture & Assembly",
      },
      {
        name: "Arduino & Embedded Systems",
        level: "Developing",
        tag: "Sensors, Motors & Circuits",
      },
      {
        name: "Digital Electronics",
        level: "Developing",
        tag: "Logic Gates & Displays",
      },
      {
        name: "System Analysis and Design",
        level: "Developing",
        tag: "UML & System Models",
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "christie-inspired-auction-platform",
    title: "Christie-Inspired Auction Platform",
    category: "web",
    categoryLabel: "Web Development",
    description:
      "An editorial fine-art auction and consignment platform built as a client project, featuring multi-role dashboards, accreditation workflows, and real-time auction catalogues.",
    longDescription:
      "A full-stack fine-art auction and consignment platform inspired by Christie's, built as a client project. Features multi-role authentication and dashboards for Admin, Artist, and Collector users, consignor accreditation and artist verification workflows, real-time auction lot catalogues with responsive carousels, and a full-stack architecture using React, Tailwind CSS, Node.js, and MongoDB.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
    ],
    githubClient: undefined,
    githubServer: undefined,
    github: undefined,
    liveDemo: "https://christie-client.vercel.app/",
    featured: true,
    badge: "Client Project",
  },
  {
    id: "zap-shift",
    title: "Zap Shift",
    category: "web",
    categoryLabel: "Web Development",
    description:
      "Built as a hands-on full-stack project to practice modern frontend and backend development, API integration, database management, and responsive UI design.",
    longDescription:
      "A full-stack parcel logistics web application built to practice modern frontend and backend development, user authentication, RESTful API design, MongoDB integration, and responsive Tailwind UI styling.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
    ],
    githubClient: "https://github.com/Farjana02mim/zap-shift-client",
    githubServer: "https://github.com/Farjana02mim/zap-shift-server",
    github: "https://github.com/Farjana02mim/zap-shift-client",
    // TODO: এখানে আপনার deployed live link বসান, e.g. "https://zap-shift.vercel.app"
    liveDemo: undefined, // Coming Soon
    featured: true,
    badge: "Featured Project",
  },
  {
    id: "art-gallery",
    title: "Art Gallery",
    category: "web",
    categoryLabel: "Web Development",
    description:
      "Built as a hands-on full-stack project to practice modern frontend and backend development, API integration, database management, and responsive UI design.",
    longDescription:
      "A full-stack art gallery web application built to practice modern frontend and backend development, RESTful API design, MongoDB integration, and responsive Tailwind UI styling.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
    ],
    githubClient: "https://github.com/Farjana02mim/Art-Gallery-Client",
    githubServer: "https://github.com/Farjana02mim/Art-Gallery-Server",
    github: "https://github.com/Farjana02mim/Art-Gallery-Client",
    liveDemo: "https://art-gallery-85d90.web.app/",
    featured: true,
    badge: "Featured Project",
  },
  {
    id: "pet-adoption-supply",
    title: "Pet Adoption Supply",
    category: "web",
    categoryLabel: "Web Development",
    description:
      "Built as a hands-on full-stack project to practice modern frontend and backend development, API integration, database management, and responsive UI design.",
    longDescription:
      "A full-stack pet adoption and supply platform built to practice modern frontend and backend development, RESTful API design, MongoDB integration, and responsive Tailwind UI styling.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
    ],
    githubClient: "https://github.com/Farjana02mim/petAdoption-client",
    githubServer: "https://github.com/Farjana02mim/petAdoptionSupply-server",
    github: "https://github.com/Farjana02mim/petAdoption-client",
    liveDemo: "https://pet-adoption-supply.web.app/",
    featured: true,
    badge: "Featured Project",
  },
  {
    id: "tuition-bd",
    title: "TuitionBD",
    category: "web",
    categoryLabel: "Web Development",
    description:
      "A tuition-finding platform that connects students and guardians with tutors, with a React frontend and a REST API backend.",
    longDescription:
      "A full-stack tuition-finding web application that helps students and guardians discover tutors and post tuition requests. The client provides a responsive interface for browsing and managing profiles, while the server handles authentication, data management, and RESTful API endpoints.",
    // TODO: confirm the exact tech stack from your repositories
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
    ],
    githubClient: "https://github.com/Farjana02mim/tuitionBD_Client",
    githubServer: "https://github.com/Farjana02mim/tuitionBD_Server",
    github: "https://github.com/Farjana02mim/tuitionBD_Client",
    liveDemo: undefined,
    featured: false,
    badge: "Full-Stack Project",
  },
  {
    id: "rainfall-prediction",
    title: "Rainfall Prediction Classifier",
    category: "ml",
    categoryLabel: "Machine Learning",
    description:
      "Explored supervised classification workflows, weather data preprocessing, and model evaluation techniques using Scikit-learn.",
    longDescription:
      "A machine learning coursework project focused on predictive modeling, exploratory data analysis, feature engineering, and classification metrics using Scikit-learn.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Logistic Regression",
      "Random Forest",
      "Data Preprocessing",
      "Model Evaluation",
    ],
    github: "https://github.com/Farjana02mim/Rainfall_Prediction",
    liveDemo: undefined,
    featured: false,
    badge: "Coursework Project",
  },
  {
    id: "computer-graphics-project",
    title: "Computer Graphics Project",
    category: "graphics",
    categoryLabel: "Computer Graphics",
    description:
      "Developed while learning fundamental computer graphics concepts, 2D/3D transformations, and interactive rendering algorithms in OpenGL.",
    longDescription:
      "An academic computer graphics project focused on implementing and exploring fundamental computer graphics concepts, rendering pipelines, transformations, and geometric algorithms.",
    technologies: ["C++", "OpenGL", "Computer Graphics", "Graphics Algorithms"],
    github: "https://github.com/Farjana02mim/Computer_Graphics_Project",
    liveDemo: undefined,
    featured: false,
    badge: "Academic Project",
  },
  {
    id: "university-management",
    title: "University Management System",
    category: "other",
    categoryLabel: "Other",
    description:
      "Console-based object-oriented academic administration system built with C++ and binary file storage.",
    longDescription:
      "An academic project implementing a university management system with class hierarchies applying inheritance, encapsulation, and polymorphism, along with persistent file storage for managing student records, course enrollment, and grade calculation.",
    technologies: ["C++", "OOP", "Data Structures", "File Handling"],
    github: "https://github.com/Farjana02mim/University_Management_System",
    liveDemo: undefined,
    featured: false,
    badge: "Academic Project",
  },
  {
    id: "jstu-management-system",
    title: "JSTU Management System",
    category: "other",
    categoryLabel: "Other",
    description:
      "Management system built for Jamalpur Science and Technology University to digitize and organize academic and administrative records.",
    longDescription:
      "An academic project that provides a centralized system for managing university records such as students, departments, and academic information, using structured data handling and CRUD operations to replace manual record keeping.",
    // TODO: confirm the actual stack from the repository
    technologies: ["C++", "OOP", "File Handling"],
    github: "https://github.com/Farjana02mim/JSTU-Management-System",
    liveDemo: undefined,
    featured: false,
    badge: "Academic Project",
  },
  {
    id: "obstacle-avoiding-robot",
    title: "Obstacle Avoiding Robot",
    category: "other",
    categoryLabel: "Embedded Systems",
    description:
      "Autonomous Arduino-based robot that detects obstacles in its path and navigates around them without human control.",
    longDescription:
      "An Arduino robotics project that uses an ultrasonic sensor to measure distance in real time, with motor-driver control logic that makes the robot stop, turn, and re-route itself automatically around obstacles.",
    technologies: ["Arduino", "C++", "Ultrasonic Sensor", "Motor Driver"],
    github: "https://github.com/Farjana02mim/Obstacle-Avoiding-Robot",
    liveDemo: undefined,
    featured: false,
    badge: "Embedded Project",
  },
  {
    id: "stepper-motor-control",
    title: "Stepper Motor Control",
    category: "other",
    categoryLabel: "Embedded Systems",
    description:
      "Arduino project for controlling the rotation, direction, and step count of a stepper motor with precise positioning.",
    longDescription:
      "An embedded systems project that interfaces a stepper motor with a driver module and Arduino, implementing control code for speed, direction, and rotation angle for accurate step-by-step movement.",
    technologies: ["Arduino", "C++", "Stepper Motor", "Embedded Systems"],
    github: "https://github.com/Farjana02mim/Stepper-Motor",
    liveDemo: undefined,
    featured: false,
    badge: "Embedded Project",
  },
  {
    id: "seven-segment-arduino",
    title: "Seven Segment Display with Arduino Uno",
    category: "other",
    categoryLabel: "Embedded Systems",
    description:
      "Arduino Uno project that drives a seven-segment display to show digits through digital output pin control.",
    longDescription:
      "A digital electronics project that maps Arduino digital pins to display segments to render the digits 0-9, with logic for counting and displaying numbers.",
    technologies: [
      "Arduino Uno",
      "C++",
      "Seven Segment Display",
      "Digital Electronics",
    ],
    github: "https://github.com/Farjana02mim/Seven-Segment-Arduino-Uno",
    liveDemo: undefined,
    featured: false,
    badge: "Embedded Project",
  },
  {
    id: "logic-gates-arduino",
    title: "Logic Gates with Arduino",
    category: "other",
    categoryLabel: "Embedded Systems",
    description:
      "Arduino implementation of basic logic gates that demonstrates digital logic behavior with real hardware inputs and outputs.",
    longDescription:
      "A hardware project implementing AND, OR, NOT, and other gate operations using Arduino input and output pins, verifying truth tables with switches and LEDs to connect theory with practice.",
    technologies: ["Arduino", "C++", "Digital Logic", "LEDs"],
    github: "https://github.com/Farjana02mim/LogicGatesAuduino",
    liveDemo: undefined,
    featured: false,
    badge: "Embedded Project",
  },
  {
    id: "light-sensor-ldr",
    title: "Light Sensor using LDR",
    category: "other",
    categoryLabel: "Embedded Systems",
    description:
      "Light-sensing circuit that uses an LDR with Arduino to detect ambient brightness and trigger actions automatically.",
    longDescription:
      "An Arduino project that reads analog values from a Light Dependent Resistor to measure surrounding light intensity, with threshold-based logic that switches outputs on or off, like an automatic night light.",
    technologies: ["Arduino", "C++", "LDR", "Analog Sensors"],
    github: "https://github.com/Farjana02mim/Light_Sensor_LDR",
    liveDemo: undefined,
    featured: false,
    badge: "Embedded Project",
  },
  {
    id: "traffic-light-system",
    title: "Traffic Light Controller",
    category: "other",
    categoryLabel: "Embedded Systems",
    description:
      "Arduino-based traffic light simulation that cycles through red, yellow, and green signals with timed control logic.",
    longDescription:
      "An embedded programming project that designs a timing sequence for signal changes using LEDs and Arduino digital outputs, modeling real-world traffic control behavior.",
    technologies: ["Arduino", "C++", "LEDs", "Embedded Systems"],
    github: "https://github.com/Farjana02mim/Traffic_Light",
    liveDemo: undefined,
    featured: false,
    badge: "Embedded Project",
  },
  {
    id: "assembly-language-programs",
    title: "Assembly Language Programs",
    category: "other",
    categoryLabel: "Low-Level Programming",
    description:
      "Collection of low-level assembly programs demonstrating registers, memory operations, and processor-level instruction flow.",
    longDescription:
      "A collection of assembly programs covering arithmetic, loops, conditionals, and input/output operations, built to understand how high-level code maps to machine-level instructions.",
    technologies: [
      "Assembly Language",
      "Low-Level Programming",
      "Computer Architecture",
    ],
    github: "https://github.com/Farjana02mim/Assembly_Language",
    liveDemo: undefined,
    featured: false,
    badge: "Learning Repository",
  },
  {
    id: "basics-of-cg",
    title: "Basics of Computer Graphics",
    category: "graphics",
    categoryLabel: "Computer Graphics",
    description:
      "Explored core graphics algorithms including rasterization, line-drawing, clipping, and geometric rendering in C++.",
    longDescription:
      "A collection of fundamental computer graphics work created while learning core graphics programming concepts, coordinate mapping, and rasterization algorithms.",
    technologies: ["C++", "Computer Graphics", "Rasterization", "Algorithms"],
    github: "https://github.com/Farjana02mim/Basics_of_CG",
    liveDemo: undefined,
    featured: false,
    badge: "Learning Repository",
  },
  {
    id: "panda-project",
    title: "Panda Project",
    category: "other",
    categoryLabel: "Other",
    description:
      "Developed while exploring data analysis, pandas processing, and statistical methods in Python as part of my practical learning journey.",
    longDescription:
      "An academic programming project developed as part of my learning journey to explore data manipulation, tabular structures, and data analysis using Python.",
    technologies: ["Python", "Pandas", "Data Analysis", "Matplotlib"],
    github: "https://github.com/Farjana02mim/Panda_Project02",
    liveDemo: undefined,
    featured: false,
    badge: "Learning Repository",
  },
];

export const mlTopics: MLConcept[] = [
  {
    name: "Supervised Learning",
    category: "Supervised",
    description:
      "Training models on labeled datasets to learn mapping functions between feature matrices and ground truth target variables.",
  },
  {
    name: "Linear & Multiple Linear Regression",
    category: "Supervised",
    description:
      "Modeling linear relationships between continuous target variables and single or multi-dimensional independent features with residual error minimization.",
  },
  {
    name: "Logistic Regression",
    category: "Supervised",
    description:
      "Binary and multiclass probabilistic classification utilizing sigmoid/softmax activation functions for log-odds boundary estimation.",
  },
  {
    name: "K-Nearest Neighbors (KNN)",
    category: "Algorithms",
    description:
      "Instance-based non-parametric learning using distance metrics (Euclidean, Manhattan) for spatial proximity classification and regression.",
  },
  {
    name: "Support Vector Machines (SVM)",
    category: "Algorithms",
    description:
      "Finding optimal separating hyperplanes maximizing the margin between classes with linear and kernel-based decision boundaries.",
  },
  {
    name: "Random Forest & Ensembles",
    category: "Algorithms",
    description:
      "Bagging ensemble technique constructing multiple randomized decision trees to reduce variance, improve generalization, and rank feature importance.",
  },
  {
    name: "Data Preprocessing & Feature Engineering",
    category: "Pipeline",
    description:
      "Imputation of missing data, standard scaling/normalization, categorical one-hot encoding, and feature extraction for model readiness.",
  },
  {
    name: "Model Evaluation & Confusion Matrix",
    category: "Evaluation",
    description:
      "In-depth diagnostic evaluation evaluating True Positives, False Positives, False Negatives, Accuracy, Precision, Recall, and F1-Score.",
  },
  {
    name: "True Positive Rate (Sensitivity / Recall)",
    category: "Evaluation",
    description:
      "Critical evaluation metric (TPR = TP / (TP + FN)) ensuring high recall for critical prediction domains like precipitation and medical diagnostics.",
  },
];

export const learningJourney: TimelineItem[] = [
  {
    id: "programming-fundamentals",
    title: "Programming Fundamentals",
    period: "Core Foundations",
    category: "Foundational CS",
    description:
      "Structured programming and problem solving in C and C++, focusing on data structures, algorithms, memory, and OOP.",
    skills: [
      "C",
      "C++",
      "Data Structures",
      "Algorithms",
      "OOP",
      "Problem Solving",
    ],
    icon: "Terminal",
  },
  {
    id: "web-development",
    title: "Web Development",
    period: "Core Web Foundations",
    category: "Web Foundations",
    description:
      "Building foundational responsive web layouts with HTML5, CSS3, and core JavaScript DOM scripting.",
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    icon: "Layout",
  },
  {
    id: "react-frontend",
    title: "React & Frontend Development",
    period: "Modern UI Engineering",
    category: "Frontend Engineering",
    description:
      "Developing interactive, component-driven client applications using React, Vite, and Tailwind CSS.",
    skills: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Component UI",
      "State Management",
    ],
    icon: "Code",
  },
  {
    id: "backend-api",
    title: "Backend & API Development",
    period: "Server & Databases",
    category: "Backend Engineering",
    description:
      "Designing RESTful backend APIs with Node.js and Express, implementing database persistence with MongoDB.",
    skills: ["Node.js", "Express.js", "REST API", "MongoDB", "Firebase"],
    icon: "Server",
  },
  {
    id: "embedded-systems",
    title: "Embedded Systems & Hardware",
    period: "Hardware Meets Code",
    category: "Embedded & Low-Level",
    description:
      "Building hardware projects with Arduino, including sensors, motors, displays, and logic circuits, along with assembly language programming to understand how code runs on the processor.",
    skills: [
      "Arduino",
      "Assembly Language",
      "Digital Electronics",
      "Sensors & Motors",
    ],
    icon: "Terminal",
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    period: "Data & Intelligence",
    category: "Machine Learning & Data",
    description:
      "Data analysis, preprocessing, exploratory workflows, and predictive modeling using Python, Pandas, NumPy, and Scikit-learn.",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Model Evaluation",
    ],
    icon: "BrainCircuit",
  },
  {
    id: "advanced-projects",
    title: "Advanced Projects",
    period: "Practical Systems",
    category: "Practical Systems & Graphics",
    description:
      "Building integrated software systems like Zap Shift, Art Gallery, Pet Adoption Supply, TuitionBD, computer graphics renderers in OpenGL, and digital image processing applications.",
    skills: [
      "Full-Stack Systems",
      "Computer Graphics",
      "DIP",
      "Continuous Learning",
    ],
    icon: "Rocket",
  },
];

export const educationData: EducationItem = {
  degree: "Bachelor of Science in Computer Science & Engineering (CSE)",
  field: "Computer Science and Engineering",
  institution: "Jamalpur Science and Technology University",
  cgpa: "3.83",
  period: "August 2023 – August 2027",
  status: "Undergraduate Student (CSE)",
  location: "Jamalpur, Bangladesh",
  semesterGrades: [
    {
      id: "sem-1-1",
      semester: "1st Year 1st Term",
      shortName: "1.1",
      gpa: 3.52,
      maxGpa: 4.0,
      year: "1st Year",
      term: "1st Term",
      percentage: 88.0,
      status: "Completed",
      trend: "steady",
    },
    {
      id: "sem-1-2",
      semester: "1st Year 2nd Term",
      shortName: "1.2",
      gpa: 3.87,
      maxGpa: 4.0,
      year: "1st Year",
      term: "2nd Term",
      achievement: "1st Year 2nd Position & Scholarship",
      percentage: 96.75,
      status: "Completed",
      trend: "up",
    },
    {
      id: "sem-2-1",
      semester: "2nd Year 1st Term",
      shortName: "2.1",
      gpa: 3.86,
      maxGpa: 4.0,
      year: "2nd Year",
      term: "1st Term",
      percentage: 96.5,
      status: "Completed",
      trend: "steady",
    },
    {
      id: "sem-2-2",
      semester: "2nd Year 2nd Term",
      shortName: "2.2",
      gpa: 3.97,
      maxGpa: 4.0,
      year: "2nd Year",
      term: "2nd Term",
      achievement: "2nd Year 2nd Position & Scholarship Certificate",
      percentage: 99.25,
      status: "Completed",
      trend: "peak",
    },
    {
      id: "sem-3-1",
      semester: "3rd Year 1st Term",
      shortName: "3.1",
      gpa: 3.94,
      maxGpa: 4.0,
      year: "3rd Year",
      term: "1st Term",
      achievement: "1st Position",
      percentage: 98.44,
      status: "Completed",
      trend: "peak",
    },
  ],
  coursework: [
    "Data Structures & Algorithms",
    "Database Systems",
    "Computer Networks",
    "Computer Architecture",
    "Microprocessors",
    "Digital Image Processing",
    "Computer Graphics",
    "System Analysis & Design",
    "Machine Learning",
  ],
  highlights: [
    "Developing strong foundational skills in core computer science, algorithmic theory, and software engineering",
    "Hands-on laboratory coursework covering graphics algorithms, database schemas, and networking protocols",
    "Active participation in academic technical coursework, collaborative student projects, and code repositories",
  ],
  academicAchievements: [
    {
      id: "scholarship-1st-year",
      title: "1st Year — 2nd Position",
      year: "1st Year",
      position: "2nd Position",
      award: "Scholarship",
      description:
        "Secured 2nd position in 1st Year and received a scholarship.",
    },
    {
      id: "scholarship-2nd-year",
      title: "2nd Year — 2nd Position",
      year: "2nd Year",
      position: "2nd Position",
      award: "Scholarship",
      description:
        "Secured 2nd position in 2nd Year and received a scholarship.",
    },
  ],
};

export const certifications: CertificationItem[] = [
  {
    id: "ml-python-ibm",
    title: "Machine Learning with Python",
    issuer: "Coursera / IBM",
    date: "August 2026",
    description:
      "Applied machine learning coursework covering classification algorithms, regression, data preprocessing, and Scikit-learn evaluation metrics.",
    credentialUrl: "https://lnkd.in/gtn-9d7x",
    verified: true,
    skills: [
      "Python",
      "Scikit-learn",
      "Supervised Learning",
      "Model Evaluation",
    ],
    isPlaceholder: false,
    image: "/certificates/coursera-ml-python-ibm.jpg",
  },
  {
    id: "ieee-membership",
    title: "IEEE Membership",
    issuer: "IEEE",
    date: "2026",
    description:
      "Recognized as a Student Member in good standing, denoting a personal and professional commitment to the advancement of technology.",
    credentialUrl: undefined,
    verified: true,
    skills: ["Professional Development", "Technology Community", "Networking"],
    isPlaceholder: false,
    image: "/certificates/ieee-membership-2026.jpg",
  },
  {
    id: "ieee-wie-membership",
    title: "IEEE Women in Engineering (WIE) Membership",
    issuer: "IEEE Women in Engineering",
    date: "2026",
    description:
      "Student Member of IEEE Women in Engineering, a global network supporting and inspiring women in engineering and technology.",
    credentialUrl: undefined,
    verified: true,
    skills: ["Women in Tech", "Engineering Community", "Leadership"],
    isPlaceholder: false,
    image: "/certificates/ieee-wie-membership-2026.jpg",
  },
  {
    id: "jstu-training-deep-learning-explainable-ai-2026",
    title: "Deep Learning & Explainable AI — Training Program",
    issuer: "JSTU IEEE Student Branch & JSTU Robotics Club",
    date: "2026",
    description:
      "Successfully participated in the 3 Days Hands-on Training Program, Learn to Conduct Research with “Deep Learning & Explainable AI: From Foundation to Publication,” held at Jamalpur Science & Technology University (JSTU), Bangladesh.",
    credentialUrl: undefined,
    verified: true,
    skills: ["Deep Learning", "Explainable AI", "Research"],
    isPlaceholder: false,
    image: "/certificates/deep-learning-explainable-ai-training-2026.png",
  },
  {
    id: "cert-placeholder-1",
    title: "Add Certification",
    issuer: "[Add Platform / e.g. Udemy, edX, HackerRank]",
    date: "[Add Completion Date]",
    description:
      "Upcoming or completed certification covering specialized programming, full-stack development, or cloud technologies.",
    credentialUrl: undefined,
    verified: false,
    skills: ["[Add Key Skill 1]", "[Add Key Skill 2]"],
    isPlaceholder: true,
  },
];

export const achievementsData: AchievementItem[] = [
  {
    id: "scholarship-1st-year",
    title: "1st Year — 2nd Position — Merit Scholarship",
    category: "Academic",
    organization: "Jamalpur Science and Technology University",
    date: "2023",
    description:
      "Awarded the Merit Scholarship-2023 for securing 2nd position at the 1st Year B.Sc Engineering Examination, Dept. of CSE.",
    icon: "GraduationCap",
    isPlaceholder: false,
    image: "/certificates/merit-scholarship-2023.png",
  },
  {
    id: "robotics-iot-workshop",
    title: "Workshop on Robotics & IoT",
    category: "Workshop",
    organization:
      "National Conference on Robotics & IoT, Dept. of CSE, BSFMSTU",
    date: "2024",
    description:
      "Participated in a national-level workshop exploring robotics and IoT concepts, hands-on sessions, and applied engineering practices.",
    icon: "Layers",
    isPlaceholder: false,
    image: "/certificates/robotics-iot-workshop-participation.png",
  },
  {
    id: "robotics-iot-poster",
    title: "Poster Presentation — Top Girls Team",
    category: "Competition",
    organization:
      "National Conference on Robotics & IoT, Dept. of CSE, BSFMSTU",
    date: "2024",
    description:
      "Presented a research poster at the National Conference on Robotics & IoT, recognized as part of the Top Girls Team.",
    icon: "Trophy",
    isPlaceholder: false,
    image: "/certificates/robotics-iot-poster-presentation.png",
  },
  {
    id: "innovation-showcasing-2024",
    title: "Innovation Showcasing Programme",
    category: "Project Showcase",
    organization: "E-Governance and Innovation Committee, BSFMSTU",
    date: "08 May 2024",
    description:
      "Participated in the Innovation Showcasing programme organized by the E-Governance and Innovation Committee at Bangamata Sheikh Fojilatunnesa Mujib Science & Technology University.",
    icon: "Sparkles",
    isPlaceholder: false,
    image: "/certificates/innovation-showcasing-2024.png",
  },
  {
    id: "july-uprising-day-2024",
    title: "July Uprising Day — Video Content Competition (3rd Place)",
    category: "Competition",
    organization: "Jamalpur Science & Technology University",
    date: "2024",
    description:
      'Secured 3rd position in a subject-based video content competition themed "Smriti, Sangram O Rashtrachinta: July-August 2024 Smrone" on the July Uprising.',
    icon: "Award",
    isPlaceholder: false,
    image: "/certificates/july-uprising-day-2024.png",
  },
  {
    id: "ndf-bd-debate-2025",
    title: "First NDF BD Debate Festival",
    category: "Competition",
    organization:
      "National Debate Federation Bangladesh & JSTU Debating Society",
    date: "2025",
    description:
      "Actively participated in the First NDF BD Debate Festival organized by the JSTU Debating Society, engaging in the battle of ideas on an intellectual platform.",
    icon: "Award",
    isPlaceholder: false,
    image: "/certificates/ndf-bd-debate-festival-2025.png",
  },
  {
    id: "jstu-iupc-2025",
    title: "JSTU IUPC 2025 — Top Girls Team",
    category: "Competition",
    organization: "JSTU Programming Contest 2025",
    date: "2025",
    description:
      "Recognized as part of the Top Girls Team at the JSTU Inter-University Programming Contest (IUPC) 2025.",
    icon: "Trophy",
    isPlaceholder: false,
    image: "/certificates/jstu-iupc-2025-top-girls-team.jpg",
  },
  {
    id: "phire-dekha-july-2nd",
    title: '"Phire Dekha July" Essay & Quiz Competition — 2nd Place',
    category: "Competition",
    organization: "University-level Essay & Quiz Competition",
    date: "2026",
    description:
      'Grateful to have secured 2nd place in the "Phire Dekha July" Essay and Quiz Competition.',
    icon: "Award",
    isPlaceholder: false,
    image: "/certificates/phire-dekha-july-quiz-2nd-place.png",
  },
  {
    id: "ieee-paving-pathways-2026",
    title: "Paving Pathways to Professional Development through IEEE",
    category: "Workshop",
    organization: "IEEE JSTU Student Branch",
    date: "22 July 2026",
    description:
      'Participated in the seminar on "Paving Pathways to Professional Development and International Recognition through IEEE" at JSTU.',
    icon: "Layers",
    isPlaceholder: false,
    image: "/certificates/ieee-paving-pathways-seminar-2026.jpg",
  },
  {
    id: "ieee-beyond-membership-2026",
    title: "IEEE Beyond Membership Webinar",
    category: "Workshop",
    organization: "IEEE JSTU & IEEE PUST Student Branch",
    date: "2 August 2026",
    description:
      'Participated in the webinar "IEEE Beyond Membership: Unlocking Research, Innovation, Funding, Awards, and Leadership Opportunities."',
    icon: "Layers",
    isPlaceholder: false,
    image: "/certificates/ieee-beyond-membership-webinar-2026.jpg",
  },
  {
    id: "jstu-seminar-competitive-programming-2026",
    title: "JSTU Seminar 2026 — Competitive Programming & Problem-Solving",
    category: "Seminar",
    organization: "Institutional Quality Assurance Cell (IQAC), JSTU",
    date: "27 August 2026",
    description:
      'Participated in the seminar "Competitive Programming and Problem-Solving for Career Excellence," organized by the Institutional Quality Assurance Cell (IQAC), JSTU, with technical support from the Department of CSE, JSTU. The keynote speaker was Professor Dr. Md. Kaykobad, Distinguished Professor, Department of CSE, BRAC University.',
    icon: "Code2",
    isPlaceholder: false,
    image: "/certificates/jstu-seminar-competitive-programming-2026.png",
  },
  {
    id: "jstu-iupc-2026-participation",
    title: "JSTU IUPC 2026 — Participation Certificate",
    category: "Programming Contest",
    organization: "JSTU Inter-University Programming Contest",
    date: "2026",
    description:
      "Successfully participated in the JSTU Inter-University Programming Contest 2026, demonstrating active engagement, competitive programming skills, teamwork, and problem-solving abilities.",
    icon: "Code2",
    isPlaceholder: false,
    image: "/certificates/jstu-iupc-2026-participation.png",
  },
  {
    id: "jstu-iupc-top-girls-team-2026",
    title: "JSTU IUPC 2026 — Top Girls Team",
    category: "Programming Contest",
    organization: "JSTU Inter-University Programming Contest",
    date: "2026",
    description:
      "Recognized as a member of the Top Girls Team for outstanding performance, active participation, and strong problem-solving skills in the Inter-University Programming Contest 2026.",
    icon: "Trophy",
    isPlaceholder: false,
    image: "/certificates/top-girls-team-iupc-2026.png",
  },
  {
    id: "coldcofe-webinar-2026-career-guideline-mnc",
    title:
      "ColdCofe Webinar 2026 — Career Guideline & Preparation About the Multinational Company in Bangladesh",
    category: "Webinar",
    organization: "ColdCofe Global Tech Community",
    date: "2026",
    description:
      "Successfully participated in the webinar on Career Guideline & Preparation About the Multinational Company in Bangladesh, organized by ColdCofe Global Tech Community in collaboration with IEEE JSTU Student Branch, IEEE HSTU Student Branch, JSTU Robotics Club, and other partner organizations. The session was led by Abdullah Al Mamun, Founder & CTO of ColdCofe, offering practical guidance on career preparation and professional growth in multinational companies.",
    icon: "Briefcase",
    isPlaceholder: false,
    image: "/certificates/coldcofe-webinar-career-guideline-2026.png",
  },
  {
    id: "grameenphone-academy-genai-prompt-engineering-2026",
    title: "Grameenphone Academy — GenAI and Prompt Engineering",
    category: "Course",
    organization: "Grameenphone Academy",
    date: "2026",
    description:
      "Successfully completed the course on GenAI and Prompt Engineering, organized by Grameenphone Academy. Gained practical knowledge on generative AI tools, effective prompt writing techniques, and their application in text, image, video, and voice generation for improved productivity.",
    icon: "Sparkles",
    isPlaceholder: false,
    image:
      "/certificates/grameenphone-academy-genai-prompt-engineering-2026.png",
  },
  {
    id: "grameenphone-academy-personal-branding-ai-era-2026",
    title: "Grameenphone Academy — Personal Branding in AI Era",
    category: "Course",
    organization: "Grameenphone Academy",
    date: "2026",
    description:
      "Successfully completed the course on Personal Branding in AI Era, organized by Grameenphone Academy. Learned how to build an authentic personal brand through value creation, unique value proposition, profile optimization, and the ethical use of AI in professional development.",
    icon: "UserCircle",
    isPlaceholder: false,
    image:
      "/certificates/grameenphone-academy-personal-branding-ai-era-2026.png",
  },
  {
    id: "grameenphone-academy-career-with-ai-2026",
    title: "Grameenphone Academy — Career with AI",
    category: "Course",
    organization: "Grameenphone Academy (in collaboration with LEAD Academy)",
    date: "2026",
    description:
      "Successfully completed the course on Career with AI, organized by Grameenphone Academy in collaboration with LEAD Academy. Covered practical career skills including resume optimization, effective workplace communication, interview preparation using the STAR method, and leveraging AI tools for career growth and future-of-work readiness.",
    icon: "Briefcase",
    isPlaceholder: false,
    image: "/certificates/grameenphone-academy-career-with-ai-2026.png",
  },
  {
    id: "science-spark-cyber-security-awareness-2026",
    title: "Cyber Security Awareness Workshop — Certificate of Participation",
    category: "Workshop",
    organization: "Science Spark (Media Partner: The Elevatex)",
    date: "10 September 2026",
    description:
      "Successfully participated in the Cyber Security Awareness Workshop organized by Science Spark. Covered the fundamentals of cyber security and why it matters, common cyber threats, phishing and online scams, password security, two-factor authentication (2FA), and safe internet habits — with an emphasis on digital privacy, responsible internet usage, and building individual awareness for a safer digital environment.",
    icon: "ShieldCheck",
    isPlaceholder: false,
    image: "/certificates/science-spark-cyber-security-awareness-2026.png",
  },
  {
    id: "begum-khaleda-zia-5km-marathon-2026",
    title: "Begum Khaleda Zia 5KM Marathon — Certificate of Participation",
    category: "Sports",
    organization:
      "Bangladesh Jatiyotabadi Chatrodol, Jamalpur Science & Technology University",
    date: "30 October 2026",
    description:
      "Successfully participated in the Begum Khaleda Zia 5KM Marathon organized by Bangladesh Jatiyotabadi Chatrodol, Jamalpur Science and Technology University, held on Friday, 30 October 2026. Participated as a runner with BIB Number 2202077.",
    icon: "Award",
    isPlaceholder: false,
    image: "/certificates/begum-khaleda-zia-5km-marathon-2026.jpeg",
  },
  {
    id: "science-spark-legal-awareness-2026",
    title: "Basic Legal Awareness & Rights Workshop — Certificate of Participation",
    category: "Workshop",
    organization: "Science Spark",
    date: "7 November 2026",
    description:
      "Successfully participated in the workshop \"Basic Legal Awareness & Rights,\" organized by Science Spark. The workshop focused on building awareness of fundamental legal rights and responsibilities, with an emphasis on informed decision-making, personal growth, and academic excellence. Certificate ID: SL-SSWS0019B.",
    icon: "ShieldCheck",
    isPlaceholder: false,
    image: "/certificates/science-spark-legal-awareness-workshop-2026.png",
  },
];

export const developerProfiles: DeveloperProfile[] = [
  {
    id: "github",
    platform: "GitHub",
    username: "Farjana02mim",
    url: "https://github.com/Farjana02mim",
    description:
      "Explore my open-source code repositories, academic projects, computer graphics code, embedded systems work, and machine learning pipelines.",
    icon: "Github",
    accentColor: "from-blue-500/20 to-indigo-500/10",
    stats: "20+ Repositories • Active Building",
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    username: "farjana-akter-mim-1206a636b",
    url: "https://www.linkedin.com/in/farjana-akter-mim-1206a636b",
    description:
      "Connect with me professionally, follow my academic progression, and collaborate on internships and engineering projects.",
    icon: "Linkedin",
    accentColor: "from-cyan-500/20 to-blue-500/10",
    stats: "CSE Student • Open for Opportunities",
  },
];

export const githubRepos: GitHubRepo[] = [
  {
    name: "christie-inspired-auction-platform",
    description:
      "Editorial fine-art auction and consignment platform inspired by Christie's, featuring multi-role authentication, consignor accreditation, and real-time auction lot catalogues.",
    language: "JavaScript / React",
    languageColor: "#f7df1e",
    stars: 0,
    forks: 0,
    url: "https://christie-client.vercel.app/",
    topics: [
      "react",
      "tailwindcss",
      "nodejs",
      "mongodb",
      "auction-platform",
      "full-stack",
    ],
    updatedAt: "Recently Updated",
  },
  {
    name: "zap-shift-client",
    description:
      "Modern, responsive React frontend for the Zap Shift parcel management and logistics platform.",
    language: "JavaScript / React",
    languageColor: "#f7df1e",
    stars: 1,
    forks: 0,
    url: "https://github.com/Farjana02mim/zap-shift-client",
    topics: ["react", "tailwindcss", "vite", "frontend", "parcel-management"],
    updatedAt: "Recently Updated",
  },
  {
    name: "zap-shift-server",
    description:
      "Robust Node.js and Express RESTful backend with authentication and database services for Zap Shift.",
    language: "JavaScript / Node.js",
    languageColor: "#68a063",
    stars: 1,
    forks: 0,
    url: "https://github.com/Farjana02mim/zap-shift-server",
    topics: ["nodejs", "express", "rest-api", "mongodb", "jwt-auth"],
    updatedAt: "Recently Updated",
  },
  {
    name: "Art-Gallery-Client",
    description:
      "React and Tailwind CSS frontend for the Art Gallery full-stack showcase application.",
    language: "JavaScript / React",
    languageColor: "#f7df1e",
    stars: 1,
    forks: 0,
    url: "https://github.com/Farjana02mim/Art-Gallery-Client",
    topics: ["react", "tailwindcss", "vite", "frontend", "art-gallery"],
    updatedAt: "Recently Updated",
  },
  {
    name: "Art-Gallery-Server",
    description:
      "Node.js and Express REST API backend with MongoDB for the Art Gallery application.",
    language: "JavaScript / Node.js",
    languageColor: "#68a063",
    stars: 1,
    forks: 0,
    url: "https://github.com/Farjana02mim/Art-Gallery-Server",
    topics: ["nodejs", "express", "rest-api", "mongodb"],
    updatedAt: "Recently Updated",
  },
  {
    name: "petAdoption-client",
    description:
      "React and Tailwind CSS frontend for the Pet Adoption Supply full-stack platform.",
    language: "JavaScript / React",
    languageColor: "#f7df1e",
    stars: 1,
    forks: 0,
    url: "https://github.com/Farjana02mim/petAdoption-client",
    topics: ["react", "tailwindcss", "vite", "frontend", "pet-adoption"],
    updatedAt: "Recently Updated",
  },
  {
    name: "petAdoptionSupply-server",
    description:
      "Node.js and Express REST API backend with MongoDB for the Pet Adoption Supply platform.",
    language: "JavaScript / Node.js",
    languageColor: "#68a063",
    stars: 1,
    forks: 0,
    url: "https://github.com/Farjana02mim/petAdoptionSupply-server",
    topics: ["nodejs", "express", "rest-api", "mongodb"],
    updatedAt: "Recently Updated",
  },
  {
    name: "tuitionBD_Client",
    description:
      "Responsive React frontend for TuitionBD, a platform connecting students and guardians with tutors.",
    language: "JavaScript / React",
    languageColor: "#f7df1e",
    stars: 0,
    forks: 0,
    url: "https://github.com/Farjana02mim/tuitionBD_Client",
    topics: ["react", "tailwindcss", "frontend", "tuition", "full-stack"],
    updatedAt: "Recently Updated",
  },
  {
    name: "tuitionBD_Server",
    description:
      "Node.js and Express REST API backend handling authentication, tutor data, and tuition requests for TuitionBD.",
    language: "JavaScript / Node.js",
    languageColor: "#68a063",
    stars: 0,
    forks: 0,
    url: "https://github.com/Farjana02mim/tuitionBD_Server",
    topics: ["nodejs", "express", "rest-api", "mongodb"],
    updatedAt: "Recently Updated",
  },
  {
    name: "Rainfall_Prediction",
    description:
      "Supervised classification workflows for rainfall prediction using weather data and Scikit-learn.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 1,
    forks: 0,
    url: "https://github.com/Farjana02mim/Rainfall_Prediction",
    topics: ["python", "scikit-learn", "machine-learning", "classification"],
    updatedAt: "Active Repository",
  },
  {
    name: "University_Management_System",
    description:
      "Console-based object-oriented academic administration system in C++ with binary file storage for student records, course enrollment, and grades.",
    language: "C++",
    languageColor: "#f34b7d",
    stars: 1,
    forks: 0,
    url: "https://github.com/Farjana02mim/University_Management_System",
    topics: ["cpp", "system-management", "oop", "data-structures"],
    updatedAt: "Active Repository",
  },
  {
    name: "JSTU-Management-System",
    description:
      "Management system for Jamalpur Science and Technology University to digitize and organize academic and administrative records.",
    language: "C++",
    languageColor: "#f34b7d",
    stars: 0,
    forks: 0,
    url: "https://github.com/Farjana02mim/JSTU-Management-System",
    topics: ["cpp", "system-management", "oop", "file-handling"],
    updatedAt: "Active Repository",
  },
  {
    name: "Computer_Graphics_Project",
    description:
      "Interactive computer graphics application demonstrating 2D/3D transformations, projections, and lighting.",
    language: "C / C++",
    languageColor: "#555555",
    stars: 1,
    forks: 0,
    url: "https://github.com/Farjana02mim/Computer_Graphics_Project",
    topics: ["computer-graphics", "opengl", "transformations", "rendering"],
    updatedAt: "Active Repository",
  },
  {
    name: "Panda_Project02",
    description:
      "Exploratory data analysis and statistical processing repository leveraging Python Pandas and Matplotlib.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 1,
    forks: 0,
    url: "https://github.com/Farjana02mim/Panda_Project02",
    topics: ["python", "pandas", "data-analysis", "eda", "matplotlib"],
    updatedAt: "Active Repository",
  },
  {
    name: "Basics_of_CG",
    description:
      "Implementations of foundational computer graphics algorithms (Bresenham, DDA, clipping, filling).",
    language: "C / C++",
    languageColor: "#555555",
    stars: 1,
    forks: 0,
    url: "https://github.com/Farjana02mim/Basics_of_CG",
    topics: ["algorithms", "bresenham", "dda", "computer-graphics"],
    updatedAt: "Active Repository",
  },
  {
    name: "Obstacle-Avoiding-Robot",
    description:
      "Autonomous Arduino robot that uses an ultrasonic sensor and motor driver to detect and avoid obstacles.",
    language: "C++ / Arduino",
    languageColor: "#bd79d1",
    stars: 0,
    forks: 0,
    url: "https://github.com/Farjana02mim/Obstacle-Avoiding-Robot",
    topics: ["arduino", "robotics", "ultrasonic-sensor", "embedded-systems"],
    updatedAt: "Active Repository",
  },
  {
    name: "Stepper-Motor",
    description:
      "Arduino project for controlling the speed, direction, and step count of a stepper motor.",
    language: "C++ / Arduino",
    languageColor: "#bd79d1",
    stars: 0,
    forks: 0,
    url: "https://github.com/Farjana02mim/Stepper-Motor",
    topics: ["arduino", "stepper-motor", "embedded-systems"],
    updatedAt: "Active Repository",
  },
  {
    name: "Seven-Segment-Arduino-Uno",
    description:
      "Arduino Uno project that drives a seven-segment display to show digits using digital output pins.",
    language: "C++ / Arduino",
    languageColor: "#bd79d1",
    stars: 0,
    forks: 0,
    url: "https://github.com/Farjana02mim/Seven-Segment-Arduino-Uno",
    topics: ["arduino", "seven-segment", "digital-electronics"],
    updatedAt: "Active Repository",
  },
  {
    name: "LogicGatesAuduino",
    description:
      "Arduino implementation of basic logic gates, verified with switches and LEDs against truth tables.",
    language: "C++ / Arduino",
    languageColor: "#bd79d1",
    stars: 0,
    forks: 0,
    url: "https://github.com/Farjana02mim/LogicGatesAuduino",
    topics: ["arduino", "logic-gates", "digital-logic"],
    updatedAt: "Active Repository",
  },
  {
    name: "Light_Sensor_LDR",
    description:
      "Light-sensing circuit using an LDR and Arduino to detect brightness and trigger outputs automatically.",
    language: "C++ / Arduino",
    languageColor: "#bd79d1",
    stars: 0,
    forks: 0,
    url: "https://github.com/Farjana02mim/Light_Sensor_LDR",
    topics: ["arduino", "ldr", "analog-sensors", "embedded-systems"],
    updatedAt: "Active Repository",
  },
  {
    name: "Traffic_Light",
    description:
      "Arduino-based traffic light simulation with timed red, yellow, and green signal sequences.",
    language: "C++ / Arduino",
    languageColor: "#bd79d1",
    stars: 0,
    forks: 0,
    url: "https://github.com/Farjana02mim/Traffic_Light",
    topics: ["arduino", "traffic-light", "embedded-systems"],
    updatedAt: "Active Repository",
  },
  {
    name: "Assembly_Language",
    description:
      "Collection of assembly programs covering arithmetic, loops, conditionals, and I/O to explore processor-level instruction flow.",
    language: "Assembly",
    languageColor: "#6E4C13",
    stars: 0,
    forks: 0,
    url: "https://github.com/Farjana02mim/Assembly_Language",
    topics: ["assembly", "low-level", "computer-architecture"],
    updatedAt: "Active Repository",
  },
];

export const PROFILE = {
  name: "Aakila Nifaha",
  role: "Full Stack Developer",
  tagline: "Building thoughtful web experiences from interface to API.",
  stack: "React · FastAPI · Python · MongoDB",
  email: "aakilanifaha0@gmail.com",
  location: "No. 37, Sonagar Street, Cuddalore Old Town, Cuddalore - 607003",
  github: "https://github.com/Aakila21",
  githubHandle: "@Aakila21",
  linkedin: "https://linkedin.com/in/aakila-nifaha",
  linkedinHandle: "in/aakila-nifaha",
  resume: "/resume/Aakila_Nifaha_Resume.pdf",
  intro:
    "I'm a full stack developer finishing my MCA, happiest when a rough idea turns into something people can actually click through. Most of my work sits on both sides of the line — an interface that feels effortless, and an API underneath that behaves.",
  intro2:
    "Two web development internships and three self-driven builds later, my instinct is the same: understand the problem, keep the architecture honest, and ship something that works on a phone as well as it does on a laptop.",
};

export const STATS = [
  { label: "Projects", value: 3, suffix: "" },
  { label: "Internships", value: 2, suffix: "" },
  { label: "Certifications", value: 5, suffix: "" },
];

export const TECH = [
  { title: "Frontend", items: ["React", "JavaScript", "HTML", "CSS"] },
  { title: "Backend", items: ["FastAPI", "Node.js", "Express", "PHP", "Python Flask"] },
  { title: "Database", items: ["MongoDB", "MySQL", "SQL"] },
  { title: "Programming", items: ["Python", "JavaScript", "C"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "XAMPP", "Postman"] },
];

export const BUILDS = [
  {
    title: "Interfaces that hold up",
    text: "React and vanilla front ends that keep their shape from 320px to widescreen.",
  },
  {
    title: "APIs worth consuming",
    text: "FastAPI, Express and Flask services with predictable routes and clear schemas.",
  },
  {
    title: "Authentication flows",
    text: "JWT sessions, protected routes and role-based access that actually gates things.",
  },
  {
    title: "Data-driven CRUD",
    text: "End-to-end create, read, update and delete over MongoDB and MySQL.",
  },
  {
    title: "AI-assisted features",
    text: "Wiring Hugging Face models, OpenCV and PyTorch into a normal web product.",
  },
  {
    title: "Scheduling systems",
    text: "Booking, availability and cancellation rules with dashboards per role.",
  },
];

export const PROJECTS = [
  {
    name: "TruthLens",
    tag: "AI • Deepfake Detection",
    hook: "Can you trust what you just watched?",
    overview:
      "An AI-powered deepfake detection platform where a React client, a Node service and a Python ML service each do one job well.",
    problem:
      "Manipulated images and videos travel faster than anyone can verify them by eye, and most people have no tool to check.",
    solution:
      "Upload media, get a verdict. The React front end talks to an Express API for accounts and history, which hands the file to a Flask inference service running a Hugging Face deepfake model.",
    architecture:
      "React → Node.js / Express (JWT auth, history) → Python Flask inference service (Hugging Face, PyTorch, OpenCV) → MongoDB for users and results.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "Python Flask",
      "MongoDB",
      "JWT",
      "Hugging Face",
      "OpenCV",
      "PyTorch",
    ],
    features: [
      "Media upload and analysis pipeline",
      "JWT-authenticated accounts",
      "Separate ML microservice for inference",
      "Result history stored in MongoDB",
    ],
    repo: "https://github.com/Aakila21",
    demo: null,
  },
  {
    name: "NovaCare",
    tag: "Healthcare • Appointments",
    hook: "Clinic scheduling without the paper diary.",
    overview:
      "A full-stack healthcare appointment platform where patients, doctors and admins each see a different slice of the same system.",
    problem:
      "Smaller clinics still run bookings by hand, so slots get double-booked and records live in notebooks.",
    solution:
      "A React front end over a FastAPI backend using async Motor access to MongoDB, covering booking, availability, cancellation rules and admin oversight.",
    architecture:
      "React SPA → FastAPI REST layer with JWT role-based auth → Motor async driver → MongoDB collections for users, doctors and appointments.",
    tech: [
      "React",
      "FastAPI",
      "MongoDB",
      "Motor",
      "JWT",
      "Role-Based Access",
      "REST",
    ],
    features: [
      "Appointment CRUD with availability checks",
      "Role-based dashboards for patient, doctor and admin",
      "Cancellation rules enforced server-side",
      "Async MongoDB access through Motor",
    ],
    repo: "https://github.com/Aakila21",
    demo: null,
  },
  {
    name: "Twin Fashion",
    tag: "E-commerce • PHP & MySQL",
    hook: "Tailoring, ordered from the sofa.",
    overview:
      "A responsive online tailoring experience built the classic way — hand-written front end, PHP handlers, MySQL underneath.",
    problem: "A small tailoring business needed orders and measurements online, without a framework to maintain.",
    solution:
      "Dynamic measurement and order forms with JavaScript validation, posted to PHP handlers and stored in MySQL, served locally through XAMPP.",
    architecture: "HTML / CSS / JavaScript front end → PHP request handlers → MySQL database on XAMPP.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "XAMPP"],
    features: [
      "Responsive catalogue and order flow",
      "Dynamic forms with client-side validation",
      "PHP handlers writing to MySQL",
    ],
    repo: "https://github.com/Aakila21",
    demo: null,
  },
];

export const EXPERIENCE = [
  {
    company: "Viyashra Group of Companies",
    role: "Web Development Intern",
    period: "Internship",
    points: [
      "Worked on a real-time immigration web application alongside the development team.",
      "Built dynamic pages with PHP and MySQL, and tightened performance and usability along the way.",
    ],
    tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
  },
  {
    company: "CodSoft",
    role: "Web Development Intern (Virtual)",
    period: "Virtual Internship",
    points: [
      "Delivered structured project assignments in responsive web development.",
      "Built the Velvet Vibe fashion website with HTML, CSS and JavaScript.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
  },
];

export const EDUCATION = [
  {
    school: "Master of Computer Application",
    detail: "Sri Manakula Vinayagar Engineering College · CGPA 8.81",
    period: "2024 — 2026",
  },
  {
    school: "B.Sc Computer Science",
    detail: "St. Joseph's College of Arts & Science · CGPA 7.71",
    period: "2021 — 2024",
  },
];

export const CERTIFICATIONS = [
  { name: "Python", issuer: "Saylor University", year: "" },
  { name: "Software Engineer", issuer: "HackerRank", year: "" },
  { name: "React", issuer: "HackerRank", year: "" },
  { name: "Cloud Foundations", issuer: "AWS Academy", year: "" },
  { name: "Introduction to Networks", issuer: "Cisco", year: "" },
];

export const REPOS = [
  { name: "TruthLens", desc: "AI deepfake detection platform", lang: "Python", stars: 0 },
  { name: "NovaCare", desc: "Clinic appointment system", lang: "React", stars: 0 },
  { name: "Twin-Fashion", desc: "Online tailoring store", lang: "PHP", stars: 0 },
];
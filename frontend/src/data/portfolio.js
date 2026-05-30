// ============================================================
// Portfolio Data — Shoaib Sultan
// ============================================================

export const personalInfo = {
  name: "Shoaib Sultan",
  title: "AI/ML Engineer | Computer Vision Specialist | Full-Stack AI Developer",
  email: "shoaibsultan221166@gmail.com",
  phone: "+92 3114539201",
  location: "Lahore, Pakistan",
  linkedin: "https://linkedin.com/in/shoaib-sultan",
  github: "https://github.com/shoaib-sultan",
  resumeLink: "#",
};

export const typingRoles = [
  "YOLOv8 Expert",
  "Vision Transformer Developer",
  "Deep Learning Engineer",
  "Computer Vision Specialist",
  "AI/ML Engineer",
  "Full-Stack AI Developer",
];

export const education = {
  degree: "BS Computer Science",
  institution: "Lahore Garrison University",
  duration: "Nov 2022 – April 2026",
  gpa: "3.55 / 4.0",
  coursework: [
    "Database Systems",
    "OOP",
    "Data Structures & Algorithms",
    "Operating Systems",
    "Programming Fundamentals",
    "Machine Learning",
    "Computer Vision",
    "Deep Learning",
  ],
};

export const profileInsights = [
  { label: "AI Engineer Focus", icon: "🤖" },
  { label: "Computer Vision Specialist", icon: "👁️" },
  { label: "Deep Learning Practitioner", icon: "🧠" },
  { label: "Full-Stack AI Developer", icon: "⚡" },
];

export const skills = [
  {
    category: "Languages & ML",
    icon: "🐍",
    color: "cyan",
    items: [
      { name: "Python (AI + Automation)", level: 95 },
      { name: "PyTorch", level: 88 },
      { name: "TensorFlow", level: 82 },
      { name: "Scikit-learn", level: 85 },
    ],
  },
  {
    category: "Computer Vision",
    icon: "👁️",
    color: "purple",
    items: [
      { name: "OpenCV", level: 92 },
      { name: "YOLOv8", level: 90 },
      { name: "ONNX Runtime", level: 80 },
      { name: "Image Processing", level: 87 },
    ],
  },
  {
    category: "AI / Advanced",
    icon: "🧠",
    color: "indigo",
    items: [
      { name: "LLMs", level: 78 },
      { name: "Diffusion Models", level: 72 },
      { name: "Vision Transformers (ViT)", level: 85 },
      { name: "Transfer Learning", level: 90 },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: "🛠️",
    color: "emerald",
    items: [
      { name: "Git / GitHub", level: 90 },
      { name: "Docker", level: 70 },
      { name: "FastAPI", level: 80 },
      { name: "Jupyter / VS Code", level: 95 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Histopathology Cancer Classification",
    subtitle: "Medical AI System",
    description:
      "ResNet-18 + Vision Transformer (ViT) hybrid model for 5-class medical image classification. Achieved 92–96% accuracy with a full OpenCV preprocessing pipeline and ONNX deployment for edge inference.",
    highlights: ["92–96% Accuracy", "5-Class Classification", "ONNX Deployed"],
    tech: ["PyTorch", "ViT", "ResNet-18", "OpenCV", "ONNX", "Python"],
    gradient: "from-cyan-500 to-blue-600",
    accent: "cyan",
    icon: "🔬",
    github: "https://github.com/shoaib-sultan",
    linkedin: "https://linkedin.com/in/shoaib-sultan",
    featured: true,
  },
  {
    id: 2,
    title: "Man & Monkey Detection System",
    subtitle: "Real-Time Object Detection",
    description:
      "Custom-trained YOLOv8 model for real-time detection with bounding boxes, object tracking, and a full video output pipeline using OpenCV.",
    highlights: ["Real-Time Detection", "Custom Training", "Video Pipeline"],
    tech: ["YOLOv8", "OpenCV", "Python", "PyTorch"],
    gradient: "from-purple-500 to-pink-600",
    accent: "purple",
    icon: "🎯",
    github: "https://github.com/shoaib-sultan",
    linkedin: "https://linkedin.com/in/shoaib-sultan",
    featured: false,
  },
  {
    id: 3,
    title: "Road Damage Detection System",
    subtitle: "Smart City AI Solution",
    description:
      "YOLOv8 transfer learning model detecting potholes and cracks for real-time infrastructure monitoring — a smart city AI solution for road safety.",
    highlights: ["Smart City AI", "Transfer Learning", "Real-Time Monitoring"],
    tech: ["YOLOv8", "Transfer Learning", "OpenCV", "Python"],
    gradient: "from-orange-500 to-red-600",
    accent: "orange",
    icon: "🛣️",
    github: "https://github.com/shoaib-sultan",
    linkedin: "https://linkedin.com/in/shoaib-sultan",
    featured: false,
  },
  {
    id: 4,
    title: "Person & Hi-Vis Detection System",
    subtitle: "Full-Stack AI Application",
    description:
      "End-to-end full-stack AI application with a FastAPI backend, React + Vite frontend, WebSocket real-time detection, YOLOv8 ONNX inference, and a glassmorphism dashboard UI.",
    highlights: ["WebSocket Real-Time", "Full-Stack", "ONNX Inference"],
    tech: ["FastAPI", "React", "YOLOv8", "ONNX", "WebSockets", "Python"],
    gradient: "from-emerald-500 to-teal-600",
    accent: "emerald",
    icon: "🦺",
    github: "https://github.com/shoaib-sultan",
    linkedin: "https://linkedin.com/in/shoaib-sultan",
    featured: false,
  },
];

export const experience = [
  {
    role: "Intern — AI/ML Engineer",
    company: "Devsinc",
    period: "2024",
    type: "Internship",
    logo: "D",
    color: "cyan",
    bullets: [
      "Developed and fine-tuned ML models for production workloads",
      "Performed data preprocessing and feature engineering pipelines",
      "Conducted model tuning & evaluation to optimize performance metrics",
      "Gained exposure to production-grade AI pipeline architecture",
    ],
  },
  {
    role: "Intern — AI/ML Engineer",
    company: "Digital Portal Official",
    period: "2024",
    type: "Internship",
    logo: "DP",
    color: "purple",
    bullets: [
      "Deployed deep learning models into production environments",
      "Worked extensively with PyTorch and TensorFlow frameworks",
      "Delivered end-to-end AI solutions from research to deployment",
      "Collaborated with cross-functional teams on AI product development",
    ],
  },
];

export const leadership = [
  {
    role: "Campus Director",
    organization: "Hult Prize — LGU Chapter",
    icon: "🏆",
    description:
      "Led the Hult Prize at Lahore Garrison University — one of the world's largest student competitions for social entrepreneurship.",
    highlights: [
      "Organized and managed large-scale campus events",
      "Built and led cross-functional student teams",
      "Coordinated outreach, sponsorships, and project activities",
      "Mentored student teams through the competition pipeline",
    ],
  },
];

export const achievements = [
  {
    title: "Vice Chancellor's List",
    subtitle: "Academic Excellence",
    description: "Recognized on the VC List for achieving a CGPA of 3.95 — top academic distinction.",
    icon: "🎓",
    badge: "3.95 CGPA",
    color: "cyan",
  },
  {
    title: "2nd Position — Tech Gala Hackathon",
    subtitle: "Competitive Programming",
    description:
      "Secured 2nd place in the CP (Competitive Programming) category at the Tech Gala Hackathon, winning a cash prize and certificate.",
    icon: "🥈",
    badge: "Cash Prize Winner",
    color: "purple",
  },
];

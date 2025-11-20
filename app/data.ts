import { Github, Linkedin, Mail, FileText } from "lucide-react";

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/agoniko",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/nicolo-agostara",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:nic.agostara@gmail.com",
    icon: Mail,
  },
  {
    label: "Resume",
    href: "/Resume_Agostara_AI.pdf",
    icon: FileText,
  },
];

export const HERO_DATA = {
  name: "Nicolò Agostara",
  roles: ["Applied AI Engineer", "Robotics Researcher", "ML Engineer", "Cloud MLOps Specialist"],
  description: "Turning research into production-ready systems. Specialized in agentic AI, cloud MLOps, and real-time computer vision.",
};

export const EXPERIENCE = [
  {
    company: "Reply",
    role: "ML and Data Engineer",
    period: "Nov 2024 – Present",
    description: "Deploying large-scale data pipelines with Apache Beam/Airflow. Developing agentic workflows (LangChain, Google ADK) and provisioning cloud infra via Terraform.",
  },
  {
    company: "LTH – Lund University",
    role: "Robotics Research Intern",
    period: "Mar 2024 – Aug 2024",
    description: "Developed 3D perception models for semantic mapping. Deployed real-time object detection on a robot achieving 80% mAP.",
  },
  {
    company: "Social Things",
    role: "Software Engineer Intern",
    period: "Sep 2021 – Dec 2021",
    description: "Implemented AI-driven NLP Recommender System (+15% engagement). Designed scalable backend services in Python/FastAPI on GCP.",
  },
];

export const EDUCATION = [
  {
    institution: "University of Milan",
    degree: "MSc in Artificial Intelligence",
    period: "Sep 2022 – Nov 2024",
    description: "110/110 cum laude. Focus: ML, Deep Learning, NLP, Computer Vision, Advanced AI Systems.",
  },
  {
    institution: "University of Milan",
    degree: "BSc in Computer Science",
    period: "Sep 2018 – Apr 2022",
    description: "Focus: Data Structures, Software Engineering, System Design.",
  },
];

export const SKILLS = [
  "Python", "C++", "FastAPI", "LangChain", "Google ADK", "Terraform",
  "GCP (VertexAI, Dataflow, BigQuery)", "Docker", "Kubernetes",
  "PyTorch", "TensorFlow", "OpenCV", "ROS", "SLAM", "Computer Vision",
  "Next.js", "Tailwind CSS", "Framer Motion"
];

export const PROJECTS = [
  {
    title: "Smarter Urban Planning (NASA)",
    description: "NASA Space Apps Challenge Winner (1st place). Decision support system modeling traffic/pollution impacts using RL agents in SUMO and Random Forest models.",
    tech: ["Reinforcement Learning", "SUMO", "Random Forest", "Python"],
    link: "https://github.com/agoniko/NASA",
    outcome: "1st Place Winner - NASA Space Apps Zurich",
  },
  {
    title: "Real-Time 3D Semantic Mapping",
    description: "Autonomous robot mapping system fusing RGB and depth data. Achieves 11 FPS with high semantic segmentation accuracy.",
    tech: ["Robotics", "Deep Learning", "C++", "Python", "ROS"],
    link: "https://github.com/agoniko/Real-Time-3D-Semantic-Mapping",
    outcome: "Master's Thesis project with mAP score of 0.8.",
  },
  {
    title: "FaceChaser",
    description: "Real-time face detection and tracking system controlling multiple 2DoF robotic arms to follow specific individuals.",
    tech: ["Computer Vision", "Arduino", "Python", "RetinaFace", "SphereFace"],
    link: "https://github.com/agoniko/FaceChaser",
    outcome: "Functional hardware-software integration for multi-target tracking.",
  },
  {
    title: "Plant Disease Classification",
    description: "Robust disease classification model using combined datasets (PlantVillage + PlantDoc) with Vision Transformers.",
    tech: ["PyTorch", "ViT", "Streamlit", "FastAPI"],
    link: "https://github.com/agoniko/Is-My-Plant-Sick",
    outcome: "Improved generalization on real-world noisy data.",
  },
  {
    title: "Self-Supervised Learning for HAR",
    description: "Leveraged SimCLR to pre-train a model on unlabeled data for high-performance Human Activity Recognition with minimal labels.",
    tech: ["SimCLR", "Self-Supervised Learning", "PyTorch"],
    link: "https://github.com/agoniko/Self-Supervised-Learning-HAR",
    outcome: "High performance with minimal labeled samples.",
  },
  {
    title: "Maze Solver RL vs A*",
    description: "Comparative study of Reinforcement Learning agents versus A* algorithm for pathfinding in complex mazes.",
    tech: ["Reinforcement Learning", "Algorithms", "Python"],
    link: "https://github.com/agoniko/Path-Finding-Reinforcement-Learning",
    outcome: "Demonstrated RL agents matching A* optimality after training.",
  },
];

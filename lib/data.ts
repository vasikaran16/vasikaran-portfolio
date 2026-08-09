export const profile = {
  name: "Vasikaran A",
  firstName: "Vasikaran",
  role: "AI & Data Science Developer",
  roleShort: "AI & Data Science",
  heroHeadline: "AI & Data Science Developer",
  heroSupport:
    "I turn data and AI concepts into useful applications, from predictive healthcare systems to personalized recommendation platforms.",
  email: "vasiv7521@gmail.com",
  phone: "6383721157",
  location: "Chennai, Tamil Nadu, India",
  github: "https://github.com/vasikaran16",
  linkedin: "https://www.linkedin.com/in/vasikaran-a-/",
  portraitSrc: "/vasikaran-portrait.png",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const drawerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  label: "About",
  heading: "About Me",
  paragraph:
    "I'm an Artificial Intelligence & Data Science undergraduate who enjoys turning ideas into practical software. My work has taken me from building machine learning models for clinical risk prediction to developing an NLP-based movie recommendation system and a full-stack student portfolio portal. I like working across the complete development process—from preparing data and training models to creating interactive applications with Streamlit and integrating databases. During my internship, I also gained experience with Django, Generative AI, SQL, Git, and Agile development. I'm currently focused on strengthening my AI engineering and software development skills while building applications that solve meaningful real-world problems.",
  metadata: "B.Tech AI & Data Science · Chennai, Tamil Nadu",
};

export const skillCategories = [
  {
    label: "Programming",
    skills: ["Python", "HTML"],
  },
  {
    label: "Machine Learning & AI",
    skills: [
      "Scikit-learn",
      "TensorFlow",
      "Pandas",
      "NumPy",
      "Natural Language Processing",
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
    ],
  },
  {
    label: "Data Analytics",
    skills: ["Power BI", "Excel", "Tableau"],
  },
  {
    label: "Web Development & Deployment",
    skills: ["Streamlit", "Django", "Responsive Front-End Development"],
  },
  {
    label: "Database",
    skills: ["SQL"],
  },
  {
    label: "Tools & Development",
    skills: ["Git", "GitHub", "VS Code"],
  },
];

export const projects = [
  {
    id: "01",
    title:
      "AI-Based Early Detection and Risk Prediction of Jaundice Using Clinical Liver Function Test Data",
    valueProposition:
      "A machine learning application designed to predict jaundice risk from Liver Function Test (LFT) data and provide real-time clinical risk predictions.",
    highlights: [
      "Developed and evaluated machine learning models using LFT data, with data preprocessing, feature engineering, and model evaluation to improve prediction accuracy.",
      "Built the application using Python, Scikit-learn, Pandas, and Streamlit.",
      "Developed a Streamlit web application for real-time clinical risk prediction.",
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
    repo: "https://github.com/vasikaran16/AI-Based-Early-Detection-and-Risk-Prediction-of-Jaundice-Using-Clinical-Liver-Function-Test-Data",
    live: null,
  },
  {
    id: "02",
    title: "IMDb Movie Recommendation System",
    valueProposition:
      "A content-based recommendation application that analyzes movie descriptions and generates personalized movie recommendations.",
    highlights: [
      "Built a content-based recommendation system using TF-IDF vectorization and cosine similarity.",
      "Applied NLP techniques to analyze movie descriptions and generate personalized recommendations.",
      "Developed an interactive Streamlit application for real-time movie recommendations.",
    ],
    technologies: ["Python", "NLP", "Scikit-learn", "TF-IDF", "Streamlit"],
    repo: "https://github.com/vasikaran16/movie-recommendation",
    live: null,
  },
];

export const experience = [
  {
    role: "AI & Full Stack Development Intern",
    org: "NexGen Innovator Solutions, Chennai",
    dates: "June 2025 – July 2025",
    points: [
      "Developed a Student Portfolio Portal using Python, Django, SQL, and Generative AI.",
      "Implemented secure user authentication, profile management, and database integration.",
      "Designed responsive front-end interfaces to improve the user experience.",
      "Collaborated with a cross-functional team using Git for version control and Agile development practices.",
    ],
  },
];

export const education = {
  degree: "B.Tech in Artificial Intelligence & Data Science",
  institution: "Dhanalakshmi Srinivasan College of Engineering and Technology",
  dates: "2022 – 2026",
  cgpa: "CGPA: 8.1/10",
};

export const seo = {
  title: "Vasikaran A — AI & Data Science Developer",
  description:
    "Portfolio of Vasikaran A, an AI & Data Science developer building practical applications with Machine Learning, Deep Learning, NLP, data analytics, and modern web technologies.",
  url: "[PORTFOLIO_URL_PLACEHOLDER]",
};

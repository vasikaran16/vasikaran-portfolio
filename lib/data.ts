export const profile = {
  name: "Vasikaran A",
  firstName: "Vasikaran",

  role: "AI & Data Science Developer",
  roleShort: "AI & Data Science",

  heroHeadline: "AI & Data Science Developer",

  heroSupport:
    "I build practical AI solutions that turn data and machine learning into useful applications. My focus is on developing intelligent systems that solve real-world problems and create meaningful user experiences.",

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
  "I’m passionate about using technology to turn ideas into practical solutions. As an AI & Data Science developer, I enjoy working with data, building machine learning models, and developing applications that bring intelligent systems into real-world use. I’m naturally curious and enjoy learning through hands-on projects, experimenting with new approaches, and solving problems along the way. My goal is to continue growing as an AI engineer while building reliable, meaningful applications that combine data, intelligence, and effective software design.",

  metadata: "B.Tech AI & Data Science · Chennai, Tamil Nadu",
};

export const skillCategories = [
  {
    label: "Programming",
    skills: [
      "Python",
      "SQL",
    ],
  },
  {
    label: "Machine Learning",
    skills: [
      "Scikit-learn",
      "XGBoost",
      "CatBoost",
      "Predictive Modeling",
      "Feature Engineering",
    ],
  },
  {
    label: "Deep Learning",
    skills: [
      "TensorFlow",
      "Keras",
      "CNN",
      "Computer Vision",
      "NLP",
    ],
  },
  {
    label: "Data Science",
    skills: [
      "Pandas",
      "NumPy",
      "Data Analysis",
      "Data Visualization",
      "Jupyter Notebook",
    ],
  },
  {
    label: "Tools & Deployment",
    skills: [
      "Streamlit",
      "Git",
      "GitHub",
      "Google Colab",
      "Power BI",
      "Tableau",
    ],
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

    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "Streamlit",
    ],

    repo:
      "https://github.com/vasikaran16/AI-Based-Early-Detection-and-Risk-Prediction-of-Jaundice-Using-Clinical-Liver-Function-Test-Data",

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

    technologies: [
      "Python",
      "NLP",
      "Scikit-learn",
      "TF-IDF",
      "Streamlit",
    ],

    repo:
      "https://github.com/vasikaran16/movie-recommendation",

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

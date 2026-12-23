export type ProjectStatus = "live" | "archived";
export type ProjectCategory =
  | "AI & Machine Learning"
  | "Developer Tools"
  | "Backend Engineering"
  | "Open Source"
  | "Experiments";

export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  category: ProjectCategory;
  status: ProjectStatus;
  stack: string[];
  github?: string;
  demo?: string;
  image?: string;
  imageAspect?: "banner" | "landscape";
  featured?: boolean;
  highlights?: string[];
  year: string;
};

const all: Project[] = [
  {
    slug: "ai-english-coach",
    title: "AI English Coach",
    description:
      "Real-time voice coaching assistant combining speech recognition, TTS, and LLM responses for pronunciation and fluency feedback, with session summaries.",
    category: "AI & Machine Learning",
    status: "live",
    stack: ["Python", "LLMs", "Speech Recognition", "TTS"],
    github: "https://github.com/Santhanakrishnan2004/AI-English-Coach",
    featured: true,
    year: "2025",
  },
  {
    slug: "asd-prediction",
    title: "Autism Spectrum Disorder Prediction",
    description:
      "Machine learning model and Streamlit app that predicts ASD likelihood using demographic and behavioral inputs.",
    category: "AI & Machine Learning",
    status: "live",
    stack: ["Python", "Scikit-learn", "Streamlit"],
    github: "https://github.com/Santhanakrishnan2004/asd-pred",
    demo: "https://sakhi-asd-prediction-system.streamlit.app/",
    featured: true,
    year: "2024",
  },
  {
    slug: "anime-recommender",
    title: "Anime Recommender System",
    description:
      "Content-based recommendation engine that suggests similar anime titles.",
    category: "AI & Machine Learning",
    status: "live",
    stack: ["Python", "Scikit-learn", "Streamlit"],
    github: "https://github.com/Santhanakrishnan2004/anime-recommender",
    demo: "https://anime-sakhi.vercel.app/",
    image: "/project-previews/anime-recommender-top.png",
    imageAspect: "banner",
    featured: true,
    year: "2024",
  },
  {
    slug: "dog-vs-cat",
    title: "Dog vs Cat Classifier",
    description:
      "Image classification model using FastAI and Gradio to predict whether an image is a dog or a cat.",
    category: "AI & Machine Learning",
    status: "live",
    stack: ["Python", "FastAI", "Gradio"],
    github: "https://github.com/Santhanakrishnan2004/dogvscatclassification",
    demo: "https://huggingface.co/spaces/VSakhi/classification-1",
    year: "2024",
  },
  {
    slug: "aerial-ship-detector",
    title: "Aerial Ship Detector",
    description:
      "CNN-based model trained on aerial satellite imagery to detect ships using FastAI.",
    category: "AI & Machine Learning",
    status: "live",
    stack: ["Python", "FastAI", "CNN"],
    github: "https://github.com/Santhanakrishnan2004/aerial-ship-cnn",
    demo: "https://huggingface.co/spaces/VSakhi/aerial-ship-pred",
    year: "2024",
  },
  {
    slug: "face-emotion-detection",
    title: "Face Emotion Detection",
    description:
      "CNN model and Gradio app that detects emotions from an input image.",
    category: "AI & Machine Learning",
    status: "live",
    stack: ["Python", "CNN", "Gradio"],
    github: "https://github.com/Santhanakrishnan2004/emotion-detection-system/",
    demo: "https://huggingface.co/spaces/VSakhi/emotion-detector",
    year: "2024",
  },
  {
    slug: "spam-classification",
    title: "Spam Classification",
    description:
      "Machine learning model and Streamlit app that detects spam messages.",
    category: "AI & Machine Learning",
    status: "live",
    stack: ["Python", "Scikit-learn", "Streamlit"],
    github:
      "https://github.com/Santhanakrishnan2004/ML-Models/tree/main/spamclassification",
    year: "2024",
  },
  {
    slug: "house-price-prediction",
    title: "House Price Prediction",
    description:
      "A simple house price prediction system using ML algorithms with the Boston housing dataset.",
    category: "AI & Machine Learning",
    status: "live",
    stack: ["Python", "Scikit-learn", "Streamlit"],
    github: "https://github.com/Santhanakrishnan2004/House-prediction-ML",
    demo: "https://sakhi-house-ml.streamlit.app/",
    year: "2024",
  },
  {
    slug: "chat-webapp",
    title: "Chat Webapp",
    description: "Real-time chat application with Socket.io.",
    category: "Backend Engineering",
    status: "archived",
    stack: ["Node.js", "Socket.io", "MERN"],
    demo: "https://skv-chat-app.onrender.com/",
    year: "2024",
  },
  {
    slug: "blog-webapp",
    title: "Blog Webapp",
    description: "Full-stack blog platform with MERN stack.",
    category: "Backend Engineering",
    status: "archived",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    demo: "https://blog-webapp-ji7y.onrender.com/",
    year: "2024",
  },
  {
    slug: "online-boutique",
    title: "Online Boutique Site",
    description: "E-commerce website for fashion products.",
    category: "Experiments",
    status: "archived",
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://mejiwoosanthanakrishnanv.netlify.app/",
    year: "2023",
  },
  {
    slug: "lisbon-chair",
    title: "Lisbon Chair Ecommerce",
    description: "Furniture e-commerce website.",
    category: "Experiments",
    status: "archived",
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://lisbonchairsbysanthanakrishnanv.netlify.app/",
    image: "/project-previews/lisbon-chair.png",
    imageAspect: "landscape",
    year: "2023",
  },
];

/** Only live projects are shown. */
export const projects = all.filter((p) => p.status === "live");

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
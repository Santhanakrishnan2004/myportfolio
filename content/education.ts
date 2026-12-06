export type Education = {
  degree: string;
  institution: string;
  location: string;
  start: string;
  end: string;
  details: string[];
};

export const education: Education[] = [
  {
    degree: "B.E., Computer Science and Engineering",
    institution: "KCG College of Technology",
    location: "Chennai, India",
    start: "Nov 2021",
    end: "May 2025",
    details: ["CGPA: 7.85/10", "Concentrations: Machine Learning, Cloud Computing"],
  },
];

export type Achievement = {
  title: string;
  detail: string;
};

export const achievements: Achievement[] = [
  {
    title: "Finalist — Smart India Hackathon 2024",
    detail: "Top 6 teams selected for the final round from 10,000+ teams.",
  },
  {
    title: "Top 50 — VIT Cyber Hackathon 2023",
    detail: "Selected by Tamil Nadu Police as one of the top 50 of 1,000+ participants.",
  },
];
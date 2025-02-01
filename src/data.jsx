import { nanoid } from "nanoid";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";
import forkify from "./assets/forkify.png";
import Mapty from "./assets/Mapty.png";
import adminDashboard from "./assets/adminDashboard.png";

export const links = [
  { id: nanoid(), href: "#home", text: "home" },
  { id: nanoid(), href: "#skills", text: "skills" },
  { id: nanoid(), href: "#about", text: "about" },
  { id: nanoid(), href: "#projects", text: "projects" },
];

export const skills = [
  {
    id: nanoid(),
    title: "MongoDB",
    icon: <SiMongodb className="h-16 w-16 text-emerald-500" />, // MongoDB icon
    text: "Proficient in MongoDB, designing and managing NoSQL databases to handle large datasets efficiently with scalability and flexibility.",
  },
  {
    id: nanoid(),
    title: "Express",
    icon: <SiExpress className="h-16 w-16 text-emerald-500" />, // Express icon
    text: "Skilled in Express.js, building robust server-side applications and APIs with a focus on performance and scalability.",
  },
  {
    id: nanoid(),
    title: "React",
    icon: <FaReact className="h-16 w-16 text-emerald-500" />, // React icon
    text: "Advanced expertise in React, creating efficient, dynamic, and interactive front-end applications using a component-based architecture.",
  },
  {
    id: nanoid(),
    title: "NodeJS",
    icon: <FaNodeJs className="h-16 w-16 text-emerald-500" />, // Node.js icon
    text: "Experienced in Node.js, building efficient and scalable back-end systems for high-performance web applications.",
  },
];

export const projects = [
  {
    id: nanoid(),
    img: forkify,
    url: "https://forkifyrecipy.netlify.app/",
    github: "https://github.com/AmitSingh-5600/forkify",
    title: "Forkify",
    description: [
      "A recipe finder web app built with vanilla JavaScript and the Forkify API.",
      "Search over 1 million recipes with dynamic ingredient calculations.",
      "Features include bookmarking favorite recipes and uploading your own.",
      "Implemented the MVP architectural pattern for better code organization and maintainability.",
    ],
  },
  {
    id: nanoid(),
    img: Mapty,
    url: "https://maptylocations.netlify.app/",
    github: "https://github.com/AmitSingh-5600/maptyApplication",
    title: "Mapty",
    description: [
      "A workout tracker that logs running and cycling activities with geolocation data.",
      "Uses the Geolocation API to mark workouts on an interactive map.",
      "Stores workout data persistently using localStorage for seamless retrieval.",
      "Interactive UI with DOM manipulation for real-time updates.",
    ],
  },
  {
    id: nanoid(),
    img: adminDashboard,
    url: "https://amitsingh-5600.github.io/adminDashboard/",
    github: "https://github.com/amitsingh-5600/adminDashboard",
    title: "Admin Dashboard",
    description: [
      "A responsive Admin Dashboard built using React and Tailwind CSS.",
      "Includes data visualization with interactive charts powered by Chart.js.",
      "Provides an intuitive and user-friendly interface for managing analytics.",
      "Designed for smooth performance with a clean and modern UI.",
    ],
  },
];

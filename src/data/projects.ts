export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  live?: string;
  repo?: string;
  status: "Completed" | "In progress";
  image?: string; // screenshot, e.g. "/images/projects/medify.png"
  logo?: string; // square logo, e.g. "/images/projects/medify-logo.png"
};

export const projects: Project[] = [
  {
    slug: "medify",
    title: "Medify",
    logo: "/images/projects/medify-logo.png",
    summary:
      "A web-based clinic appointment management system that makes scheduling more convenient and organized for patients and staff.",
    tags: ["PHP", "Laravel", "Blade", "Alpine.js", "Vite", "MySQL", "Docker", "Railway"],
    live: "https://medifyy.up.railway.app/login",
    repo: "https://github.com/patrickcoperamos24-crypto/SIA101_Group-2_Medify",
    status: "Completed",
  },
  {
    slug: "presyong-bicolano",
    title: "Presyong Bicolano",
    logo: "/images/projects/presyong-logo.png",
    summary:
      "An agricultural market price monitor for the Bicol region, showing farm gate and retail prices for vegetables, fruits and livestock based on DA Albay and DA Region V records.",
    tags: ["Node.js", "Express.js", "MongoDB Atlas", "Bootstrap 5", "JavaScript"],
    live: "https://final-project-localhost3000-bsit2c.onrender.com",
    repo: "https://github.com/localhost101110111000/final-project-Localhost3000-BSIT2c",
    status: "Completed",
  },
  {
    slug: "this-portfolio",
    title: "This portfolio",
    logo: "/images/projects/this-portfolio-logo.png",
    summary: "The site you're on. Built with Next.js and deployed on Vercel. Always getting new sections.",
    tags: ["Next.js", "TypeScript", "Framer Motion"],
    repo: "https://github.com/patrickcoperamos24-crypto",
    status: "In progress",
  },
];

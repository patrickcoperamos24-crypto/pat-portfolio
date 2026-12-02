export type Cert = {
  title: string;
  issuer: string;
  date: string;
  hours: number;
  note: string;
  image?: string; // e.g. "/images/certificates/dict-fullstack.png"
};

export const certifications: Cert[] = [
  {
    title: "Juana Level Up: Full Stack Development Training",
    issuer: "DICT Region V",
    date: "March 2026",
    hours: 7,
    note: "A full-day webinar covering front-end and back-end basics, databases and APIs for building complete web apps.",
  },
  {
    title: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
    date: "May 2026",
    hours: 9,
    note: "Machine learning, computer vision, chatbots, generative AI, prompting, and how to spot AI hallucinations.",
  },
  {
    title: "Computer Hardware Basics",
    issuer: "Cisco Networking Academy",
    date: "May 2026",
    hours: 6,
    note: "PC assembly, safety procedures, laptop and mobile hardware, and wireless connectivity.",
  },
  {
    title: "Using Computer and Mobile Devices",
    issuer: "Cisco Networking Academy",
    date: "April 2026",
    hours: 6,
    note: "File management, cloud storage, device navigation, IoT and AI basics.",
  },
  // CCNA certificates: add them here when you send them.
];

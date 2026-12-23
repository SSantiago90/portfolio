import { en } from "./en";

const liveType = en.project.liveType;
export type ProjectCategory = "web-app" | "game" | "ecommerce" | "automation";

export const deployedProjects = [
  {
    category: "game" as const,
    title: "Hexpedition", type: liveType, url: "https://hexpeditiongame.vercel.app/",
    description: [
      "Pixel-art, turn-based strategy on a hexagonal grid. Build settlements and trade resources in online multiplayer or against bots.",
      "Built with React, TypeScript, PixiJS (WebGL/Canvas), Neon PostgreSQL, Firebase Auth, and i18n, with CI/CD on Vercel.",
    ],
    img: "/projects/hexpedition.webp",
    tags: [{ type: "React", color: "#4f92ff" }, { type: "TypeScript", color: "#2E5083" }, { type: "PixiJS", color: "#8D7317" }, { type: "PostgreSQL", color: "#2b7aca" }, { type: "Neon", color: "#02a47a" }, { type: "Firebase Auth", color: "#cb7912" }],
  },
  {
    category: "web-app" as const,
    title: "Centros de Salud Villaguay", type: liveType, url: "https://caps-villaguay.vercel.app/",
    img: "/projects/caps-villaguay.webp",
    tags: [{ type: "React", color: "#4f92ff" }, { type: "Next.js", color: "#555555" }],
    description: ["Municipal health directory with clinic locations, services, and opening hours. Residents can see which services are available today."],
  },
  {
    category: "web-app" as const,
    title: "Marta Carina Remates", type: liveType, url: "https://marta-carina-remate.vercel.app/",
    img: "/projects/marta-carina-remates.webp",
    tags: [{ type: "React", color: "#4f92ff" }, { type: "Next.js", color: "#555555" }],
    description: ["Livestock auction site with a bull catalog, featured profiles, and auction information."],
  },
  {
    category: "ecommerce" as const,
    title: "Glace de Viande", type: liveType, url: "https://glace-de-viande-next.vercel.app/",
    img: "/projects/glace-de-viande.webp",
    tags: [{ type: "React", color: "#4f92ff" }, { type: "Next.js", color: "#555555" }],
    description: ["Bakery site with an artisan sourdough pastry and café menu, organized by product category, and an order panel."],
  },
  {
    category: "web-app" as const,
    title: "Villaguay Finanzas", type: liveType, url: "https://finanzasvillaguay-web.vercel.app/",
    img: "/projects/villaguay-finanzas.webp",
    tags: [{ type: "React", color: "#4f92ff" }, { type: "Next.js", color: "#555555" }, { type: "Tailwind CSS", color: "#0D7377" }],
    description: ["Cheque-cashing service site that explains the process and directs customers to WhatsApp to submit a cheque photo and arrange an appointment."],
  },
  {
    category: "web-app" as const,
    title: "Humanita", type: liveType, url: "https://humanita-site-2025.vercel.app/",
    img: "/projects/humanita.webp",
    tags: [{ type: "React", color: "#4f92ff" }, { type: "Tailwind CSS", color: "#0D7377" }],
    description: ["Site for a civil mediation center in Paraná, presenting mediation services and professional training for lawyers."],
  },
];

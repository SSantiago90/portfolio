// TODO: verify whether to keep Aegis Inventory and CoderStore.
const projects = [
  {
    category: /** @type {import("./en.projects").ProjectCategory} */ ("web-app"),
      title: "Aegis - Inventory Management App",
    type: "Personal Project - Work in progress",
    company: "Personal Project",
    url: "https://aegis-inventory-react.vercel.app/",
    github: [{
      url: "https://github.com/SSantiago90/aegis-inventory-react",
      label: "Front End"
    }, 
      {
        url: "https://github.com/SSantiago90/aegis-inventory",
        label: "Back End"
      }],
    img: "/img/work/aegis-app.gif",
    description: [
      "Minimalistic React App for inventory management",      
      "User session handling using JWT",      
      "Backend RESTful API built with NestJS, Typescript, and SQL database",
      "Full testing suite with JEST and Supertest"
    ],
    tags: [      
      { type: "WIP", color: "#ffb347" },
      { type: "React", color: "#4f92ff" }, 
      { type: "Typescript", color: "#2E5083" },
      { type: "Jest", color: "#8D7317" },
      { type: "Node", color: "#02a47a" },
      { type: "Nest", color: "#aB4252" },
      { type: "JWT", color: "#dc2088" },
      { type: "SQL", color: "#2b7aca" },
    ],   
  },
  {
    category: /** @type {import("./en.projects").ProjectCategory} */ ("ecommerce"),
    title: "Sample React Ecommerce",
    type: "Bootcamp Project - Coderhouse",
    company: "Coderhouse",
    url: "https://coderstore.netlify.app/",    
    github: [{
      url: "https://github.com/SSantiago90/CoderStore-React",
      label: "Front End"
    }],
    img: "/img/work/coder-react.gif",
    description: [
      "A sample ecommerce website built with React.",
      "It features cart mangagement with Redux and Firebase/Firestore as a cloud database."
    ],
    tags: [
      { type: "React", color: "#4f92ff" },
      { type: "Redux", color: "#784296" },
      { type: "Firebase", color: "#cb7912" },
      { type: "React Router", color: "#3B4252" },
      { type: "Tailwind", color: "#0D7377" },
    ],
  },
  
  {
    category: /** @type {import("./en.projects").ProjectCategory} */ ("web-app"),
    title: "Portfolio",
    type: "This Website!",
    company: "Me",
    url: "/",    
    github: [{
      url: "https://github.com/SSantiago90",
      label: "Front End"
    }],
    img: "/img/work/portfolio.gif",
    description: [
      "Personal website. Hope you enjoy it in here!",
    ],
    tags: [
      { type: "NextJS", color: "#555555" },
      { type: "React", color: "#4f92ff" },
      { type: "Typescript", color: "#2E5083" },
      { type: "Tailwind", color: "#0D7377" },
    ],
  },
]

export default projects;

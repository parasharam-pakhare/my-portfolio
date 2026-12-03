import type { Project } from "../types";

export const projects: Project[] = [
  {
    number: "01",
    title: "Enterprise Resource Planning (ERP)",
    category: "Enterprise application",
    description:
      "A centralized ERP solution supporting business operations from BDT and marketing through planning, purchasing, production and dispatch.",
    technologies: ["ASP.NET MVC 5", "C#", "SQL Server", "Entity Framework", "IIS"],
    highlights: [
      "Connected workflows across design, planning, purchase, stores and production.",
      "Includes dispatch, e-invoice, delivery challan, attendance, leave, salary and accounting workflows.",
      "Integrates biometric attendance data with employee ERP logins.",
    ],
    contribution:
      "Contributed to requirement understanding, workflow and business-logic planning, screen design and application development as part of a collaborative team.",
  },
  {
    number: "02",
    title: "KMF Indenting Software",
    category: "Order & stock management",
    description:
      "A stock and dealer-order management solution where staff maintain daily stock, dealers place orders and staff manage order fulfilment and dispatch.",
    technologies: ["ASP.NET MVC 5", "C#", "SQL Server", "IIS"],
    highlights: [
      "Supports sale orders and dealer order workflows.",
      "Includes route sheets, return cash sheets and transport management.",
      "Provides stock management, franchisee billing and reports.",
    ],
    contribution:
      "Participated in requirement discussions, business-logic planning, screen design and development with the project team.",
  },
  {
    number: "03",
    title: "Warehouse Management System (WMS)",
    category: "Warehouse operations",
    description:
      "A warehouse application for tracking customer materials stored across floors and racks, including storage duration and dispatch operations.",
    technologies: ["ASP.NET MVC 5", "C#", "SQL Server", "IIS"],
    highlights: [
      "Manages gate inward, palletization, loading and put-away.",
      "Tracks rack locations, stock, orders, unloading and dispatch.",
      "Supports expiry tracking, reports and master data.",
    ],
    contribution:
      "Contributed to understanding warehouse processes, planning application logic, designing screens and implementing business functionality collaboratively.",
  },
  {
    number: "04",
    title: "Air Valve Selection Application",
    category: "MERN stack application",
    description:
      "A web application that uses pipeline inputs such as area and material details to calculate and recommend suitable air valves.",
    technologies: ["React.js", "TypeScript", "Node.js", "MongoDB"],
    highlights: [
      "Captures project and pipeline parameters.",
      "Includes master data and Excel project-detail uploads.",
      "Generates valve selection results and output reports.",
    ],
    contribution:
      "Worked with a teammate on selected screens and features, contributing to frontend and application functionality.",
  },
  {
    number: "05",
    title: "Company Website",
    category: "Corporate website",
    description:
      "A React-based static website presenting company information, products, solutions and automation services.",
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3"],
    highlights: [
      "Presents company introduction and capabilities.",
      "Showcases products, solutions and automation services.",
      "Provides contact information and company details.",
    ],
    contribution:
      "Participated in frontend development and website section implementation as part of a team.",
  },
];
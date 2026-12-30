/* DEPARTMENT CONFIGURATION (shared by the portal and the KPI dashboard)
   link: "" -> Coming Soon / not finalized.  Add a link -> department goes live everywhere. */

const departments = [

    {
        number: "01",
        name: "Feed Mill",
        icon: "factory",
        description: "Feed mill production, formulations, inventory and quality control.",
        color: "#3F9B46",
        softColor: "#EDF8EE",
        link: ""
    },

    {
        number: "02",
        name: "Breeder Grower",
        icon: "pets",
        description: "Breeder grower flock operations, performance and farm coordination.",
        color: "#C45B35",
        softColor: "#FFF0E8",
        link: ""
    },

    {
        number: "03",
        name: "Breeder Layer",
        icon: "egg_alt",
        description: "Layer breeder operations, flock health and production monitoring.",
        color: "#B24C85",
        softColor: "#FCECF5",
        link: ""
    },

    {
        number: "04",
        name: "Hatchery",
        icon: "egg",
        description: "Hatchery planning, incubation, chick quality and dispatch.",
        color: "#D28A18",
        softColor: "#FFF5DD",
        link: ""
    },

    {
        number: "05",
        name: "Commercial Broiler",
        icon: "agriculture",
        description: "Commercial broiler planning, farm performance and flock follow-up.",
        color: "#4E8B3A",
        softColor: "#EEF8E9",
        link: ""
    },

    {
        number: "06",

        name: "Extension",

        icon: "groups",

        description:
            "Farmer support, training programs and field activities.",

        color: "#F28C28",

        softColor: "#FFF3E7",

        link: "https://buy-back-app-omega.vercel.app/login"
    },

    {
        number: "07",

        name: "Live Birds",

        icon: "egg",

        description:
            "Live bird operations, farms, catching, sales and reporting.",

        color: "#1767B8",

        softColor: "#EAF3FD",

        // LIVE BIRD LINK PASSE METHANATA DANNA
        link: "https://imochicken-mis.github.io/Livebird-department/"
    },

    {
        number: "08",

        name: "Production",

        icon: "precision_manufacturing",

        description:
            "Production planning, process monitoring and performance.",

        color: "#8B5CF6",

        softColor: "#F2EDFF",

        link: "https://imochicken-mis.github.io/Production-Dep./login.html"
    },

    {
        number: "09",

        name: "Finished Goods",

        icon: "inventory_2",

        description:
            "Finished product inventory, cold storage and dispatch.",

        color: "#EF546A",

        softColor: "#FFF0F3",

        link: "https://script.google.com/macros/s/AKfycbzRzcq9vVUXvIgZGxP77kL3TQh3EUGOCFMrkPk-jXkSqM9tygvw1b9iXOQJp4m228frKQ/exec"
    },

    {
        number: "10",

        name: "Quality Assurance",

        icon: "verified_user",

        description:
            "Quality assurance, testing, hygiene and compliance.",

        color: "#079A95",

        softColor: "#E8F8F6",

        link: "https://imochicken-mis.github.io/Quality-Department/"
    },

    {
        number: "11",
        name: "Sales Marketing",
        icon: "point_of_sale",
        description: "Sales administration, order processing and customer coordination.",
        color: "#2F75B5",
        softColor: "#EAF3FC",
        link: ""
    },

    {
        number: "12",

        name: "Sales Admin",

        icon: "shopping_cart",

        description:
            "Sales operations, customers, pricing and collections.",

        color: "#2375D8",

        softColor: "#EAF3FF",

        link: "https://next-app-ebon-zeta.vercel.app/login/"
    },

    {
        number: "13",

        name: "Human Resources",

        icon: "group",

        description:
            "Employees, attendance, payroll and HR administration.",

        color: "#E5A000",

        softColor: "#FFF6DF",

        link: ""
    },

    {
        number: "14",
        name: "Payroll",
        icon: "payments",
        description: "Payroll processing, salary administration and statutory reporting.",
        color: "#7A5AB8",
        softColor: "#F1EDFC",
        link: ""
    },

    {
        number: "15",
        name: "Training and Development",
        icon: "school",
        description: "Employee learning, training programs and capability development.",
        color: "#008A9A",
        softColor: "#E7F8FA",
        link: ""
    },

    {
        number: "16",

        name: "General Admin",

        icon: "admin_panel_settings",

        description:
            "General administration, assets and office operations.",

        color: "#169E91",

        softColor: "#E9F8F5",

        link: ""
    },

    {
        number: "17",

        name: "Finance",

        icon: "account_balance",

        description:
            "Accounting, budgets, payments and financial reporting.",

        color: "#5F9F47",

        softColor: "#EFF8EA",

        link: "https://app.powerbi.com/view?r=eyJrIjoiN2YyZWQ5Y2EtNzRjZC00ZTk3LTkwY2MtM2UyNmJlYzc5YjY3IiwidCI6IjIwMGJkNDMwLWY5ZWEtNGY0OS1iOWIzLWI5ZTg2YzRhYTk1MCIsImMiOjEwfQ%3D%3D"
    },

    {
        number: "18",

        name: "Transport",

        icon: "commute",

        description:
            "Vehicle fleet, deliveries, trip scheduling and transport costs.",

        color: "#D9730D",

        softColor: "#FFF2E5",

        link: "https://imochicken-mis.github.io/Transport-Dep/"
    },

    {
        number: "19",

        name: "Automotive",

        icon: "directions_car",

        description:
            "Vehicle maintenance, repairs, spare parts and service records.",

        color: "#4B5BD6",

        softColor: "#EDEFFD",

        link: "https://imochicken-mis.github.io/Transport-Dep/"
    },

    {
        number: "20",

        name: "Technical & Maintenance",

        icon: "build",

        description:
            "Plant and equipment maintenance, breakdowns and preventive schedules.",

        color: "#5B6B82",

        softColor: "#EEF2F7",

        link: "https://maintenance-app-bn9w.vercel.app/"
    },

    {
        number: "21",

        name: "Information Technology",

        icon: "computer",

        description:
            "IT infrastructure, applications, support and information security.",

        color: "#2456A6",

        softColor: "#EAF0FC",

        link: ""
    },

    {
        number: "22",
        name: "Legal",
        icon: "gavel",
        description: "Legal support, agreements, governance and regulatory matters.",
        color: "#6B7280",
        softColor: "#F1F3F5",
        link: ""
    },

    {
        number: "23",

        name: "Internal Audit",

        icon: "plagiarism",

        description:
            "Internal audits, compliance checks and corrective actions.",

        color: "#9A52CC",

        softColor: "#F6EDFC",

        link: ""
    },

    {
        number: "24",

        name: "Farm Coordination",

        icon: "agriculture",

        description:
            "Farm coordination, placements, field visits and farm performance follow-up.",

        color: "#6F8F2E",

        softColor: "#F2F7E6",

        link: "https://imochicken-mis.github.io/Farm-Coordination-Department/"
    },

    {
        number: "25",

        name: "ERP",

        icon: "dns",

        description:
            "Enterprise resource planning and integrated business operations.",

        color: "#7558D9",

        softColor: "#F0EDFC",

        link: "https://imochicken-mis.github.io/ERP-department/"
    },

    {
        number: "26",

        name: "Stores",

        icon: "warehouse",

        description:
            "Store inventory, materials, supplies and stock issuance.",

        color: "#E96D3B",

        softColor: "#FFF0E9",

        link: ""
    },

    {
        number: "27",

        name: "Procurement",

        icon: "local_shipping",

        description:
            "Purchasing, supplier management, quotations and purchase orders.",

        color: "#0E7C9B",

        softColor: "#E6F5F9",

        link: "https://procurement-app-liard.vercel.app/login"
    },

    {
        number: "28",

        name: "Security",

        icon: "security",

        description:
            "Security operations, access control and safety monitoring.",

        color: "#DC3545",

        softColor: "#FDEDEF",

        link: ""
    },

    {
        number: "29",

        name: "Feed Operation",

        icon: "factory",

        description:
            "Feed production, inventory, formulations and quality control.",

        color: "#3F9B46",

        softColor: "#EDF8EE",

        link: "https://feedmill-tau.vercel.app/"
    }

];

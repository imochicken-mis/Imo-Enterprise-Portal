/* DEPARTMENT CONFIGURATION (shared by the portal and the KPI dashboard)
   link: "" -> Coming Soon / not finalized.  Add a link -> department goes live everywhere. */

const departments = [

    {
        number: "01",

        name: "Feed Operation Department",

        icon: "factory",

        description:
            "Feed production, inventory, formulations and quality control.",

        color: "#3F9B46",

        softColor: "#EDF8EE",

        link: "https://feedmill-tau.vercel.app/"
    },


    {
        number: "02",

        name: "Extension Department",

        icon: "groups",

        description:
            "Farmer support, training programs and field activities.",

        color: "#F28C28",

        softColor: "#FFF3E7",

        link: "https://buy-back-app-omega.vercel.app/login"
    },


    {
        number: "03",

        name: "Live Bird Department",

        icon: "egg",

        description:
            "Live bird operations, farms, catching, sales and reporting.",

        color: "#1767B8",

        softColor: "#EAF3FD",

        // LIVE BIRD LINK PASSE METHANATA DANNA
        link: "https://imochicken-mis.github.io/Livebird-department/"
    },


    {
        number: "04",

        name: "Production Department",

        icon: "precision_manufacturing",

        description:
            "Production planning, process monitoring and performance.",

        color: "#8B5CF6",

        softColor: "#F2EDFF",

        link: "https://imochicken-mis.github.io/Production-Dep./login.html"
    },


    {
        number: "05",

        name: "Quality Department",

        icon: "verified_user",

        description:
            "Quality assurance, testing, hygiene and compliance.",

        color: "#079A95",

        softColor: "#E8F8F6",

        link: "https://imochicken-mis.github.io/Quality-Department/"
    },


    {
        number: "06",

        name: "Finished Goods Department",

        icon: "inventory_2",

        description:
            "Finished product inventory, cold storage and dispatch.",

        color: "#EF546A",

        softColor: "#FFF0F3",

        link: "https://script.google.com/macros/s/AKfycbzRzcq9vVUXvIgZGxP77kL3TQh3EUGOCFMrkPk-jXkSqM9tygvw1b9iXOQJp4m228frKQ/exec"
    },


    {
        number: "07",

        name: "Sales Admin Department",

        icon: "shopping_cart",

        description:
            "Sales operations, customers, pricing and collections.",

        color: "#2375D8",

        softColor: "#EAF3FF",

        link: "https://next-app-ebon-zeta.vercel.app/login/"
    },


    {
        number: "08",

        name: "HR Department",

        icon: "group",

        description:
            "Employees, attendance, payroll and HR administration.",

        color: "#E5A000",

        softColor: "#FFF6DF",

        link: ""
    },


    {
        number: "09",

        name: "Finance Department",

        icon: "account_balance",

        description:
            "Accounting, budgets, payments and financial reporting.",

        color: "#5F9F47",

        softColor: "#EFF8EA",

        link: "https://app.powerbi.com/view?r=eyJrIjoiN2YyZWQ5Y2EtNzRjZC00ZTk3LTkwY2MtM2UyNmJlYzc5YjY3IiwidCI6IjIwMGJkNDMwLWY5ZWEtNGY0OS1iOWIzLWI5ZTg2YzRhYTk1MCIsImMiOjEwfQ%3D%3D"
    },


    {
        number: "10",

        name: "Internal Audit",

        icon: "plagiarism",

        description:
            "Internal audits, compliance checks and corrective actions.",

        color: "#9A52CC",

        softColor: "#F6EDFC",

        link: ""
    },


    {
        number: "11",

        name: "ERP System",

        icon: "dns",

        description:
            "Enterprise resource planning and integrated business operations.",

        color: "#7558D9",

        softColor: "#F0EDFC",

        link: "https://imochicken-mis.github.io/ERP-department/"
    },


    {
        number: "12",

        name: "General Stores Department",

        icon: "warehouse",

        description:
            "Store inventory, materials, supplies and stock issuance.",

        color: "#E96D3B",

        softColor: "#FFF0E9",

        link: ""
    },


    {
        number: "13",

        name: "Information Technology Department",

        icon: "computer",

        description:
            "IT infrastructure, applications, support and information security.",

        color: "#2456A6",

        softColor: "#EAF0FC",

        link: ""
    },


    {
        number: "14",

        name: "General Admin Department",

        icon: "admin_panel_settings",

        description:
            "General administration, assets and office operations.",

        color: "#169E91",

        softColor: "#E9F8F5",

        link: ""
    },


    {
        number: "15",

        name: "Security Department",

        icon: "security",

        description:
            "Security operations, access control and safety monitoring.",

        color: "#DC3545",

        softColor: "#FDEDEF",

        link: ""
    },


    {
        number: "16",

        name: "Procurement Department",

        icon: "local_shipping",

        description:
            "Purchasing, supplier management, quotations and purchase orders.",

        color: "#0E7C9B",

        softColor: "#E6F5F9",

        link: "https://procurement-app-liard.vercel.app/login"
    },


    {
        number: "17",

        name: "Transport Department",

        icon: "commute",

        description:
            "Vehicle fleet, deliveries, trip scheduling and transport costs.",

        color: "#D9730D",

        softColor: "#FFF2E5",

        link: "https://imochicken-mis.github.io/Transport-Dep/"
    },


    {
        number: "18",

        name: "Automobile Department",

        icon: "directions_car",

        description:
            "Vehicle maintenance, repairs, spare parts and service records.",

        color: "#4B5BD6",

        softColor: "#EDEFFD",

        link: ""
    },

        {
        number: "19",

        name: "Maintenance Department",

        icon: "build",

        description:
            "Plant and equipment maintenance, breakdowns and preventive schedules.",

        color: "#5B6B82",

        softColor: "#EEF2F7",

        link: "https://maintenance-app-bn9w.vercel.app/"
    },


    {
        number: "20",

        name: "Farm Coordination Department",

        icon: "agriculture",

        description:
            "Farm coordination, placements, field visits and farm performance follow-up.",

        color: "#6F8F2E",

        softColor: "#F2F7E6",

        link: "https://imochicken-mis.github.io/Farm-Coordination-Department/"
    },

    {
        number: "21",
        name: "Breeder Grower Department",
        icon: "pets",
        description: "Breeder grower flock operations, performance and farm coordination.",
        color: "#C45B35",
        softColor: "#FFF0E8",
        link: ""
    },

    {
        number: "22",
        name: "Breeder Layer Department",
        icon: "egg_alt",
        description: "Layer breeder operations, flock health and production monitoring.",
        color: "#B24C85",
        softColor: "#FCECF5",
        link: ""
    },

    {
        number: "23",
        name: "Hatchery Department",
        icon: "egg",
        description: "Hatchery planning, incubation, chick quality and dispatch.",
        color: "#D28A18",
        softColor: "#FFF5DD",
        link: ""
    },

    {
        number: "24",
        name: "Commercial Broiler Department",
        icon: "agriculture",
        description: "Commercial broiler planning, farm performance and flock follow-up.",
        color: "#4E8B3A",
        softColor: "#EEF8E9",
        link: ""
    },

    {
        number: "25",
        name: "Sales Marketing Department",
        icon: "point_of_sale",
        description: "Sales administration, order processing and customer coordination.",
        color: "#2F75B5",
        softColor: "#EAF3FC",
        link: ""
    },

    {
        number: "26",
        name: "Payroll Department",
        icon: "payments",
        description: "Payroll processing, salary administration and statutory reporting.",
        color: "#7A5AB8",
        softColor: "#F1EDFC",
        link: ""
    },

    {
        number: "27",
        name: "Training & Development Department",
        icon: "school",
        description: "Employee learning, training programs and capability development.",
        color: "#008A9A",
        softColor: "#E7F8FA",
        link: ""
    },

    {
        number: "29",
        name: "Legal Department",
        icon: "gavel",
        description: "Legal support, agreements, governance and regulatory matters.",
        color: "#6B7280",
        softColor: "#F1F3F5",
        link: ""
    },

    {
        number: "30",
        name: "MIS Department",
        icon: "analytics",
        description: "Management information systems, dashboards and business reporting.",
        color: "#1767B8",
        softColor: "#EAF3FD",
        link: ""
    },

    {
        number: "01",
        name: "Feed Mill Department",
        icon: "factory",
        description: "Feed mill production, formulations, inventory and quality control.",
        color: "#3F9B46",
        softColor: "#EDF8EE",
        link: ""
    }

];

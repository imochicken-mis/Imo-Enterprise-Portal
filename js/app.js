/* =========================================================
   Imo ENTERPRISE OPERATIONS PORTAL
========================================================= */


/* =========================================================
   DEPARTMENT CONFIGURATION

   IMPORTANT:
   link: ""

   kiyala thiyenawanam click kalama
   Coming Soon popup eka enawa.

   System link eka labunama:

   link: "https://..."

   kiyala witharak danna.
========================================================= */

const departments = [

    {
        number: "01",

        name: "Feed Mill Department",

        icon: "factory",

        description:
            "Feed production, inventory, formulations and quality control.",

        color: "#3F9B46",

        softColor: "#EDF8EE",

        link: "https://feedmill-tau.vercel.app/"
    },


    {
        number: "06",

        name: "Extension Department",

        icon: "groups",

        description:
            "Farmer support, training programs and field activities.",

        color: "#F28C28",

        softColor: "#FFF3E7",

        link: "https://buy-back-app-omega.vercel.app/login"
    },


    {
        number: "07",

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
        number: "08",

        name: "Production Department",

        icon: "precision_manufacturing",

        description:
            "Production planning, process monitoring and performance.",

        color: "#8B5CF6",

        softColor: "#F2EDFF",

        link: "https://imochicken-mis.github.io/Production-Dep./login.html"
    },


    {
        number: "10",

        name: "Quality Department",

        icon: "verified_user",

        description:
            "Quality assurance, testing, hygiene and compliance.",

        color: "#079A95",

        softColor: "#E8F8F6",

        link: "https://imochicken-mis.github.io/Quality-Department/"
    },


    {
        number: "09",

        name: "Finished Goods Department",

        icon: "inventory_2",

        description:
            "Finished product inventory, cold storage and dispatch.",

        color: "#EF546A",

        softColor: "#FFF0F3",

        link: "https://script.google.com/macros/s/AKfycbzRzcq9vVUXvIgZGxP77kL3TQh3EUGOCFMrkPk-jXkSqM9tygvw1b9iXOQJp4m228frKQ/exec"
    },


    {
        number: "12",

        name: "Sales Department",

        icon: "shopping_cart",

        description:
            "Sales operations, customers, pricing and collections.",

        color: "#2375D8",

        softColor: "#EAF3FF",

        link: "https://next-app-ebon-zeta.vercel.app/login/"
    },


    {
        number: "13",

        name: "HR Department",

        icon: "group",

        description:
            "Employees, attendance, payroll and HR administration.",

        color: "#E5A000",

        softColor: "#FFF6DF",

        link: ""
    },


    {
        number: "17",

        name: "Finance Department",

        icon: "account_balance",

        description:
            "Accounting, budgets, payments and financial reporting.",

        color: "#5F9F47",

        softColor: "#EFF8EA",

        link: "https://app.powerbi.com/view?r=eyJrIjoiN2YyZWQ5Y2EtNzRjZC00ZTk3LTkwY2MtM2UyNmJlYzc5YjY3IiwidCI6IjIwMGJkNDMwLWY5ZWEtNGY0OS1iOWIzLWI5ZTg2YzRhYTk1MCIsImMiOjEwfQ%3D%3D"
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
        number: "25",

        name: "ERP System",

        icon: "dns",

        description:
            "Enterprise resource planning and integrated business operations.",

        color: "#7558D9",

        softColor: "#F0EDFC",

        link: "https://imochicken-mis.github.io/ERP-department/"
    },


    {
        number: "26",

        name: "General Stores Department",

        icon: "warehouse",

        description:
            "Store inventory, materials, supplies and stock issuance.",

        color: "#E96D3B",

        softColor: "#FFF0E9",

        link: ""
    },


    {
        number: "30",

        name: "CCTV / GPS",

        icon: "videocam",

        description:
            "CCTV surveillance and GPS tracking of vehicles and assets.",

        color: "#4D90D9",

        softColor: "#ECF5FE",

        link: ""
    },


    {
        number: "16",

        name: "General Admin Department",

        icon: "admin_panel_settings",

        description:
            "General administration, assets and office operations.",

        color: "#169E91",

        softColor: "#E9F8F5",

        link: ""
    },


    {
        number: "28",

        name: "Security Department",

        icon: "security",

        description:
            "Security operations, access control and safety monitoring.",

        color: "#DC3545",

        softColor: "#FDEDEF",

        link: ""
    },


    {
        number: "27",

        name: "Procurement Department",

        icon: "local_shipping",

        description:
            "Purchasing, supplier management, quotations and purchase orders.",

        color: "#0E7C9B",

        softColor: "#E6F5F9",

        link: "https://procurement-app-liard.vercel.app/login"
    },


    {
        number: "18",

        name: "Transport Department",

        icon: "commute",

        description:
            "Vehicle fleet, deliveries, trip scheduling and transport costs.",

        color: "#D9730D",

        softColor: "#FFF2E5",

        link: "https://imochicken-mis.github.io/Transport-Dep/"
    },


    {
        number: "19",

        name: "Automobile Department",

        icon: "directions_car",

        description:
            "Vehicle maintenance, repairs, spare parts and service records.",

        color: "#4B5BD6",

        softColor: "#EDEFFD",

        link: "https://imochicken-mis.github.io/Transport-Dep/"
    },

        {
        number: "20",

        name: "Maintenance Department",

        icon: "build",

        description:
            "Plant and equipment maintenance, breakdowns and preventive schedules.",

        color: "#5B6B82",

        softColor: "#EEF2F7",

        link: "https://maintenance-app-bn9w.vercel.app/"
    },


    {
        number: "24",

        name: "Farm Coordination Department",

        icon: "agriculture",

        description:
            "Farm coordination, placements, field visits and farm performance follow-up.",

        color: "#6F8F2E",

        softColor: "#F2F7E6",

        link: "https://imochicken-mis.github.io/Farm-Coordination-Department/"
    }

];



/* =========================================================
   PAGE LOAD
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeHeroToggle();

        renderDepartments();

        initializeComingSoonModal();

        updateSystemStats();

        updateDateTime();

        setInterval(
            updateDateTime,
            1000
        );

    }
);



/* =========================================================
   RENDER DEPARTMENT CARDS
========================================================= */

function renderDepartments() {

    const grid =
        document.getElementById(
            "departmentGrid"
        );


    if (!grid) {
        return;
    }


    grid.innerHTML = "";


    // ACTIVE TILES FIRST, EACH GROUP IN DEPARTMENT LIST ORDER
    const hasSystemLink =
        (department) =>
            Boolean(department.link?.trim());

    const orderedDepartments =
        [...departments].sort(
            (a, b) =>
                hasSystemLink(b) - hasSystemLink(a) ||
                a.number - b.number
        );


    orderedDepartments.forEach(
        (department, index) => {

            const displayNumber =
                String(index + 1).padStart(2, "0");

            const card =
                document.createElement(
                    "article"
                );


            const hasLink =
                department.link &&
                department.link.trim() !== "";

            card.className =
                hasLink
                    ? "department-card system-active"
                    : "department-card system-disabled";


            card.style.setProperty(
                "--card-color",
                department.color
            );


            card.style.setProperty(
                "--soft-color",
                department.softColor
            );


            card.innerHTML = `

                <div class="department-number">
                    ${displayNumber}
                </div>

                ${department.link && department.link.trim() !== ""
                    ? `
                        <div
                            class="system-online-dot"
                            title="System Available"
                        ></div>
                    `
                    : ""
                }


                <div class="department-icon">

                    <span class="material-icons">
                        ${department.icon}
                    </span>

                </div>


                <h3>
                    ${department.name}
                </h3>


                <p>
                    ${department.description}
                </p>


                <div class="department-open-btn">

                    Open System

                    <span class="material-icons">
                        arrow_forward
                    </span>

                </div>

            `;


            card.addEventListener(
                "click",
                () => {

                    openDepartment(
                        department
                    );

                }
            );


            grid.appendChild(
                card
            );

        }
    );

}



/* =========================================================
   OPEN DEPARTMENT
========================================================= */

function openDepartment(
    department
) {

    const link =
        department.link?.trim();


    // LINK EXISTS
    if (link) {

        window.open(
            link,
            "_blank",
            "noopener,noreferrer"
        );

        return;
    }


    // NO LINK
    showComingSoon(
        department.name
    );

}



/* =========================================================
   COMING SOON
========================================================= */

function showComingSoon(
    departmentName
) {

    const modal =
        document.getElementById(
            "comingSoonModal"
        );


    const title =
        document.getElementById(
            "comingSoonTitle"
        );


    if (
        !modal ||
        !title
    ) {
        return;
    }


    title.textContent =
        departmentName;


    modal.classList.add(
        "show"
    );

}



/* =========================================================
   MODAL EVENTS
========================================================= */

function initializeComingSoonModal() {

    const modal =
        document.getElementById(
            "comingSoonModal"
        );


    const closeBtn =
        document.getElementById(
            "closeComingSoon"
        );


    if (
        !modal ||
        !closeBtn
    ) {
        return;
    }


    closeBtn.addEventListener(
        "click",
        () => {

            modal.classList.remove(
                "show"
            );

        }
    );


    modal.addEventListener(
        "click",
        (event) => {

            if (
                event.target === modal
            ) {

                modal.classList.remove(
                    "show"
                );

            }

        }
    );


    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape"
            ) {

                modal.classList.remove(
                    "show"
                );

            }

        }
    );

}



/* =========================================================
   DATE & TIME
========================================================= */

function updateDateTime() {

    const now =
        new Date();


    const dateElement =
        document.getElementById(
            "currentDate"
        );


    const dayElement =
        document.getElementById(
            "currentDay"
        );


    const timeElement =
        document.getElementById(
            "currentTime"
        );


    if (dateElement) {

        dateElement.textContent =
            now.toLocaleDateString(
                "en-GB",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            );

    }


    if (dayElement) {

        dayElement.textContent =
            now.toLocaleDateString(
                "en-US",
                {
                    weekday: "long"
                }
            );

    }


    if (timeElement) {

        timeElement.textContent =
            now.toLocaleTimeString(
                "en-US",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true
                }
            );

    }

}
function initializeHeroToggle() {

    const hero =
        document.querySelector(".portal-hero");

    const btn =
        document.getElementById("heroToggleBtn");

    const text =
        document.getElementById("heroToggleText");

    const icon =
        btn?.querySelector(".material-icons");


    if (!hero || !btn) {
        return;
    }


    btn.addEventListener("click", () => {

        const collapsed =
            hero.classList.toggle("collapsed");


        if (collapsed) {

            text.textContent =
                "Show Header";

            icon.textContent =
                "expand_more";

        } else {

            text.textContent =
                "Hide Header";

            icon.textContent =
                "expand_less";
        }

    });

}
/* =========================================================
   BUILDING ENTRANCE ANIMATION
========================================================= */

function initializeBuildingIntro() {

    const intro =
        document.getElementById("buildingIntro");

    const enterBtn =
        document.getElementById("enterPortalBtn");

    const skipBtn =
        document.getElementById("skipIntroBtn");


    if (!intro || !enterBtn) {
        return;
    }


    function enterBuilding() {

        intro.classList.add("entering");

        setTimeout(() => {

            intro.classList.add("finished");

            document.body.style.overflow = "";

        }, 2800);

    }


    function skipIntro() {

        intro.classList.add("finished");

        document.body.style.overflow = "";

    }


    document.body.style.overflow = "hidden";

    enterBtn.addEventListener(
        "click",
        enterBuilding
    );

    skipBtn?.addEventListener(
        "click",
        skipIntro
    );

}


document.addEventListener(
    "DOMContentLoaded",
    initializeBuildingIntro
);
function updateSystemStats() {

    const total = departments.length;

    const active = departments.filter(
        (department) => department.link?.trim()
    ).length;

    const pending = total - active;

    const percent = Math.round((active / total) * 100);

    const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };

    setText("activeCount", active);
    setText("pendingCount", pending);
    setText("activePercent", `${percent}%`);
    setText("statsSummary", `${active} of ${total} systems are live`);

    const ring = document.getElementById("statsRing");

    if (ring) {
        requestAnimationFrame(() => {
            ring.style.setProperty("--pct", percent);
        });
    }

}
/* =========================================================
   DATE & TIME
========================================================= */

function updateDateTime() {

    const now = new Date();

    const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };

    setText(
        "currentDate",
        now.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        })
    );

    setText(
        "currentDay",
        now.toLocaleDateString("en-US", {
            weekday: "long"
        })
    );

    setText(
        "currentTime",
        now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        })
    );

}s
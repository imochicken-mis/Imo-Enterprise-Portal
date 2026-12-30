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

/* departments list lives in js/departments.js */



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
        (department) => {

            const displayNumber =
                department.number;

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

        }, 1150);

    }


    function skipIntro() {

        intro.classList.add("finished");

        document.body.style.overflow = "";

    }


    function showIntro() {

        history.replaceState(null, "", window.location.pathname + window.location.search);

        window.scrollTo(0, 0);

        intro.classList.remove("entering", "finished");

        document.body.style.overflow = "hidden";

    }

    document
        .getElementById("backToIntroBtn")
        ?.addEventListener("click", showIntro);


    document.body.style.overflow = "hidden";

    enterBtn.addEventListener(
        "click",
        enterBuilding
    );

    skipBtn?.addEventListener(
        "click",
        skipIntro
    );


    // Coming back from another page (e.g. KPI dashboard):
    // skip the building intro and go straight to the department cards.
    if (window.location.hash === "#departments") {

        skipIntro();

        document
            .getElementById("departments")
            ?.scrollIntoView();

    }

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

}

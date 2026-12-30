/* Departments page header: greeting (index.html) */

document.addEventListener("DOMContentLoaded", () => {

    const greeting = document.getElementById("greeting");

    function updateGreeting() {
        const hour = new Date().getHours();
        greeting.textContent =
            hour < 12 ? "Good morning"
            : hour < 17 ? "Good afternoon"
            : "Good evening";
    }

    updateGreeting();
    setInterval(updateGreeting, 60000);

});

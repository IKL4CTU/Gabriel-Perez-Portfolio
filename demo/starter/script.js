
/* =========================================
   SUMMIT GENERAL CONTRACTING
   GJP Starter Website Demonstration
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ---------- Mobile Navigation ---------- */

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuToggle && navigation) {

        const closeMenu = () => {
            navigation.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
        };

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("is-open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        // Close menu when a navigation link is selected
        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        // Close menu when clicking outside navigation
        document.addEventListener("click", event => {

            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        // Close menu using the Escape key
        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                navigation.classList.contains("is-open")
            ) {
                closeMenu();
                menuToggle.focus();
            }

        });

        // Reset mobile menu when returning to desktop
        window.addEventListener("resize", () => {

            if (window.innerWidth > 850) {
                closeMenu();
            }

        });

    }


    /* ---------- Demonstration Dialog ---------- */

    const demoDialog = document.getElementById("demo-dialog");
    const demoButtons = document.querySelectorAll("[data-demo-action]");

    if (demoDialog) {

        let previousFocus = null;

        demoButtons.forEach(button => {

            button.addEventListener("click", () => {

                if (!demoDialog.open) {

                    previousFocus = button;

                    demoDialog.showModal();

                }

            });

        });

        // Close dialog when clicking outside its content
        demoDialog.addEventListener("click", event => {

            if (event.target !== demoDialog) return;

            const bounds = demoDialog.getBoundingClientRect();

            const outside =
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom;

            if (outside) {
                demoDialog.close();
            }

        });

        // Restore keyboard focus after closing
        demoDialog.addEventListener("close", () => {

            if (previousFocus) {
                previousFocus.focus();
            }

        });

    }

});

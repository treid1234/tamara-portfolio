(function () {
    const form = document.getElementById("contactForm");
    const statusEl = document.getElementById("formStatus");

    if (!form || !statusEl) return;

    function showStatus(message, type) {
        statusEl.hidden = false;
        statusEl.className = `form-status ${type}`;
        statusEl.textContent = message;
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const action = form.getAttribute("action") || "";
        if (action.includes("REPLACE_WITH_YOUR_ID")) {
            showStatus("Form isn’t connected yet. Add your Formspree form ID in contact.html.", "error");
            return;
        }

        const formData = new FormData(form);

        try {
            const res = await fetch(action, {
                method: "POST",
                body: formData,
                headers: { "Accept": "application/json" }
            });

            if (res.ok) {
                form.reset();
                showStatus("Thanks! Your message has been sent.", "success");
            } else {
                showStatus("Something went wrong. Please try again in a moment.", "error");
            }
        } catch {
            showStatus("Network error. Please try again.", "error");
        }
    });
})();

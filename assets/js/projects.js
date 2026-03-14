/* Projects page: load JSON, search/filter, and modal details */
(async function () {
    const grid = document.getElementById("projectGrid");
    const q = document.getElementById("q");
    const stackSelect = document.getElementById("stack");
    const count = document.getElementById("count");

    const backdrop = document.getElementById("modalBackdrop");
    const modalTitle = document.getElementById("modalTitle");
    const modalTagline = document.getElementById("modalTagline");
    const modalStack = document.getElementById("modalStack");
    const modalHighlights = document.getElementById("modalHighlights");
    const modalRepo = document.getElementById("modalRepo");
    const modalDemo = document.getElementById("modalDemo");
    const modalClose = document.getElementById("modalClose");

    function escapeHtml(str) {
        return String(str)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    function openModal(p) {
        if (!backdrop) return;

        modalTitle.textContent = p.name;
        modalTagline.textContent = p.tagline;

        modalStack.innerHTML = (p.stack || [])
            .map(s => `<span class="badge">${escapeHtml(s)}</span>`)
            .join("");

        modalHighlights.innerHTML = (p.highlights || [])
            .map(h => `<li>${escapeHtml(h)}</li>`)
            .join("");

        if (p.repo) {
            modalRepo.href = p.repo;
            modalRepo.style.display = "inline-flex";
        } else {
            modalRepo.style.display = "none";
        }

        if (p.demo) {
            modalDemo.href = p.demo;
            modalDemo.style.display = "inline-flex";
        } else {
            modalDemo.style.display = "none";
        }

        backdrop.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        modalClose?.focus();
    }

    function closeModal() {
        if (!backdrop) return;
        backdrop.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    modalClose?.addEventListener("click", closeModal);
    backdrop?.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
    });
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });

    let data = [];
    try {
        const res = await fetch("assets/data/projects.json", { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to load projects.json");
        data = await res.json();
    } catch (err) {
        if (grid) {
            grid.innerHTML = `
        <div class="card pad">
          <strong>Couldn’t load projects.</strong>
          <p class="lead">For local preview, use VS Code “Live Server” or any local static server.</p>
        </div>`;
        }
        if (count) count.textContent = "";
        return;
    }

    // Populate stack dropdown
    const stacks = Array.from(new Set(data.flatMap(p => p.stack || [])))
        .sort((a, b) => a.localeCompare(b));

    if (stackSelect) {
        stacks.forEach(s => {
            const opt = document.createElement("option");
            opt.value = s;
            opt.textContent = s;
            stackSelect.appendChild(opt);
        });
    }

    function matches(p, query, stack) {
        const blob = [
            p.name,
            p.tagline,
            ...(p.stack || []),
            ...(p.highlights || [])
        ].join(" ").toLowerCase();

        const okQ = !query || blob.includes(query.toLowerCase());
        const okS = !stack || (p.stack || []).includes(stack);
        return okQ && okS;
    }

    function render(list) {
        if (!grid) return;

        grid.innerHTML = "";
        list.forEach((p) => {
            const card = document.createElement("article");
            card.className = "card project";

            card.innerHTML = `
        <img src="${escapeHtml(p.image || "")}" alt="${escapeHtml(p.name)} preview graphic" loading="lazy" />
        <div class="body">
          <h3>${escapeHtml(p.name)}</h3>
          <p>${escapeHtml(p.tagline)}</p>
          <div class="stack">
            ${(p.stack || []).slice(0, 6).map(s => `<span class="badge">${escapeHtml(s)}</span>`).join("")}
          </div>
        </div>
        <div class="actions">
          <button class="btn" type="button" data-details="${escapeHtml(p.slug)}">Details</button>
          ${p.repo ? `<a class="btn" href="${escapeHtml(p.repo)}" target="_blank" rel="noreferrer">GitHub</a>` : ""}
          ${p.demo ? `<a class="btn primary" href="${escapeHtml(p.demo)}" target="_blank" rel="noreferrer">Live Demo</a>` : ""}
        </div>
      `;

            grid.appendChild(card);
        });

        grid.querySelectorAll("button[data-details]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const slug = btn.getAttribute("data-details");
                const p = data.find(x => x.slug === slug);
                if (p) openModal(p);
            });
        });

        if (count) count.textContent = `${list.length} project${list.length === 1 ? "" : "s"}`;
    }

    function apply() {
        const query = (q?.value || "").trim();
        const stack = stackSelect?.value || "";
        render(data.filter(p => matches(p, query, stack)));
    }

    q?.addEventListener("input", apply);
    stackSelect?.addEventListener("change", apply);

    render(data);
})();

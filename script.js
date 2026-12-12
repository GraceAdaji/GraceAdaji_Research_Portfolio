(() => {
  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

  const publicationList = document.getElementById("publication-list");
  const projectList = document.getElementById("project-list");

  fetch("data/site.json")
    .then((response) => {
      if (!response.ok) throw new Error("Content could not be loaded.");
      return response.json();
    })
    .then((data) => {
      const publications = Array.isArray(data.publications) ? data.publications : [];
      const projects = Array.isArray(data.projects) ? data.projects : [];

      publicationList.innerHTML = publications.map((item) => `
        <article class="publication">
          <div class="publication-year">${escapeHTML(item.year)}</div>
          <div>
            <p class="publication-journal">${escapeHTML(item.journal)}</p>
            <h3>${escapeHTML(item.title)}</h3>
            <p class="publication-authors">${escapeHTML(item.authors)}</p>
            <a class="publication-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">
              View publication <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      `).join("") || '<p class="loading-message">Publication records will appear here.</p>';

      projectList.innerHTML = projects.map((item) => `
        <article class="project">
          <div>
            <p class="project-area">${escapeHTML(item.area)}</p>
            <h3>${escapeHTML(item.title)}</h3>
          </div>
          <div>
            <p>${escapeHTML(item.description)}</p>
            <p class="project-keywords">${escapeHTML(item.keywords || "")}</p>
          </div>
        </article>
      `).join("") || '<p class="loading-message">Project summaries will appear here.</p>';
    })
    .catch(() => {
      publicationList.innerHTML = '<p class="loading-message">Publication records could not be loaded. Please refresh the page.</p>';
      projectList.innerHTML = '<p class="loading-message">Project summaries could not be loaded. Please refresh the page.</p>';
    });

  document.getElementById("current-year").textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });

  const navLinks = [...nav.querySelectorAll("a")];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            if (link.getAttribute("href") === `#${entry.target.id}`) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
})();

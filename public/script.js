const projectsContainer = document.getElementById("projects");
const yearSpan = document.getElementById("year");

yearSpan.textContent = new Date().getFullYear();

function hasValidLiveUrl(url) {
  if (!url || typeof url !== "string") {
    return false;
  }

  const trimmedUrl = url.trim();
  if (!/^https?:\/\//i.test(trimmedUrl)) {
    return false;
  }

  // Hide placeholder/demo links from template data.
  if (trimmedUrl.includes("your-portfolio-domain.com")) {
    return false;
  }

  return true;
}

function createProjectCard(project) {
  const tagMarkup = (project.techStack || [])
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");

  const liveLink = hasValidLiveUrl(project.liveUrl)
    ? `<a class="live-button" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Live</a>`
    : `<span class="live-button live-button-disabled">Live Soon</span>`;

  return `
    <article class="project">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="tags">${tagMarkup}</div>
      <div class="links">${liveLink}</div>
    </article>
  `;
}

async function loadProjects() {
  projectsContainer.innerHTML = "<p>Loading projects...</p>";

  try {
    const response = await fetch("/api/projects");
    if (!response.ok) {
      throw new Error("Failed to fetch");
    }

    const projects = await response.json();

    if (!projects.length) {
      projectsContainer.innerHTML = "<p>No projects added yet.</p>";
      return;
    }

    projectsContainer.innerHTML = projects.map(createProjectCard).join("");
  } catch (error) {
    projectsContainer.innerHTML =
      "<p>Could not load projects. Please try again later.</p>";
  }
}

loadProjects();

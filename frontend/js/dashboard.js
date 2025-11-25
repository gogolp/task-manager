let allProjects = [];

async function loadProjects(searchTerm = '') {
    let endpoint = "/projects";
    if (searchTerm) {
        endpoint += `?search=${encodeURIComponent(searchTerm)}`;
    }
    
    const projects = await api.get(endpoint);
    allProjects = projects;
    const container = document.getElementById("projects");

    container.innerHTML = "";

    if (projects.length === 0) {
        container.innerHTML = "<p class='empty-message'>No projects found</p>";
        return;
    }

    projects.forEach(project => {
        const div = document.createElement("div");
        div.className = "item";

        div.innerHTML = `
            <strong>${project.name}</strong>
            ${project.description ? `<p>${project.description}</p>` : ''}
            <button onclick="event.stopPropagation(); openProject(${project.id})" style="width: auto; margin-top: 10px;">Open</button>
        `;

        container.appendChild(div);
    });
}

function searchProjects() {
    const searchTerm = document.getElementById("projectSearch").value.trim();
    loadProjects(searchTerm);
}

document.getElementById("createProjectForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("projectName").value.trim();
    const description = document.getElementById("projectDescription").value.trim();

    await api.post("/projects", { name, description });

    document.getElementById("projectName").value = "";
    document.getElementById("projectDescription").value = "";
    document.getElementById("projectSearch").value = "";
    loadProjects();
});

function openProject(id) {
    window.location.href = `project.html?id=${id}`;
}

function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}

loadProjects();

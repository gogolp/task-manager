const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");
let allTasks = [];
let currentTaskId = null;
let users = [];

async function loadUsers() {
    try {
        users = await api.get("/users");
        const assignedSelect = document.getElementById("taskAssignedTo");
        const editAssignedSelect = document.getElementById("editTaskAssignedTo");
        
        [assignedSelect, editAssignedSelect].forEach(select => {
            select.innerHTML = '<option value="">Assign to user (optional)</option>';
            users.forEach(user => {
                const option = document.createElement("option");
                option.value = user.id;
                option.textContent = user.name;
                select.appendChild(option);
            });
        });
    } catch (error) {
        console.error("Failed to load users:", error);
    }
}

async function loadTasks(searchTerm = '') {
    let endpoint = `/tasks?project_id=${projectId}`;
    if (searchTerm) {
        endpoint += `&search=${encodeURIComponent(searchTerm)}`;
    }
    
    const tasks = await api.get(endpoint);
    allTasks = tasks;
    const container = document.getElementById("tasks");

    container.innerHTML = "";

    if (tasks.length === 0) {
        container.innerHTML = "<p class='empty-message'>No tasks found</p>";
        return;
    }

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "item";
        div.onclick = () => showTaskDetails(task);

        const statusClass = `status-${task.status}`;
        const statusText = task.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
        const assignedUser = task.assigned_user || task.assignedUser;
        
        div.innerHTML = `
            <strong>${task.title}</strong>
            <span class="status-badge ${statusClass}">${statusText}</span>
            ${task.description ? `<p style="margin-top: 8px;">${task.description}</p>` : ''}
            <p style="margin-top: 8px; color: #888; font-size: 13px;">
                ${assignedUser ? `👤 Assigned to: ${assignedUser.name}` : '👤 Unassigned'}
            </p>
            <button onclick="event.stopPropagation(); deleteTask(${task.id})" style="width: auto; margin-top: 10px;">Delete</button>
        `;

        container.appendChild(div);
    });
}

function searchTasks() {
    const searchTerm = document.getElementById("taskSearch").value.trim();
    loadTasks(searchTerm);
}

function showTaskDetails(task) {
    currentTaskId = task.id;
    document.getElementById("modalTaskTitle").textContent = task.title;
    
    const statusClass = `status-${task.status}`;
    const statusText = task.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
    const statusHtml = `<span class="status-badge ${statusClass}">${statusText}</span>`;
    document.getElementById("modalTaskStatus").innerHTML = statusHtml;
    
    document.getElementById("modalTaskDescription").textContent = task.description || "No description";
    const assignedUser = task.assigned_user || task.assignedUser;
    document.getElementById("modalTaskAssigned").textContent = assignedUser ? assignedUser.name : "Unassigned";
    document.getElementById("taskModal").style.display = "block";
}

function closeTaskModal() {
    document.getElementById("taskModal").style.display = "none";
    currentTaskId = null;
}

function editTask() {
    const task = allTasks.find(t => t.id === currentTaskId);
    if (!task) return;

    document.getElementById("editTaskTitle").value = task.title;
    document.getElementById("editTaskDesc").value = task.description || "";
    document.getElementById("editTaskStatus").value = task.status;
    document.getElementById("editTaskAssignedTo").value = task.assigned_to || "";

    document.getElementById("taskModal").style.display = "none";
    document.getElementById("editTaskModal").style.display = "block";
}

function closeEditTaskModal() {
    document.getElementById("editTaskModal").style.display = "none";
}

async function deleteTaskFromModal() {
    if (currentTaskId) {
        await deleteTask(currentTaskId);
        closeTaskModal();
    }
}

async function loadProject() {
    const project = await api.get(`/projects/${projectId}`);
    document.getElementById("projectName").textContent = project.name;
}

document.getElementById("taskForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const assignedTo = document.getElementById("taskAssignedTo").value;
    const taskData = {
        title: document.getElementById("taskTitle").value.trim(),
        description: document.getElementById("taskDesc").value.trim(),
        status: document.getElementById("taskStatus").value,
        project_id: projectId
    };

    if (assignedTo) {
        taskData.assigned_to = assignedTo;
    }

    await api.post("/tasks", taskData);

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
    document.getElementById("taskStatus").value = "todo";
    document.getElementById("taskAssignedTo").value = "";
    document.getElementById("taskSearch").value = "";

    loadTasks();
});

document.getElementById("editTaskForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const assignedTo = document.getElementById("editTaskAssignedTo").value;
    const taskData = {
        title: document.getElementById("editTaskTitle").value.trim(),
        description: document.getElementById("editTaskDesc").value.trim(),
        status: document.getElementById("editTaskStatus").value
    };

    if (assignedTo) {
        taskData.assigned_to = assignedTo;
    } else {
        taskData.assigned_to = null;
    }

    await api.put(`/tasks/${currentTaskId}`, taskData);

    closeEditTaskModal();
    loadTasks();
});

async function deleteTask(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        await api.delete(`/tasks/${id}`);
        loadTasks();
    }
}

function back() {
    window.location.href = "dashboard.html";
}

// Close modals when clicking outside
window.onclick = function(event) {
    const taskModal = document.getElementById("taskModal");
    const editTaskModal = document.getElementById("editTaskModal");
    if (event.target == taskModal) {
        closeTaskModal();
    }
    if (event.target == editTaskModal) {
        closeEditTaskModal();
    }
}

loadProject();
loadUsers();
loadTasks();

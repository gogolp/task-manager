document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const passwordConfirmation = document.getElementById('password_confirmation').value;

    if (password !== passwordConfirmation) {
        document.getElementById('error').textContent = "Passwords do not match";
        return;
    }

    try {
        const response = await fetch("http://localhost:8000/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password, password_confirmation: passwordConfirmation })
        });

        const data = await response.json();

        if (!response.ok) {
            const errorMsg = data.error || data.message || "Registration failed";
            document.getElementById('error').textContent = typeof errorMsg === 'object' ? JSON.stringify(errorMsg) : errorMsg;
            return;
        }

        localStorage.setItem("token", data.token);
        window.location.href = "dashboard.html";
    } catch (error) {
        document.getElementById('error').textContent = "Network error: " + error.message;
    }
});


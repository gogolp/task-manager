const api = {
    async request(method, endpoint, body = null) {
        const token = localStorage.getItem("token");

        const options = {
            method,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        const res = await fetch(`http://localhost:8000/api${endpoint}`, options);
        const data = await res.json();

        if (!res.ok) throw new Error(data.error || "Error");

        return data;
    },

    get(endpoint) {
        return this.request("GET", endpoint);
    },

    post(endpoint, body) {
        return this.request("POST", endpoint, body);
    },

    put(endpoint, body) {
        return this.request("PUT", endpoint, body);
    },

    delete(endpoint) {
        return this.request("DELETE", endpoint);
    }
};

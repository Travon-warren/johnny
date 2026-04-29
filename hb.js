const API_BASE = "https://jsonplaceholder.typicode.com";

// ────────────────────────────────────────────────
// TODO 1 — Warmup button (.then version)
// ────────────────────────────────────────────────
document.querySelector("#warmup-btn").addEventListener("click", () => {
    fetch(API_BASE + "/users")
        .then(res => res.json())
        .then(users => {
            let html = "";
            users.forEach(user => {
                html += `
          <div class="card">
            <div class="name">${user.name}</div>
            <div class="detail">${user.email}</div>
          </div>
        `;
            });
            document.querySelector("#warmup-grid").innerHTML = html;
        });
});

// ────────────────────────────────────────────────
// TODO 2–4 — Async/await + loading + success/error
// ────────────────────────────────────────────────
document.querySelector("#async-btn").addEventListener("click", loadUsers);

async function loadUsers() {
    const status = document.querySelector("#async-status");
    const grid = document.querySelector("#async-grid");

    try {
        // TODO 4 — before fetch
        status.textContent = "Loading...";
        status.className = "status loading";
        grid.innerHTML = "";

        const response = await fetch(API_BASE + "/users");
        const users = await response.json();

        let html = "";
        users.forEach(user => {
            html += `
        <div class="card">
          <div class="name">${user.name}</div>
          <div class="detail">${user.email}</div>
        </div>
      `;
        });

        grid.innerHTML = html;

        // TODO 4 — after success
        status.textContent = `Loaded ${users.length} users`;
        status.className = "status success";

    } catch (error) {
        // TODO 3 — error handling
        status.textContent = "Error: " + error.message;
        status.className = "status error";
    }
}

// ────────────────────────────────────────────────
// TODO 5 — Error test button
// ────────────────────────────────────────────────
document.querySelector("#error-test-btn").addEventListener("click", async () => {
    const status = document.querySelector("#async-status");
    const grid = document.querySelector("#async-grid");

    try {
        status.textContent = "Loading...";
        status.className = "status loading";
        grid.innerHTML = "";

        const response = await fetch(API_BASE + "/BADURL");
        const users = await response.json();

        let html = "";
        users.forEach(user => {
            html += `
        <div class="card">
          <div class="name">${user.name}</div>
          <div class="detail">${user.email}</div>
        </div>
      `;
        });

        grid.innerHTML = html;

        status.textContent = `Loaded ${users.length} users`;
        status.className = "status success";

    } catch (error) {
        status.textContent = "Error: " + error.message;
        status.className = "status error";
    }
});

// ────────────────────────────────────────────────
// TODO 6–11 — POST request
// ────────────────────────────────────────────────
document.querySelector("#post-btn").addEventListener("click", handlePost);
document.querySelector("#clear-btn").addEventListener("click", clearPostForm);

async function handlePost() {
    const postBtn = document.querySelector("#post-btn");
    const status = document.querySelector("#post-status");
    const display = document.querySelector("#post-response");

    // TODO 11 — disable button
    postBtn.disabled = true;

    // TODO 6 — get inputs
    const title = document.querySelector("#post-title").value;
    const body = document.querySelector("#post-body").value;
    const postData = { title: title, body: body, userId: 1 };

    try {
        // TODO 7 — sending status
        status.textContent = "Sending...";
        status.className = "status loading";

        const response = await fetch(API_BASE + "/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(postData)
        });

        const data = await response.json();

        // TODO 8 — show response
        display.textContent = JSON.stringify(data, null, 2);
        display.classList.add("visible");

        status.textContent = "Post created! ID: " + data.id;
        status.className = "status success";

        // TODO 10 — clear inputs
        document.querySelector("#post-title").value = "";
        document.querySelector("#post-body").value = "";

    } catch (error) {
        // TODO 9 — error handling
        status.textContent = "Error: " + error.message;
        status.className = "status error";

    } finally {
        // TODO 11 — re-enable button
        postBtn.disabled = false;
    }
}

function clearPostForm() {
    document.querySelector("#post-title").value = "";
    document.querySelector("#post-body").value = "";
    document.querySelector("#post-response").classList.remove("visible");
    document.querySelector("#post-response").textContent = "";
    document.querySelector("#post-status").textContent = "";
    document.querySelector("#post-status").className = "";
}

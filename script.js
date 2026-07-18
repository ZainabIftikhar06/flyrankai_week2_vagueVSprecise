const form = document.getElementById("settingsForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const settings = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        theme: document.getElementById("theme").value,
        notifications: document.getElementById("notify").checked,
        password: document.getElementById("password").value
    };

    localStorage.setItem("settings", JSON.stringify(settings));

    message.textContent = "Settings saved successfully!";

    setTimeout(() => {
        message.textContent = "";
    }, 3000);
});

window.addEventListener("load", () => {
    const saved = JSON.parse(localStorage.getItem("settings"));

    if (saved) {
        document.getElementById("name").value = saved.name || "";
        document.getElementById("email").value = saved.email || "";
        document.getElementById("theme").value = saved.theme || "Light";
        document.getElementById("notify").checked = saved.notifications || false;
    }
});

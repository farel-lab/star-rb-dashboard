console.log("STAR RB Dashboard Loaded");

function updateTime() {

    const now = new Date();

    document.getElementById("lastUpdate").textContent =
        now.toLocaleString("id-ID");

}

updateTime();

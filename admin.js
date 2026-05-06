const form = document.getElementById("dashboardForm");
const list = document.getElementById("dashboardList");

const key = "ai_elites_dashboards";

function loadDashboards() {
  const items = JSON.parse(localStorage.getItem(key) || "[]");
  list.innerHTML = "";

  if (!items.length) {
    list.innerHTML = "<p>Aucun dashboard ajouté pour le moment.</p>";
    return;
  }

  items.forEach(({ companyName, agentType, dashboardUrl }) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${companyName}</h3>
      <p><strong>Agent IA :</strong> ${agentType}</p>
      <p><a href="${dashboardUrl}" target="_blank" rel="noopener">Ouvrir le dashboard</a></p>
      <p><small>Connecté à AI ÉLITES LABS</small></p>
    `;
    list.appendChild(card);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const companyName = document.getElementById("companyName").value.trim();
  const agentType = document.getElementById("agentType").value.trim();
  const dashboardUrl = document.getElementById("dashboardUrl").value.trim();

  const items = JSON.parse(localStorage.getItem(key) || "[]");
  items.push({ companyName, agentType, dashboardUrl });
  localStorage.setItem(key, JSON.stringify(items));

  form.reset();
  loadDashboards();
});

loadDashboards();

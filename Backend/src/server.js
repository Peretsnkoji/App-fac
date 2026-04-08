const app = require("./app");
const { initDatabase } = require("./config/db");
const { ensureAdminExists } = require("./services/authService");

const PORT = 3000;

initDatabase();
ensureAdminExists();

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});

const app = require("./src/app");
const sequelize = require("./src/database/connection");

sequelize.sync().then(() => {
  app.listen(3000, () => {
    console.log("API rodando na porta 3000");
  });
});

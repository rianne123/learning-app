require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to the learning space.");
});

const tutorialRoute = require('./routes/tutorial');
app.use("/tutorial", tutorialRoute);

const db = require('./models');
db.sequelize.sync({ alter: false })
  .then(() => {
    let port = process.env.APP_PORT;
    app.listen(port, () => {
      console.log(`Sever running on http://localhost:${port}`);
    });
  })
    .catch((err) => {
      console.log(err);
    });
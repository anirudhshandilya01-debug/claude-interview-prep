const express = require("express");
const app = express();
app.use(express.json());

const USERS = [
  { id: 1, name: "Anirudh", role: "Developer" },
  { id: 2, name: "Sarah", role: "Designer" }
];

app.get("/users/:id", (req, res) => {
  const user = USERS.find(u => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(user);
});

app.post("/users", (req, res) => {
  const newUser = {
    id: USERS.length + 1,
    name: req.body.name,
    role: req.body.role
  };
  USERS.push(newUser);
  res.status(201).json(newUser);
});

module.exports = app;

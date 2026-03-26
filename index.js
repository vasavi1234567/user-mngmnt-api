const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

app.get("/users", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json"));
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json"));
  const user = users.find((u) => u.id == req.params.id);

  if (!user) return res.send("User not found");

  res.json(user);
});

app.post("/users", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json"));

  const newUser = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email,
  };

  users.push(newUser);
  fs.writeFileSync("users.json", JSON.stringify(users));

  res.send("User added");
});

app.put("/users/:id", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json"));

  const user = users.find((u) => u.id == req.params.id);

  if (!user) return res.send("User not found");

  user.name = req.body.name;
  user.email = req.body.email;

  fs.writeFileSync("users.json", JSON.stringify(users));

  res.send("User updated");
});

app.delete("/users/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json"));

  users = users.filter((u) => u.id != req.params.id);

  fs.writeFileSync("users.json", JSON.stringify(users));

  res.send("User deleted");
});

app.listen(3000, () => {
  console.log("Server started");
});

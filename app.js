const express = require("express");
const app = express();
const path = require("node:path");
app.use(express.urlencoded({ extended: false }));

const PORT = 3000;


const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];


const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));


app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// app.js
app.get("/", (req, res) => {
  res.render("index", {title: "Mini Messageboard", messages: messages });
});

app.get("/new", (req, res) => {
  res.render("new", {title: "Mini Messageboard", messages: messages});
});

app.post("/new", (req, res) => {
  const { user, text } = req.body;

  
  if (!user || !text) {
    return res.redirect("/new");
  }

  // Push new message into the array
  messages.push({
    text: text,
    user: user,
    added: new Date()
  });

  
  res.redirect("/");
});

app.get("/message/:id", (req, res) => {
  const id = req.params.id;
  const message = messages[id];

  if (!message) {
    return res.status(404).send("Message not found");
  }

  res.render("message", { message });
});
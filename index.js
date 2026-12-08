/*import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = process.env.PORT || 8080;

const paths = {
  "/": "index.html",
  "/about": "about.html",
  "/contact-me": "contact-me.html",
};

const server = http.createServer((req, res) => {
  const file = paths[req.url] || "404.html";
  const status = paths[req.url] ? 200 : 404;
  const filePath = path.join(import.meta.dirname, file);
  console.log("Requested file:", req.url);
  console.log("Giving back:", file);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Internal server error");
    } else {
      res.writeHead(status, { "Content-Type": "text/html" });
      res.end(data);
    }
  });
});

server.listen(PORT, () => console.log(`Running on port ${PORT}`));*/

/* Using EXPRESS here. */

import path from "node:path";
import express from "express";
const app = express();

const PORT = process.env.PORT || 8080;

const __dirname = import.meta.dirname;

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "about.html"));
});

app.get("/contact-me", (req, res) => {
  res.sendFile(path.join(__dirname, "contact-me.html"));
});
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "404.html"));
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));

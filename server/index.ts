import "dotenv/config";
import express from "express";
import { createApp } from "./app.js";
const { app } = createApp();
app.use(express.static("dist"));
app.get("/{*path}", (_req, res) =>
  res.sendFile("index.html", { root: "dist" }),
);
app.listen(Number(process.env.PORT) || 3001, "0.0.0.0", () =>
  console.log("Mend Studio server ready"),
);

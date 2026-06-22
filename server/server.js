// mcp-server.js
import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";

const app = express();
app.use(bodyParser.json());

// List models
app.get("/models", (req, res) => {
  res.json({
    data: [{ id: "qwen/qwen3.5-9b", object: "model" }]
  });
});

// Chat completions
app.post("/chat", async (req, res) => {
  const { messages, model } = req.body;

  const response = await fetch("http://localhost:1234/api/v1/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, messages })
  });

  const data = await response.json();
  res.json(data);
});

app.listen(4000, () => console.log("MCP server running at http://localhost:4000"));

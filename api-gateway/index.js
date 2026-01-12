const express = require("express");
const axios = require("axios");

const app = express();

app.get("/api/users", async (_, res) => {
  const r = await axios.get("http://user-service:5001/users");
  res.json(r.data);
});

app.get("/api/products", async (_, res) => {
  const r = await axios.get("http://product-service:5002/products");
  res.json(r.data);
});

app.get("/api/orders", async (_, res) => {
  const r = await axios.get("http://order-service:5003/orders");
  res.json(r.data);
});

app.listen(4000, () =>
  console.log("API Gateway running on port 4000")
);

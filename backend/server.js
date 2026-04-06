const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();

// ✅ Security Middleware
app.use(helmet());

// ✅ Allow all frontend ports (fix CORS issue)
app.use(cors({ origin: "*" }));

app.use(express.json());

// ✅ Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

// ✅ Mock Kubernetes Data
const services = [
  { name: "auth-service", cpuRequested: 2, cpuUsed: 0.5, cost: 4000 },
  { name: "payment-service", cpuRequested: 1, cpuUsed: 0.9, cost: 2500 },
  { name: "order-service", cpuRequested: 2, cpuUsed: 1.8, cost: 5000 }
];

// ✅ API (UPDATED STRUCTURE)
app.get("/api/cost", (req, res) => {
  const servicesWithWaste = services.map(s => {
    const waste = ((s.cpuRequested - s.cpuUsed) / s.cpuRequested) * 100;

    return {
      name: s.name,
      cost: s.cost,
      waste: parseFloat(waste.toFixed(1)),
      recommendation: waste > 30 ? "Reduce CPU allocation" : "Optimized"
    };
  });

  const totalCost = servicesWithWaste.reduce((sum, s) => sum + s.cost, 0);

  const totalWastePercent =
    servicesWithWaste.reduce((sum, s) => sum + s.waste, 0) /
    servicesWithWaste.length;

  res.json({
    totalCost,
    totalWastePercent: totalWastePercent.toFixed(1),
    services: servicesWithWaste
  });
});

// ✅ Start Server
app.listen(3000, () => console.log("🚀 Secure backend running on http://localhost:3000"));
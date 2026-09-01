import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { generateSitemapXml, generateRobotsTxt } from "./src/services/sitemapGenerator";

const app = express();
const PORT = 3000;

app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "promtai", clientSide: true });
});

// Dynamic Sitemap for Google Search Crawlers
app.get("/sitemap.xml", (req, res) => {
  try {
    const host = req.get("host") || "promtai.app";
    const protocol = req.protocol === "https" || req.get("x-forwarded-proto") === "https" ? "https" : "http";
    const baseUrl = `${protocol}://${host}`;
    const xml = generateSitemapXml(baseUrl);
    
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=3600");
    res.send(xml);
  } catch (error) {
    console.error("Error generating sitemap:", error);
    res.status(500).send("Error generating sitemap");
  }
});

// Dynamic robots.txt
app.get("/robots.txt", (req, res) => {
  try {
    const host = req.get("host") || "promtai.app";
    const protocol = req.protocol === "https" || req.get("x-forwarded-proto") === "https" ? "https" : "http";
    const baseUrl = `${protocol}://${host}`;
    const robots = generateRobotsTxt(baseUrl);
    
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.send(robots);
  } catch (error) {
    res.status(500).send("User-agent: *\nAllow: /");
  }
});

// Direct AI and SEO discovery endpoints for crawlers
app.get("/ai.txt", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "ai.txt");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.sendFile(filePath);
});

app.get("/llms.txt", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "llms.txt");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.sendFile(filePath);
});

app.get("/llms-full.txt", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "llms-full.txt");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.sendFile(filePath);
});

app.get("/seo.json", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "seo.json");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.sendFile(filePath);
});

app.get("/geo.json", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "geo.json");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.sendFile(filePath);
});

app.get("/geo.xml", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "geo.xml");
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.sendFile(filePath);
});

app.get("/keywords.json", (req, res) => {
  const filePath = path.join(process.cwd(), "public", "keywords.json");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.sendFile(filePath);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        watch: {
          usePolling: true,
          interval: 1000,
        },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

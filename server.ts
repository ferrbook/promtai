import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "GitReverse", clientSide: true });
});

// Dynamic Sitemap for Google Search Crawlers
app.get("/sitemap.xml", async (req, res) => {
  try {
    const { generateSitemapXml } = await import("./src/services/sitemapGenerator.js").catch(async () => {
      return await import("./src/services/sitemapGenerator.ts");
    });
    const host = req.get("host") || "gitreverse.app";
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
app.get("/robots.txt", async (req, res) => {
  try {
    const { generateRobotsTxt } = await import("./src/services/sitemapGenerator.js").catch(async () => {
      return await import("./src/services/sitemapGenerator.ts");
    });
    const host = req.get("host") || "gitreverse.app";
    const protocol = req.protocol === "https" || req.get("x-forwarded-proto") === "https" ? "https" : "http";
    const baseUrl = `${protocol}://${host}`;
    const robots = generateRobotsTxt(baseUrl);
    
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.send(robots);
  } catch (error) {
    res.status(500).send("User-agent: *\nAllow: /");
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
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
    console.log(`🚀 GitReverse app running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

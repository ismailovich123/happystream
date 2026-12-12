import express from "express";
import path from "path";
import fs from "fs";
import compression from "compression";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { renderSeoHtml } from "./serverSeo";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  // 1. Enable Gzip/Brotli Compression for all HTTP responses
  app.use(compression());

  // 2. Strict Security & SEO Headers: HSTS + X-Robots-Tag
  app.use((req, res, next) => {
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
    res.setHeader("X-Robots-Tag", "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1");
    next();
  });

  // 3. 301 Canonical Redirect Middleware: HTTP -> HTTPS & www -> non-www & legacy doorway/duplicate paths
  app.use((req, res, next) => {
    const host = (req.headers.host || "").toLowerCase();
    const proto = (req.headers["x-forwarded-proto"] as string || req.protocol).toLowerCase();
    const isLocal = host.startsWith("127.0.0.1") || host.startsWith("localhost");

    const isWww = host.startsWith("www.");
    const isHttp = proto === "http";

    if (!isLocal && (isWww || isHttp)) {
      const cleanHost = host.replace(/^www\./, "");
      const canonicalTarget = `https://${cleanHost}${req.originalUrl}`;
      return res.redirect(301, canonicalTarget);
    }

    // 301 Redirect for legacy doorway city files & duplicate trial path
    const cleanPath = req.path.toLowerCase().replace(/\/$/, "");
    if (cleanPath === "/iptv-free-trial" || /^\/free-iptv-trial-[a-z0-9-]+\.html$/.test(cleanPath)) {
      return res.redirect(301, "https://happystreamz.ai.studio/free-iptv-trial");
    }
    next();
  });

  // 4. Body parser & Zero-Bloat CRO/GEO Routes
  app.use(express.json());

  app.get("/go/test", (_req, res) => {
    return res.redirect(302, "https://wa.me/33644650533?text=Hi%20HappyStreamz%2C%20I%20want%20to%20start%20the%2024-hour%20live%20test");
  });

  app.all("/wa-ping", (_req, res) => {
    return res.status(204).end();
  });

  app.get(/^\/llms\.txt$/i, (_req, res) => {
    const p = path.join(process.cwd(), "public", "llms.txt");
    if (fs.existsSync(p)) {
      return res.status(200).set({ "Content-Type": "text/plain; charset=utf-8" }).send(fs.readFileSync(p, "utf-8"));
    }
    return res.status(404).end();
  });

  // 5. Explicit static file serving from public directory (sitemaps, robots.txt, assets)
  app.use(express.static(path.join(process.cwd(), 'public')));

  // 6. API Route: Secure Server-Side Gemini 3.5 Flash AI Summary & Streaming Report
  app.post("/api/ai-summary", async (req, res) => {
    try {
      const { device, location, contentStream, customPrompt } = req.body;
      
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.json({
          summary: `### 🤖 HappyStreamz™ AI Streaming Report (Offline Mode)
          
**Target Configuration:**
*   **Selected Hardware:** ${device || "Amazon Firestick (Recommended)"}
*   **Geographic Route:** ${location || "United States / Global Nodes"}
*   **Streaming Package:** ${contentStream || "Premium Sports & Cinema HD"}

---

#### 🌐 1. Geolocation & Server Routing Nodes (GEO)
*   **Active Local Cluster:** ${location || "Global edge networks"}
*   **Latency Optimization:** Less than 18ms through anti-freeze v4.2 connection nodes.
*   **ISP Throttling Bypass:** Fully encrypted VPN tunnels integrated into CDN endpoints.

#### ⚙️ 2. Step-by-Step Setup Walkthrough for **${device || "Amazon Firestick"}**
1.  **Download App:** Open the search bar on your **${device || "device"}** and search for **Downloader** or **IPTV Smarters Pro**.
2.  **Configure API Source:** Enter the custom **HappyStreamz Portal URL** received in your email activation package.
3.  **Input Test Lines:** Input your unique Xtream Codes API username and password.
4.  **Database Compilation:** Allow 1-2 minutes for our 30,000+ live television feeds and 150,000+ movies to sync.
5.  **Enjoy 4K UHD:** Start streaming with 99.9% uptime and zero buffering!

#### 🏆 3. Local Channel Highlights (**${contentStream || "Live Sports & PPV"}**)
*   Stream your selected **${contentStream || "Live Sports & Movies"}** package in native 4K UHD at 60fps.
*   Fully loaded Electronic Program Guide (EPG) metadata synced and updated hourly.
*   Backup CDN streams allocated dynamically for major live Pay-Per-View events.

---
*Powered by Gemini 3.5 Flash — HappyStreamz AI Optimization Engine.*`
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const prompt = `You are the ultimate HappyStreamz AI Streaming Optimizer & Geolocation Expert for 2026.
Generate an expert, high-authority, and engaging custom IPTV streaming report based on the following user settings:
- Selected Device/Hardware: ${device || "Standard Streaming Device"}
- Geographic Location: ${location || "Global Server Route"}
- Content Category / Sports Event: ${contentStream || "Live Sports, Movies, & Live TV"}
${customPrompt ? `- Additional User Request: ${customPrompt}` : ""}

Provide the output in beautiful Markdown format with clear sections:
1. 🌐 Geolocation & Server Routing Node (GEO): Elaborate on how HappyStreamz utilizes local high-speed edge CDN nodes in ${location} to achieve less than 15-25ms latency, bypass ISP throttling, and deliver buffer-free streams.
2. ⚙️ Hardware Setup Walkthrough: Write a specific, clear step-by-step installation guide for setting up HappyStreamz on the ${device} using IPTV Smarters Pro or a custom player. Keep it extremely action-oriented.
3. 🏆 Localized Streaming & Channels Guide: Describe how they can access ${contentStream} with our automatic daily-updated EPG and premium 4K UHD quality at 60fps. Mention relevant networks for that selection (e.g. Sky Sports / ESPN / BeIN Sports / Peacock).
4. 🤖 AI Summary Verdict: A brief, confident summary statement on why HappyStreamz on their ${device} in ${location} outperforms expensive $300 hardware box solutions like VSeeBox.

Keep the tone professional, reassuring, and highly optimized for E-E-A-T. Do not use generic placeholders.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an elite enterprise IPTV technical support and marketing expert representing HappyStreamz™ in 2026."
        }
      });

      res.json({ summary: response.text });
    } catch (error: any) {
      console.error("Gemini AI error:", error);
      res.status(500).json({ error: "Failed to generate AI report", details: error.message });
    }
  });

  // 7. Vite middleware for development vs static asset serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);
    app.get('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const templatePath = path.resolve(process.cwd(), 'index.html');
        if (!fs.existsSync(templatePath)) {
          return next();
        }
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        try {
          const seoHtml = renderSeoHtml(template, req.path);
          return res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(seoHtml);
        } catch (seoErr) {
          console.error("SEO Render Error in Dev Mode:", seoErr);
          return res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(template);
        }
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    const indexHtmlPath = path.join(distPath, 'index.html');
    app.use(express.static(distPath, { index: false }));
    app.get('*', (req, res) => {
      try {
        if (fs.existsSync(indexHtmlPath)) {
          const template = fs.readFileSync(indexHtmlPath, 'utf-8');
          try {
            const seoHtml = renderSeoHtml(template, req.path);
            return res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(seoHtml);
          } catch (seoErr) {
            console.error("SEO Render Error in Prod Mode:", seoErr);
            return res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(template);
          }
        } else {
          return res.status(404).send('Not Found');
        }
      } catch (err) {
        console.error("Prod Wildcard Route Error:", err);
        return res.status(500).send('<!DOCTYPE html><html><body><h1>Server Error</h1><p>HappyStreamz Server Error</p></body></html>');
      }
    });
  }

  // 8. Global Express Error Handler Middleware
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error("Global Unhandled Express Error:", err);
    if (!res.headersSent) {
      res.status(500).send('<!DOCTYPE html><html><body><h1>500 Internal Server Error</h1><p>HappyStreamz service is currently recovering. Please reload the page.</p></body></html>');
    }
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

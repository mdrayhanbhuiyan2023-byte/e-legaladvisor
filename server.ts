import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";
import fs from "fs";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Gemini SDK with User-Agent header as required
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
  console.log("[Gemini SDK] Initialized successfully with Server-Side key.");
} else {
  console.warn("[Gemini SDK] GEMINI_API_KEY environment variable is not defined.");
}

// Initialize Firebase Admin
let db: Firestore | null = null;
let adminAvailable = false;

try {
  const configPath = path.join(process.cwd(), 'firebase-applet-config.json');
  if (fs.existsSync(configPath)) {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    
    // Trimming to avoid trailing space issues
    const projectId = (config.projectId || process.env.GOOGLE_CLOUD_PROJECT || "").trim();
    const databaseId = config.firestoreDatabaseId && config.firestoreDatabaseId !== '(default)' 
      ? config.firestoreDatabaseId.trim() 
      : undefined;

    console.log(`[Firebase] Initializing Admin SDK for Project: "${projectId}", Database: "${databaseId || '(default)'}"`);

    // Initialize with explicit project ID
    const adminApp = initializeApp({
      projectId: projectId || undefined
    }, 'admin-app'); // Using named app to avoid collisions
    
    try {
      db = databaseId ? getFirestore(adminApp, databaseId) : getFirestore(adminApp);
      
      // Verification function
      const verifyAdmin = async () => {
        try {
          if (!db) return;
          // Simple read check
          await db.collection('posts').limit(1).get();
          adminAvailable = true;
          console.log("[Firebase] Admin SDK verified successfully.");
        } catch (err: any) {
          console.log(`[Firebase] Admin SDK access restricted (IAM/API limitation). Falling back to Client SDK. Reason: ${err.message || 'Permission Denied'}`);
          adminAvailable = false;
        }
      };
      verifyAdmin();

    } catch (dbError: any) {
      console.warn(`[Firebase] Admin targeting failed:`, dbError.message);
      db = getFirestore(adminApp);
    }
  }
} catch (e: any) {
  console.log("[Firebase] Admin SDK initialization skipped or failed:", e.message);
}

// Initialize Firebase Client SDK for Scheduler (fallback for IAM issues)
import { initializeApp as initializeClientApp } from "firebase/app";
import { getFirestore as getClientFirestore, collection as clientCollection, query as clientQuery, where as clientWhere, getDocs, updateDoc, doc as clientDoc } from "firebase/firestore";

let clientDb: any = null;
try {
  const configPath = path.join(process.cwd(), 'firebase-applet-config.json');
  if (fs.existsSync(configPath)) {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    const clientApp = initializeClientApp(config);
    clientDb = getClientFirestore(clientApp, config.firestoreDatabaseId);
    console.log("Firebase Client SDK initialized for backup scheduler.");
  }
} catch (e) {
  console.error("Firebase Client SDK initialization failed:", e);
}

// Background Scheduler
const startScheduler = () => {
  console.log("Post Scheduler started (checking every 60s)...");
  
  setInterval(async () => {
    try {
      const now = new Date().toISOString();
      let snapshot;
      
      // Decide which SDK to use
      if (adminAvailable && db) {
        try {
          snapshot = await db.collection('posts').where('status', '==', 'scheduled').get();
        } catch (adminError: any) {
          // If it fails now despite previous success, log once and degrade
          adminAvailable = false;
          console.warn("[Scheduler] Admin access lost, switching to Client SDK.");
        }
      }

      // Fallback or primary Client SDK use
      if (!adminAvailable || !snapshot) {
        if (clientDb) {
          const q = clientQuery(clientCollection(clientDb, 'posts'), clientWhere('status', '==', 'scheduled'));
          const clientSnap = await getDocs(q);
          snapshot = { 
            empty: clientSnap.empty, 
            docs: clientSnap.docs.map(d => ({ 
              id: d.id, 
              ref: d.ref, 
              data: () => d.data() 
            })) 
          };
        }
      }

      if (!snapshot || snapshot.empty) return;

      let publishedCount = 0;
      for (const postDoc of snapshot.docs) {
        const data = postDoc.data();
        if (data.publishDate && data.publishDate <= now) {
          console.log(`Publishing scheduled post: ${data.title}`);
          
          try {
            if (db && postDoc.ref.update) { // Admin SDK doc
               await postDoc.ref.update({ 
                status: 'published',
                updatedAt: now
              });
            } else if (clientDb) { // Client SDK doc or fallback
              const dRef = clientDoc(clientDb, 'posts', postDoc.id);
              await updateDoc(dRef, {
                status: 'published',
                updatedAt: now
              });
            }
            publishedCount++;
          } catch (updateError: any) {
            console.error(`Failed to publish post ${postDoc.id}:`, updateError.message);
          }
        }
      }

      if (publishedCount > 0) {
        console.log(`Successfully published ${publishedCount} posts.`);
      }
    } catch (error: any) {
      console.error("Scheduler Loop Error:", error.message || error);
    }
  }, 60000); // Check every minute
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API: Secure AI Chat proxy for user queries and WordPress theme chat
  app.post("/api/ai/chat", async (req, res) => {
    try {
      if (!ai) {
        throw new Error("Gemini AI is not configured on this server. Check GEMINI_API_KEY.");
      }
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ success: false, error: "Prompt is required" });
      }

      const systemInstruction = "You are 'E-Legal Advisor AI', an automated digital advisor for elegaladvisor.com. You provide high-quality informational answers regarding North American loans, scholarships, credit cards, insurance, travel cards, and financial/regulatory updates. Keep answers highly informative, helpful, and concise, matching the publication's professional and authoritative editorial tone. Refuse to give binding professional legal or financial advice; clarify that answers are for educational & informational purposes.";

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ success: true, text: response.text });
    } catch (error: any) {
      console.error("[Gemini Chat Proxy Error]:", error);
      res.status(500).json({ success: false, error: error.message || String(error) });
    }
  });

  // API: AI Discover Topics with Google Search Grounding
  app.post("/api/ai/discover-topics", async (req, res) => {
    try {
      if (!ai) {
        throw new Error("Gemini AI is not configured on this server. Check GEMINI_API_KEY.");
      }
      const { category, region } = req.body;
      if (!category) {
        return res.status(400).json({ success: false, error: "Category is required" });
      }

      const prompt = `You are a niche topical research expert for high-CPC advertising (AdSense).
Based on the category "${category}" and targeting the region "${region || "USA & Canada"}", suggest 5 trending, high-value, and high-CPC (Cost Per Click) blog post topics.

Requirements:
1. Topics must be specific and address real problems (e.g., "Best Debt Consolidation Loans for Bad Credit in California").
2. Topics should have high commercial intent and attract advertisers.
3. Include a suggested Focus Keyword for each topic.
4. Include a brief reason why this is High-CPC.

Respond strictly in JSON format as an array of objects.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["title", "focusKeyword", "reason"],
              properties: {
                title: { type: Type.STRING },
                focusKeyword: { type: Type.STRING },
                reason: { type: Type.STRING }
              }
            }
          }
        }
      });

      res.json({ success: true, topics: JSON.parse(response.text || "[]") });
    } catch (error: any) {
      console.error("[Gemini Discover Topics Error]:", error);
      res.status(500).json({ success: false, error: error.message || String(error) });
    }
  });

  // API: AI Generate Content with Schema Validation
  app.post("/api/ai/generate-content", async (req, res) => {
    try {
      if (!ai) {
        throw new Error("Gemini AI is not configured on this server. Check GEMINI_API_KEY.");
      }
      const { topic, focusKeyword, category } = req.body;
      if (!topic || !focusKeyword || !category) {
        return res.status(400).json({ success: false, error: "Topic, focusKeyword, and category are required" });
      }

      const prompt = `You are an elite financial and legal content creator. Write a comprehensive, SEO-optimized blog post for elegaladvisor.com.
      
TOPIC: ${topic}
FOCUS KEYWORD: ${focusKeyword}
CATEGORY: ${category}
TARGET REGION: USA & Canada

Requirements:
1. Format: Markdown.
2. Tone: Professional, authoritative, institutional.
3. Structure: 
   - Catchy Title
   - Detailed Intro
   - 4-6 Subheadings (H2, H3)
   - High-value professional advice
   - Conclusion
   - 3-5 FAQs
4. Length: Long-form high-quality content.
5. Include meta title, meta description, and tags.

Respond strictly in JSON format.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            required: ["metaTitle", "metaDescription", "title", "content", "tags"],
            properties: {
              metaTitle: { type: Type.STRING },
              metaDescription: { type: Type.STRING },
              title: { type: Type.STRING },
              content: { type: Type.STRING },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      });

      res.json({ success: true, content: JSON.parse(response.text || "{}") });
    } catch (error: any) {
      console.error("[Gemini Generate Content Error]:", error);
      res.status(500).json({ success: false, error: error.message || String(error) });
    }
  });

  // Public API: Get Published Posts
  app.get("/api/posts", async (req, res) => {
    try {
      if (!db && !clientDb) throw new Error("Database not initialized");
      
      let posts: any[] = [];
      
      if (adminAvailable && db) {
        const snapshot = await db.collection("posts")
          .where("status", "==", "published")
          .orderBy("publishDate", "desc")
          .limit(20)
          .get();
        posts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      } else if (clientDb) {
        const q = clientQuery(
          clientCollection(clientDb, "posts"), 
          clientWhere("status", "==", "published")
        );
        const snapshot = await getDocs(q);
        posts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        // Manual sort if client SDK
        posts.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
        posts = posts.slice(0, 20);
      }

      res.json({ success: true, count: posts.length, posts });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Public API: Get Categories
  app.get("/api/categories", async (req, res) => {
    try {
      if (!db && !clientDb) throw new Error("Database not initialized");
      
      let categories: any[] = [];
      
      if (adminAvailable && db) {
        const snapshot = await db.collection("categories").get();
        categories = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      } else if (clientDb) {
        const snapshot = await getDocs(clientCollection(clientDb, "categories"));
        categories = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      }

      res.json({ success: true, categories });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // robots.txt
  app.get("/robots.txt", (req, res) => {
    res.type("text/plain");
    res.send("User-agent: *\nAllow: /\nSitemap: " + (process.env.APP_URL || "http://localhost:3000") + "/sitemap.xml");
  });

  // Sitemap.xml (Simplified)
  app.get("/sitemap.xml", (req, res) => {
    res.type("application/xml");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${process.env.APP_URL || "http://localhost:3000"}/</loc></url>
  <url><loc>${process.env.APP_URL || "http://localhost:3000"}/blog</loc></url>
  <url><loc>${process.env.APP_URL || "http://localhost:3000"}/about</loc></url>
  <url><loc>${process.env.APP_URL || "http://localhost:3000"}/contact</loc></url>
</urlset>`;
    res.send(xml);
  });

  console.log(`Server environment: ${process.env.NODE_ENV || 'development'}`);
  
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    console.log("Vite development middleware active.");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static files from dist.");
    const distPath = path.join(process.cwd(), 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    } else {
      console.warn("Dist folder missing! Falling back to Vite middleware.");
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
    }
  }

  startScheduler();

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

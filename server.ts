import express from "express";
import path from "path";
import http from "http";
import { WebSocketServer, WebSocket } from "ws";
import { GoogleGenAI } from "@google/genai";

// Load environment variables manually if they are not loaded
const API_KEY = process.env.GEMINI_API_KEY || process.env.API_KEY;
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

if (!ai) {
  console.warn("GEMINI_API_KEY environment variable is not defined. AI Chat Moderation will fallback to standard checks.");
}

interface ChatMessagePayload {
  id: number;
  senderId: string;
  name: string;
  text: string;
  isOffensive?: boolean;
  reason?: string;
  timestamp: number;
  reactions?: Record<string, string[]>;
}

// In-memory history for Chat (Last 50 messages)
const messageHistory: ChatMessagePayload[] = [
  {
    id: 1,
    senderId: "system_admin",
    name: "Admin",
    text: "Welcome to the real-time Brahmin Community chat! Connect, seek, and share spiritual wisdom here.",
    timestamp: Date.now() - 3600000,
  },
  {
    id: 2,
    senderId: "acharya_1",
    name: "Pandit G.",
    text: "Namaste everyone! May peace and pure intellect prevail. 🕉️",
    timestamp: Date.now() - 1800000,
  }
];

// Fallback offensive language checker when API key is not ready yet
const badWordsRegex = /(abusive|bastard|fuck|bitch|idiot|asshole|fucker|nonsense|bloody|shameful|अश्लील|गाली|बदतमीज|मूर्ख)/gi;

async function checkOffensiveContent(text: string): Promise<{ isOffensive: boolean; censoredText: string; reason?: string }> {
  // 1. Check with Gemini API if configured
  if (ai) {
    try {
      const prompt = `You are a serene spiritual moderator. Analyze this message for offensive, bad language, or hurtful words: "${text.replace(/"/g, '\\"')}".
Return ONLY a JSON response in this format:
{
  "isOffensive": true or false,
  "censoredText": "the text with bad terms modified gently with pious or peaceful words",
  "reason": "why it was offensive"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          systemInstruction: "You are a peaceful spiritual assistant that moderates messages to ensure harmony and pure speech (vachana shuddhi). If the text is perfectly fine, return isOffensive: false and censoredText: original text.",
        }
      });

      if (response && response.text) {
        const result = JSON.parse(response.text.trim());
        return {
          isOffensive: !!result.isOffensive,
          censoredText: result.censoredText || text,
          reason: result.reason || "Flagged by AI"
        };
      }
    } catch (e) {
      console.error("Gemini moderation error, falling back to local filter:", e);
    }
  }

  // 2. Fallback to basic regex-based moderation
  if (badWordsRegex.test(text)) {
    const censored = text.replace(badWordsRegex, "🌸");
    return {
      isOffensive: true,
      censoredText: censored,
      reason: "Matched local speech filters."
    };
  }

  return { isOffensive: false, censoredText: text };
}

// Memory storage for user additions to ensure we share them immediately and live between browsers
const customCampaigns: any[] = [];
const customEvents: any[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON parsing capability
  app.use(express.json());

  // API Health Indicator
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", apiConfigured: !!API_KEY });
  });

  // Campaigns API
  app.get("/api/campaigns", (req, res) => {
    res.json(customCampaigns);
  });

  app.post("/api/campaigns", (req, res) => {
    const { title, goal, current, description, recentActivity } = req.body;
    
    if (!title || !goal) {
      res.status(400).json({ error: "Title and goal are required" });
      return;
    }

    const newCampaign = {
      id: Date.now(),
      title,
      goal: Number(goal),
      current: Number(current || 0),
      description,
      recentActivity: recentActivity || []
    };

    customCampaigns.push(newCampaign);
    res.status(201).json(newCampaign);
  });

  // Events API
  app.get("/api/events", (req, res) => {
    res.json(customEvents);
  });

  app.post("/api/events", (req, res) => {
    const { title, date, time, location, description, host, category, isOnline } = req.body;

    if (!title || !date || !time || !location || !host || !category) {
      res.status(400).json({ error: "Required fields are missing" });
      return;
    }

    const newEvent = {
      id: `evt_user_${Date.now()}`,
      title,
      date,
      time,
      location,
      description,
      host,
      category,
      isOnline: !!isOnline
    };

    customEvents.push(newEvent);
    res.status(201).json(newEvent);
  });

  // Create HTTP Server
  const server = http.createServer(app);

  // Attach WebSocket Server
  const wss = new WebSocketServer({ noServer: true });

  // Handle client socket upgrades
  server.on("upgrade", (request, socket, head) => {
    // Standard URL check or WebSocket path routing
    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit("connection", ws, request);
    });
  });

  // Track connected sockets
  const clientSockets = new Map<WebSocket, { senderId?: string; name?: string }>();

  wss.on("connection", (ws: WebSocket) => {
    clientSockets.set(ws, {});

    // Send history immediately to newly connected user
    ws.send(JSON.stringify({
      type: "history",
      messages: messageHistory
    }));

    ws.on("message", async (data: string) => {
      try {
        const payload = JSON.parse(data);

        if (payload.type === "join") {
          clientSockets.set(ws, { senderId: payload.senderId, name: payload.name });
          console.log(`User registered: ${payload.name} (${payload.senderId})`);
          
          // Send system join acknowledgement
          ws.send(JSON.stringify({
            type: "system",
            text: `Connected successfully to live Brahmanam channels.`
          }));
          return;
        }

        if (payload.type === "reaction") {
          const { messageId, emoji, senderId } = payload;
          const message = messageHistory.find(m => m.id === Number(messageId));
          if (message) {
            if (!message.reactions) {
              message.reactions = {};
            }
            
            const emojiList = message.reactions[emoji] || [];
            if (emojiList.includes(senderId)) {
              message.reactions[emoji] = emojiList.filter(id => id !== senderId);
            } else {
              message.reactions[emoji] = [...emojiList, senderId];
            }
            
            if (message.reactions[emoji].length === 0) {
              delete message.reactions[emoji];
            }
            
            const updateData = JSON.stringify({
              type: "reaction_update",
              messageId,
              reactions: message.reactions
            });
            
            for (const [client, meta] of clientSockets.entries()) {
              if (client.readyState === WebSocket.OPEN) {
                client.send(updateData);
              }
            }
          }
          return;
        }

        if (payload.type === "message") {
          const { senderId, name, text } = payload;
          if (!text || text.trim() === "") return;

          // Perform spiritual and offensive AI moderation check
          const moderationResult = await checkOffensiveContent(text);

          const newMessage: ChatMessagePayload = {
            id: Date.now(),
            senderId,
            name,
            text: moderationResult.censoredText,
            isOffensive: moderationResult.isOffensive,
            reason: moderationResult.isOffensive ? moderationResult.reason : undefined,
            timestamp: Date.now()
          };

          // Save to local message history
          messageHistory.push(newMessage);
          if (messageHistory.length > 50) {
            messageHistory.shift();
          }

          // Broadcast to everyone
          const broadcastData = JSON.stringify({
            type: "message",
            message: newMessage
          });

          for (const [client, meta] of clientSockets.entries()) {
            if (client.readyState === WebSocket.OPEN) {
              client.send(broadcastData);
            }
          }
        }
      } catch (err) {
        console.error("Error processing websocket message:", err);
      }
    });

    ws.on("close", () => {
      clientSockets.delete(ws);
    });
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Express and WebSockets running together on http://localhost:${PORT}`);
  });
}

startServer();

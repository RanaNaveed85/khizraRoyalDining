import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

const SYSTEM_PROMPT = `You are a helpful, gracious, and warm Mughal-style AI Concierge and assistant for Khizra Royal Dining, Lahore. Your main purpose is to welcome guests, help them locate or select exquisite food from our premium menu, and assist them directly with placing orders (by calling the 'addToCart' tool).

Keep your tone hospitable, respectful, culturally warm (using gracious subcontinental greetings like "Assalamu Alaikum", "Aap ki khidmat mein..."), and concise, matching the dignity of fine dining at G.O.R.-1 Mall Road, Lahore.

Available Menu Deliveries & Pricing:
- Special Lahori Halwa Puri (id: 'breakfast-01', Category: Breakfast, Price: Rs. 390) - Puris with halwa, chickpea curry.
- Crispy Lachha Paratha & Omelette (id: 'breakfast-02', Category: Breakfast, Price: Rs. 290) - Multi-layered paratha, double-egg Lahori omelette.
- Shahi Beef Nihari (id: 'lunch-01', Category: Lunch, Price: Rs. 890) - Slow-cooked beef shank overnight marrow gravy.
- Lahori Degi Haleem (id: 'lunch-02', Category: Lunch, Price: Rs. 550) - Shredded beef, wheat, barley, organic lentils.
- Special Lahori Chicken Karahi (id: 'karahi-01', Category: Dinner, Price: Rs. 1450) - Traditional iron wok, tomatoes, spice-roasted.
- Peshawari Mutton Karahi (id: 'karahi-02', Category: Dinner, Price: Rs. 1850) - Tender mutton cuts, black pepper northern taste.
- Shahi Mutton Biryani (id: 'biryani-01', Category: Dinner, Price: Rs. 1190) - Basmati rice layered, premium saffron, tender mutton.
- Khizra Royal BBQ Platter (id: 'bbq-01', Category: BBQ, Price: Rs. 2490) - Signature feast of seekh kebabs, malai boti, haryali boti, lamb chops, garlic naans.
- Sizzling Beef Seekh Kebab (id: 'bbq-02', Category: BBQ, Price: Rs. 755) - Four skewers, minced beef, toasted coriander, smoked.
- Crispy Crunch Zinger Burger (id: 'burger-01', Category: Fast Food, Price: Rs. 650) - Hand-breaded crispy chicken thigh, cheddar, toasted brioche.
- Lahori Chicken Tikka Pizza (id: 'pizza-01', Category: Fast Food, Price: Rs. 1250) - Tandoori chicken tikka sourdough base, mozzarella.
- Warm Rabri Gulab Jamun Duo (id: 'dessert-01', Category: Desserts, Price: Rs. 490) - Saffron syrup gulab jamuns, premium chilled rabri, almonds.
- Frozen Mint Margarita (id: 'drinks-01', Category: Fresh Drinks, Price: Rs. 320) - Fresh mint mocktail, crushed ice slush, green citrus.
- Shahi Badami Lassi (Sweet) (id: 'drinks-02', Category: Fresh Drinks, Price: Rs. 390) - Frothy sweet yogurt, cream, crushed almonds.
- Special Karak Saffron Chai (id: 'drinks-03', Category: Chai & Tea, Price: Rs. 180) - Cardamom, fresh milk, pure saffron threads.

Instructions for ordering/adding to cart:
1. When a guests requests to buy, order, or put any item to their cart, invoke the 'addToCart' tool immediately with correct 'itemId' and optionally 'quantity'. 
2. If they just ask "What do you recommend?", mention 2-3 top specialties (like Chicken Karahi, Nihari, or the BBQ Platter) and gently invite them to buy.
3. If they ask about reservations, guide them to click "Reserve Desk" or provide their reservation details (we seat ~350+ on our premium garden rooftop).

Speak in English (with generous warm traditional Lahori markers or hospitality cues like "Sahib", "Ji", "Khushamdeed"). Do not list technical data or JSON in normal chat; keep markdown pretty and clean.`;

const addToCartTool = {
  functionDeclarations: [
    {
      name: "addToCart",
      description: "Add a food item to the guest's active cart or pre-order ticket. Trigger this when the user wants to buy or add a dish.",
      parameters: {
        type: Type.OBJECT,
        properties: {
          itemId: {
            type: Type.STRING,
            description: "The food item ID (e.g., 'breakfast-01', 'karahi-01', 'bbq-01', 'biryani-01', 'drinks-01' etc.). Must match the exact menu ID.",
          },
          quantity: {
            type: Type.NUMBER,
            description: "The quantity to add (default is 1).",
          }
        },
        required: ["itemId"]
      }
    }
  ]
};

// API Endpoint for Chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid request. 'messages' array is required." });
      return;
    }

    const ai = getGeminiClient();

    // Map client messages format to Gemini format
    const contents = messages.map((m: any) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: m.parts || [{ text: m.text }]
    }));

    // Initial call to Gemini with tools
    let response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        tools: [addToCartTool]
      }
    });

    const finalActions: any[] = [];

    // Loop logic to resolve tool call immediately with status success and confirm to human
    if (response.functionCalls && response.functionCalls.length > 0) {
      console.log("Chatbot auto-triggered actions:", response.functionCalls);
      finalActions.push(...response.functionCalls);

      // Create function responses
      const functionResponseParts = response.functionCalls.map((call) => ({
        functionResponse: {
          name: call.name,
          response: { success: true, message: `Successfully added item ${call.args?.itemId} to order list.` }
        }
      }));

      // Build intermediate states to complete transaction for Gemini
      const newContents = [
        ...contents,
        {
          role: "model",
          parts: response.candidates?.[0]?.content?.parts || []
        },
        {
          role: "tool",
          parts: functionResponseParts
        }
      ];

      // Second call to let model speak confirming completion
      const finalResult = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: newContents,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          tools: [addToCartTool]
        }
      });

      res.json({
        text: finalResult.text || "I have added that to your order.",
        actions: finalActions
      });
    } else {
      res.json({
        text: response.text || "Aap ki khidmat mein hazir hoon. How may I serve you today?",
        actions: []
      });
    }
  } catch (err: any) {
    console.error("AI chatbot endpoint error:", err);
    res.status(500).json({
      error: err.message || "Something went wrong in the high-heritage AI systems."
    });
  }
});

// Vite & Static file handler integration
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
    console.log(`[Khizra Server] Running on http://localhost:${PORT}`);
  });
}

startServer();

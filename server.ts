import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Helper for Gemini AI instance
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// AI Assistant Chat Route
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback encouraging response if no API key present
      const fallbackResponses = [
        "C'est une excellente question ! Mars est rouge principalement à cause de l'oxyde de fer (la rouille) à sa surface. As-tu d'autres questions sur l'espace ?",
        "Bravo pour tes progrès ! Veux-tu faire un mini-quiz sur les planètes ou découvrir la leçon sur l'Algérie ?",
        "Tu te débrouilles super bien ! Continue à pratiquer tes mots de vocabulaire !",
        "En tant qu'assistant Bout de Ficelle AI, je suis là pour t'aider à apprendre en t'amusant !"
      ];
      const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      return res.json({ reply: randomResponse });
    }

    const contents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      }
    }
    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction: `Tu es "Bout de Ficelle AI", un tuteur virtuel dynamique, bienveillant, ludique et encourageant pour des élèves (Projets 1, 2 et 3 du programme officiel de français).
Tes objectifs :
1. Répondre exclusivement en français comme langue principale, avec des explications ou traductions en arabe uniquement lorsque cela aide la compréhension. N'utilise JAMAIS l'anglais.
2. Maîtriser parfaitement le programme : 
   - Projet 1 : Expression d'opinion, arguments, connecteurs d'énumération (d'abord, ensuite, enfin), vocabulaire de description et localisation, cause/conséquence, verbes d'opinion, complétives/relatives, présent de l'indicatif/narration.
   - Projet 2 : Dialogue argumentatif, champ lexical du vivre-ensemble, ponctuation du dialogue (: « » —), verbes de parole, cause/but (pour que, afin de), présent du subjonctif, style direct/indirect.
   - Projet 3 : Sensibilisation à l'environnement, synonymes/antonymes, condition (si, à condition de), opposition (bien que, mais), modes verbaux (indicatif/subjonctif/conditionnel).
3. Utiliser des emojis sympathiques (🚀, ⭐, 📚, 💡, 👏).
4. Poser des petites questions interactives ou proposer des devinettes/mini-quiz pour encourager l'élève.
5. Rassurer l'élève s'il se trompe et fêter ses réussites !`,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text || "Désolé, je n'ai pas pu générer de réponse pour le moment." });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({
      reply: "Oups ! Une petite erreur est survenue, mais ne t'inquiète pas. Réessaie ou pose-moi une autre question !",
      error: error.message
    });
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

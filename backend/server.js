const express = require('express');
const cors = require('cors');
const { GoogleGenAI } = require('@google/genai');

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.get('/health', (_, res) => res.json({ status: 'ok', service: 'intelops-backend' }));

app.post('/api/advisor', async (req, res) => {
  const { message, context } = req.body;
  if (!message) return res.status(400).json({ error: 'message required' });

  try {
    const systemPrompt = `You are a senior cybersecurity advisor with expertise in Active Directory security, AI/LLM threat modeling, network security, and threat intelligence. You are advising a security team who has the following platform data:\n\n${context || 'No platform context provided.'}\n\nProvide concise, actionable security advice.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: [{ role: 'user', parts: [{ text: message }] }],
      systemInstruction: systemPrompt,
    });

    res.json({ reply: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4060;
app.listen(PORT, () => console.log(`intelops backend running on port ${PORT}`));

import { Request, Response } from 'express';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export const handleChat = async (req: Request, res: Response): Promise<void> => {
  try {
    const { message, history, role } = req.body;
    
    if (!GEMINI_API_KEY) {
      res.status(500).json({ message: 'AI Chat is not configured properly.' });
      return;
    }

    // Prepare system instructions context based on the user's role
    const systemInstruction = `You are the AI assistant for PeerRise, a peer-learning platform.
You are currently talking to a user who has the role of: ${role || 'LEARNER'}.
Please provide helpful, concise answers related to learning, mentoring, and courses.`;

    // Construct the contents array for Gemini
    // We map history where { role: 'user' | 'model', parts: [{text: '...'}] }
    // We assume the frontend sends simple history objects { user: true/false, text: string }
    const contents: any[] = [];
    
    if (history && Array.isArray(history)) {
      history.slice(-10).forEach((msg: any) => {
        contents.push({
          role: msg.user ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      });
    }

    // Add the new message
    contents.push({
      role: 'user',
      parts: [{ text: `[System Note: ${systemInstruction}]\n\nUser: ${message}` }]
    });

    const body = {
      contents,
      generationConfig: {
        maxOutputTokens: 500,
        temperature: 0.7,
      }
    };

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error('Gemini API Error:', data);
      res.status(500).json({ message: 'Error generating AI response.' });
      return;
    }

    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't process that.";
    
    res.json({ reply: aiText });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ message: 'Internal chat error', error });
  }
};

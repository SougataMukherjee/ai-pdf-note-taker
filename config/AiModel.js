
import { GoogleGenerativeAI } from "@google/generative-ai";


const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

// Choose your model (flash = faster, pro = higher quality)
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

// Optional generation config
const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 512,
  responseMimeType: "text/plain",
};


  export const chatSession = model.startChat({
    generationConfig,
    history: [
      {
        role: "user",
        parts: [{ text: "Hello, who are you?" }],
      },
      {
        role: "model",
        parts: [{ text: "I’m Gemini, a Google AI model. How can I help you?" }],
      },
    ],
  });

 

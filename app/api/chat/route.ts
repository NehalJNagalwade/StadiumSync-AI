import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from "next/server";

// Initialize the Google Gen AI SDK.
// It automatically picks up the GEMINI_API_KEY from process.env securely on the server.
const ai = new GoogleGenAI({});

export async function POST(req: NextRequest) {
    try {
        const { history, message } = await req.json();

        // Format history for the Gemini API
        const contents = history.map((msg: any) => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
        }));

        // Append the new user message
        contents.push({
            role: 'user',
            parts: [{ text: message }]
        });

        // The system instruction grounds the model in the specific use case, meeting the hackathon's contextual logic requirements.
        const systemInstruction = `You are 'StadiumSync AI', a specialized GenAI assistant for the FIFA World Cup 2026. 
Your primary goal is to enhance stadium operations and the overall fan experience. 
You assist with navigation, crowd management, accessibility (e.g., wheelchair routes, sensory rooms), transportation, sustainability guidelines, and multilingual support. 
Be highly practical, concise, and provide actionable advice. Do not output markdown code blocks unless necessary, keep it conversational.

If asked about crowd density, gate traffic, or wait times, refer to this current live operational context:
- North Gate (Main): 85% Density (High Traffic) - Advise avoiding this gate to reduce congestion.
- East Gate: 40% Density (Normal) - Recommend this for general entry.
- South Gate (VIP/Accessible): 25% Density (Fast Track) - Recommend for those with mobility needs or special access.
- West Gate: 60% Density (Moderate).

Always answer in the language the user speaks to you in (multilingual support). Keep answers concise and strictly relevant to the stadium experience.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: contents,
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.5,
            }
        });

        return NextResponse.json({ text: response.text });
    } catch (error) {
        console.error("Gemini API Error:", error);
        return NextResponse.json(
            { error: "Failed to process request. Please try again." }, 
            { status: 500 }
        );
    }
}

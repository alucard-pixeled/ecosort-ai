import { GoogleGenAI } from "@google/genai"

const ai = new GoogleGenAI({
  apiKey: "AIzaSyBgM7VTwuaze52niromwHMPHDQVDUHj6T4"
})

export async function analyzeImage() {

  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents:
      "Analyze this waste image and identify waste type, recyclability, and hazard level."
  })

  return response.text

}
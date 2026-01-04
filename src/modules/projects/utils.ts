import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";

const ollama = createOpenAI({
  baseURL: "http://localhost:11434/v1",
  apiKey: "ollama", // Ollama doesn't need a real API key
});

export async function generateProjectTitle(userInput: string): Promise<string> {
  try {
    const { text } = await generateText({
      model: ollama("gemma3:12b"),
      prompt: `You must respond with ONLY valid JSON in this format: {"projectTitle": "your 4-5 word title here"}

Summarize the following tutorial request into a 4-5 word title:

${userInput}

Remember: Return ONLY the JSON object, nothing else.`,
      temperature: 0.3,
    });

    // Parse the JSON response
    const cleanText = text.replace(/```json\n?|\n?```/g, "").trim();
    const parsed = JSON.parse(cleanText);

    if (parsed.projectTitle) {
      return parsed.projectTitle;
    }

    // Fallback: use the raw text
    return text.substring(0, 100);
  } catch (error) {
    console.error("Failed to generate project title:", error);
    throw new Error("Failed to generate project title");
  }
}

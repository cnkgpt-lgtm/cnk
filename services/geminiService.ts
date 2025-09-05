
import { GoogleGenAI } from "@google/genai";

// IMPORTANT: This key is read from the global 'process' object defined in index.html.
// In a real production app, this key should be handled securely and ideally not exposed on the client-side.
// For this self-contained demo, we use this shimmed approach.
const apiKey = (window as any).process?.env?.API_KEY;

if (!apiKey || apiKey === "YOUR_GEMINI_API_KEY") {
    console.warn("Gemini API key not found. Please add it to index.html to enable AI features.");
}

const ai = new GoogleGenAI({ apiKey });

/**
 * Converts a File object to a base64 encoded string.
 * @param file The file to convert.
 * @returns A promise that resolves with the base64 string.
 */
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            // result is in format "data:image/jpeg;base64,LzlqLzRBQ...""
            // we need to remove the "data:[mime];base64," part
            const base64String = (reader.result as string).split(',')[1];
            resolve(base64String);
        };
        reader.onerror = (error) => reject(error);
    });
};


/**
 * Extracts text from an image file using the Gemini API.
 * @param file The image file (e.g., PNG, JPEG).
 * @returns A promise that resolves to the extracted text string.
 */
export const extractTextFromImage = async (file: File): Promise<string> => {
    if (!apiKey || apiKey === "YOUR_GEMINI_API_KEY") {
        throw new Error("API key not configured.");
    }
    
    try {
        const base64Data = await fileToBase64(file);
        
        const imagePart = {
            inlineData: {
                mimeType: file.type,
                data: base64Data,
            },
        };

        const textPart = {
            text: "Extract all text content from this document image. Present it as clean, readable text. If there are tables, try to preserve the structure.",
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to extract text from image. Check the console for details.");
    }
};

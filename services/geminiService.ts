
import { GoogleGenAI } from "@google/genai";

// Ensure the API_KEY is available in the environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-3-flash-preview';

// Helper function to convert a File object to a GoogleGenerativeAI.Part object.
async function fileToGenerativePart(file: File): Promise<{ inlineData: { data: string; mimeType: string; }; }> {
  const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        // The result includes the data URL prefix (e.g., "data:video/mp4;base64,"), 
        // so we need to remove it.
        resolve(reader.result.split(',')[1]);
      } else {
        reject(new Error("Failed to read file as a data URL."));
      }
    };
    reader.onerror = (error) => {
        reject(error);
    };
    reader.readAsDataURL(file);
  });

  try {
    const base64EncodedData = await base64EncodedDataPromise;
    return {
      inlineData: {
        data: base64EncodedData,
        mimeType: file.type,
      },
    };
  } catch (error) {
    console.error("Error converting file to base64:", error);
    throw new Error("Could not process the file for API submission.");
  }
}

export async function summarizeVideo(videoFile: File, prompt: string): Promise<string> {
  try {
    const videoPart = await fileToGenerativePart(videoFile);

    const response = await ai.models.generateContent({
        model: model,
        contents: [
          {
            parts: [
              { text: prompt },
              videoPart,
            ],
          },
        ],
      });
      
    if (response.text) {
      return response.text;
    } else {
      // Check for blocked responses or other issues
      console.warn("Gemini API Response:", response);
      const safetyFeedback = response.candidates?.[0]?.finishReason;
      if (safetyFeedback === 'SAFETY') {
        return "The video could not be processed due to safety settings. Please try a different video.";
      }
      return "The model did not return a summary. Please try again.";
    }

  } catch (error) {
    console.error('Error in Gemini API call:', error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error('An unknown error occurred while calling the Gemini API.');
  }
}

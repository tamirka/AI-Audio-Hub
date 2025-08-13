import { GoogleGenAI } from "@google/genai";

const fileToGenerativePart = async (file: Blob) => {
    const base64EncodedData = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result.split(',')[1]);
            } else {
                reject(new Error("Failed to read blob as data URL"));
            }
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });

    return {
        inlineData: {
            mimeType: file.type,
            data: base64EncodedData,
        },
    };
};

export const transcribeAudio = async (audioBlob: Blob): Promise<string> => {
    // MOCK IMPLEMENTATION - FOR TESTING WITHOUT API KEY
    console.log("Using mock transcription service.", audioBlob);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call delay
    return "This is a mocked transcription for demonstration purposes. It allows testing the user interface without a valid API key. You recorded a voice memo about an exciting new project idea.";
    
    /*
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
        const audioPart = await fileToGenerativePart(audioBlob);
        const textPart = { text: "Transcribe this audio. Provide only the transcribed text, without any additional comments, introductory or concluding phrases." };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [audioPart, textPart] },
        });

        return response.text;

    } catch (error) {
        console.error("Error during transcription:", error);
        if(error instanceof Error){
            return `Error: Transcription failed. ${error.message}`;
        }
        return "Error: Transcription failed due to an unknown error.";
    }
    */
};

export const generateCreativePrompt = async (transcription: string): Promise<string> => {
    // MOCK IMPLEMENTATION - FOR TESTING WITHOUT API KEY
    console.log("Using mock creative prompt generation service.", transcription);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call delay
    return "Craft a short video script for a product launch. The product is a smart notebook that instantly digitizes handwritten notes. The tone should be futuristic, inspiring, and focus on capturing fleeting ideas.";

    /*
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Based on the following transcription, please generate a single, concise, and creative prompt that could be used by another AI to generate a story, a short video script, an advertisement, or a promotional piece. The prompt should be imaginative and inspiring.

Transcription:
"${transcription}"`,
            config: {
                systemInstruction: "You are a helpful creative assistant specializing in crafting powerful and effective prompts for generative AI models."
            }
        });

        return response.text;
    } catch (error) {
        console.error("Error during prompt generation:", error);
        if (error instanceof Error) {
            return `Error: Prompt generation failed. ${error.message}`;
        }
        return "Error: Prompt generation failed due to an unknown error.";
    }
    */
};

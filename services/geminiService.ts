
import { GoogleGenAI } from "@google/genai";

// Fix: Aligned with @google/genai guidelines to use process.env.API_KEY directly.
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function reviewDjangoCode(files: { [fileName: string]: string }): Promise<string> {
    
    let codeToReview = '';
    for (const fileName in files) {
        codeToReview += `\n\n---\n\nFile: \`${fileName}\`\n\n\`\`\`python\n${files[fileName]}\n\`\`\`\n`;
    }
    
    const prompt = `
    You are an expert Senior Django and Python developer specializing in code reviews.
    Your task is to analyze the following Django project files and provide a detailed, constructive, and actionable code review. Consider the interactions between files and the overall project structure.

    Structure your feedback using Markdown with the following sections:
    
    # Django Code Review
    
    ## 1. Overall Summary
    Provide a brief, high-level overview of the project's quality, purpose, and structure based on the provided files.
    
    ## 2. Strengths
    List what the project does well. Mention good practices, clean patterns, or efficient implementations across the files.
    
    ## 3. Areas for Improvement
    This is the most critical section. Provide specific, actionable suggestions categorized by importance and type. For each suggestion:
    - Mention the relevant file(s).
    - Clearly explain the issue and why it's a concern (e.g., performance, security, readability, Django best practices).
    - If applicable, suggest a corrected or improved code snippet.
    - Use bullet points for clarity.
    
    ## 4. Final Score
    Give the code a score out of 10 and a brief justification for the score based on your analysis of all files.

    Here are the Django project files to review:
    ${codeToReview}
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get review from Gemini API. Please check your API key and network connection.");
    }
}

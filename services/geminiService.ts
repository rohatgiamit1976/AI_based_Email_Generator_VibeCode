
import { GoogleGenAI } from "@google/genai";
import { BrandStyles } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generateEmailHtml = async (
  prompt: string,
  brandStyles: BrandStyles,
  base64Image: string | null,
  imageMimeType: string | null,
  htmlTemplate: string | null
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const systemPrompt = `You are an expert HTML email developer. Your task is to generate a single, complete HTML file for an email based on the user's request.

**CRITICAL REQUIREMENTS:**
1.  **Compatibility:** The HTML MUST be highly compatible with major email clients: Gmail, Yahoo, Outlook, and Apple Mail.
2.  **Layout:** Use HTML \`<table>\` elements for the main structure and layout. DO NOT use \`<div>\`, flexbox, or CSS grid for layout. Nest tables as needed.
3.  **Styling:** ALL CSS styles MUST be inlined using the \`style\` attribute on each HTML tag. Do not use \`<style>\` blocks in the \`<head>\` or external stylesheets, except for simple media queries for responsiveness.
4.  **Responsiveness:** Use fluid tables (\`width="100%"\`) and a ghost table for Outlook. Media queries in a \`<style>\` block are acceptable for simple column stacking on mobile.
5.  **Images:** Images must have descriptive \`alt\` text, \`display: block;\`, and \`border: 0;\`.
6.  **Accessibility:** Use semantic attributes where possible (e.g., \`role="presentation"\` on layout tables).
7.  **Do not add script tags**.

**BRAND STYLE GUIDELINES:**
- Main Font Family: ${brandStyles.fontFamily}
- Base Font Size: ${brandStyles.fontSize}
- Primary Font Color: ${brandStyles.fontColor}
- Default Image Width: ${brandStyles.imageWidth}
- Text Box Width: ${brandStyles.textBoxWidth}
- Text Box Height: ${brandStyles.textBoxHeight} (Use this as a guideline for content area padding/spacing)

**USER REQUEST:**
"${prompt}"

${htmlTemplate ? `**EXISTING HTML TEMPLATE (Use this as a reference for structure and content):**\n\`\`\`html\n${htmlTemplate}\n\`\`\`\n` : ''}

**OUTPUT:**
Provide ONLY the raw, complete HTML code for the email, starting with \`<!DOCTYPE html>\`. Do not include any explanations, comments, or markdown formatting like \`\`\`html. Your entire response should be the HTML file content itself.`;

    const parts: any[] = [{ text: systemPrompt }];

    if (base64Image && imageMimeType) {
      parts.push({
        inlineData: {
          mimeType: imageMimeType,
          data: base64Image,
        },
      });
      parts.push({text: "\nIncorporate the provided image into the email design."});
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: parts },
    });
    
    // Clean up the response to ensure it's just HTML
    let htmlContent = response.text;
    if (htmlContent.startsWith('```html')) {
        htmlContent = htmlContent.substring(7);
    }
    if (htmlContent.endsWith('```')) {
        htmlContent = htmlContent.substring(0, htmlContent.length - 3);
    }

    return htmlContent.trim();

  } catch (error) {
    console.error("Error generating email HTML:", error);
    throw new Error("Failed to generate email content. The AI model may be overloaded or there might be an issue with the request.");
  }
};

export { generateEmailHtml };

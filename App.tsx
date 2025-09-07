
import React, { useState, useCallback } from 'react';
import { BrandStyles } from './types';
import Header from './components/Header';
import StyleControls from './components/StyleControls';
import InputArea from './components/InputArea';
import OutputDisplay from './components/OutputDisplay';
import { generateEmailHtml } from './services/geminiService';

const App: React.FC = () => {
  const [brandStyles, setBrandStyles] = useState<BrandStyles>({
    fontFamily: 'Arial, sans-serif',
    fontSize: '16px',
    fontColor: '#333333',
    imageWidth: '600px',
    textBoxWidth: '100%',
    textBoxHeight: 'auto',
  });

  const [generatedHtml, setGeneratedHtml] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (
    prompt: string,
    base64Image: string | null,
    imageMimeType: string | null,
    htmlTemplate: string | null
  ) => {
    if (!prompt) {
      setError('Please enter a description for the email you want to create.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedHtml('');

    try {
      const html = await generateEmailHtml(
        prompt,
        brandStyles,
        base64Image,
        imageMimeType,
        htmlTemplate
      );
      setGeneratedHtml(html);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [brandStyles]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-8">
            <StyleControls styles={brandStyles} setStyles={setBrandStyles} />
            <InputArea onGenerate={handleGenerate} isLoading={isLoading} />
          </div>
          <div className="lg:col-span-8">
            <OutputDisplay
              htmlCode={generatedHtml}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-xs text-slate-500">
        <p>Powered by Google Gemini. Designed for modern email creation.</p>
      </footer>
    </div>
  );
};

export default App;

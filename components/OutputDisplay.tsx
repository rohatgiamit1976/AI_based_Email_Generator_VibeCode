
import React, { useState } from 'react';

interface OutputDisplayProps {
  htmlCode: string;
  isLoading: boolean;
  error: string | null;
}

type Tab = 'preview' | 'code';

const OutputDisplay: React.FC<OutputDisplayProps> = ({ htmlCode, isLoading, error }) => {
  const [activeTab, setActiveTab] = useState<Tab>('preview');
  const [copyStatus, setCopyStatus] = useState('Copy Code');

  const handleCopy = () => {
    navigator.clipboard.writeText(htmlCode).then(() => {
      setCopyStatus('Copied!');
      setTimeout(() => setCopyStatus('Copy Code'), 2000);
    }, () => {
      setCopyStatus('Failed to copy');
      setTimeout(() => setCopyStatus('Copy Code'), 2000);
    });
  };

  const TabButton: React.FC<{ tab: Tab, label: string }> = ({ tab, label }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
        activeTab === tab 
          ? 'bg-white dark:bg-slate-800 border-b-2 border-indigo-500 text-indigo-600 dark:text-indigo-400' 
          : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
      }`}
    >
      {label}
    </button>
  );

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
            <svg className="animate-spin h-10 w-10 text-indigo-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-lg font-medium">Generating your email...</p>
            <p className="text-sm text-slate-500">The AI is working its magic!</p>
        </div>
      );
    }
    if (error) {
      return (
        <div className="flex items-center justify-center h-full min-h-[400px] bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 p-4 rounded-b-lg">
          <p><strong>Error:</strong> {error}</p>
        </div>
      );
    }
    if (!htmlCode) {
        return (
          <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">Your generated email will appear here</h3>
            <p className="text-sm text-slate-500">Fill out the form and click "Generate" to start.</p>
          </div>
        );
    }

    if (activeTab === 'preview') {
      return (
        <iframe
          srcDoc={htmlCode}
          title="Email Preview"
          className="w-full h-full min-h-[600px] border-0 rounded-b-lg"
        />
      );
    }
    
    return (
        <div className="relative h-full">
             <button
                onClick={handleCopy}
                className="absolute top-2 right-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600 text-xs font-mono py-1 px-3 rounded"
            >
                {copyStatus}
            </button>
            <pre className="w-full h-full min-h-[600px] overflow-auto p-4 bg-slate-100 dark:bg-slate-900 rounded-b-lg">
                <code className="text-sm text-slate-800 dark:text-slate-300 whitespace-pre-wrap">{htmlCode}</code>
            </pre>
        </div>
    );
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg h-full">
      <div className="border-b border-slate-200 dark:border-slate-700 px-4 flex items-center">
        <TabButton tab="preview" label="Preview" />
        <TabButton tab="code" label="HTML Code" />
      </div>
      <div className="p-1 bg-slate-200 dark:bg-slate-900 rounded-b-lg">
        {renderContent()}
      </div>
    </div>
  );
};

export default OutputDisplay;

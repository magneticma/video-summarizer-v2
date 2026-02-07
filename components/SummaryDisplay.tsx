
import React, { useState } from 'react';
import { DocumentTextIcon, ExclamationTriangleIcon, ClipboardIcon } from './icons';

interface SummaryDisplayProps {
  summary: string | null;
  error: string | null;
}

const SummaryDisplay: React.FC<SummaryDisplayProps> = ({ summary, error }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    if (summary) {
      try {
        await navigator.clipboard.writeText(summary);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
      } catch (err) {
        console.error('Failed to copy text: ', err);
        // Optionally, show an error message to the user
      }
    }
  };


  if (error) {
    return (
      <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative" role="alert">
         <div className="flex items-center">
            <ExclamationTriangleIcon className="h-6 w-6 mr-3"/>
            <div>
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
            </div>
        </div>
      </div>
    );
  }

  if (!summary) {
    return null;
  }
  
  return (
    <div className="bg-slate-800/60 p-6 rounded-lg border border-slate-700 relative">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
          <DocumentTextIcon className="h-7 w-7" />
          Big Picture Explanation
        </h2>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold bg-slate-700/50 text-slate-300 rounded-md hover:bg-slate-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-800"
          aria-label="Copy summary to clipboard"
        >
          <ClipboardIcon className="h-4 w-4" />
          {isCopied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      <div className="text-slate-300 text-lg space-y-4">
        {summary.split('\n').filter(p => p.trim() !== '').map((paragraph, index) => (
            <p key={index} className="leading-relaxed">{paragraph}</p>
        ))}
      </div>
    </div>
  );
};

export default SummaryDisplay;

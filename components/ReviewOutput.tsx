import React, { useMemo, useState } from 'react';
import ClipboardIcon from './icons/ClipboardIcon';

interface ReviewOutputProps {
  review: string | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-slate-400">
    <svg className="animate-spin h-10 w-10 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <p className="mt-4 text-lg">Analyzing your code...</p>
    <p className="text-sm">This might take a moment.</p>
  </div>
);

const InitialState: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-slate-500 text-center">
    <div className="w-16 h-16 bg-slate-700 rounded-lg flex items-center justify-center mb-4">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    </div>
    <h3 className="text-lg font-semibold text-slate-300">AI Code Review</h3>
    <p className="max-w-xs">Your detailed code review will appear here after you submit your code.</p>
  </div>
);


const FormattedReview: React.FC<{ review: string }> = ({ review }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(review);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const formattedContent = useMemo(() => {
        // Fix: Correctly type JSX elements with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
        const components: React.ReactElement[] = [];
        const lines = review.split('\n');
        let i = 0;

        while (i < lines.length) {
            const line = lines[i];

            if (line.startsWith('# ')) {
                components.push(<h1 key={i} className="text-2xl font-bold mt-2 pb-2 border-b border-slate-700 text-green-400">{line.substring(2)}</h1>);
                i++;
            } else if (line.startsWith('## ')) {
                components.push(<h2 key={i} className="text-xl font-semibold mt-6 mb-2 text-slate-100">{line.substring(3)}</h2>);
                i++;
            } else if (line.startsWith('### ')) {
                 components.push(<h3 key={i} className="text-lg font-semibold mt-4 mb-2 text-green-400">{line.substring(4)}</h3>);
                 i++;
            } else if (line.startsWith('```')) {
                const codeLines = [];
                let lang = '';
                const langMatch = line.match(/```(\w+)/);
                if (langMatch) lang = langMatch[1];
                i++;
                while (i < lines.length && !lines[i].startsWith('```')) {
                    codeLines.push(lines[i]);
                    i++;
                }
                components.push(
                    <div key={i} className="bg-slate-900 rounded-md my-4 border border-slate-700">
                        {lang && <div className="text-xs text-slate-400 px-4 py-1 border-b border-slate-700">{lang}</div>}
                        <pre className="p-4 overflow-x-auto">
                            <code className="text-sm font-mono text-slate-300">{codeLines.join('\n')}</code>
                        </pre>
                    </div>
                );
                i++;
            } else if (line.startsWith('* ') || line.startsWith('- ')) {
                const listItems = [];
                while (i < lines.length && (lines[i].startsWith('* ') || lines[i].startsWith('- '))) {
                    listItems.push(<li key={i} className="ml-5 list-disc">{lines[i].substring(2)}</li>);
                    i++;
                }
                components.push(<ul key={`ul-${i}`} className="my-2 space-y-1 text-slate-300">{listItems}</ul>);
            } else if (line.trim() !== '') {
                const parts = line.split(/(\*\*.*?\*\*)/g);
                const styledLine = parts.map((part, index) => 
                    part.startsWith('**') ? <strong key={index} className="font-semibold text-slate-100">{part.slice(2, -2)}</strong> : part
                );
                components.push(<p key={i} className="my-2 text-slate-300 leading-relaxed">{styledLine}</p>);
                i++;
            } else {
                i++;
            }
        }
        return components;
    }, [review]);

    return (
      <div className="relative">
         <button onClick={handleCopy} className="absolute top-0 right-0 mt-2 mr-2 px-3 py-1 text-xs bg-slate-700 hover:bg-slate-600 rounded-md flex items-center gap-2 transition-colors">
            <ClipboardIcon className="h-4 w-4" />
            {copied ? 'Copied!' : 'Copy'}
        </button>
        {formattedContent}
      </div>
    );
};

const ReviewOutput: React.FC<ReviewOutputProps> = ({ review, isLoading, error }) => {
  return (
    <div className="bg-slate-800 rounded-lg shadow-lg flex flex-col flex-grow h-[calc(100vh-200px)]">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-lg font-semibold text-white">AI Review Feedback</h2>
      </div>
      <div className="p-6 flex-grow overflow-y-auto">
        {isLoading && <LoadingSpinner />}
        {error && <div className="text-red-400 bg-red-900/50 p-4 rounded-md">{error}</div>}
        {!isLoading && !error && !review && <InitialState />}
        {review && <FormattedReview review={review} />}
      </div>
    </div>
  );
};

export default ReviewOutput;

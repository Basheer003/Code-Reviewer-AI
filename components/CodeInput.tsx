
import React, { useRef } from 'react';
import SparklesIcon from './icons/SparklesIcon';
import ClearIcon from './icons/ClearIcon';
import UploadIcon from './icons/UploadIcon';

interface CodeInputProps {
  onFilesSelected: (files: FileList | null) => void;
  fileCount: number;
  onReview: () => void;
  onClear: () => void;
  isLoading: boolean;
}

const CodeInput: React.FC<CodeInputProps> = ({ onFilesSelected, fileCount, onReview, onClear, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onFilesSelected(event.target.files);
    // Reset the input value to allow re-uploading the same folder
    if(event.target) {
        event.target.value = '';
    }
  };

  return (
    <div className="bg-slate-800 rounded-lg shadow-lg flex flex-col flex-grow h-[calc(100vh-200px)]">
      <div className="flex justify-between items-center p-4 border-b border-slate-700">
        <h2 className="text-lg font-semibold text-white">Your Django Project</h2>
        <div className="flex items-center gap-2">
           <button 
             onClick={onClear} 
             disabled={isLoading || fileCount === 0}
             className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-300 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
           >
             <ClearIcon className="h-4 w-4" />
             Clear
           </button>
           <button 
             onClick={onReview} 
             disabled={isLoading || fileCount === 0}
             className="flex items-center gap-2 px-4 py-1.5 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md transition-colors disabled:opacity-50 disabled:cursor-wait"
           >
             <SparklesIcon className="h-4 w-4" />
             {isLoading ? 'Reviewing...' : 'Review Code'}
           </button>
        </div>
      </div>
      <div className="p-4 flex-grow flex items-center justify-center">
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            // @ts-ignore
            webkitdirectory=""
            directory=""
            multiple
        />
        {fileCount > 0 ? (
          <div className="text-center">
            <h3 className="text-3xl font-bold text-green-400">{fileCount}</h3>
            <p className="text-slate-300 mt-1">Python file{fileCount > 1 ? 's' : ''} ready for review.</p>
            <p className="text-xs text-slate-500 mt-2">Click "Review Code" to start the analysis.</p>
            <button
                onClick={handleUploadClick}
                disabled={isLoading}
                className="mt-6 flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-600 hover:bg-slate-700 rounded-md transition-colors disabled:opacity-50"
            >
                <UploadIcon className="h-5 w-5" />
                Select a different folder
            </button>
          </div>
        ) : (
          <div className="text-center">
            <button 
              onClick={handleUploadClick}
              disabled={isLoading}
              className="flex items-center gap-3 px-6 py-3 text-lg font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors disabled:opacity-50"
            >
              <UploadIcon className="h-6 w-6" />
              Upload Project Folder
            </button>
            <p className="mt-4 text-sm text-slate-400">Select your Django project folder to begin.</p>
            <p className="mt-1 text-xs text-slate-500">Only .py files will be analyzed.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeInput;

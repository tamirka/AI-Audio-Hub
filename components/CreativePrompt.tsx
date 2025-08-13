import React, { useState } from 'react';

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center space-x-2">
        <div className="w-3 h-3 rounded-full animate-pulse bg-lime-400"></div>
        <div className="w-3 h-3 rounded-full animate-pulse bg-lime-400" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-3 h-3 rounded-full animate-pulse bg-lime-400" style={{ animationDelay: '0.4s' }}></div>
        <span className="text-gray-400">Generating prompt...</span>
    </div>
);

const CopyIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-5 w-5"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const CheckIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-5 w-5"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);


interface CreativePromptProps {
    prompt: string | null;
    isGenerating: boolean;
}

export const CreativePrompt: React.FC<CreativePromptProps> = ({ prompt, isGenerating }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (prompt) {
            navigator.clipboard.writeText(prompt);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };
    
    return (
        <div className="mt-6 w-full">
            <h3 className="text-lg font-semibold text-gray-300 mb-2">Creative Prompt</h3>
            <div className="relative w-full p-4 bg-[#0A0A0A] border border-gray-700 rounded-lg min-h-[120px] text-gray-300 whitespace-pre-wrap transition-all duration-300">
                {isGenerating ? (
                    <div className="flex items-center justify-center h-full min-h-[94px]">
                        <LoadingSpinner />
                    </div>
                ) : prompt ? (
                    <>
                        <p>{prompt}</p>
                        <button 
                            onClick={handleCopy}
                            className="absolute top-2 right-2 p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-colors"
                            aria-label={copied ? "Copied" : "Copy prompt"}
                        >
                            {copied ? <CheckIcon className="h-5 w-5 text-lime-400" /> : <CopyIcon className="h-5 w-5" />}
                        </button>
                    </>
                ) : (
                    <p className="text-gray-500">A creative prompt based on your transcription will appear here.</p>
                )}
            </div>
        </div>
    );
};
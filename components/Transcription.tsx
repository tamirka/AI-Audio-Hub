import React from 'react';

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center space-x-2">
        <div className="w-3 h-3 rounded-full animate-pulse bg-emerald-400"></div>
        <div className="w-3 h-3 rounded-full animate-pulse bg-emerald-400" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-3 h-3 rounded-full animate-pulse bg-emerald-400" style={{ animationDelay: '0.4s' }}></div>
        <span className="text-gray-400">Transcribing...</span>
    </div>
);

interface TranscriptionProps {
    transcription: string | null;
    isTranscribing: boolean;
}

export const Transcription: React.FC<TranscriptionProps> = ({ transcription, isTranscribing }) => {
    return (
        <div className="mt-6 w-full">
            <h3 className="text-lg font-semibold text-gray-300 mb-2">Transcription</h3>
            <div className="w-full p-4 bg-[#0A0A0A] border border-gray-700 rounded-lg min-h-[120px] text-gray-300 whitespace-pre-wrap transition-all duration-300">
                {isTranscribing ? (
                    <div className="flex items-center justify-center h-full min-h-[94px]">
                        <LoadingSpinner />
                    </div>
                ) : transcription ? (
                    <p>{transcription}</p>
                ) : (
                    <p className="text-gray-500">Your transcribed text will appear here.</p>
                )}
            </div>
        </div>
    );
};
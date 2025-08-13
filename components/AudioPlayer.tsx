import React from 'react';

interface AudioPlayerProps {
    audioUrl: string | null;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ audioUrl }) => {
    if (!audioUrl) return null;

    return (
        <div className="mt-6 w-full">
            <h3 className="text-lg font-semibold text-gray-300 mb-3">Your Recording</h3>
            <audio controls src={audioUrl} className="w-full rounded-lg bg-gray-800">
                Your browser does not support the audio element.
            </audio>
        </div>
    );
};
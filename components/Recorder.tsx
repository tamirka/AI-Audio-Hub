import React from 'react';
import { RecordingState } from '../types';

interface RecorderProps {
    recordingState: RecordingState;
    onStart: () => void;
    onStop: () => void;
}

const MicrophoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
);


export const Recorder: React.FC<RecorderProps> = ({ recordingState, onStart, onStop }) => {
    const isRecording = recordingState === RecordingState.RECORDING;

    return (
        <div className="flex flex-col items-center justify-center space-y-4 py-8">
            <div className="relative w-28 h-28 flex items-center justify-center">
                 {isRecording && <div className="absolute w-full h-full bg-red-500 rounded-full animate-ping opacity-75"></div>}
                <button
                    onClick={isRecording ? onStop : onStart}
                    className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-opacity-50 transform hover:scale-105 ${
                        isRecording 
                        ? 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-400' 
                        : 'bg-emerald-500 hover:bg-emerald-600 text-white focus:ring-emerald-400'
                    }`}
                    aria-label={isRecording ? 'Stop Recording' : 'Start Recording'}
                >
                    {isRecording ? <div className="w-8 h-8 bg-white rounded-md"></div> : <MicrophoneIcon />}
                </button>
            </div>
            <p className="text-lg text-gray-400 font-medium">
                {isRecording ? 'Recording...' : 'Tap to start recording'}
            </p>
        </div>
    );
};
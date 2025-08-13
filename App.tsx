import React, { useState, useCallback } from 'react';
import { useAudioRecorder } from './hooks/useAudioRecorder';
import { transcribeAudio, generateCreativePrompt } from './services/gemini';
import { RecordingState } from './types';
import { Recorder } from './components/Recorder';
import { AudioPlayer } from './components/AudioPlayer';
import { Transcription } from './components/Transcription';
import { CreativePrompt } from './components/CreativePrompt';
import { LandingPage } from './components/LandingPage';
import { Header } from './components/Header';

const App: React.FC = () => {
    const {
        recordingState,
        startRecording,
        stopRecording,
        resetRecording,
        audioBlob,
        audioUrl,
        error: recorderError,
    } = useAudioRecorder();
    
    const [transcription, setTranscription] = useState<string | null>(null);
    const [isTranscribing, setIsTranscribing] = useState<boolean>(false);
    const [transcriptionError, setTranscriptionError] = useState<string | null>(null);
    
    const [creativePrompt, setCreativePrompt] = useState<string | null>(null);
    const [isGeneratingPrompt, setIsGeneratingPrompt] = useState<boolean>(false);
    const [promptGenerationError, setPromptGenerationError] = useState<string | null>(null);

    const [showApp, setShowApp] = useState(false);

    const handleStartApp = () => {
        setShowApp(true);
    };

    const handleTranscribe = useCallback(async () => {
        if (!audioBlob) {
            setTranscriptionError("No audio available to transcribe.");
            return;
        }
        setIsTranscribing(true);
        setTranscriptionError(null);
        setTranscription(null);
        
        try {
            const result = await transcribeAudio(audioBlob);
            if (result.startsWith("Error:")) {
                setTranscriptionError(result);
                setTranscription(null);
            } else {
                setTranscription(result);
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
            setTranscriptionError(`Transcription failed: ${errorMessage}`);
        } finally {
            setIsTranscribing(false);
        }
    }, [audioBlob]);
    
    const handleGeneratePrompt = useCallback(async () => {
        if (!transcription) {
            setPromptGenerationError("No transcription available to generate a prompt from.");
            return;
        }
        setIsGeneratingPrompt(true);
        setPromptGenerationError(null);
        setCreativePrompt(null);
        
        try {
            const result = await generateCreativePrompt(transcription);
             if (result.startsWith("Error:")) {
                setPromptGenerationError(result);
                setCreativePrompt(null);
            } else {
                setCreativePrompt(result);
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
            setPromptGenerationError(`Prompt generation failed: ${errorMessage}`);
        } finally {
            setIsGeneratingPrompt(false);
        }
    }, [transcription]);
    
    const handleResetFlow = () => {
        resetRecording();
        setTranscription(null);
        setTranscriptionError(null);
        setIsTranscribing(false);
        setCreativePrompt(null);
        setPromptGenerationError(null);
        setIsGeneratingPrompt(false);
    };

    const handleGoHome = () => {
        handleResetFlow();
        setShowApp(false);
    };

    if (!showApp) {
        return <LandingPage onStartApp={handleStartApp} />;
    }

    const hasRecording = recordingState === RecordingState.STOPPED && audioUrl;
    const error = recorderError || transcriptionError || promptGenerationError;

    return (
        <div className="min-h-screen flex flex-col transition-opacity duration-500 ease-in-out" style={{opacity: showApp ? 1 : 0}}>
            <Header onGoHome={handleGoHome} isAppView={true} />
            <main className="flex-grow flex items-center justify-center p-4">
                <div className="w-full max-w-2xl mx-auto bg-gray-900/60 backdrop-blur-xl rounded-2xl shadow-2xl shadow-emerald-900/20 p-6 sm:p-8 border border-gray-800">
                    <header className="text-center mb-8">
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-100">
                            Audio Recorder
                        </h1>
                        <p className="text-gray-400 mt-2">Record, playback, and create with the power of Gemini.</p>
                    </header>
                    
                    <div className="flex flex-col items-center">
                        {error && (
                            <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative w-full mb-6" role="alert">
                                <strong className="font-bold">Error: </strong>
                                <span className="block sm:inline">{error}</span>
                            </div>
                        )}
                        
                        {!hasRecording ? (
                            <Recorder 
                                recordingState={recordingState}
                                onStart={startRecording}
                                onStop={stopRecording}
                            />
                        ) : (
                            <div className="w-full flex flex-col items-center">
                                <AudioPlayer audioUrl={audioUrl} />
                                
                                <div className="flex flex-wrap justify-center gap-4 mt-8">
                                    {!transcription && !isTranscribing && (
                                        <button
                                            onClick={handleTranscribe}
                                            className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center shadow-lg shadow-emerald-500/20 transform hover:scale-105"
                                        >
                                            ✨ Transcribe Audio
                                        </button>
                                    )}
                                    <button
                                        onClick={handleResetFlow}
                                        disabled={isTranscribing || isGeneratingPrompt}
                                        className="px-6 py-3 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50"
                                    >
                                        Record Again
                                    </button>
                                </div>
                                
                                {(isTranscribing || transcription) && (
                                    <Transcription transcription={transcription} isTranscribing={isTranscribing} />
                                )}

                                {transcription && !isTranscribing && (
                                    <div className="w-full flex flex-col items-center mt-8 pt-8 border-t border-gray-700">
                                        <button
                                            onClick={handleGeneratePrompt}
                                            disabled={isGeneratingPrompt}
                                            className="px-6 py-3 bg-lime-600 text-white font-semibold rounded-lg hover:bg-lime-700 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center shadow-lg shadow-lime-500/20 transform hover:scale-105"
                                        >
                                            {isGeneratingPrompt ? 'Generating...' : '🔮 Generate Creative Prompt'}
                                        </button>
                                    </div>
                                )}

                                {(isGeneratingPrompt || creativePrompt) && (
                                    <CreativePrompt 
                                        prompt={creativePrompt} 
                                        isGenerating={isGeneratingPrompt} 
                                    />
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </main>
             <footer className="text-center py-4 text-gray-500 text-sm">
                <p>Powered by Google Gemini</p>
            </footer>
        </div>
    );
};

export default App;


import { useState, useRef, useCallback } from 'react';
import { RecordingState } from '../types';

export const useAudioRecorder = () => {
    const [recordingState, setRecordingState] = useState<RecordingState>(RecordingState.IDLE);
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);

    const cleanup = useCallback(() => {
        if (audioUrl) {
            URL.revokeObjectURL(audioUrl);
        }
        setAudioBlob(null);
        setAudioUrl(null);
        audioChunksRef.current = [];
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
            mediaRecorderRef.current = null;
        }
    }, [audioUrl]);

    const startRecording = useCallback(async () => {
        cleanup();
        setError(null);

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            setError("Audio recording is not supported by your browser.");
            return;
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            setRecordingState(RecordingState.RECORDING);
            mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'audio/webm' });
            
            mediaRecorderRef.current.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                const url = URL.createObjectURL(blob);
                setAudioBlob(blob);
                setAudioUrl(url);
                setRecordingState(RecordingState.STOPPED);
                audioChunksRef.current = [];
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorderRef.current.start();
        } catch (err) {
            console.error("Error starting recording:", err);
            if(err instanceof Error && err.name === 'NotAllowedError') {
                 setError("Microphone access was denied. Please allow microphone access in your browser settings.");
            } else {
                 setError("Failed to start recording. Please ensure you have a microphone connected.");
            }
            setRecordingState(RecordingState.IDLE);
        }
    }, [cleanup]);

    const stopRecording = useCallback(() => {
        if (mediaRecorderRef.current && recordingState === RecordingState.RECORDING) {
            mediaRecorderRef.current.stop();
        }
    }, [recordingState]);
    
    const resetRecording = useCallback(() => {
        cleanup();
        setRecordingState(RecordingState.IDLE);
        setError(null);
    }, [cleanup]);

    return { recordingState, startRecording, stopRecording, resetRecording, audioBlob, audioUrl, error };
};

"use client";

import { createContext, useState, useRef, useEffect } from "react";
import tracksList from "../assets/tracksList";

const defaultTrack = tracksList[0];

export const AudioContext = createContext({});

export const AudioProvider = ({ children }) => {
const [currentTrack, setCurrentTrack] = useState(defaultTrack);
const [isPlaying, setIsPlaying] = useState(false);
const [isLoading, setIsLoading] = useState(false);
const audioRef = useRef(null);

useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.preload = "none";
    
    const handleEnded = () => {
     setIsPlaying(false);
     setIsLoading(false);
    };

    const handleCanPlay = () => {
     setIsLoading(false);
    };

    const handleLoadStart = () => {
     setIsLoading(true);
    };

    audioRef.current.addEventListener('ended', handleEnded);
    audioRef.current.addEventListener('canplay', handleCanPlay);
    audioRef.current.addEventListener('loadstart', handleLoadStart);

    return () => {
     if (audioRef.current) {
        audioRef.current.removeEventListener('ended', handleEnded);
        audioRef.current.removeEventListener('canplay', handleCanPlay);
        audioRef.current.removeEventListener('loadstart', handleLoadStart);
        audioRef.current.pause();
     }
    };
}, []);

const handleToggleAudio = async (track) => {
    if (!audioRef.current) return;

    if (currentTrack.id !== track.id) {
     audioRef.current.pause();
     setIsLoading(true);
    
     setCurrentTrack(track);
    
     try {
        audioRef.current.src = track.src;
        audioRef.current.currentTime = 0;
        
        await audioRef.current.play();
        setIsPlaying(true);
     } catch (error) {
        console.error("Play failed:", error);
        setIsPlaying(false);
        setIsLoading(false);
     }
     return;
    }

    if (isPlaying) {
     audioRef.current.pause();
     setIsPlaying(false);
    } else {
     try {
        await audioRef.current.play();
        setIsPlaying(true);
     } catch (error) {
        console.error("Play failed:", error);
        setIsPlaying(false);
     }
    }
};

const value = {
    currentTrack,
    isPlaying,
    isLoading,
    handleToggleAudio
};

return (
    <AudioContext.Provider value={value}>
     {children}
    </AudioContext.Provider>
);
};
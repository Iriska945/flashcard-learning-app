"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";

interface AudioOptions {
  volume?: number;
  loop?: boolean;
}

interface AudioContextType {
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (src: string, options?: AudioOptions) => void;
}

const AudioContext = createContext<AudioContextType | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  useEffect(() => {
    const savedSound = localStorage.getItem("soundEnabled");
    if (savedSound !== null) setSoundEnabled(savedSound === "true");
  }, []);

  useEffect(() => {
    localStorage.setItem("soundEnabled", String(soundEnabled));
  }, [soundEnabled]);

  const playSound = useCallback(
    (src: string, options?: AudioOptions) => {
      if (!soundEnabled) return;
      try {
        const audio = new Audio(src);
        audio.volume = options?.volume ?? 1.0;
        audio.loop = options?.loop ?? false;
        audio.play().catch(e => console.error("Failed to play sound", e));
      } catch (e) {
        console.error("Audio error", e);
      }
    },
    [soundEnabled]
  );

  const toggleSound = useCallback(() => setSoundEnabled(prev => !prev), []);

  return (
    <AudioContext.Provider
      value={{
        soundEnabled,
        toggleSound,
        playSound,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
}

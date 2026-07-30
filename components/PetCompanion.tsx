"use client";

import { useAuth } from "./AuthProvider";

import { useEffect, useState, useRef, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations, Environment, ContactShadows, Center } from "@react-three/drei";
import * as THREE from "three";

export const speakPet = (text: string) => {
  if (typeof window !== "undefined") {
    const event = new CustomEvent("pet-speak", { detail: text });
    window.dispatchEvent(event);
  }
};

function DynamicPetModel({ isSpeaking, modelUrl }: { isSpeaking: boolean, modelUrl: string }) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(modelUrl);
  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    if (!names || names.length === 0) return;
    
    // Choose animations based on state. 
    // Try to find a talking/waving animation, fallback to first animation
    const talkAnim = actions["Wave"] || actions["Yes"] || actions["Talk"] || actions[names[1]];
    const idleAnim = actions["Idle"] || actions[names[0]];

    const currentAction = isSpeaking ? talkAnim : idleAnim;

    if (currentAction) {
      currentAction.reset().fadeIn(0.5).play();
    }

    return () => {
      if (currentAction) {
        currentAction.fadeOut(0.5);
      }
    };
  }, [isSpeaking, actions, names]);

  // Programmatic animations (works even if the model has no built-in skeleton animations)
  useFrame((state) => {
    if (!group.current) return;
    
    const time = state.clock.getElapsedTime();
    
    if (isSpeaking) {
      // Bouncing / talking effect
      group.current.position.y = -1.5 + Math.sin(time * 15) * 0.1;
      group.current.rotation.y = Math.sin(time * 5) * 0.1;
      group.current.rotation.z = Math.sin(time * 10) * 0.05;
    } else {
      // Gentle breathing / floating effect
      group.current.position.y = -1.5 + Math.sin(time * 2) * 0.05;
      group.current.rotation.y = 0;
      group.current.rotation.z = 0;
    }
  });

  return (
    <group ref={group} dispose={null} position={[0, -1.5, 0]}>
      <Center scale={1.2}>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

// Preload common models
useGLTF.preload("/models/RobotExpressive.glb");
useGLTF.preload("/models/farmer.glb");
useGLTF.preload("/models/ivory_elegance.glb");
useGLTF.preload("/models/cute_humanoid.glb");

export default function PetCompanion() {
  const { profile } = useAuth();
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const handleSpeak = (e: any) => {
      const text = e.detail;
      if (!text || !window.speechSynthesis) return;

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ru-RU";
      utterance.pitch = 1.2;
      utterance.rate = 1.1;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    };

    window.addEventListener("pet-speak", handleSpeak);
    return () => {
      window.removeEventListener("pet-speak", handleSpeak);
      if (typeof window !== "undefined") {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!profile || !profile.currentPet) {
    return null;
  }

  // Prevent crashing if the user has a legacy .png pet equipped
  if (!profile.currentPet.endsWith('.glb')) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="fixed bottom-6 right-6 z-50 w-40 h-40 lg:w-48 lg:h-48 cursor-pointer"
        onClick={() => {
          speakPet("Привет! Я твой настоящий 3D помощник! Посмотри, как я умею двигаться!");
        }}
      >
        <Canvas camera={{ position: [0, 1, 5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[-5, 5, 5]} intensity={1} castShadow />
          <Environment preset="city" />
          
          <Suspense fallback={null}>
            <DynamicPetModel isSpeaking={isSpeaking} modelUrl={profile.currentPet} />
          </Suspense>

          <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={5} blur={2} far={4} />
        </Canvas>
      </motion.div>
    </AnimatePresence>
  );
}

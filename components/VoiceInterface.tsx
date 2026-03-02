"use client";

import { useShopStore } from "../store/useShopStore";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function VoiceInterface() {
  const {
    isListening,
    setIsListening,
    aiMessage,
    setAiMessage,
    setIsLoading,
    setProducts,
    addToCart,
  } = useShopStore();
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        window.SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recog = new SpeechRecognition();
        recog.lang = "ko-KR";
        recog.continuous = false;
        recog.interimResults = false;

        recog.onresult = async (event: any) => {
          const text = event.results[0][0].transcript;
          setIsListening(false);
          await handleChatSubmit(text);
        };

        recog.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
          setAiMessage("음성 인식에 실패했어요. 다시 말씀해 주시겠어요?");
        };

        recog.onend = () => {
          setIsListening(false);
        };

        setRecognition(recog);
      } else {
        console.warn("SpeechRecognition is not supported in this browser.");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel(); // Stop anything currently playing

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ko-KR";

      const voices = window.speechSynthesis.getVoices();
      // Try to pick a female/friendly voice
      let krVoice = voices.find(
        (v) =>
          v.lang === "ko-KR" &&
          (v.name.includes("Female") || v.name.includes("Google")),
      );
      if (!krVoice) {
        krVoice = voices.find((v) => v.lang.includes("ko"));
      }

      if (krVoice) utterance.voice = krVoice;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleChatSubmit = async (text: string) => {
    setAiMessage(`"${text}"`);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: [] }),
      });

      const data = await res.json();

      if (data.aiResponse) {
        setAiMessage(data.aiResponse);
        speak(data.aiResponse);
      }

      // Handle specific actions returned from the AI
      if (data.action === "SEARCH" && data.payload) {
        setProducts(data.payload);
      } else if (data.action === "ADD_TO_CART" && data.payload) {
        addToCart(data.payload);
      }
    } catch (e) {
      console.error(e);
      setAiMessage("앗, 서버와 통신하는 중에 문제가 발생했어요.");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
    } else {
      if (recognition) {
        try {
          recognition.start();
          setIsListening(true);
          setAiMessage("말씀해 주세요. 듣고 있어요...");
        } catch (e) {
          console.error(e);
        }
      } else {
        setAiMessage("현재 브라우저에서는 음성 인식을 지원하지 않아요.");
      }
    }
  };

  return (
    <div
      className="fixed left-1/2 -translate-x-1/2 flex flex-col items-center z-50 pointer-events-auto shrink-0"
      style={{ bottom: '2rem' }}
    >
      {/* AI Message Bubble */}
      <AnimatePresence mode="wait">
        {aiMessage && (
          <motion.div
            key="ai-message"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: 5,
              scale: 0.95,
              transition: { duration: 0.15 },
            }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="bg-white/95 backdrop-blur-xl shadow-lg rounded-2xl px-4 py-3 mb-4 max-w-[320px] border border-neutral-200/60"
          >
            <p className="text-neutral-800 font-medium text-sm leading-relaxed text-center">
              {aiMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Microphone Button */}
      <div className="relative w-16 h-16 flex items-center justify-center">
        {/* Ripple/Wave Effect when listening */}
        <AnimatePresence>
          {isListening && (
            <>
              <motion.div
                className="absolute w-16 h-16 rounded-full bg-blue-500/20 pointer-events-none"
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
              <motion.div
                className="absolute w-16 h-16 rounded-full bg-blue-400/20 pointer-events-none"
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: 0.4,
                }}
              />
            </>
          )}
        </AnimatePresence>

        {/* The Button Itself */}
        <motion.button
          onClick={toggleListening}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`
            relative z-10 w-16 h-16 rounded-full flex items-center justify-center
            shadow-lg transition-all duration-200 text-white
            ${
              isListening
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-neutral-900 hover:bg-neutral-800"
            }
          `}
          aria-label={isListening ? "Stop listening" : "Start listening"}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isListening ? (
              // Stop Icon when listening
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
              />
            ) : (
              // Microphone Icon when idle
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
              />
            )}
          </svg>
        </motion.button>
      </div>
    </div>
  );
}

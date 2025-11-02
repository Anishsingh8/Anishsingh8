"use client";

import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState(0);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noButtonSize, setNoButtonSize] = useState(1);
  const [yesButtonSize, setYesButtonSize] = useState(1);

  const handleNoHover = () => {
    // Move the "No" button to a random position
    const randomX = Math.random() * 60 - 30;
    const randomY = Math.random() * 60 - 30;
    setNoButtonPosition({ x: randomX, y: randomY });
    
    // Shrink the "No" button
    setNoButtonSize(prev => Math.max(0.3, prev - 0.1));
    
    // Grow the "Yes" button
    setYesButtonSize(prev => Math.min(2, prev + 0.15));
  };

  const handleYes = () => {
    setStep(1);
  };

  const hearts = Array.from({ length: 20 }, (_, i) => i);

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Floating hearts background */}
      {hearts.map((i) => (
        <div
          key={i}
          className="absolute text-pink-400 opacity-20 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 30 + 20}px`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${Math.random() * 2 + 3}s`,
          }}
        >
          ❤️
        </div>
      ))}

      {step === 0 && (
        <div className="relative z-10 max-w-2xl w-full bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 animate-fade-in">
          <div className="text-center space-y-8">
            {/* Main question */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-pulse-slow">
                Hey You! 💕
              </h1>
              <p className="text-2xl md:text-3xl text-gray-700 font-semibold">
                I have something important to ask...
              </p>
              <p className="text-xl md:text-2xl text-gray-600 mt-6">
                Will you be my girlfriend? 🌹
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-6 justify-center items-center pt-8 min-h-[100px]">
              <button
                onClick={handleYes}
                style={{
                  transform: `scale(${yesButtonSize})`,
                  transition: 'transform 0.3s ease',
                }}
                className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-4 px-12 rounded-full text-xl shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300"
              >
                Yes! 💖
              </button>
              
              <button
                onMouseEnter={handleNoHover}
                onTouchStart={handleNoHover}
                style={{
                  transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px) scale(${noButtonSize})`,
                  transition: 'transform 0.3s ease',
                }}
                className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-4 px-12 rounded-full text-xl shadow-lg"
              >
                No
              </button>
            </div>

            <p className="text-sm text-gray-500 italic mt-6">
              (Hint: The "No" button is a bit shy... 😊)
            </p>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="relative z-10 max-w-3xl w-full bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 animate-fade-in">
          <div className="text-center space-y-8">
            <div className="text-8xl animate-bounce">
              🎉
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
              Yay! 💕
            </h1>
            <p className="text-2xl md:text-3xl text-gray-700 font-semibold">
              You just made me the happiest person alive! 
            </p>
            <p className="text-xl text-gray-600 leading-relaxed max-w-xl mx-auto">
              I promise to make you smile every day, to be there for you through everything, 
              and to cherish every moment we spend together. 
            </p>
            <div className="flex justify-center gap-4 text-6xl pt-6">
              <span className="animate-float">❤️</span>
              <span className="animate-float" style={{ animationDelay: '0.5s' }}>💕</span>
              <span className="animate-float" style={{ animationDelay: '1s' }}>💖</span>
              <span className="animate-float" style={{ animationDelay: '1.5s' }}>💗</span>
            </div>
            <p className="text-lg text-gray-500 italic pt-6">
              This is just the beginning of our beautiful story together... 🌟
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

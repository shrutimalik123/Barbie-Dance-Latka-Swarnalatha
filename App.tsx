import React, { useState, useRef, useEffect, useCallback } from 'react';

// Define the main App component
const App: React.FC = () => {
  // State to control whether the Barbie is dancing
  const [isDancing, setIsDancing] = useState<boolean>(false);
  // Ref for the audio element to control playback
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Placeholder for Barbie image. For a real app, replace this with an image or GIF
  // of a Barbie character wearing a traditional Indian lehnga.
  const barbieImageUrl = 'https://picsum.photos/300/600?random=1';
  // Placeholder for royalty-free audio to represent "Latka Swarnalatha".
  // Replace this with your actual audio file.
  const audioFileUrl = 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3'; // Royalty-free placeholder

  // Callback to handle the "Shruti Start" button click
  const handleStart = useCallback(() => {
    setIsDancing(true);
    // Play audio if the ref exists and it's not already playing
    if (audioRef.current) {
      audioRef.current.play().catch(error => {
        console.error("Error playing audio:", error);
        // Handle autoplay policy issues, e.g., show a message to the user
      });
    }
  }, []);

  // Callback to handle the "Shruti Stop" button click
  const handleStop = useCallback(() => {
    setIsDancing(false);
    // Pause audio if the ref exists
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0; // Reset audio to beginning
    }
  }, []);

  // useEffect hook to handle audio playback when component mounts/unmounts
  useEffect(() => {
    // This effect runs only once on mount to ensure the audio element is ready.
    // The actual play/pause logic is in handleStart/handleStop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array means this effect runs only once

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white bg-opacity-90 rounded-xl shadow-2xl max-w-lg mx-auto transform transition-all duration-500 scale-100 hover:scale-105">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bollywood-title text-bollywood-pink mb-8 drop-shadow-lg text-center leading-tight">
        Bollywood Barbie Dance
      </h1>

      {/* Barbie character display */}
      <div className="relative w-64 h-96 sm:w-72 sm:h-108 md:w-80 md:h-120 overflow-hidden rounded-lg shadow-xl mb-8 border-4 border-bollywood-gold transition-all duration-500">
        <img
          src={barbieImageUrl}
          alt="Barbie in traditional Indian Lehnga"
          className={`w-full h-full object-cover ${isDancing ? 'animate-bollywoodDance' : ''}`}
        />
        {/* The CSS animation 'animate-bollywoodDance' is now applied directly to the image for movement.
            Replace 'barbieImageUrl' with an actual image or GIF of Barbie in a lehnga for the full effect. */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-30"></div>
      </div>

      {/* Control Buttons */}
      <div className="flex space-x-4 mb-8">
        <button
          onClick={handleStart}
          className="px-6 py-3 bg-bollywood-pink text-bollywood-gold font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-lg md:text-xl border-2 border-bollywood-gold outline-none focus:ring-4 focus:ring-bollywood-pink focus:ring-opacity-50"
        >
          Shruti Start
        </button>
        <button
          onClick={handleStop}
          className="px-6 py-3 bg-bollywood-gold text-bollywood-pink font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-lg md:text-xl border-2 border-bollywood-pink outline-none focus:ring-4 focus:ring-bollywood-gold focus:ring-opacity-50"
        >
          Shruti Stop
        </button>
      </div>

      {/* Hidden Audio Player */}
      <audio ref={audioRef} src={audioFileUrl} loop preload="auto" className="hidden" aria-label="Latka Swarnalatha song playback" />

      <p className="text-gray-600 text-sm italic text-center">
        (Note: Barbie image and "Latka Swarnalatha" audio are royalty-free placeholders. Please replace them with your desired assets.)
      </p>
    </div>
  );
};

export default App;
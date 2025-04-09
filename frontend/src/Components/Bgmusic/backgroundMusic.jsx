import React, { useEffect, useRef, useState } from 'react';
import  audioPath from './assets/BgMusic.mp3'


const BackgroundMusic = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      // Configure audio
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
      
      // Function to play audio
      const playAudio = () => {
        audioRef.current.play()
          .then(() => {
            console.log("Music playing successfully");
            setIsPlaying(true);
          })
          .catch(err => {
            console.error("Failed to play music:", err);
          });
      };
      
      // Try to play on user interaction (browser policy requires user interaction)
      const handleUserInteraction = () => {
        playAudio();
        // Remove listeners after attempting to play
        ['click', 'touchstart', 'keydown'].forEach(event => {
          document.removeEventListener(event, handleUserInteraction);
        });
      };
      
      // Add event listeners for user interaction
      ['click', 'touchstart', 'keydown'].forEach(event => {
        document.addEventListener(event, handleUserInteraction);
      });
      
      // Cleanup
      return () => {
        ['click', 'touchstart', 'keydown'].forEach(event => {
          document.removeEventListener(event, handleUserInteraction);
        });
      };
    }
  }, []);

  // Check the correct path for your audio file
  // Try these different paths based on your project structure
//   const audioPath = process.env.PUBLIC_URL + './assets/BgMusic.mp3';
  
  return (
    <>
      <audio 
        ref={audioRef}
        src={audioPath}
        preload="auto"
        style={{ display: 'none' }} 
      />
      {/* Optional: Add a small indicator in a corner to show music status */}
      {/* <div style={{ 
        position: 'fixed', 
        bottom: '10px', 
        left: '10px', 
        zIndex: 9999,
        opacity: 0.7,
        fontSize: '10px',
        background: 'rgba(0,0,0,0.1)',
        padding: '2px 5px',
        borderRadius: '3px',
        pointerEvents: 'none'
      }}>
        {isPlaying ? '🎵 Music On' : '🔇 Waiting for interaction'}
      </div> */}
    </>
  );
};

export default BackgroundMusic;
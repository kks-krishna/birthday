import React from 'react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

import Header from './components/Header';
import Message from './components/Message';
import PhotoGallery from './components/PhotoGallery';
import './App.css';

function App() {
  const { width, height } = useWindowSize(); // Gets window dimensions for confetti

  // !! IMPORTANT: Change this to your friend's name !!
  const friendName = "Prashant Bhaiya";

  return (
    <>
      <Confetti
        width={width}
        height={height}
        numberOfPieces={200}
        recycle={false} // Confetti will fall once and disappear
        className="confetti"
      />
      <div className="App">
        <Header friendName={friendName} />
        <Message />
        <PhotoGallery />
      </div>
    </>
  );
}

export default App;
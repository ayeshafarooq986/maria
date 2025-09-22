import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to SoundCloud</h1>
      <p className="mb-6">
        Explore trending tracks, discover new artists, and share your sound with the world.
      </p>

      {/* 1 Pic */}
      <img
        src="/pic.jpeg"
        alt="SoundCloud Home"
        className="mx-auto w-40 h-40 rounded-lg shadow-md object-cover"
      />
    </div>
  );
};

export default HomePage;

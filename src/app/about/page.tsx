import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About SoundCloud</h1>
      <p className="mb-6">
        SoundCloud is the world’s leading music discovery and streaming platform,
        empowering artists and connecting listeners globally.
      </p>

      {/* 3 Pics */}
      <div className="flex justify-center gap-6">
        <img
          src="/image.jpeg"
          alt="Music Pic 1"
          className="w-32 h-32 rounded-lg shadow-md object-cover"
        />
        <img
          src="/imag.jpeg"
          alt="Music Pic 2"
          className="w-32 h-32 rounded-lg shadow-md object-cover"
        />
        <img
          src="/img.jpeg"
          alt="Music Pic 3"
          className="w-32 h-32 rounded-lg shadow-md object-cover"
        />
      </div>
    </div>
  );
};

export default AboutPage;

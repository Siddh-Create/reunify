
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-5xl md:text-6xl font-extrabold">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-600">
          Reunify
        </span>
      </h1>
      <p className="mt-3 text-lg text-slate-400 max-w-2xl mx-auto">
        Upload photos of two people, and our AI will create a new image of them sharing a warm hug.
      </p>
    </header>
  );
};

export default Header;

import React from 'react';

const Header: React.FC = () => {
  return (
    <header>
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-100 font-lora">
        Editorial Architect 🪶
      </h1>
      <p className="mt-2 text-slate-400">
        AI-powered analysis to enhance textual consistency, structure, and resonance.
      </p>
    </header>
  );
};

export default Header;

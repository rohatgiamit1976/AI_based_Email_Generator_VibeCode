
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            AI Email Generator
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
            Create beautiful, compatible emails with the power of AI.
            </p>
        </div>
        <div className="text-3xl">📧</div>
      </div>
    </header>
  );
};

export default Header;

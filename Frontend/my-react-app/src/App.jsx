import React, { useState } from 'react';

function App() {
  const [status, setStatus] = useState("Ready to Build");

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-4 tracking-tighter uppercase">
        FSD Tutorial Workspace
      </h1>
      <div className="p-6 bg-slate-800 border-l-4 border-blue-500 rounded-lg">
        <p className="text-lg italic">"Current Status: {status}"</p>
        <button 
          onClick={() => setStatus("Deployment in Progress...")}
          className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 transition-all font-semibold uppercase text-sm"
        >
          Update Project Status
        </button>
      </div>
    </div>
  );
}

export default App;
"use client";
import React, { useState, useEffect } from 'react';

const JumpSearchSim = () => {
  // Data Master
  const sortedData = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160];
  const unsortedData = [80, 10, 150, 30, 110, 60, 160, 20, 100, 40, 130, 70, 140, 50, 120, 90];

  const [mode, setMode] = useState("sorted"); // 'sorted' atau 'unsorted'
  const [data, setData] = useState(sortedData);
  const [target, setTarget] = useState("");
  const [activeIndices, setActiveIndices] = useState([]);
  const [jumpIndices, setJumpIndices] = useState([]);
  const [linearIndices, setLinearIndices] = useState([]);
  const [foundIndex, setFoundIndex] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [status, setStatus] = useState("Pilih mode dan masukkan angka");
  const [logs, setLogs] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const addLog = (msg) => setLogs(prev => [msg, ...prev]);
  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  // Ganti Mode Data
  const handleModeChange = (newMode) => {
    setMode(newMode);
    setData(newMode === "sorted" ? sortedData : unsortedData);
    reset();
  };

  const reset = () => {
    setActiveIndices([]);
    setJumpIndices([]);
    setLinearIndices([]);
    setFoundIndex(null);
    setNotFound(false);
    setLogs([]);
    setStatus(mode === "sorted" ? "Mode: Angka Urut" : "Mode: Angka Acak (Eksperimen Gagal)");
  };

  const startSearch = async () => {
    if (!target || isRunning) return;
    setIsRunning(true);
    reset();
    
    const x = parseInt(target);
    const n = data.length;
    const step = Math.floor(Math.sqrt(n));
    let prev = 0;
    let currStep = step;

    setStatus(`Mencari ${x}...`);

    // --- FASE LOMPAT ---
    while (data[Math.min(currStep, n) - 1] < x) {
      const idx = Math.min(currStep, n) - 1;
      setJumpIndices(prev => [...prev, idx]);
      addLog(`Lompat: Cek Indeks ${idx} (Nilai ${data[idx]}) < ${x}`);
      
      await sleep(800);
      prev = currStep;
      currStep += step;
      if (prev >= n) break;
    }

    // --- FASE LINIER ---
    addLog(`Mulai cek linier dari indeks ${prev}.`);
    for (let i = prev; i < Math.min(currStep, n); i++) {
      setActiveIndices([i]);
      addLog(`Cek: Indeks ${i} (Nilai ${data[i]})`);
      await sleep(600);

      if (data[i] === x) {
        setFoundIndex(i);
        setStatus(`✨ Ketemu! ${x} ada di indeks ${i}.`);
        setIsRunning(false);
        return;
      }
      setLinearIndices(prev => [...prev, i]);
    }

    setNotFound(true);
    setStatus(`Gagal: ${x} tidak ditemukan.`);
    addLog(mode === "unsorted" ? "Analisis: Jump Search gagal karena data tidak urut!" : "Data memang tidak ada.");
    setIsRunning(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg border border-slate-200">
      {/* Menu / Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-lg mb-8">
        <button 
          onClick={() => handleModeChange("sorted")}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${mode === 'sorted' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Menu 1: Angka Urut
        </button>
        <button 
          onClick={() => handleModeChange("unsorted")}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${mode === 'unsorted' ? 'bg-white shadow text-red-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Menu 2: Angka Acak
        </button>
      </div>

      {mode === "unsorted" && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
          <strong>Peringatan:</strong> Jump Search memerlukan data terurut. Di mode ini, algoritma kemungkinan besar akan melewatkan angka yang dicari.
        </div>
      )}
      
      {/* Visual Array */}
      <div className="flex flex-wrap gap-2 justify-center my-8">
        {data.map((val, i) => {
          let bgColor = "bg-white border-slate-300";
          if (foundIndex === i) bgColor = "bg-green-500 border-green-600 text-white scale-110 shadow-lg";
          else if (activeIndices.includes(i)) bgColor = "bg-blue-400 border-blue-600 text-white scale-105";
          else if (jumpIndices.includes(i)) bgColor = "bg-yellow-400 border-yellow-500 text-white";
          else if (linearIndices.includes(i)) bgColor = "bg-orange-400 border-orange-500 text-white";
          else if (notFound) bgColor = "bg-red-100 border-red-300 text-red-800";

          return (
            <div key={i} className={`w-12 h-12 flex items-center justify-center border-2 rounded-lg font-mono font-bold transition-all duration-300 ${bgColor}`}>
              {val}
            </div>
          );
        })}
      </div>

      {/* Kontrol */}
      <div className="flex gap-4 justify-center mb-6 flex-wrap">
        <input 
          type="number" 
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="Cari angka..."
          className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-40 text-black"
        />
        <button 
          onClick={startSearch}
          disabled={isRunning}
          className={`${mode === 'sorted' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-600 hover:bg-red-700'} text-white px-6 py-2 rounded-md disabled:opacity-50 transition-colors`}
        >
          {isRunning ? "Mencari..." : "Mulai Simulasi"}
        </button>
        <button onClick={reset} className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-2 rounded-md transition-colors">Reset</button>
      </div>

      {/* Status & Log */}
      <div className="bg-slate-900 rounded-lg p-4 text-left">
        <p className="text-blue-400 font-bold mb-2 uppercase text-xs tracking-widest">Live Log Analysis</p>
        <p className="text-white mb-4 h-6">{status}</p>
        <div className="h-32 overflow-y-auto font-mono text-sm text-slate-400 space-y-1 border-t border-slate-800 pt-2">
          {logs.map((log, i) => <div key={i}>{`> ${log}`}</div>)}
        </div>
      </div>
    </div>
  );
};

export default JumpSearchSim;
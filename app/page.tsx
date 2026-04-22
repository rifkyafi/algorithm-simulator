import JumpSearchSim from '@/components/JumpSearchSim';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900">Algoritma & Struktur Data</h1>
        <p className="text-slate-600 mt-2">Belajar Worst Case Jump Search dengan visualisasi interaktif dari Kelompok 7</p>
      </div>
      
      <JumpSearchSim />
      
      <div className="max-w-2xl mx-auto mt-12 text-slate-600 text-sm italic">
        *Tips: Coba angka 160 untuk melihat langkah maksimal (Worst Case).
      </div>
    </main>
  );
}
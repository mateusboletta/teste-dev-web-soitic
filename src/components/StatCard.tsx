import { Filter } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: number;
  borderColor: string;
  textColor: string;
  isDarkMode: boolean;
  onClick: () => void;
  isActive: boolean;
  isFiltering: boolean;
}

export function StatCard({ label, value, borderColor, textColor, isDarkMode, onClick, isActive, isFiltering }: StatCardProps) {
  
  // Efeito de destaque: Se ativo, cresce e ganha brilho. Se outro está ativo, ele apaga.
  const statusClasses = isActive 
    ? "scale-105 shadow-2xl z-10 brightness-110 opacity-100 ring-2 ring-indigo-500/10" 
    : isFiltering 
      ? "scale-95 opacity-40 grayscale-[20%]" 
      : "scale-100 shadow-md opacity-100 hover:scale-[1.02]";

  return (
    <div 
      onClick={onClick}
      className={`relative p-6 rounded-3xl border-b-8 ${borderColor} transition-all duration-300 cursor-pointer overflow-hidden ${
        isDarkMode ? 'bg-slate-900' : 'bg-white'
      } ${statusClasses}`}
    >
      {/* Ícone de filtro que acende quando ativo */}
      <div className={`absolute top-5 right-5 transition-all duration-300 ${isActive ? 'opacity-100 scale-125' : 'opacity-20'}`}>
        <Filter size={16} className={isActive ? 'text-indigo-500' : 'text-slate-400'} />
      </div>

      <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest block mb-1">
        {label}
      </span>
      
      <p className={`text-5xl font-black mt-2 transition-all ${textColor}`}>
        {value}
      </p>
    </div>
  );
}
import { AlertCircle, X } from 'lucide-react';

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  patientName: string;
  isDarkMode: boolean;
}

export function DeleteModal({ isOpen, onClose, onConfirm, patientName, isDarkMode }: DeleteModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* BACKDROP */}
      <div 
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-300" 
        onClick={onClose} 
      />

      {/* MODAL BOX */}
      <div className={`relative w-full max-w-md p-8 rounded-[32px] border shadow-2xl animate-in zoom-in-95 duration-300 ${
        isDarkMode ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-slate-100 text-slate-900'
      }`}>
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-rose-500 transition-colors">
          <X size={20} />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="mb-6 p-4 rounded-3xl bg-rose-500/10 text-rose-500">
            <AlertCircle size={40} strokeWidth={2.5} />
          </div>

          <h3 className="text-2xl font-black tracking-tight mb-2">Excluir Agendamento?</h3>
          <p className="text-slate-400 font-medium leading-relaxed mb-8">
            Você está prestes a remover o agendamento de <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{patientName}</span>. Esta ação não poderá ser desfeita.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button 
              onClick={onClose}
              className={`flex-1 py-4 rounded-2xl font-bold transition-all active:scale-95 ${
                isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              Cancelar
            </button>
            <button 
              onClick={onConfirm}
              className="flex-1 py-4 rounded-2xl font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-600/20 transition-all active:scale-95"
            >
              Excluir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
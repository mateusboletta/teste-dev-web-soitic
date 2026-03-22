import { X, Calendar, User, ClipboardList, Info, ChevronDown } from 'lucide-react';
import type { Appointment } from '../types/appointment';

interface AppointmentModalProps {
  isOpen: boolean;
  isEditing: boolean;
  onClose: () => void;
  onSave: (data: Omit<Appointment, 'id'>) => void;
  formData: Omit<Appointment, 'id'>;
  setFormData: (data: Omit<Appointment, 'id'>) => void;
  isDarkMode: boolean;
}

export function AppointmentModal({ isOpen, isEditing, onClose, onSave, formData, setFormData, isDarkMode }: AppointmentModalProps) {
  if (!isOpen) return null;

  const optionClasses = isDarkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />
      
      <div className={`relative w-full max-w-lg rounded-[32px] border shadow-2xl animate-in zoom-in-95 duration-300 overflow-hidden ${
        isDarkMode ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-slate-100 text-slate-900'
      }`}>
        {/* HEADER */}
        <div className={`p-8 border-b ${isDarkMode ? 'border-white/5' : 'border-slate-50'}`}>
          <button onClick={onClose} className="absolute top-8 right-8 text-slate-400 hover:text-rose-500 transition-all"><X size={20} /></button>
          <h2 className="text-3xl font-black tracking-tighter">{isEditing ? 'Editar Registro' : 'Novo Agendamento'}</h2>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="p-8 space-y-6">
          {/* NOME */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500 flex items-center gap-2"><User size={12}/> Nome do Paciente</label>
            <input 
              required 
              className={`w-full h-14 px-5 rounded-2xl border outline-none transition-all font-medium ${
                isDarkMode ? 'bg-slate-800 border-white/5 focus:border-indigo-500 text-white' : 'bg-slate-50 border-slate-200 focus:border-indigo-400 text-slate-900'
              }`} 
              value={formData.patientName} 
              onChange={e => setFormData({ ...formData, patientName: e.target.value })} 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* DATA E HORA */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500 flex items-center gap-2"><Calendar size={12}/> Data e Hora</label>
              <div className="relative h-14">
                <input 
                  type="datetime-local" 
                  required 
                  className={`absolute inset-0 w-full h-full px-5 pr-12 rounded-2xl border outline-none transition-all font-bold cursor-pointer
                    ${isDarkMode 
                      ? 'bg-slate-800 border-white/5 focus:border-indigo-500 text-white [color-scheme:dark]' 
                      : 'bg-slate-50 border-slate-200 focus:border-indigo-400 text-indigo-950 [color-scheme:light]'
                    }
                    /* ESTA CLASSE ABAIXO "MATA" O ÍCONE NATIVO VISUALMENTE MAS MANTÉM O CLIQUE */
                    [&::-webkit-calendar-picker-indicator]:opacity-0 
                    [&::-webkit-calendar-picker-indicator]:absolute 
                    [&::-webkit-calendar-picker-indicator]:inset-0 
                    [&::-webkit-calendar-picker-indicator]:w-full 
                    [&::-webkit-calendar-picker-indicator]:h-full 
                    [&::-webkit-calendar-picker-indicator]:cursor-pointer
                  `} 
                  value={formData.appointmentDate} 
                  onChange={e => setFormData({ ...formData, appointmentDate: e.target.value })} 
                />
                <Calendar 
                  size={18} 
                  className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none ${
                    isDarkMode ? 'text-slate-400' : 'text-indigo-600'
                  }`} 
                />
              </div>
            </div>

            {/* STATUS */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500 flex items-center gap-2"><ClipboardList size={12}/> Status</label>
              <div className="relative h-14">
                <select className={`w-full h-full px-5 appearance-none rounded-2xl border outline-none transition-all font-bold cursor-pointer ${isDarkMode ? 'bg-slate-800 border-white/5 focus:border-indigo-500 text-white' : 'bg-slate-50 border-slate-200 focus:border-indigo-400 text-slate-700'}`} value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as any })}>
                  <option value="pendente" className={optionClasses}>Pendente</option>
                  <option value="confirmado" className={optionClasses}>Confirmado</option>
                  <option value="cancelado" className={optionClasses}>Cancelado</option>
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* TIPO */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500 flex items-center gap-2"><Info size={12}/> Tipo de Atendimento</label>
            <div className="relative h-14">
              <select className={`w-full h-full px-5 appearance-none rounded-2xl border outline-none transition-all font-bold cursor-pointer ${isDarkMode ? 'bg-slate-800 border-white/5 focus:border-indigo-500 text-white' : 'bg-slate-50 border-slate-200 focus:border-indigo-400 text-slate-700'}`} value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value as any })}>
                <option value="primeira consulta" className={optionClasses}>Primeira Consulta</option>
                <option value="retorno" className={optionClasses}>Retorno</option>
                <option value="exame" className={optionClasses}>Exame / Procedimento</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <button type="submit" className="w-full h-16 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-600/20 active:scale-95 transition-all mt-4">
            Finalizar Operação
          </button>
        </form>
      </div>
    </div>
  );
}
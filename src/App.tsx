import { useMemo, useState, useEffect } from 'react';
import { 
  Search, PlusCircle, Trash2, CalendarDays, 
  Pencil, Sun, Moon, X, Filter, ChevronUp, ChevronDown,
  Stethoscope 
} from 'lucide-react';

import type { Appointment } from './types/appointment'; 
import { StatCard } from './components/StatCard';
import { AppointmentModal } from './components/AppointmentModal'; 
import { DeleteModal } from './components/DeleteModal';
import { getStatusColor } from './utils/formatters';

const EMPTY_FORM: Omit<Appointment, 'id'> = {
  patientName: '',
  appointmentDate: '',
  status: 'pendente',
  type: 'primeira consulta'
};

export default function App() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; id: number | null; name: string }>({
    isOpen: false, id: null, name: ''
  });

  const [filterStatus, setFilterStatus] = useState<'todos' | 'confirmado' | 'pendente' | 'cancelado'>(() => {
    return (sessionStorage.getItem('soitic-filter') as any) || 'todos';
  });

  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('soitic-theme') === 'dark');
  const [formData, setFormData] = useState<Omit<Appointment, 'id'>>(EMPTY_FORM);

  useEffect(() => {
    sessionStorage.setItem('soitic-filter', filterStatus);
  }, [filterStatus]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('soitic-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('soitic-theme', 'light');
    }
  }, [isDarkMode]);

  const loadData = async () => {
    try {
      const res = await fetch('http://localhost:3001/appointments');
      setAppointments(await res.json());
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  useEffect(() => { loadData(); }, []);

  // --- NOVA FORMATAÇÃO DE DATA E HORA ---
  const formatCustomDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    const month = months[date.getMonth()];
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    
    return `${day} de ${month} às ${hours}h${minutes}`;
  };

  const handleOpenCreateModal = () => { setFormData(EMPTY_FORM); setEditingId(null); setIsModalOpen(true); };
  const handleOpenEditModal = (app: Appointment) => { setFormData(app); setEditingId(app.id); setIsModalOpen(true); };
  const handleCloseModal = () => { setIsModalOpen(false); setTimeout(() => { setFormData(EMPTY_FORM); setEditingId(null); }, 200); };

  const handleSave = async (data: Omit<Appointment, 'id'>) => {
    const isEditing = editingId !== null;
    const url = isEditing ? `http://localhost:3001/appointments/${editingId}` : 'http://localhost:3001/appointments';
    if ((await fetch(url, { method: isEditing ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })).ok) {
      await loadData();
      handleCloseModal();
    }
  };

  const handleOpenDeleteConfirm = (id: number, name: string) => { setDeleteModal({ isOpen: true, id, name }); };
  const handleConfirmDelete = async () => {
    if (!deleteModal.id) return;
    await fetch(`http://localhost:3001/appointments/${deleteModal.id}`, { method: 'DELETE' });
    await loadData();
    setDeleteModal({ isOpen: false, id: null, name: '' });
  };

  const stats = useMemo(() => ({
    total: appointments.length,
    confirmados: appointments.filter(a => a.status === 'confirmado').length,
    pendentes: appointments.filter(a => a.status === 'pendente').length,
    cancelados: appointments.filter(a => a.status === 'cancelado').length,
  }), [appointments]);

  const filtered = useMemo(() => {
    return appointments
      .filter(app => app.patientName.toLowerCase().includes(searchTerm.toLowerCase()) && (filterStatus === 'todos' || app.status === filterStatus))
      .sort((a, b) => {
        const diff = new Date(b.appointmentDate).getTime() - new Date(a.appointmentDate).getTime();
        return sortOrder === 'desc' ? diff : -diff;
      });
  }, [searchTerm, appointments, filterStatus, sortOrder]);

  const optionClasses = isDarkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900';

  return (
    <div className={`min-h-screen transition-colors duration-500 p-6 md:p-12 font-sans ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <div className="max-w-7xl mx-auto">
        
        {/* Cabeçalho (Icone, Nome, Titulo, Botão modo Noturno) */}
        <header className="mb-14 flex justify-between items-end">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-2xl shadow-lg border transition-all ${isDarkMode ? 'bg-indigo-950/40 border-white/10 text-indigo-400' : 'bg-indigo-50 border-indigo-100 text-indigo-600'}`}>
              <Stethoscope size={32} />
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] mb-1 opacity-70">Soitic Agendamentos</div>
              <h1 className="text-4xl font-black tracking-tighter">Sistema de Gestão Clínica</h1>
            </div>
          </div>
          <button onClick={() => setIsDarkMode(!isDarkMode)} className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all active:scale-90 border ${isDarkMode ? 'bg-slate-900 border-white/10 hover:border-white/20' : 'bg-white border-slate-200 shadow-slate-200/50'}`}>
            {isDarkMode ? <Moon className="text-sky-400" size={20} /> : <Sun className="text-amber-500" size={20} />}
          </button>
        </header>

        {/* 4 CARDS (Geral, Confirmados, Pendentes e Cancelados) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard label="Total Geral" value={stats.total} borderColor="border-indigo-500" textColor={isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} isDarkMode={isDarkMode} onClick={() => setFilterStatus('todos')} isActive={filterStatus === 'todos'} isFiltering={filterStatus !== 'todos'} />
          <StatCard label="Confirmados" value={stats.confirmados} borderColor="border-emerald-500" textColor={isDarkMode ? 'text-emerald-400' : 'text-emerald-600'} isDarkMode={isDarkMode} onClick={() => setFilterStatus('confirmado')} isActive={filterStatus === 'confirmado'} isFiltering={filterStatus !== 'todos'} />
          <StatCard label="Pendentes" value={stats.pendentes} borderColor="border-amber-500" textColor={isDarkMode ? 'text-amber-400' : 'text-amber-600'} isDarkMode={isDarkMode} onClick={() => setFilterStatus('pendente')} isActive={filterStatus === 'pendente'} isFiltering={filterStatus !== 'todos'} />
          <StatCard label="Cancelados" value={stats.cancelados} borderColor="border-rose-500" textColor={isDarkMode ? 'text-rose-400' : 'text-rose-600'} isDarkMode={isDarkMode} onClick={() => setFilterStatus('cancelado')} isActive={filterStatus === 'cancelado'} isFiltering={filterStatus !== 'todos'} />
        </div>

        {/* BARRA DE AÇÕES () */}
        <div className="flex flex-col lg:flex-row items-center gap-4 mb-10">
          <div className={`flex-1 w-full h-14 px-4 rounded-2xl border flex items-center group transition-all ${isDarkMode ? 'bg-slate-900 border-white/5 focus-within:border-indigo-500' : 'bg-white border-slate-200 shadow-sm focus-within:border-indigo-400'}`}>
            <Search className="mr-4 text-slate-400" size={20} />
            <input 
              placeholder="Buscar paciente por nome..." 
              className={`w-full bg-transparent outline-none text-lg ${isDarkMode ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'}`}
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
            />
            {searchTerm && <button onClick={() => setSearchTerm('')} className="ml-4 text-slate-400 hover:text-rose-500"><X size={18} /></button>}
          </div>

          <div className="relative w-full lg:w-auto">
            <div className={`flex items-center h-14 px-4 rounded-2xl border transition-all ${isDarkMode ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="w-8 flex items-center">
                {filterStatus === 'todos' ? <Filter size={18} className="text-slate-400" /> : <button onClick={() => setFilterStatus('todos')} className="p-1.5 rounded-full hover:bg-rose-500/10 transition-all"><X size={18} className="text-rose-500 stroke-[3px]" /></button>}
              </div>
              <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest mr-3">STATUS:</span>
              <select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value as any)} 
                className={`appearance-none bg-transparent text-xs font-bold outline-none cursor-pointer pr-10 z-10 ${isDarkMode ? 'text-white' : 'text-slate-700'}`}
              >
                <option value="todos" className={optionClasses}>Todos</option>
                <option value="confirmado" className={optionClasses}>Confirmados</option>
                <option value="pendente" className={optionClasses}>Pendentes</option>
                <option value="cancelado" className={optionClasses}>Cancelados</option>
              </select>
              <ChevronDown size={14} className="absolute right-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <button onClick={handleOpenCreateModal} className="w-full lg:w-auto h-14 bg-indigo-600 hover:bg-indigo-700 text-white px-10 rounded-2xl font-bold active:scale-95 transition-all flex items-center justify-center gap-2">
            <PlusCircle size={20} /> Novo Agendamento
          </button>
        </div>

        {/* TABELA */}
        <div className={`rounded-3xl shadow-2xl overflow-hidden border ${isDarkMode ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-100'}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className={`${isDarkMode ? 'bg-slate-800' : 'bg-slate-900'} text-white uppercase text-[10px] tracking-widest font-bold`}>
                  <th className="px-6 h-[72px]">Paciente</th>
                  <th className="px-6 h-[72px] cursor-pointer hover:bg-white/10 active:bg-white/20 select-none outline-none" onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}>
                    <div className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      <span>DATA/HORA</span>
                      {sortOrder === 'desc' ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                    </div>
                  </th>
                  <th className="px-6 h-[72px] text-center">Tipo</th>
                  <th className="px-6 h-[72px] text-center">Status</th>
                  <th className="px-6 h-[72px] text-center">Ações</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isDarkMode ? 'divide-white/5' : 'divide-slate-100'}`}>
                {loading ? (
                  <tr><td colSpan={5} className="p-20 text-center text-indigo-500 italic">Sincronizando...</td></tr>
                ) : filtered.length > 0 ? (
                  filtered.map((app) => (
                    <tr key={app.id} className={`transition-colors ${isDarkMode ? 'hover:bg-indigo-950/20' : 'hover:bg-indigo-50/30'}`}>
                      <td className="px-6 h-[72px] font-bold">{app.patientName}</td>
                      <td className="px-6 h-[72px] text-slate-400 text-sm font-medium">{formatCustomDate(app.appointmentDate)}</td>
                      <td className="px-6 h-[72px] text-center">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${isDarkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>{app.type}</span>
                      </td>
                      <td className="px-6 h-[72px] text-center">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${getStatusColor(app.status)}`}>{app.status}</span>
                      </td>
                      <td className="px-6 h-[72px] text-center">
                        <div className="flex justify-center gap-4">
                          <button onClick={() => handleOpenEditModal(app)} className="text-indigo-400 hover:text-indigo-600 transition-all"><Pencil size={18} /></button>
                          <button onClick={() => handleOpenDeleteConfirm(app.id, app.patientName)} className="text-rose-400 hover:text-rose-600 transition-all"><Trash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan={5} className="p-20 text-center text-slate-400 font-medium italic text-sm">Nenhum registro encontrado.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AppointmentModal key={editingId ? `edit-${editingId}` : 'new-appointment'} isOpen={isModalOpen} isEditing={editingId !== null} onClose={handleCloseModal} onSave={handleSave} formData={formData} setFormData={setFormData} isDarkMode={isDarkMode} />
      <DeleteModal isOpen={deleteModal.isOpen} onClose={() => setDeleteModal({ ...deleteModal, isOpen: false })} onConfirm={handleConfirmDelete} patientName={deleteModal.name} isDarkMode={isDarkMode} />
    </div>
  );
}
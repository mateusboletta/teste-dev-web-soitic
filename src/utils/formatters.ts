export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getStatusColor = (status: string) => {
  const styles = {
    confirmado: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    pendente: 'bg-amber-100 text-amber-700 border border-amber-200',
    cancelado: 'bg-rose-100 text-rose-700 border border-rose-200',
  };
  return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-700';
};
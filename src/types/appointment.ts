export interface Appointment {
  id: number;
  patientName: string;
  appointmentDate: string;
  status: 'confirmado' | 'pendente' | 'cancelado';
  type: string;
}
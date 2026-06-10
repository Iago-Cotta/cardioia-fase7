import type { Appointment, Patient } from '../types';

const patients: Patient[] = [
  {
    id: 1,
    name: 'João Silva',
    age: 62,
    risk: 'alto',
    lastExam: '2026-06-08',
  },
  {
    id: 2,
    name: 'Maria Oliveira',
    age: 54,
    risk: 'baixo',
    lastExam: '2026-06-07',
  },
  {
    id: 3,
    name: 'Carlos Souza',
    age: 70,
    risk: 'alto',
    lastExam: '2026-06-05',
  },
];

let appointments: Appointment[] = [
  {
    id: 1,
    patientId: 1,
    date: '2026-06-09',
    type: 'Consulta',
    notes: 'Avaliação cardiológica prioritária',
  },
  {
    id: 2,
    patientId: 2,
    date: '2026-06-10',
    type: 'Exame',
    notes: 'Eletrocardiograma de rotina',
  },
  {
    id: 3,
    patientId: 3,
    date: '2026-06-11',
    type: 'Retorno',
    notes: 'Reavaliação de risco cardiovascular',
  },
];

function wait(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchPatients(): Promise<Patient[]> {
  await wait();
  return patients;
}

export async function fetchPatientById(id: number): Promise<Patient | undefined> {
  await wait();
  return patients.find((patient) => patient.id === id);
}

export async function fetchAppointments(): Promise<Appointment[]> {
  await wait();
  return appointments;
}

export async function createAppointment(
  appointment: Omit<Appointment, 'id'>
): Promise<Appointment> {
  await wait();

  const newAppointment: Appointment = {
    ...appointment,
    id: Date.now(),
  };

  appointments = [newAppointment, ...appointments];

  return newAppointment;
}

export async function deleteAppointment(id: number): Promise<void> {
  await wait();
  appointments = appointments.filter((appointment) => appointment.id !== id);
}
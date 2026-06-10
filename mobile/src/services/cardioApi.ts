export type DadosCardiacos = {
  paciente: string;
  batimentos: number;
  temperatura: number;
  spo2: number;
  pressao_sistolica: number;
  pressao_diastolica: number;
  score: number;
  risco: string;
  recomendacao: string;
  timestamp: string;
};

const API_URL = 'https://web-production-922b1.up.railway.app';

export async function buscarDashboard(): Promise<DadosCardiacos> {
  const response = await fetch(`${API_URL}/api/dashboard`);
  if (!response.ok) throw new Error('Erro ao buscar dados');
  return response.json();
}

export async function simularLeitura(): Promise<DadosCardiacos> {
  const response = await fetch(`${API_URL}/api/simulador`, {
    method: 'POST',
  });
  if (!response.ok) throw new Error('Erro ao simular leitura');
  return response.json();
}
export type DadosCardiacos = {
  paciente: string;
  batimentos: number;
  temperatura: number;
  score: number;
  risco: string;
  recomendacao: string;
  timestamp: string;
};

const API_URL = import.meta.env.VITE_API_URL || "https://web-production-922b1.up.railway.app";

export async function buscarDashboardCardiaco(): Promise<DadosCardiacos> {
  const response = await fetch(`${API_URL}/api/dashboard`);

  if (!response.ok) {
    throw new Error("Erro ao buscar dados cardíacos da CardioIA");
  }

  return response.json();
}
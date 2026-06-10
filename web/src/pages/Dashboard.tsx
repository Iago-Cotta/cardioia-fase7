import { useEffect, useState } from "react";
import styled from "styled-components";
import {
  buscarDashboardCardiaco,
  type DadosCardiacos,
} from "../services/cardioApi";

const Container = styled.main`
  padding: 24px;
  display: grid;
  gap: 24px;
`;

const Header = styled.section`
  display: grid;
  gap: 8px;
`;

const Cards = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
`;

const Card = styled.div`
  background: #111827;
  border: 1px solid #1f2937;
  border-radius: 16px;
  padding: 20px;
  color: #f9fafb;
`;

const Label = styled.p`
  margin: 0;
  color: #9ca3af;
  font-size: 14px;
`;

const Value = styled.p`
  margin: 8px 0 0;
  font-size: 28px;
  font-weight: 700;
`;

const Recommendation = styled.div`
  background: #111827;
  border: 1px solid #1f2937;
  border-radius: 16px;
  padding: 20px;
  color: #f9fafb;
`;

const Status = styled.span`
  display: inline-block;
  margin-top: 8px;
  padding: 6px 12px;
  border-radius: 999px;
  background: #7f1d1d;
  color: #fecaca;
  font-weight: 700;
`;

export default function Dashboard() {
  const [dados, setDados] = useState<DadosCardiacos | null>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarDados() {
      try {
        const resultado = await buscarDashboardCardiaco();
        setDados(resultado);
        setErro("");
      } catch {
        setErro("Não foi possível carregar os dados do backend CardioIA.");
      }
    }

    carregarDados();

    const intervalo = setInterval(carregarDados, 5000);

    return () => clearInterval(intervalo);
  }, []);

  if (erro) {
    return (
      <Container>
        <h1>CardioIA - Plataforma de Inteligência Cardíaca</h1>
        <Card>
          <p>{erro}</p>
          <p>Verifique se o backend está rodando em http://127.0.0.1:8000.</p>
        </Card>
      </Container>
    );
  }

  if (!dados) {
    return (
      <Container>
        <h1>CardioIA - Plataforma de Inteligência Cardíaca</h1>
        <Card>
          <p>Carregando dados cardíacos...</p>
        </Card>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <h1>CardioIA - Plataforma de Inteligência Cardíaca</h1>
        <p>
          Dashboard integrado para acompanhamento de sinais vitais,
          classificação de risco e recomendações clínicas em tempo real.
        </p>
      </Header>

      <Cards>
        <Card>
          <Label>Paciente monitorado</Label>
          <Value>{dados.paciente}</Value>
        </Card>

        <Card>
          <Label>Batimentos cardíacos</Label>
          <Value>{dados.batimentos} bpm</Value>
        </Card>

        <Card>
          <Label>Temperatura corporal</Label>
          <Value>{dados.temperatura} ºC</Value>
        </Card>

        <Card>
          <Label>Score de risco</Label>
          <Value>{dados.score}/100</Value>
        </Card>

        <Card>
          <Label>Classificação</Label>
          <Value>{dados.risco}</Value>
          <Status>{dados.risco}</Status>
        </Card>
      </Cards>

      <Recommendation>
        <h2>Recomendação da CardioIA</h2>
        <p>{dados.recomendacao}</p>
        <small>Última atualização: {new Date(dados.timestamp).toLocaleString()}</small>
      </Recommendation>
    </Container>
  );
}
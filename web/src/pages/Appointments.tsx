import styled from "styled-components";

const Container = styled.main`
  padding: 24px;
  display: grid;
  gap: 20px;
`;

const Card = styled.div`
  background: #111827;
  border: 1px solid #1f2937;
  border-radius: 16px;
  padding: 20px;
  color: #f9fafb;
`;

export default function Appointments() {
  return (
    <Container>
      <h1>Agendamentos</h1>

      <Card>
        <h2>Consulta de acompanhamento</h2>
        <p>Paciente: João Silva</p>
        <p>Status: Monitoramento ativo pela CardioIA</p>
        <p>Prioridade: Alta</p>
      </Card>

      <Card>
        <h2>Retorno cardiológico</h2>
        <p>Paciente: Maria Oliveira</p>
        <p>Status: Aguardando reavaliação</p>
        <p>Prioridade: Moderada</p>
      </Card>
    </Container>
  );
}
from datetime import datetime
from typing import Optional
import random

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


app = FastAPI(
    title="CardioIA Backend Integrador",
    description=(
        "API integradora da Fase 7 da plataforma CardioIA, "
        "com lógica conceitual reaproveitada da Fase 6 para "
        "classificação de risco e sugestão de protocolos clínicos."
    ),
    version="1.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SensorData(BaseModel):
    paciente: Optional[str] = "João Silva"
    idade: Optional[int] = 62
    batimentos: int
    temperatura: float
    spo2: Optional[float] = 96.0
    pressao_sistolica: Optional[float] = 125.0
    pressao_diastolica: Optional[float] = 80.0
    comorbidades: Optional[int] = 1
    carga_sistema: Optional[float] = 0.35
    disponibilidade_recursos: Optional[float] = 0.80
    tempo_espera_min: Optional[float] = 15.0


PROTOCOLOS_MEDICOS = {
    "Baixo": [
        "Monitoramento clínico de rotina e reavaliação periódica.",
        "Orientar sinais de alerta.",
        "Manter acompanhamento preventivo conforme disponibilidade."
    ],
    "Moderado": [
        "Reavaliação em curto intervalo.",
        "Repetir sinais vitais e oximetria.",
        "Considerar observação clínica caso haja piora dos sinais."
    ],
    "Alto": [
        "Atendimento prioritário imediato.",
        "Monitorização contínua e reavaliação médica urgente.",
        "Reservar recursos críticos e considerar encaminhamento emergencial."
    ],
}


PACIENTES_SIMULADOS = [
    {
        "id": 1,
        "nome": "João Silva",
        "idade": 72,
        "perfil": "Paciente idoso com múltiplas comorbidades e risco cardiovascular aumentado."
    },
    {
        "id": 2,
        "nome": "Maria Oliveira",
        "idade": 54,
        "perfil": "Paciente em acompanhamento preventivo, sem sinais críticos no momento."
    },
    {
        "id": 3,
        "nome": "Carlos Souza",
        "idade": 68,
        "perfil": "Paciente com histórico de hipertensão e episódios de taquicardia."
    },
    {
        "id": 4,
        "nome": "Helena Costa",
        "idade": 61,
        "perfil": "Paciente com diabetes e necessidade de monitoramento frequente."
    },
]


historico_leituras = []


def classificar_score(score: int) -> str:
    if score >= 70:
        return "Alto"
    if score >= 40:
        return "Moderado"
    return "Baixo"


def calcular_score_risco(data: SensorData) -> int:
    """
    Lógica conceitual inspirada na Fase 6.

    A Fase 6 trabalhava com previsão de pico de risco usando variáveis clínicas
    e operacionais, como idade, frequência cardíaca, SpO2, pressão arterial,
    temperatura, comorbidades, carga do sistema, disponibilidade de recursos e
    tempo de espera.

    No MVP da Fase 7, essa lógica foi adaptada para uma função interpretável
    de score, evitando dependências externas e mantendo o deploy simples.
    """

    score = 0

    # Idade
    if data.idade >= 75:
        score += 15
    elif data.idade >= 60:
        score += 8

    # Frequência cardíaca
    if data.batimentos < 50:
        score += 30
    elif data.batimentos > 130:
        score += 35
    elif data.batimentos > 120:
        score += 30
    elif data.batimentos > 100:
        score += 15
    else:
        score += 5

    # Temperatura
    if data.temperatura >= 39:
        score += 25
    elif data.temperatura >= 38:
        score += 20
    elif data.temperatura >= 37.5:
        score += 10
    else:
        score += 3

    # Saturação de oxigênio
    if data.spo2 < 90:
        score += 25
    elif data.spo2 < 94:
        score += 12

    # Pressão arterial
    if data.pressao_sistolica >= 180 or data.pressao_diastolica >= 120:
        score += 25
    elif data.pressao_sistolica >= 160 or data.pressao_diastolica >= 100:
        score += 15
    elif data.pressao_sistolica >= 140 or data.pressao_diastolica >= 90:
        score += 8

    # Comorbidades
    score += min(data.comorbidades * 5, 20)

    # Fatores operacionais inspirados na Fase 6
    score += int(data.carga_sistema * 10)
    score += int((1 - data.disponibilidade_recursos) * 10)

    if data.tempo_espera_min >= 60:
        score += 10
    elif data.tempo_espera_min >= 30:
        score += 5

    return min(score, 100)


def gerar_recomendacao(risco: str) -> str:
    protocolos = PROTOCOLOS_MEDICOS.get(risco, [])
    if not protocolos:
        return "Sem protocolo disponível para a classificação atual."

    return " ".join(protocolos)


def montar_resposta(data: SensorData) -> dict:
    score = calcular_score_risco(data)
    risco = classificar_score(score)
    recomendacao = gerar_recomendacao(risco)

    return {
        "paciente": data.paciente or "Paciente não identificado",
        "idade": data.idade,
        "batimentos": data.batimentos,
        "temperatura": data.temperatura,
        "spo2": data.spo2,
        "pressao_sistolica": data.pressao_sistolica,
        "pressao_diastolica": data.pressao_diastolica,
        "comorbidades": data.comorbidades,
        "carga_sistema": data.carga_sistema,
        "disponibilidade_recursos": data.disponibilidade_recursos,
        "tempo_espera_min": data.tempo_espera_min,
        "score": score,
        "risco": risco,
        "recomendacao": recomendacao,
        "protocolos_sugeridos": PROTOCOLOS_MEDICOS[risco],
        "origem_modelo": "Lógica conceitual inspirada na Fase 6 - previsão de pico de risco",
        "timestamp": datetime.now().isoformat(),
    }


ultimo_dado = montar_resposta(
    SensorData(
        paciente="João Silva",
        idade=72,
        batimentos=132,
        temperatura=38.2,
        spo2=91.0,
        pressao_sistolica=158,
        pressao_diastolica=96,
        comorbidades=3,
        carga_sistema=0.72,
        disponibilidade_recursos=0.45,
        tempo_espera_min=42,
    )
)

historico_leituras.append(ultimo_dado)


@app.get("/")
def home():
    return {
        "status": "online",
        "message": "CardioIA Backend Integrador ativo",
        "versao": "1.1.0",
        "fase": "Fase 7 - Plataforma de Inteligência Cardíaca Total",
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "service": "CardioIA Backend",
        "timestamp": datetime.now().isoformat(),
    }


@app.get("/api/dashboard")
def dashboard():
    return ultimo_dado


@app.post("/api/sensores")
def receber_sensores(data: SensorData):
    global ultimo_dado

    ultimo_dado = montar_resposta(data)
    historico_leituras.append(ultimo_dado)

    if len(historico_leituras) > 20:
        historico_leituras.pop(0)

    return ultimo_dado


@app.get("/api/recomendacao")
def recomendacao():
    return {
        "paciente": ultimo_dado["paciente"],
        "risco": ultimo_dado["risco"],
        "score": ultimo_dado["score"],
        "recomendacao": ultimo_dado["recomendacao"],
        "protocolos_sugeridos": ultimo_dado["protocolos_sugeridos"],
        "timestamp": ultimo_dado["timestamp"],
    }


@app.get("/api/protocolos")
def protocolos():
    return PROTOCOLOS_MEDICOS


@app.get("/api/historico")
def historico():
    return {
        "total_registros": len(historico_leituras),
        "leituras": historico_leituras,
    }


@app.get("/api/pacientes")
def pacientes():
    return PACIENTES_SIMULADOS


@app.get("/api/modelo-preditivo")
def modelo_preditivo():
    return {
        "descricao": (
            "O motor preditivo deste MVP foi inspirado na Fase 6 da CardioIA, "
            "que utilizava variáveis clínicas e operacionais para prever picos "
            "de risco. Para a Fase 7, a lógica foi convertida em uma função "
            "interpretável de score, evitando dependências externas e mantendo "
            "a aplicação adequada para deploy em nuvem."
        ),
        "variaveis_utilizadas": [
            "idade",
            "frequencia_cardiaca",
            "temperatura",
            "spo2",
            "pressao_sistolica",
            "pressao_diastolica",
            "comorbidades",
            "carga_sistema",
            "disponibilidade_recursos",
            "tempo_espera_min",
        ],
        "faixas_de_risco": {
            "Baixo": "score menor que 40",
            "Moderado": "score entre 40 e 69",
            "Alto": "score maior ou igual a 70",
        },
        "observacao": (
            "Este modelo é uma simulação acadêmica e não substitui avaliação médica real."
        ),
    }


@app.post("/api/simulador")
def simulador():
    global ultimo_dado

    paciente = random.choice(PACIENTES_SIMULADOS)

    leitura = SensorData(
        paciente=paciente["nome"],
        idade=paciente["idade"],
        batimentos=random.randint(65, 145),
        temperatura=round(random.uniform(36.0, 39.2), 1),
        spo2=round(random.uniform(88.0, 99.0), 1),
        pressao_sistolica=round(random.uniform(110, 185), 1),
        pressao_diastolica=round(random.uniform(70, 115), 1),
        comorbidades=random.randint(0, 4),
        carga_sistema=round(random.uniform(0.2, 0.95), 2),
        disponibilidade_recursos=round(random.uniform(0.25, 0.95), 2),
        tempo_espera_min=round(random.uniform(5, 90), 1),
    )

    ultimo_dado = montar_resposta(leitura)
    historico_leituras.append(ultimo_dado)

    if len(historico_leituras) > 20:
        historico_leituras.pop(0)

    return ultimo_dado


@app.get("/api/arquitetura")
def arquitetura():
    return {
        "fluxo": [
            "Sensor simulado",
            "MicroPython/Wokwi",
            "Backend Python/FastAPI",
            "Motor de risco inspirado na Fase 6",
            "Recomendações clínicas inspiradas na Fase 5",
            "Interface Web React/Vite publicada na Vercel",
            "Usuário médico ou paciente",
        ],
        "descricao": (
            "A API atua como núcleo integrador da CardioIA, recebendo sinais "
            "simulados de sensores, classificando o risco cardiovascular e "
            "entregando recomendações para as interfaces digitais."
        ),
    }
from datetime import datetime
from typing import Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


app = FastAPI(
    title="CardioIA Backend Integrador",
    description="API integradora da Fase 7 da plataforma CardioIA",
    version="1.0.0",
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
    batimentos: int
    temperatura: float


ultimo_dado = {
    "paciente": "João Silva",
    "batimentos": 78,
    "temperatura": 36.5,
    "score": 20,
    "risco": "Baixo",
    "recomendacao": "Paciente estável. Manter monitoramento preventivo.",
    "timestamp": datetime.now().isoformat(),
}


def calcular_risco(batimentos: int, temperatura: float):
    score = 0

    if batimentos < 50:
        score += 60
    elif batimentos > 120:
        score += 60
    elif batimentos > 100:
        score += 35
    else:
        score += 10

    if temperatura >= 38:
        score += 30
    elif temperatura >= 37.5:
        score += 15
    else:
        score += 5

    if score >= 70:
        risco = "Alto"
        recomendacao = (
            "Alerta: sinais cardiovasculares e/ou temperatura fora do padrão. "
            "Recomenda-se avaliação médica imediata e monitoramento contínuo."
        )
    elif score >= 40:
        risco = "Moderado"
        recomendacao = (
            "Atenção: paciente apresenta alteração nos sinais. "
            "Recomenda-se acompanhamento e nova aferição em curto intervalo."
        )
    else:
        risco = "Baixo"
        recomendacao = (
            "Paciente estável no momento. "
            "Manter monitoramento preventivo e hábitos saudáveis."
        )

    return score, risco, recomendacao


@app.get("/")
def home():
    return {
        "status": "online",
        "message": "CardioIA Backend Integrador ativo",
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

    score, risco, recomendacao = calcular_risco(
        data.batimentos,
        data.temperatura,
    )

    ultimo_dado = {
        "paciente": data.paciente or "João Silva",
        "batimentos": data.batimentos,
        "temperatura": data.temperatura,
        "score": score,
        "risco": risco,
        "recomendacao": recomendacao,
        "timestamp": datetime.now().isoformat(),
    }

    return ultimo_dado


@app.get("/api/recomendacao")
def recomendacao():
    return {
        "paciente": ultimo_dado["paciente"],
        "risco": ultimo_dado["risco"],
        "recomendacao": ultimo_dado["recomendacao"],
        "timestamp": ultimo_dado["timestamp"],
    }


@app.get("/api/arquitetura")
def arquitetura():
    return {
        "fluxo": [
            "Sensor simulado",
            "MicroPython/Wokwi",
            "Backend Python/FastAPI",
            "Motor de risco CardioIA",
            "Interface Web React/Vite",
            "Usuário médico ou paciente",
        ],
        "descricao": (
            "A API atua como núcleo integrador da CardioIA, recebendo sinais "
            "simulados de sensores, classificando o risco cardiovascular e "
            "entregando recomendações para as interfaces digitais."
        ),
    }
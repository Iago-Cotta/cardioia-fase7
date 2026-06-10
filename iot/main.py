import time
import dht
from machine import Pin


# ==========================================================
# CardioIA - Simulação IoT em MicroPython
# FIAP - Fase 7
#
# Sensor DHT22 -> temperatura/umidade
# Botão -> simula aumento de BPM
# LEDs -> feedback visual de risco
# Console -> mostra payload simulado para backend
# ==========================================================


DHT_PIN = 15
BOTAO_PIN = 2

LED_WIFI_PIN = 16
LED_BAIXO_PIN = 17
LED_MODERADO_PIN = 18
LED_ALTO_PIN = 19


sensor = dht.DHT22(Pin(DHT_PIN))
botao = Pin(BOTAO_PIN, Pin.IN, Pin.PULL_UP)

led_wifi = Pin(LED_WIFI_PIN, Pin.OUT)
led_baixo = Pin(LED_BAIXO_PIN, Pin.OUT)
led_moderado = Pin(LED_MODERADO_PIN, Pin.OUT)
led_alto = Pin(LED_ALTO_PIN, Pin.OUT)


paciente = "Paciente Wokwi"
idade = 68
bpm = 80


def desligar_leds_risco():
    led_baixo.value(0)
    led_moderado.value(0)
    led_alto.value(0)


def classificar_risco(temperatura, bpm):
    if bpm >= 120 or temperatura >= 38.0:
        return "ALTO"

    if bpm >= 100 or temperatura >= 37.5:
        return "MODERADO"

    return "BAIXO"


def calcular_score(temperatura, bpm):
    score = 0

    if bpm >= 120:
        score += 60
    elif bpm >= 100:
        score += 35
    else:
        score += 10

    if temperatura >= 38.0:
        score += 40
    elif temperatura >= 37.5:
        score += 25
    else:
        score += 5

    if score > 100:
        score = 100

    return score


def atualizar_leds(risco):
    desligar_leds_risco()

    if risco == "BAIXO":
        led_baixo.value(1)
    elif risco == "MODERADO":
        led_moderado.value(1)
    else:
        led_alto.value(1)


def gerar_recomendacao(risco):
    if risco == "ALTO":
        return "Atendimento prioritario imediato e monitorizacao continua."

    if risco == "MODERADO":
        return "Reavaliar sinais vitais em curto intervalo."

    return "Manter monitoramento preventivo."


# Inicialização visual imediata
led_wifi.value(1)
desligar_leds_risco()
led_baixo.value(1)

print("==============================================")
print("CardioIA - Simulacao IoT em MicroPython")
print("ESP32 iniciado com sucesso")
print("LED azul: conexao simulada com backend/nuvem")
print("LED verde: risco baixo")
print("LED amarelo: risco moderado")
print("LED vermelho: risco alto")
print("Aperte o botao para aumentar o BPM simulado")
print("==============================================")


while True:
    try:
        sensor.measure()
        temperatura = sensor.temperature()
        umidade = sensor.humidity()
    except Exception as erro:
        print("Erro ao ler DHT22:", erro)
        time.sleep(2)
        continue

    # Botão pressionado aumenta os batimentos
    if botao.value() == 0:
        bpm += 15
    else:
        if bpm > 80:
            bpm -= 5

    if bpm > 155:
        bpm = 155

    if bpm < 60:
        bpm = 60

    risco = classificar_risco(temperatura, bpm)
    score = calcular_score(temperatura, bpm)
    recomendacao = gerar_recomendacao(risco)

    atualizar_leds(risco)

    print()
    print("----- CARDIOIA / LEITURA WOKWI -----")
    print("Paciente:", paciente)
    print("Idade:", idade)
    print("Temperatura:", round(temperatura, 1), "C")
    print("Umidade:", round(umidade, 1), "%")
    print("BPM simulado:", bpm)
    print("Score local:", str(score) + "/100")
    print("Risco local:", risco)
    print("Recomendacao:", recomendacao)

    print("[SIMULACAO] Payload equivalente ao POST /api/sensores:")
    print({
        "paciente": paciente,
        "idade": idade,
        "batimentos": bpm,
        "temperatura": round(temperatura, 1),
        "spo2": 95,
        "pressao_sistolica": 135,
        "pressao_diastolica": 85,
        "comorbidades": 2,
        "carga_sistema": 0.60,
        "disponibilidade_recursos": 0.75,
        "tempo_espera_min": 20,
        "risco_edge": risco,
        "score_edge": score
    })

    time.sleep(2)
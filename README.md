# FIAP - Faculdade de Informática e Administração Paulista

<p align="center">
<a href="https://www.fiap.com.br/">
  <img src="web/public/logo-fiap.png" alt="FIAP - Faculdade de Informática e Administração Paulista" border="0" width="40%" height="40%">
</a>
</p>

<br>

# 🫀 CardioIA - Fase 7

## Plataforma de Inteligência Cardíaca Total

---

## 👨‍🎓 Integrantes do Grupo

| Nome                        | RM       | GitHub                                                   |
| --------------------------- | -------- | -------------------------------------------------------- |
| **Rodrigo Mastropietro**    | RM560081 | [@rmpietro](https://github.com/rmpietro)                 |
| **Gustavo Valtrick**        | RM559575 | [@gustavo-valtrick](https://github.com/gustavo-valtrick) |
| **Iago Cotta**              | RM559655 | [@Iago-Cotta](https://github.com/Iago-Cotta)             |
| **Pedro Scofield**          | RM560589 | [@shyproust](https://github.com/shyproust)               |
| **Tiago de Andrade Bastos** | RM560467 | [@tiagobastos87](https://github.com/tiagobastos87)       |

---

## 👩‍🏫 Professores

### Tutor

* **Leonardo Ruiz Orabona** - Tutor do projeto

### Coordenador

* **André Godoi** - Coordenador do curso

---

## 👩🏻‍💻 Sobre este Repositório

Este repositório contém a entrega da **Fase 7 do projeto CardioIA**, desenvolvida no contexto da Graduação ON em Inteligência Artificial da FIAP.

A Fase 7 representa a etapa de consolidação da solução, integrando módulos desenvolvidos em fases anteriores, como coleta de dados, monitoramento IoT, análise preditiva, assistência conversacional, arquitetura multiagente, backend integrador e interface digital.

Nesta etapa, o foco principal é transformar a CardioIA em uma **plataforma digital funcional**, capaz de conectar sensores simulados, backend em Python, lógica de risco cardiovascular, simulação IoT em MicroPython e interface Web publicada em ambiente profissional.

---

## 🎯 Objetivo do Projeto

O objetivo geral desta entrega é desenvolver um **MVP funcional da plataforma CardioIA**, integrando:

* aplicação Web em React + Vite;
* deploy profissional na Vercel;
* backend integrador em Python com FastAPI;
* deploy do backend no Render;
* endpoints para recebimento e visualização de dados cardíacos;
* cálculo de score de risco cardiovascular;
* geração de recomendações clínicas simuladas;
* reaproveitamento conceitual da lógica preditiva da Fase 6;
* simulação IoT em MicroPython no Wokwi;
* feedback visual por LEDs para classificação de risco;
* integração entre frontend, backend e camada IoT simulada;
* estrutura preparada para integração com aplicação mobile em React Native + Expo.

A solução demonstra como tecnologias de Inteligência Artificial, IoT, serviços em nuvem e interfaces digitais podem ser combinadas para apoiar o monitoramento cardíaco e a tomada de decisão em saúde.

---

## 🧠 Contexto da Fase 7

Após as fases anteriores da CardioIA, a Fase 7 marca a transição de módulos isolados para uma solução integrada.

O backend Python atua como núcleo integrador, recebendo sinais simulados de batimentos cardíacos, temperatura, SpO2, pressão arterial, comorbidades e variáveis operacionais. A partir desses dados, calcula um score de risco cardiovascular e retorna uma recomendação automatizada para a interface Web.

No MVP desta fase:

* a camada preditiva da Fase 6 é representada por uma função interpretável de cálculo de risco cardiovascular;
* a camada conversacional/LLM da Fase 5 é representada por recomendações clínicas automatizadas;
* a interface Web apresenta os indicadores em tempo real a partir da API publicada;
* a camada IoT foi simulada no Wokwi com ESP32 em MicroPython;
* o Wokwi utiliza DHT22 para temperatura, botão para simulação de BPM e LEDs para feedback visual de risco;
* os dados utilizados são sintéticos e não representam pacientes reais.

---

## 🏗️ Arquitetura da Solução

Fluxo geral da arquitetura:

```bash
Sensor simulado / Wokwi
      ↓
ESP32 / MicroPython
      ↓
Análise local de sinais
      ↓
Backend Python / FastAPI / Render
      ↓
Motor de risco inspirado na Fase 6
      ↓
Recomendação clínica automatizada
      ↓
Interface Web React + Vite / Vercel
      ↓
Usuário médico ou paciente
```

A arquitetura final prevista no projeto segue o fluxo:

```bash
Sensor → MicroPython → Backend Python → APIs de IA simuladas → UI Web/Mobile
```

---

## 🚀 Funcionalidades Implementadas

### Web - React + Vite

* Interface Web baseada em React + Vite;
* login simulado;
* dashboard de monitoramento cardíaco;
* visualização de paciente monitorado;
* exibição de batimentos cardíacos;
* exibição de temperatura corporal;
* score de risco cardiovascular;
* classificação de risco;
* recomendação clínica automatizada;
* consumo da API pública do backend;
* deploy na Vercel;
* suporte a rotas SPA com `vercel.json`;
* atualização automática dos dados consumidos do backend.

### Backend - Python + FastAPI

* API integradora em Python;
* endpoint de status da aplicação;
* endpoint de dashboard;
* endpoint para recebimento de dados dos sensores;
* endpoint de recomendação;
* endpoint de arquitetura;
* endpoint de pacientes simulados;
* endpoint de histórico de leituras;
* endpoint de protocolos clínicos;
* endpoint explicativo do modelo preditivo;
* endpoint simulador para geração automática de leituras sintéticas;
* cálculo de risco cardiovascular inspirado na Fase 6;
* geração de recomendação clínica baseada no risco;
* documentação automática via Swagger/FastAPI;
* deploy no Render.

### IoT - Wokwi + MicroPython

* Simulação com ESP32;
* código em MicroPython;
* sensor DHT22 para temperatura e umidade;
* botão para simulação de aumento dos batimentos cardíacos;
* classificação local de risco em baixo, moderado e alto;
* LED verde para risco baixo;
* LED amarelo para risco moderado;
* LED vermelho para risco alto;
* LED azul para conexão simulada com backend/nuvem;
* Serial Monitor exibindo leituras e payload equivalente ao envio para o backend;
* link público do projeto Wokwi.

---

## 🧪 Endpoints do Backend

| Método | Endpoint                | Descrição                                                   |
| ------ | ----------------------- | ----------------------------------------------------------- |
| GET    | `/`                     | Verifica se o backend está online                           |
| GET    | `/api/health`           | Retorna status de saúde da API                              |
| GET    | `/api/dashboard`        | Retorna os dados cardíacos atuais                           |
| POST   | `/api/sensores`         | Recebe dados simulados de sensores                          |
| GET    | `/api/recomendacao`     | Retorna recomendação clínica e protocolos sugeridos         |
| GET    | `/api/protocolos`       | Retorna os protocolos clínicos simulados por faixa de risco |
| GET    | `/api/historico`        | Retorna o histórico das últimas leituras simuladas          |
| GET    | `/api/pacientes`        | Retorna pacientes fictícios utilizados na simulação         |
| GET    | `/api/modelo-preditivo` | Explica a lógica conceitual inspirada na Fase 6             |
| POST   | `/api/simulador`        | Gera uma leitura sintética automaticamente                  |
| GET    | `/api/arquitetura`      | Retorna o fluxo arquitetural da solução                     |

Exemplo de envio para `/api/sensores`:

```json
{
  "paciente": "João Silva",
  "idade": 72,
  "batimentos": 132,
  "temperatura": 38.2,
  "spo2": 91,
  "pressao_sistolica": 158,
  "pressao_diastolica": 96,
  "comorbidades": 3,
  "carga_sistema": 0.72,
  "disponibilidade_recursos": 0.45,
  "tempo_espera_min": 42
}
```

Exemplo de resposta:

```json
{
  "paciente": "João Silva",
  "idade": 72,
  "batimentos": 132,
  "temperatura": 38.2,
  "spo2": 91.0,
  "pressao_sistolica": 158.0,
  "pressao_diastolica": 96.0,
  "comorbidades": 3,
  "carga_sistema": 0.72,
  "disponibilidade_recursos": 0.45,
  "tempo_espera_min": 42.0,
  "score": 100,
  "risco": "Alto",
  "recomendacao": "Atendimento prioritário imediato. Monitorização contínua e reavaliação médica urgente. Reservar recursos críticos e considerar encaminhamento emergencial.",
  "protocolos_sugeridos": [
    "Atendimento prioritário imediato.",
    "Monitorização contínua e reavaliação médica urgente.",
    "Reservar recursos críticos e considerar encaminhamento emergencial."
  ],
  "origem_modelo": "Lógica conceitual inspirada na Fase 6 - previsão de pico de risco",
  "timestamp": "2026-06-09T17:20:51.732055"
}
```

---

## 🌐 Links da Entrega

### Repositório GitHub

```bash
https://github.com/Shyproust/cardioia-fase7
```

### Aplicação Web publicada na Vercel

```bash
https://cardioia-fase7-507defn4w-shyproust-s-projects.vercel.app
```

### Backend publicado no Render

```bash
https://cardioia-backend-0d88.onrender.com
```

### Documentação da API

```bash
https://cardioia-backend-0d88.onrender.com/docs
```

### Projeto Wokwi

```bash
https://wokwi.com/projects/466384322237713409
```

### Build APK - Expo EAS

```bash
Inserir link do build APK no dashboard do Expo ou QR Code.
```

---

## 📁 Estrutura do Repositório

```bash
cardioia-fase7
│
├── assets
│   └── arquivos de apoio visual do projeto
│
├── backend
│   ├── main.py
│   ├── requirements.txt
│   └── README.md
│
├── docs
│   └── arquivos de documentação, prints e relatório técnico
│
├── iot
│   ├── main.py
│   └── diagram.json
│
├── web
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── contexts
│   │   ├── pages
│   │   ├── services
│   │   ├── styles
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   └── vercel.json
│
└── README.md
```

---

## 🛠️ Tecnologias Utilizadas

### Frontend

* React;
* Vite;
* TypeScript;
* Styled Components;
* React Router;
* Vercel.

### Backend

* Python;
* FastAPI;
* Uvicorn;
* Pydantic;
* Render.

### IoT

* MicroPython;
* Wokwi;
* ESP32;
* DHT22;
* botão para simulação de BPM;
* LEDs para feedback visual;
* Serial Monitor.

### Mobile

* React Native;
* Expo;
* EAS Build;
* APK Android.

---

## ▶️ Como Rodar o Projeto Localmente

### 1. Clonar o repositório

```bash
git clone https://github.com/Shyproust/cardioia-fase7.git
cd cardioia-fase7
```

---

### 2. Rodar o backend localmente

Entre na pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
py -m pip install -r requirements.txt
```

Execute a API:

```bash
py -m uvicorn main:app --reload
```

Acesse:

```bash
http://127.0.0.1:8000
```

Documentação da API:

```bash
http://127.0.0.1:8000/docs
```

---

### 3. Rodar a aplicação Web localmente

Em outro terminal, entre na pasta Web:

```bash
cd web
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

Acesse a URL exibida no terminal, geralmente:

```bash
http://localhost:5173
```

Caso a porta 5173 esteja ocupada, o Vite poderá abrir automaticamente em outra porta, como:

```bash
http://localhost:5174
```

---

### 4. Rodar a simulação IoT

A simulação IoT pode ser acessada diretamente pelo link público do Wokwi:

```bash
https://wokwi.com/projects/466384322237713409
```

Arquivos correspondentes no repositório:

```bash
iot/main.py
iot/diagram.json
```

Para validar a simulação:

* iniciar a simulação no Wokwi;
* observar o Serial Monitor;
* alterar a temperatura do DHT22 ou pressionar o botão de BPM;
* verificar a mudança dos LEDs de risco;
* acompanhar o payload simulado equivalente ao envio para `/api/sensores`.

---

## ⚙️ Configuração da Vercel

A aplicação Web foi publicada na Vercel com as seguintes configurações:

```bash
Framework Preset: Vite
Root Directory: web
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

Variável de ambiente utilizada:

```bash
VITE_API_URL=https://cardioia-backend-0d88.onrender.com
```

O arquivo `vercel.json` foi configurado para suporte a rotas SPA:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## 🧩 Configuração do Backend no Render

O backend foi publicado no Render como um Web Service.

Configurações utilizadas:

```bash
Root Directory: backend
Build Command: pip install -r requirements.txt
Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
```

---

## 📱 Configuração Mobile

A parte mobile deve conter os arquivos obrigatórios:

```bash
app.json
eas.json
```

O arquivo `app.json` deve conter o pacote Android em formato de domínio invertido, por exemplo:

```json
{
  "expo": {
    "name": "CardioIA",
    "slug": "cardioia",
    "version": "1.0.0",
    "android": {
      "package": "com.fiap.cardioia"
    }
  }
}
```

O arquivo `eas.json` deve conter um perfil `preview` para geração do APK:

```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

Comando para geração do APK:

```bash
eas build --platform android --profile preview
```

Após a geração do APK, inserir nesta seção o link do build no dashboard do Expo ou o QR Code correspondente.

---

## 🔬 Simulação IoT com MicroPython

A simulação IoT foi implementada no Wokwi utilizando ESP32 em MicroPython.

A simulação demonstra:

* captura simulada de temperatura e umidade com DHT22;
* geração simulada de batimentos cardíacos por botão;
* classificação local de risco;
* feedback visual por LEDs;
* Serial Monitor com leituras e payload simulado;
* execução em MicroPython;
* link público do projeto Wokwi.

### Mapeamento visual dos LEDs

| LED      | Significado                        |
| -------- | ---------------------------------- |
| Azul     | Conexão simulada com backend/nuvem |
| Verde    | Risco baixo                        |
| Amarelo  | Risco moderado                     |
| Vermelho | Risco alto                         |

Fluxo esperado:

```bash
ESP32 / MicroPython → leitura simulada → classificação de risco → feedback visual → payload simulado → backend/API → dashboard Web
```

---

## 📊 Critérios de Validação

A entrega deve demonstrar:

* aplicação Web publicada e acessível;
* backend publicado e acessível;
* dashboard consumindo dados da API;
* atualização dos dados a partir de envio para `/api/sensores` ou `/api/simulador`;
* documentação da API acessível;
* repositório GitHub organizado;
* `vercel.json` presente;
* pasta `backend` presente;
* pasta `iot` presente;
* arquivos `iot/main.py` e `iot/diagram.json` presentes;
* projeto Wokwi público;
* simulação Wokwi em MicroPython funcionando;
* feedback visual por LEDs;
* Serial Monitor exibindo payload simulado;
* APK gerado via Expo EAS;
* README com links, instruções e evidências;
* relatório técnico em PDF com até 5 páginas;
* vídeo demonstrativo com até 5 minutos.

---

## 🖼️ Evidências e Prints

Inserir nesta seção os prints comprobatórios:

### Deploy da Web na Vercel

```bash
Inserir print do deploy concluído na Vercel.
```

### Aplicação Web em funcionamento

```bash
Inserir print do dashboard da CardioIA publicado na Vercel.
```

### Backend no Render

```bash
Inserir print do deploy concluído no Render.
```

### Documentação da API

```bash
Inserir print da página /docs do FastAPI.
```

### Backend - Modelo Preditivo

```bash
Inserir print do endpoint /api/modelo-preditivo.
```

### Backend - Simulador

```bash
Inserir print da execução do endpoint POST /api/simulador.
```

### Wokwi

```bash
Inserir print da simulação em MicroPython com LEDs e Serial Monitor.
```

### Expo EAS Build

```bash
Inserir print ou link do build APK.
```

---

## 🎥 Vídeo Demonstrativo

O vídeo demonstrativo deve apresentar o fluxo fim-a-fim da solução:

```bash
1. Apresentação da arquitetura da CardioIA
2. Demonstração do Wokwi/MicroPython
3. Demonstração dos LEDs de risco e Serial Monitor
4. Demonstração do backend FastAPI publicado
5. Demonstração da documentação /docs
6. Envio de dados pelo endpoint /api/sensores ou /api/simulador
7. Atualização do dashboard na Vercel
8. Demonstração do APK mobile, se disponível
9. Conclusão sobre a integração da solução
```

Duração máxima:

```bash
5 minutos
```

---


## ✅ Status da Entrega

| Item                        | Status             |
| --------------------------- | ------------------ |
| Web React + Vite            | Concluído          |
| Deploy na Vercel            | Concluído          |
| `vercel.json`               | Concluído          |
| Backend Python/FastAPI      | Concluído          |
| Deploy do backend no Render | Concluído          |
| Integração Web + Backend    | Concluído          |
| Lógica conceitual da Fase 6 | Concluído          |
| Endpoints adicionais da API | Concluído          |
| Wokwi/MicroPython           | Concluído          |
| Feedback visual por LEDs    | Concluído          |
| Serial Monitor no Wokwi     | Concluído          |
| Mobile Expo/APK             | Em desenvolvimento |
| README                      | Em desenvolvimento |
| Relatório técnico           | Em desenvolvimento |
| Vídeo demonstrativo         | Em desenvolvimento |

---

## 📌 Observações sobre o MVP

Este projeto representa um MVP funcional da plataforma CardioIA.

Alguns módulos foram representados de forma simulada para fins acadêmicos:

* os pacientes utilizados são fictícios;
* os dados clínicos são sintéticos e não representam pacientes reais;
* o modelo preditivo foi representado por uma função interpretável de cálculo de score de risco;
* a lógica de risco foi inspirada conceitualmente na Fase 6, que trabalhava com previsão de pico de risco;
* a camada LLM/conversacional foi representada por recomendações textuais automatizadas;
* os sensores foram simulados em ambiente Wokwi/MicroPython;
* a comunicação entre IoT e backend pode ser demonstrada conceitualmente ou por envio manual equivalente via endpoint `/api/sensores`;
* o endpoint `/api/simulador` permite gerar leituras sintéticas automaticamente para demonstração.

A estrutura foi organizada para permitir evolução futura com banco de dados, autenticação real, integração direta com dispositivos IoT e modelos de IA mais avançados.

---

## 📋 Licença

Este projeto acadêmico segue o modelo de documentação institucional da FIAP para organização de trabalhos e projetos da Graduação ON em Inteligência Artificial.

Modelo de referência:

```bash
https://github.com/SabrinaOtoni/TEMPLATE-FIAP-GRAD-ON-IA
```

FIAP - Faculdade de Informática e Administração Paulista.

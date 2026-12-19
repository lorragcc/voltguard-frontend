## 🔋 VoltGuard — EV Battery Health ML (Front-End)

Interface web modular em **HTML5, CSS3 e JavaScript (ES6+)** para envio de telemetria operacional do BMS veicular e diagnóstico preditivo do Estado de Saúde (*State of Health* — $\text{SoH}$) de baterias **LFP ($\text{LiFePO}_4$) em Veículos Elétricos ($\text{EV}$)**.

- **Repositório Back-End (API REST & ML):** [`voltguard-backend`](https://github.com/lorragcc/voltguard-backend)

---

## 1. Motivação Técnica e Indicadores BMS Veiculares

Devido ao platô plano da curva de tensão ($\text{OCV}$) das células $\text{LiFePO}_4$ entre $20\%$ e $80\%$ de carga ($3,20\text{ V}$ a $3,35\text{ V}$), o diagnóstico preventivo ($\text{SoH} < 85,0\%$) avalia $6$ indicadores operacionais do BMS do veículo elétrico:

| Atributo | Unidade | Faixa Física | Descrição Operacional |
| :--- | :--- | :--- | :--- |
| **`cycle_count`** | $\text{ciclos}$ | $[0;\; 5000]$ | Contagem acumulada de ciclos equivalentes do *pack* |
| **`battery_temp_c`** | $^\circ\text{C}$ | $[-30,0;\; 90,0]$ | Temperatura média operacional registrada pelo BMS |
| **`internal_resistance_mohm`** | $\text{m}\Omega$ | $[1,0;\; 250,0]$ | Resistência interna ôhmica/polarização do *pack* |
| **`fast_charge_pct`** | $\%$ | $[0,0;\; 100,0]$ | Percentual de sessões em recarga rápida DC |
| **`avg_c_rate`** | $\text{C-rate}$ | $[0,01;\; 5,00]$ | Taxa média de corrente normalizada pela capacidade |
| **`depth_of_discharge_pct`** | $\%$ | $[5,0;\; 100,0]$ | Profundidade média de descarga ($\text{DoD}$) por ciclo |

---

## 2. Estrutura Modular do Projeto

Todos os arquivos foram estruturados abaixo de $100$ linhas, aplicando **Separação de Responsabilidades (SoC)**:

```text
voltguard-frontend/
├── README.md            # Documentação e guia de execução
├── index.html           # Estrutura semântica do painel VoltGuard e modal de edição
├── css/
│   ├── layout.css       # Variáveis globais, reset, navbar e grid
│   ├── form.css         # Cards (.card-box), ícones, inputs e botões
│   ├── result.css       # Painel de diagnóstico, badges e alertas
│   └── table.css        # Tabela (.data-table), ações por linha e modal escuro
└── js/
    ├── config.js        # URL base da API e presets operacionais EV
    ├── api.js           # Chamadas assíncronas (Fetch API: POST, GET, PUT, DELETE)
    ├── ui.js            # Manipulação do DOM, badges e renderização do histórico
    ├── modal.js         # Controle do modal de edição e recálculo preditivo
    └── main.js          # Inicialização e delegação de eventos da página
```

---

## 3. Integração com a API Back-End

Configurada em `js/config.js` (`API_BASE_URL = "http://127.0.0.1:5000/api/v1"`):

- **`POST /api/v1/predict`:** Envia os $6$ indicadores BMS e recebe o diagnóstico (`healthy` ou `degraded`) e a probabilidade de degradação.
- **`GET /api/v1/predictions`:** Lista os $20$ diagnósticos mais recentes persistidos no SQLite.
- **`PUT /api/v1/predictions/{id}`:** Atualiza a telemetria de um registro existente e recalcula o estado de saúde no modelo `.pkl`.
- **`DELETE /api/v1/predictions/{id}`:** Remove um diagnóstico específico da tabela histórica.

---

## 4. Como Executar Localmente

1. Garanta que o back-end **`voltguard-backend`** esteja ativo em `http://127.0.0.1:5000`:

   ```bash
   python app.py
   ```

2. Inicie o servidor do front-end (**`voltguard-frontend`**) na porta `5500` abrindo o `index.html` com a extensão **Live Server** do VS Code ou via terminal:

   ```bash
   python -m http.server 5500 --bind 127.0.0.1
   ```

   Acesse em `http://127.0.0.1:5500`.

3. Teste os diagnósticos e a persistência:
   * Use os *presets* **"Simular EV Saudável"** e **"Simular EV Degradado"** no cabeçalho para cargas rápidas.
   * **Edite manualmente os parâmetros do pack LFP** diretamente no formulário antes de clicar em **Diagnosticar Estado de Saúde (SoH)** para validar as restrições físicas do back-end:
     * **Ciclos Acumulados** (`0–5000`)
     * **Temperatura Média** (`-30 a 90 °C`)
     * **Resistência Interna** (`1–250 mOhm`)
     * **Recarga Rápida DC** (`0–100 %`)
     * **Taxa Média C-Rate** (`0.01–5.0 C`)
     * **Profundidade Descarga** (`5–100 %`)
   * Confira também a edição via modal (`✏️ Editar`) e a exclusão individual (`Excluir`) no histórico.
## ⚡ VoltGuard — EV Battery Health ML (Front-End)

Interface web modular em **HTML5, CSS3 e JavaScript (ES6+)** para envio de telemetria operacional do BMS veicular e diagnóstico preditivo do Estado de Saúde (*State of Health* — $\text{SoH}$) de baterias **LFP ($\text{LiFePO}_4$) em Veículos Elétricos ($\text{EV}$)**.

- **Repositório Back-End (API REST & ML):** [`voltguard-backend`](https://github.com/lorragcc/voltguard-backend)

---

## 1. Motivação Técnica e Indicadores BMS Veiculares

Devido ao platô plano da curva de tensão ($\text{OCV}$) das células $\text{LiFePO}_4$ entre $20\%$ e $80\%$ de carga ($3,20\text{ V}$ a $3,35\text{ V}$), o diagnóstico preventivo ($\text{SoH} < 85,0\%$) avalia $6$ indicadores operacionais do BMS do veículo elétrico:

| Atributo | Unidade | Faixa Física | Descrição Operacional |
| :--- | :--- | :--- | :--- |
| **`cycle_count`** | $\text{ciclos}$ | $[0;\; 5000]$ | Contagem acumulada de ciclos equivalentes do *pack* |
| **`battery_temp_c`** | $^\circ\text{C}$ | $[-30,0;\; 90,0]$ | Temperatura média operacional registrada pelo BMS |
| **`internal_resistance_mohm`** | $\text{m}\Omega$ | $[1,0;\; 250,0]$ | Resistência interna ôhmica/polarização do *pack* |
| **`fast_charge_pct`** | $\%$ | $[0,0;\; 100,0]$ | Percentual de sessões em recarga rápida DC |
| **`avg_c_rate`** | $\text{C-rate}$ | $[0,01;\; 5,00]$ | Taxa média de corrente normalizada pela capacidade |
| **`depth_of_discharge_pct`** | $\%$ | $[5,0;\; 100,0]$ | Profundidade média de descarga ($\text{DoD}$) por ciclo |

---

## 2. Estrutura Modular do Projeto

Todos os arquivos foram estruturados abaixo de $100$ linhas, aplicando **Separação de Responsabilidades (SoC)**:

```text
voltguard-frontend/
├── README.md            # Documentação e guia de execução
├── index.html           # Estrutura semântica do painel VoltGuard e modal de edição
├── css/
│   ├── layout.css       # Variáveis globais, reset, navbar e grid
│   ├── form.css         # Cards (.card-box), ícones, inputs e botões
│   ├── result.css       # Painel de diagnóstico, badges e alertas
│   └── table.css        # Tabela (.data-table), ações por linha e modal escuro
└── js/
    ├── config.js        # URL base da API e presets operacionais EV
    ├── api.js           # Chamadas assíncronas (Fetch API: POST, GET, PUT, DELETE)
    ├── ui.js            # Manipulação do DOM, badges e renderização do histórico
    ├── modal.js         # Controle do modal de edição e recálculo preditivo
    └── main.js          # Inicialização e delegação de eventos da página
```

---

## 3. Integração com a API Back-End

Configurada em `js/config.js` (`API_BASE_URL = "http://127.0.0.1:5000/api/v1"`):

- **`POST /api/v1/predict`:** Envia os $6$ indicadores BMS e recebe o diagnóstico (`healthy` ou `degraded`) e a probabilidade de degradação.
- **`GET /api/v1/predictions`:** Lista os $20$ diagnósticos mais recentes persistidos no SQLite.
- **`PUT /api/v1/predictions/{id}`:** Atualiza a telemetria de um registro existente e recalcula o estado de saúde no modelo `.pkl`.
- **`DELETE /api/v1/predictions/{id}`:** Remove um diagnóstico específico da tabela histórica.

---

## 4. Como Executar Localmente

1. Garanta que o back-end **`voltguard-backend`** esteja ativo em `http://127.0.0.1:5000` (`python app.py`).
2. Abra `index.html` com a extensão **Live Server** do VS Code (`http://127.0.0.1:5500`) ou via `python -m http.server 5500`.
3. Utilize os *presets* **"Simular EV Saudável"** e **"Simular EV Degradado"** no cabeçalho para testar as predições, a edição via modal (`✏️ Editar`) e a exclusão individual (`Excluir`).

const DOM = {
  form: document.getElementById("predictForm"),
  resultPlaceholder: document.getElementById("resultPlaceholder"),
  resultBox: document.getElementById("resultBox"),
  statusBadge: document.getElementById("statusBadge"),
  statusDescription: document.getElementById("statusDescription"),
  probValue: document.getElementById("probValue"),
  probBar: document.getElementById("probBar"),
  errorAlert: document.getElementById("errorAlert"),
  historyBody: document.getElementById("historyBody"),
};

let historicoCache = [];

function preencherFormulario(formEl, valores) {
  Object.entries(valores).forEach(([campo, valor]) => {
    const input = formEl.elements[campo];
    if (input) input.value = valor;
  });
}

function exibirResultado(dados) {
  DOM.errorAlert.classList.add("hidden");
  DOM.resultPlaceholder.classList.add("hidden");
  DOM.resultBox.classList.remove("hidden");

  const isDegraded = dados.prediction_label === "degraded";
  const pct = (dados.probability_degraded * 100).toFixed(1);

  DOM.statusBadge.textContent = isDegraded
    ? "DEGRADADA (ALERTA DE MANUTENÇÃO)"
    : "SAUDÁVEL (OPERAÇÃO NOMINAL)";
  DOM.statusBadge.className = `badge ${isDegraded ? "degraded" : "healthy"}`;

  DOM.statusDescription.textContent = isDegraded
    ? "Alerta preventivo: o histórico térmico, de ciclagem e recarga rápida indica SoH inferior a 85% no veículo elétrico. Recomenda-se inspeção do pack."
    : "Estado nominal: o pack de baterias LiFePO4 do veículo elétrico opera dentro da janela esperada de retenção de capacidade (SoH >= 85%).";

  DOM.probValue.textContent = `${pct}\%`; DOM.probBar.style.width = `${pct}%`;
  DOM.probBar.style.backgroundColor = isDegraded ? "#f59e0b" : "#10b981";
}

function exibirErro(mensagem) {
  DOM.errorAlert.textContent = mensagem;
  DOM.errorAlert.classList.remove("hidden");
}

function renderizarHistorico(lista) {
  historicoCache = lista;
  DOM.historyBody.innerHTML = lista
    .map((item) => {
      const pct = (item.probability_degraded * 100).toFixed(1);
      return `<tr>
        <td>#${item.id}</td>
        <td><span class="pill ${item.prediction_label}">${item.prediction_label.toUpperCase()}</span></td>
        <td>${pct}%</td>
        <td>${item.cycle_count}</td>
        <td>${item.battery_temp_c}</td>
        <td>${item.internal_resistance_mohm}</td>
        <td>${item.fast_charge_pct}%</td>
        <td>${item.avg_c_rate}</td>
        <td>${item.depth_of_discharge_pct}%</td>
        <td class="actions-cell">
          <button type="button" class="btn-sm btn-warning" data-edit="${item.id}">✏️ Editar</button>
          <button type="button" class="btn-sm btn-danger" data-delete="${item.id}">Excluir</button>
        </td>
      </tr>`;
    })
    .join("");
}

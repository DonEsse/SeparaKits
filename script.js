function calcular() {
  const kits = parseInt(document.getElementById("kits").value);
  const resultado = document.getElementById("resultado");

  if (isNaN(kits) || kits <= 0) {
      resultado.innerHTML = "<p style='color:red'>Digite um número válido!</p>";
      return;
  }

  // Cada kit = 1 equipamento
  const equipamentos = kits;
  const antenas = kits; // 1 antena por equipamento
  const lnbf = kits; // 1 LNBF por equipamento
  const conectores = kits * 2; // 2 conectores por kit
  const caixasCabo = Math.floor(kits / 5); // Apenas múltiplos de 5

  // Metragem total (20 metros por kit)
  const metrosCabo = kits * 20;

  // Monta o resultado dinamicamente
  let texto = `
      <p>📺 Equipamentos: <b>${equipamentos}</b></p>
      <p>📡 Antenas: <b>${antenas}</b></p>
      <p>📶 LNBF: <b>${lnbf}</b></p>
      <p>🔌 Conectores: <b>${conectores}</b></p>
      <p>🧵 Metragem de Cabo: <b>${metrosCabo} metros</b></p>
  `;

  // Só mostra as caixas se houver pelo menos 1 completa
  if (caixasCabo >= 1) {
      texto += `<p>📦 Caixas de Cabo: <b>${caixasCabo}</b></p>`;
  }

  resultado.innerHTML = texto;
}

// Alternar tema
const btnToggle = document.getElementById('toggle-theme');
btnToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  document.body.classList.toggle('light-theme');

  // Troca ícone do botão
  if (document.body.classList.contains('dark-theme')) {
    btnToggle.textContent = "🌙";
  } else {
    btnToggle.textContent = "☀️";
  }
});

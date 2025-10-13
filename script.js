function calcular() {
  const kits = parseInt(document.getElementById("kits").value);
  const resultado = document.getElementById("resultado");

  if (isNaN(kits) || kits <= 0) {
      resultado.innerHTML = "<p style='color:red'>Digite um número válido!</p>";
      resultado.classList.add("mostrar");
      return;
  }

  const equipamentos = kits;
  const antenas = kits;
  const conectores = kits * 2;
  const caixasCabo = Math.floor(kits / 5);
  const metrosCabo = kits * 20;

  let texto = `
      <p>📺 Equipamentos: <b>${equipamentos}</b></p>
      <p>📡 Antenas: <b>${antenas}</b></p>
      <p>🔌 Conectores: <b>${conectores}</b></p>
      <p>🧵 Metragem de Cabo: <b>${metrosCabo} metros</b></p>
  `;

  if (caixasCabo >= 1) {
      texto += `<p>📦 Caixas de Cabo: <b>${caixasCabo}</b></p>`;
  }

  resultado.innerHTML = texto;

  // Ativa animação do resultado
  resultado.classList.remove("mostrar");
  void resultado.offsetWidth; // Reinicia o CSS animation
  resultado.classList.add("mostrar");
}

// Alternar tema
const btnToggle = document.getElementById('toggle-theme');
btnToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  document.body.classList.toggle('light-theme');

  if (document.body.classList.contains('dark-theme')) {
    btnToggle.textContent = "🌙";
  } else {
    btnToggle.textContent = "☀️";
  }
});

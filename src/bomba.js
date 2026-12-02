// Regras da bomba. Os limites vêm dos critérios de aceitação das issues.
const LIGA_ABAIXO_DE = 30;
const DESLIGA_ACIMA_DE = 75;

function decidirBomba(umidade, estavaLigada) {
  if (umidade < LIGA_ABAIXO_DE) return true;
  if (umidade > DESLIGA_ACIMA_DE) return false;
  return estavaLigada; // entre os limites, continua como estava
}

if (typeof module !== 'undefined') module.exports = { decidirBomba };

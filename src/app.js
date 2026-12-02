const controle = document.querySelector('#controle');
let ligada = false;

function atualizar() {
  const umidade = Number(controle.value);
  const antes = ligada;
  ligada = decidirBomba(umidade, ligada);
  document.querySelector('#umidade').textContent = umidade + '%';
  document.querySelector('#bomba').textContent = ligada ? 'Bomba ligada' : 'Bomba desligada';
  document.querySelector('#bomba').className = ligada ? 'ligada' : 'desligada';
  if (antes !== ligada && typeof registrar === 'function') registrar(umidade, ligada);
}

controle.addEventListener('input', atualizar);
atualizar();

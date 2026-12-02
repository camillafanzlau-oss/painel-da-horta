// Guarda na tela cada vez que a bomba liga ou desliga.
function registrar(umidade, ligada) {
  const item = document.createElement('li');
  const hora = new Date().toLocaleTimeString('pt-BR');
  item.textContent = `${hora}: bomba ${ligada ? 'ligou' : 'desligou'} com ${umidade}% de umidade`;
  document.querySelector('#historico').prepend(item);
}

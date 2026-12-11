const button = document.querySelector('#finish');
const toast = document.querySelector('#toast');
let finished = false;

button.addEventListener('click', () => {
  if (finished) {
    toast.textContent = 'Atividade já finalizada. Você pode continuar explorando a cidade.';
    return;
  }
  finished = true;
  button.textContent = 'FINALIZADO';
  button.classList.add('finished');
  toast.textContent = 'Atividade finalizada! Você pode continuar explorando a cidade.';
});

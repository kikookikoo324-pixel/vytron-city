const button = document.querySelector('#finish');
const toast = document.querySelector('#toast');
let finished = false;
button.addEventListener('click', () => {
  if (finished) {
    toast.textContent = 'Atividade demonstrativa já finalizada. Continue explorando!';
    return;
  }
  finished = true;
  button.textContent = 'FINALIZADO';
  button.classList.add('finished');
  toast.textContent = 'Atividade demonstrativa finalizada!';
});

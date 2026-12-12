const panel = document.querySelector('#missions-panel');
const toast = document.querySelector('#toast');
const toggle = document.querySelector('#missions-toggle');
const close = document.querySelector('#missions-close');
const start = document.querySelector('#mission-start');
const distanceText = document.querySelector('#mission-distance');
const description = document.querySelector('#mission-description');
const cash = document.querySelector('#cash');

let active = false;
let completed = false;
let balance = 0;
const destination = { x: -240, z: 120 }; // Hospital no mapa atual.

toggle.addEventListener('click', () => { panel.hidden = !panel.hidden; });
close.addEventListener('click', () => { panel.hidden = true; });

start.addEventListener('click', () => {
  if (completed) {
    toast.textContent = 'Você já concluiu esta missão demonstrativa.';
    return;
  }
  active = true;
  start.textContent = 'MISSÃO EM ANDAMENTO';
  start.disabled = true;
  description.textContent = 'Vá até o marcador verde no Hospital. A distância será atualizada enquanto você anda ou dirige.';
  distanceText.textContent = 'Missão iniciada — destino: Hospital';
  toast.textContent = 'Missão iniciada! Vá até o marcador verde no Hospital.';
  panel.hidden = false;
});

window.addEventListener('vytron:position', (event) => {
  if (!active || completed) return;
  const { x, z } = event.detail;
  const distance = Math.hypot(destination.x - x, destination.z - z);
  distanceText.textContent = `Distância até o Hospital: ${Math.round(distance)} m`;
  if (distance < 18) {
    completed = true;
    active = false;
    balance += 250;
    cash.textContent = `$ ${balance}`;
    description.textContent = 'Encomenda entregue! Missão concluída.';
    distanceText.textContent = 'CONCLUÍDA — recompensa recebida: $250 fictícios.';
    start.textContent = 'MISSÃO CONCLUÍDA';
    toast.textContent = 'Entrega concluída! Você recebeu $250 fictícios.';
  }
});

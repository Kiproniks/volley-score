const cells = document.querySelectorAll('.court button');
const players = ['Связующий', 'Доигровщик 1', 'Центральный 1', 'Диагональный', 'Доигровщик 2', 'Центральный 2'];
const zones = [4, 3, 2, 5, 6, 1];
let step = 0;
let selected = 0;
let tips = [];
let message = 'Загружаем подсказки…';

function draw() {
  document.querySelector('#step').textContent = (step + 1) + ' из 6';

  cells.forEach((cell, i) => {
    const zone = zones[i];
    // После перехода в зону 1 приходит игрок из зоны 2 и так далее по кругу.
    const player = (zone - 1 + step) % 6;
    cell.querySelector('span').textContent = players[player];
    cell.classList.toggle('selected', player === selected);
    cell.onclick = () => {
      selected = player;
      draw();
    };

    if (player === selected) {
      const front = zone >= 2 && zone <= 4;
      const next = zone === 1 ? 6 : zone - 1;
      document.querySelector('h2').textContent = players[player] + ' · Зона ' + zone + ' → ' + next;
      document.querySelector('#hint').textContent = tips.length ? tips[player][front ? 0 : 1] : message;
    }
  });
}

document.querySelector('#next').onclick = () => {
  step = (step + 1) % 6;
  draw();
};

document.querySelector('#back').onclick = () => {
  step = (step + 5) % 6;
  draw();
};

async function loadTips() {
  try {
    const response = await fetch('https://api.github.com/repos/Kiproniks/volley-score/contents/tips.json', {
      headers: { Accept: 'application/vnd.github.raw+json' }
    });
    if (!response.ok) throw new Error('Ошибка ' + response.status);
    tips = await response.json();
  } catch (error) {
    message = 'Подсказки недоступны. Переходы работают без интернета.';
  }
  draw();
}

draw();
loadTips();

const court = document.querySelector('#court');
const role = document.querySelector('#role');
const before = document.querySelector('#before');
const after = document.querySelector('#after');
const names = ['С', 'Д1', 'Ц1', 'Д', 'Д2', 'Ц2'];

// Координаты центров зон в процентах от ширины и высоты площадки.
const zones = {
  1: [83, 74], 2: [83, 22], 3: [50, 22],
  4: [17, 22], 5: [17, 74], 6: [50, 74]
};

let step = 0;
let attack = false;

function draw() {
  document.querySelector('#step').textContent = 'Расстановка ' + (step + 1) + ' из 6';
  before.classList.toggle('active', !attack);
  after.classList.toggle('active', attack);

  names.forEach((name, i) => {
    const player = court.querySelectorAll('button')[i];
    // При каждом переходе номер зоны уменьшается, после 1 идёт 6.
    const zone = (i - step + 6) % 6 + 1;
    const front = zone >= 2 && zone <= 4;
    let place = zones[zone];
    let hint = 'На приёме сохраняй порядок до удара подающего. Следующая зона при переходе — ' + (zone === 1 ? 6 : zone - 1) + '.';

    if (attack) {
      if (name === 'С') {
        place = [66, 12];
        hint = 'Если первый мяч принял партнёр, выходи к сетке между зонами 2 и 3 для второй передачи.';
      } else if (name === 'Д') {
        place = front ? [87, 28] : zones[1];
        hint = front ? 'Готовься атаковать справа из зоны 2.' : 'Готовься атаковать из зоны 1 с разбега за трёхметровой линией.';
      } else if (name === 'Д1' || name === 'Д2') {
        place = front ? zones[4] : zones[6];
        hint = front ? 'После приёма откройся для атаки слева в зоне 4.' : 'Займи зону 6. Для атаки с задней линии отталкивайся за трёхметровой линией.';
      } else {
        place = front ? [43, 24] : zones[5];
        hint = front ? 'Выходи к центру сетки в зону 3 для быстрой атаки.' : 'Сместись в зону 5 для страховки партнёров.';
      }
    }

    player.style.left = place[0] + '%';
    player.style.top = place[1] + '%';
    player.classList.toggle('chosen', i === role.selectedIndex);
    if (i === role.selectedIndex) {
      const line = front ? 'передняя' : 'задняя';
      document.querySelector('#position').textContent = 'Старт в зоне ' + zone + ' · ' + line + ' линия';
      document.querySelector('#hint').textContent = hint;
    }
  });
}

names.forEach((name, i) => {
  const button = document.createElement('button');
  button.textContent = name;
  button.title = role.options[i].textContent;
  button.addEventListener('click', () => {
    role.selectedIndex = i;
    draw();
  });
  court.append(button);
});

function changeStep(direction) {
  step = (step + direction + 6) % 6;
  attack = false;
  draw();
}

role.addEventListener('change', draw);
before.addEventListener('click', () => { attack = false; draw(); });
after.addEventListener('click', () => { attack = true; draw(); });
document.querySelector('#prev').addEventListener('click', () => changeStep(-1));
document.querySelector('#next').addEventListener('click', () => changeStep(1));
document.querySelector('#rotate').addEventListener('click', () => changeStep(1));
draw();

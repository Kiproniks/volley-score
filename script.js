const teams = document.querySelectorAll('input');
const scores = document.querySelectorAll('strong');
const buttons = document.querySelectorAll('.point');
const undo = document.querySelector('#undo');
const rallies = [];

// 0 — розыгрыш выиграла первая команда, 1 — вторая.
function showScore() {
  let points = [0, 0];
  const sets = [0, 0];
  let winner = -1;

  rallies.forEach(team => {
    points[team]++;
    const limit = sets[0] + sets[1] === 2 ? 15 : 25;
    const opponent = 1 - team;

    if (points[team] >= limit && points[team] - points[opponent] >= 2) {
      sets[team]++;
      if (sets[team] === 2) {
        winner = team;
      } else {
        points = [0, 0];
      }
    }
  });

  scores[0].textContent = points[0];
  scores[1].textContent = points[1];
  document.querySelector('#sets').textContent = 'По партиям ' + sets[0] + ' : ' + sets[1];
  const status = document.querySelector('#status');
  if (winner === -1) {
    status.textContent = 'Партия ' + (sets[0] + sets[1] + 1);
  } else {
    status.textContent = 'Победа — ' + teams[winner].value;
  }
  undo.disabled = rallies.length === 0;
  buttons.forEach(button => {
    button.disabled = winner !== -1;
  });
}

buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    rallies.push(index);
    showScore();
  });
});

teams.forEach(team => {
  team.addEventListener('change', () => {
    team.value = team.value.trim() || team.defaultValue;
    showScore();
  });
});

undo.addEventListener('click', () => {
  rallies.pop();
  showScore();
});

document.querySelector('#reset').addEventListener('click', () => {
  if (confirm('Сбросить счёт и начать новый матч?')) {
    rallies.length = 0;
    showScore();
  }
});

showScore();

const weather = document.querySelector('#weather');
const refresh = document.querySelector('#refresh');

async function loadWeather() {
  refresh.disabled = true;
  weather.textContent = 'Загружаем погоду…';
  try {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=55.75&longitude=37.62'
      + '&current=temperature_2m,wind_speed_10m,precipitation&wind_speed_unit=ms';
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('Ошибка ' + response.status);
    const data = await response.json();
    const now = data.current;
    weather.textContent = `Москва · ${now.temperature_2m} °C · Ветер ${now.wind_speed_10m} м/с · Осадки ${now.precipitation} мм`;
  } catch (error) {
    weather.textContent = 'Не удалось загрузить погоду. Попробуйте ещё раз.';
  }
  refresh.disabled = false;
}

refresh.addEventListener('click', loadWeather);
loadWeather();

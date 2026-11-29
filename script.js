let game = {
  startTime: null,
  stopTime: null,
  seconds: null,
  bestSeconds: null,
  isPlaying: false,
  displayArea: document.getElementById('display-area'),
  bestRecordArea: document.getElementById('best-record'),

  start: function () {
    if (game.isPlaying === true) {
      return;
    }
    game.isPlaying = true;
    game.startTime = Date.now();
    game.displayArea.innerText = '計測中...（10秒数えてストップ！）';
  },

  stop: function () {
    if (game.isPlaying === false) {
      return;
    }
    game.isPlaying = false;
    game.stopTime = Date.now();
    game.seconds = (game.stopTime - game.startTime) / 1000;

    if (game.seconds === 10) {
      game.displayArea.innerText = game.seconds + '秒でした！神業！10秒ピッタリです！';
    } else if (9.5 <= game.seconds && game.seconds <= 10.5) {
      game.displayArea.innerText = game.seconds + '秒でした！すごい！ニアピン賞！';
    } else {
      game.displayArea.innerText = game.seconds + '秒でした！残念！もう一度挑戦しよう。';
    }

    // 自己ベスト（10秒に一番近い記録）の判定
    let currentDiff = game.seconds - 10;
    if (currentDiff < 0) {
      currentDiff = currentDiff * -1;
    }

    if (game.bestSeconds === null) {
      game.bestSeconds = game.seconds;
      game.bestRecordArea.innerText = '自己ベスト：' + game.bestSeconds + '秒';
    } else {
      let bestDiff = game.bestSeconds - 10;
      if (bestDiff < 0) {
        bestDiff = bestDiff * -1;
      }
      if (currentDiff < bestDiff) {
        game.bestSeconds = game.seconds;
        game.bestRecordArea.innerText = '自己ベスト：' + game.bestSeconds + '秒';
      }
    }
  }
};

const startButton = document.getElementById('start-button');
const stopButton = document.getElementById('stop-button');

startButton.addEventListener(
  'click',
  function () {
    game.start();
  }
);

stopButton.addEventListener(
  'click',
  function () {
    game.stop();
  }
);
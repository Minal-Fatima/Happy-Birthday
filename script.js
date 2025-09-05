const cake = document.getElementById('cake');
const gameCanvas = document.getElementById('gameCanvas');
const scoreDisplay = document.getElementById('score');

let cakeX = 200;
let score = 0;
const maxCandles = 25;

// Move cake with arrow keys
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' && cakeX > 0) {
    cakeX -= 20;
  }
  if (e.key === 'ArrowRight' && cakeX < gameCanvas.offsetWidth - cake.offsetWidth) {
    cakeX += 20;
  }
  cake.style.left = cakeX + 'px';
});

// Falling candles
function createCandle() {
  const candle = document.createElement('div');
  candle.classList.add('candle-falling');
  candle.style.left = Math.random() * (gameCanvas.offsetWidth - 20) + 'px';
  candle.style.top = '0px';
  gameCanvas.appendChild(candle);

  let fallInterval = setInterval(() => {
    let candleTop = parseInt(candle.style.top);
    candle.style.top = candleTop + 5 + 'px';

    const cakeRect = cake.getBoundingClientRect();
    const candleRect = candle.getBoundingClientRect();

    // Collision detection (more forgiving)
    if (
      candleRect.bottom >= cakeRect.top &&
      candleRect.top <= cakeRect.bottom &&
      candleRect.right >= cakeRect.left &&
      candleRect.left <= cakeRect.right
    ) {
      score++;
      scoreDisplay.textContent = `✨ Candles: ${score} / ${maxCandles} ✨`;
      candle.remove();
      clearInterval(fallInterval);

      if (score === maxCandles) {
        clearInterval(candleInterval);
        const fallingCandles = document.querySelectorAll(".candle-falling");
        fallingCandles.forEach(c => c.remove());

        // Optional: play celebration music here
        // Redirect to Happy Birthday page
        window.location.href = "celebration.html";
      }
    }

    // Remove candle if it falls beyond canvas
    if (candleTop > gameCanvas.offsetHeight - 30) {
      candle.remove();
      clearInterval(fallInterval);
    }
  }, 50);
}

// Start candle generation
const candleInterval = setInterval(createCandle, 1500);
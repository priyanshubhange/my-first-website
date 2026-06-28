let count = 0;

const counterDisplay = document.getElementById('counter-display');
const decreaseBtn = document.getElementById('decrease-btn');
const increaseBtn = document.getElementById('increase-btn');

// --- NEW ELEMENT ---
// Grab the counter card container using its class name
const counterCard = document.querySelector('.counter-card');

function updateDisplay() {
  counterDisplay.textContent = count;

  // Check the count and change the CARD background color
  if (count > 0) {
    // If positive: add green background, remove red background
    counterCard.classList.add('bg-positive');
    counterCard.classList.remove('bg-negative');
  } 
  else if (count < 0) {
    // If negative: add red background, remove green background
    counterCard.classList.add('bg-negative');
    counterCard.classList.remove('bg-positive');
  } 
  else {
    // If exactly 0: remove both classes so it reverts to standard white
    counterCard.classList.remove('bg-positive');
    counterCard.classList.remove('bg-negative');
  }
}

// (Keep your increaseBtn and decreaseBtn event listeners exactly the same below)
increaseBtn.addEventListener('click', function() {
  count = count + 1;
  updateDisplay();
});

decreaseBtn.addEventListener('click', function() {
  count = count - 1;
  updateDisplay();
});
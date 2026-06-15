let count = 0; // Initialize count variable

const display = document.getElementById('display');
const increaseBtn = document.getElementById('increaseBtn');
const decreaseBtn = document.getElementById('decreaseBtn');
const resetBtn = document.getElementById('resetBtn');

// Function to update the displayed count
function updateDisplay() {
    display.textContent = count;
}

// Event listeners for buttons
increaseBtn.addEventListener('click', () => {
    count += 1; // Increase count by 1
    updateDisplay(); // Update the display
});

decreaseBtn.addEventListener('click', () => {
    count -= 1; // Decrease count by 1
    updateDisplay(); // Update the display
});
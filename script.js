// 1. Get the HTML elements we want JavaScript to control
const timeDisplay = document.getElementById("time-display");
const startButton = document.getElementById("start-button");

// 2. Variables to remember the timer state
let secondsStudied = 0;
let timerInterval = null;
let isRunning = false;

// 3. Turn seconds into HH:MM:SS format
function formatTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0")
    );
}

// 4. Update what the user sees on screen
function updateDisplay() {
    timeDisplay.textContent = formatTime(secondsStudied);
}

// 5. Start or pause the timer when the button is clicked
function toggleTimer() {
    if (isRunning === false) {
        // Start the timer
        isRunning = true;
        startButton.textContent = "Pause";

        timerInterval = setInterval(function () {
            secondsStudied++;
            updateDisplay();
        }, 1000);

    } else {
        // Pause the timer
        isRunning = false;
        startButton.textContent = "Start";

        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// 6. Listen for clicks on the button
startButton.addEventListener("click", toggleTimer);

// 7. Show the starting time
updateDisplay();
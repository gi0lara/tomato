let workTime = 25 * 60;
let breakTime = 5 * 60;
let timeLeft = workTime;
let isRunning = false;
let isWork = true;
let interval = null;

/* Pomodoro */
function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    document.getElementById("timer").textContent =
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startPomodoro() {
    if (isRunning) return;
    isRunning = true;

    interval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(interval);
            isRunning = false;
            playSound();
            switchMode();
        }
    }, 1000);
}

function pausePomodoro() {
    clearInterval(interval);
    isRunning = false;
}

function resetPomodoro() {
    clearInterval(interval);
    isRunning = false;
    isWork = true;
    timeLeft = workTime;
    document.getElementById("estado").textContent = "Trabajo";
    updateDisplay();
}

function switchMode() {
    isWork = !isWork;
    timeLeft = isWork ? workTime : breakTime;
    document.getElementById("estado").textContent =
        isWork ? "Trabajo" : "Descanso";
    updateDisplay();
}

function playSound() {
    const audio = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");
    audio.play();
}

/* Checklist */
function addTask() {
    const input = document.getElementById("taskInput");
    if (!input.value.trim()) return;

    const li = document.createElement("li");
    li.classList.add("task-item");

    li.innerHTML = `
        <label>
            <input type="checkbox">
            <span>${input.value}</span>
        </label>
        <button class="delete-btn" onclick="removeTask(this)">✕</button>
    `;

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

function removeTask(button) {
    button.parentElement.remove();
}

updateDisplay();

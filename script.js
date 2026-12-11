
// REQUIREMENT 1: Creates a function that tracks the current day and time.
function updateDateTime() {
  const currentDate = new Date();

  // Converts the current date and time into readable text.
  const formattedDate = currentDate.toLocaleString();

  // Displays the current date and time on the webpage.
  const dateDisplay = document.getElementById("currentDateTime");

  if (dateDisplay) {
    dateDisplay.textContent = formattedDate;
  }
}

// REQUIREMENT 2: Calls the date and time function.
updateDateTime();

// REQUIREMENT 3: Uses setInterval to update the time every second.
setInterval(updateDateTime, 1000);


// REQUIREMENT 4: Creates an alert using JavaScript.
function showWelcomeAlert() {
  alert("Welcome to the International Ghosts and Aliens Club! Stay curious!");
}


// REQUIREMENT 5: Converts a number into text using String().
function convertNumberToText(number) {
  const numberAsText = String(number);

  return numberAsText;
}


// REQUIREMENT 6: Creates a countdown function.
let countdownInterval;

function startCountdown() {

  // Converts the user's input from text into a number.
  let secondsRemaining = Number(
    document.getElementById("countdownInput").value
  );

  const countdownDisplay =
    document.getElementById("countdownDisplay");

  // Validates the countdown input.
  if (!Number.isFinite(secondsRemaining) ||
      secondsRemaining < 1) {
    countdownDisplay.textContent =
      "Please enter a valid number!";
    return;
  }

  // Uses a Math method to round the number upward.
  secondsRemaining = Math.ceil(secondsRemaining);

  // Converts the number into text for webpage display.
  countdownDisplay.textContent =
    convertNumberToText(secondsRemaining);

  // Clears any previously running countdown.
  clearInterval(countdownInterval);

  // REQUIREMENT 7: Runs a command at a specified interval.
  countdownInterval = setInterval(function() {

    // Uses Math.max() to prevent negative countdown values.
    secondsRemaining = Math.max(0, secondsRemaining - 1);

    // Updates the countdown display.
    countdownDisplay.textContent =
      convertNumberToText(secondsRemaining);

    // Checks whether the countdown has reached zero.
    if (secondsRemaining === 0) {

      clearInterval(countdownInterval);

      countdownDisplay.textContent = "Time is up!";

      // Sends an alert when the countdown finishes.
      alert("Your paranormal investigation timer has ended!");

    }

  }, 1000);
}


// REQUIREMENT 8: Delays a command using setTimeout().
setTimeout(function() {
  console.log("IGAC investigation tools are ready!");
}, 2000);

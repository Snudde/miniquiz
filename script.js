const themeMusicBtn = document.getElementById("theme-music-button");
const themeMoviesBtn = document.getElementById("theme-movies-button");
const themeGeographyBtn = document.getElementById("theme-geography-button");
const themeChristmasBtn = document.getElementById("theme-christmas-button");

const nameContainer = document.getElementById("name-container");
const themeContainer = document.getElementById("theme-container");
const resultsContainer = document.getElementById("results-container");

let quizContainer = document.getElementById("quiz-container");

const form = document.getElementById("name-form");
const nameInput = document.getElementById("name-input");
const okButton = document.getElementById("ok-Button");

let nameDisplay = document.getElementById("name-display");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  // Get the value from the input field
  const nameValue = nameInput.value;
  nameContainer.classList.remove("active");
  themeContainer.classList.add("active");
  // You can now use it as a variable
  console.log("Name entered:", nameValue);
  nameDisplay.textContent = `Welcome ${nameValue}! Pick a theme.`;
});

let quizData;
let currentQuestionIndex = 0;
let score = 0;

// Load quiz data
async function loadQuizData() {
  try {
    const response = await fetch("data/quiz.json");
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    quizData = data;
    console.log("Quiz data loaded:", quizData);
  } catch (err) {
    console.error("Failed to load quiz data:", err);
  }
}

loadQuizData();

// Event: when the Music theme is chosen
themeMusicBtn.addEventListener("click", function () {
  if (!quizData) {
    console.error("Quiz data not loaded yet!");
    return;
  }

  themeContainer.classList.remove("active");
  quizContainer.classList.add("active");

  currentQuestionIndex = 0;
  score = 0;

  showQuestion(); // start the quiz
});

function showQuestion() {
  resultsContainer.classList.remove("active");
  quizContainer.classList.add("active");
  const musicQuestions = quizData.themes.music;

  // Check if we've reached the end
  if (currentQuestionIndex >= musicQuestions.length) {
    showResults();
    return;
  }

  const question = musicQuestions[currentQuestionIndex];

  // Render question and options
  quizContainer.innerHTML = `
    <h2>Music Quiz</h2>
    <p>${question.question}</p>
    <ul id="optionsList">
      ${question.options.map((opt) => `<li>${opt}</li>`).join("")}
    </ul>
  `;

  const optionElements = document.querySelectorAll("#optionsList li");

  optionElements.forEach((li, index) => {
    li.addEventListener("click", () =>
      handleAnswerClick(index, question.answer)
    );
  });
}

function handleAnswerClick(selectedIndex, correctIndex) {
  const options = document.querySelectorAll("#optionsList li");

  options.forEach((opt, idx) => {
    opt.style.pointerEvents = "none"; // disable further clicks

    if (idx === correctIndex) opt.classList.add("correct");
    if (idx === selectedIndex && idx !== correctIndex)
      opt.classList.add("wrong");
  });

  if (selectedIndex === correctIndex) {
    score++;
    console.log("✅ Correct!");
  } else {
    console.log("❌ Wrong!");
  }

  // Wait 1 second, then move to next question
  setTimeout(() => {
    currentQuestionIndex++;
    showQuestion();
  }, 1000);
}

themeMoviesBtn.addEventListener("click", function () {
  console.log("Theme chosen: Movies");
  quizContainer.innerHTML = `<h2>Movies/TV-Shows Quiz</h2>`;
});

themeGeographyBtn.addEventListener("click", function () {
  console.log("Theme chosen: Geography");
  quizContainer.innerHTML = `<h2>Geography Quiz</h2>`;
});

themeChristmasBtn.addEventListener("click", function () {
  console.log("Theme chosen: Christmas");
  quizContainer.innerHTML = `<h2>Christmas Quiz</h2>`;
});

function showResults() {
  quizContainer.classList.remove("active");
  resultsContainer.classList.add("active");
  resultsContainer.innerHTML = `
    <h2>Quiz Finished!</h2>
    <p>Your score: ${score}/${quizData.themes.music.length}</p>
    <button id="restartBtn">Play Again</button>
    
  `;

  document.getElementById("restartBtn").addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
  });
}

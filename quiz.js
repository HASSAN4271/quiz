// Elements
const ques = document.querySelector(".question");
const quizBoz = document.querySelector(".quiz-con-box");
const nextBtn = document.querySelector("#nextBtn");
const menuBtn = document.querySelector("#menuBtn");
const resultScreen = document.querySelector(".result-screen");
const finalScore = document.querySelector(".final-score");
const progress = document.querySelector(".progress");
const welcomePopup = document.querySelector(".premsg");

// Category buttons
const startBtn = document.querySelector(".startBtn");
const historyBtn = document.querySelector(".historyBtn");
const scienceBtn = document.querySelector(".scienceBtn");
const sportsBtn = document.querySelector(".sportsBtn");
const geographyBtn = document.querySelector(".geographyBtn");
const englishBtn = document.querySelector(".englishBtn");

// Options
const first = document.querySelector(".first");
const second = document.querySelector(".second");
const third = document.querySelector(".third");
const fourth = document.querySelector(".fourth");

// Menu
const menu = document.querySelector("aside");

// Variables
let currentQues = 0;
let score = 0;
let selectedQuiz = "";

// Quizzes
const quizzes = {
  general: [
    {
      question: "What is the capital of France?",
      options: ["Madrid", "Berlin", "Paris", "Rome"],
      answer: "Paris",
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Mars", "Venus", "Jupiter", "Mercury"],
      answer: "Mars",
    },
    {
      question: "Who wrote 'The Discovery of India'?",
      options: [
        "Mahatma Gandhi",
        "Jawaharlal Nehru",
        "B. R. Ambedkar",
        "Rabindranath Tagore",
      ],
      answer: "Jawaharlal Nehru",
    },
    {
      question: "Which is the largest ocean in the world?",
      options: [
        "Atlantic Ocean",
        "Indian Ocean",
        "Pacific Ocean",
        "Arctic Ocean",
      ],
      answer: "Pacific Ocean",
    },
    {
      question: "The currency of Japan is?",
      options: ["Yen", "Won", "Ruble", "Dollar"],
      answer: "Yen",
    },
    {
      question: "Which is the smallest continent?",
      options: ["Europe", "Australia", "South America", "Antarctica"],
      answer: "Australia",
    },
    {
      question: "Who painted the Mona Lisa?",
      options: [
        "Vincent van Gogh",
        "Leonardo da Vinci",
        "Pablo Picasso",
        "Michelangelo",
      ],
      answer: "Leonardo da Vinci",
    },
    {
      question: "Which organ purifies blood in the human body?",
      options: ["Heart", "Liver", "Kidney", "Lungs"],
      answer: "Kidney",
    },
    {
      question:
        "The Great Wall of China was built to protect against which group?",
      options: ["Romans", "Huns", "Mongols", "Persians"],
      answer: "Mongols",
    },
    {
      question: "Which country hosted the 2021 Olympics?",
      options: ["Japan", "China", "Brazil", "UK"],
      answer: "Japan",
    },
  ],

  history: [
    {
      question: "Who was the first President of the United States?",
      options: [
        "Abraham Lincoln",
        "George Washington",
        "Thomas Jefferson",
        "John Adams",
      ],
      answer: "George Washington",
    },
    {
      question: "In which year did World War II end?",
      options: ["1942", "1945", "1947", "1950"],
      answer: "1945",
    },
    {
      question: "Who was known as the 'Iron Lady'?",
      options: [
        "Indira Gandhi",
        "Golda Meir",
        "Margaret Thatcher",
        "Angela Merkel",
      ],
      answer: "Margaret Thatcher",
    },
    {
      question: "Who discovered America in 1492?",
      options: [
        "Christopher Columbus",
        "Vasco da Gama",
        "Ferdinand Magellan",
        "James Cook",
      ],
      answer: "Christopher Columbus",
    },
    {
      question: "Which empire built Machu Picchu?",
      options: ["Aztec", "Mayan", "Inca", "Roman"],
      answer: "Inca",
    },
    {
      question: "Who was the first Mughal emperor of India?",
      options: ["Babur", "Akbar", "Shah Jahan", "Aurangzeb"],
      answer: "Babur",
    },
    {
      question: "The Cold War was mainly between which two nations?",
      options: ["USA & USSR", "USA & China", "UK & Germany", "France & Russia"],
      answer: "USA & USSR",
    },
    {
      question: "Who was the founder of the Ottoman Empire?",
      options: ["Suleiman", "Osman I", "Mehmed II", "Selim I"],
      answer: "Osman I",
    },
    {
      question: "In which year did Pakistan gain independence?",
      options: ["1945", "1946", "1947", "1948"],
      answer: "1947",
    },
    {
      question: "The Great Fire of London happened in which year?",
      options: ["1666", "1766", "1866", "1966"],
      answer: "1666",
    },
  ],

  science: [
    {
      question: "What is the chemical symbol for water?",
      options: ["H2", "H2O", "O2", "HO2"],
      answer: "H2O",
    },
    {
      question: "Which gas do plants absorb from the atmosphere?",
      options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
      answer: "Carbon Dioxide",
    },
    {
      question: "How many bones are in the adult human body?",
      options: ["206", "208", "210", "201"],
      answer: "206",
    },
    {
      question: "Which part of the cell contains genetic material?",
      options: ["Mitochondria", "Cytoplasm", "Nucleus", "Ribosome"],
      answer: "Nucleus",
    },
    {
      question: "What is the speed of light?",
      options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "100,000 km/s"],
      answer: "300,000 km/s",
    },
    {
      question: "Which vitamin is produced when skin is exposed to sunlight?",
      options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
      answer: "Vitamin D",
    },
    {
      question: "What is the nearest planet to the Sun?",
      options: ["Earth", "Mercury", "Venus", "Mars"],
      answer: "Mercury",
    },
    {
      question: "Which element is essential for breathing?",
      options: ["Hydrogen", "Oxygen", "Carbon", "Nitrogen"],
      answer: "Oxygen",
    },
    {
      question: "Which force keeps planets in orbit around the Sun?",
      options: ["Magnetic Force", "Gravity", "Electrostatic Force", "Friction"],
      answer: "Gravity",
    },
    {
      question: "Who proposed the theory of relativity?",
      options: ["Isaac Newton", "Galileo", "Albert Einstein", "Nikola Tesla"],
      answer: "Albert Einstein",
    },
  ],

  sports: [
    {
      question: "How many players are on a soccer team on the field?",
      options: ["9", "10", "11", "12"],
      answer: "11",
    },
    {
      question: "Who has won the most Olympic gold medals?",
      options: ["Usain Bolt", "Michael Phelps", "Carl Lewis", "Mark Spitz"],
      answer: "Michael Phelps",
    },
    {
      question: "Which country won the 2018 FIFA World Cup?",
      options: ["Germany", "Brazil", "France", "Argentina"],
      answer: "France",
    },
    {
      question: "In tennis, what is the term for zero points?",
      options: ["Zero", "Duck", "Love", "Blank"],
      answer: "Love",
    },
    {
      question: "Which sport is known as the 'Gentleman's Game'?",
      options: ["Tennis", "Golf", "Cricket", "Polo"],
      answer: "Cricket",
    },
    {
      question: "The Olympics are held every how many years?",
      options: ["2", "3", "4", "5"],
      answer: "4",
    },
    {
      question: "Which NBA player is known as 'King James'?",
      options: [
        "Michael Jordan",
        "Kobe Bryant",
        "LeBron James",
        "Shaquille O'Neal",
      ],
      answer: "LeBron James",
    },
    {
      question: "Which country has won the most Cricket World Cups?",
      options: ["India", "Australia", "England", "West Indies"],
      answer: "Australia",
    },
    {
      question: "What is the national sport of Japan?",
      options: ["Karate", "Sumo Wrestling", "Judo", "Kendo"],
      answer: "Sumo Wrestling",
    },
    {
      question: "How many minutes is a standard football (soccer) match?",
      options: ["60", "70", "80", "90"],
      answer: "90",
    },
  ],

  geography: [
    {
      question: "Which is the largest country in the world by area?",
      options: ["Canada", "USA", "Russia", "China"],
      answer: "Russia",
    },
    {
      question: "Mount Everest lies in which mountain range?",
      options: ["Andes", "Himalayas", "Alps", "Rockies"],
      answer: "Himalayas",
    },
    {
      question: "Which river is the longest in the world?",
      options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
      answer: "Nile",
    },
    {
      question: "Which desert is the largest in the world?",
      options: ["Gobi", "Sahara", "Kalahari", "Thar"],
      answer: "Sahara",
    },
    {
      question: "Which is the smallest country in the world?",
      options: ["Monaco", "Vatican City", "Malta", "San Marino"],
      answer: "Vatican City",
    },
    {
      question: "Which continent has the most countries?",
      options: ["Asia", "Africa", "Europe", "South America"],
      answer: "Africa",
    },
    {
      question: "Which city is known as the 'City of Canals'?",
      options: ["Venice", "Amsterdam", "Bangkok", "Bruges"],
      answer: "Venice",
    },
    {
      question: "Which ocean is the warmest?",
      options: ["Atlantic", "Pacific", "Indian", "Arctic"],
      answer: "Indian",
    },
    {
      question: "Which country is both in Europe and Asia?",
      options: ["Turkey", "Russia", "Kazakhstan", "All of these"],
      answer: "All of these",
    },
    {
      question: "The Great Barrier Reef is located in which country?",
      options: ["USA", "Australia", "Indonesia", "Philippines"],
      answer: "Australia",
    },
  ],

  english: [
    {
      question: "What is the past tense of 'go'?",
      options: ["Gone", "Went", "Goes", "Going"],
      answer: "Went",
    },
    {
      question: "Which of the following is a synonym of 'Happy'?",
      options: ["Sad", "Joyful", "Angry", "Tired"],
      answer: "Joyful",
    },
    {
      question: "Which is a correct plural form?",
      options: ["Childs", "Childrens", "Children", "Childes"],
      answer: "Children",
    },
    {
      question: "What is the antonym of 'Strong'?",
      options: ["Weak", "Powerful", "Bold", "Brave"],
      answer: "Weak",
    },
    {
      question: "Identify the noun: 'The sun rises in the east.'",
      options: ["sun", "rises", "east", "in"],
      answer: "sun",
    },
    {
      question: "Which article fits: '___ apple a day keeps the doctor away'?",
      options: ["A", "An", "The", "No article"],
      answer: "An",
    },
    {
      question: "Which of these is a verb?",
      options: ["Run", "Quick", "Happy", "Tall"],
      answer: "Run",
    },
    {
      question: "Which sentence is correct?",
      options: [
        "She go to school",
        "She goes to school",
        "She going to school",
        "She gone to school",
      ],
      answer: "She goes to school",
    },
    {
      question: "What is the opposite of 'Begin'?",
      options: ["Start", "End", "Open", "Create"],
      answer: "End",
    },
    {
      question: "Which word is an adjective?",
      options: ["Quickly", "Beauty", "Beautiful", "Run"],
      answer: "Beautiful",
    },
  ],
};

// Start quiz
function startQuiz(category) {
  document.querySelector("body").style.backgroundColor =
    "rgba(199, 130, 40, 1)";
  welcomePopup.style.display = "none";
  selectedQuiz = category;
  menu.classList.add("hide"); // hide menu
  quizBoz.classList.remove("hide"); // show quiz
  currentQues = 0;
  score = 0;
  loadQuestion();
}

// Load question
function loadQuestion() {
  let quiz = quizzes[selectedQuiz][currentQues];
  ques.innerText = quiz.question;
  first.innerText = quiz.options[0];
  second.innerText = quiz.options[1];
  third.innerText = quiz.options[2];
  fourth.innerText = quiz.options[3];

  // Show progress
  progress.innerText = `Question ${currentQues + 1} of ${
    quizzes[selectedQuiz].length
  }`;

  // Reset option styles
  [first, second, third, fourth].forEach((opt, idx) => {
    opt.style.background = "";
    opt.onclick = () => selectAnswer(opt, idx);
  });

  nextBtn.classList.add("hide");
}

// Select answer
function selectAnswer(optionDiv, selectedIndex) {
  let quiz = quizzes[selectedQuiz][currentQues];

  if (optionDiv.innerText === quiz.answer) {
    // Correct → green only
    optionDiv.style.background = "rgb(40, 199, 62)";
    score++;
  } else {
    // Wrong → red selected, green correct
    optionDiv.style.background = "tomato";

    // Find correct option by text match
    [first, second, third, fourth].forEach((opt) => {
      if (opt.innerText === quiz.answer) {
        opt.style.background = "rgb(40, 199, 62)";
      }
    });
  }

  // Disable clicking again
  [first, second, third, fourth].forEach((opt) => (opt.onclick = null));

  nextBtn.classList.remove("hide");
}

// Next question
nextBtn.addEventListener("click", () => {
  currentQues++;
  if (currentQues < quizzes[selectedQuiz].length) {
    loadQuestion();
  } else {
    showResult();
  }
});

// Show results
function showResult() {
  quizBoz.classList.add("hide");
  resultScreen.classList.remove("hide");
  progress.innerText = "";
  finalScore.innerText = `Your Score: ${score} / ${quizzes[selectedQuiz].length}`;
}

// Back to menu
menuBtn.addEventListener("click", () => {
  document.querySelector("body").style.backgroundColor = "";
  welcomePopup.style.display = "flex";
  resultScreen.classList.add("hide");
  menu.classList.remove("hide"); // show category menu again
  score = 0;
  currentQues = 0;
  selectedQuiz = "";
});

// Event listeners for category buttons
startBtn.addEventListener("click", () => startQuiz("general"));
historyBtn.addEventListener("click", () => startQuiz("history"));
scienceBtn.addEventListener("click", () => startQuiz("science"));
sportsBtn.addEventListener("click", () => startQuiz("sports"));
geographyBtn.addEventListener("click", () => startQuiz("geography"));
englishBtn.addEventListener("click", () => startQuiz("english"));

// ---------- Data ----------
const questions = [
  {
    id: 1,
    type: "email",
    sender: "PayPal Support (support@paypa1-secure.com)",
    subject: "Your account is locked!",
    message: "We noticed unusual activity. Your account will be closed in 24 hours unless you verify your information now.",
    link: "http://paypa1-secure.com/login",
    isPhish: true,
    redFlags: [
      "The sender uses \"paypa1\" with the number 1, not the real \"paypal.com\".",
      "Urgent words like \"locked\" and \"24 hours\" try to rush you.",
      "The link goes to a strange website, not PayPal."
    ]
  },
  {
    id: 2,
    type: "email",
    sender: "BYU-Idaho (noreply@byui.edu)",
    subject: "Spring semester registration opens Monday",
    message: "Registration for Spring semester opens Monday at 8:00 AM. Log in to the student portal from the BYU-Idaho website to see your time.",
    link: "",
    isPhish: false,
    redFlags: [
      "The sender address ends with the real school domain, byui.edu.",
      "It does not ask for your password or personal info.",
      "It tells you to go to the website yourself, not to click a link."
    ]
  },
  {
    id: 3,
    type: "text",
    sender: "+1 (725) 555-0193",
    subject: "USPS package text",
    message: "USPS: Your package can't be delivered due to an incomplete address. Update here within 12 hours:",
    link: "http://usps-redelivery-help.co",
    isPhish: true,
    redFlags: [
      "USPS does not send texts with links unless you signed up for tracking.",
      "The website is \".co\" and not the real usps.com.",
      "It uses a short time limit to make you panic."
    ]
  },
  {
    id: 4,
    type: "email",
    sender: "IT Help Desk (it-helpdesk@outlook-mail.net)",
    subject: "Password expires today",
    message: "Your email password expires today. Reply to this email with your current password so we can keep your account active.",
    link: "",
    isPhish: true,
    redFlags: [
      "Real IT teams never ask you to send your password.",
      "The sender is from a free outside domain, not your school or company.",
      "\"Expires today\" is a pressure trick."
    ]
  },
  {
    id: 5,
    type: "text",
    sender: "Chase",
    subject: "Chase login code text",
    message: "Chase: Your one-time code is 482913. We will never call or text to ask for this code. Don't share it with anyone.",
    link: "",
    isPhish: false,
    redFlags: [
      "You get this kind of text right after you try to log in yourself.",
      "There is no link to click.",
      "It warns you not to share the code, which real banks do."
    ]
  },
  {
    id: 6,
    type: "email",
    sender: "Amazon (order-update@amazon.com)",
    subject: "Your order has shipped",
    message: "Hi Ezra, your order of \"USB-C Cable (2-pack)\" has shipped and will arrive Thursday. You can track it in Your Orders.",
    link: "https://www.amazon.com/your-orders",
    isPhish: false,
    redFlags: [
      "The sender and the link both use the real amazon.com domain.",
      "It uses your name and a real order you made.",
      "No urgent words and no request for payment info."
    ]
  },
  {
    id: 7,
    type: "text",
    sender: "+1 (602) 555-0148",
    subject: "Job offer text",
    message: "Hi! We saw your resume. Remote job, $45/hr, only 2 hours a day. Add our manager on WhatsApp to start today!",
    link: "",
    isPhish: true,
    redFlags: [
      "The pay is too good for very little work.",
      "You never applied, but they say they \"saw your resume\".",
      "They want to move you to WhatsApp, away from normal channels."
    ]
  },
  {
    id: 8,
    type: "email",
    sender: "Netflix (info@netflix-billing.support)",
    subject: "Payment declined - update your card",
    message: "Dear Customer, we could not process your payment. Please update your card details to avoid losing access to your account.",
    link: "http://netflix-billing.support/update",
    isPhish: true,
    redFlags: [
      "\"Dear Customer\" instead of your name.",
      "The domain is \"netflix-billing.support\", not netflix.com.",
      "It asks for your card details through a link."
    ]
  }
];

const quiz = {
  currentIndex: 0,
  answers: [],
  activeList: []
};

// ---------- Select elements ----------
const startBtn = document.querySelector("#start");
const filter = document.querySelector("#filter");
const quizSection = document.querySelector("#quiz");
const cardArea = document.querySelector("#card");
const phishBtn = document.querySelector("#phishBtn");
const safeBtn = document.querySelector("#safeBtn");
const progressText = document.querySelector("#progress");
const scoreText = document.querySelector("#score");
const barFill = document.querySelector("#barFill");
const feedback = document.querySelector("#feedback");
const feedbackTitle = document.querySelector("#feedbackTitle");
const verdict = document.querySelector("#verdict");
const flagList = document.querySelector("#flagList");
const nextBtn = document.querySelector("#nextBtn");
const results = document.querySelector("#results");

// ---------- Functions ----------
function shuffle(list) {
  // Fisher-Yates shuffle
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function getScore() {
  return quiz.answers.reduce((total, answer) => answer.correct ? total + 1 : total, 0);
}

function startQuiz() {
  const choice = filter.value;

  if (choice === "all") {
    quiz.activeList = [...questions];
  } else {
    quiz.activeList = questions.filter(q => q.type === choice);
  }

  shuffle(quiz.activeList);
  quiz.currentIndex = 0;
  quiz.answers = [];

  results.hidden = true;
  quizSection.hidden = false;
  showQuestion();
  quizSection.scrollIntoView({ behavior: "smooth" });
}

function showQuestion() {
  const q = quiz.activeList[quiz.currentIndex];
  const typeLabel = q.type === "email" ? "📧 Email" : "💬 Text message";

  let subjectLine = "";
  if (q.type === "email") {
    subjectLine = `<p><strong>Subject:</strong> ${q.subject}</p>`;
  }

  let linkLine = "";
  if (q.link) {
    linkLine = `<p><span class="fake-link">${q.link}</span></p>`;
  }

  cardArea.className = "card";
  cardArea.innerHTML = `
    <p class="type">${typeLabel}</p>
    <p><strong>From:</strong> ${q.sender}</p>
    ${subjectLine}
    <div class="body">
      <p>${q.message}</p>
      ${linkLine}
    </div>
  `;

  progressText.textContent = `Question ${quiz.currentIndex + 1} of ${quiz.activeList.length}`;
  scoreText.textContent = `Score: ${getScore()}`;
  barFill.style.width = `${(quiz.currentIndex / quiz.activeList.length) * 100}%`;

  phishBtn.disabled = false;
  safeBtn.disabled = false;
  feedback.hidden = true;
}

function checkAnswer(userChoice) {
  const q = quiz.activeList[quiz.currentIndex];
  const isCorrect = userChoice === q.isPhish;

  if (isCorrect) {
    cardArea.classList.add("correct");
  } else {
    cardArea.classList.add("wrong");
  }

  quiz.answers.push({ id: q.id, correct: isCorrect });

  phishBtn.disabled = true;
  safeBtn.disabled = true;
  scoreText.textContent = `Score: ${getScore()}`;
  barFill.style.width = `${((quiz.currentIndex + 1) / quiz.activeList.length) * 100}%`;

  showFeedback(q, isCorrect);
}

function showFeedback(q, isCorrect) {
  const answerWord = q.isPhish ? "phishing" : "safe";

  if (isCorrect) {
    verdict.textContent = `✓ Correct! This message is ${answerWord}.`;
    verdict.className = "verdict-correct";
  } else {
    verdict.textContent = `✗ Not quite. This message is ${answerWord}.`;
    verdict.className = "verdict-wrong";
  }

  if (q.isPhish) {
    feedbackTitle.textContent = "🚩 Red flags";
  } else {
    feedbackTitle.textContent = "👍 Why it is safe";
  }

  flagList.innerHTML = "";
  q.redFlags.forEach(flag => {
    const li = document.createElement("li");
    li.textContent = flag;
    flagList.appendChild(li);
  });

  if (quiz.currentIndex === quiz.activeList.length - 1) {
    nextBtn.textContent = "See results";
  } else {
    nextBtn.textContent = "Next →";
  }

  feedback.hidden = false;
  nextBtn.focus();
}

function nextQuestion() {
  quiz.currentIndex++;

  if (quiz.currentIndex < quiz.activeList.length) {
    showQuestion();
    cardArea.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    showResults();
  }
}

function showResults() {
  const score = getScore();
  const total = quiz.activeList.length;

  const missed = quiz.activeList
    .filter(q => quiz.answers.some(a => a.id === q.id && !a.correct))
    .map(q => `<li>${q.subject}</li>`);

  let message;
  if (score === total) {
    message = "Perfect! You are a phishing expert. 🏆";
  } else if (score / total >= 0.7) {
    message = "Good job! Just watch out for a few tricks.";
  } else {
    message = "Be careful! Review the red flags and try again.";
  }

  let missedHtml = "";
  if (missed.length > 0) {
    missedHtml = `<h3>Messages you missed:</h3><ul>${missed.join("")}</ul>`;
  }

  results.innerHTML = `
    <h2>Your results</h2>
    <p class="big-score">${score} / ${total}</p>
    <p>${message}</p>
    ${missedHtml}
    <p><button id="tryAgain" class="btn btn-primary">Try again</button></p>
  `;

  quizSection.hidden = true;
  results.hidden = false;
  results.scrollIntoView({ behavior: "smooth" });

  document.querySelector("#tryAgain").addEventListener("click", startQuiz);
}

// ---------- Events ----------
startBtn.addEventListener("click", startQuiz);
filter.addEventListener("change", () => {
  if (!quizSection.hidden || !results.hidden) {
    startQuiz();
  }
});
phishBtn.addEventListener("click", () => checkAnswer(true));
safeBtn.addEventListener("click", () => checkAnswer(false));
nextBtn.addEventListener("click", nextQuestion);

document.querySelector("#year").textContent = new Date().getFullYear();

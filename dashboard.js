
const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");
const statusBox = document.getElementById("status");
const answersList = document.getElementById("answersList");

function showDashboard() {
  loginSection.classList.add("hidden");
  dashboardSection.classList.remove("hidden");
}

function showLogin() {
  dashboardSection.classList.add("hidden");
  loginSection.classList.remove("hidden");
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  statusBox.textContent = "Checking your login...";

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { data, error } =
    await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

  if (error) {
    statusBox.textContent = "Login failed: " + error.message;
    return;
  }

  showDashboard();
  statusBox.textContent = "Welcome back, Victor! 💜";

  await loadAnswers();
});

async function loadAnswers() {
  statusBox.textContent = "Loading Victory's answers...";

  const { data, error } = await supabaseClient
    .from("victory_answers")
    .select("id, submitted_at, answers")
    .order("submitted_at", { ascending: false });

  if (error) {
    statusBox.textContent =
      "Could not load answers: " + error.message;
    return;
  }

  answersList.replaceChildren();

  document.getElementById("submissionCount").textContent =
    "Total submissions: " + data.length;

  if (data.length === 0) {
    statusBox.textContent =
      "No answers yet. Waiting for your Queen! 💜";
    return;
  }

  data.forEach((submission, index) => {
    const card = document.createElement("article");
    card.className = "answer-card";

    const heading = document.createElement("h3");
    heading.textContent = "Submission #" + (index + 1);

    const date = document.createElement("p");
    date.textContent =
      new Date(submission.submitted_at).toLocaleString();

    card.append(heading, date);

    Object.entries(submission.answers).forEach(
      ([question, answer]) => {
        const questionText = document.createElement("p");
        questionText.className = "question-title";
        questionText.textContent = question;

        const answerText = document.createElement("p");
        answerText.className = "answer-text";
        answerText.textContent = String(answer);

        card.append(questionText, answerText);
      }
    );

    answersList.appendChild(card);
  });

  statusBox.textContent = "Answers loaded successfully! 💜";
}

document.getElementById("refreshButton")
  .addEventListener("click", loadAnswers);

document.getElementById("logoutButton")
  .addEventListener("click", async () => {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      statusBox.textContent = error.message;
      return;
    }

    showLogin();
    answersList.replaceChildren();
    statusBox.textContent = "You have logged out.";
  });

// Restore an existing authenticated session.
async function checkExistingSession() {
  const { data, error } =
    await supabaseClient.auth.getSession();

  if (error) {
    statusBox.textContent = error.message;
    return;
  }

  if (data.session) {
    showDashboard();
    await loadAnswers();
  }
}

checkExistingSession();


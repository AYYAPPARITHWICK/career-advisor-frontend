// frontend/app.js

const BACKEND_URL = "https://career-advisor-backend-5btq.onrender.com"; // <-- Replace with your deployed backend URL

// Helper function to send POST requests
async function postData(url = "", data = {}) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error:", error);
    return { error: "Failed to fetch from backend" };
  }
}

// Quick Chat
async function sendChat() {
  const chatInput = document.getElementById("chatInput");
  const chatResponse = document.getElementById("chatResponse");
  const query = chatInput.value.trim();

  if (!query) {
    chatResponse.textContent = "Please enter a goal or question.";
    return;
  }

  chatResponse.textContent = "AI is thinking... 🤔";

  const result = await postData(`${BACKEND_URL}/chat`, { query });

  if (result.error) {
    chatResponse.textContent = "Error: " + result.error;
  } else {
    chatResponse.textContent = result.response;
  }
}

// Skill Analyzer
async function analyzeSkills() {
  const skillsInput = document.getElementById("skillsInput").value.trim();
  const interestsInput = document.getElementById("interestsInput").value.trim();
  const goalInput = document.getElementById("goalInput").value.trim();
  const skillsResponse = document.getElementById("skillsResponse");
  const skillBars = document.getElementById("skillBars");

  if (!goalInput) {
    skillsResponse.textContent = "Please enter your goal.";
    return;
  }

  skillsResponse.textContent = "Analyzing skills... 🤓";
  skillBars.innerHTML = "";

  const skillsArray = skillsInput ? skillsInput.split(",").map(s => s.trim()) : [];
  const interestsArray = interestsInput ? interestsInput.split(",").map(s => s.trim()) : [];

  const result = await postData(`${BACKEND_URL}/analyze`, {
    skills: skillsArray,
    interests: interestsArray,
    goal: goalInput,
  });

  if (result.error) {
    skillsResponse.textContent = "Error: " + result.error;
    return;
  }

  skillsResponse.textContent = result.advice;

  // Optional: Visual skill bars for existing skills
  if (skillsArray.length) {
    skillsArray.forEach(skill => {
      const barContainer = document.createElement("div");
      barContainer.className = "bar-container";
      const barLabel = document.createElement("span");
      barLabel.textContent = skill;
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.style.width = Math.floor(Math.random() * 70 + 30) + "%"; // random skill level for demo
      barContainer.appendChild(barLabel);
      barContainer.appendChild(bar);
      skillBars.appendChild(barContainer);
    });
  }
}



// Save new user to localStorage
function signup() {
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim().toLowerCase();
  const password = document.getElementById('signupPassword').value;

  if (!name || !email || !password) {
    alert("All fields are required.");
    return;
  }

  let users = JSON.parse(localStorage.getItem('vetri_users') || '[]');
  if (users.find(u => u.email === email)) {
    alert("Email already registered. Please log in.");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem('vetri_users', JSON.stringify(users));

  alert("Signup successful. Please log in.");
  document.getElementById('signupForm').reset();
  bootstrap.Modal.getOrCreateInstance(document.getElementById('signupModal')).hide();
}

// Log in an existing user
function login() {
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    alert("Both fields are required.");
    return;
  }

  const users = JSON.parse(localStorage.getItem('vetri_users') || '[]');
  const matchedUser = users.find(u => u.email === email && u.password === password);

  if (!matchedUser) {
    alert("Invalid email or password.");
    return;
  }

  // Save logged in user
  localStorage.setItem('vetri_user', JSON.stringify(matchedUser));
  alert("Login successful!");

  // Redirect if needed
  const redirectPage = localStorage.getItem('vetri_redirect');
  if (redirectPage) {
    localStorage.removeItem('vetri_redirect');
    window.location.href = redirectPage;
  } else {
    location.reload(); // stay on page and reload UI
  }

  document.getElementById('loginForm').reset();
  bootstrap.Modal.getOrCreateInstance(document.getElementById('loginModal')).hide();
}

// Show username in navbar and toggle logout
function updateNavbarUser() {
  const user = JSON.parse(localStorage.getItem('vetri_user') || 'null');
  const navUser = document.getElementById('navUser');
  const logoutBtn = document.getElementById('logoutBtn');

  if (user && navUser && logoutBtn) {
    navUser.innerHTML = `<span class="text-white">👤 ${user.name}</span>`;
    logoutBtn.classList.remove("d-none");
  }
}

// Logout
function logout() {
  localStorage.removeItem('vetri_user');
  location.reload();
}

// Toggle password visibility
function togglePassword(fieldId, btn) {
  const input = document.getElementById(fieldId);
  if (!input) return;

  if (input.type === "password") {
    input.type = "text";
    btn.textContent = "🙈";
  } else {
    input.type = "password";
    btn.textContent = "👁️";
  }
}

// Auto-load user data if logged in
document.addEventListener('DOMContentLoaded', updateNavbarUser);

// Celebration Sound
const celebrationSound = new Audio('sounds/celebration.mp3'); // Replace with your sound

// Function to trigger celebration
function triggerCelebration() {
    const overlay = document.getElementById('celebration-overlay');
    overlay.style.display = 'flex';
    celebrationSound.play();

    // Confetti effect
    for (let i = 0; i < 100; i++) {
        createConfetti();
    }

    // Hide after 5 seconds
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 5000);
}

// Create confetti pieces
function createConfetti() {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.backgroundColor = hsl(${Math.random() * 360}, 100%, 50%);
    confetti.style.position = 'absolute';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.top = '-10px';
    confetti.style.animation = fall ${Math.random() * 3 + 2}s linear forwards;

    document.body.appendChild(confetti);

    setTimeout(() => {
        confetti.remove();
    }, 4000);
}
document.addEventListener("DOMContentLoaded", function () {
  const video = document.getElementById("courseVideo");
  const progressBar = document.getElementById("videoProgress");
  const celebration = document.getElementById("celebration");

  if (!video || !progressBar) return;

  video.addEventListener("timeupdate", () => {
    const percent = (video.currentTime / video.duration) * 100;
    const percentFixed = Math.floor(percent);
    progressBar.style.width = percentFixed + "%";
    progressBar.textContent = percentFixed + "%";

    // Show celebration if 100% reached and not already shown
    if (percentFixed >= 100 && celebration && celebration.classList.contains("hidden")) {
      celebration.classList.remove("hidden");

      // Optional: Auto-hide celebration after 5 seconds
      setTimeout(() => {
        celebration.classList.add("hidden");
      }, 5000);
    }
  });
});

// Progress bar simulation
function updateProgress(progress) {
    const bar = document.getElementById('course-progress');
    bar.style.width = progress + '%';
    bar.innerText = progress + '%';

    if (progress >= 100) {
        triggerCelebration();
    }
}

// Example: simulate progress for demo
let currentProgress = 0;
setInterval(() => {
    if (currentProgress < 100) {
        currentProgress += 10;
        updateProgress(currentProgress);
    }
}, 1000)
function openLogin(redirectTo) {
  localStorage.setItem('vetri_redirect', redirectTo || 'index.html');
  const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
  loginModal.show();
}

function togglePassword(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// Handle login form
document.addEventListener('DOMContentLoaded', function () {
  const loginForm = document.getElementById('loginForm');

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const remember = document.getElementById('rememberMe').checked;

    const allUsers = JSON.parse(localStorage.getItem('vetri_users') || '[]');
    const user = allUsers.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem('vetri_user', JSON.stringify(user));
      if (!remember) {
        sessionStorage.setItem('vetri_temp_user', JSON.stringify(user));
      }
      const redirect = localStorage.getItem('vetri_redirect') || 'index.html';
      window.location.href = redirect;
    } else {
      alert("Invalid credentials");
    }
  });

  // Auto-login from sessionStorage
  if (!localStorage.getItem('vetri_user')) {
    const tempUser = sessionStorage.getItem('vetri_temp_user');
    if (tempUser) {
      localStorage.setItem('vetri_user', tempUser);
    }
  }
});

  const searchInput = document.getElementById('courseSearch');
  searchInput.addEventListener('input', function () {
    const searchTerm = this.value.toLowerCase();
    const cards = document.querySelectorAll('.course-card');

    cards.forEach(card => {
      const title = card.querySelector('.card-title').textContent.toLowerCase();
      const description = card.querySelector('.card-text').textContent.toLowerCase();
      const match = title.includes(searchTerm) || description.includes(searchTerm);
      card.parentElement.style.display = match ? 'block' : 'none';
    });
  });
// Dark mode toggle
const darkModeToggle = document.getElementById("darkModeToggle");
if(localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode");
}
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if(document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled");
  } else {
    localStorage.setItem("darkMode", "disabled");
  }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
});

// Video progress
const videos = [
  "videos/html1.mp4",
  "videos/html2.mp4",
  "videos/html3.mp4",
  "videos/html4.mp4",
  "videos/html5.mp4"
];

let currentVideoIndex = 0;
const videoElement = document.getElementById("courseVideo");
const progressBar = document.getElementById("progressBar");
const remainingText = document.getElementById("remainingPercent");
const videoListItems = document.querySelectorAll("#videoList li");

videoElement.addEventListener("ended", () => {
  currentVideoIndex++;
  if(currentVideoIndex < videos.length) {
    // Load next video
    videoElement.src = videos[currentVideoIndex];
    videoListItems.forEach(li => li.classList.remove("active"));
    videoListItems[currentVideoIndex].classList.add("active");

    // Update progress
    let completedPercent = ((currentVideoIndex) / videos.length) * 100;
    progressBar.value = completedPercent;
    remainingText.textContent = `${100 - completedPercent}% Remaining`;
  } else {
    // Completed all videos
    progressBar.value = 100;
    remainingText.textContent = "0% Remaining";
    document.getElementById("congratsOverlay").style.display = "flex";
  }
});
const searchInput = document.getElementById("courseSearch");

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      let filter = searchInput.value.toLowerCase();
      let courseCols = document.querySelectorAll(".courses-section .col-md-4");

      courseCols.forEach(col => {
        let title = col.querySelector(".card-title").textContent.toLowerCase();
        if (title.includes(filter)) {
          col.style.display = "block"; // Show full column
        } else {
          col.style.display = "none"; // Hide full column
        }
      });
    });
  }
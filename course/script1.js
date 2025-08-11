// === USER AUTH ===

// Save new user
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

function login() {
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;

  const users = JSON.parse(localStorage.getItem('vetri_users') || '[]');
  const matchedUser = users.find(u => u.email === email && u.password === password);

  if (!matchedUser) {
    alert("Invalid email or password.");
    return;
  }

  localStorage.setItem('vetri_user', JSON.stringify(matchedUser));
  location.reload();
}

function logout() {
  localStorage.removeItem('vetri_user');
  location.href = 'index.html';
}

function updateNavbarUser() {
  const user = JSON.parse(localStorage.getItem('vetri_user') || 'null');
  const navUser = document.getElementById('navUser');
  const logoutBtn = document.getElementById('logoutBtn');

  if (user) {
    if (navUser) navUser.innerHTML = `<span class="text-white">👤 ${user.name}</span>`;
    if (logoutBtn) logoutBtn.classList.remove('d-none');
  } else {
    if (navUser) navUser.innerHTML = '';
    if (logoutBtn) logoutBtn.classList.add('d-none');
  }
}

document.addEventListener('DOMContentLoaded', updateNavbarUser);
<script>
  const videos = [
    "videos/HTML1.mp4",
    "videos/HTML3.mp4",
    "videos/HTML4.mp4",
    "videos/HTML5..mp4",
    "videos/project.mp4"
  ];

  let currentVideoIndex = 0;
  const videoElement = document.getElementById("courseVideo");
  const progressBar = document.getElementById("progressBar");
  const remainingText = document.getElementById("remainingPercent");
  const videoListItems = document.querySelectorAll("#videoList li");

  // Initially lock all except first
  videoListItems.forEach((li, index) => {
    if (index !== 0) li.classList.add("locked");
    li.addEventListener("click", () => {
      if (!li.classList.contains("locked")) {
        currentVideoIndex = index;
        loadVideo(index);
      }
    });
  });

  function loadVideo(index) {
    videoElement.src = videos[index];
    highlightActive(index);
    videoElement.play();
    updateProgress();
  }

  function highlightActive(index) {
    videoListItems.forEach(li => li.classList.remove("active"));
    videoListItems[index].classList.add("active");
  }

  function updateProgress() {
    let completedPercent = (currentVideoIndex / videos.length) * 100;
    progressBar.value = completedPercent;
    remainingText.textContent = `${100 - completedPercent}% Remaining`;
  }

  videoElement.addEventListener("ended", () => {
    if (currentVideoIndex < videos.length - 1) {
      // Unlock next video
      videoListItems[currentVideoIndex + 1].classList.remove("locked");
      currentVideoIndex++;
      loadVideo(currentVideoIndex);
    } else {
      // All videos completed
      progressBar.value = 100;
      remainingText.textContent = "0% Remaining";
      document.getElementById("congratsOverlay").style.display = "flex";
    }
  });

  // Load dark mode from localStorage
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
  }

  // Toggle dark mode
  document.getElementById("darkModeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("darkMode", "enabled");
    } else {
      localStorage.setItem("darkMode", "disabled");
    }
  });


</script>
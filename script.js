document.addEventListener('DOMContentLoaded', () => {
    // --- General / Existing Functionality ---

    // Mobile Navigation Toggle Functionality
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');


    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('is-active');
        });

        // Close mobile menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', (e) => {
                if (link.id !== 'logoutButton') {
                    const currentPageFileName = window.location.pathname.split('/').pop();
                    const linkTargetFileName = link.getAttribute('href').split('/').pop();

                    if (currentPageFileName === linkTargetFileName) {
                        e.preventDefault();
                    }

                    navLinks.classList.remove('active');
                    mobileMenu.classList.remove('is-active');
                }
            });
        });
    }

    // --- Authentication Logic ---

    function isAuthenticated() {
        return localStorage.getItem('authenticated') === 'true';
    }

    function redirectToLogin() {
        if (window.location.pathname.split('/').pop() !== 'index.html' && window.location.pathname !== '/') {
            window.location.href = 'index.html';
        }
    }

    function handleLogin(username, password) {
        const correctUsername = 'Gavin';
        const correctPassword = '050825';

        if (username === correctUsername && password === correctPassword) {
            localStorage.setItem('authenticated', 'true');
            window.location.href = 'splash.html';
            return true;
        } else {
            return false;
        }
    }

    function handleLogout() {
        localStorage.removeItem('authenticated');
        window.location.href = 'index.html';
    }

    const protectedPages = ['home.html', 'audio.html', 'message.html', 'flowers.html', 'surprises.html'];
    const currentPage = window.location.pathname.split('/').pop();

    if (protectedPages.includes(currentPage) && !isAuthenticated()) {
        redirectToLogin();
    }

    // --- Login Page Logic ---
    const loginForm = document.getElementById('loginForm');
    const loginMessage = document.getElementById('loginMessage');
    const passwordInput = document.getElementById('password');
    const passwordToggle = document.getElementById('passwordToggle');

    if (loginForm && loginMessage) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const usernameInput = document.getElementById('username');

            if (handleLogin(usernameInput.value, passwordInput.value)) {
                loginMessage.style.display = 'none';

                const loginHeading = document.getElementById('loginHeading');
                loginHeading.textContent = "Welcome!";
                loginHeading.classList.remove('error');
            } else {
                // On failed login
                loginMessage.textContent = 'Invalid username or password.';
                loginMessage.style.display = 'block';

                const loginHeading = document.getElementById('loginHeading');
                loginHeading.textContent = "You're not Gavin!";
                loginHeading.classList.add('error');

                setTimeout(() => {
                    loginHeading.classList.remove('error');
                }, 500);
            }
        });

        // Password Show/Hide Toggle
        if (passwordToggle && passwordInput) {
            passwordToggle.addEventListener('click', () => {
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    passwordToggle.classList.add('active');
                } else {
                    passwordInput.type = 'password';
                    passwordToggle.classList.remove('active');
                }
            });
        }
    }

    // --- Surprise Button ---
    if (currentPage === 'home.html' || currentPage === 'entertainment.html') {
        const revealButton = document.getElementById('revealSurpriseBtn');
        const surpriseContent = document.getElementById('surpriseContent');

        if (revealButton && surpriseContent) {
            revealButton.addEventListener('click', () => {
                surpriseContent.style.display = 'block';
                revealButton.style.display = 'none';
            });
        }
    }

    // --- Logout Button ---
    const logoutButtonContainer = document.getElementById('logoutButtonContainer');
    const logoutButton = document.getElementById('logoutButton');

    const logoutModal = document.getElementById('logoutModal');
    const confirmLogout = document.getElementById('confirmLogout');
    const cancelLogout = document.getElementById('cancelLogout');

    if (logoutButtonContainer && logoutButton) {
        if (isAuthenticated()) {
            logoutButtonContainer.style.display = 'list-item';
        } else {
            logoutButtonContainer.style.display = 'none';
        }

        logoutButton.addEventListener('click', (e) => {
            e.preventDefault();
            logoutModal.style.display = 'flex'; // Show modal
        });
    }

    // Confirm logout
    confirmLogout.addEventListener('click', () => {
        handleLogout();
    });

    // Cancel logout
    cancelLogout.addEventListener('click', () => {
        logoutModal.style.display = 'none'; // Close modal
    });

    // Close if clicked outside content
    window.addEventListener('click', (e) => {
        if (e.target === logoutModal) {
            logoutModal.style.display = 'none';
        }
    });


    // --- Hero Title Animation ---
    if (currentPage === 'home.html') {
        const heroTitle = document.querySelector('.hero h2');
        if (heroTitle) {
            heroTitle.style.opacity = 0;
            let opacity = 0;
            let fadeInInterval = setInterval(() => {
                if (opacity < 1) {
                    opacity += 0.05;
                    heroTitle.style.opacity = opacity;
                } else {
                    clearInterval(fadeInInterval);
                }
            }, 100);
        }
    }
});

// --- Page Transitions ---
document.querySelectorAll('a').forEach(link => {
    if (link.getAttribute('href') && !link.getAttribute('href').startsWith('#')) {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // If link should open in new tab, let browser handle it
            if (link.target === "_blank") return;

            if (href.endsWith('.html')) {
                e.preventDefault();
                document.body.classList.add('fade-out');
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            }
        });
    }
});

window.addEventListener('pageshow', () => {
    document.body.classList.remove('fade-out');
});

// --- Lyrics Loader ---
async function loadLyrics() {
    const res = await fetch("Paramore-The-Only-Exception-(Audio).lrc");
    const text = await res.text();
    return text.split("\n").map(line => {
        const match = line.match(/\[(\d+):(\d+\.\d+)\](.*)/);
        if (match) {
            const minutes = parseInt(match[1], 10);
            const seconds = parseFloat(match[2]);
            return { time: minutes * 60 + seconds, lyric: match[3].trim() };
        }
    }).filter(Boolean);
}

document.addEventListener("DOMContentLoaded", async () => {
    const audio = document.getElementById("song");
    const lyricsContainer = document.getElementById("lyricsContainer");
    if (!audio || !lyricsContainer) return;

    const lyrics = await loadLyrics();
    lyrics.forEach(({ lyric }) => {
        const p = document.createElement("p");
        p.textContent = lyric;
        lyricsContainer.appendChild(p);
    });

    const lines = lyricsContainer.querySelectorAll("p");

    audio.addEventListener("timeupdate", () => {
        let activeIndex = -1;
        lyrics.forEach((l, i) => {
            if (audio.currentTime >= l.time) activeIndex = i;
        });

        lines.forEach((p, i) => {
            p.classList.toggle("active", i === activeIndex);
        });

        if (activeIndex >= 0) {
            lines[activeIndex].scrollIntoView({ behavior: "smooth", block: "center" });
        }
    });
});

// --- Love Counter ---
const startDate = new Date(2025, 4, 8, 0, 0, 0); // May 8, 2025
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const sentenceView = document.getElementById('sentenceView');
const clockView = document.getElementById('loveCounter');
const toggleBtn = document.getElementById('toggleView');

let isClockView = true;

function updateLoveCounter() {
    const now = new Date();
    let diffTime = now - startDate;

    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    diffTime -= days * (1000 * 60 * 60 * 24);

    const hours = Math.floor(diffTime / (1000 * 60 * 60));
    diffTime -= hours * (1000 * 60 * 60);

    const minutes = Math.floor(diffTime / (1000 * 60));
    diffTime -= minutes * (1000 * 60);

    const seconds = Math.floor(diffTime / 1000);

    // Update clock view
    daysEl.textContent = String(days).padStart(3, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');

    // Update sentence view with colored days
    sentenceView.innerHTML = `Woah! We've been together for <span class="highlight-days">${days}</span> days, 
    <span class="highlight-days">${hours}</span> hours, 
    <span class="highlight-days">${minutes}</span> minutes, and
    <span class="highlight-days">${seconds}</span> seconds 💕`;
}

// Toggle between views
toggleBtn.addEventListener('click', () => {
    isClockView = !isClockView;

    if (isClockView) {
        clockView.classList.remove('hidden');
        sentenceView.classList.add('hidden');
        toggleBtn.textContent = "Switch to Analog";
    } else {
        clockView.classList.add('hidden');
        sentenceView.classList.remove('hidden');
        toggleBtn.textContent = "Switch to Digital";
    }
});

updateLoveCounter();
setInterval(updateLoveCounter, 1000);


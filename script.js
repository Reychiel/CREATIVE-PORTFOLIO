document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       LOADING SCREEN
    ========================== */
    const loadingScreen = document.getElementById("loading-screen");
    const welcomeScreen = document.getElementById("welcome-screen");
    const mainPortfolio = document.getElementById("main-portfolio");

    setTimeout(() => {
        loadingScreen.style.display = "none";
        welcomeScreen.style.display = "flex";
    }, 3000);

    /* =========================
       START JOURNEY BUTTON
    ========================== */
    document.getElementById("start-btn").addEventListener("click", function () {
        welcomeScreen.style.display = "none";
        mainPortfolio.style.display = "block";
    });

    /* =========================
       CHAPTER NAVIGATION (BOOK SYSTEM)
    ========================== */
    const chapters = document.querySelectorAll(".chapter");
    const pages = document.querySelectorAll(".chapter-page");

    // Hide all chapters first
    pages.forEach(page => {
        page.style.display = "none";
    });

    chapters.forEach(chapter => {
        chapter.addEventListener("click", function () {

            const target = this.getAttribute("data-target");

            // Hide all pages
            pages.forEach(page => {
                page.style.display = "none";
            });

            // Show selected page
            document.getElementById(target).style.display = "block";

            // Smooth scroll to section
            document.getElementById(target).scrollIntoView({
                behavior: "smooth"
            });

        });
    });

    /* =========================
       TYPEWRITER EFFECT
    ========================== */
    const text = "Welcome to my digital storybook journey filled with dreams, skills, and experiences.";
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            document.getElementById("typing-text").innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 40);
        }
    }

    typeWriter();

    /* =========================
       DARK MODE TOGGLE
    ========================== */
    document.getElementById("darkModeToggle").addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
    });

    /* =========================
       VISITOR COUNTER (SIMPLE FAKE COUNTER)
    ========================== */
    let count = localStorage.getItem("visitors");

    if (!count) {
        count = 125;
    } else {
        count = parseInt(count) + 1;
    }

    localStorage.setItem("visitors", count);

    document.getElementById("visitorCounter").innerText =
        "Visitors: " + count.toString().padStart(5, "0");

    /* =========================
       MOTIVATIONAL QUOTES
    ========================== */
    const quotes = [
        "Success is built on small daily efforts.",
        "Dream big. Start small. Act now.",
        "Your future is created by what you do today.",
        "Believe in yourself and anything is possible.",
        "Hard work turns dreams into reality."
    ];

    document.getElementById("quoteBtn").addEventListener("click", function () {
        const random = quotes[Math.floor(Math.random() * quotes.length)];
        document.getElementById("quoteBox").innerText = random;
    });

    /* =========================
       BACK TO TOP BUTTON
    ========================== */
    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});

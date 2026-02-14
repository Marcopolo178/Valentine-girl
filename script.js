// Variables
let score = 0;
let totalQuestions = 3;
let currentQuestion = 0;
let noClickCount = 0;

// Show only first question
const questions = document.querySelectorAll(".question");
questions.forEach((q, index) => {
    if (index !== 0) q.style.display = "none";
});

// Answer function with funny "Yes button" mechanic
function answer(isYes, button) {
    const yesButton = button.parentElement.querySelector("button:first-child");

    if (!isYes) {
        noClickCount++;
        if (noClickCount === 1) {
            yesButton.style.transform = "scale(1.3)";
            alert("Be honest 👀");
        } else if (noClickCount === 2) {
            yesButton.style.transform = "scale(1.6)";
            alert("Be honest 👀");
        } else {
            alert("I see you not being honest 😂😂😂");
            yesButton.style.transform = "scale(2)";
        }
        return;
    }

    // YES clicked
    score++;
    noClickCount = 0;

    questions[currentQuestion].style.display = "none";
    currentQuestion++;

    if (currentQuestion < totalQuestions) {
        questions[currentQuestion].style.display = "block";
    } else {
        showResult();
    }
}

// Show perfect level
function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("progress").style.width = "100%";

    setTimeout(() => {
        document.getElementById("perfectMessage").innerHTML =
            "You're the perfect girl ever my love 💕 <br> Perfect level: Uncountable ♾️";
    }, 1000);
}

// Something you need to know
function showKnow() {
    document.getElementById("finalText").innerHTML =
        "Hey love, I just want to remind you how incredibly smart you are.<br><br>" +
        "I see the way you think, the way you solve problems, and the effort you put into everything you do—it honestly amazes me.<br><br>" +
        "Even when you doubt yourself, I wish you could see what I see so clearly.<br><br>" +
        "All the hard work you’re putting in right now is going to pay off, I promise.<br><br>" +
        "You’re capable of so much more than you give yourself credit for.<br><br>" +
        "You’re stronger, wiser, and smarter than you think—you just have to believe in yourself the way I believe in you every single day. ❤️";
}

// Something you need to always remember
function showRemember() {
    document.getElementById("finalText").innerHTML =
        "My love, I just need you to know how deeply in love with you I am.<br><br>" +
        "Loving you feels so natural, so right — like my heart chose you before I even understood what love really was.<br><br>" +
        "Every time I think about you, I can’t help but smile. You mean everything to me.<br><br>" +
        "You’re my princess, the most beautiful and precious part of my world, and I love you more than words could ever fully express.<br><br>" +
        "Being yours is the best feeling in the world. 💛";
}

// Create falling hearts
function createHearts() {
    const heartsContainer = document.querySelector(".hearts");
    for (let i = 0; i < 30; i++) {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = 5 + Math.random() * 5 + "s";
        heart.style.width = 10 + Math.random() * 20 + "px";
        heart.style.height = heart.style.width;
        heartsContainer.appendChild(heart);
    }
}

createHearts();

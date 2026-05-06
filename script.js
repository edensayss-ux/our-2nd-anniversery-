// 🔐 PASSWORD
function checkPassword() {
  let input = document.getElementById("lovePassword").value;
  input = input.toLowerCase().replace(/\s/g, "");

  if (input === "6may") {
    document.getElementById("lockScreen").style.display = "none";
  } else {
    document.getElementById("errorMsg").innerText = "Wrong code ❤️";
  }
}

// 🎬 INTRO
window.onload = function () {
  setTimeout(() => {
    const intro = document.getElementById("introScreen");
    intro.style.opacity = "0";

    setTimeout(() => {
      intro.style.display = "none";
      document.querySelector(".section").classList.add("show");
    }, 2000);
  }, 5000);
};

// START
function startExperience() {
  document.getElementById("bgMusic").play();

  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.add("show");
  });

  document.getElementById("loveSection").classList.remove("hidden");

  typeWriter();

  setTimeout(() => {
    document.getElementById("quizSection").classList.remove("hidden");
  }, 8000);
}

// TEXT
const textParts = [
  "Hey Sonaa… ❤️ ",
  "This is something really special for us. ",
  "We’ve completed our 2nd year together… and I still can’t believe how lucky I am. ",
  "Out of everyone… it was you. And it will always be you. ",
  "I love everything about you… ",
  "the way you talk… the way you laugh at my silly jokes… ",
  "the way you make even normal days feel special. ",
  "Sometimes I know I make you feel bad… and I hate that… ",
  "but I’m trying… for us… because you matter that much to me. ",
  "I don’t want something temporary with you… ",
  "I want forever. ",
  "And yeah… I’m your boyfriend 😄 ",
  "so you’re stuck with me for life now. ",
  "Youuuuuuuuuu… my Bengalan ❤️ ",
  "You’re more beautiful than a lily flower… 🌸 ",
  "and even that feels small when I compare it to you. ",
  "I just loveeeeeeee you so muchhhhhhhh, Sonaaaaaaaaaa. ",
  "Stay with me… not just now… ",
  "stay forever. ❤️ ",
  "তুমি আমার সবচেয়ে সুন্দর অভ্যাস ❤️"
];

let i = 0, j = 0;

function typeWriter() {
  if (i < textParts.length) {
    if (j < textParts[i].length) {
      document.getElementById("loveText").innerHTML += textParts[i][j];
      j++;
      setTimeout(typeWriter, 40);
    } else {
      i++; j = 0;
      setTimeout(typeWriter, 800);
    }
  }
}

// QUIZ
function checkAnswer(ans) {
  const res = document.getElementById("quizResult");
  res.innerText = ans ? "Correct ❤️" : "Wrong 😒";
}

// IMAGE VIEW
function openImage(src) {
  document.getElementById("imageViewer").style.display = "flex";
  document.getElementById("fullImage").src = src;
}

function closeImage() {
  document.getElementById("imageViewer").style.display = "none";
}

// FINAL
function showFinal() {
  document.getElementById("finalMsg").classList.remove("hidden");
  document.getElementById("callBtn").classList.remove("hidden");
  document.getElementById("heart").classList.remove("hidden");
}
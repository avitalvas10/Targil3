
// דרישה 8: שימוש באובייקט localStorage שלא נלמד בכיתה
// תפקידו לשמור נתונים בזיכרון הדפדפן של המשתמש גם לאחר רענון העמוד.
// כאן אנו שומרים את מספר הפעמים שהמשתמש הפעיל קולות של חיות:
let totalPlays = Number(localStorage.getItem('junglePlays')) || 0;

document.getElementById("counter").innerHTML = totalPlays;

function incrementCounter() {
    totalPlays++;
    localStorage.setItem('junglePlays', totalPlays);
    document.getElementById("counter").innerHTML = totalPlays;
}

// מנגינת רקע: מתנגנת רק אם לא הושתקה ואין כרגע קול של חיה
let backgroundMusic = new Audio("sounds/background.mp3");
backgroundMusic.loop = true;

let isMuted = false;
let animalsPlaying = 0;

function resumeMusic() {
    if (isMuted == false && animalsPlaying == 0) {
        backgroundMusic.play();
    }
}

// הדפדפן חוסם צליל לפני לחיצה ראשונה, לכן מנסים גם בכל לחיצה על הדף
window.addEventListener("load", resumeMusic);
document.addEventListener("click", resumeMusic);

// כפתור השתקה
let muteButton = document.getElementById("muteBtn");

muteButton.addEventListener("click", function () {
    if (isMuted == false) {
        isMuted = true;
        backgroundMusic.pause();
        muteButton.innerHTML = "🔇 Music Off";
    } else {
        isMuted = false;
        muteButton.innerHTML = "🔊 Music On";
        resumeMusic();
    }
});

// משמיעה את קול החיה, עוצרת את מנגינת הרקע ומחזירה אותה כשהקול נגמר
function playSound(animalName) {
    let sound = new Audio("sounds/" + animalName + ".mp3");

    animalsPlaying++;
    backgroundMusic.pause();

    sound.addEventListener("ended", function () {
        animalsPlaying--;
        resumeMusic();
    });

    sound.play();
    incrementCounter();
}

// לחיצה על תמונה: this.id הוא שם החיה
let animals = document.getElementsByClassName("animal");

for (let i = 0; i < animals.length; i++) {
    animals[i].addEventListener("click", function () {
        playSound(this.id);
    });
}

// לחיצה על מקש: event.key הוא המקש שנלחץ
document.addEventListener("keydown", function (event) {
    switch (event.key) {
        case "m":
        case "M":
            playSound("monkey");
            break;
        case "e":
        case "E":
            playSound("elephant");
            break;
        case "s":
        case "S":
            playSound("snake");
            break;
        case "l":
        case "L":
            playSound("lion");
            break;
        case "w":
        case "W":
            playSound("wolf");
            break;
        case "p":
        case "P":
            playSound("parrot");
            break;
        case "f":
        case "F":
            playSound("frog");
            break;
        default:
            // התראה רק למקש של תו (לא Shift, Alt וכו')
            if (event.key.length == 1) {
                alert("No such animal!");
            }
    }
});

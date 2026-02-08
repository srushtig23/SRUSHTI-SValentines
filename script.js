const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const container = document.querySelector(".container");
const celebration = document.getElementById("celebration");
const subtitle = document.getElementById("subtitle");
const music = document.getElementById("loveSong");

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

let dodgeCount = 0;

/* 😈 NO button runs */
document.addEventListener("mousemove", (e) => {
    const rect = noBtn.getBoundingClientRect();
    const dist = Math.hypot(
        e.clientX - (rect.left + rect.width / 2),
        e.clientY - (rect.top + rect.height / 2)
    );

    if (dist < 120) {
        dodgeCount++;
        moveNo();
        updateText();
    }
});

function moveNo() {
    const box = container.getBoundingClientRect();
    noBtn.style.left = Math.random() * (box.width - 80) + "px";
    noBtn.style.top = Math.random() * (box.height - 40) + "px";
}

function updateText() {
    const msgs = [
        "No is just decoration 😌",
        "You know what to do 😏",
        "Why are you running? 😂",
        "This is destiny 💍",
        "JUST CLICK YES 💖"
    ];
    subtitle.innerText = msgs[Math.min(dodgeCount, msgs.length - 1)];
}

/* 💖 YES = PARTY */
yesBtn.addEventListener("click", () => {
    music.play();
    startConfetti();

    container.style.opacity = "0";
    setTimeout(() => container.style.display = "none", 500);

    celebration.classList.remove("hidden");
    setTimeout(() => celebration.classList.add("show"), 50);
});

/* 🎊 FULL-SCREEN CONFETTI */
let particles = [];

function startConfetti() {
    for (let i = 0; i < 400; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 6 + 3,
            dx: Math.random() * 6 - 3,
            dy: Math.random() * -8,
            color: `hsl(${Math.random() * 360},100%,60%)`
        });
    }
    animate();
}

function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        p.dy += 0.18;
    });
    requestAnimationFrame(animate);
}

/* ⏳ Countdown */
function countdown() {
    const year = new Date().getFullYear();
    const v = new Date(year, 1, 14);
    const now = new Date();
    const diff = v - now;

    const d = Math.floor(diff / (1000*60*60*24));
    const h = Math.floor((diff / (1000*60*60)) % 24);
    const m = Math.floor((diff / (1000*60)) % 60);

    document.getElementById("countdown").innerText =
        `💘 Valentine’s Day in ${d}d ${h}h ${m}m`;
}
setInterval(countdown, 1000);
countdown();

/* =====================================
   GOOGLE ANALYTICS 4 - OPTIONAL
===================================== */

const GA_ID = "G-XXXXXXXXXX";

if (GA_ID !== "G-XXXXXXXXXX") {
    window.dataLayer = window.dataLayer || [];

    function gtag() {
        window.dataLayer.push(arguments);
    }

    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true });

    const gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src =
        "https://www.googletagmanager.com/gtag/js?id=" +
        encodeURIComponent(GA_ID);

    document.head.appendChild(gaScript);
}


/* =====================================
   TYPING EFFECT
===================================== */

const words = [
    "BCA Student",
    "Web Developer",
    "Programmer",
    "Tech Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const element = document.getElementById("typingText");

    if (!element) return;

    const word = words[wordIndex];

    if (!deleting) {

        element.textContent = word.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === word.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {

        element.textContent = word.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, deleting ? 55 : 95);
}

typeEffect();


/* =====================================
   MOBILE MENU
===================================== */

function toggleMenu() {

    const menu = document.getElementById("menu");

    if (menu) {
        menu.classList.toggle("active");
    }
}

document.querySelectorAll("#menu a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("menu")?.classList.remove("active");

    });

});


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const revealElements = document.querySelectorAll(".reveal");

function showElements() {

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            element.classList.add("show");
        }

    });

}

window.addEventListener("scroll", showElements);
showElements();


/* =====================================
   3D NEON SNAKE GAME
   CYAN + PURPLE EDITION
===================================== */

(() => {

    const canvas = document.getElementById("snakeCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const CELL = 24;
    const COUNT = canvas.width / CELL;

    // Higher number = slower snake
    const STEP_MS = 220;

    let snake = [];
    let food = { x: 14, y: 10 };

    let dx = 1;
    let dy = 0;

    let nextDx = 1;
    let nextDy = 0;

    let score = 0;
    let timer = null;
    let running = false;

    const scoreElement = document.getElementById("gameScore");
    const messageElement = document.getElementById("gameMessage");


    /* ARENA BACKGROUND */

    function drawArena() {

        const bg = ctx.createLinearGradient(
            0, 0,
            canvas.width,
            canvas.height
        );

        bg.addColorStop(0, "#10102f");
        bg.addColorStop(.55, "#090d25");
        bg.addColorStop(1, "#160d35");

        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);


        // Purple glow

        const glow = ctx.createRadialGradient(
            240, 230, 20,
            240, 230, 260
        );

        glow.addColorStop(0, "rgba(124,58,237,.17)");
        glow.addColorStop(1, "rgba(124,58,237,0)");

        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, canvas.width, canvas.height);


        // Neon grid

        ctx.strokeStyle = "rgba(0,234,255,.105)";
        ctx.lineWidth = 1;

        for (let i = 0; i <= COUNT; i++) {

            const pos = i * CELL + .5;

            ctx.beginPath();
            ctx.moveTo(pos, 0);
            ctx.lineTo(pos, canvas.height);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(0, pos);
            ctx.lineTo(canvas.width, pos);
            ctx.stroke();

        }


        // Purple floor lines

        ctx.strokeStyle = "rgba(168,85,247,.12)";

        for (let i = 0; i < 8; i++) {

            ctx.beginPath();
            ctx.moveTo(0, 240 + i * 32);
            ctx.lineTo(canvas.width, 240 + i * 32);
            ctx.stroke();

        }


        // Neon border

        ctx.strokeStyle = "rgba(0,234,255,.35)";
        ctx.lineWidth = 2;

        ctx.strokeRect(
            5, 5,
            canvas.width - 10,
            canvas.height - 10
        );

    }


    /* PURPLE ENERGY FOOD */

    function drawFood(time = 0) {

        const cx = food.x * CELL + CELL / 2;
        const cy = food.y * CELL + CELL / 2;

        const pulse = 1 + Math.sin(time / 180) * .12;

        ctx.save();

        ctx.shadowColor = "#c084fc";
        ctx.shadowBlur = 24;

        const orb = ctx.createRadialGradient(
            cx - 4, cy - 5, 1,
            cx, cy, 13 * pulse
        );

        orb.addColorStop(0, "#ffffff");
        orb.addColorStop(.25, "#f0abfc");
        orb.addColorStop(.65, "#a855f7");
        orb.addColorStop(1, "#6d28d9");

        ctx.fillStyle = orb;

        ctx.beginPath();
        ctx.arc(cx, cy, 9 * pulse, 0, Math.PI * 2);
        ctx.fill();


        // Outer ring

        ctx.strokeStyle = "rgba(255,255,255,.8)";
        ctx.lineWidth = 1.2;

        ctx.beginPath();
        ctx.arc(cx, cy, 12 * pulse, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();

    }


    /* SNAKE EYES */

    function drawEyes(x, y) {

        const forwardX = dx * 3;
        const forwardY = dy * 3;

        const sideX = -dy * 5;
        const sideY = dx * 5;

        for (const side of [-1, 1]) {

            const eyeX = x + forwardX + sideX * side;
            const eyeY = y + forwardY + sideY * side;

            ctx.fillStyle = "#07101c";

            ctx.beginPath();
            ctx.arc(eyeX, eyeY, 2.8, 0, Math.PI * 2);
            ctx.fill();


            // Eye highlight

            ctx.fillStyle = "#ffffff";

            ctx.beginPath();
            ctx.arc(eyeX - .7, eyeY - .8, .9, 0, Math.PI * 2);
            ctx.fill();

        }

    }


    /* 3D SNAKE BODY */

    function drawSnake() {

        for (let i = snake.length - 1; i >= 0; i--) {

            const part = snake[i];

            const x = part.x * CELL + CELL / 2;
            const y = part.y * CELL + CELL / 2;

            const isHead = i === 0;

            const radius = isHead ? 11 : Math.max(7, 10 - i * .025);

            ctx.save();

            ctx.shadowColor = isHead ? "#00eaff" : "#0891b2";
            ctx.shadowBlur = isHead ? 25 : 13;


            // 3D gradient

            const bodyGradient = ctx.createRadialGradient(
                x - 4, y - 5, 1,
                x, y, radius + 3
            );

            if (isHead) {

                bodyGradient.addColorStop(0, "#ffffff");
                bodyGradient.addColorStop(.22, "#a5f3fc");
                bodyGradient.addColorStop(.62, "#00eaff");
                bodyGradient.addColorStop(1, "#087eaa");

            } else {

                bodyGradient.addColorStop(0, "#a5f3fc");
                bodyGradient.addColorStop(.35, "#22d3ee");
                bodyGradient.addColorStop(.8, "#0891b2");
                bodyGradient.addColorStop(1, "#164e86");

            }

            ctx.fillStyle = bodyGradient;

            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();


            // Glossy highlight

            ctx.shadowBlur = 0;
            ctx.fillStyle = "rgba(255,255,255,.55)";

            ctx.beginPath();
            ctx.ellipse(
                x - 3, y - 4,
                3.5, 2,
                -.5, 0, Math.PI * 2
            );

            ctx.fill();


            // Purple outline

            ctx.strokeStyle = "rgba(168,85,247,.55)";
            ctx.lineWidth = 1.2;

            ctx.beginPath();
            ctx.arc(x, y, radius - .5, 0, Math.PI * 2);
            ctx.stroke();


            if (isHead) {
                drawEyes(x, y);
            }

            ctx.restore();

        }

    }


    /* DRAW EVERYTHING */

    function render(time = 0) {

        drawArena();
        drawFood(time);
        drawSnake();

    }


    /* PLACE FOOD */

    function placeFood() {

        do {

            food = {
                x: Math.floor(Math.random() * COUNT),
                y: Math.floor(Math.random() * COUNT)
            };

        } while (
            snake.some(part =>
                part.x === food.x &&
                part.y === food.y
            )
        );

    }


    /* SCORE UPDATE */

    function updateScore() {

        if (scoreElement) {
            scoreElement.textContent = score;
        }

    }


    /* START GAME */

    function startGame() {

        clearInterval(timer);

        snake = [
            { x: 10, y: 10 },
            { x: 9, y: 10 },
            { x: 8, y: 10 },
            { x: 7, y: 10 }
        ];

        dx = 1;
        dy = 0;

        nextDx = 1;
        nextDy = 0;

        score = 0;

        updateScore();
        placeFood();

        running = true;

        if (messageElement) {
            messageElement.textContent =
                "NEON MODE ACTIVE — collect the purple energy orb!";
        }

        render();

        timer = setInterval(gameLoop, STEP_MS);

    }


    /* GAME OVER */

    function gameOver() {

        running = false;
        clearInterval(timer);

        if (messageElement) {

            messageElement.textContent =
                "GAME OVER — Final score: " +
                score +
                ". Press Start / Restart to play again.";

        }

        render();

    }


    /* GAME MOVEMENT */

    function gameLoop() {

        dx = nextDx;
        dy = nextDy;

        const head = {
            x: snake[0].x + dx,
            y: snake[0].y + dy
        };

        const ateFood =
            head.x === food.x &&
            head.y === food.y;

        const collisionBody = ateFood
            ? snake
            : snake.slice(0, -1);


        // Wall and body collision

        if (
            head.x < 0 ||
            head.y < 0 ||
            head.x >= COUNT ||
            head.y >= COUNT ||
            collisionBody.some(part =>
                part.x === head.x &&
                part.y === head.y
            )
        ) {

            gameOver();
            return;

        }


        snake.unshift(head);


        // Food collection

        if (ateFood) {

            score++;

            updateScore();
            placeFood();

            if (messageElement) {
                messageElement.textContent =
                    "Energy collected! Score: " + score;
            }

        } else {

            snake.pop();

        }

        render(performance.now());

    }


    /* CHANGE DIRECTION */

    function changeDirection(direction) {

        const directions = {

            up: [0, -1],
            down: [0, 1],
            left: [-1, 0],
            right: [1, 0]

        };

        const selected = directions[direction];

        if (!selected) return;

        const [newDx, newDy] = selected;


        // Prevent reverse movement

        if (newDx !== -dx || newDy !== -dy) {

            nextDx = newDx;
            nextDy = newDy;

        }

    }


    /* KEYBOARD CONTROLS */

    document.addEventListener("keydown", event => {

        const keyMap = {

            ArrowUp: "up",
            ArrowDown: "down",
            ArrowLeft: "left",
            ArrowRight: "right"

        };

        if (keyMap[event.key]) {

            event.preventDefault();
            changeDirection(keyMap[event.key]);

        }

    });


    /* MOBILE BUTTON CONTROLS */

    document.querySelectorAll("[data-dir]").forEach(button => {

        button.addEventListener("click", () => {

            changeDirection(button.dataset.dir);

        });

    });


    /* START BUTTON */

    document.getElementById("startGame")
        ?.addEventListener("click", startGame);


    /* PAUSE BUTTON */

    document.getElementById("pauseGame")
        ?.addEventListener("click", () => {

            if (!running) return;

            running = false;

            clearInterval(timer);

            if (messageElement) {

                messageElement.textContent =
                    "GAME PAUSED — press Start / Restart to begin again.";

            }

        });


    /* INITIAL GAME SCREEN */

    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 },
        { x: 7, y: 10 }
    ];

    placeFood();
    render();

})();
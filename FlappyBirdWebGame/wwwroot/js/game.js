// Cấu hình ống cống
const pipeWidth = 50;  
const pipeSpeed = 3;    
const gapHeight = 150;  
let pipeTimer = 0;      
const pipeInterval = 90; 

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;

let isPlaying = false;
let score = 0;

const currentScoreElement = document.getElementById('currentScore');
const startScreen = document.getElementById('startScreen');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScoreElement = document.getElementById('finalScore');
const playerNameInput = document.getElementById('playerNameInput');

//Logic Chim (Bird)
let bird = {
    x: 100, 
    y: H / 2, 
    radius: 15, 
    velocity: 0, 
    gravity: 0.07,    
    jumpPower: -3
};

function jump() {
    if (!isPlaying) {
        startGame();
    }
    bird.velocity = bird.jumpPower;
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        jump();
        e.preventDefault(); 
    }
});
canvas.addEventListener('click', jump);

//Logic Vòng lặp Game
function gameLoop() {
    requestAnimationFrame(gameLoop);

    ctx.clearRect(0, 0, W, H);

    if (isPlaying) {
        bird.velocity += bird.gravity; 
        bird.y += bird.velocity; 

        updatePipes();

        if (checkCollision()) {
            gameOver();
            return; 
        }
    }

    draw();
}

function startGame() {
    if (isPlaying) return;

    startScreen.style.display = 'none';
    gameOverScreen.style.display = 'none';
    currentScoreElement.style.display = 'block';

    score = 0;
    currentScoreElement.innerText = `Điểm: ${score}`;
    bird.y = H / 2;
    bird.velocity = 0;
    pipes = [];
    pipeTimer = 0;

    isPlaying = true;
}

requestAnimationFrame(gameLoop);

//Hàm Vẽ Đồ họa
function draw() {
    ctx.fillStyle = '#D2B48C'; 
    ctx.fillRect(0, H - 30, W, 30);

    ctx.fillStyle = 'yellow';
    ctx.beginPath();
    ctx.arc(bird.x, bird.y, bird.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'black';
    ctx.stroke();

    drawPipes();

    if (!isPlaying && gameOverScreen.style.display === 'none') {
        startScreen.style.display = 'block';
    }
}

//Thiết lập Hàm Game Over và Va chạm
let pipes = []; 

function updatePipes() {
}

function drawPipes() {
}

function checkCollision() {
    if (bird.y + bird.radius >= H - 30) {
        return true;
    }

    if (bird.y - bird.radius <= 0) {
        bird.y = bird.radius;
        bird.velocity = 0;
        return false; 
    }

    return false; 
}

function gameOver() {
    isPlaying = false;
    currentScoreElement.style.display = 'none';

    finalScoreElement.innerText = score;
    gameOverScreen.style.display = 'block';
}

//Hàm Tạo Ống Cống
function createPipe() {
    // Chiều cao ngẫu nhiên cho phần trên của khoảng trống
    const minGapY = 50; // Khoảng trống không quá sát trần
    const maxGapY = H - 30 - gapHeight - 50; // Khoảng trống không quá sát đất (30px là chiều cao đất)

    // Tạo vị trí Y ngẫu nhiên cho đỉnh của khoảng trống
    const gapY = Math.random() * (maxGapY - minGapY) + minGapY;

    pipes.push({
        x: W,          // Bắt đầu từ ngoài cùng bên phải
        gapY: gapY,    // Tọa độ Y của đỉnh khoảng trống
        scored: false  // Cờ đánh dấu đã tính điểm cho ống này chưa
    });
}

//Hàm Cập nhật Ống Cống
/**
* Cập nhật vị trí và tính điểm cho các ống cống.
*/
function updatePipes() {
    // A) Sinh Ống Cống
    pipeTimer++;
    if (pipeTimer > pipeInterval) {
        createPipe();
        pipeTimer = 0;
    }

    // B) Di chuyển và Lọc Ống Cống
    // Lọc mảng, loại bỏ ống cống đã ra khỏi màn hình
    pipes = pipes.filter(pipe => {
        pipe.x -= pipeSpeed; // Di chuyển sang trái

        // C) Tính Điểm
        // Nếu chim đã vượt qua ống cống và chưa tính điểm
        if (!pipe.scored && pipe.x + pipeWidth < bird.x) {
            score++;
            pipe.scored = true;
            currentScoreElement.innerText = `Điểm: ${score}`;
        }

        // Giữ lại ống cống còn trên màn hình
        return pipe.x > -pipeWidth;
    });
}

//Hàm Vẽ Ống Cống
/**
* Vẽ tất cả các ống cống hiện có lên canvas.
*/
function drawPipes() {
    ctx.fillStyle = 'green';
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;

    for (let pipe of pipes) {

        ctx.fillRect(pipe.x, 0, pipeWidth, pipe.gapY);
        ctx.strokeRect(pipe.x, 0, pipeWidth, pipe.gapY);
        const bottomPipeY = pipe.gapY + gapHeight;
        const bottomPipeHeight = H - 30 - bottomPipeY;

        ctx.fillRect(pipe.x, bottomPipeY, pipeWidth, bottomPipeHeight);
        ctx.strokeRect(pipe.x, bottomPipeY, pipeWidth, bottomPipeHeight);
    }
}

//Cập nhật Kiểm tra Va chạm
/**
* Kiểm tra va chạm chim với đất và ống cống.
* @returns {boolean} true nếu game over (có va chạm), false nếu ngược lại.
*/
function checkCollision() {
    if (bird.y + bird.radius >= H - 30) {
        return true;
    }
    if (bird.y - bird.radius <= 0) {
        bird.y = bird.radius;
        bird.velocity = 0;
    }
    for (let pipe of pipes) {
        if (bird.x + bird.radius > pipe.x && bird.x - bird.radius < pipe.x + pipeWidth) {
            const topPipeBottom = pipe.gapY;
            if (bird.y - bird.radius < topPipeBottom) {
                return true;
            }

            const bottomPipeTop = pipe.gapY + gapHeight;
            if (bird.y + bird.radius > bottomPipeTop) {
                return true;
            }
        }
    }

    return false; 
}

//Hàm Lấy High Score (GET)
/**
* Lấy Top 10 High Scores từ C# Backend API và hiển thị lên UI.
*/
async function fetchHighScores() {
    const listElement = document.getElementById('highScoreList');
    listElement.innerHTML = '<li>Đang tải...</li>'; // Thông báo đang tải

    try {
        // Gửi yêu cầu GET đến API
        const response = await fetch('/api/highscores');

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const highScores = await response.json();

        // Xóa thông báo cũ và tạo danh sách mới
        listElement.innerHTML = '';

        if (highScores.length === 0) {
            listElement.innerHTML = '<li>Chưa có điểm nào được lưu!</li>';
            return;
        }

        highScores.forEach((scoreData, index) => {
            const li = document.createElement('li');
            // Định dạng hiển thị: #1. [Tên Người Chơi] - [Điểm]
            li.innerHTML = `**#${index + 1}**. ${scoreData.playerName || 'Ẩn danh'} - **${scoreData.score}**`;
            listElement.appendChild(li);
        });

    } catch (error) {
        console.error('Lỗi khi tải High Scores:', error);
        listElement.innerHTML = '<li>Lỗi kết nối Backend!</li>';
    }
}

//Hàm Lưu Điểm (POST) và Chơi Lại
/**
* Lưu điểm hiện tại của người chơi lên C# Backend API và khởi động lại game.
*/
async function saveScoreAndRestart() {
    const playerName = playerNameInput.value.trim();

    if (score > 0) {
        const dataToSend = {
            playerName: playerName || 'Anonymous', 
            score: score
        };

        try {
            await fetch('/api/highscores', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify(dataToSend) 
            });

            console.log('Điểm đã được lưu thành công!');

        } catch (error) {
            console.error('Lỗi khi lưu điểm:', error);
        }

        fetchHighScores();
    }

    playerNameInput.value = '';
    startGame();
}

//Cập nhật Vị trí Hàm Lấy Điểm
fetchHighScores();
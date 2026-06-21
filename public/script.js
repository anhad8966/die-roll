const socket = io(); // Connect to server

// Passwords and Player Mapping
const authData = {
    "anhad": { pass: "2005", playerNum: 1 },
    "anjali": { pass: "2305", playerNum: 2 }
};
let localPlayerNum = null; 

// Login Logic
// Login Logic with Debugger
document.getElementById('login-btn').addEventListener('click', () => {
    const user = document.getElementById('user-select').value;
    const pass = document.getElementById('password-input').value;

    // This will print to your browser console (Press F12 to see it)
    console.log(`Trying to log in as: ${user}`);
    console.log(`Password entered: "${pass}"`);
    console.log(`Password expected: "${authData[user].pass}"`);

    if (authData[user].pass === pass) {
        localPlayerNum = authData[user].playerNum;
        document.getElementById('login-screen').classList.add('hidden');
        checkTurnPermissions(); 
    } else {
        document.getElementById('login-error').classList.remove('hidden');
    }
});

function checkTurnPermissions() {
    if (localPlayerNum === currentPlayer) {
        rollBtn.disabled = false;
        rollBtn.textContent = "ROLL";
    } else {
        rollBtn.disabled = true;
        rollBtn.textContent = "WAITING...";
    }
}

// Your Custom Board Data
const boardData = [
    { icon: "💋", title: "Start", text: "The game begins." },
    { icon: "👀", title: "To HOLD", text: "Hold your things from the cloths and do smth from them." },
    { icon: "🗣️", title: "Speak", text: "Moan smth so your partner get hornny" },
    { image: "image1.png", title: "Pic Challenge", text: "Recreate this pic & send." }, 
    { icon: "👕", title: "Tease", text: "Sent a video of opening your top." },
    { icon: "⏪", title: "Move Back", text: "Move back 1 space.", action: -1 },
    { icon: "🛏️", title: "Show & Tell", text: "Touch your things on the cloths and then send a video" },
    { icon: "🎤", title: "Dare", text: "Moaning the partner name and begg to fuck me as ____." },
    { image: "image2.jpg", title: "Pic Challenge", text: "Send me a pic like this." }, 
    { icon: "🤫", title: "Seduction", text: "Tell your partner what is your fav roleplay and what you wanna do with him" },
    { icon: "👑", title: "Command", text: "do 1 thing hat your partner is telling." },
    { icon: "❤️", title: "Truth", text: "tell your partner how you gona to treat him/her to say sorry." },
    { icon: "👄", title: "Sensual", text: "make a video and send to your partner doing this\nwet your fingure in your moutn and move them from your mouth to chest to between your leg." },
    { icon: "🚫", title: "Penalty", text: "Mkae your partner to fingur/Jerk for 1 mint "},
    { image: "image3.jpg", title: "Pic Challenge", text: "Copy this exact pose." }, 
    { icon: "💌", title: "Confession", text: "Tell a dark real/fake truth and then tell your partner how you gona to be apploziges for it." },
    { icon: "🔄", title: "Tease", text: "Tell your partner what he/she dont have right now." },
    { icon: "📱", title: "Truth", text: "Tell which type of text makes you turn on in a secound." },
    { icon: "🎧", title: "Audio", text: "Send a vn of 1 mint moaning pretend like your partner is fucking you." },
    { icon: "🧠", title: "Memory", text: "Share thee best memories which you think the best sexuall memories" },
    { icon: "💦", title: "Video Challenge", text: "send a video of peeing to your partner{if your not peeing and be in that position and record the video and send}" },
    { icon: "🥂", title: "Closer", text: "Whisper a smth to sexual" },
    { icon: "➕", title: "Bonus", text: "Ask your patner anything you want\n{Image, Video, Audio, Text}", action: "extra" },
    { icon: "💋", title: "Dare", text: "Ask your patner waht they want and give them\n{Image, Video, Audio, Text}" },
    { icon: "🙈", title: "Naked", text: "Send your partner a video of getting naked from fully cloth" },
    { icon: "🤝", title: "Promise", text: "Make a dirty promise and explain that promis how you gona do that" },
    { image: "image4.jpg", title: "Pic Challenge", text: "Send a pic showing this." }, 
    { icon: "🧊", title: "Ice", text: "Roll a ice cube in your body and send a video" },
    { icon: "🔥", title: "Flash", text: "Fingure/Jerk and send a video" },
    { icon: "🏆", title: "WINNER", text: "Your partner help you to cum" }
];

const visualOrder = [
    0, 1, 2,
    5, 4, 3,
    6, 7, 8,
    11, 10, 9,
    12, 13, 14,
    17, 16, 15,
    18, 19, 20,
    23, 22, 21,
    24, 25, 26,
    29, 28, 27
];

let currentPlayer = 1;
let positions = { 1: 0, 2: 0 };
let isAnimating = false;

const board = document.getElementById('board');
const rollBtn = document.getElementById('roll-btn');
const dice3D = document.getElementById('dice');
const turnIndicator = document.getElementById('turn-indicator');

function createBoard() {
    visualOrder.forEach(logicalIndex => {
        const square = boardData[logicalIndex];
        const sqDiv = document.createElement('div');
        sqDiv.className = 'square';
        sqDiv.id = `sq-${logicalIndex}`;
        
        const mediaHtml = square.image 
            ? `<img src="${square.image}" class="square-img" alt="challenge">` 
            : `<span class="icon">${square.icon}</span>`;

        sqDiv.innerHTML = `
            ${mediaHtml}
            <span class="title">${square.title}</span>
            <span class="desc">${square.text}</span>
        `;
        board.appendChild(sqDiv);
    });

    const t1 = document.createElement('div');
    t1.id = 'token1'; t1.className = 'token token-p1';
    board.appendChild(t1);

    const t2 = document.createElement('div');
    t2.id = 'token2'; t2.className = 'token token-p2';
    board.appendChild(t2);

    setTimeout(updateTokenVisuals, 100);
}

function updateTokenVisuals() {
    const sq1 = document.getElementById(`sq-${positions[1]}`);
    const sq2 = document.getElementById(`sq-${positions[2]}`);
    
    if (sq1 && sq2) {
        const padding1X = sq1.offsetWidth / 2 - 20; 
        const padding2X = sq2.offsetWidth / 2;
        
        document.getElementById('token1').style.transform = `translate(${sq1.offsetLeft + padding1X}px, ${sq1.offsetTop + 10}px)`;
        document.getElementById('token2').style.transform = `translate(${sq2.offsetLeft + padding2X}px, ${sq2.offsetTop + 35}px)`;
    }
}

window.addEventListener('resize', updateTokenVisuals);

const rotations = [
    { x: 0, y: 0 }, { x: -90, y: 0 }, { x: 0, y: -90 }, 
    { x: 0, y: 90 }, { x: 90, y: 0 }, { x: 180, y: 0 }
];

// Rigged Dice Logic: 90% chance for 1-3, 10% chance for 4-6
function getRiggedRoll() {
    const chance = Math.random(); 
    if (chance < 0.90) {
        return Math.floor(Math.random() * 3) + 1;
    } else {
        return Math.floor(Math.random() * 3) + 4;
    }
}

// MULTIPLAYER ROLL BUTTON LOGIC
rollBtn.addEventListener('click', () => {
    if(isAnimating || localPlayerNum !== currentPlayer) return;
    
    const rollResult = getRiggedRoll(); 
    
    socket.emit('roll-dice', { result: rollResult, spinsX: Math.floor(Math.random() * 4 + 2) * 360, spinsY: Math.floor(Math.random() * 4 + 2) * 360 });
});

// MULTIPLAYER SOCKET LISTENERS
socket.on('dice-rolled', async (data) => {
    isAnimating = true;
    rollBtn.disabled = true;
    document.querySelectorAll('.square').forEach(sq => sq.classList.remove('landed'));

    const targetRotation = rotations[data.result - 1];
    dice3D.style.transform = `rotateX(${data.spinsX + targetRotation.x}deg) rotateY(${data.spinsY + targetRotation.y}deg)`;

    await new Promise(r => setTimeout(r, 1200));
    await moveTokenStepByStep(data.result);
});

async function moveTokenStepByStep(steps) {
    for(let i = 0; i < steps; i++) {
        if (positions[currentPlayer] < boardData.length - 1) {
            positions[currentPlayer]++;
            updateTokenVisuals();
            await new Promise(r => setTimeout(r, 400));
        }
    }
    handleLanding();
}

async function handleLanding() {
    const currentSquareData = boardData[positions[currentPlayer]];
    const landedSquareDiv = document.getElementById(`sq-${positions[currentPlayer]}`);
    
    if(landedSquareDiv) landedSquareDiv.classList.add('landed');

    await new Promise(r => setTimeout(r, 2000));
    
    if (typeof currentSquareData.action === 'number') {
        positions[currentPlayer] += currentSquareData.action;
        updateTokenVisuals();
        await new Promise(r => setTimeout(r, 450));
    }
    
    if (currentSquareData.action !== "extra" && currentSquareData.action !== "skip") {
        currentPlayer = currentPlayer === 1 ? 2 : 1;
    }

    document.getElementById('p1-score').classList.toggle('active-player', currentPlayer === 1);
    document.getElementById('p2-score').classList.toggle('active-player', currentPlayer === 2);
    turnIndicator.textContent = currentPlayer === 1 ? "Anhad's Turn" : "Anjali's Turn";
    
    isAnimating = false;
    
    // Broadcast the updated state to the other player!
    if (localPlayerNum === (currentPlayer === 1 ? 2 : 1)) {
       socket.emit('update-state', { currentPlayer, positions });
    }
    
    checkTurnPermissions();
}

socket.on('sync-state', (serverState) => {
    currentPlayer = serverState.currentPlayer;
    positions = serverState.positions;
    
    updateTokenVisuals();
    
    document.getElementById('p1-score').classList.toggle('active-player', currentPlayer === 1);
    document.getElementById('p2-score').classList.toggle('active-player', currentPlayer === 2);
    turnIndicator.textContent = currentPlayer === 1 ? "Anhad's Turn" : "Anjali's Turn";
    
    if (localPlayerNum) checkTurnPermissions();
});

createBoard();
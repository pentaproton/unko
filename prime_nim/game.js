const primeBitboard = 170152392186162032610075049835446806700n;
const targetBitboard = 10394735541446111227739005493182592n;
let passwordPassword = 1919810n;
let passwordModular = 2305843009213693951n;
let passwordTruePassword = 565658582929n;
let passwordMeaningless = 1n;

function modpow(base, exp, mod) {
    let result = 1n;
    base = base % mod;
    while(exp > 0n){
        if(exp % 2n === 1n) result = result * base % mod;
        exp = exp / 2n;
        base = base * base % mod;
    }
    return result;
}

// ---------------------------------------------------
// ゲームのステータス管理
// ---------------------------------------------------
let currentStones = 0;
let isUserTurn = true;
let isGameOver = false;

// ---------------------------------------------------
// UI要素の取得
// ---------------------------------------------------
const countDisplay = document.getElementById('stoneCount');
const indicator = document.getElementById('turnIndicator');
const buttonsContainer = document.getElementById('buttonsContainer');
const logArea = document.getElementById('logArea');

// ---------------------------------------------------
// ビット演算による高速状態判定
// ---------------------------------------------------
function isPrime(state){ return (primeBitboard & (1n << BigInt(state))) !== 0n; }

function isTarget(state){ return (targetBitboard & (1n << BigInt(state))) !== 0n; }

// ---------------------------------------------------
// ゲームロジック
// ---------------------------------------------------
function initGame(){
    currentStones = 0;
    isUserTurn = true;
    isGameOver = false;
    logArea.innerHTML = '';
    countDisplay.textContent = currentStones;
    
    // ボタン生成
    buttonsContainer.innerHTML = '';
    for (let i = 1; i <= 8; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.onclick = () => userMove(i);
        btn.id = `btn-${i}`;
        buttonsContainer.appendChild(btn);
    }
    
    updateUI();
    addLog('ゲーム開始！あなたが先手です。', 'system');
}

function updateUI(){
    countDisplay.textContent = currentStones;
    
    if (isGameOver) {
        for (let i = 1; i <= 8; i++) document.getElementById(`btn-${i}`).disabled = true;
        return;
    }

    indicator.textContent = isUserTurn ? "あなたのターンです" : "CPUが思考中...";
    indicator.style.color = isUserTurn ? "#0284c7" : "#dc2626";

    // 常にすべてのボタンを有効化 (自分のターンのみ)
    for(let i = 1; i <= 8; i++){
        const btn = document.getElementById(`btn-${i}`);
        btn.disabled = !isUserTurn;
    }
}

function addLog(message, type){
    const div = document.createElement('div');
    div.className = `log-entry turn-${type}`;
    div.textContent = message;
    logArea.appendChild(div);
    logArea.scrollTop = logArea.scrollHeight; // 一番下までスクロール
}

function userMove(addCount) {
    if (!isUserTurn || isGameOver) return;
    
    currentStones += addCount;
    addLog(`あなた: ${addCount}個 追加 ➔ 計 ${currentStones}`, 'user');
    
    if (!isPrime(currentStones)) {
        isGameOver = true;
        indicator.textContent = "💩💩💩💩💩💩💩";
        addLog('お前の負けや！', 'system');
        updateUI();
        return;
    }

    isUserTurn = false;
    updateUI();

    setTimeout(cpuMove, 300);
}

function cpuMove(){
    if(isGameOver) return;

    let selectedMove = 5;
    let validMoves = [];
    let bestMove = -1;

    for(let i = 1; i <= 8; i++){
        let nextState = currentStones + i;
        if(isPrime(nextState)){
            validMoves.push(i);
            if(isTarget(nextState)){
                bestMove = i; // 必勝ルートを発見
            }
        }
    }

    if(validMoves.length > 0) selectedMove = validMoves[Math.floor(Math.random() * validMoves.length)];
    if(bestMove !== -1) selectedMove = bestMove;

    currentStones += selectedMove;
    addLog(`CPU: ${selectedMove}個 追加 ➔ 計 ${currentStones}`, 'cpu');

    if(!isPrime(currentStones)){
        isGameOver = true;
        const password = modpow(passwordPassword, BigInt(currentStones) * passwordTruePassword, passwordModular);
        indicator.textContent = "お前の勝ちや！";
        addLog('お前の勝ちや！', 'system');
        addLog(`パスワード: ${password}`, 'system');
        updateUI();
        return;
    }
    isUserTurn = true;
    updateUI();
}

// 起動時の初期化
initGame();
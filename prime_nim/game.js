const primeBitboard = 170152392186162032610075049835446806700n;
const targetBitboard = 10394735541446111227739005493182592n;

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

function updateUI() {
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
    
    // 素数チェック（素数でなければ即敗北）
    if (!isPrime(currentStones)) {
        isGameOver = true;
        indicator.textContent = "💩";
        addLog('お前の負けや！', 'system');
        updateUI();
        return;
    }

    isUserTurn = false;
    updateUI();

    // CPUのターンを少し遅延させて自然に見せる
    setTimeout(cpuMove, 300);
}

function cpuMove() {
    if (isGameOver) return;

    let selectedMove = -1;
    let validMoves = [];

    // 1〜8の選択肢の中から、目標の素数(ビットが立っている箇所)を探す
    for (let i = 1; i <= 8; i++) {
        let nextState = currentStones + i;
        if (isPrime(nextState)) {
            validMoves.push(i);
            if (isTarget(nextState)) {
                selectedMove = i; // 必勝ルートを発見
            }
        }
    }

    // 必勝ルートが見つからなければ、素数になる手の中から乱択
    if (selectedMove === -1 && validMoves.length > 0) {
        selectedMove = validMoves[Math.floor(Math.random() * validMoves.length)];
    }

    // どの手を選んでも素数にならない（手詰まり）なら、常に +5 を選ぶ
    if (selectedMove === -1) {
        selectedMove = 5;
    }

    currentStones += selectedMove;
    addLog(`CPU: ${selectedMove}個 追加 ➔ 計 ${currentStones}`, 'cpu');

    // 素数チェック（素数でなければ即敗北）
    if (!isPrime(currentStones)) {
        isGameOver = true;
        indicator.textContent = "あなたの勝利です！";
        addLog('素数ではありません！あなたの勝利です！', 'system');
        updateUI();
        return;
    }

    isUserTurn = true;
    updateUI();
}

// 起動時の初期化
initGame();
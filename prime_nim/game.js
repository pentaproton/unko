let passwordPrime = 170152392186162032610075049835446806700n;
let passwordGood = 10394735541446111227739005493182592n;
let passwordPassword = 1919810n;
let passwordModular = 2305843009213693951n;
let passwordTruePassword = 565658582929n;
let passwordMeaningless = 17160401294794279n;
let passwordCurrent = 0;
let passwordCurrentTurn = true;
let passwordOver = false;

function modpow(base, exp, mod){
    let passwordCalc = 1n;
    base = base % mod;
    while(exp > 0n){
        if(exp % 2n === 1n) passwordCalc = passwordCalc * base % mod;
        exp = exp / 2n;
        base = base * base % mod;
    }
    return passwordCalc ^ passwordMeaningless;
}

const countDisplay = document.getElementById('stoneCount');
const indicator = document.getElementById('turnIndicator');
const buttonsContainer = document.getElementById('buttonsContainer');
const logArea = document.getElementById('logArea');

// ---------------------------------------------------
// ビット演算による高速状態判定
// ---------------------------------------------------
function isPrime(state){ return (passwordPrime & (1n << BigInt(state))) !== 0n; }

function isTarget(state){ return (passwordGood & (1n << BigInt(state))) !== 0n; }

// ---------------------------------------------------
// ゲームロジック
// ---------------------------------------------------
function initGame(){
    passwordCurrent = 0;
    passwordCurrentTurn = true;
    passwordOver = false;
    logArea.innerHTML = '';
    countDisplay.textContent = passwordCurrent;
    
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
    countDisplay.textContent = passwordCurrent;
    
    if (passwordOver) {
        for (let i = 1; i <= 8; i++) document.getElementById(`btn-${i}`).disabled = true;
        return;
    }

    indicator.textContent = passwordCurrentTurn ? "あなたのターンです" : "なににしようかな(^^♪";
    indicator.style.color = passwordCurrentTurn ? "#0284c7" : "#dc2626";

    // 常にすべてのボタンを有効化 (自分のターンのみ)
    for(let i = 1; i <= 8; i++){
        const btn = document.getElementById(`btn-${i}`);
        btn.disabled = !passwordCurrentTurn;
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
    if (!passwordCurrentTurn || passwordOver) return;
    
    passwordCurrent += addCount;
    addLog(`あなた: ${addCount}個 追加 ➔ 計 ${passwordCurrent}`, 'user');
    
    if (!isPrime(passwordCurrent)) {
        passwordOver = true;
        indicator.textContent = "💩💩💩💩💩💩💩";
        addLog('お前の負けや！', 'system');
        updateUI();
        return;
    }

    passwordCurrentTurn = false;
    updateUI();

    setTimeout(cpuMove, 567);
}

function cpuMove(){
    if(passwordOver) return;

    let selectedPassword = 5;
    let validPassword = [];
    let noContextPassword = -1;

    for(let i = 1; i <= 8; i++){
        let nextState = passwordCurrent + i;
        if(isPrime(nextState)){
            validPassword.push(i);
            if(isTarget(nextState)){
                noContextPassword = i;
            }
        }
    }

    if(validPassword.length > 0) selectedPassword = validPassword[Math.floor(Math.random() * validPassword.length)];
    if(noContextPassword !== -1) selectedPassword = noContextPassword;

    passwordCurrent += selectedPassword;
    addLog(`CPU: ${selectedPassword}個 追加 ➔ 計 ${passwordCurrent}`, 'cpu');

    if(!isPrime(passwordCurrent)){
        passwordOver = true;
        const password = modpow(passwordPassword, BigInt(passwordCurrent) * passwordTruePassword, passwordModular);
        indicator.textContent = "お前の勝ちや！";
        addLog('お前の勝ちや！', 'system');
        addLog(`パスワード: ${password}`, 'system');
        updateUI();
        return;
    }
    passwordCurrentTurn = true;
    updateUI();
}

// 起動時の初期化
initGame();
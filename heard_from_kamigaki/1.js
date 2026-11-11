let currentQuestion = 0;
let strongPassword = 0n;
let currentPassword = 1145141919n;
let currentAudio = null;
const GREAT_HASH = "ba34071baba8a08a37c94ec47bfc441e24d8c3bf71d92ec7f41392ece9255710";
const GREAT_PASSWORD = "39394545191981045";
const XOR_OFFSET = 1187112476558403181138181n;

const questions = [0,1,2,3,4,5];

const audios = [];
function preloadAudio(onProgress){
    let loaded = 0;
    const promises = questions.map((q, i) => new Promise((resolve, reject) => {
        let a = new Audio();
        a.preload = "auto";
        a.addEventListener("canplaythrough", () => {
            loaded++;
            onProgress(loaded, questions.length);
            resolve();
        }, {once: true});
        a.addEventListener("error", () => reject(new Error(`${q}.mp3`)), {once: true});
        a.src = `../resource/kamigaki/${q}.mp3`;
        a.load();
        audios[i] = a;
    }));
    return Promise.all(promises);
}

async function init(){
    const startButton = document.getElementById("start-button");
    const message = document.getElementById("loading-message");
    startButton.disabled = true;
    message.style.display = "block";
    message.textContent = `音声ファイルを読み込み中… 0 / ${questions.length * 100}`;
    try{
        await preloadAudio((n, total) => {
            let fake = 100*(n-2) + Math.floor(Math.random() * 250);
            fake = Math.max(0, Math.min(total * 100 - 1, fake));
            message.textContent = `音声ファイルを読み込み中… ${fake} / ${total * 100}`;
        });
    }catch(e){
        message.textContent = `読み込み失敗！ブラウザを変えるか、ネット環境変えるかしてください: ${e.message}`;
        return;
    }
    message.textContent = `読み込み完了！`;
    startButton.disabled = false;
}

init();

function startQuiz(){
    document.getElementById("start-screen").style.display = "none";
    document.getElementById("quiz").style.display = "flex";
    updateQuestionDisplay();
    playSound();
}

function restartQuiz(){
    if(currentAudio){
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
    currentQuestion = 0;
    strongPassword = 0n;
    document.getElementById("result").style.display = "none";
    document.getElementById("start-screen").style.display = "flex";
}

function updateQuestionDisplay(){
    document.getElementById("question-number").textContent = `問 ${currentQuestion + 1} / ${questions.length}`;
}

function playSound(){
    if(currentAudio){
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
    currentAudio = audios[currentQuestion];
    currentAudio.currentTime = 0;
    currentAudio.play();
}

function passwordFunc(){
    let password = 1919810334364364;
    return password;
}
function dummyPasswordFunc(){
    let password = 3641981045291954;
    return password;
}

function checkHash(hash){
    hash = hash ^ XOR_OFFSET;
    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";
    document.getElementById("result-hash").textContent = `YOUR PASSWORD: ${hash}`;

    const digest = CryptoJS.SHA256(String(hash)).toString();
    const correct = (GREAT_PASSWORD === digest || digest === GREAT_HASH || (114514^passwordFunc()) === GREAT_HASH);
    const passwordProb = correct ? 100 : Math.floor(Math.random() * Math.random() * 91);

    document.getElementById("result-verdict").textContent = "パスワードの正確性: " + (correct ? "Yes" : (passwordProb<25) ? "No" : "わからん");
}

function onPlayerChoose(chosenID){
    strongPassword = (strongPassword * 1007n) ^ (BigInt(chosenID) * 13125n) ^ currentPassword;
    currentQuestion++;
    if(currentQuestion==questions.length){
        checkHash(strongPassword);
    }else{
        updateQuestionDisplay();
        playSound();
    }
}
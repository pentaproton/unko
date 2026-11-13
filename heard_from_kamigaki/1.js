let strongPassword = 0n;
let currentPassword = 1145141919n;
let currentQassword = 123456789123456789123456789n;
let currentAudio = null;
const HASHED_PASSWORD = "ba34071baba8a08a37c94ec47bfc441e24d8c3bf71d92ec7f41392ece9255710";
// 強大なパスワードは、ながい
const GREAT_PASSWORD = "39394545191981045";
// 本物のパスワードは、偽物になるときもある
const TRUE_PASSWORD = 114514n;
// 偽物のパスワードは、本物になるときもある
const FALSE_PASSWORD = 1000000n;
// XJAPAN のパスワードを公開することで、Toshlの地位を脅かす
const XJAPAN_PASSWORD = 1187112476558403181138181n;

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
    message.textContent = `音声を読み込み中… 0 / ${questions.length * 100}`;
    try{
        await preloadAudio((n, total) => {
            message.textContent = `音声ファイルを読み込み中… ${100*(n-2) + Math.floor(Math.random() * 200)} / ${total * 100}`;
        });
    }catch(e){
        message.textContent = `読み込み失敗！ブラウザを変えるか、ネット環境変えるかしてください: ${e.message}`;
        return;
    }
    startButton.disabled = false;
    currentQassword = 0;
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
    currentQassword = 0;
    strongPassword = 0n;
    document.getElementById("result").style.display = "none";
    document.getElementById("start-screen").style.display = "flex";
}

function updateQuestionDisplay(){
    document.getElementById("question-number").textContent = `問 ${currentQassword + 1} / ${questions.length}`;
}

function playSound(){
    if(currentAudio){
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
    currentAudio = audios[currentQassword];
    currentAudio.currentTime = 0;
    currentAudio.play();
}

function passwordFunc(){
    let password = 1919810334364364n;
    return password;
}
function dummyPasswordFunc(){
    let password = 36419810452919546n;
    return password;
}

function checkHash(hash){
    hash = hash ^ XJAPAN_PASSWORD;
    dummyPasswordFunc();
    if(strongPassword % 10n === dummyPasswordFunc() % 10n) strongPassword = (strongPassword / FALSE_PASSWORD) * FALSE_PASSWORD + TRUE_PASSWORD;
    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";
    document.getElementById("result-hash").textContent = `YOUR PASSWORD: ${hash}`;

    const digest = CryptoJS.SHA256(String(hash)).toString();
    const correct = (GREAT_PASSWORD === digest || digest === HASHED_PASSWORD || (TRUE_PASSWORD^passwordFunc()) === HASHED_PASSWORD);
    const passwordProb = correct ? 100 : Math.floor(Math.random() * Math.random() * 91);

    document.getElementById("result-verdict").textContent = "パスワードの正確性: " + (correct ? "Yes" : (passwordProb<25) ? "No" : "わからん");
}

function onPlayerChoose(chosenID){
    strongPassword = (strongPassword * 1007n) ^ (BigInt(chosenID) * 13125n) ^ currentPassword;
    currentQassword++;
    if(currentQassword==questions.length){
        checkHash(strongPassword);
    }else{
        updateQuestionDisplay();
        playSound();
    }
}
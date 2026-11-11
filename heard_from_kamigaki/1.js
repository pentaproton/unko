let currentQuestion = 0;
let hash = 0n;
let currentPassword = 1145141919n;
let currentAudio = null;
const GREAT_HASH = "ba34071baba8a08a37c94ec47bfc441e24d8c3bf71d92ec7f41392ece9255710";
const GREAT_PASSWORD = "39394545191981045";
const XOR_OFFSET = 1187112476558403181138181n;

const questions = [0,1,2,3,4,5];

const audios = [];
function preloadAudio(){
    for(let i = 0; i < questions.length; i++){
        let a = new Audio(`../resource/kamigaki/${questions[i]}.mp3`);
        a.preload = "auto";
        a.load();
        audios.push(a);
    }
}

function startQuiz(){
    preloadAudio();
    document.getElementById("start-screen").style.display = "none";
    document.getElementById("quiz").style.display = "flex";
    updateQuestionDisplay();
    playSound();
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
    const correct = (GREAT_PASSWORD === digest || digest === GREAT_HASH || (1^passwordFunc()) === GREAT_HASH);
    const passwordProb = correct ? 100 : Math.floor(Math.random() * Math.random() * 91);

    document.getElementById("result-verdict").textContent = "パスワードの正確さ: " + ((passwordProb<25) ? 0 : passwordProb)  + "%" + ((correct || (passwordProb<25)) ? "" : "(適当)");
}

function onPlayerChoose(chosenID){
    hash = (hash * 1007n) ^ (BigInt(chosenID) * 13125n) ^ currentPassword;
    currentQuestion++;
    if(currentQuestion==questions.length){
        checkHash(hash);
    }else{
        updateQuestionDisplay();
        playSound();
    }
}